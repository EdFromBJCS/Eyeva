Here's the link to the page: https://bc-eyeva-docs.papathemes.com/usage/product.html#displaying-360-degree-images 

__@modifiers_modal = 1 (Sets the options modal)

__@select_modifiers = "Text For Options Window" 

__@group [Name For Title on the Window] = [Options Lists Titles that go in that window]

__countdown_label = [Name of the sale]

__countdown_date = [Date of the sale end in format: YYYY-MM-DD HH:MM:SS]

__product_promo = black friday
- Selects the Black Friday 10% off promo. The value is case-insensitive; the previous value BLACK FRIDAY SALE! also works.
__product_promo = test promo
- Selects a placeholder promo for testing; replace its title and description before using it for an actual sale.
- Add future promo designs and their matching field values in [sale-promo-message.html](./templates/components/eyeva/sale-promo-message.html). For each matching value, set `_productPromoSupported` to 1 when `init` is true and render the design otherwise.
- Add __countdown_date to show the promo countdown.
- This field only displays a message; configure the actual discount separately.

__@360 = [Need a source for the video, upload to Image Manager, [Link]]

__@tooltip Option Name = option-level tooltip text
- Adds tooltip text for the entire option label.
- Example:
	__@tooltip Storage = Choose storage based on your workload. 1TB is recommended for video editing.

__@tooltip Option Name:Value Name = value-level tooltip text
- Adds tooltip text for one specific value only.
- Example:
	__@tooltip Storage:1TB SSD = Best choice for heavy creative work.

Master option tooltips can be edited in `resolveOptionTooltips()` in [product-details.js](./assets/js/papathemes/eyeva/product-details.js).
- The `tooltip` entry applies to the option heading; entries under `valueTooltips` apply to individual choices.
- The Amount of Hours entries are examples; replace their text before using them.
- Product-specific `__@tooltip` fields override the corresponding master entries.

__@tooltip_heading Option Name:Value Name = value-level tooltip heading
- Adds a heading above a value-level tooltip.
- Example:
	__@tooltip_heading Storage:1TB SSD = Recommended

Notes:
- Option Name and Value Name should match product option labels in the storefront.
- Matching is case-insensitive and tolerant of minor spacing/colon differences.
- To show these inline on the product page (not only in modal flow), set:
	__@modifiers_modal = 0