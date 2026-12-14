/** @jest-environment jsdom */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const babel = require('@babel/core');
const $ = require('jquery');

const source = fs.readFileSync(path.resolve(__dirname, '../../papathemes/eyeva/product-details.js'), 'utf8');
const { code } = babel.transformSync(source, {
    presets: [[require.resolve('@babel/preset-env'), { targets: { node: 'current' } }]],
});
const moduleExports = {};
vm.runInNewContext(code, {
    exports: moduleExports,
    require: () => class Stub {},
    console,
    $,
});
const ProductDetails = moduleExports.default;

describe('master option tooltips', () => {
    let details;
    let option;

    beforeEach(() => {
        details = Object.create(ProductDetails.prototype);
        details.console = { log: jest.fn() };
        details.customFields = [];
        details.optionTooltipTemplate = '<div><%tooltip%></div>';
        details.optionValueTooltipTemplate = '<span><span class="eyeva__productView-tooltip-trigger">i</span><span><%tooltip%></span></span>';
        option = {
            id: 1,
            display_name: 'Amount of Hours',
            values: [{ id: 2, label: 'Under 4,000 Hours' }, { id: 3, label: 'Other' }],
        };
        details.productOptions = [option];
    });

    it('matches the heading and choice without custom fields', () => {
        const tooltips = details.resolveOptionTooltips(option);
        expect(tooltips.tooltip).toContain('Amount of Hours');
        expect(tooltips.valueTooltips[2]).toContain('Under 4,000 Hours');
        expect(tooltips.valueTooltips[3]).toBeUndefined();
        expect(details.resolveOptionTooltips({ ...option, display_name: 'Another option' })).toBeUndefined();
    });

    it('lets product custom fields override the corresponding defaults', () => {
        details.customFields = [
            { name: '__@tooltip Amount of Hours:Under 4,000 Hours', value: 'Custom choice' },
        ];
        let tooltips = details.resolveOptionTooltips(option);
        expect(tooltips.tooltip).toContain('Amount of Hours');
        expect(tooltips.valueTooltips[2]).toBe('Custom choice');
        details.customFields = [
            { name: '__@tooltip Amount of Hours', value: 'Custom heading' },
            { name: '__@tooltip Amount of Hours:Under 4,000 Hours', value: 'Custom choice' },
        ];
        tooltips = details.resolveOptionTooltips(option);
        expect(tooltips.tooltip).toBe('Custom heading');
        expect(tooltips.valueTooltips[2]).toBe('Custom choice');
    });

    it('renders both tooltips inline without custom fields', () => {
        details.$scope = $('<div><div data-product-option-change><div data-product-attribute-id="1"><label>Amount of Hours</label><label data-product-attribute-value="2">Under 4,000 Hours</label></div></div></div>');
        details.renderInlineOptionTooltips();
        expect(details.$scope.find('[data-eyeva-product-option-tooltip-id="1"]').text()).toContain('Amount of Hours');
        expect(details.$scope.find('[data-eyeva-product-option-tooltip-id="1-2"]').text()).toContain('Under 4,000 Hours');
    });

    it('places radio choice tooltips beside the text without selecting the choice when clicked', () => {
        details.$scope = $('<div><div data-product-option-change><div data-product-attribute="set-radio" data-product-attribute-id="1"><label>Amount of Hours</label><input type="radio" id="hours"><label class="form-label" for="hours" data-product-attribute-value="2"><span class="_label">Under 4,000 Hours</span><span class="price">+$250</span></label></div></div></div>');
        document.body.appendChild(details.$scope[0]);
        details.renderInlineOptionTooltips();
        const $label = details.$scope.find('label[data-product-attribute-value="2"]');
        const $tooltip = $label.find('[data-eyeva-product-option-tooltip-id="1-2"]');
        expect($label.find('._label').next()[0]).toBe($tooltip[0]);
        $tooltip.find('.eyeva__productView-tooltip-trigger')[0].click();
        expect(details.$scope.find('#hours').prop('checked')).toBe(false);
        $label.find('._label')[0].click();
        expect(details.$scope.find('#hours').prop('checked')).toBe(true);
        details.$scope.remove();
    });

    it('does not disturb tooltips inside the modifiers modal during inline updates', () => {
        details.$scope = $('<div><div data-product-option-change><div data-eyeva-modifiers-modal><h3><div data-eyeva-product-option-tooltip-id="1">Modal tooltip</div></h3><div data-product-attribute-id="1"><label>Amount of Hours</label></div></div></div></div>');
        details.renderInlineOptionTooltips();
        expect(details.$scope.find('[data-eyeva-product-option-tooltip-id="1"]').text()).toBe('Modal tooltip');
    });

    it('renders modal choice tooltips outside a select only when selected', () => {
        const $options = $('<div><div data-product-attribute-id="1"><label>Hours</label><select><option value="3">Other</option><option value="2" data-product-attribute-value="2">Under 4,000 Hours</option></select></div></div>');
        const $title = $('<h3></h3>');
        const tooltips = { 1: details.resolveOptionTooltips(option) };
        details.showOptionTooltips($options, $title, tooltips, {}, [1]);
        expect($options.find('[data-eyeva-product-option-tooltip-id="1-2"]').length).toBe(0);
        $options.find('select').val('2');
        details.showOptionTooltips($options, $title, tooltips, {}, [1]);
        expect($options.find('select').next('[data-eyeva-product-option-tooltip-id="1-2"]').length).toBe(1);
        expect($title.find('[data-eyeva-product-option-tooltip-id="1"]').length).toBe(1);
        $options.find('select').val('3');
        details.showOptionTooltips($options, $title, tooltips, {}, [1]);
        expect($options.find('[data-eyeva-product-option-tooltip-id="1-2"]').length).toBe(0);
    });
});
