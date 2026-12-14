"use strict";
(self["webpackChunkEyeva"] = self["webpackChunkEyeva"] || []).push([["assets_js_papathemes_eyeva_product-details_js"],{

/***/ "./assets/js/papathemes/eyeva/image-gallery.js"
/*!*****************************************************!*\
  !*** ./assets/js/papathemes/eyeva/image-gallery.js ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CardImageGalleryModal: () => (/* binding */ CardImageGalleryModal),
/* harmony export */   "default": () => (/* binding */ ImageGallery)
/* harmony export */ });
/* harmony import */ var easyzoom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! easyzoom */ "./node_modules/easyzoom/dist/easyzoom.js");
/* harmony import */ var easyzoom__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(easyzoom__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var mustache__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! mustache */ "./node_modules/mustache/mustache.mjs");
/* harmony import */ var focus_trap__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! focus-trap */ "./node_modules/focus-trap/dist/focus-trap.esm.js");
/* harmony import */ var _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @bigcommerce/stencil-utils */ "./node_modules/@bigcommerce/stencil-utils/src/main.js");
/* harmony import */ var _theme_product_image_gallery__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../theme/product/image-gallery */ "./assets/js/theme/product/image-gallery.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _inheritsLoose(t, o) { t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }





var DEFAULT_STEP = 360;
var ImageGalleryModal = /*#__PURE__*/function () {
  /**
   *
   * @param {ImageGallery?} imageGallery
   * @param {jQuery?} $gallery
   */
  function ImageGalleryModal(imageGallery, $gallery) {
    if (imageGallery === void 0) {
      imageGallery = null;
    }
    if ($gallery === void 0) {
      $gallery = null;
    }
    this.modalTemplate = "\n        <div class=\"eyeva__imageGalleryModal-overlay\">\n            <div class=\"eyeva__imageGalleryModal\">\n                <button class=\"eyeva__imageGalleryModal-close\" type=\"button\" title=\"Close\" data-eyeva-image-gallery-modal-close>\n                    <span class=\"aria-description--hidden\">Close</span>\n                    <span class=\"icon\" aria-hidden=\"true\">\n                        <svg><use href=\"#icon-xmark-large\"></use></svg>\n                    </span>\n                </button>\n                <div class=\"eyeva__imageGalleryModal-body\">\n                    <div class=\"eyeva__imageGalleryModal-main\">\n                        <div class=\"eyeva__imageGalleryModal-main-easyzoom\" data-eyeva-image-gallery-modal-easyzoom>\n                            <div class=\"eyeva__imageGalleryModal-main-img-container\" data-eyeva-image-gallery-modal-main-img-container>\n                                {{&mainImageLinkElement}}\n                            </div>\n                        </div>\n                        <div class=\"eyeva__imageGalleryModal-main-360\" data-eyeva-image-gallery-modal-360 style=\"display:none\">\n                            <div class=\"eyeva__imageGalleryModal-360-img-container\" data-eyeva-image-gallery-modal-360-img-container>\n                                <img class=\"lazyload\" data-sizes=\"auto\" />\n                            </div>\n                            <div class=\"eyeva__imageGalleryModal-360-controls\">\n                                <button type=\"button\" class=\"_btn _btn-previous\" data-eyeva-image-gallery-modal-360-previous>\n                                    <span class=\"icon\" aria-hidden=\"true\"><svg><use href=\"#icon-arrow-left-long\"></use></svg></span>\n                                    <span class=\"is-srOnly\">Previous</span>\n                                </button>\n                                <button type=\"button\" class=\"_btn _btn-play\" data-eyeva-image-gallery-modal-360-play>\n                                    <span class=\"icon\" aria-hidden=\"true\"><svg><use href=\"#icon-play\"></use></svg></span>\n                                    <span class=\"is-srOnly\">Play</span>\n                                </button>\n                                <button type=\"button\" class=\"_btn _btn-pause\" data-eyeva-image-gallery-modal-360-pause>\n                                    <span class=\"icon\" aria-hidden=\"true\"><svg><use href=\"#icon-pause\"></use></svg></span>\n                                    <span class=\"is-srOnly\">Pause</span>\n                                </button>\n                                <button type=\"button\" class=\"_btn _btn-next\" data-eyeva-image-gallery-modal-360-next>\n                                    <span class=\"icon\" aria-hidden=\"true\"><svg><use href=\"#icon-arrow-right-long\"></use></svg></span>\n                                    <span class=\"is-srOnly\">Next</span>\n                                </button>\n                            </div>\n                        </div>\n                        <div class=\"eyeva__imageGalleryModal-main-video\" data-eyeva-image-gallery-modal-video-player style=\"display:none\">\n                            <iframe\n                                class=\"lazyload\"\n                                type=\"text/html\"\n                                width=\"640\"\n                                height=\"390\"\n                                frameborder=\"0\"\n                                webkitAllowFullScreen\n                                mozallowfullscreen\n                                allowFullScreen\n                                allow=\"accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture\">\n                            </iframe>\n                        </div>\n                    </div>\n                    <div class=\"eyeva__imageGalleryModal-content\">\n                        <h2 class=\"eyeva__imageGalleryModal-title\">{{name}}</h2>\n\n                        {{#videos.length}}\n                            <div class=\"eyeva__imageGalleryModal-videos\">\n                                <p class=\"eyeva__imageGalleryModal-label\">{{videosLabel}}</p>\n                                <ul class=\"eyeva__imageGalleryModal-thumbnails\">\n                                    {{#videos}}\n                                        <li class=\"eyeva__imageGalleryModal-thumbnail\">\n                                            {{&linkElement}}\n                                    {{/videos}}\n                                </ul>\n                            </div>\n                        {{/videos.length}}\n\n                        {{#images360.length}}\n                            <div class=\"eyeva__imageGalleryModal-360\">\n                                <p class=\"eyeva__imageGalleryModal-label\">{{images360Label}}</p>\n                                <ul class=\"eyeva__imageGalleryModal-thumbnails\">\n                                    {{#images360}}\n                                        <li class=\"eyeva__imageGalleryModal-thumbnail\">\n                                            {{&linkElement}}\n                                        </li>\n                                    {{/images360}}\n                                </ul>\n                            </div>\n                        {{/images360.length}}\n\n                        {{#images.length}}\n                            <div class=\"eyeva__imageGalleryModal-images\">\n                                <p class=\"eyeva__imageGalleryModal-label\">{{imagesLabel}}</p>\n                                <ul class=\"eyeva__imageGalleryModal-thumbnails\">\n                                    {{#images}}\n                                        <li class=\"eyeva__imageGalleryModal-thumbnail\">\n                                            {{&linkElement}}\n                                        </li>\n                                    {{/images}}\n                                </ul>\n                            </div>\n                        {{/images.length}}\n                    </div>\n                </div>\n            </div>\n        </div>\n    ";
    this.imageGallery = imageGallery;
    this.$gallery = $gallery;
    this.$body = $('body');
    if (imageGallery && $gallery) {
      this.createModal();
    }
  }
  var _proto = ImageGalleryModal.prototype;
  _proto.bindEvents = function bindEvents() {
    var _this = this;
    if (this.$gallery) {
      // open modal when click on video, 360 view, or more image thumbnails
      this.$gallery.find('[data-image-gallery-item-video], [data-image-gallery-item-360], [data-image-gallery-item-more]').find('[data-image-gallery-item-video-id], [data-image-gallery-item]').off('click').on('click', function (event) {
        event.preventDefault();
        var $a = $(event.currentTarget);
        var imageUrl = $a.data('imageGalleryNewImageUrl');
        var imageSrcset = $a.data('imageGalleryNewImageSrcset');
        var zoomImageUrl = $a.data('imageGalleryZoomImageUrl');
        var videoId = $a.data('imageGalleryItemVideoId');
        var step = $a.closest('[data-image-gallery-item-360]').length > 0 ? Number(imageUrl.split('#')[1]) || DEFAULT_STEP : null;
        _this.openModal(imageUrl, imageSrcset, zoomImageUrl, videoId, step);
      });
    }

    // close modal when click close button
    this.$galleryModal.find('[data-eyeva-image-gallery-modal-close]').on('click', function (event) {
      event.preventDefault();
      _this.closeModal();
    });

    // close modal when press Escape key
    this.$galleryModal.on('keydown', function (event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        _this.closeModal();
      }
    });

    // close modal when click outside (overlay)
    this.$galleryModal.on('click', function (event) {
      if (_this.$galleryModal.is(event.target)) {
        event.preventDefault();
        _this.closeModal();
      }
    });

    // image thumbnails
    this.$galleryModal.find('[data-eyeva-image-gallery-modal-item]').on('click', function (event) {
      event.preventDefault();
      var $a = $(event.currentTarget);
      _this.setMainImage($a.data('imageGalleryNewImageUrl'), $a.data('imageGalleryNewImageSrcset'), $a.data('imageGalleryZoomImageUrl'));
    });

    // video thumbnails
    this.$galleryModal.find('[data-image-gallery-item-video-id]').on('click', function (event) {
      event.preventDefault();
      var $a = $(event.currentTarget);
      var videoId = $a.data('imageGalleryItemVideoId');
      _this.setMainVideo(videoId);
    });

    // 360 image thumbnails
    this.$galleryModal.find('[data-eyeva-image-gallery-modal-item-rotator]').on('click', function (event) {
      event.preventDefault();
      var $a = $(event.currentTarget);
      var totalStep = $a.data('eyevaImageGalleryModalItemRotator');
      _this.setMain360($a.data('imageGalleryNewImageUrl'), $a.data('imageGalleryNewImageSrcset'), $a.data('imageGalleryZoomImageUrl'), totalStep);
    });
    this.$galleryModal.find('[data-eyeva-image-gallery-modal-360-previous]').on('click', function (event) {
      event.preventDefault();
      _this.previous360Step();
    });
    this.$galleryModal.find('[data-eyeva-image-gallery-modal-360-next]').on('click', function (event) {
      event.preventDefault();
      _this.next360Step();
    });
    this.$galleryModal.find('[data-eyeva-image-gallery-modal-360-play]').on('click', function (event) {
      event.preventDefault();
      _this.play360();
    });
    this.$galleryModal.find('[data-eyeva-image-gallery-modal-360-pause]').on('click', function (event) {
      event.preventDefault();
      _this.pause360();
    });
  };
  _proto.destroyModal = function destroyModal() {
    if (this.$galleryModal) {
      this.$galleryModal.remove();
      this.$galleryModal = $();
    }
  };
  _proto.createModal = function createModal() {
    var _$mainImageLink$get;
    var $mainImageLink = this.imageGallery.$mainImage.find('a').clone();
    $mainImageLink.find('img').removeAttr('data-zoom-image').attr('data-eyeva-gallery-modal-main-image', '');
    var mainImageLinkElement = (_$mainImageLink$get = $mainImageLink.get(0)) == null ? void 0 : _$mainImageLink$get.outerHTML;
    var name = this.$gallery.closest('.productView').find('[data-eyeva-product-title]').text();
    var videosLabel = this.$gallery.data('videosLabel') || 'Videos';
    var images360Label = this.$gallery.data('images360Label') || '360 View';
    var imagesLabel = this.$gallery.data('imagesLabel') || 'Product Images';
    var videos = this.$gallery.find('[data-image-gallery-item-video]').get().map(function (li) {
      var _$$find$clone$get;
      return {
        linkElement: (_$$find$clone$get = $(li).find('[data-image-gallery-item-video-id]').clone().get(0)) == null ? void 0 : _$$find$clone$get.outerHTML
      };
    });
    var images360 = this.$gallery.find('[data-image-gallery-item-360]').get().map(function (li) {
      var _$el$get;
      var $el = $(li).find('[data-image-gallery-item]').clone();
      var imageUrl = $el.data('imageGalleryNewImageUrl');
      var step = Number(imageUrl.split('#')[1]) || DEFAULT_STEP;
      $el.removeAttr('data-image-gallery-item').attr('data-eyeva-image-gallery-modal-item-rotator', step);
      return {
        linkElement: (_$el$get = $el.get(0)) == null ? void 0 : _$el$get.outerHTML
      };
    });
    var images = this.$gallery.find('[data-image-gallery-item]').get().filter(function (a) {
      return $(a).closest('[data-image-gallery-item-video], [data-image-gallery-item-360], [data-image-gallery-item-more]').length === 0;
    }).map(function (a) {
      var _$a$get;
      var $a = $(a).clone().removeAttr('data-image-gallery-item').attr('data-eyeva-image-gallery-modal-item', '');
      return {
        linkElement: (_$a$get = $a.get(0)) == null ? void 0 : _$a$get.outerHTML
      };
    });
    this.$galleryModal = $(mustache__WEBPACK_IMPORTED_MODULE_1__["default"].render(this.modalTemplate, {
      mainImageLinkElement: mainImageLinkElement,
      name: name,
      videosLabel: videosLabel,
      images360Label: images360Label,
      imagesLabel: imagesLabel,
      videos: videos,
      images360: images360,
      images: images
    }));
    this.$galleryModal.hide().appendTo(this.$body);
    this.initImageZoom();
    this.focusTrap = (0,focus_trap__WEBPACK_IMPORTED_MODULE_2__.createFocusTrap)(this.$galleryModal.get(0), {
      escapeDeactivates: false,
      returnFocusOnDeactivate: false,
      allowOutsideClick: true
    });
  };
  _proto.openModal = function openModal(imageUrl, imageSrcset, zoomImageUrl, videoId, totalStep) {
    var _this2 = this;
    this.$lastActiveElement = $(document.activeElement);
    this.$body.addClass('_galleryModal-opened');
    if (this.imageGallery) {
      var $mainImg = this.imageGallery.$mainImage.find('img');
      this.setMainImage($mainImg.attr('src'), $mainImg.attr('srcset'), this.imageGallery.$mainImage.attr('data-zoom-image'));
    }
    if (videoId) {
      this.setMainVideo(videoId);
    } else if (totalStep) {
      this.setMain360(imageUrl, imageSrcset, zoomImageUrl, totalStep);
    }
    this.$galleryModal.addClass('_opening').show().removeClass('_opening');
    this.focusTrap.activate();
    setTimeout(function () {
      _this2.$galleryModal.find('[data-eyeva-image-gallery-modal-close]').trigger('focus');
    }, 200);
  };
  _proto.closeModal = function closeModal() {
    var _this3 = this;
    this.$galleryModal.addClass('_closing');
    setTimeout(function () {
      _this3.hideMainVideo();
      _this3.hide360UI();
      _this3.$body.removeClass('_galleryModal-opened');
      _this3.$galleryModal.removeClass('_closing').hide();
      _this3.focusTrap.deactivate();
      if (_this3.$lastActiveElement) _this3.$lastActiveElement.trigger('focus');
    }, 300);
  };
  _proto.setMainImage = function setMainImage(mainImageUrl, mainImageSrcset, zoomImageUrl) {
    this.hideMainVideo();
    this.hide360UI();
    this.showMainImage();
    this.setActiveThumb(mainImageUrl);
    this.swapMainImage(mainImageUrl, mainImageSrcset, zoomImageUrl);
  };
  _proto.showMainImage = function showMainImage() {
    this.$galleryModal.find('[data-eyeva-image-gallery-modal-easyzoom]').show();
  };
  _proto.hideMainImage = function hideMainImage() {
    this.$galleryModal.find('[data-eyeva-image-gallery-modal-easyzoom]').hide();
  };
  _proto.setActiveThumb = function setActiveThumb(mainImageUrl, videoId) {
    this.$galleryModal.find('[data-image-gallery-new-image-url], [data-image-gallery-item-video-id]').removeClass('is-active').filter(function (_i, a) {
      return mainImageUrl && $(a).data('imageGalleryNewImageUrl') === mainImageUrl || videoId && $(a).data('imageGalleryItemVideoId') === videoId;
    }).addClass('is-active');
  };
  _proto.swapMainImage = function swapMainImage(mainImageUrl, mainImageSrcset, zoomImageUrl) {
    var $imageContainer = this.$galleryModal.find('[data-eyeva-image-gallery-modal-easyzoom]');
    var $a = $imageContainer.find('a');
    var $mainImage = this.$galleryModal.find('[data-eyeva-gallery-modal-main-image]');
    $imageContainer.attr('data-zoom-image', zoomImageUrl);
    $a.attr('href', zoomImageUrl);
    $mainImage.attr('src', mainImageUrl).attr('srcset', mainImageSrcset);
    this.easyzoom.data('easyZoom').swap(mainImageUrl, zoomImageUrl, mainImageSrcset);
    var isBrowserIE = navigator.userAgent.includes('Trident');
    if (isBrowserIE) {
      var fallbackStylesIE = {
        'background-image': "url(" + mainImageUrl + ")",
        'background-position': 'center',
        'background-repeat': 'no-repeat',
        'background-origin': 'content-box',
        'background-size': 'contain'
      };
      this.$galleryModal.find('[data-eyeva-image-gallery-modal-main-image]').css(fallbackStylesIE);
    }
  };
  _proto.checkImage = function checkImage() {
    var $imageContainer = this.$galleryModal.find('[data-eyeva-image-gallery-modal-main-img-container]');
    var containerHeight = $imageContainer.height();
    var containerWidth = $imageContainer.width();
    var $image = this.easyzoom.data('easyZoom').$zoom;
    var height = $image.height();
    var width = $image.width();
    if (height < containerHeight || width < containerWidth) {
      this.easyzoom.data('easyZoom').hide();
    }
  };
  _proto.initImageZoom = function initImageZoom() {
    var _this4 = this;
    this.easyzoom = this.$galleryModal.find('[data-eyeva-image-gallery-modal-easyzoom]').easyZoom({
      onShow: function onShow() {
        return _this4.checkImage();
      },
      errorNotice: '',
      loadingNotice: ''
    });
  };
  _proto.showMainVideo = function showMainVideo() {
    this.$galleryModal.find('[data-eyeva-image-gallery-modal-video-player]').show();
  };
  _proto.hideMainVideo = function hideMainVideo() {
    this.$galleryModal.find('[data-eyeva-image-gallery-modal-video-player]').hide().find('iframe').attr('src', '');
  };
  _proto.setMainVideo = function setMainVideo(videoId) {
    this.hideMainImage();
    this.hide360UI();
    this.showMainVideo();
    var src = "https://www.youtube.com/embed/" + videoId + "?ref=0&autoplay=1";
    this.$galleryModal.find('[data-eyeva-image-gallery-modal-video-player]').show().find('iframe').attr('src', src);
    this.setActiveThumb(null, videoId);
  };
  _proto.setMain360 = function setMain360(mainImageUrl, mainImageSrcset, zoomImageUrl, totalStep) {
    this.hideMainImage();
    this.hideMainVideo();
    this.show360UI();
    this.setActiveThumb(mainImageUrl);
    this.swapMain360(mainImageUrl, mainImageSrcset, zoomImageUrl, totalStep);
  };
  _proto.swapMain360 = function swapMain360(mainImageUrl, mainImageSrcset, zoomImageUrl, totalStep) {
    this.$galleryModal.find('[data-eyeva-image-gallery-modal-360-img-container] img').attr('src', mainImageUrl).attr('srcset', mainImageSrcset).attr('data-zoom-image', zoomImageUrl);
    this.set360CurrentStep(0, totalStep);
  };
  _proto.show360UI = function show360UI() {
    this.$galleryModal.find('[data-eyeva-image-gallery-modal-360]').show();
  };
  _proto.hide360UI = function hide360UI() {
    this.$galleryModal.find('[data-eyeva-image-gallery-modal-360]').hide();
    this.pause360();
  };
  _proto.set360CurrentStep = function set360CurrentStep(currentStep, totalStep) {
    if (totalStep === void 0) {
      totalStep = DEFAULT_STEP;
    }
    this.$galleryModal.find('[data-eyeva-image-gallery-modal-360]').css('--image-360-current', currentStep).css('--image-360-steps', totalStep);
  };
  _proto.next360Step = function next360Step() {
    var $el = this.$galleryModal.find('[data-eyeva-image-gallery-modal-360]');
    var step = Number($el.css('--image-360-current')) || 0;
    var total = Number($el.css('--image-360-steps')) || DEFAULT_STEP;
    if (step < total - 1) {
      this.set360CurrentStep(step + 1, total);
    } else {
      this.set360CurrentStep(0, total);
    }
  };
  _proto.previous360Step = function previous360Step() {
    var $el = this.$galleryModal.find('[data-eyeva-image-gallery-modal-360]');
    var step = Number($el.css('--image-360-current')) || 0;
    var total = Number($el.css('--image-360-steps')) || DEFAULT_STEP;
    if (step > 0) {
      this.set360CurrentStep(step - 1, total);
    } else {
      this.set360CurrentStep(total - 1, total);
    }
  };
  _proto.play360 = function play360() {
    var _this5 = this;
    clearInterval(this.interval360);
    this.interval360 = setInterval(function () {
      _this5.next360Step();
    }, 100);
    this.$galleryModal.find('[data-eyeva-image-gallery-modal-360]').addClass('_playing');
  };
  _proto.pause360 = function pause360() {
    clearInterval(this.interval360);
    this.$galleryModal.find('[data-eyeva-image-gallery-modal-360]').removeClass('_playing');
  };
  return ImageGalleryModal;
}();
var CardImageGalleryModal = /*#__PURE__*/function (_ImageGalleryModal2) {
  function CardImageGalleryModal($scope, _temp) {
    var _this6;
    var _ref = _temp === void 0 ? {} : _temp,
      productId = _ref.productId,
      graphQLToken = _ref.graphQLToken,
      zoomSize = _ref.zoomSize,
      productSize = _ref.productSize,
      thumbSize = _ref.thumbSize,
      txtVideosLabel = _ref.txtVideosLabel,
      txtImages360Label = _ref.txtImages360Label,
      txtImagesLabel = _ref.txtImagesLabel;
    _this6 = _ImageGalleryModal2.call(this) || this;
    _this6.loadingModalTemplate = "\n        <div class=\"eyeva__imageGalleryModal-overlay\">\n            <div class=\"eyeva__imageGalleryModal\">\n                <div class=\"loadingOverlay eyeva__imageGalleryModal-loading\"></div>\n            </div>\n        </div>\n    ";
    _this6.$scope = $scope;
    _this6.productId = productId;
    _this6.graphQLToken = graphQLToken;
    _this6.zoomSize = zoomSize;
    _this6.productSize = productSize;
    _this6.thumbSize = thumbSize;
    _this6.txtVideosLabel = txtVideosLabel;
    _this6.txtImages360Label = txtImages360Label;
    _this6.txtImagesLabel = txtImagesLabel;
    return _this6;
  }
  _inheritsLoose(CardImageGalleryModal, _ImageGalleryModal2);
  var _proto2 = CardImageGalleryModal.prototype;
  _proto2.openLoadingModal = /*#__PURE__*/function () {
    var _openLoadingModal = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            this.destroyModal();
            this.$lastActiveElement = $(document.activeElement);
            this.$body.addClass('_galleryModal-opened');

            // display loading modal
            this.$galleryModal = $(mustache__WEBPACK_IMPORTED_MODULE_1__["default"].render(this.loadingModalTemplate));
            this.$galleryModal.hide().appendTo(this.$body);
            this.$galleryModal.addClass('_opening').show().removeClass('_opening');
          case 1:
            return _context.a(2);
        }
      }, _callee, this);
    }));
    function openLoadingModal() {
      return _openLoadingModal.apply(this, arguments);
    }
    return openLoadingModal;
  }();
  _proto2.loadModal = /*#__PURE__*/function () {
    var _loadModal = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var mainImage, mainImageSrcset, mainImageLinkElement, name, videosLabel, images360Label, imagesLabel, videos, images360, images, $galleryModal;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.n = 1;
            return this.fetchProduct();
          case 1:
            mainImage = this.images.find(function (image) {
              return image.isDefault;
            }) || this.images[0];
            mainImageSrcset = _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_3__.tools.imageSrcset.getSrcset(mainImage.urlTemplate);
            mainImageLinkElement = "\n            <a\n                href=\"" + mainImage.zoomUrl + "\"\n                data-image-gallery-new-image-url=\"" + mainImage.url + "\"\n                data-image-gallery-new-image-srcset=\"" + mainImageSrcset + "\"\n                data-image-gallery-zoom-image-url=\"" + mainImage.zoomUrl + "\"\n            ><img class=\"lazyload\" src=\"" + mainImage.thumbnailUrl + "\" data-srcset=\"" + mainImageSrcset + "\" data-sizes=\"auto\" alt=\"" + mainImage.altText + "\" /></a>";
            name = this.$scope.find('.card-title').text();
            videosLabel = this.txtVideosLabel || 'Videos';
            images360Label = this.txtImages360Label || '360 View';
            imagesLabel = this.txtImagesLabel || 'Product Images';
            videos = this.videos.map(function (video) {
              var url = new URL(video.url);
              var videoId = url.searchParams.get('v');
              return {
                linkElement: "\n                    <a\n                        class=\"productView-thumbnail-link\"\n                        href=\"" + video.url + "\"\n                        data-image-gallery-item-video-id=\"" + videoId + "\"\n                    >\n                        <img src=\"https://i.ytimg.com/vi/" + videoId + "/default.jpg\" />\n                        <svg aria-hidden=\"true\"><use href=\"#icon-play-solid\"></use></svg>\n                    </a>"
              };
            });
            images360 = this.images360.map(function (imageUrl) {
              var step = Number(imageUrl.split('#')[1]) || DEFAULT_STEP;
              return {
                linkElement: "\n                    <a\n                        class=\"productView-thumbnail-link\"\n                        href=\"" + imageUrl + "\"\n                        data-eyeva-image-gallery-modal-item-rotator=\"" + step + "\"\n                        data-image-gallery-new-image-url=\"" + imageUrl + "\"\n                        data-image-gallery-new-image-srcset=\"" + imageUrl + "\"\n                        data-image-gallery-zoom-image-url=\"" + imageUrl + "\"\n                    >\n                        <img src=\"" + imageUrl + "\" />\n                        <svg aria-hidden=\"true\"><use href=\"#icon-360\"></use></svg>\n                    </a>"
              };
            });
            images = this.images.map(function (image) {
              var imageSrcset = _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_3__.tools.imageSrcset.getSrcset(image.urlTemplate);
              return {
                linkElement: "\n                    <a\n                        class=\"productView-thumbnail-link\"\n                        href=\"" + image.zoomUrl + "\"\n                        data-eyeva-image-gallery-modal-item\n                        data-image-gallery-new-image-url=\"" + image.url + "\"\n                        data-image-gallery-new-image-srcset=\"" + imageSrcset + "\"\n                        data-image-gallery-zoom-image-url=\"" + image.zoomUrl + "\"\n                    >\n                        <img class=\"lazyload\" src=\"" + image.thumbnailUrl + "\" data-srcset=\"" + imageSrcset + "\" data-sizes=\"auto\" alt=\"" + image.altText + "\" />\n                    </a>"
              };
            });
            $galleryModal = $(mustache__WEBPACK_IMPORTED_MODULE_1__["default"].render(this.modalTemplate, {
              mainImageLinkElement: mainImageLinkElement,
              name: name,
              videosLabel: videosLabel,
              images360Label: images360Label,
              imagesLabel: imagesLabel,
              videos: videos,
              images360: images360,
              images: images
            })); // replace loading modal with the actual modal
            this.$galleryModal.html($galleryModal.html());
            this.initImageZoom();
            this.focusTrap = (0,focus_trap__WEBPACK_IMPORTED_MODULE_2__.createFocusTrap)(this.$galleryModal.get(0), {
              escapeDeactivates: false,
              returnFocusOnDeactivate: false,
              allowOutsideClick: true
            });
            this.bindEvents();
          case 2:
            return _context2.a(2);
        }
      }, _callee2, this);
    }));
    function loadModal() {
      return _loadModal.apply(this, arguments);
    }
    return loadModal;
  }();
  _proto2.openModal = function openModal(_temp2) {
    var _this7 = this;
    var _ref2 = _temp2 === void 0 ? {} : _temp2,
      _ref2$firstVideo = _ref2.firstVideo,
      firstVideo = _ref2$firstVideo === void 0 ? false : _ref2$firstVideo,
      _ref2$first = _ref2.first360,
      first360 = _ref2$first === void 0 ? false : _ref2$first;
    this.openLoadingModal();
    this.loadModal().then(function () {
      if (firstVideo) {
        var videoId = _this7.$galleryModal.find('[data-image-gallery-item-video-id]').first().data('imageGalleryItemVideoId');
        _this7.setMainVideo(videoId);
      }
      if (first360) {
        var $el = _this7.$galleryModal.find('[data-eyeva-image-gallery-modal-item-rotator]').first();
        _this7.setMain360($el.data('imageGalleryNewImageUrl'), $el.data('imageGalleryNewImageSrcset'), $el.data('imageGalleryZoomImageUrl'), $el.data('eyevaImageGalleryModalItemRotator'));
      }
      _this7.focusTrap.activate();
      setTimeout(function () {
        _this7.$galleryModal.find('[data-eyeva-image-gallery-modal-close]').trigger('focus');
      }, 200);
    });
  };
  _proto2.fetchProduct = /*#__PURE__*/function () {
    var _fetchProduct = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
      var _this$zoomSize$split$, zoomWidth, zoomHeight, _this$productSize$spl, imageWidth, imageHeight, _this$thumbSize$split, thumbWidth, thumbHeight, resp, _ref3, images, videos, images360;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            if (!(this.images || this.videos || this.images360)) {
              _context3.n = 1;
              break;
            }
            return _context3.a(2);
          case 1:
            _this$zoomSize$split$ = this.zoomSize.split('x').map(Number), zoomWidth = _this$zoomSize$split$[0], zoomHeight = _this$zoomSize$split$[1];
            _this$productSize$spl = this.productSize.split('x').map(Number), imageWidth = _this$productSize$spl[0], imageHeight = _this$productSize$spl[1];
            _this$thumbSize$split = this.thumbSize.split('x').map(Number), thumbWidth = _this$thumbSize$split[0], thumbHeight = _this$thumbSize$split[1];
            _context3.n = 2;
            return $.ajax({
              url: '/graphql',
              method: 'POST',
              data: JSON.stringify({
                query: "\n                    query(\n                        $productId: Int!,\n                        $zoomWidth: Int!,\n                        $zoomHeight: Int!,\n                        $imageWidth: Int!,\n                        $imageHeight: Int!,\n                        $thumbWidth: Int!,\n                        $thumbHeight: Int!\n                    ) {\n                        site {\n                            product(entityId: $productId) {\n                                images {\n                                    edges {\n                                        node {\n                                            altText\n                                            isDefault\n                                            url(width: $imageWidth, height: $imageHeight)\n                                            thumbnailUrl: url(width: $thumbWidth, height: $thumbHeight)\n                                            zoomUrl: url(width: $zoomWidth, height: $zoomHeight)\n                                            urlTemplate\n                                        }\n                                    }\n                                }\n                                customFields(names: [\"__@360\"]) {\n                                    edges {\n                                        node {\n                                            name\n                                            value\n                                        }\n                                    }\n                                }\n                                videos {\n                                    edges {\n                                        node {\n                                            title\n                                            url\n                                        }\n                                    }\n                                }\n                            }\n                        }\n                    }\n                ",
                variables: {
                  productId: this.productId,
                  zoomWidth: zoomWidth,
                  zoomHeight: zoomHeight,
                  imageWidth: imageWidth,
                  imageHeight: imageHeight,
                  thumbWidth: thumbWidth,
                  thumbHeight: thumbHeight
                }
              }),
              headers: {
                'Content-Type': 'application/json',
                Authorization: "Bearer " + this.graphQLToken
              },
              xhrFields: {
                withCredentials: true
              }
            });
          case 2:
            resp = _context3.v;
            _ref3 = [resp.data.site.product.images.edges.map(function (_ref4) {
              var node = _ref4.node;
              return node;
            }), resp.data.site.product.videos.edges.map(function (_ref5) {
              var node = _ref5.node;
              return node;
            }), resp.data.site.product.customFields.edges.filter(function (_ref6) {
              var node = _ref6.node;
              return node.name === '__@360';
            }).map(function (_ref7) {
              var node = _ref7.node;
              return node.value;
            })], images = _ref3[0], videos = _ref3[1], images360 = _ref3[2];
            /**
             * @type {Array<{altText: string, isDefault: boolean, url?: string, thumbnailUrl?: string, zoomUrl?: string, urlTemplate?: string}>}
             */
            this.images = images;

            /**
             * @type {Array<{title: string, url: string}>}
             */
            this.videos = videos;

            /**
             * @type {string[]}
             */
            this.images360 = images360;
          case 3:
            return _context3.a(2);
        }
      }, _callee3, this);
    }));
    function fetchProduct() {
      return _fetchProduct.apply(this, arguments);
    }
    return fetchProduct;
  }();
  return CardImageGalleryModal;
}(ImageGalleryModal);
var ImageGallery = /*#__PURE__*/function (_CornerstoneImageGall) {
  function ImageGallery($gallery) {
    var _this8;
    _this8 = _CornerstoneImageGall.call(this, $gallery) || this;
    _this8.imageGalleryModal = new ImageGalleryModal(_this8, $gallery);
    return _this8;
  }
  _inheritsLoose(ImageGallery, _CornerstoneImageGall);
  var _proto3 = ImageGallery.prototype;
  _proto3.bindEvents = function bindEvents() {
    _CornerstoneImageGall.prototype.bindEvents.call(this);
    this.imageGalleryModal.bindEvents();
  };
  return ImageGallery;
}(_theme_product_image_gallery__WEBPACK_IMPORTED_MODULE_4__["default"]);


/***/ },

/***/ "./assets/js/papathemes/eyeva/product-details.js"
/*!*******************************************************!*\
  !*** ./assets/js/papathemes/eyeva/product-details.js ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ProductDetails)
/* harmony export */ });
/* harmony import */ var _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @bigcommerce/stencil-utils */ "./node_modules/@bigcommerce/stencil-utils/src/main.js");
/* harmony import */ var mustache__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! mustache */ "./node_modules/mustache/mustache.mjs");
/* harmony import */ var _theme_common_product_details__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../theme/common/product-details */ "./assets/js/theme/common/product-details.js");
/* harmony import */ var _theme_global_modal__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../theme/global/modal */ "./assets/js/theme/global/modal.js");
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../utils */ "./assets/js/papathemes/utils.js");
/* harmony import */ var _sale_countdown__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../sale-countdown */ "./assets/js/papathemes/sale-countdown.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
function _regeneratorValues(e) { if (null != e) { var t = e["function" == typeof Symbol && Symbol.iterator || "@@iterator"], r = 0; if (t) return t.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) return { next: function next() { return e && r >= e.length && (e = void 0), { value: e && e[r++], done: !e }; } }; } throw new TypeError(typeof e + " is not iterable"); }
function _createForOfIteratorHelperLoose(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (t) return (t = t.call(r)).next.bind(t); if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var o = 0; return function () { return o >= r.length ? { done: !0 } : { done: !1, value: r[o++] }; }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _inheritsLoose(t, o) { t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
/* eslint-disable no-console */
/* eslint-disable camelcase */
// import utils from '@bigcommerce/stencil-utils';






var DEBUG_LOG = false;
var normalizeOptionString = function normalizeOptionString(s) {
  return s.replace(/:/g, "").replace(/\s{2,}/g, " ").toLowerCase();
};
function equalOptionString(a, b) {
  return normalizeOptionString(a) === normalizeOptionString(b);
}

/**
 * Check if two arrays are equal regardless of order
 *
 * @param {Array} arr1
 * @param {Array} arr2
 * @returns {boolean}
 */
function areArraysEqualUnordered(arr1, arr2) {
  var _arr1 = arr1.slice().sort(function (a, b) {
    return a - b;
  });
  var _arr2 = arr2.slice().sort(function (a, b) {
    return a - b;
  });
  return _arr1.length === _arr2.length && _arr1.every(function (value, index) {
    return value === _arr2[index];
  });
}
var cachedSettings;

/**
 * Handle multiple promises with a concurrency limit (e.g., processing only 10 promises at a time out of 10)
 *
 * @param {Array<Function<T>} promises functions that return a promise
 * @param {*} limit number of promises to process at a time
 * @returns {Promise<Array<T>>} results of all promises
 */
function handlePromisesWithLimit(_x, _x2) {
  return _handlePromisesWithLimit.apply(this, arguments);
}
function _handlePromisesWithLimit() {
  _handlePromisesWithLimit = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9(promises, limit) {
    var results, executing, _loop, _iterator, _step;
    return _regenerator().w(function (_context0) {
      while (1) switch (_context0.n) {
        case 0:
          if (limit === void 0) {
            limit = 10;
          }
          results = [];
          executing = []; // Track the promises currently executing
          _loop = /*#__PURE__*/_regenerator().m(function _loop() {
            var promise, p;
            return _regenerator().w(function (_context9) {
              while (1) switch (_context9.n) {
                case 0:
                  promise = _step.value;
                  // Start the promise and add it to the executing list
                  p = promise().then(function (result) {
                    // Remove the finished promise from executing list
                    executing.splice(executing.indexOf(p), 1);
                    return result;
                  });
                  results.push(p);
                  executing.push(p);

                  // If we're at the limit, wait for the first to finish
                  if (!(executing.length >= limit)) {
                    _context9.n = 1;
                    break;
                  }
                  _context9.n = 1;
                  return Promise.race(executing);
                case 1:
                  return _context9.a(2);
              }
            }, _loop);
          });
          _iterator = _createForOfIteratorHelperLoose(promises);
        case 1:
          if ((_step = _iterator()).done) {
            _context0.n = 3;
            break;
          }
          return _context0.d(_regeneratorValues(_loop()), 2);
        case 2:
          _context0.n = 1;
          break;
        case 3:
          return _context0.a(2, Promise.all(results));
      }
    }, _callee9);
  }));
  return _handlePromisesWithLimit.apply(this, arguments);
}
var ProductDetails = /*#__PURE__*/function (_CornerstoneProductDe) {
  function ProductDetails($scope) {
    var _this;
    (0,_utils__WEBPACK_IMPORTED_MODULE_4__.fixFormElementUniqueIds)($scope);
    for (var _len = arguments.length, _args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
      _args[_key - 1] = arguments[_key];
    }
    _this = _CornerstoneProductDe.call.apply(_CornerstoneProductDe, [this, $scope].concat(_args)) || this;
    _this.modifiersModalOverlayTemplate = "\n        <div class=\"eyeva__productView-modifiersModal-overlay\" data-eyeva-modifiers-modal-overlay></div>\n    ";
    _this.modifiersModalTemplate = "\n        <div class=\"eyeva__productView-modifiersModal\" data-eyeva-modifiers-modal>\n            <div class=\"eyeva__productView-modifiersModal-panel\">\n                <div class=\"eyeva__productView-modifiersModal-header\">\n                    <button class=\"eyeva__productView-modifiersModal-close-button\" type=\"button\" title=\"Close\" data-eyeva-modifiers-modal-close>\n                        <span class=\"aria-description--hidden\">Close</span>\n                        <span class=\"icon\" aria-hidden=\"true\">\n                            <svg><use href=\"#icon-xmark-large\"></use></svg>\n                        </span>\n                    </button>\n                    <button class=\"eyeva__productView-modifiersModal-back-button\" type=\"button\" title=\"Back\" data-eyeva-modifiers-modal-back>\n                        <span class=\"aria-description--hidden\">Back</span>\n                        <span class=\"icon\" aria-hidden=\"true\">\n                            <svg><use href=\"#icon-arrow-left-long\"></use></svg>\n                        </span>\n                    </button>\n                    <h2 class=\"eyeva__productView-modifiersModal-header-title\"><%&productTitle%></h2>\n                </div>\n                <div class=\"eyeva__productView-modifiersModal-content\" data-eyeva-modifiers-modal-content>\n                    <h3 class=\"eyeva__productView-modifiersModal-title\" data-eyeva-modifiers-modal-title>\n                        <!-- contain current step's title -->\n                    </h3>\n                    <div class=\"eyeva__productView-modifiersModal-options\" data-eyeva-modifiers-modal-options>\n                        <!-- contains modifiers -->\n                    </div>\n                    <div class=\"eyeva__productView-modifiersModal-summary\" data-eyeva-modifiers-modal-summary>\n                        <!-- contains summary -->\n                    </div>\n                    <div class=\"eyeva__productView-modifiersModal-complete\" data-eyeva-modifiers-modal-complete>\n                        <!-- contains add to cart button & qty box -->\n                    </div>\n                </div>\n                <div class=\"eyeva__productView-modifiersModal-footer\" data-eyeva-modifiers-modal-footer>\n                    <div class=\"eyeva__productView-modifiersModal-continue\">\n                        <button class=\"button button--primary\" type=\"button\" data-eyeva-modifiers-modal-continue>\n                            <%txtContinue%>\n                        </button>\n                    </div>\n                    <div class=\"eyeva__productView-modifiersModal-footer-subtotal\" data-eyeva-modifiers-modal-footer-subtotal>\n                        <!-- contains subtotal -->\n                    </div>\n                </div>\n            </div>\n            <div class=\"eyeva__productView-modifiersModal-image\">\n                <%#mainImageUrl%>\n                    <img\n                        src=\"<%mainImageUrl%>\"\n                        data-srcset=\"<%mainImageSrcset%>\"\n                        data-zoom-image=\"<%zoomImageUrl%>\"\n                        data-sizes=\"auto\"\n                        class=\"lazyload\"\n                        data-eyeva-modifiers-modal-img />\n                <%/mainImageUrl%>\n            </div>\n        </div>\n    ";
    _this.optionTooltipTemplate = "\n        <div class=\"eyeva__productView-option-tooltip\">\n            <span class=\"eyeva__productView-tooltip-trigger\" role=\"button\" tabindex=\"0\" aria-label=\"More information\" title=\"More information\">i</span>\n            <span class=\"eyeva__productView-tooltip-bubble\"><%tooltip%></span>\n        </div>\n    ";
    _this.optionValueTooltipTemplate = "\n        <span class=\"eyeva__productView-value-tooltip\">\n            <span class=\"eyeva__productView-tooltip-trigger\" role=\"button\" tabindex=\"0\" aria-label=\"More information\" title=\"More information\">i</span>\n            <span class=\"eyeva__productView-tooltip-bubble\"><%tooltip%></span>\n        </span>\n    ";
    _this.optionValueTooltipHeadingTemplate = "\n        <div class=\"eyeva__productView-value-tooltip-heading\"><%heading%></div>\n    ";
    _this.optionPriceTemplate = "\n        <div class=\"eyeva__productView-option-price-group\">\n            <%#preloader%>\n                <div class=\"eyeva__productView-option-price _preloader\">...</div>\n            <%/preloader%>\n            <%#priceWithTax%>\n                <div class=\"eyeva__productView-option-price _withTax\">\n                    <%#nonSalePriceWithTax%>\n                        <span class=\"eyeva__productView-option-price-old _withTax price\" data-value=\"<%nonSalePriceWithTaxValue%>\"><%nonSalePriceWithTax%></span>\n                    <%/nonSalePriceWithTax%>\n                    <span class=\"eyeva__productView-option-price-now _withTax price\" data-value=\"<%priceWithTaxValue%>\"><%priceWithTax%></span>\n                </div>\n            <%/priceWithTax%>\n            <%#priceWithoutTax%>\n                <div class=\"eyeva__productView-option-price _withoutTax\">\n                    <%#nonSalePriceWithoutTax%>\n                        <span class=\"eyeva__productView-option-price-old _withoutTax price\" data-value=\"<%nonSalePriceWithoutTaxValue%>\"><%nonSalePriceWithoutTax%></span>\n                    <%/nonSalePriceWithoutTax%>\n                    <span class=\"eyeva__productView-option-price-now _withoutTax price\" data-value=\"<%priceWithoutTaxValue%>\"><%priceWithoutTax%></span>\n                </div>\n            <%/priceWithoutTax%>\n        </div>\n    ";
    _this.optionPricePlainTemplate = "\n        <%#priceWithTax%>\n            (<%priceWithTax%>)\n        <%/priceWithTax%>\n        <%^priceWithTax%>\n            <%#priceWithoutTax%>\n                (<%priceWithoutTax%>)\n            <%/priceWithoutTax%>\n        <%/priceWithTax%>\n    ";
    _this.subtotalTemplate = "\n        <div class=\"eyeva__productView-option-subtotal-group\">\n            <div class=\"eyeva__productView-option-subtotal-group-label\"><%txtSubtotal%></div>\n            <%#preloader%>\n                <div class=\"eyeva__productView-option-subtotal _preloader\">...</div>\n            <%/preloader%>\n            <%#priceWithTax%>\n                <div class=\"eyeva__productView-option-subtotal _withTax\">\n                    <%#nonSalePriceWithTax%>\n                        <span class=\"eyeva__productView-option-subtotal-old _withTax price\" data-value=\"<%nonSalePriceWithTaxValue%>\"><%nonSalePriceWithTax%></span>\n                    <%/nonSalePriceWithTax%>\n                    <span class=\"eyeva__productView-option-subtotal-now _withTax price\" data-value=\"<%priceWithTaxValue%>\"><%priceWithTax%></span>\n                </div>\n            <%/priceWithTax%>\n            <%#priceWithoutTax%>\n                <div class=\"eyeva__productView-option-subtotal _withoutTax\">\n                    <%#nonSalePriceWithoutTax%>\n                        <span class=\"eyeva__productView-option-subtotal-old _withoutTax price\" data-value=\"<%nonSalePriceWithoutTaxValue%>\"><%nonSalePriceWithoutTax%></span>\n                    <%/nonSalePriceWithoutTax%>\n                    <span class=\"eyeva__productView-option-subtotal-now _withoutTax price\" data-value=\"<%priceWithoutTaxValue%>\"><%priceWithoutTax%></span>\n                </div>\n            <%/priceWithoutTax%>\n        </div>\n    ";
    _this.summaryTemplate = "\n        <div class=\"eyeva__productView-summaryOptions\">\n            <%#options%>\n                <div class=\"eyeva__productView-summaryOptions-option\">\n                    <span class=\"eyeva__productView-summaryOptions-option-name\"><%name%></span>\n                    <span class=\"eyeva__productView-summaryOptions-option-value\"><%value%></span>\n                    <span class=\"eyeva__productView-summaryOptions-option-prices\"><%&priceHtml%></span>\n                </div>\n            <%/options%>\n        </div>\n    ";
    _this.showPriceFree = false;
    _this.showPriceZero = false;
    _this.addToCartWrapperSelector = ".add-to-cart-wrapper";
    /**
     * Cache for function `fetchOptionPrice`
     * @type {Object<string, { pricesWithTax: { basePrice: { value: number, currencyCode: string }, price: { value: number, currencyCode: string }, salePrice: { value: number, currencyCode: string } }, pricesWithoutTax: { basePrice: { value: number, currencyCode: string }, price: { value: number, currencyCode: string }, salePrice: { value: number, currencyCode: string } } }>}
     */
    _this.fetchOptionPriceCache = {};
    _this.console = {
      log: function log() {
        if (DEBUG_LOG) {
          var _console;
          (_console = console).log.apply(_console, arguments);
        }
      }
    };
    var $form = _this.$scope.find("[data-cart-item-add]");
    var $chooseOptionsBtn = $form.find("[data-eyeva-product-option-open]");

    /**
     * @type {number}
     */
    _this.productId = Number($form.find('[name="product_id"]').val());
    _this.refreshProductMetadata($form);

    /**
     * Enable or disable modifiers modal feature
     * @type {boolean}
     */
    // enable modifiers modal if our choose options button appears in the product details
    _this.enableModifiersModal = $chooseOptionsBtn.length > 0;
    if (_this.enableModifiersModal) {
      _this.createModifiersModal();
    }
    _this.bindProductEditEvents();
    _this.bindStickyAddToCartEvents();
    _this.bindModalDestroy();
    _this.initOptionStepper();
    _this.syncProductCardQty();
    _this.initSaleCountdown();
    _this.bindRenewingDataPlanVisibility();
    _this.renderInlineOptionTooltips();
    _this.renderSpecTooltips();
    _this.initInlineOptionPriceHints();
    $("body").trigger("update-wishlist-buttons", [_this.$scope]);
    return _this;
  }
  _inheritsLoose(ProductDetails, _CornerstoneProductDe);
  var _proto = ProductDetails.prototype;
  _proto.refreshProductMetadata = function refreshProductMetadata($form) {
    if ($form === void 0) {
      $form = this.$scope.find("[data-cart-item-add]").first();
    }
    var parseMetadata = function parseMetadata(selector) {
      var text = $form.find(selector).first().text();
      if (text) {
        try {
          return JSON.parse(text);
        } catch (e) {
          // Ignore invalid metadata payloads.
        }
      }
      return [];
    };

    /**
     * @type {Array<{name: string, value: string}>}
     */
    this.customFields = parseMetadata("[data-eyeva-product-custom-fields]");

    /**
     * @type {Array<{
     *   id: number,
     *   display_name: string,
     *   state: 'modifier' | 'variant_option',
     *   partial: 'swatch' | 'set-rectangle' | 'set-select' | 'set-radio'
     *     | 'input-text' | 'input-numbers' | 'input-checkbox' | 'input-file'
     *     | 'date' | 'textarea' | 'product-list',
     *   required: boolean,
     *   prefill?: string,
     *   selected_date?: {
     *     day: string,
     *     month: string,
     *     year: string
     *   },
     *   checked?: boolean,
     *   noValue?: number,
     *   value?: number,
     *   values?: Array<{
     *     id: number,
     *     label: string,
     *     selected: boolean,
     *     data: string | Array<string>
     *   }>
     * }>}
     */
    this.productOptions = parseMetadata("[data-eyeva-product-options]");
    this.console.log("ProductDetails.customFields:", this.customFields);
    this.console.log("ProductDetails.productOptions:", this.productOptions);
  };
  _proto.getViewModel = function getViewModel() {
    var _CornerstoneProductDe2;
    for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
      args[_key2] = arguments[_key2];
    }
    var model = (_CornerstoneProductDe2 = _CornerstoneProductDe.prototype.getViewModel).call.apply(_CornerstoneProductDe2, [this].concat(args));
    model.$updateProductWrapper = this.$updateProductWrapper;
    return model;
  };
  _proto.updateDefaultAttributesForOOS = function updateDefaultAttributesForOOS(data) {
    _CornerstoneProductDe.prototype.updateDefaultAttributesForOOS.call(this, data);
    var $btn = this.$updateProductWrapper.find("input, button");
    if (!data.purchasable || !data.instock) {
      $btn.prop("disabled", true);
    } else {
      $btn.prop("disabled", false);
    }
  }

  /**
   * Override the method to support edit product in cart
   * @param {Event} event
   * @param {HTMLFormElement} form
   */;
  _proto.addProductToCart = function addProductToCart(event, form) {
    if (event.editProductInCart) {
      $(form).find('input[name="action"]').val("EditProductFieldsInCart");
      this.editProductToCart(event, form);
    } else {
      $(form).find('input[name="action"]').val("add");
      _CornerstoneProductDe.prototype.addProductToCart.call(this, event, form);
    }
  }

  /**
   * Edit product in cart.
   * Almost clone from addProductToCart method from the parent class.
   * @param {Event} event
   * @param {HTMLFormElement} form
   * @returns {void}
   */;
  _proto.editProductToCart =
  /*#__PURE__*/
  function () {
    var _editProductToCart = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(event, form) {
      var _this2 = this;
      var $saveBtn, originalBtnVal, waitMessage, formData, success, failure, itemId, newQty, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.p = _context.n) {
          case 0:
            $saveBtn = $("[data-update-product-wrapper]", $(event.target)).find("input, button");
            originalBtnVal = $saveBtn.val();
            waitMessage = $saveBtn.data("waitMessage"); // Do not do AJAX if browser doesn't support FormData
            if (!(window.FormData === undefined)) {
              _context.n = 1;
              break;
            }
            return _context.a(2);
          case 1:
            formData = new FormData(form); // Prevent default
            event.preventDefault();
            $saveBtn.val(waitMessage).prop("disabled", true);
            this.$overlay.show();
            this.setLiveRegionAttributes($saveBtn.next(), "status", "polite");
            success = function success(response) {
              $saveBtn.val(originalBtnVal).prop("disabled", false);
              _this2.$overlay.hide();
              if (typeof _this2.context.editProductCallback === "function") {
                _this2.context.editProductCallback(response);
              }
            };
            failure = function failure(errorText) {
              // Strip the HTML from the error message
              var tmp = document.createElement("DIV");
              tmp.innerHTML = errorText;
              if (!_this2.checkIsQuickViewChild($saveBtn)) {
                (0,_theme_global_modal__WEBPACK_IMPORTED_MODULE_3__.alertModal)().$preModalFocusedEl = $saveBtn;
              }
              return (0,_theme_global_modal__WEBPACK_IMPORTED_MODULE_3__.showAlertModal)(tmp.textContent || tmp.innerText);
            };
            if (!this.context.editProductQuantity) {
              _context.n = 5;
              break;
            }
            itemId = formData.get("item_id");
            newQty = formData.get("qty[]");
            _context.p = 2;
            _context.n = 3;
            return this.updateCartItemQuantity(itemId, newQty);
          case 3:
            _context.n = 5;
            break;
          case 4:
            _context.p = 4;
            _t = _context.v;
            return _context.a(2, failure(_t));
          case 5:
            _context.n = 6;
            return $.ajax({
              type: "POST",
              url: form.getAttribute("action"),
              data: formData,
              processData: false,
              contentType: false
            }).done(function (response) {
              return success(response);
            }).fail(function (_xhr, _status, error) {
              return failure(error);
            });
          case 6:
            return _context.a(2);
        }
      }, _callee, this, [[2, 4]]);
    }));
    function editProductToCart(_x3, _x4) {
      return _editProductToCart.apply(this, arguments);
    }
    return editProductToCart;
  }();
  _proto.updateCartItemQuantity = function updateCartItemQuantity(itemId, newQty) {
    return new Promise(function (resolve, reject) {
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_0__["default"].api.cart.itemUpdate(itemId, newQty, function (err, response) {
        var _response$data;
        if (err) {
          return reject(err);
        }
        if ((response == null || (_response$data = response.data) == null ? void 0 : _response$data.status) !== "succeed") {
          reject(response.data.errors.join("\n"));
        } else {
          resolve(response);
        }
      });
    });
  }

  /**
   * When click on the Add New to Cart button, trigger the form submit event with `addNewToCart` flag
   * so that new product is always added to cart regardless of edit product in cart or not
   */;
  _proto.bindProductEditEvents = function bindProductEditEvents() {
    var submitEvent = $.Event("submit", {
      editProductInCart: true
    });
    var $form = this.$scope.find("[data-cart-item-add]");
    this.$updateProductWrapper.find("input, button").on("click", function (event) {
      event.preventDefault();
      $form.trigger(submitEvent);
    });
  };
  _proto.bindStickyAddToCartEvents = function bindStickyAddToCartEvents() {
    var _this3 = this;
    var handleStickyAddToCartClick = function handleStickyAddToCartClick(event) {
      event.preventDefault();
      var $button = $(event.currentTarget);
      if ($button.prop("disabled") || $button.attr("aria-disabled") === "true") {
        return;
      }
      var $form = _this3.$scope.find("form[data-cart-item-add]").first();
      if (!$form.length) {
        return;
      }
      var $stickyQty = $button.siblings(".productView-sticky-add-to-cart").find('.mobile-increment input[name="qty[]"]').first();
      var $formQty = $form.find('[data-quantity-change] input[name="qty[]"]').first();
      if ($stickyQty.length && $formQty.length && $formQty.val() !== $stickyQty.val()) {
        $formQty.val($stickyQty.val()).trigger("change");
      }
      var form = $form[0];
      if (form && !form.checkValidity()) {
        var invalidField = form.querySelector(":invalid");
        if (invalidField != null && invalidField.scrollIntoView) {
          invalidField.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });
        }
        if (invalidField != null && invalidField.focus) {
          invalidField.focus();
        }
        if (typeof form.reportValidity === "function") {
          form.reportValidity();
        } else if (invalidField != null && invalidField.reportValidity) {
          invalidField.reportValidity();
        }
        return;
      }
      $form.trigger("submit");
    };
    this.$scope.find("#sticky-add-to-cart").off("click.eyevaStickyAddToCart").on("click.eyevaStickyAddToCart", handleStickyAddToCartClick);
  };
  _proto.bindModalDestroy = function bindModalDestroy() {
    var _this4 = this;
    // destroy the image gallery modal when quick-view modal is closed
    // to prevent memory leak
    this.$scope.closest(".modal").one(_theme_global_modal__WEBPACK_IMPORTED_MODULE_3__.ModalEvents.closed, function () {
      _this4.imageGallery.imageGalleryModal.destroyModal();
    });
  };
  _proto.initOptionStepper = function initOptionStepper() {
    this.$scope.find("[data-product-option-stepper]").each(function (_i, formFieldEl) {
      var $formField = $(formFieldEl);
      var $dec = $formField.find('[data-action="dec"]');
      var $inc = $formField.find('[data-action="inc"]');
      var $check = $formField.find('[data-action="check"]');
      var init = function init() {
        $formField.find(".form-radio").addClass("_checking");
        var $radios = $formField.find(".form-radio:visible");
        var $checked = $radios.filter(":checked");
        var $first = $radios.first();
        if ($checked.length > 0) {
          var i = $radios.index($checked);
          $dec.prop("disabled", i === 0);
          $inc.prop("disabled", i === $radios.length - 1);
          $check.addClass("_checked");
        } else if ($first.length > 0) {
          $dec.prop("disabled", true);
          $inc.prop("disabled", false);
        }
        $formField.find(".form-radio").removeClass("_checking");
      };
      init();
      var select = function select(inc) {
        $formField.find(".form-radio").addClass("_checking");
        var $radios = $formField.find(".form-radio:visible");
        var $checked = $radios.filter(":checked");
        var $first = $radios.first();
        if ($checked.length > 0) {
          // found checked radio
          var i = $radios.index($checked);
          if (inc) {
            // select the next radio
            if (i < $radios.length - 1) {
              $radios.eq(i + 1).prop("checked", true).trigger("change");
              $dec.prop("disabled", false);
              $inc.prop("disabled", i + 1 === $radios.length - 1);
            }
          } else if (i > 0) {
            // select the previous radio
            $radios.eq(i - 1).prop("checked", true).trigger("change");
            $inc.prop("disabled", false);
            $dec.prop("disabled", i - 1 === 0);
          }
          $check.addClass("_checked");
        } else if ($first.length > 0) {
          // no checked radio, and found the first radio
          if (inc && $first.filter('[value=""], [value="0"]').length > 0) {
            // if + and first option is 'none', ignore the none option, select the first valued option
            $radios.not($first).first().prop("checked", true).trigger("change");
            $dec.prop("disabled", false);
            $inc.prop("disabled", $radios.length === 2);
          } else {
            // else, select the first radio
            $first.prop("checked", true).trigger("change");
            $dec.prop("disabled", true);
            $inc.prop("disabled", $radios.length === 1);
          }
          $check.addClass("_checked");
        }

        // if the checked radio is 'none' then uncheck the check button
        if ($formField.find(".form-radio:checked").filter('[value=""], [value="0"]').length > 0) {
          $check.removeClass("_checked");
        }
        $formField.find(".form-radio").removeClass("_checking");
      };
      $dec.on("click", function (event) {
        event.preventDefault();
        select(false);
      });
      $inc.on("click", function (event) {
        event.preventDefault();
        select(true);
      });
      $check.on("click", function (event) {
        event.preventDefault();
        if ($check.hasClass("_checked")) {
          // uncheck the checked radio and select the 'none' radio
          var $uncheck = $formField.find(".form-radio:checked").prop("checked", false);
          var $none = $formField.find(".form-radio").filter('[value=""], [value="0"]').prop("checked", true);
          if ($none.length > 0) $none.trigger("change");else if ($uncheck.length) $uncheck.trigger("change");
          $check.removeClass("_checked");
        } else {
          select(true);
        }
      });
    });
  }

  /**
   * Sync product quantity with qty of the corresponding product card
   */;
  _proto.syncProductCardQty = function syncProductCardQty() {
    if (this.context.editProductQuantity) return; // stop if edit product in cart

    var cardQty = $("[data-card-quantity-change] input[name=\"qty_" + this.productId + "\"]").val();
    if (!cardQty) return;
    var $qty = this.$scope.find('[data-quantity-change] input[name="qty[]"]');
    var qty = $qty.val();
    if ($qty.length > 0 && qty !== cardQty) {
      $qty.val(cardQty).trigger("change");
    }
  };
  _proto.initSaleCountdown = function initSaleCountdown() {
    var txtSaleCountdownJSON = this.context.txtSaleCountdownJSON;
    var $el = this.$scope.find("[data-sale-countdown-date]");
    $el.data("saleCountdownTranslations", {
      end_in: $el.data("saleCountdownLabel")
    });
    _sale_countdown__WEBPACK_IMPORTED_MODULE_5__["default"].configure({
      txtSaleCountdownJSON: txtSaleCountdownJSON
    });
    _sale_countdown__WEBPACK_IMPORTED_MODULE_5__["default"].add($el);
  };
  _proto.bindRenewingDataPlanVisibility = function bindRenewingDataPlanVisibility() {
    var _this5 = this;
    this.$scope.off("change.eyevaRenewingDataPlan", '[name="attribute[13303]"]');
    this.$scope.on("change.eyevaRenewingDataPlan", '[name="attribute[13303]"]', function () {
      _this5.toggleRenewingDataPlanFields();
    });
    this.toggleRenewingDataPlanFields();
  };
  _proto.toggleRenewingDataPlanFields = function toggleRenewingDataPlanFields() {
    var _this6 = this;
    var $form = this.$scope.find("[data-cart-item-add]").first();
    var $productOptionsEl = $form.find("[data-product-option-change]").first();
    if ($productOptionsEl.length === 0) {
      return;
    }
    var $renewingRadio = $productOptionsEl.find('[name="attribute[13303]"][value="1698"]').first();
    if ($renewingRadio.length === 0) {
      return;
    }
    var shouldHideFields = $renewingRadio.is(":checked");
    var fieldIds = [13304, 13305, 13306];
    fieldIds.forEach(function (fieldId) {
      var $field = $productOptionsEl.find("[data-product-attribute-id=\"" + fieldId + "\"]").first();
      if ($field.length === 0) {
        return;
      }
      if (shouldHideFields) {
        _this6.disableHiddenModifierField($field);
        $field.css("display", "none").attr("aria-hidden", "true").removeClass("form-field--error");
      } else {
        _this6.enableShownModifierField($field);
        $field.css("display", "").attr("aria-hidden", "false");
      }
    });
  };
  _proto.disableHiddenModifierField = function disableHiddenModifierField($field) {
    $field.find('input:not([type="hidden"]), select, textarea').each(function (_i, el) {
      var $el = $(el);
      if (!$el.is("[data-eyeva-original-required]")) {
        $el.attr("data-eyeva-original-required", $el.prop("required") ? "true" : "false");
      }
      $el.prop("required", false).removeAttr("required");
      if ($el.is(":checkbox, :radio")) {
        $el.prop("checked", false);
      } else if ($el.is("select")) {
        $el.prop("selectedIndex", 0);
      } else {
        $el.val("");
      }
    });
  };
  _proto.enableShownModifierField = function enableShownModifierField($field) {
    $field.find('input:not([type="hidden"]), select, textarea').each(function (_i, el) {
      var $el = $(el);
      var originalRequired = $el.attr("data-eyeva-original-required") === "true";
      $el.prop("required", originalRequired);
      if (originalRequired) {
        $el.attr("required", "");
      } else {
        $el.removeAttr("required");
      }
    });
  };
  _proto.updateView = function updateView(data) {
    var _CornerstoneProductDe3,
      _this7 = this;
    for (var _len3 = arguments.length, args = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) {
      args[_key3 - 1] = arguments[_key3];
    }
    (_CornerstoneProductDe3 = _CornerstoneProductDe.prototype.updateView).call.apply(_CornerstoneProductDe3, [this, data].concat(args));
    this.refreshProductMetadata();
    this.toggleRenewingDataPlanFields();
    this.renderInlineOptionTooltips();
    this.updateSalePercent(data);
    this.updateShippingCountdown(data);
    if (this.enableModifiersModal) {
      this.$scope.find("[data-eyeva-product-option-open]").prop("disabled", !(data != null && data.purchasable));
      if (this.$scope.find("[data-eyeva-modifiers-modal]").hasClass("is-open")) {
        if (!this.manualUpdateModifiersView) {
          this.updateModifiersView();
        } else {
          var $form = this.$scope.find("[data-cart-item-add]");
          var $productOptionsEl = $form.find("[data-product-option-change]");
          var $modifiersModalOptions = $productOptionsEl.find("[data-eyeva-modifiers-modal-options]");
          var $modifiersModalSubtotal = $productOptionsEl.find("[data-eyeva-modifiers-modal-footer-subtotal]");
          var formData = new FormData($form[0]);
          var showOptionIds = this.stackedShowOptionIds.slice(-1)[0];
          var noneSales = this.customFieldNoneSales;
          var tooltips = {};
          this.productOptions.filter(function (_ref) {
            var id = _ref.id;
            return showOptionIds.includes(id);
          }).forEach(function (option) {
            var optionTooltips = _this7.resolveOptionTooltips(option);
            if (optionTooltips) {
              tooltips[option.id] = optionTooltips;
            }
          });
          this.showOptionTooltips($modifiersModalOptions, $productOptionsEl.find("[data-eyeva-modifiers-modal-title]"), tooltips, {}, showOptionIds);
          this.showOptionPrices($modifiersModalOptions, $modifiersModalSubtotal, showOptionIds, formData, noneSales, true);
          this.updateModifiersSubtotal(data);
        }
      }
    }
  };
  _proto.updateSalePercent = function updateSalePercent(data) {
    var _data$price, _data$price4;
    var $div = this.$scope.find(".price-section--salePercent");
    var $span = this.$scope.find("[data-product-price-sale-percent]");
    var salePercent = 0;
    if (data != null && (_data$price = data.price) != null && (_data$price = _data$price.without_tax) != null && _data$price.value) {
      var _data$price2, _data$price3;
      if ((data == null || (_data$price2 = data.price) == null || (_data$price2 = _data$price2.rrp_without_tax) == null ? void 0 : _data$price2.value) > 0) {
        salePercent = Math.round((1 - data.price.without_tax.value / data.price.rrp_without_tax.value) * 100);
      } else if ((data == null || (_data$price3 = data.price) == null || (_data$price3 = _data$price3.non_sale_price_without_tax) == null ? void 0 : _data$price3.value) > 0) {
        salePercent = Math.round((1 - data.price.without_tax.value / data.price.non_sale_price_without_tax.value) * 100);
      }
    } else if (data != null && (_data$price4 = data.price) != null && (_data$price4 = _data$price4.with_tax) != null && _data$price4.value) {
      var _data$price5, _data$price6;
      if ((data == null || (_data$price5 = data.price) == null || (_data$price5 = _data$price5.rrp_with_tax) == null ? void 0 : _data$price5.value) > 0) {
        salePercent = Math.round((1 - data.price.with_tax.value / data.price.rrp_with_tax.value) * 100);
      } else if ((data == null || (_data$price6 = data.price) == null || (_data$price6 = _data$price6.non_sale_price_with_tax) == null ? void 0 : _data$price6.value) > 0) {
        salePercent = Math.round((1 - data.price.with_tax.value / data.price.non_sale_price_with_tax.value) * 100);
      }
    }
    if (salePercent > 0) {
      $span.text("-" + salePercent + "%");
      $div.show();
    } else {
      $span.text("");
      $div.hide();
    }
  };
  _proto.updateShippingCountdown = function updateShippingCountdown(data) {
    var $shippingCountdown = this.$scope.find("[data-papathemes-shipping-countdown]");
    if ($shippingCountdown.is(":hidden") && data != null && data.purchasable) {
      $shippingCountdown.css("style", "flex");
    } else if ($shippingCountdown.is(":visible") && !(data != null && data.purchasable)) {
      $shippingCountdown.hide();
    }
  };
  _proto.updateCartContent = function updateCartContent() {
    var _CornerstoneProductDe4;
    // close modifiers modal after added product to cart
    if (this.enableModifiersModal) {
      this.closeModifiersModal();
      if (this.previewModal) {
        this.previewModal.$preModalFocusedEl = this.$scope.find("[data-eyeva-product-option-open]");
      }
    }
    for (var _len4 = arguments.length, args = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) {
      args[_key4] = arguments[_key4];
    }
    (_CornerstoneProductDe4 = _CornerstoneProductDe.prototype.updateCartContent).call.apply(_CornerstoneProductDe4, [this].concat(args));
  };
  _proto.showProductImage = function showProductImage(image) {
    var _CornerstoneProductDe5;
    for (var _len5 = arguments.length, args = new Array(_len5 > 1 ? _len5 - 1 : 0), _key5 = 1; _key5 < _len5; _key5++) {
      args[_key5 - 1] = arguments[_key5];
    }
    (_CornerstoneProductDe5 = _CornerstoneProductDe.prototype.showProductImage).call.apply(_CornerstoneProductDe5, [this, image].concat(args));
    var $modifiersModalImg = this.$scope.find("[data-eyeva-modifiers-modal-img]");
    var _this$imageGallery$cu = this.imageGallery.currentImage,
      mainImageUrl = _this$imageGallery$cu.mainImageUrl,
      zoomImageUrl = _this$imageGallery$cu.zoomImageUrl,
      mainImageSrcset = _this$imageGallery$cu.mainImageSrcset;
    if (mainImageUrl && mainImageUrl !== $modifiersModalImg.attr("src")) {
      $modifiersModalImg.attr("src", mainImageUrl).attr("srcset", mainImageSrcset).attr("data-srcset", mainImageSrcset).attr("data-zoom-image", zoomImageUrl);

      // update main image in quick-view on mobile
      this.$scope.find("[data-main-image]").filter(function (_i, el) {
        return $(el).closest("[data-image-gallery]").length === 0;
      }).attr("src", mainImageUrl).attr("srcset", mainImageSrcset).attr("data-srcset", mainImageSrcset);
    }
  }

  /**
   * Format price with currency symbol and decimal places
   *
   * @param {number} value
   * @param {boolean} plusSymbol whether to show plus symbol for positive value
   * @returns {string}
   */;
  _proto.formatPrice = function formatPrice(value, plusSymbol) {
    if (plusSymbol === void 0) {
      plusSymbol = false;
    }
    var display = cachedSettings ? {
      currency_token: cachedSettings.currency.display.symbol,
      currency_location: cachedSettings.currency.display.symbolPlacement,
      decimal_token: cachedSettings.currency.display.decimalToken,
      decimal_places: cachedSettings.currency.display.decimalPlaces,
      thousands_token: cachedSettings.currency.display.thousandsToken
    } : {};
    if (value < 0) {
      var _formatted = (0,_utils__WEBPACK_IMPORTED_MODULE_4__.currencyFormat)(-value, display);
      return plusSymbol ? "-" + _formatted : _formatted;
    }
    var formatted = (0,_utils__WEBPACK_IMPORTED_MODULE_4__.currencyFormat)(value, display);
    return plusSymbol ? "+" + formatted : formatted;
  }

  /**
   * Find option value by option name and value name
   *
   * @param {string} optionName option display name
   * @param {string} valueName value label
   * @returns {[number, number]} optionId, valueId
   */;
  _proto.findOptionValue = function findOptionValue(optionName, valueName) {
    var _hideIfOption$values;
    var hideIfOption = this.productOptions.find(function (_ref2) {
      var display_name = _ref2.display_name;
      return display_name.replace("/:;/g", "").replace(/\s{2,}/g, " ").toLowerCase() === optionName.toLowerCase();
    });
    var value = hideIfOption == null || (_hideIfOption$values = hideIfOption.values) == null ? void 0 : _hideIfOption$values.find(function (_ref3) {
      var label = _ref3.label;
      return label.replace("/:;/g", "").replace(/\s{2,}/g, " ").toLowerCase() === valueName.toLowerCase();
    });
    var optionId = hideIfOption == null ? void 0 : hideIfOption.id;
    var valueId = value == null ? void 0 : value.id;
    return [optionId, valueId];
  };
  _proto.createModifiersModal = function createModifiersModal() {
    var _this8 = this;
    var zoomImageUrl = this.$scope.find("[data-image-gallery-main]").attr("data-zoom-image");
    var mainImageUrl = this.$scope.find("[data-main-image]").attr("src");
    var mainImageSrcset = this.$scope.find("[data-main-image]").attr("data-srcset");
    var $form = this.$scope.find("[data-cart-item-add]");
    var $attributeMessageWrapper = this.$scope.find("[data-eyeva-product-attributes-message]");
    var $addToCartWrapper = $form.find("[data-eyeva-add-to-cart-wrapper]");
    var $chooseOptionsBtn = $form.find("[data-eyeva-product-option-open]");
    var $productOptionsEl = $form.find("[data-product-option-change]");
    var $modifiersModal = $(mustache__WEBPACK_IMPORTED_MODULE_1__["default"].render(this.modifiersModalTemplate, {
      txtContinue: this.context.txtContinue,
      productTitle: this.$scope.find("[data-eyeva-product-title]").html(),
      mainImageUrl: this.imageGallery.currentImage.mainImageUrl || mainImageUrl,
      zoomImageUrl: this.imageGallery.currentImage.zoomImageUrl || zoomImageUrl,
      mainImageSrcset: this.imageGallery.currentImage.mainImageSrcset || mainImageSrcset
    }, null, ["<%", "%>"])).appendTo($productOptionsEl);
    var $modifiersModalOptions = $modifiersModal.find("[data-eyeva-modifiers-modal-options]");
    var $modifiersModalComplete = $modifiersModal.find("[data-eyeva-modifiers-modal-complete]");
    var $modifiersModalClose = $modifiersModal.find("[data-eyeva-modifiers-modal-close]");
    var $modifiersModalContinue = $modifiersModal.find("[data-eyeva-modifiers-modal-continue]");
    var $modifiersModalBack = $modifiersModal.find("[data-eyeva-modifiers-modal-back]");

    // move modifier options to the modal
    $productOptionsEl.find('[data-product-attribute-state="modifier"]').appendTo($modifiersModalOptions);

    // move add to cart & qty box to the modal
    $modifiersModalComplete.append($addToCartWrapper);

    // clone purchasable message
    $addToCartWrapper.find(".productAttributes-message").clone().appendTo($attributeMessageWrapper);
    $modifiersModalClose.on("click", function (event) {
      event.preventDefault();
      _this8.closeModifiersModal();
    });
    $modifiersModalBack.on("click", function (event) {
      event.preventDefault();
      _this8.goBackStep();
    });
    $modifiersModalContinue.on("click", function (event) {
      event.preventDefault();

      // stop and report invalid inputs if any
      var showOptionIds = _this8.stackedShowOptionIds.slice(-1)[0] || [];
      var invalidInputs = showOptionIds.reduce(function (_invalidInputs, optionId) {
        return [].concat(_invalidInputs, $modifiersModalOptions.find("[name=\"attribute[" + optionId + "]\"], [name=\"attribute[" + optionId + "][day]\"], [name=\"attribute[" + optionId + "][month]\"], [name=\"attribute[" + optionId + "][year]\"]").get().filter(function (el) {
          return !el.checkValidity();
        }));
      }, []);
      if (invalidInputs.length > 0) {
        return invalidInputs[0].reportValidity();
      }

      // auto select the 'none' option if no radio option or no product pick list option is selected
      showOptionIds.forEach(function (optionId) {
        var $radios = $modifiersModalOptions.find("input[type=\"radio\"][name=\"attribute[" + optionId + "]\"]");
        if ($radios.length > 0 && $radios.filter(":checked").length === 0) {
          $radios.filter('[value=""], [value="0"]').prop("checked", true);
        }
      });

      // after clicking continue button, update the modifiers view automatically
      _this8.manualUpdateModifiersView = false;
      _this8.updateModifiersView();
    });
    $chooseOptionsBtn.on("click", function (event) {
      event.preventDefault();

      // require selecting variant options before opening the modal
      if (_this8.validateVariantOptions()) {
        _this8.initModifiersView();
        _this8.openModifiersModal();
      }
    });
  };
  _proto.openModifiersModal = function openModifiersModal() {
    this.$scope.find("[data-eyeva-modifiers-modal]").addClass("is-open").before(this.modifiersModalOverlayTemplate);
  };
  _proto.closeModifiersModal = function closeModifiersModal() {
    this.$scope.find("[data-eyeva-modifiers-modal]").removeClass("is-open");
    this.$scope.find("[data-eyeva-modifiers-modal-overlay]").remove();
  };
  _proto.initModifiersView = function initModifiersView() {
    var $form = this.$scope.find("[data-cart-item-add]");
    var $productOptionsEl = $form.find("[data-product-option-change]");
    var $modifiersModalOptions = $productOptionsEl.find("[data-eyeva-modifiers-modal-options]");
    $modifiersModalOptions.find("input, select, textarea").not('[type="checkbox"], [type="radio"], [type="file"]').filter('[name^="attribute"]').val("");
    $modifiersModalOptions.find('input[type="checkbox"], input[type="radio"]').filter('[name^="attribute"]').prop("checked", false);

    // flag any input/select is not shown yet so that the continue button is shown
    $modifiersModalOptions.find('[name^="attribute"]').removeAttr("data-field-shown");

    // reset modal to update this view automatically when option is selected
    this.manualUpdateModifiersView = false;

    /**
     * Contains all option ids that are shown in each step
     * @type {number[][]}
     */
    // reset the shown option ids in all steps
    this.stackedShowOptionIds = [];

    /**
     * Non-sale prices for option values.
     * Pulling from custom fields `__@nonsale price = option name: option value[; option name: option value; ...]`.
     * Populated in `updateModifiersView()`.
     * @type {{ [optionId: number]: { [valueId: number]: number } }}
     */
    this.customFieldNoneSales = {};

    // update modifiers modal asap so that not all options are displayed
    this.updateModifiersView({
      ignoreAPICall: true
    });
    $productOptionsEl.trigger("change");
  };
  _proto.updateModifiersView = /*#__PURE__*/function () {
    var _updateModifiersView = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(_temp) {
      var _this9 = this;
      var _ref4, _ref4$ignoreAPICall, ignoreAPICall, $form, $productOptionsEl, $modifiersModalBack, $modifiersModalOptions, $modifiersModalSummary, $modifiersModalTitle, $modifiersModalFooter, $modifiersModalContinue, $modifiersModalSubtotal, $addToCartWrapper, formData, currentOptionId, currentGroupName, currentGroupOptionIds, hideOptionIds, hideOptionValues, tooltips, tooltipHeadings, noneSales, optionRenames, showOptionIds, _this$productOptions$, title, groupTooltip, $tooltip;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _ref4 = _temp === void 0 ? {} : _temp, _ref4$ignoreAPICall = _ref4.ignoreAPICall, ignoreAPICall = _ref4$ignoreAPICall === void 0 ? false : _ref4$ignoreAPICall;
            $form = this.$scope.find("[data-cart-item-add]");
            $productOptionsEl = $form.find("[data-product-option-change]");
            $modifiersModalBack = $productOptionsEl.find("[data-eyeva-modifiers-modal-back]");
            $modifiersModalOptions = $productOptionsEl.find("[data-eyeva-modifiers-modal-options]");
            $modifiersModalSummary = $productOptionsEl.find("[data-eyeva-modifiers-modal-summary]").empty();
            $modifiersModalTitle = $productOptionsEl.find("[data-eyeva-modifiers-modal-title]").empty();
            $modifiersModalFooter = $productOptionsEl.find("[data-eyeva-modifiers-modal-footer]");
            $modifiersModalContinue = $productOptionsEl.find("[data-eyeva-modifiers-modal-continue]").hide();
            $modifiersModalSubtotal = $productOptionsEl.find("[data-eyeva-modifiers-modal-footer-subtotal]");
            $addToCartWrapper = $productOptionsEl.find("[data-eyeva-add-to-cart-wrapper]").hide();
            formData = new FormData($form[0]);
            this.console.log("ProductDetails - formData: ", Array.from(formData.entries()));

            /**
             * Current option id that appears alone without any group.
             * @type {number|undefined}
             */

            /**
             * Current group name that the option belongs to.
             * Group name that appears custom field `__@group (group name)`
             * @type {string|undefined}
             */
            /**
             * Option ids of option names appear in the value of custom field `__@group`.
             * @example
             *   Custom field: `__@group Select a prescription type` = `prescription type`
             * @type {Array<number>}
             */
            currentGroupOptionIds = [];
            /**
             * option ids should be hidden
             * @type {number[]}
             */
            hideOptionIds = [];
            /**
             * @type {Array<{optionId: number, valueId: number}>}
             */
            hideOptionValues = [];
            /**
             * Tooltips for options and option values, including custom field overrides.
             * @type {Object<number, { tooltip: string, valueTooltips: { [valueId: number]: string } }>
             */
            tooltips = {};
            /**
             * Tooltip headings for option values extracted from custom fields `__@tooltip_heading name:value = tooltip heading`
             * @type {{ [optionId: number]: { [valueId: number]: string } }}
             * @example { 2: { 123: 'Tooltip Heading' } }
             */
            tooltipHeadings = {};
            /**
             * Non-sale prices for option values.
             * Can be overridden by custom fields `__@nonsale price = option name: option value[; option name: option value; ...]`
             * @type {{ [optionId: number]: { [valueId: number]: number } }}
             */
            noneSales = {};
            /**
             * Option renames extracted from custom fields `__@rename option name = new name`
             * @type {{ [optionId: number]: string }}
             * @example { 123: 'New Name', 456: 'Another Name' }
             */
            optionRenames = {};
            this.productOptions.filter(function (_ref5) {
              var state = _ref5.state;
              return state === "modifier";
            }).forEach(function (option) {
              _this9.console.log("%cProductDetails - option: ", "color: cyan", option.display_name);
              var hideOption = false;

              /**
               * First group name that the option belongs to.
               * Group name that appears custom field `__@group (group name)`
               * @type {string|undefined}
               */
              var groupName;

              /**
               * Option ids of option names appear in the value of custom field `__@group`.
               * @example
               *   Custom field: `__@group Select a prescription type` = `prescription type`
               * @type {Array<number>|undefined}
               */
              var groupOptionIds;

              // determine if this option is a radio type and has 'none' value checked
              var isNoneRadioChecked = $form.find("input[type=\"radio\"][name=\"attribute[" + option.id + "]\"][value=\"\"]").prop("checked");

              // determine if this option is a file type and already shown after modal shown
              var $file = $form.find("input[type=\"file\"][name=\"attribute[" + option.id + "]\"]");
              var isFileShown = $file.length > 0 && $file.attr("data-field-shown");

              // determine if this option is a optional date type and already shown after modal shown
              var $date = $form.find("select[name=\"attribute[" + option.id + "][day]\"], select[name=\"attribute[" + option.id + "][month]\"], select[name=\"attribute[" + option.id + "][year]\"]");
              var isOptionalDateShown = $date.length > 0 && !option.required && $date.attr("data-field-shown");

              // determine if this option is a optional select type and already shown after modal shown
              var $select = $form.find("select[name=\"attribute[" + option.id + "]\"]");
              var isOptionalSelectShown = $select.length > 0 && !option.required && $select.attr("data-field-shown");

              // determine if this option is a optional text / multiline / number type and already shown after modal shown
              var $text = $form.find('input[type="text"], input[type="number"], textarea').filter("[name=\"attribute[" + option.id + "]\"]");
              var isOptionalTextShown = $text.length > 0 && !option.required && $text.attr("data-field-shown");
              var formValue = formData.get("attribute[" + option.id + "]");
              if (formValue && !(formValue instanceof File) || isNoneRadioChecked || isFileShown || isOptionalDateShown || isOptionalSelectShown || isOptionalTextShown || formData.get("attribute[" + option.id + "][day]") || formData.get("attribute[" + option.id + "][month]") || formData.get("attribute[" + option.id + "][year]")) {
                // hide option if the option is selected
                hideOption = true;
                _this9.console.log("ProductDetails - hideOption: ", hideOption);
              }
              if (!hideOption) {
                _this9.customFields.forEach(function (customField) {
                  // match __@hide_if (.*)
                  var hideIfMatch = _this9.customFieldMatchHideIf({
                    customField: customField,
                    formData: formData,
                    option: option
                  });
                  if (hideIfMatch) {
                    hideOption = hideIfMatch.hideOption;
                    hideOptionValues.push.apply(hideOptionValues, hideIfMatch.hideOptionValues);
                  }
                  if (!groupName && !hideOption) {
                    // match __@group (.*)
                    var groupMatch = _this9.customFieldMatchGroup({
                      customField: customField,
                      option: option
                    });
                    if (groupMatch) {
                      groupName = groupMatch.groupName;
                      groupOptionIds = groupMatch.groupOptionIds;
                    }
                  }
                  if (!hideOption) {
                    var _Object$assign;
                    // match __@tooltip_heading name:value = tooltip heading
                    var valueTooltipHeadings = _this9.customFieldMatchTooltipHeading({
                      customField: customField,
                      option: option
                    });
                    if (tooltipHeadings) {
                      tooltipHeadings[option.id] = Object.assign({}, tooltipHeadings[option.id], valueTooltipHeadings);
                    }

                    // match __@rename option name = new name
                    var newName = _this9.customFieldMatchRename({
                      customField: customField,
                      option: option
                    });
                    if (newName) {
                      optionRenames[option.id] = newName;
                    }

                    // match __@nonsale price = option name: option value[; option name: option value; ...]
                    var valueNonSales = _this9.customFieldMatchNonSale({
                      customField: customField,
                      option: option
                    });
                    Object.assign(noneSales, (_Object$assign = {}, _Object$assign[option.id] = Object.assign({}, noneSales[option.id], valueNonSales), _Object$assign));
                  }
                });
              }
              if (!hideOption) {
                var optionTooltips = _this9.resolveOptionTooltips(option);
                if (optionTooltips) {
                  tooltips[option.id] = optionTooltips;
                }
                if (currentGroupOptionIds.length === 0 && !currentOptionId) {
                  // no visible option before
                  if (groupName) {
                    // option group
                    currentGroupName = groupName;
                    currentGroupOptionIds = groupOptionIds;
                    _this9.console.log("ProductDetails - currentGroupName: " + currentGroupName + ", currentGroupOptionIds: " + currentGroupOptionIds);
                  } else {
                    // stand-alone option
                    currentOptionId = option.id;
                    _this9.console.log("ProductDetails - currentOptionId: " + currentOptionId);
                  }
                }
              }
              if (hideOption) {
                hideOptionIds.push(option.id);
              }
            });
            if (currentGroupOptionIds.length > 0 && hideOptionIds.length > 0) {
              // remove hidden options from the current group
              currentGroupOptionIds = currentGroupOptionIds.filter(function (id) {
                return !hideOptionIds.includes(id);
              });
              this.console.log("ProductDetails - currentGroupOptionIds: " + currentGroupOptionIds);
            }
            this.console.log("ProductDetails - currentOptionId: ", currentOptionId);
            this.console.log("ProductDetails - currentGroupName: ", currentGroupName);
            this.console.log("ProductDetails - currentGroupOptionIds: ", currentGroupOptionIds);
            this.console.log("ProductDetails - hideOptionValues: ", hideOptionValues);

            // Store non-sale prices of option values
            // to use when updating option prices only without update the whole modifiers view
            Object.assign(this.customFieldNoneSales, noneSales);

            /**
             * IDs of options that should be displayed at the current step
             * @type {Array<number>}
             */
            // eslint-disable-next-line no-nested-ternary
            showOptionIds = currentGroupOptionIds.length > 0 ? currentGroupOptionIds : currentOptionId ? [currentOptionId] : []; // store the shown option ids of the current step to the stack
            // if not the same as the previous step.
            // this is used to navigate back to the previous step.
            if (this.stackedShowOptionIds.length === 0 || !areArraysEqualUnordered(this.stackedShowOptionIds.slice(-1)[0], showOptionIds)) {
              this.stackedShowOptionIds.push(showOptionIds);
              this.console.log("ProductDetails - stackedShowOptionIds: ", this.stackedShowOptionIds);
            }

            // show / hide back button
            if (this.stackedShowOptionIds.length > 1) {
              $modifiersModalBack.show();
            } else {
              $modifiersModalBack.hide();
            }

            // show footer, and hide it if no more option shown
            if (showOptionIds.length > 0) {
              $modifiersModalFooter.show();
            } else {
              $modifiersModalFooter.hide();
            }

            // Update modal title from the custom field `__@group (group name)` or option display name
            if (currentGroupName) {
              $modifiersModalTitle.html(currentGroupName);
            } else if (showOptionIds.length === 1) {
              title = optionRenames[showOptionIds[0]] || ((_this$productOptions$ = this.productOptions.find(function (_ref6) {
                var id = _ref6.id;
                return id === showOptionIds[0];
              })) == null ? void 0 : _this$productOptions$.display_name);
              $modifiersModalTitle.text(title);
            }

            // hide the option name when here is only 1 option shown in the current step
            if (showOptionIds.length === 1) {
              $modifiersModalOptions.find("[data-product-attribute-id=\"" + showOptionIds[0] + "\"] .form-label").first().hide();
            } else {
              $modifiersModalOptions.find("[data-product-attribute-id] .form-label").first().show();
            }

            // Display current product options
            $modifiersModalOptions.find("[data-product-attribute-id]").addClass("_show").filter(function (_, el) {
              return !showOptionIds.includes(Number($(el).data("product-attribute-id")));
            }).removeClass("_show");

            // Rename the shown options if needed
            showOptionIds.forEach(function (optionId) {
              var newName = optionRenames[optionId];
              if (newName) {
                $modifiersModalOptions.find("[data-product-attribute-id=\"" + optionId + "\"] .form-label").first().html(newName);
              }
            });

            // Show tooltip for group
            if (currentGroupName) {
              groupTooltip = "";
              this.customFields.forEach(function (customField) {
                if (!groupTooltip) {
                  groupTooltip = _this9.customFieldMatchTooltipGroup({
                    customField: customField,
                    groupName: currentGroupName
                  });
                }
              });
              if (groupTooltip) {
                $tooltip = $(this.optionTooltipTemplate.replace("<%tooltip%>", groupTooltip));
                $modifiersModalTitle.append($tooltip);
              }
            }

            // Populate default values for shown options and display Continue button if needed.
            if (showOptionIds.length > 0) {
              this.populateDefaultOptionValues(showOptionIds, $modifiersModalOptions, $modifiersModalContinue);
            }

            // Show tooltip for options and option values
            if (showOptionIds.length > 0) {
              this.showOptionTooltips($modifiersModalOptions, $modifiersModalTitle, tooltips, tooltipHeadings, showOptionIds);
            }

            // Display prices for options and option values
            if (ignoreAPICall) {
              _context2.n = 1;
              break;
            }
            if (showOptionIds.length > 0) {
              this.displayShowOptionPricesPreloader($modifiersModalOptions, $modifiersModalSubtotal, showOptionIds);
            } else {
              // show summary but preloader for prices
              this.showSummary($modifiersModalOptions, $modifiersModalSummary, $modifiersModalSubtotal, $modifiersModalTitle, $addToCartWrapper, formData, true);
            }
            _context2.n = 1;
            return this.showOptionPrices($modifiersModalOptions, $modifiersModalSubtotal, showOptionIds, formData, noneSales);
          case 1:
            // Show summary content if no option visible on the current step
            if (showOptionIds.length === 0) {
              this.showSummary($modifiersModalOptions, $modifiersModalSummary, $modifiersModalSubtotal, $modifiersModalTitle, $addToCartWrapper, formData);
            }
          case 2:
            return _context2.a(2);
        }
      }, _callee2, this);
    }));
    function updateModifiersView(_x5) {
      return _updateModifiersView.apply(this, arguments);
    }
    return updateModifiersView;
  }()
  /**
   * Validate required variant options and report error for the first invalid option.
   *
   * @returns {boolean}
   */
  ;
  _proto.validateVariantOptions = function validateVariantOptions() {
    var _this0 = this;
    var $form = this.$scope.find("[data-cart-item-add]");
    var formData = new FormData($form[0]);
    var invalid = this.productOptions.filter(function (_ref7) {
      var state = _ref7.state;
      return state === "variant_option";
    }).find(function (option) {
      if (option.required) {
        var value = formData.get("attribute[" + option.id + "]");
        if (!value) {
          _this0.console.log("ProductDetails - Required option \"" + option.display_name + "\" is not selected");
          return true;
        }
      }
      return false;
    });
    if (invalid) {
      var el = $form.find("[name=\"attribute[" + invalid.id + "]\"]")[0];
      el.reportValidity();
      return false;
    }
    return true;
  };
  _proto.goBackStep = function goBackStep() {
    var $form = this.$scope.find("[data-cart-item-add]");
    var $productOptionsEl = $form.find("[data-product-option-change]");
    var $modifiersModalOptions = $productOptionsEl.find("[data-eyeva-modifiers-modal-options]");
    var showOptionIds = [].concat(this.stackedShowOptionIds.pop(), this.stackedShowOptionIds.pop());

    // reset values of shown option ids in current step & previous step
    // to display previous step again.
    if (showOptionIds) {
      var $option = $modifiersModalOptions.find("[data-product-attribute-id]").filter(function (_i, el) {
        return showOptionIds.includes(Number($(el).attr("data-product-attribute-id")));
      });
      $option.find("input, select, textarea").not('[type="checkbox"], [type="radio"], [type="file"]').filter('[name^="attribute"]').val("");
      $option.find('input[type="checkbox"], input[type="radio"]').filter('[name^="attribute"]').prop("checked", false);
      $option.find('[name^="attribute"]').removeAttr("data-field-shown");
      this.manualUpdateModifiersView = false;

      // immediately update display previous options on modifiers modal
      this.updateModifiersView({
        ignoreAPICall: true
      });

      // trigger change event to update prices & data belongs to BC
      $productOptionsEl.trigger("change");
    }
  }

  /**
   * Check if the option should be hidden based on the custom field `__@hide_if`
   *
   * @param {{
   *   customField: {
   *     name: string,
   *     value: string,
   *   },
   *   formData: FormData,
   *   option: {
   *     id: Number,
   *     display_name: string,
   *     values: [{
   *       id: Number,
   *       label: string,
   *     }]
   *   }
   * }} param0
   * @returns {{ hideOption: boolean, hideOptionValues: Array<{optionId: number, valueId: number}> } | undefined}
   */;
  _proto.customFieldMatchHideIf = function customFieldMatchHideIf(_ref8) {
    var _this1 = this;
    var customField = _ref8.customField,
      formData = _ref8.formData,
      option = _ref8.option;
    this.console.log("ProductDetails - customFieldMatchHideIf: cf_name = " + customField.name + " ; op_name = " + option.display_name);
    var hideOption = false;
    var hideOptionValues = [];
    var m = customField.name.match(/^__@hide_if\s+(.*)$/i);
    if (!m) return;

    /**
     * @type {Array<{name: string, value: string}>}
     */
    var hideIfOptions = m[1].split(";").map(function (kv) {
      return kv.split(":", 2);
    }).map(function (_ref9) {
      var key = _ref9[0],
        value = _ref9[1];
      return {
        name: key.trim(),
        value: value ? value.trim() : undefined
      };
    });
    this.console.log("ProductDetails - hideIfOptions: " + hideIfOptions.map(function (_ref0) {
      var name = _ref0.name,
        value = _ref0.value;
      return value ? name + ": " + value : name;
    }).join("; "));

    /**
     * @type {Array<{name: string, value: string}>}
     */
    var thenOptions = customField.value.split(";").map(function (kv) {
      return kv.split(":", 2);
    }).map(function (_ref1) {
      var key = _ref1[0],
        value = _ref1[1];
      return {
        name: key.trim(),
        value: value ? value.trim() : undefined
      };
    });
    this.console.log("ProductDetails - thenOptions: " + thenOptions.map(function (_ref10) {
      var name = _ref10.name,
        value = _ref10.value;
      return value ? name + ": " + value : name;
    }).join("; "));

    /**
     * Flag to check if option:value in the custom field `__@hide_if` matches with current form data
     * @type {boolean}
     */
    var hideIfMatch = false;

    // check whether option:value in custom field `__@hide_if` matches with current form data
    hideIfOptions.forEach(function (_ref11) {
      var name = _ref11.name,
        value = _ref11.value;
      var _this1$findOptionValu = _this1.findOptionValue(name, value),
        optionId = _this1$findOptionValu[0],
        valueId = _this1$findOptionValu[1];
      var formValue = Number(formData.getAll("attribute[" + optionId + "]").slice(-1)[0]);
      if (formValue === valueId) {
        hideIfMatch = true;
      }
    });
    this.console.log("ProductDetails - hideIfMatch: ", hideIfMatch);
    if (hideIfMatch) {
      // Check if the current option should be hidden when matching with the value of the custom field `__@hide_if`
      thenOptions.forEach(function (_ref12) {
        var name = _ref12.name,
          value = _ref12.value;
        if (equalOptionString(option.display_name, name)) {
          if (!value) {
            // if custom field value contain option name without value, then hide the whole option
            hideOption = true;
            _this1.console.log("ProductDetails - hideOption: ", hideOption);
          } else if (option.values) {
            // otherwise, hide the specific values
            option.values.forEach(function (_ref13) {
              var label = _ref13.label,
                id = _ref13.id;
              if (equalOptionString(label, value)) {
                var _hideOptionValue = {
                  optionId: option.id,
                  valueId: id
                };
                hideOptionValues.push(_hideOptionValue);
                _this1.console.log("ProductDetails - hideOptionValue: ", _hideOptionValue);
              }
            });
          }
        }
      });
    }
    if (hideOption || hideOptionValues.length > 0) {
      return {
        hideOption: hideOption,
        hideOptionValues: hideOptionValues
      };
    }
  }

  /**
   * Check if the option belongs to the group in the custom field `__@group`
   *
   * @param {{
   *   customField: {
   *     name: string,
   *     value: string,
   *   },
   *   option: {
   *     id: Number,
   *   },
   * @returns {{ groupName: string, groupOptionIds: Array<number> } | undefined}
   */;
  _proto.customFieldMatchGroup = function customFieldMatchGroup(_ref14) {
    var _this10 = this;
    var customField = _ref14.customField,
      option = _ref14.option;
    var m = customField.name.match(/^__@group\s+(.*)$/i);
    if (m) {
      var groupName = m[1].trim();
      var groupOptionIds = customField.value.split(";").map(function (s) {
        return s.trim();
      }) // option names
      .map(function (optionName) {
        var _this10$productOption;
        return (_this10$productOption = _this10.productOptions.find(function (_ref15) {
          var display_name = _ref15.display_name;
          return equalOptionString(display_name, optionName);
        })) == null ? void 0 : _this10$productOption.id;
      }).filter(function (id) {
        return id;
      });
      if (groupOptionIds.includes(option.id)) {
        // option belongs to the group in this custom field
        this.console.log("ProductDetails - groupName: " + groupName + ", groupOptionIds: " + groupOptionIds);
        return {
          groupName: groupName,
          groupOptionIds: groupOptionIds
        };
      }
    }
  }

  /**
   * Check if the option value has a tooltip in the custom field `__@tooltip name[:value] = tooltip`
   *
   * @param {{
   *   customField: {
   *     name: string,
   *     value: string,
   *   }
   *   option: {
   *     display_name,
   *     values: [{
   *       label
   *     }]
   *   }
   * }} param0
   * @returns {{ tooltip: string } | { valueTooltips: { [valueId: number]: string } } | undefined}
   */;
  _proto.customFieldMatchTooltip = function customFieldMatchTooltip(_ref16) {
    var _this11 = this;
    var customField = _ref16.customField,
      option = _ref16.option;
    var m = customField.name.match(/^__@tooltip\s+(.*)$/i);
    if (m) {
      var _m$1$split$map = m[1].split(":", 2).map(function (s) {
          return s.trim();
        }),
        name = _m$1$split$map[0],
        value = _m$1$split$map[1];
      var tooltip = customField.value;

      // stop if not match option name
      if (!name || !equalOptionString(option.display_name, name)) return;
      if (!value) {
        // tooltip for option name
        this.console.log("ProductDetails - tooltip for option \"" + name + "\" = \"\"\"" + tooltip + "\"\"\"");
        return {
          tooltip: tooltip
        };
      }
      var valueTooltips = {};

      // tooltip for option value
      option.values.forEach(function (_ref17) {
        var id = _ref17.id,
          label = _ref17.label;
        if (equalOptionString(label, value)) {
          _this11.console.log("ProductDetails - tooltip for option \"" + name + " : " + value + "\" = \"\"\"" + tooltip + "\"\"\"");
          valueTooltips[id] = tooltip;
        }
      });
      return {
        valueTooltips: valueTooltips
      };
    }
  }

  /**
   * Check if the group has a tooltip in the custom field `__@tooltip (group name) = tooltip`
   * @param {{
   *   customField: {
   *     name: string,
   *     value: string,
   *   },
   *   groupName: string
   * }} param0
   * @returns {string | undefined}
   */;
  _proto.customFieldMatchTooltipGroup = function customFieldMatchTooltipGroup(_ref18) {
    var customField = _ref18.customField,
      groupName = _ref18.groupName;
    var m = customField.name.match(/^__@tooltip\s+(.*)$/i);
    if (m) {
      var name = m[1].trim();
      var tooltip = customField.value;

      // stop if not match group name
      if (!name || !equalOptionString(groupName, name)) return;
      this.console.log("ProductDetails - tooltip for group \"" + name + "\" = \"\"\"" + tooltip + "\"\"\"");
      return tooltip;
    }
  }

  /**
   * Check if the option value has a tooltip heading in the custom field `__@tooltip_heading name:value = tooltip heading`
   *
   * @param {{
   *   customField: {
   *     name: string,
   *     value: string,
   *   },
   *   option: {
   *     display_name: string,
   *     values: [{
   *       id: number,
   *       label: string,
   *     }]
   *   }
   * }} param0
   * @returns {{ [valueId: number]: string } | undefined}
   */;
  _proto.customFieldMatchTooltipHeading = function customFieldMatchTooltipHeading(_ref19) {
    var _this12 = this;
    var customField = _ref19.customField,
      option = _ref19.option;
    var m = customField.name.match(/^__@tooltip_heading\s+(.*)$/i);
    if (m) {
      var _m$1$split$map2 = m[1].split(":", 2).map(function (s) {
          return s.trim();
        }),
        name = _m$1$split$map2[0],
        value = _m$1$split$map2[1];
      var heading = customField.value;

      // stop if not match option name or not value
      if (!name || !value || !equalOptionString(option.display_name, name)) return;
      var valueTooltipHeadings = {};
      option.values.forEach(function (_ref20) {
        var id = _ref20.id,
          label = _ref20.label;
        if (equalOptionString(label, value)) {
          _this12.console.log("ProductDetails - tooltip heading for option \"" + name + " : " + value + "\" = \"\"\"" + heading + "\"\"\"");
          valueTooltipHeadings[id] = heading;
        }
      });
      return valueTooltipHeadings;
    }
  }

  /**
   * Check if the option name contains in the custom field `__@rename option name = new name`
   * and return the new name
   *
   * @param {Object} param0
   * @param {Object} param0.customField
   * @param {string} param0.customField.name
   * @param {string} param0.customField.value
   * @param {Object} param0.option
   * @param {string} param0.option.display_name
   * @returns {string | undefined} new option name
   */;
  _proto.customFieldMatchRename = function customFieldMatchRename(_ref21) {
    var customField = _ref21.customField,
      option = _ref21.option;
    var m = customField.name.match(/^__@rename\s+(.*)$/i);
    if (m) {
      var name = m[1].trim();
      var newName = String(customField.value).trim();

      // stop if not match option name
      if (!name || !equalOptionString(option.display_name, name)) return;
      this.console.log("ProductDetails - rename option \"" + name + "\" to \"" + newName + "\"");
      return newName;
    }
  }

  /**
   * Check if the option value has a non-sale price in the custom field
   * `__@nonsale price = option name: option value[; option name: option value; ...]`
   *
   * @param {{
   *   customField: {
   *     name: string,
   *     value: string,
   *   },
   *   option: {
   *     display_name: string,
   *     values: [{
   *       id: number,
   *       label: string,
   *     }]
   *   },
   * }} param0
   * @returns {{ [valueId: number]: number }}
   */;
  _proto.customFieldMatchNonSale = function customFieldMatchNonSale(_ref22) {
    var customField = _ref22.customField,
      option = _ref22.option;
    var valueNonSales = {};
    var m = customField.name.match(/^__@nonsale\s+(.*)$/i);
    if (m) {
      var price = Number(m[1].trim());

      // split each (option name: option value) pair separated by ";"
      customField.value.split(";").forEach(function (kv) {
        // split option name : option value in custom field value separated by ":"
        var _kv$split$map = kv.split(":", 2).map(function (s) {
            return s.trim();
          }),
          optionName = _kv$split$map[0],
          valueLabel = _kv$split$map[1];
        if (equalOptionString(option.display_name, optionName)) {
          var _option$values$find;
          // option name in custom field match with current option

          // find the option value ID that matches with the value label in custom field
          var valueId = (_option$values$find = option.values.find(function (_ref23) {
            var label = _ref23.label;
            return equalOptionString(label, valueLabel);
          })) == null ? void 0 : _option$values$find.id;
          if (valueId) {
            // return non-sale price corresponding to the option value ID
            valueNonSales[valueId] = price;
          }
        }
      });
    }
    return valueNonSales;
  }

  /**
   * Fetch store settings including tax and active currency
   *
   * @returns {Promise<{
   *   tax: { pdp: number },
   *   currency: {
   *     code: string,
   *     display: { decimalPlaces: number, decimalToken: string, symbol: string, symbolPlacement: string, thousandsToken: string },
   *     exchangeRate: number, name: string,
   *   },
   *   defaultCurrency: {
   *     code: string,
   *     display: { decimalPlaces: number, decimalToken: string, symbol: string, symbolPlacement: string, thousandsToken: string },
   *     exchangeRate: number, name: string,
   *   },
   * }>
   */;
  _proto.fetchSettings =
  /*#__PURE__*/
  function () {
    var _fetchSettings = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
      var resp;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            if (!cachedSettings) {
              _context3.n = 1;
              break;
            }
            return _context3.a(2, cachedSettings);
          case 1:
            _context3.n = 2;
            return $.ajax({
              url: "/graphql",
              method: "POST",
              contentType: "application/json",
              headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + this.context.graphQLToken
              },
              xhrFields: {
                withCredentials: true
              },
              data: JSON.stringify({
                query: "\n                    query (\n                        $currencyCode: currencyCode!\n                        $defaultCurrencyCode: currencyCode!\n                    ) {\n                        site {\n                            currency(currencyCode: $currencyCode) {\n                                ...CurrencyFields\n                            }\n                            defaultCurrency: currency(currencyCode: $defaultCurrencyCode) {\n                                ...CurrencyFields\n                            }\n                            settings {\n                                tax {\n                                    pdp\n                                }\n                            }\n                        }\n                    }\n                    fragment CurrencyFields on Currency {\n                        code\n                        display {\n                            decimalPlaces\n                            decimalToken\n                            symbol\n                            symbolPlacement\n                            thousandsToken\n                        }\n                        exchangeRate\n                        name\n                    }\n                ",
                variables: {
                  currencyCode: this.context.active_currency_code,
                  defaultCurrencyCode: this.context.default_currency_code
                }
              })
            });
          case 2:
            resp = _context3.v;
            cachedSettings = Object.assign({}, resp.data.site.settings, {
              currency: resp.data.site.currency
            });
            return _context3.a(2, cachedSettings);
        }
      }, _callee3, this);
    }));
    function fetchSettings() {
      return _fetchSettings.apply(this, arguments);
    }
    return fetchSettings;
  }()
  /**
   * Fetch option prices
   *
   * @param {Array<{ id: number, values: Array<{ id: number }> }>} showOptions
   * @param {FormData} formData
   * @returns {Promise<Array<{
   *   optionId: number|null,
   *   valueId: number|null,
   *   pricesWithTax: {
   *     basePrice: { value: number, currencyCode: string },
   *     price: { value: number, currencyCode: string },
   *     salePrice: { value: number, currencyCode: string },
   *   },
   *   pricesWithoutTax: {
   *     basePrice: { value: number, currencyCode: string },
   *     price: { value: number, currencyCode: string },
   *     salePrice: { value: number, currencyCode: string },
   *   },
   *   adjustedPricesWithTax: {
   *     basePrice: { value: number, currencyCode: string },
   *     price: { value: number, currencyCode: string },
   *     nonSalePriceValue: number,
   *   },
   *   adjustedPricesWithoutTax: {
   *     basePrice: { value: number, currencyCode: string },
   *     price: { value: number, currencyCode: string },
   *     nonSalePriceValue: number,
   *   },
   * }>>}
   */
  ;
  _proto.fetchOptionPrices =
  /*#__PURE__*/
  function () {
    var _fetchOptionPrices = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(showOptions, formData) {
      var selectedOptionValueIds, combos, combosMeta, variantIds, selectedVariantValueIds, variantBaselineIndexes, candidates, products, prev, variantBaselines, selections;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            selectedOptionValueIds = [];
            formData.entries().forEach(function (_ref24) {
              var key = _ref24[0],
                value = _ref24[1];
              var m = key.match(/^attribute\[(\d+)\]$/);
              if (m) {
                var optionEntityId = Number(m[1]);
                var valueEntityId = Number(value);
                if (valueEntityId) {
                  if (!showOptions.find(function (_ref25) {
                    var id = _ref25.id;
                    return id === optionEntityId;
                  })) {
                    selectedOptionValueIds.push({
                      optionEntityId: optionEntityId,
                      valueEntityId: valueEntityId
                    });
                  }
                }
              }
            });

            // combos[0] is the baseline (already selected options); the rest are one candidate value each
            combos = [selectedOptionValueIds];
            combosMeta = [null]; // Variant options (those that create a SKU) only return the SKU's price when every variant option is specified
            variantIds = new Set(this.$scope.find('[data-product-attribute-state="variant_option"]').map(function (_i, el) {
              return Number($(el).attr("data-product-attribute-id"));
            }).get());
            selectedVariantValueIds = [];
            formData.entries().forEach(function (_ref26) {
              var key = _ref26[0],
                value = _ref26[1];
              var m = key.match(/^attribute\[(\d+)\]$/);
              if (m && variantIds.has(Number(m[1])) && Number(value)) {
                selectedVariantValueIds.push({
                  optionEntityId: Number(m[1]),
                  valueEntityId: Number(value)
                });
              }
            });

            // per variant option: SKU of the other selected variants + this option's first (standard) value
            variantBaselineIndexes = {};
            candidates = [];
            showOptions.forEach(function (option) {
              var values = option.values || (option.value ? [{
                id: option.value
              }] : []);
              var isVariant = variantIds.has(option.id);
              var otherVariants = isVariant ? selectedVariantValueIds.filter(function (_ref27) {
                var optionEntityId = _ref27.optionEntityId;
                return optionEntityId !== option.id;
              }) : [];
              if (isVariant && values.length > 0) {
                variantBaselineIndexes[option.id] = combos.length;
                combos.push([].concat(otherVariants, [{
                  optionEntityId: option.id,
                  valueEntityId: values[0].id
                }]));
                combosMeta.push(null);
              }
              values.forEach(function (value) {
                candidates.push({
                  combo: [].concat(selectedOptionValueIds, otherVariants, [{
                    optionEntityId: option.id,
                    valueEntityId: value.id
                  }]),
                  meta: {
                    optionId: option.id,
                    valueId: value.id
                  }
                });
              });
            });
            candidates.forEach(function (_ref28) {
              var combo = _ref28.combo,
                meta = _ref28.meta;
              combos.push(combo);
              combosMeta.push(meta);
            });
            _context4.n = 1;
            return this.fetchOptionPricesBatch(combos);
          case 1:
            products = _context4.v;
            prev = products[0];
            variantBaselines = {};
            Object.entries(variantBaselineIndexes).forEach(function (_ref29) {
              var optionId = _ref29[0],
                index = _ref29[1];
              variantBaselines[optionId] = products[index];
            });
            selections = products.map(function (product, i) {
              return combosMeta[i] ? Object.assign({}, combosMeta[i], product) : null;
            }).filter(Boolean);
            selections.forEach(function (selection) {
              // variant options need the full SKU combination, so they compare against their own baseline
              var base = variantBaselines[selection.optionId] || prev;
              if (selection.pricesWithTax) {
                var _selection$pricesWith, _base$pricesWithTax, _selection$pricesWith2, _base$pricesWithTax2;
                // calculate the non-sale price based on the previous price and the current price
                // consider all now price and regular price
                var nonSalePriceWithTax = ((_selection$pricesWith = selection.pricesWithTax) == null ? void 0 : _selection$pricesWith.price.value) - ((_base$pricesWithTax = base.pricesWithTax) == null ? void 0 : _base$pricesWithTax.price.value) || ((_selection$pricesWith2 = selection.pricesWithTax) == null ? void 0 : _selection$pricesWith2.basePrice.value) - ((_base$pricesWithTax2 = base.pricesWithTax) == null ? void 0 : _base$pricesWithTax2.basePrice.value) ||
                // || selection.pricesWithTax?.price.value - selection.pricesWithTax?.basePrice.value
                null;

                // remove non-sale price if it's less than the current price
                if (nonSalePriceWithTax <= selection.pricesWithTax.price.value - base.pricesWithTax.price.value) {
                  nonSalePriceWithTax = null;
                }

                // eslint-disable-next-line no-param-reassign
                selection.adjustedPricesWithTax = {
                  basePrice: Object.assign({}, selection.pricesWithTax.basePrice, {
                    value: selection.pricesWithTax.basePrice.value - base.pricesWithTax.basePrice.value
                  }),
                  price: Object.assign({}, selection.pricesWithTax.price, {
                    value: selection.pricesWithTax.price.value - base.pricesWithTax.price.value
                  }),
                  nonSalePriceValue: nonSalePriceWithTax
                };
              }
              if (selection.pricesWithoutTax) {
                var _selection$pricesWith3, _base$pricesWithoutTa, _selection$pricesWith4, _base$pricesWithoutTa2;
                // calculate the non-sale price based on the previous price and the current price
                // consider all now price and regular price
                var nonSalePriceWithoutTax = ((_selection$pricesWith3 = selection.pricesWithoutTax) == null ? void 0 : _selection$pricesWith3.price.value) - ((_base$pricesWithoutTa = base.pricesWithoutTax) == null ? void 0 : _base$pricesWithoutTa.price.value) || ((_selection$pricesWith4 = selection.pricesWithoutTax) == null ? void 0 : _selection$pricesWith4.basePrice.value) - ((_base$pricesWithoutTa2 = base.pricesWithoutTax) == null ? void 0 : _base$pricesWithoutTa2.basePrice.value) ||
                // || selection.pricesWithoutTax?.price.value - selection.pricesWithoutTax?.basePrice.value
                null;

                // remove non-sale price if it's less than the current price
                if (nonSalePriceWithoutTax <= selection.pricesWithoutTax.price.value - base.pricesWithoutTax.price.value) {
                  nonSalePriceWithoutTax = null;
                }

                // eslint-disable-next-line no-param-reassign
                selection.adjustedPricesWithoutTax = {
                  basePrice: Object.assign({}, selection.pricesWithoutTax.basePrice, {
                    value: selection.pricesWithoutTax.basePrice.value - base.pricesWithoutTax.basePrice.value
                  }),
                  price: Object.assign({}, selection.pricesWithoutTax.price, {
                    value: selection.pricesWithoutTax.price.value - base.pricesWithoutTax.price.value
                  }),
                  nonSalePriceValue: nonSalePriceWithoutTax
                };
              }
            });
            this.console.log("ProductDetails - fetchOptionPrices returns: ", selections);
            return _context4.a(2, [prev].concat(selections));
        }
      }, _callee4, this);
    }));
    function fetchOptionPrices(_x6, _x7) {
      return _fetchOptionPrices.apply(this, arguments);
    }
    return fetchOptionPrices;
  }()
  /**
   * Fetch product price from specific options
   *
   * @param {Array<{ optionEntityId: number, valueEntityId: number}>} optionValueIds
   * @param {boolean} isVariant fetch the matching SKU/variant's own price instead of the base product + modifiers
   * @returns {Promise<{ pricesWithTax: { basePrice: { value: number, currencyCode: string }, price: { value: number, currencyCode: string }, salePrice: { value: number, currencyCode: string } }, pricesWithoutTax: { basePrice: { value: number, currencyCode: string }, price: { value: number, currencyCode: string }, salePrice: { value: number, currencyCode: string } } }>
   */
  ;
  _proto.fetchOptionPrice =
  /*#__PURE__*/
  function () {
    var _fetchOptionPrice = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(optionValueIds) {
      var _yield$this$fetchOpti, product;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            _context5.n = 1;
            return this.fetchOptionPricesBatch([optionValueIds]);
          case 1:
            _yield$this$fetchOpti = _context5.v;
            product = _yield$this$fetchOpti[0];
            return _context5.a(2, product);
        }
      }, _callee5, this);
    }));
    function fetchOptionPrice(_x8) {
      return _fetchOptionPrice.apply(this, arguments);
    }
    return fetchOptionPrice;
  }()
  /**
   * Fetch prices for multiple option-value combinations, merging as many as possible into a
   * single GraphQL request (via aliases) instead of one request per combination, to cut down
   * on the number of network round-trips (the main cost, not payload size).
   *
   * @param {Array<Array<{ optionEntityId: number, valueEntityId: number}>>} combos
   * @param {Array<boolean>} isVariantFlags per-combo: look up the matching variant/SKU price
   *   (needed for "variant option" attributes, which define separate SKUs) instead of the
   *   base product price + modifier adjustment
   * @returns {Promise<Array<{ pricesWithTax: object, pricesWithoutTax: object }>>} results, same order/length as `combos`
   */
  ;
  _proto.fetchOptionPricesBatch =
  /*#__PURE__*/
  function () {
    var _fetchOptionPricesBatch = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7(combos) {
      var _this13 = this;
      var BATCH_CHUNK_SIZE, cacheKeys, uncachedIndexes, chunks, i;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.n) {
          case 0:
            BATCH_CHUNK_SIZE = 8;
            cacheKeys = combos.map(function (combo) {
              return "product:" + JSON.stringify(combo);
            });
            uncachedIndexes = cacheKeys.map(function (key, index) {
              return _this13.fetchOptionPriceCache[key] ? null : index;
            }).filter(function (index) {
              return index !== null;
            });
            chunks = [];
            for (i = 0; i < uncachedIndexes.length; i += BATCH_CHUNK_SIZE) {
              chunks.push(uncachedIndexes.slice(i, i + BATCH_CHUNK_SIZE));
            }
            _context7.n = 1;
            return handlePromisesWithLimit(chunks.map(function (chunkIndexes) {
              return /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
                var variableDefs, aliasFields, variables, resp, _t2;
                return _regenerator().w(function (_context6) {
                  while (1) switch (_context6.p = _context6.n) {
                    case 0:
                      variableDefs = chunkIndexes.map(function (i) {
                        return "$optionValueIds" + i + ": [OptionValueId!]";
                      }).join(", ");
                      aliasFields = chunkIndexes.map(function (i) {
                        return "\n                f" + i + ": product(entityId: $productId, optionValueIds: $optionValueIds" + i + ") {\n                    pricesWithTax: prices(currencyCode: $currencyCode, includeTax: true) {\n                        ...PriceFields\n                    }\n                    pricesWithoutTax: prices(currencyCode: $currencyCode, includeTax: false) {\n                        ...PriceFields\n                    }\n                }\n            ";
                      }).join("\n");
                      variables = {
                        productId: _this13.productId,
                        currencyCode: _this13.context.active_currency_code
                      };
                      chunkIndexes.forEach(function (i) {
                        variables["optionValueIds" + i] = combos[i];
                      });
                      _context6.p = 1;
                      _context6.n = 2;
                      return $.ajax({
                        url: "/graphql",
                        method: "POST",
                        contentType: "application/json",
                        headers: {
                          "Content-Type": "application/json",
                          Authorization: "Bearer " + _this13.context.graphQLToken
                        },
                        xhrFields: {
                          withCredentials: true
                        },
                        data: JSON.stringify({
                          query: "\n                            query ($productId: Int!, $currencyCode: currencyCode!, " + variableDefs + ") {\n                                site {\n                                    " + aliasFields + "\n                                }\n                            }\n                            fragment MoneyFields on Money {\n                                value\n                                currencyCode\n                            }\n                            fragment PriceFields on Prices {\n                                basePrice {\n                                    ...MoneyFields\n                                }\n                                price {\n                                    ...MoneyFields\n                                }\n                                salePrice {\n                                    ...MoneyFields\n                                }\n                            }\n                        ",
                          variables: variables
                        })
                      });
                    case 2:
                      resp = _context6.v;
                      chunkIndexes.forEach(function (i) {
                        var _resp$data;
                        var result = (_resp$data = resp.data) == null || (_resp$data = _resp$data.site) == null ? void 0 : _resp$data["f" + i];
                        _this13.fetchOptionPriceCache[cacheKeys[i]] = result;
                      });
                      _context6.n = 4;
                      break;
                    case 3:
                      _context6.p = 3;
                      _t2 = _context6.v;
                      // don't let one bad chunk (e.g. an unsupported variant pricing query on this
                      // store) take down pricing for every other option on the page
                      _this13.console.log("ProductDetails - fetchOptionPricesBatch chunk failed: ", _t2);
                    case 4:
                      return _context6.a(2);
                  }
                }, _callee6, null, [[1, 3]]);
              }));
            }), 4);
          case 1:
            return _context7.a(2, cacheKeys.map(function (key) {
              return _this13.fetchOptionPriceCache[key];
            }));
        }
      }, _callee7);
    }));
    function fetchOptionPricesBatch(_x9) {
      return _fetchOptionPricesBatch.apply(this, arguments);
    }
    return fetchOptionPricesBatch;
  }()
  /**
   * Display tooltips to the corresponding shown options and option values
   *
   * @param {jQuery} $modifiersModalOptions
   * @param {jQuery} $modifiersModalTitle
   * @param {{ [optionId: number]: { tooltip: string, valueTooltips: { [valueId: number]: string } } }} tooltips
   * @param {{ [optionId: number]: { [valueId: number]: string } }} tooltipHeadings
   * @param {Array<number>} showOptionIds option ids to show tooltips
   */
  ;
  _proto.showOptionTooltips = function showOptionTooltips($modifiersModalOptions, $modifiersModalTitle, tooltips, tooltipHeadings, showOptionIds) {
    var _this14 = this;
    // Display tooltip
    Object.entries(tooltips).forEach(function (_ref31) {
      var optionId = _ref31[0],
        _ref31$ = _ref31[1],
        tooltip = _ref31$.tooltip,
        valueTooltips = _ref31$.valueTooltips;
      if (!showOptionIds.includes(Number(optionId))) return;
      var $option = $modifiersModalOptions.find("[data-product-attribute-id=\"" + optionId + "\"]");
      if (tooltip) {
        var $tooltip = $(_this14.optionTooltipTemplate.replace("<%tooltip%>", tooltip)).attr("data-eyeva-product-option-tooltip-id", optionId);
        $option.find("[data-eyeva-product-option-tooltip-id=\"" + optionId + "\"]").remove();
        $modifiersModalTitle.find("[data-eyeva-product-option-tooltip-id=\"" + optionId + "\"]").remove();
        var $label = $option.find("label").first();
        if ($label.length > 0) {
          $label.after($tooltip);
        } else {
          $option.prepend($tooltip);
        }
      }
      Object.entries(valueTooltips).forEach(function (_ref32) {
        var valueId = _ref32[0],
          valueTooltip = _ref32[1];
        var $value = $option.find("[data-product-attribute-value=\"" + valueId + "\"]").first();
        var $tooltip = $(_this14.optionValueTooltipTemplate.replace("<%tooltip%>", valueTooltip)).attr("data-eyeva-product-option-tooltip-id", optionId + "-" + valueId);
        $option.find("[data-eyeva-product-option-tooltip-id=\"" + optionId + "-" + valueId + "\"]").remove();
        if ($value.is("option")) {
          if ($value.is(":selected")) {
            $option.find("select").first().after($tooltip);
          }
        } else {
          $value.after($tooltip);
        }
      });
    });

    // if only 1 option shown at current step,
    // then move its tooltip to the modal title
    if (showOptionIds.length === 1) {
      var $tooltip = $modifiersModalOptions.find("[data-eyeva-product-option-tooltip-id=\"" + showOptionIds[0] + "\"]");
      $modifiersModalTitle.append($tooltip);
    }

    // Display tooltip heading
    Object.entries(tooltipHeadings).filter(function (_ref33) {
      var optionId = _ref33[0];
      return showOptionIds.includes(Number(optionId));
    }).forEach(function (_ref34) {
      var optionId = _ref34[0],
        valueTooltipHeadings = _ref34[1];
      var $option = $modifiersModalOptions.find("[data-product-attribute-id=\"" + optionId + "\"]");
      Object.entries(valueTooltipHeadings).forEach(function (_ref35) {
        var valueId = _ref35[0],
          valueTooltipHeading = _ref35[1];
        var $value = $option.find("[data-product-attribute-value=\"" + valueId + "\"]");
        var $tooltipHeading = $(_this14.optionValueTooltipHeadingTemplate.replace("<%heading%>", valueTooltipHeading)).attr("data-eyeva-product-option-tooltip-heading-id", optionId + "-" + valueId);
        $value.find("[data-eyeva-product-option-tooltip-heading-id=\"" + optionId + "-" + valueId + "\"]").remove();
        $value.append($tooltipHeading);
      });
    });
  };
  _proto.resolveOptionTooltips = function resolveOptionTooltips(option) {
    var _this15 = this;
    // MASTER OPTION TOOLTIPS: per-product __@tooltip fields override these defaults.
    var batteryTooltip = "Used battery(ies) and AC Adapter (charger) included (Refer to specs table). Used batteries are tested for 1 hour under moderate use.";
    var masterOptionTooltips = {
      "Extended Warranty (USA only)": {
        tooltip: 'Learn more about our Limited Life Time Warranty and our extended warranty options by visiting our <a href="https://www.bobjohnson.com/warranties/" target="_blank">Warranties Page</a>.'
      },
      "Mobile Data Multi-Carrier 4G LTE Cards": {
        tooltip: "You need a Sierra Wireless Card in order to use the SIM Card slot on this computer."
      },
      "Mobile Data Plans": {
        tooltip: "You need a Sierra Wireless Card in order to use the SIM Card slot on this computer.",
        valueTooltips: {
          "6 Months Unlimited Data": "Averages $35 on month. Must renew after 6 months.",
          "12 Months Unlimited Data": "Averages $33 on month. Must renew after 12 months."
        }
      },
      Battery: {
        tooltip: batteryTooltip
      },
      Batteries: {
        tooltip: batteryTooltip
      },
      "New Batteries": {
        tooltip: batteryTooltip
      },
      "Accidental Damage Warranty": {
        tooltip: "Warranty is covered by Durabook. Comes Standard with a 2 Year Accidental Damage Warranty."
      },
      Communications: {
        tooltip: "You need a Multi-carrier 4G LTE Mobile Broadband Card to use the SIM card slot on this computer."
      }
    };
    var masterName = Object.keys(masterOptionTooltips).find(function (name) {
      return equalOptionString(option.display_name, name);
    });
    var master = masterOptionTooltips[masterName];
    var resolved = {
      tooltip: master == null ? void 0 : master.tooltip,
      valueTooltips: {}
    };
    if (master) {
      (option.values || []).forEach(function (_ref36) {
        var id = _ref36.id,
          label = _ref36.label;
        var valueName = Object.keys(master.valueTooltips || {}).find(function (name) {
          return equalOptionString(label, name);
        });
        if (valueName) {
          resolved.valueTooltips[id] = master.valueTooltips[valueName];
        }
      });
    }
    this.customFields.forEach(function (customField) {
      var match = _this15.customFieldMatchTooltip({
        customField: customField,
        option: option
      });
      if (match) {
        resolved.tooltip = match.tooltip || resolved.tooltip;
        Object.assign(resolved.valueTooltips, match.valueTooltips);
      }
    });
    if (resolved.tooltip || Object.keys(resolved.valueTooltips).length) {
      return resolved;
    }
  };
  _proto.renderInlineOptionTooltips = function renderInlineOptionTooltips() {
    var _this16 = this;
    var $productOptionsEl = this.$scope.find("[data-product-option-change]").first();
    if (!$productOptionsEl.length) {
      return;
    }
    $productOptionsEl.find("[data-eyeva-product-option-tooltip-id], [data-eyeva-product-option-tooltip-heading-id]").filter(function (_index, el) {
      return !$(el).closest("[data-eyeva-modifiers-modal]").length;
    }).remove();
    if (!this.productOptions.length) {
      return;
    }
    var optionIds = $productOptionsEl.find("[data-product-attribute-id]").filter(function (_index, el) {
      return !$(el).closest("[data-eyeva-modifiers-modal]").length;
    }).map(function (_index, el) {
      return Number($(el).data("product-attribute-id"));
    }).get();
    var tooltips = {};
    var tooltipHeadings = {};
    this.productOptions.filter(function (_ref37) {
      var id = _ref37.id;
      return optionIds.includes(id);
    }).forEach(function (option) {
      var optionTooltips = _this16.resolveOptionTooltips(option);
      if (optionTooltips) {
        tooltips[option.id] = optionTooltips;
      }
      _this16.customFields.forEach(function (customField) {
        var valueTooltipHeadings = _this16.customFieldMatchTooltipHeading({
          customField: customField,
          option: option
        });
        if (valueTooltipHeadings) {
          tooltipHeadings[option.id] = Object.assign({}, tooltipHeadings[option.id], valueTooltipHeadings);
        }
      });
    });
    this.showInlineOptionTooltips($productOptionsEl, tooltips, tooltipHeadings);
  };
  _proto.renderSpecTooltips = function renderSpecTooltips() {
    var _this17 = this;
    var prefix = "__@spec_tooltip ";

    // ---------------------------------------------------------------
    // MASTER SPEC TOOLTIPS
    // Add entries here to show a tooltip on every product page for
    // that spec row automatically. No custom field needed per product.
    // Per-product custom fields (e.g. __@spec_tooltip Memory) will
    // override these values if present.
    // ---------------------------------------------------------------
    var masterTooltips = {
      Memory: 'Not sure if this is the right amount of memory for your needs? Refer to our blog on <a href="https://www.bobjohnson.com/blog/how-much-ram-do-you-actually-need-in-a-rugged-laptop/" target="_blank">RAM Needs in a rugged laptop</a>.'
      // 'Storage': 'The drive where your files and OS are stored.',
      // 'Processor': 'The CPU is the brain of the computer.',
    };

    // Remove any previously injected spec tooltips
    this.$scope.find("[data-eyeva-spec-tooltip]").remove();

    // Build final map: start with master defaults, override with per-product custom fields
    var resolvedTooltips = Object.assign({}, masterTooltips);
    this.customFields.forEach(function (_ref38) {
      var name = _ref38.name,
        value = _ref38.value;
      if (!name.startsWith(prefix)) {
        return;
      }
      var specName = name.slice(prefix.length).trim();
      if (specName && value) {
        resolvedTooltips[specName] = value;
      }
    });
    Object.entries(resolvedTooltips).forEach(function (_ref39) {
      var specName = _ref39[0],
        tooltipText = _ref39[1];
      var $dd = _this17.$scope.find("[data-spec-name=\"" + specName + "\"]").first();
      if (!$dd.length) {
        return;
      }
      var $tooltip = $(_this17.optionTooltipTemplate.replace("<%tooltip%>", tooltipText)).attr("data-eyeva-spec-tooltip", specName);
      $dd.append($tooltip);
    });
  };
  _proto.showInlineOptionTooltips = function showInlineOptionTooltips($productOptionsEl, tooltips, tooltipHeadings) {
    var _this18 = this;
    Object.entries(tooltips).forEach(function (_ref40) {
      var optionId = _ref40[0],
        _ref40$ = _ref40[1],
        tooltip = _ref40$.tooltip,
        _ref40$$valueTooltips = _ref40$.valueTooltips,
        valueTooltips = _ref40$$valueTooltips === void 0 ? {} : _ref40$$valueTooltips;
      var $option = $productOptionsEl.find("[data-product-attribute-id=\"" + optionId + "\"]").filter(function (_index, el) {
        return !$(el).closest("[data-eyeva-modifiers-modal]").length;
      });
      if (!$option.length) {
        return;
      }
      if (tooltip) {
        var $tooltip = $(_this18.optionTooltipTemplate.replace("<%tooltip%>", tooltip)).attr("data-eyeva-product-option-tooltip-id", optionId);
        var $label = $option.find("label").first();
        if ($label.length > 0) {
          $label.append($tooltip);
        } else {
          $option.prepend($tooltip);
        }
      }
      Object.entries(valueTooltips).forEach(function (_ref41) {
        var valueId = _ref41[0],
          valueTooltip = _ref41[1];
        var $value = $option.find("[data-product-attribute-value=\"" + valueId + "\"]").first();
        if (!$value.length) {
          return;
        }
        var $tooltip = $(_this18.optionValueTooltipTemplate.replace("<%tooltip%>", valueTooltip)).attr("data-eyeva-product-option-tooltip-id", optionId + "-" + valueId);
        if ($value.is("option")) {
          if ($value.is(":selected")) {
            var $select = $option.find("select").first();
            if ($select.length > 0) {
              $select.after($tooltip);
            } else {
              $option.append($tooltip);
            }
          }
        } else if ($value.is("label.form-label") && $option.is('[data-product-attribute="set-radio"], [data-product-attribute="product-list"]')) {
          $tooltip.on("click", ".eyeva__productView-tooltip-trigger", function (event) {
            return event.preventDefault();
          });
          var $labelText = $value.find("._label").first();
          if ($labelText.length) {
            $labelText.after($tooltip);
          } else {
            $value.append($tooltip);
          }
        } else {
          $value.after($tooltip);
        }
      });
    });
    Object.entries(tooltipHeadings).forEach(function (_ref42) {
      var optionId = _ref42[0],
        valueTooltipHeadings = _ref42[1];
      var $option = $productOptionsEl.find("[data-product-attribute-id=\"" + optionId + "\"]").filter(function (_index, el) {
        return !$(el).closest("[data-eyeva-modifiers-modal]").length;
      });
      if (!$option.length) {
        return;
      }
      Object.entries(valueTooltipHeadings).forEach(function (_ref43) {
        var valueId = _ref43[0],
          valueTooltipHeading = _ref43[1];
        var $value = $option.find("[data-product-attribute-value=\"" + valueId + "\"]").first();
        if (!$value.length) {
          return;
        }
        var $tooltipHeading = $(_this18.optionValueTooltipHeadingTemplate.replace("<%heading%>", valueTooltipHeading)).attr("data-eyeva-product-option-tooltip-heading-id", optionId + "-" + valueId);
        if ($value.is("option")) {
          if ($value.is(":selected")) {
            var $select = $option.find("select").first();
            if ($select.length > 0) {
              $select.after($tooltipHeading);
            } else {
              $option.append($tooltipHeading);
            }
          }
        } else {
          $value.append($tooltipHeading);
        }
      });
    });
  }

  /**
   * Populate default values to the shown options and display continue button if necessary.
   * Stop auto update the modifiers view until the continue button is clicked.
   *
   * Continue button is shown if any of the following conditions are met:
   * - options that has default value
   * - checkbox options
   * - optional select options
   * - optional date select options
   * - file input
   * - more than 1 option are shown at the same time
   *
   * @param {Array<Number>} showOptionIds show option ids
   * @param {jQuery} $modifiersModalOptions
   * @param {jQuery} $modifiersModalContinue
   */;
  _proto.populateDefaultOptionValues = function populateDefaultOptionValues(showOptionIds, $modifiersModalOptions, $modifiersModalContinue) {
    var shownOptions = this.productOptions.filter(function (_ref44) {
      var id = _ref44.id;
      return showOptionIds.includes(id);
    });

    /**
     * options that has default value
     */
    var defaultOptions = shownOptions.filter(function (_ref45) {
      var prefill = _ref45.prefill,
        selected_date = _ref45.selected_date,
        values = _ref45.values;
      return prefill || selected_date && (selected_date.day || selected_date.month || selected_date.year) || (values == null ? void 0 : values.find(function (_ref46) {
        var selected = _ref46.selected;
        return selected;
      }));
    });

    /**
     * checkbox type options
     */
    var checkboxOptions = shownOptions.filter(function (_ref47) {
      var noValue = _ref47.noValue,
        value = _ref47.value;
      return noValue || value;
    });

    /**
     * file type options
     */
    var fileOptions = shownOptions.filter(function (_ref48) {
      var partial = _ref48.partial;
      return partial === "input-file";
    });

    /**
     * date type options
     */
    var dateOptions = shownOptions.filter(function (_ref49) {
      var partial = _ref49.partial;
      return partial === "date";
    });

    /**
     * dropdown type options
     */
    var dropdownOptions = shownOptions.filter(function (_ref50) {
      var required = _ref50.required,
        partial = _ref50.partial;
      return !required && partial === "set-select";
    });

    /**
     * text / multiline / number options
     */
    var textOptions = shownOptions.filter(function (_ref51) {
      var partial = _ref51.partial;
      return partial === "input-text" || partial === "textarea" || partial === "input-numbers";
    });
    if (showOptionIds.length > 1 || defaultOptions.length > 0 || checkboxOptions.length > 0 || fileOptions.length > 0 || dateOptions.length > 0 || dropdownOptions.length > 0 || textOptions.length > 0) {
      // show continue button
      $modifiersModalContinue.show();

      // stop auto update the modifiers view until the continue button is clicked
      this.manualUpdateModifiersView = true;

      // populate default values to the shown options
      defaultOptions.forEach(function (_ref52) {
        var _values$find;
        var id = _ref52.id,
          prefill = _ref52.prefill,
          selected_date = _ref52.selected_date,
          values = _ref52.values;
        var valueId = values == null || (_values$find = values.find(function (_ref53) {
          var selected = _ref53.selected;
          return selected;
        })) == null ? void 0 : _values$find.id;
        if (valueId) {
          $modifiersModalOptions.find("select").filter("[name=\"attribute[" + id + "]\"]").val(valueId);
          $modifiersModalOptions.find('input[type="radio"]').filter("[name=\"attribute[" + id + "]\"][value=\"" + valueId + "\"]").prop("checked", true);
        } else if (prefill) {
          $modifiersModalOptions.find("input, textarea").filter("[name=\"attribute[" + id + "]\"]").val(prefill);
        } else if (selected_date) {
          if (selected_date.day) {
            $modifiersModalOptions.find("select[name=\"attribute[" + id + "][day]\"]").val(selected_date.day);
          }
          if (selected_date.month) {
            $modifiersModalOptions.find("select[name=\"attribute[" + id + "][month]\"]").val(selected_date.month);
          }
          if (selected_date.year) {
            $modifiersModalOptions.find("select[name=\"attribute[" + id + "][year]\"]").val(selected_date.year);
          }
        }
      });

      // populate default values to the shown checkbox options
      checkboxOptions.forEach(function (_ref54) {
        var id = _ref54.id,
          checked = _ref54.checked,
          value = _ref54.value,
          noValue = _ref54.noValue;
        if (checked) {
          $modifiersModalOptions.find("input[name=\"attribute[" + id + "]\"][type=\"hidden\"]").val(value);
          $modifiersModalOptions.find("input[name=\"attribute[" + id + "]\"][type=\"checkbox\"]").prop("checked", true);
        } else {
          $modifiersModalOptions.find("input[name=\"attribute[" + id + "]\"][type=\"hidden\"]").val(noValue);
          $modifiersModalOptions.find("input[name=\"attribute[" + id + "]\"][type=\"checkbox\"]").prop("checked", false);
        }
      });

      // mark file input, date input, dropdown select, text input as shown
      [].concat(fileOptions, dateOptions, dropdownOptions, textOptions).forEach(function (_ref55) {
        var id = _ref55.id;
        $modifiersModalOptions.find("[name=\"attribute[" + id + "]\"], [name=\"attribute[" + id + "][day]\"], [name=\"attribute[" + id + "][month]\"], [name=\"attribute[" + id + "][year]\"]").attr("data-field-shown", "true");
      });
    }
  };
  _proto.displayShowOptionPricesPreloader = function displayShowOptionPricesPreloader($modifiersModalOptions, $modifiersModalSubtotal, showOptionIds) {
    var params = {
      preloader: true
    };
    var priceHtml = mustache__WEBPACK_IMPORTED_MODULE_1__["default"].render(this.optionPriceTemplate, params, null, ["<%", "%>"]);
    var priceText = mustache__WEBPACK_IMPORTED_MODULE_1__["default"].render(this.optionPricePlainTemplate, params, null, ["<%", "%>"]);
    var subtotalHtml = mustache__WEBPACK_IMPORTED_MODULE_1__["default"].render(this.subtotalTemplate, params, null, ["<%", "%>"]);
    showOptionIds.forEach(function (optionId) {
      $modifiersModalOptions.find("[data-product-attribute-id=\"" + optionId + "\"] [data-product-attribute-value]").each(function (_i, el) {
        var $value = $(el);
        var valueId = Number($value.attr("data-product-attribute-value"));
        if (!valueId) return;
        var $price = $(priceHtml).attr("data-eyeva-product-option-price-id", optionId + "-" + valueId);
        if ($value.is("option")) {
          // if already has price displayed before?
          if ($value.data("priceHtml")) {
            if (!$value.data("originalText")) {
              $value.data("originalText", $value.text());
            }
            $value.text($value.data("originalText") + " " + priceText);
          }
        } else {
          var $old = $value.find("[data-eyeva-product-option-price-id=\"" + optionId + "-" + valueId + "\"]");
          if ($old.length > 0) {
            $old.remove();
            var $placeholder = $value.find("[data-eyeva-product-option-price-placeholder]");
            if ($placeholder.length > 0) {
              $placeholder.html($price);
            } else {
              $value.append($price);
            }
          }
        }
      });
    });
    $modifiersModalSubtotal.html(subtotalHtml);
  }

  /**
   * Display prices to corresponding options and option values
   *
   * @param {jQuery} $modifiersModalOptions
   * @param {jQuery} $modifiersModalSubtotal
   * @param {Array<number>} showOptionIds option ids to show prices
   * @param {FormData} formData
   * @param {{ [optionId: number]: { [valueId: number]: number } }} noneSales option values with non-sale prices
   * @param {boolean} [ignoreUpdateSubtotal=false] ignore update subtotal
   */
  /**
   * Auto-calculate and display each option value's price adjustment (e.g. "(+$100.00)")
   * next to its label on the plain (non-modal) option list, so admins no longer need to
   * manually type the price difference into the option value name.
   */;
  _proto.initInlineOptionPriceHints = function initInlineOptionPriceHints() {
    var _this$productOptions,
      _this19 = this;
    if (this.enableModifiersModal) return;
    var $form = this.$scope.find("[data-cart-item-add]").first();
    var $productOptionsEl = $form.find("[data-product-option-change]").first();
    if ($productOptionsEl.length === 0 || !((_this$productOptions = this.productOptions) != null && _this$productOptions.length)) return;
    var formData = new FormData($form[0]);
    var showOptionIds = this.productOptions.map(function (_ref56) {
      var id = _ref56.id;
      return id;
    });
    this.showOptionPrices($productOptionsEl, $(), showOptionIds, formData, {}, true)["catch"](function (err) {
      return _this19.console.log("ProductDetails - initInlineOptionPriceHints failed: ", err);
    });
  };
  _proto.showOptionPrices = /*#__PURE__*/function () {
    var _showOptionPrices = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8($modifiersModalOptions, $modifiersModalSubtotal, showOptionIds, formData, noneSales, ignoreUpdateSubtotal) {
      var _this20 = this;
      var _yield$Promise$all, settings, _yield$Promise$all$, prev, selections, showPrice;
      return _regenerator().w(function (_context8) {
        while (1) switch (_context8.n) {
          case 0:
            if (ignoreUpdateSubtotal === void 0) {
              ignoreUpdateSubtotal = false;
            }
            _context8.n = 1;
            return Promise.all([this.fetchSettings(), this.fetchOptionPrices(showOptionIds.map(function (_id) {
              return _this20.productOptions.find(function (_ref57) {
                var id = _ref57.id;
                return id === _id;
              });
            }), formData)]);
          case 1:
            _yield$Promise$all = _context8.v;
            settings = _yield$Promise$all[0];
            _yield$Promise$all$ = _yield$Promise$all[1];
            prev = _yield$Promise$all$[0];
            selections = _arrayLikeToArray(_yield$Promise$all$).slice(1);
            showPrice = function showPrice(value) {
              if (value == null || Math.abs(Number(value)) < 0.005) {
                return "";
              }
              return _this20.formatPrice(value, true);
            };
            selections.forEach(function (_ref58) {
              var _adjustedPricesWithTa, _adjustedPricesWithTa2, _adjustedPricesWithou, _adjustedPricesWithou2;
              var optionId = _ref58.optionId,
                valueId = _ref58.valueId,
                adjustedPricesWithTax = _ref58.adjustedPricesWithTax,
                adjustedPricesWithoutTax = _ref58.adjustedPricesWithoutTax;
              var params = Object.assign({}, settings.tax.pdp !== "EX" ? {
                priceWithTaxValue: adjustedPricesWithTax == null || (_adjustedPricesWithTa = adjustedPricesWithTax.price) == null ? void 0 : _adjustedPricesWithTa.value,
                priceWithTax: showPrice(adjustedPricesWithTax == null || (_adjustedPricesWithTa2 = adjustedPricesWithTax.price) == null ? void 0 : _adjustedPricesWithTa2.value),
                nonSalePriceWithTaxValue: adjustedPricesWithTax != null && adjustedPricesWithTax.nonSalePriceValue ? adjustedPricesWithTax == null ? void 0 : adjustedPricesWithTax.nonSalePriceValue : "",
                nonSalePriceWithTax: adjustedPricesWithTax != null && adjustedPricesWithTax.nonSalePriceValue ? _this20.formatPrice(adjustedPricesWithTax == null ? void 0 : adjustedPricesWithTax.nonSalePriceValue, true) : ""
              } : {}, settings.tax.pdp !== "INC" ? {
                priceWithoutTaxValue: adjustedPricesWithoutTax == null || (_adjustedPricesWithou = adjustedPricesWithoutTax.price) == null ? void 0 : _adjustedPricesWithou.value,
                priceWithoutTax: showPrice(adjustedPricesWithoutTax == null || (_adjustedPricesWithou2 = adjustedPricesWithoutTax.price) == null ? void 0 : _adjustedPricesWithou2.value),
                nonSalePriceWithoutTaxValue: adjustedPricesWithoutTax != null && adjustedPricesWithoutTax.nonSalePriceValue ? adjustedPricesWithoutTax == null ? void 0 : adjustedPricesWithoutTax.nonSalePriceValue : "",
                nonSalePriceWithoutTax: adjustedPricesWithoutTax != null && adjustedPricesWithoutTax.nonSalePriceValue ? _this20.formatPrice(adjustedPricesWithoutTax == null ? void 0 : adjustedPricesWithoutTax.nonSalePriceValue, true) : ""
              } : {});
              if (params.priceWithTax || params.priceWithoutTax) {
                var _noneSales$optionId;
                // override non-sale price for option values if it is appears in custom field `__@nonsale`
                // and if it's higher than the current price
                var nonSale = (_noneSales$optionId = noneSales[optionId]) == null ? void 0 : _noneSales$optionId[valueId];
                if (nonSale) {
                  var _adjustedPricesWithou3, _adjustedPricesWithTa3;
                  var exchangedNonSale = nonSale * settings.currency.exchangeRate;
                  var priceValue = settings.tax.pdp !== "INC" ? adjustedPricesWithoutTax == null || (_adjustedPricesWithou3 = adjustedPricesWithoutTax.price) == null ? void 0 : _adjustedPricesWithou3.value : adjustedPricesWithTax == null || (_adjustedPricesWithTa3 = adjustedPricesWithTax.price) == null ? void 0 : _adjustedPricesWithTa3.value;
                  if (exchangedNonSale > priceValue) {
                    params = Object.assign({}, params, settings.tax.pdp !== "EX" ? {
                      nonSalePriceWithTaxValue: exchangedNonSale,
                      nonSalePriceWithTax: _this20.formatPrice(exchangedNonSale, true)
                    } : {}, settings.tax.pdp !== "INC" ? {
                      nonSalePriceWithoutTaxValue: exchangedNonSale,
                      nonSalePriceWithoutTax: _this20.formatPrice(exchangedNonSale, true)
                    } : {});
                  }
                }
                var priceHtml = mustache__WEBPACK_IMPORTED_MODULE_1__["default"].render(_this20.optionPriceTemplate, params, null, ["<%", "%>"]);
                var priceText = mustache__WEBPACK_IMPORTED_MODULE_1__["default"].render(_this20.optionPricePlainTemplate, params, null, ["<%", "%>"]);
                var $price = $(priceHtml).attr("data-eyeva-product-option-price-id", optionId + "-" + valueId);
                var $option = $modifiersModalOptions.find("[data-product-attribute-id=\"" + optionId + "\"]");
                // scope to the label only: some layouts (e.g. image list items) also put
                // data-product-attribute-value on the surrounding <li>, which would otherwise
                // match too and duplicate the price
                var $value = $option.find("label[data-product-attribute-value=\"" + valueId + "\"], option[data-product-attribute-value=\"" + valueId + "\"]");
                var priceSelector = "[data-eyeva-product-option-price-id=\"" + optionId + "-" + valueId + "\"]";
                if (!params.priceWithTax && !params.priceWithoutTax) {
                  $value.find(priceSelector).remove();
                  return;
                }
                if ($value.is("option")) {
                  if (!$value.data("originalText")) {
                    $value.data("originalText", $value.text());
                  }
                  $value.text($value.data("originalText") + " " + priceText);
                  $value.data("priceHtml", priceHtml);
                } else {
                  $value.find(priceSelector).remove();
                  var $placeholder = $value.find("[data-eyeva-product-option-price-placeholder]");
                  if ($placeholder.length > 0) {
                    $placeholder.html($price);
                  } else {
                    $value.append($price);
                  }
                }
              }
            });

            // Show subtotal calculated from all selected options for the current step
            if (!ignoreUpdateSubtotal) {
              this.showOptionSubtotal($modifiersModalSubtotal, prev, settings);
            }
          case 2:
            return _context8.a(2);
        }
      }, _callee8, this);
    }));
    function showOptionPrices(_x0, _x1, _x10, _x11, _x12, _x13) {
      return _showOptionPrices.apply(this, arguments);
    }
    return showOptionPrices;
  }()
  /**
   * Display subtotal for the current step
   *
   * @param {jQuery} $modifiersModalSubtotal
   * @param {{
   *   pricesWithTax: {
   *     price: { value: number, currencyCode: string },
   *     basePrice: { value: number, currencyCode: string },
   *     salePrice: { value: number, currencyCode: string } | null,
   *   },
   *   pricesWithoutTax: {
   *     price: { value: number, currencyCode: string },
   *     basePrice: { value: number, currencyCode: string },
   *   salePrice: { value: number, currencyCode: string } | null,
   * }} product
   * @param {{ tax: { pdp: number } }} settings
   *
   */
  ;
  _proto.showOptionSubtotal = function showOptionSubtotal($modifiersModalSubtotal, product, settings) {
    var _product$pricesWithTa, _product$pricesWithou;
    var params = {
      txtSubtotal: this.context.txtSubtotal,
      priceWithTaxValue: "",
      priceWithTax: "",
      priceWithoutTaxValue: "",
      priceWithoutTax: ""
    };
    if ((_product$pricesWithTa = product.pricesWithTax) != null && _product$pricesWithTa.price || (_product$pricesWithou = product.pricesWithoutTax) != null && _product$pricesWithou.price) {
      params = Object.assign({}, params, settings.tax.pdp !== "EX" ? {
        priceWithTaxValue: product.pricesWithTax.price.value,
        priceWithTax: this.formatPrice(product.pricesWithTax.price.value),
        nonSalePriceWithTaxValue: product.pricesWithTax.basePrice.value > product.pricesWithTax.price.value ? product.pricesWithTax.basePrice.value : "",
        nonSalePriceWithTax: product.pricesWithTax.basePrice.value > product.pricesWithTax.price.value ? this.formatPrice(product.pricesWithTax.basePrice.value) : ""
      } : {}, settings.tax.pdp !== "INC" ? {
        priceWithoutTaxValue: product.pricesWithoutTax.price.value,
        priceWithoutTax: this.formatPrice(product.pricesWithoutTax.price.value),
        nonSalePriceWithoutTaxValue: product.pricesWithoutTax.basePrice.value > product.pricesWithoutTax.price.value ? product.pricesWithoutTax.basePrice.value : "",
        nonSalePriceWithoutTax: product.pricesWithoutTax.basePrice.value > product.pricesWithoutTax.price.value ? this.formatPrice(product.pricesWithoutTax.basePrice.value) : ""
      } : {});
    }
    var subtotalHtml = mustache__WEBPACK_IMPORTED_MODULE_1__["default"].render(this.subtotalTemplate, params, null, ["<%", "%>"]);
    $modifiersModalSubtotal.html(subtotalHtml);
  }

  /**
   * Show summary of selected options before adding to cart
   *
   * @param {jQuery} $modifiersModalOptions
   * @param {jQuery} $modifiersModalSummary
   * @param {jQuery} $modifiersModalSubtotal
   * @param {jQuery} $modifiersModalTitle
   * @param {jQuery} $addToCartWrapper
   * @param {FormData} formData
   * @param {boolean} preloader
   */;
  _proto.showSummary = function showSummary($modifiersModalOptions, $modifiersModalSummary, $modifiersModalSubtotal, $modifiersModalTitle, $addToCartWrapper, formData, preloader) {
    if (preloader === void 0) {
      preloader = false;
    }
    $modifiersModalTitle.html(this.context.txtReviewSelections);
    var options = [];
    var subtotalHtml = !preloader ? $modifiersModalSubtotal.html() : mustache__WEBPACK_IMPORTED_MODULE_1__["default"].render(this.subtotalTemplate, {
      preloader: preloader
    }, null, ["<%", "%>"]);
    var $subtotal = $(subtotalHtml).attr("data-eyeva-modifiers-modal-complete-subtotal", "");
    this.productOptions.forEach(function (option) {
      var _option$values, _$modifiersModalOptio;
      var dayStr = formData.get("attribute[" + option.id + "][day]");
      var monthStr = formData.get("attribute[" + option.id + "][month]");
      var yearStr = formData.get("attribute[" + option.id + "][year]");
      if (dayStr || monthStr || yearStr) {
        options.push({
          name: option.display_name,
          value: new Date(yearStr + "-" + monthStr + "-" + dayStr).toLocaleDateString()
          // value: `${yearStr}-${monthStr}-${dayStr}`,
        });
        return;
      }
      var valueStr = formData.getAll("attribute[" + option.id + "]").slice(-1)[0];
      if (!valueStr || valueStr === "0") return;
      if (valueStr instanceof File) {
        if (valueStr.name) {
          options.push({
            name: option.display_name,
            value: valueStr.name
          });
        }
        return;
      }
      var valueId = valueStr ? Number(valueStr) : null;

      // stop if it is checkbox and not checked
      if (option.noValue && option.noValue === valueId) return;
      var valueLabel = ((_option$values = option.values) == null || (_option$values = _option$values.find(function (_ref59) {
        var id = _ref59.id;
        return id === valueId;
      })) == null ? void 0 : _option$values.label) || (option.value === valueId ? option.label : undefined);
      var priceHtml = (_$modifiersModalOptio = $modifiersModalOptions.find("[data-eyeva-product-option-price-id=\"" + option.id + "-" + valueId + "\"]").first().clone().removeAttr("data-eyeva-product-option-price-id")[0]) == null ? void 0 : _$modifiersModalOptio.outerHTML;
      var optionElPriceHtml = $modifiersModalOptions.find("select[name=\"attribute[" + option.id + "]\"] option[value=\"" + valueId + "\"]").data("priceHtml");
      options.push({
        name: option.display_name,
        value: valueLabel || valueStr,
        priceHtml: priceHtml || optionElPriceHtml
      });
    });
    var summaryHtml = mustache__WEBPACK_IMPORTED_MODULE_1__["default"].render(this.summaryTemplate, {
      options: options
    }, null, ["<%", "%>"]);
    $modifiersModalSummary.html(summaryHtml);

    // Insert subtotal to to add to cart wrapper and show it
    $addToCartWrapper.find("[data-eyeva-modifiers-modal-complete-subtotal]").remove();
    $addToCartWrapper.find(this.addToCartWrapperSelector).prepend($subtotal);
    $addToCartWrapper.show();
  }

  /**
   *
   * @param {Object} data
   * @param {Object} [data.price]
   * @param {Object} [data.price.without_tax]
   * @param {string} data.price.without_tax.formatted
   * @param {number} data.price.without_tax.value
   * @param {string} data.price.without_tax.currency
   * @param {string} data.price.tax_label
   * @param {Object} [data.price.sale_price_without_tax]
   * @param {string} data.price.sale_price_without_tax.formatted
   * @param {number} data.price.sale_price_without_tax.value
   * @param {string} data.price.sale_price_without_tax.currency
   * @param {Object} [data.price.with_tax]
   * @param {string} data.price.with_tax.formatted
   * @param {number} data.price.with_tax.value
   * @param {string} data.price.with_tax.currency
   * @param {Object} [data.price.sale_price_with_tax]
   * @param {string} data.price.sale_price_with_tax.formatted
   * @param {number} data.price.sale_price_with_tax.value
   * @param {string} data.price.sale_price_with_tax.currency
   */;
  _proto.updateModifiersSubtotal = function updateModifiersSubtotal(data) {
    var $form = this.$scope.find("[data-cart-item-add]");
    var $productOptionsEl = $form.find("[data-product-option-change]");
    var $modifiersModalSubtotal = $productOptionsEl.find("[data-eyeva-modifiers-modal-footer-subtotal]");
    var params = {
      txtSubtotal: this.context.txtSubtotal,
      priceWithTaxValue: "",
      priceWithTax: "",
      priceWithoutTaxValue: "",
      priceWithoutTax: ""
    };
    if (data.price) {
      params = Object.assign({}, params, data.price.with_tax ? {
        priceWithTaxValue: data.price.with_tax.value,
        priceWithTax: data.price.with_tax.formatted
      } : {}, data.price.without_tax ? {
        priceWithoutTaxValue: data.price.without_tax.value,
        priceWithoutTax: data.price.without_tax.formatted
      } : {});
    }
    var subtotalHtml = mustache__WEBPACK_IMPORTED_MODULE_1__["default"].render(this.subtotalTemplate, params, null, ["<%", "%>"]);
    $modifiersModalSubtotal.html(subtotalHtml);
  };
  return _createClass(ProductDetails, [{
    key: "$updateProductWrapper",
    get: function get() {
      return this.$scope.find("[data-update-product-wrapper]");
    }
  }]);
}(_theme_common_product_details__WEBPACK_IMPORTED_MODULE_2__["default"]);


/***/ },

/***/ "./assets/js/papathemes/sale-countdown.js"
/*!************************************************!*\
  !*** ./assets/js/papathemes/sale-countdown.js ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   parseCountdownDate: () => (/* binding */ parseCountdownDate),
/* harmony export */   parseDateTimeString: () => (/* binding */ parseDateTimeString)
/* harmony export */ });
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
/**
 * Parses an ISO date-time string and extracts the components.
 *
 * @param {string} str - The date-time string to parse.
 * @returns {Object|null} An object containing the extracted components, or `null` if the format is invalid.
 */
function parseDateTimeString(str) {
  var regex = /^\s*(?:(?:(\d{4})-(\d{2})-(\d{2}))|(?:(\d{2})-(\d{2})))?(?:[T\s])?(?:(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?|(\d{2}):(\d{2})|(\d{2}))?\s*(?:Z|([+-])(\d{1,2})(?::?(\d{2}))?)?\s*$/;
  var match = str.trim().match(regex);
  if (!match) {
    return null; // Invalid format
  }
  var year = match[1],
    month = match[2],
    day = match[3],
    // [1], [2], [3]
    shortMonth = match[4],
    shortDay = match[5],
    // [4], [5]
    hour = match[6],
    minute = match[7],
    second = match[8],
    // [6], [7], [8]
    shortHour = match[9],
    shortMinute = match[10],
    // [9], [10]
    singleTimeComponent = match[11],
    // [11]
    tzSign = match[12],
    tzHourOffset = match[13],
    tzMinuteOffset // [12], [13], [14]
    = match[14];
  var result = {};

  // Date components
  if (year && month && day) {
    result.year = parseInt(year, 10);
    result.month = parseInt(month, 10);
    result.day = parseInt(day, 10);
  } else if (shortMonth && shortDay) {
    result.month = parseInt(shortMonth, 10);
    result.day = parseInt(shortDay, 10);
  }

  // Time components
  if (hour !== undefined && minute !== undefined) {
    result.hour = parseInt(hour, 10);
    result.minute = parseInt(minute, 10);
    if (second !== undefined) {
      result.second = parseInt(second, 10);
    }
  } else if (shortHour !== undefined && shortMinute !== undefined) {
    result.hour = parseInt(shortHour, 10);
    result.minute = parseInt(shortMinute, 10);
  } else if (singleTimeComponent !== undefined) {
    result.hour = parseInt(singleTimeComponent, 10);
  }

  // Timezone
  if (tzSign && tzHourOffset) {
    var sign = tzSign === '+' ? 1 : -1;
    var tzHour = parseInt(tzHourOffset, 10);
    var tzMinute = tzMinuteOffset ? parseInt(tzMinuteOffset, 10) : 0;
    result.timezone = sign * (tzHour + tzMinute / 60);
  } else if (str.includes('Z')) {
    result.timezone = 0;
  }
  return result;
}

/**
 * Converts a date-time string into a Date object adjusted for countdown purposes.
 *
 * - If the date-time string does not include a year, month, or day, it is treated as a daily countdown.
 *   The function will set the date to today or roll over to the next day if the time has already passed.
 * - If the date-time string does not include an hour, minute, or second, they default to 0.
 * - The function adjusts for the specified timezone offset.
 *
 * @param {string} str - The date-time string to parse.
 * @returns {Date|undefined} A Date object used for the countdown, or `undefined` if parsing fails.
 */
function parseCountdownDate(str) {
  var parsedDate = parseDateTimeString(str);
  if (!parsedDate) return;

  // eslint-disable-next-line object-curly-newline
  var year = parsedDate.year,
    month = parsedDate.month,
    day = parsedDate.day,
    hour = parsedDate.hour,
    minute = parsedDate.minute,
    second = parsedDate.second,
    timezone = parsedDate.timezone;
  var now = new Date();
  var y = year != null ? year : now.getFullYear();
  var m = month != null ? month : now.getMonth() + 1;
  var d = day != null ? day : now.getDate();
  var h = hour || 0;
  var min = minute || 0;
  var sec = second || 0;
  var date;
  if (timezone !== undefined) {
    var utcMillis = Date.UTC(y, m - 1, d, h, min, sec) - timezone * 60 * 60 * 1000;
    date = new Date(utcMillis);
  } else {
    date = new Date();
    if (year) date.setFullYear(year);
    if (month) date.setMonth(month - 1);
    if (day) date.setDate(day);
    date.setHours(h);
    date.setMinutes(min);
    date.setSeconds(sec);
  }
  if (!year && !month && !day) {
    // for daily countdown, add 1 day if date is in the past
    if (date < now) {
      date.setDate(date.getDate() + 1);
    }
  }
  return date;
}

/**
 * **SaleCountdown Singleton Object**
 *
 * Manages countdown timers for sales or promotional events on your website.
 * It handles multiple countdown elements, updates them in real-time, and manages visibility based on the viewport.
 *
 * ---
 *
 * **Usage:**
 *
 * **1. Configure the Countdown (Optional):**
 *
 * ```javascript
 * SaleCountdown.configure({
 *   // Optional settings
 *   dateDataName: 'saleCountdownDate',       // Data attribute for countdown date
 *   inViewportDataName: 'saleCountdownInViewport', // Data attribute for viewport visibility
 *   selectors: { ... },
 *   template: '...',                         // Custom HTML template for the countdown
 *   hideClass: '_hide',                      // Class to hide elements
 *   saleEndClass: '_saleEnded',              // Class when sale ends
 *   activeClass: '_active',                  // Class when countdown is active
 *   translations: {
 *     end_in: 'Ends in',
 *     day: 'Day',
 *     days: 'Days',
 *     hour: 'Hour',
 *     hours: 'Hours',
 *     minute: 'Minute',
 *     minutes: 'Minutes',
 *     second: 'Second',
 *     seconds: 'Seconds',
 *   },
 *   txtSaleCountdownJSON: '{ "translations": { ... } }', // JSON string for translations
 * });
 * ```
 *
 * **2. Add Countdown Elements:**
 *
 * - **Option 1:** Directly specify the date when adding the element.
 *
 *   ```javascript
 *   const $el = $('#countdown-element');
 *   const date = new Date('2023-12-31T23:59:59');
 *   SaleCountdown.add($el, date);
 *   ```
 *
 * - **Option 2:** Set data attributes on the element and add it.
 *
 *   ```javascript
 *   const $el = $('#countdown-element');
 *   $el.data('saleCountdownDate', '2023-12-31T23:59:59');
 *   $el.data('saleCountdownTranslations', { end_in: 'Ends in', ... });
 *   SaleCountdown.add($el);
 *   ```
 *
 * ---
 *
 * **Notes:**
 *
 * - The countdown automatically updates visible elements in the viewport.
 * - Supports customization through configuration and data attributes.
 * - Handles automatic stopping when no elements remain.
 *
 * ---
 *
 * **Example:**
 *
 * ```javascript
 * // Initialize and configure
 * SaleCountdown.configure({
 *   translations: {
 *     end_in: 'Sale ends in',
 *     // Other translations...
 *   },
 * });
 *
 * // Add countdown element
 * const $countdown = $('#countdown');
 * const endDate = new Date('2023-12-31T23:59:59');
 * SaleCountdown.add($countdown, endDate);
 * ```
 */

var SaleCountdown = {
  /**
   * Collection of countdown elements
   * @type {Set<Element>}
   * @private
   */
  elements: new Set(),
  /**
   * Timer interval ID
   * @type {number|null}
   * @private
   */
  timer: null,
  /**
   * IntersectionObserver instance
   * @type {IntersectionObserver|null}
   * @private
   */
  observer: null,
  /**
  * Data attribute name for countdown date
  * @type {string}
  * @private
  */
  dateDataName: 'saleCountdownDate',
  /**
   * Data attribute name for in viewport visibility
   * @type {string}
   * @private
   */
  inViewportDataName: 'saleCountdownInViewport',
  /**
   * Data attribute name for translations JSON
   * @type {string}
   * @private
   */
  translationsDataName: 'saleCountdownTranslations',
  /**
   * Selectors for countdown elements
   * @type {{endLabel: string, day: string, dayValue: string, dayLabel: string, hour: string, hourValue: string, hourLabel: string, minute: string, minuteValue: string, minuteLabel: string, second: string, secondValue: string, secondLabel: string}}
   */
  selectors: {
    endLabel: '[data-sale-countdown-end-label]',
    day: '[data-sale-countdown-day]',
    dayValue: '[data-sale-countdown-day-value]',
    dayLabel: '[data-sale-countdown-day-label]',
    hour: '[data-sale-countdown-hour]',
    hourValue: '[data-sale-countdown-hour-value]',
    hourLabel: '[data-sale-countdown-hour-label]',
    minute: '[data-sale-countdown-minute]',
    minuteValue: '[data-sale-countdown-minute-value]',
    minuteLabel: '[data-sale-countdown-minute-label]',
    second: '[data-sale-countdown-second]',
    secondValue: '[data-sale-countdown-second-value]',
    secondLabel: '[data-sale-countdown-second-label]'
  },
  /**
   * Template for countdown elements
   * @type {string}
   * @private
   */
  template: "\n        <i class=\"icon\" aria-hidden=\"true\"><svg><use href=\"#icon-badge-percent\"></use></svg></i>\n        <span class=\"_end\" data-sale-countdown-end-label></span>\n        <span class=\"_day\" data-sale-countdown-day><span class=\"_value\" data-sale-countdown-day-value></span><span class=\"_label\" data-sale-countdown-day-label></span></span>\n        <span class=\"_hour\" data-sale-countdown-hour><span class=\"_value\" data-sale-countdown-hour-value></span><span class=\"_label\" data-sale-countdown-hour-label></span></span>\n        <span class=\"_minute\" data-sale-countdown-minute><span class=\"_value\" data-sale-countdown-minute-value></span><span class=\"_label\" data-sale-countdown-minute-label></span></span>\n        <span class=\"_second\" data-sale-countdown-second><span class=\"_value\" data-sale-countdown-second-value></span><span class=\"_label\" data-sale-countdown-second-label></span></span>\n    ",
  /**
   * Class name to hide elements
   * @type {string}
   * @private
   */
  hideClass: '_hide',
  /**
   * Class name to indicate sale has ended
   * @type {string}
   * @private
   */
  saleEndClass: '_saleEnded',
  /**
   * Class name to indicate active countdown
   * @type {string}
   * @private
   */
  activeClass: '_active',
  /**
   * Translations for countdown labels
   * @type {{end_in: string, day: string, days: string, hour: string, hours: string, minute: string, minutes: string, second: string, seconds: string}}
   * @private
   */
  translations: {
    end_in: 'End in',
    day: 'Day',
    days: 'Days',
    hour: 'Hour',
    hours: 'Hours',
    minute: 'Minute',
    minutes: 'Minutes',
    second: 'Second',
    seconds: 'Seconds'
  },
  /**
   * Configure the countdown settings
   * @public
   * @param {Object} options
   * @param {string} options.dateDataName - Data attribute name for countdown date
   * @param {string} options.inViewportDataName - Data attribute name for in viewport visibility
   * @param {Object} options.selectors - Selectors for countdown elements
   * @param {string} options.selectors.endLabel
   * @param {string} options.selectors.day
   * @param {string} options.selectors.dayValue
   * @param {string} options.selectors.dayLabel
   * @param {string} options.selectors.hour
   * @param {string} options.selectors.hourValue
   * @param {string} options.selectors.hourLabel
   * @param {string} options.selectors.minute
   * @param {string} options.selectors.minuteValue
   * @param {string} options.selectors.minuteLabel
   * @param {string} options.selectors.second
   * @param {string} options.selectors.secondValue
   * @param {string} options.selectors.secondLabel
   * @param {string} options.template - Template for countdown elements
   * @param {string} options.hideClass - Class name to hide elements
   * @param {string} options.saleEndClass - Class name to indicate sale has ended
   * @param {string} options.activeClass - Class name to indicate active countdown
   * @param {Object} options.translations - Translations for countdown labels
   * @param {string} options.translations.end_in
   * @param {string} options.translations.day
   * @param {string} options.translations.days
   * @param {string} options.translations.hour
   * @param {string} options.translations.hours
   * @param {string} options.translations.minute
   * @param {string} options.translations.minutes
   * @param {string} options.translations.second
   * @param {string} options.translations.seconds
   * @param {string} options.txtSaleCountdownJSON - JSON string for translations
   */
  configure: function configure(_temp) {
    var _ref = _temp === void 0 ? {} : _temp,
      dateDataName = _ref.dateDataName,
      inViewportDataName = _ref.inViewportDataName,
      selectors = _ref.selectors,
      template = _ref.template,
      hideClass = _ref.hideClass,
      saleEndClass = _ref.saleEndClass,
      activeClass = _ref.activeClass,
      translations = _ref.translations,
      txtSaleCountdownJSON = _ref.txtSaleCountdownJSON;
    if (dateDataName) {
      this.dateDataName = dateDataName;
    }
    if (inViewportDataName) {
      this.inViewportDataName = inViewportDataName;
    }
    if (selectors) {
      this.selectors = Object.assign({}, this.selectors, selectors);
    }
    if (template) {
      this.template = template;
    }
    if (hideClass) {
      this.hideClass = hideClass;
    }
    if (saleEndClass) {
      this.saleEndClass = saleEndClass;
    }
    if (activeClass) {
      this.activeClass = activeClass;
    }
    if (translations) {
      this.translations = Object.assign({}, this.translations, translations);
    }
    if (txtSaleCountdownJSON) {
      try {
        var json = JSON.parse(txtSaleCountdownJSON);
        var trans = Object.keys(json.translations).reduce(function (_trans, key) {
          var shortKey = key.split('.').pop();
          // eslint-disable-next-line no-param-reassign
          _trans[shortKey] = json.translations[key];
          return _trans;
        }, {});
        this.translations = Object.assign({}, this.translations, trans);
      } catch (error) {
        // do nothing
      }
    }
  },
  /**
   * Add the element & corresponding date to the countdown collection
   * @public
   * @param {jQuery} $el
   * @param {Date|null} date - The countdown date. If not provided, it will be extracted from the data attribute `data-sale-countdown-date`
   */
  add: function add($el, date) {
    var _this = this;
    if (date === void 0) {
      date = null;
    }
    var validDate = date || $el.data(this.dateDataName);
    if (validDate && typeof validDate === 'string') validDate = parseCountdownDate(validDate);
    if (!validDate) return;
    $el.data(this.dateDataName, validDate).html(this.template).get().forEach(function (el) {
      return _this.elements.add(el);
    });
    this.observe($el);
    this.start();
  },
  /**
   * Observe the element for in viewport visibility check
   * @param {jQuery} $el
   * @private
   */
  observe: function observe($el) {
    var _this2 = this;
    if (!window.IntersectionObserver) {
      // assume element is in viewport if IntersectionObserver is not supported
      $el.data(this.inViewportDataName, true);
      return;
    } else if (!this.observer) {
      // create IntersectionObserver instance if not already created
      this.observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          $(entry.target).data(_this2.inViewportDataName, entry.isIntersecting);
          // console.log('isIntersecting', entry.target, entry.isIntersecting);
        });
      }, {
        root: null,
        // Defaults to viewport
        threshold: 0 // Callback is triggered when any part of the element is visible
      });
    }
    $el.get().forEach(function (el) {
      return _this2.observer.observe(el);
    });
  },
  /**
   * Stop observing the element
   * @param {Element} el
   * @private
   */
  unobserve: function unobserve(el) {
    if (this.observer) {
      this.observer.unobserve(el);
      // console.log('unobserve', el);
    }
  },
  /**
   * Check if the element is in viewport and visible
   * @param {jQuery} $el
   * @returns {boolean}
   * @private
   */
  isVisibleInViewport: function isVisibleInViewport($el) {
    return $el.data(this.inViewportDataName) && $el.is(':visible');
  },
  /**
   * start running countdown every second
   * @public
   */
  start: function start() {
    var _this3 = this;
    if (!this.timer && this.elements.size > 0) {
      this.run();
      this.timer = setInterval(function () {
        return _this3.run();
      }, 1000);
    }
  },
  /**
   * stop countdown
   * @public
   */
  stop: function stop() {
    clearInterval(this.timer);
    this.timer = null;
    this.observer.disconnect();
    this.observer = null;
    // console.log('stop countdown');
  },
  /**
   * running countdown process
   * @private
   */
  run: function run() {
    var _this4 = this;
    this.elements.forEach(function (el) {
      // check and stop if element no longer exists in DOM
      if (!document.body.contains(el)) {
        _this4.elements["delete"](el);
        _this4.unobserve(el);
        return;
      }
      var $el = $(el);
      var date = $el.data(_this4.dateDataName);

      // stop countdown if element is not in viewport or not visible
      if (!date || !_this4.isVisibleInViewport($el)) {
        return;
      }
      var now = new Date();
      if (date <= now) {
        // Count down date has passed
        $el.addClass(_this4.saleEndClass);
        _this4.elements["delete"](el);
        _this4.unobserve(el);
        return;
      }

      // Calculate the remaining time (days, hours, minutes, seconds)
      var diff = date - now;
      var days = Math.floor(diff / (1000 * 60 * 60 * 24));
      var hours = Math.floor(diff % (1000 * 60 * 60 * 24) / (1000 * 60 * 60));
      var minutes = Math.floor(diff % (1000 * 60 * 60) / (1000 * 60));
      var seconds = Math.floor(diff % (1000 * 60) / 1000);
      var $endLabel = $el.find(_this4.selectors.endLabel);
      var $day = $el.find(_this4.selectors.day);
      var $dayValue = $el.find(_this4.selectors.dayValue);
      var $dayLabel = $el.find(_this4.selectors.dayLabel);
      var $hour = $el.find(_this4.selectors.hour);
      var $hourValue = $el.find(_this4.selectors.hourValue);
      var $hourLabel = $el.find(_this4.selectors.hourLabel);
      var $minute = $el.find(_this4.selectors.minute);
      var $minuteValue = $el.find(_this4.selectors.minuteValue);
      var $minuteLabel = $el.find(_this4.selectors.minuteLabel);
      var $second = $el.find(_this4.selectors.second);
      var $secondValue = $el.find(_this4.selectors.secondValue);
      var $secondLabel = $el.find(_this4.selectors.secondLabel);
      var translations = Object.assign({}, _this4.translations, $el.data(_this4.translationsDataName));
      $el.addClass(_this4.activeClass);
      $endLabel.html(translations.end_in);
      $dayValue.text(days);
      $dayLabel.html(days === 1 ? translations.day : translations.days);
      $day.toggleClass(_this4.hideClass, days === 0);
      $hourValue.text(hours);
      $hourLabel.html(hours === 1 ? translations.hour : translations.hours);
      $hour.toggleClass(_this4.hideClass, days === 0 && hours === 0);
      $minuteValue.text(minutes);
      $minuteLabel.html(minutes === 1 ? translations.minute : translations.minutes);
      $minute.toggleClass(_this4.hideClass, days === 0 && hours === 0 && minutes === 0);
      $secondValue.text(seconds);
      $secondLabel.html(seconds === 1 ? translations.second : translations.seconds);
      $second.toggleClass(_this4.hideClass, days === 0 && hours === 0 && minutes === 0 && seconds === 0);
    });
    if (this.elements.size === 0) {
      this.stop();
    }
  }
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SaleCountdown);

/***/ },

/***/ "./assets/js/theme/common/aria/constants.js"
/*!**************************************************!*\
  !*** ./assets/js/theme/common/aria/constants.js ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ariaKeyCodes: () => (/* binding */ ariaKeyCodes)
/* harmony export */ });
var ariaKeyCodes = {
  RETURN: 13,
  SPACE: 32,
  LEFT: 37,
  UP: 38,
  RIGHT: 39,
  DOWN: 40
};

/***/ },

/***/ "./assets/js/theme/common/aria/index.js"
/*!**********************************************!*\
  !*** ./assets/js/theme/common/aria/index.js ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initRadioOptions: () => (/* reexport safe */ _radioOptions__WEBPACK_IMPORTED_MODULE_0__["default"])
/* harmony export */ });
/* harmony import */ var _radioOptions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./radioOptions */ "./assets/js/theme/common/aria/radioOptions.js");


/***/ },

/***/ "./assets/js/theme/common/aria/radioOptions.js"
/*!*****************************************************!*\
  !*** ./assets/js/theme/common/aria/radioOptions.js ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./constants */ "./assets/js/theme/common/aria/constants.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");

var setCheckedRadioItem = function setCheckedRadioItem(itemCollection, itemIdx) {
  itemCollection.each(function (idx, item) {
    var $item = $(item);
    if (idx !== itemIdx) {
      $item.attr('aria-checked', false).prop('checked', false);
      return;
    }
    $item.attr('aria-checked', true).prop('checked', true).trigger('focus');
    $item.trigger('change');
  });
};
var calculateTargetItemPosition = function calculateTargetItemPosition(lastItemIdx, currentIdx) {
  switch (true) {
    case currentIdx > lastItemIdx:
      return 0;
    case currentIdx < 0:
      return lastItemIdx;
    default:
      return currentIdx;
  }
};
var handleItemKeyDown = function handleItemKeyDown(itemCollection) {
  return function (e) {
    var keyCode = e.keyCode;
    var itemIdx = itemCollection.index(e.currentTarget);
    var lastCollectionItemIdx = itemCollection.length - 1;
    if (Object.values(_constants__WEBPACK_IMPORTED_MODULE_0__.ariaKeyCodes).includes(keyCode)) {
      e.preventDefault();
      e.stopPropagation();
    }
    switch (keyCode) {
      case _constants__WEBPACK_IMPORTED_MODULE_0__.ariaKeyCodes.LEFT:
      case _constants__WEBPACK_IMPORTED_MODULE_0__.ariaKeyCodes.UP:
        {
          var prevItemIdx = calculateTargetItemPosition(lastCollectionItemIdx, itemIdx - 1);
          itemCollection.get(prevItemIdx).trigger('focus');
          setCheckedRadioItem(itemCollection, itemIdx - 1);
          break;
        }
      case _constants__WEBPACK_IMPORTED_MODULE_0__.ariaKeyCodes.RIGHT:
      case _constants__WEBPACK_IMPORTED_MODULE_0__.ariaKeyCodes.DOWN:
        {
          var nextItemIdx = calculateTargetItemPosition(lastCollectionItemIdx, itemIdx + 1);
          itemCollection.get(nextItemIdx).trigger('focus');
          setCheckedRadioItem(itemCollection, itemIdx + 1);
          break;
        }
      default:
        break;
    }
  };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (function ($container, itemSelector) {
  var $itemCollection = $container.find(itemSelector);
  $container.on('keydown', itemSelector, handleItemKeyDown($itemCollection));
});

/***/ },

/***/ "./assets/js/theme/common/product-details-base.js"
/*!********************************************************!*\
  !*** ./assets/js/theme/common/product-details-base.js ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ProductDetailsBase),
/* harmony export */   optionChangeDecorator: () => (/* binding */ optionChangeDecorator)
/* harmony export */ });
/* harmony import */ var _aria__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./aria */ "./assets/js/theme/common/aria/index.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");
// import Wishlist from '../wishlist'; // papathemes-eveva: disabled

var optionsTypesMap = {
  INPUT_FILE: 'input-file',
  INPUT_TEXT: 'input-text',
  INPUT_NUMBER: 'input-number',
  INPUT_CHECKBOX: 'input-checkbox',
  TEXTAREA: 'textarea',
  DATE: 'date',
  SET_SELECT: 'set-select',
  SET_RECTANGLE: 'set-rectangle',
  SET_RADIO: 'set-radio',
  SWATCH: 'swatch',
  PRODUCT_LIST: 'product-list'
};
function optionChangeDecorator(areDefaultOptionsSet) {
  var _this = this;
  return function (err, response) {
    var attributesData = response.data || {};
    var attributesContent = response.content || {};
    _this.updateProductAttributes(attributesData);
    if (areDefaultOptionsSet) {
      _this.updateView(attributesData, attributesContent);
    } else {
      _this.updateDefaultAttributesForOOS(attributesData);
    }
  };
}
var ProductDetailsBase = /*#__PURE__*/function () {
  function ProductDetailsBase($scope, context) {
    var _this2 = this;
    this.$scope = $scope;
    this.context = context;
    this.initRadioAttributes();
    // Wishlist.load(this.context); // papathemes-eveva: disabled
    this.getTabRequests();
    $('[data-product-attribute]').each(function (__, value) {
      var type = value.getAttribute('data-product-attribute');
      _this2._makeProductVariantAccessible(value, type);
    });
  }
  var _proto = ProductDetailsBase.prototype;
  _proto._makeProductVariantAccessible = function _makeProductVariantAccessible(variantDomNode, variantType) {
    switch (variantType) {
      case optionsTypesMap.SET_RADIO:
      case optionsTypesMap.SWATCH:
        {
          (0,_aria__WEBPACK_IMPORTED_MODULE_0__.initRadioOptions)($(variantDomNode), '[type=radio]');
          break;
        }
      default:
        break;
    }
  }

  /**
   * Allow radio buttons to get deselected
   */;
  _proto.initRadioAttributes = function initRadioAttributes() {
    var _this3 = this;
    $('[data-product-attribute] input[type="radio"]', this.$scope).each(function (i, radio) {
      var $radio = $(radio);

      // Only bind to click once
      if ($radio.attr('data-state') !== undefined) {
        $radio.on('click', function () {
          if ($radio.data('state') === true) {
            $radio.prop('checked', false);
            $radio.data('state', false);
            $radio.trigger('change');
          } else {
            $radio.data('state', true);
          }
          _this3.initRadioAttributes();
        });
      }
      $radio.attr('data-state', $radio.prop('checked'));
    });
  }

  /**
   * Hide or mark as unavailable out of stock attributes if enabled
   * @param  {Object} data Product attribute data
   */;
  _proto.updateProductAttributes = function updateProductAttributes(data) {
    var _this4 = this;
    var behavior = data.out_of_stock_behavior;
    var inStockIds = data.in_stock_attributes;
    var outOfStockDefaultMessage = this.context.outOfStockDefaultMessage;
    var outOfStockMessage = data.out_of_stock_message;
    if (behavior !== 'hide_option' && behavior !== 'label_option') {
      return;
    }
    if (outOfStockMessage) {
      outOfStockMessage = " (" + outOfStockMessage + ")";
    } else {
      outOfStockMessage = " (" + outOfStockDefaultMessage + ")";
    }
    $('[data-product-attribute-value]', this.$scope).each(function (i, attribute) {
      var $attribute = $(attribute);
      var attrId = parseInt($attribute.data('productAttributeValue'), 10);
      if (inStockIds.indexOf(attrId) !== -1) {
        _this4.enableAttribute($attribute, behavior, outOfStockMessage);
      } else {
        _this4.disableAttribute($attribute, behavior, outOfStockMessage);
      }
    });
  }

  /**
   * Check for fragment identifier in URL requesting a specific tab
   */;
  _proto.getTabRequests = function getTabRequests() {
    if (window.location.hash && window.location.hash.indexOf('#tab-') === 0) {
      var $activeTab = $('.tabs').has("[href='" + window.location.hash + "']");
      var $tabContent = $("" + window.location.hash);
      if ($activeTab.length > 0) {
        $activeTab.find('.tab').removeClass('is-active').has("[href='" + window.location.hash + "']").addClass('is-active');
        $tabContent.addClass('is-active').siblings().removeClass('is-active');
      }
    }
  }

  /**
   * Since $productView can be dynamically inserted using render_with,
   * We have to retrieve the respective elements
   *
   * @param $scope
   */;
  _proto.getViewModel = function getViewModel($scope) {
    return {
      priceWithTax: {
        $div: $('.price--withTax', $scope),
        $span: $('[data-product-price-with-tax]', $scope)
      },
      priceWithoutTax: {
        $div: $('.price--withoutTax', $scope),
        $span: $('[data-product-price-without-tax]', $scope)
      },
      rrpWithTax: {
        $div: $('.rrp-price--withTax', $scope),
        $span: $('[data-product-rrp-with-tax]', $scope)
      },
      rrpWithoutTax: {
        $div: $('.rrp-price--withoutTax', $scope),
        $span: $('[data-product-rrp-price-without-tax]', $scope)
      },
      nonSaleWithTax: {
        $div: $('.non-sale-price--withTax', $scope),
        $span: $('[data-product-non-sale-price-with-tax]', $scope)
      },
      nonSaleWithoutTax: {
        $div: $('.non-sale-price--withoutTax', $scope),
        $span: $('[data-product-non-sale-price-without-tax]', $scope)
      },
      priceSaved: {
        $div: $('.price-section--saving', $scope),
        $span: $('[data-product-price-saved]', $scope)
      },
      priceNowLabel: {
        $span: $('.price-now-label', $scope)
      },
      priceLabel: {
        $span: $('.price-label', $scope)
      },
      $weight: $('.productView-info [data-product-weight]', $scope),
      $increments: $('.form-field--increments :input', $scope),
      $addToCart: $('#form-action-addToCart', $scope),
      $addToCartForm: $('form[data-cart-item-add]', $scope),
      $wishlistVariation: $('[data-wishlist-add] [name="variation_id"]', $scope),
      stock: {
        $container: $('.form-field--stock', $scope),
        $input: $('[data-product-stock]', $scope)
      },
      sku: {
        $label: $('dt.sku-label', $scope),
        $value: $('[data-product-sku]', $scope)
      },
      upc: {
        $label: $('dt.upc-label', $scope),
        $value: $('[data-product-upc]', $scope)
      },
      quantity: {
        $text: $('.incrementTotal', $scope),
        $input: $('[name=qty\\[\\]]', $scope)
      },
      $bulkPricing: $('.productView-info-bulkPricing', $scope),
      $walletButtons: $('[data-add-to-cart-wallet-buttons]', $scope)
    };
  }

  /**
   * Hide the pricing elements that will show up only when the price exists in API
   * @param viewModel
   */;
  _proto.clearPricingNotFound = function clearPricingNotFound(viewModel) {
    viewModel.rrpWithTax.$div.hide();
    viewModel.rrpWithoutTax.$div.hide();
    viewModel.nonSaleWithTax.$div.hide();
    viewModel.nonSaleWithoutTax.$div.hide();
    viewModel.priceSaved.$div.hide();
    viewModel.priceNowLabel.$span.hide();
    viewModel.priceLabel.$span.hide();
    viewModel.priceWithTax.$div.hide();
    viewModel.priceWithoutTax.$div.hide();
  }

  /**
   * Update the view of price, messages, SKU and stock options when a product option changes
   * @param  {Object} data Product attribute data
   */;
  _proto.updateView = function updateView(data, content) {
    if (content === void 0) {
      content = null;
    }
    var viewModel = this.getViewModel(this.$scope);
    var message = !data.instock ? data.stock_message || data.out_of_stock_message || this.context.outOfStockDefaultMessage : data.stock_message || data.purchasing_message;
    this.showMessageBox(message);
    if (data.price instanceof Object) {
      this.updatePriceView(viewModel, data.price);
    } else {
      this.clearPricingNotFound(viewModel);
    }
    if (data.weight instanceof Object) {
      viewModel.$weight.html(data.weight.formatted);
    }

    // Set variation_id if it exists for adding to wishlist
    if (data.variantId) {
      viewModel.$wishlistVariation.val(data.variantId);
    }

    // If SKU is available
    if (data.sku) {
      viewModel.sku.$value.text(data.sku);
      viewModel.sku.$label.show();
    } else {
      viewModel.sku.$label.hide();
      viewModel.sku.$value.text('');
    }

    // If UPC is available
    if (data.upc) {
      viewModel.upc.$value.text(data.upc);
      viewModel.upc.$label.show();
    } else {
      viewModel.upc.$label.hide();
      viewModel.upc.$value.text('');
    }

    // if stock view is on (CP settings)
    if (viewModel.stock.$container.length && typeof data.stock === 'number') {
      // if the stock container is hidden, show
      viewModel.stock.$container.removeClass('u-hiddenVisually');
      viewModel.stock.$input.text(data.stock);
    } else {
      viewModel.stock.$container.addClass('u-hiddenVisually');
      viewModel.stock.$input.text(data.stock);
    }
    this.updateDefaultAttributesForOOS(data);
    this.updateWalletButtonsView(data);

    // If Bulk Pricing rendered HTML is available
    if (data.bulk_discount_rates && content) {
      viewModel.$bulkPricing.html(content);
    } else if (typeof data.bulk_discount_rates !== 'undefined') {
      viewModel.$bulkPricing.html('');
    }
    var addToCartWrapper = $('#add-to-cart-wrapper');
    if (addToCartWrapper.is(':hidden') && data.purchasable) {
      addToCartWrapper.show();
    }
  }

  /**
   * Update the view of price, messages, SKU and stock options when a product option changes
   * @param  {Object} data Product attribute data
   */;
  _proto.updatePriceView = function updatePriceView(viewModel, price) {
    this.clearPricingNotFound(viewModel);
    if (price.with_tax) {
      var updatedPrice = price.price_range ? price.price_range.min.with_tax.formatted + " - " + price.price_range.max.with_tax.formatted : price.with_tax.formatted;
      viewModel.priceLabel.$span.show();
      viewModel.priceWithTax.$div.show();
      viewModel.priceWithTax.$span.html(updatedPrice);
    }
    if (price.without_tax) {
      var _updatedPrice = price.price_range ? price.price_range.min.without_tax.formatted + " - " + price.price_range.max.without_tax.formatted : price.without_tax.formatted;
      viewModel.priceLabel.$span.show();
      viewModel.priceWithoutTax.$div.show();
      viewModel.priceWithoutTax.$span.html(_updatedPrice);
    }
    if (price.rrp_with_tax) {
      viewModel.rrpWithTax.$div.show();
      viewModel.rrpWithTax.$span.html(price.rrp_with_tax.formatted);
    }
    if (price.rrp_without_tax) {
      viewModel.rrpWithoutTax.$div.show();
      viewModel.rrpWithoutTax.$span.html(price.rrp_without_tax.formatted);
    }
    if (price.saved) {
      viewModel.priceSaved.$div.show();
      viewModel.priceSaved.$span.html(price.saved.formatted);
    }
    if (price.non_sale_price_with_tax) {
      viewModel.priceLabel.$span.hide();
      viewModel.nonSaleWithTax.$div.show();
      viewModel.priceNowLabel.$span.show();
      viewModel.nonSaleWithTax.$span.html(price.non_sale_price_with_tax.formatted);
    }
    if (price.non_sale_price_without_tax) {
      viewModel.priceLabel.$span.hide();
      viewModel.nonSaleWithoutTax.$div.show();
      viewModel.priceNowLabel.$span.show();
      viewModel.nonSaleWithoutTax.$span.html(price.non_sale_price_without_tax.formatted);
    }
  }

  /**
   * Show an message box if a message is passed
   * Hide the box if the message is empty
   * @param  {String} message
   */;
  _proto.showMessageBox = function showMessageBox(message) {
    var $messageBox = $('.productAttributes-message');
    if (message) {
      $('.alertBox-message', $messageBox).text(message);
      $messageBox.show();
    } else {
      $messageBox.hide();
    }
  };
  _proto.updateDefaultAttributesForOOS = function updateDefaultAttributesForOOS(data) {
    var viewModel = this.getViewModel(this.$scope);
    if (!data.purchasable || !data.instock) {
      viewModel.$addToCart.prop('disabled', true);
      viewModel.$increments.prop('disabled', true);
    } else {
      viewModel.$addToCart.prop('disabled', false);
      viewModel.$increments.prop('disabled', false);
    }
  };
  _proto.updateWalletButtonsView = function updateWalletButtonsView(data) {
    var viewModel = this.getViewModel(this.$scope);
    var isValidForm = viewModel.$addToCartForm[0].checkValidity();
    this.toggleWalletButtonsVisibility(isValidForm && data.purchasable && data.instock);
  };
  _proto.toggleWalletButtonsVisibility = function toggleWalletButtonsVisibility(shouldShow) {
    var viewModel = this.getViewModel(this.$scope);
    if (shouldShow) {
      viewModel.$walletButtons.show();
    } else {
      viewModel.$walletButtons.hide();
    }
  };
  _proto.enableAttribute = function enableAttribute($attribute, behavior, outOfStockMessage) {
    if (this.getAttributeType($attribute) === 'set-select') {
      return this.enableSelectOptionAttribute($attribute, behavior, outOfStockMessage);
    }
    if (behavior === 'hide_option') {
      $attribute.show();
    } else {
      $attribute.removeClass('unavailable');
    }
  };
  _proto.disableAttribute = function disableAttribute($attribute, behavior, outOfStockMessage) {
    if (this.getAttributeType($attribute) === 'set-select') {
      return this.disableSelectOptionAttribute($attribute, behavior, outOfStockMessage);
    }
    if (behavior === 'hide_option') {
      $attribute.hide(0);
    } else {
      $attribute.addClass('unavailable');
    }
  };
  _proto.getAttributeType = function getAttributeType($attribute) {
    var $parent = $attribute.closest('[data-product-attribute]');
    return $parent ? $parent.data('productAttribute') : null;
  };
  _proto.disableSelectOptionAttribute = function disableSelectOptionAttribute($attribute, behavior, outOfStockMessage) {
    var $select = $attribute.parent();
    if (behavior === 'hide_option') {
      $attribute.toggleOption(false);
      // If the attribute is the selected option in a select dropdown, select the first option (MERC-639)
      if ($select.val() === $attribute.attr('value')) {
        $select[0].selectedIndex = 0;
      }
    } else {
      $attribute.html($attribute.html().replace(outOfStockMessage, '') + outOfStockMessage);
    }
  };
  _proto.enableSelectOptionAttribute = function enableSelectOptionAttribute($attribute, behavior, outOfStockMessage) {
    if (behavior === 'hide_option') {
      $attribute.toggleOption(true);
    } else {
      $attribute.html($attribute.html().replace(outOfStockMessage, ''));
    }
  };
  return ProductDetailsBase;
}();


/***/ },

/***/ "./assets/js/theme/common/product-details.js"
/*!***************************************************!*\
  !*** ./assets/js/theme/common/product-details.js ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ProductDetails)
/* harmony export */ });
/* harmony import */ var lodash_isPlainObject__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash/isPlainObject */ "./node_modules/lodash/isPlainObject.js");
/* harmony import */ var lodash_isPlainObject__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash_isPlainObject__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash_isEmpty__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash/isEmpty */ "./node_modules/lodash/isEmpty.js");
/* harmony import */ var lodash_isEmpty__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash_isEmpty__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @bigcommerce/stencil-utils */ "./node_modules/@bigcommerce/stencil-utils/src/main.js");
/* harmony import */ var _product_details_base__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./product-details-base */ "./assets/js/theme/common/product-details-base.js");
/* harmony import */ var foundation_sites_js_foundation_foundation__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! foundation-sites/js/foundation/foundation */ "./node_modules/foundation-sites/js/foundation/foundation.js");
/* harmony import */ var foundation_sites_js_foundation_foundation__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(foundation_sites_js_foundation_foundation__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var foundation_sites_js_foundation_foundation_reveal__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! foundation-sites/js/foundation/foundation.reveal */ "./node_modules/foundation-sites/js/foundation/foundation.reveal.js");
/* harmony import */ var foundation_sites_js_foundation_foundation_reveal__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(foundation_sites_js_foundation_foundation_reveal__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _papathemes_eyeva_image_gallery__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../papathemes/eyeva/image-gallery */ "./assets/js/papathemes/eyeva/image-gallery.js");
/* harmony import */ var _global_modal__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../global/modal */ "./assets/js/theme/global/modal.js");
/* harmony import */ var _common_nod__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../common/nod */ "./assets/js/theme/common/nod.js");
/* harmony import */ var _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../common/utils/form-utils */ "./assets/js/theme/common/utils/form-utils.js");
/* harmony import */ var _common_models_forms__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../common/models/forms */ "./assets/js/theme/common/models/forms.js");
/* harmony import */ var _utils_api__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./utils/api */ "./assets/js/theme/common/utils/api.js");
/* harmony import */ var _utils_ie_helpers__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./utils/ie-helpers */ "./assets/js/theme/common/utils/ie-helpers.js");
/* harmony import */ var _utils_banner_utils__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./utils/banner-utils */ "./assets/js/theme/common/utils/banner-utils.js");
/* harmony import */ var _global_currency_selector__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../global/currency-selector */ "./assets/js/theme/global/currency-selector.js");
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");


function _createForOfIteratorHelperLoose(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (t) return (t = t.call(r)).next.bind(t); if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var o = 0; return function () { return o >= r.length ? { done: !0 } : { done: !1, value: r[o++] }; }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _inheritsLoose(t, o) { t.prototype = Object.create(o.prototype), t.prototype.constructor = t, _setPrototypeOf(t, o); }
function _setPrototypeOf(t, e) { return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) { return t.__proto__ = e, t; }, _setPrototypeOf(t, e); }




 // papathemes-eyeva edited








var ProductDetails = /*#__PURE__*/function (_ProductDetailsBase) {
  function ProductDetails($scope, context, productAttributesData) {
    var _this;
    if (productAttributesData === void 0) {
      productAttributesData = {};
    }
    _this = _ProductDetailsBase.call(this, $scope, context) || this;
    _this.$overlay = $('[data-cart-item-add] .loadingOverlay');
    _this.imageGallery = new _papathemes_eyeva_image_gallery__WEBPACK_IMPORTED_MODULE_6__["default"]($('[data-image-gallery]', _this.$scope));
    _this.imageGallery.init();
    _this.listenQuantityChange();
    _this.$swatchOptionMessage = $('.swatch-option-message');
    _this.swatchInitMessageStorage = {};
    _this.swatchGroupIdList = $('[id^="swatchGroup"]').map(function (_, group) {
      return $(group).attr('id');
    });
    _this.storeInitMessagesForSwatches();
    _this.updateDateSelector();
    var $form = $('form[data-cart-item-add]', $scope);
    if ($form[0].checkValidity()) {
      _this.updateProductDetailsData();
    } else {
      _this.toggleWalletButtonsVisibility(false);
    }
    _this.addToCartValidator = (0,_common_nod__WEBPACK_IMPORTED_MODULE_8__["default"])({
      submit: $form.find('input#form-action-addToCart'),
      tap: _common_utils_form_utils__WEBPACK_IMPORTED_MODULE_9__.announceInputErrorMessage
    });
    var $productOptionsElement = $('[data-product-option-change]', $form);
    _this.bindRenewingDataPlanVisibility($productOptionsElement);
    var hasOptions = $productOptionsElement.html().trim().length;
    var hasDefaultOptions = $productOptionsElement.find('[data-default]').length;
    var $productSwatchGroup = $('[id*="attribute_swatch"]', $form);
    var $productSwatchLabels = $('.form-option-swatch', $form);
    var placeSwatchLabelImage = function placeSwatchLabelImage(_, label) {
      var $optionImage = $('.form-option-expanded', $(label));
      var optionImageWidth = $optionImage.outerWidth();
      var extendedOptionImageOffsetLeft = 55;
      var _label$getBoundingCli = label.getBoundingClientRect(),
        right = _label$getBoundingCli.right;
      var emptySpaceToScreenRightBorder = window.screen.width - right;
      var shiftValue = optionImageWidth - emptySpaceToScreenRightBorder;
      if (emptySpaceToScreenRightBorder < optionImageWidth + extendedOptionImageOffsetLeft) {
        $optionImage.css('left', (shiftValue > 0 ? -shiftValue : shiftValue) + "px");
      }
    };
    $(window).on('load', function () {
      _this.registerAddToCartValidation();
      $.each($productSwatchLabels, placeSwatchLabelImage);
    });
    if (context.showSwatchNames) {
      _this.$swatchOptionMessage.removeClass('u-hidden');
      $productSwatchGroup.on('change', function (_ref) {
        var target = _ref.target;
        var swatchGroupElement = target.parentNode.parentNode;
        _this.showSwatchNameOnOption($(target), $(swatchGroupElement));
      });
      $.each($productSwatchGroup, function (_, element) {
        var swatchGroupElement = element.parentNode.parentNode;
        if ($(element).is(':checked')) _this.showSwatchNameOnOption($(element), $(swatchGroupElement));
      });
    }
    $productOptionsElement.on('change', function (event) {
      _this.productOptionsChanged(event);
      _this.setProductVariant();
      _this.toggleRenewingDataPlanFields($productOptionsElement);
    });
    $form.on('submit', function (event) {
      _this.addToCartValidator.performCheck();
      if (_this.addToCartValidator.areAll('valid')) {
        _this.addProductToCart(event, $form[0]);
      }
    });

    // Update product attributes. Also update the initial view in case items are oos
    // or have default variant properties that change the view
    if ((lodash_isEmpty__WEBPACK_IMPORTED_MODULE_1___default()(productAttributesData) || hasDefaultOptions) && hasOptions) {
      var $productId = $('[name="product_id"]', $form).val();
      var optionChangeCallback = _product_details_base__WEBPACK_IMPORTED_MODULE_3__.optionChangeDecorator.call(_this, hasDefaultOptions);
      _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__["default"].api.productAttributes.optionChange($productId, $form.serialize(), 'products/bulk-discount-rates', optionChangeCallback);
    } else {
      _this.updateProductAttributes(productAttributesData);
      _this.updateView(productAttributesData);
      _utils_banner_utils__WEBPACK_IMPORTED_MODULE_13__["default"].dispatchProductBannerEvent(productAttributesData);
    }
    $productOptionsElement.show();
    _this.previewModal = (0,_global_modal__WEBPACK_IMPORTED_MODULE_7__["default"])('#previewModal')[0];
    return _this;
  }
  _inheritsLoose(ProductDetails, _ProductDetailsBase);
  var _proto = ProductDetails.prototype;
  _proto.registerAddToCartValidation = function registerAddToCartValidation() {
    this.addToCartValidator.add([{
      selector: '[data-quantity-change] > .form-input--incrementTotal',
      validate: function validate(cb, val) {
        var result = _common_models_forms__WEBPACK_IMPORTED_MODULE_10__["default"].numbersOnly(val);
        cb(result);
      },
      errorMessage: this.context.productQuantityErrorMessage
    }]);
    return this.addToCartValidator;
  };
  _proto.storeInitMessagesForSwatches = function storeInitMessagesForSwatches() {
    var _this2 = this;
    if (this.swatchGroupIdList.length && lodash_isEmpty__WEBPACK_IMPORTED_MODULE_1___default()(this.swatchInitMessageStorage)) {
      this.swatchGroupIdList.each(function (_, swatchGroupId) {
        if (!_this2.swatchInitMessageStorage[swatchGroupId]) {
          _this2.swatchInitMessageStorage[swatchGroupId] = $("#" + swatchGroupId + " ~ .swatch-option-message").text().trim();
        }
      });
    }
  };
  _proto.setProductVariant = function setProductVariant() {
    var unsatisfiedRequiredFields = [];
    var options = [];
    $.each($('[data-product-attribute]'), function (index, value) {
      if ($(value).is(':hidden') || value.getAttribute('aria-hidden') === 'true') {
        return;
      }
      var optionLabel = value.children[0].innerText;
      var optionTitle = optionLabel.split(':')[0].trim();
      var required = optionLabel.toLowerCase().includes('required');
      var type = value.getAttribute('data-product-attribute');
      if ((type === 'input-file' || type === 'input-text' || type === 'input-number') && value.querySelector('input').value === '' && required) {
        unsatisfiedRequiredFields.push(value);
      }
      if (type === 'textarea' && value.querySelector('textarea').value === '' && required) {
        unsatisfiedRequiredFields.push(value);
      }
      if (type === 'date') {
        var isSatisfied = Array.from(value.querySelectorAll('select')).every(function (select) {
          return select.selectedIndex !== 0;
        });
        if (isSatisfied) {
          var dateString = Array.from(value.querySelectorAll('select')).map(function (x) {
            return x.value;
          }).join('-');
          options.push(optionTitle + ":" + dateString);
          return;
        }
        if (required) {
          unsatisfiedRequiredFields.push(value);
        }
      }
      if (type === 'set-select') {
        var select = value.querySelector('select');
        var selectedIndex = select.selectedIndex;
        if (selectedIndex !== 0) {
          options.push(optionTitle + ":" + select.options[selectedIndex].innerText);
          return;
        }
        if (required) {
          unsatisfiedRequiredFields.push(value);
        }
      }
      if (type === 'set-rectangle' || type === 'set-radio' || type === 'swatch' || type === 'input-checkbox' || type === 'product-list') {
        var checked = value.querySelector(':checked');
        if (checked) {
          var getSelectedOptionLabel = function getSelectedOptionLabel() {
            var productVariantslist = (0,_utils_ie_helpers__WEBPACK_IMPORTED_MODULE_12__.convertIntoArray)(value.children);
            var matchLabelForCheckedInput = function matchLabelForCheckedInput(inpt) {
              return inpt.dataset.productAttributeValue === checked.value;
            };
            return productVariantslist.filter(matchLabelForCheckedInput)[0];
          };
          if (type === 'set-rectangle' || type === 'set-radio' || type === 'product-list') {
            var label = _utils_ie_helpers__WEBPACK_IMPORTED_MODULE_12__.isBrowserIE ? getSelectedOptionLabel().innerText.trim() : checked.labels[0].innerText;
            if (label) {
              options.push(optionTitle + ":" + label);
            }
          }
          if (type === 'swatch') {
            var _label = _utils_ie_helpers__WEBPACK_IMPORTED_MODULE_12__.isBrowserIE ? getSelectedOptionLabel().children[0] : checked.labels[0].children[0];
            if (_label) {
              options.push(optionTitle + ":" + _label.title);
            }
          }
          if (type === 'input-checkbox') {
            options.push(optionTitle + ":Yes");
          }
          return;
        }
        if (type === 'input-checkbox') {
          options.push(optionTitle + ":No");
        }
        if (required) {
          unsatisfiedRequiredFields.push(value);
        }
      }
    });
    var productVariant = unsatisfiedRequiredFields.length === 0 ? options.sort().join(', ') : 'unsatisfied';
    var view = $('.productView');
    if (productVariant) {
      productVariant = productVariant === 'unsatisfied' ? '' : productVariant;
      if (view.attr('data-event-type')) {
        view.attr('data-product-variant', productVariant);
      } else {
        var productName = view.find('.productView-title')[0].innerText.replace(/"/g, '\\$&');
        var card = $("[data-name=\"" + productName + "\"]");
        card.attr('data-product-variant', productVariant);
      }
    }
  };
  _proto.bindRenewingDataPlanVisibility = function bindRenewingDataPlanVisibility($productOptionsElement) {
    var _this3 = this;
    $productOptionsElement.off('change.renewingDataPlan', '[name="attribute[13303]"]');
    $productOptionsElement.on('change.renewingDataPlan', '[name="attribute[13303]"]', function () {
      _this3.toggleRenewingDataPlanFields($productOptionsElement);
    });
    this.toggleRenewingDataPlanFields($productOptionsElement);
  };
  _proto.toggleRenewingDataPlanFields = function toggleRenewingDataPlanFields($productOptionsElement) {
    var _this4 = this;
    if (!$productOptionsElement || $productOptionsElement.length === 0) {
      return;
    }
    var $renewingRadio = $productOptionsElement.find('[name="attribute[13303]"][value="1698"]').first();
    if ($renewingRadio.length === 0) {
      return;
    }
    var shouldHideFields = $renewingRadio.is(':checked');
    var fieldIds = [13304, 13305, 13306];
    fieldIds.forEach(function (fieldId) {
      var $field = $productOptionsElement.find("[data-product-attribute-id=\"" + fieldId + "\"]").first();
      if ($field.length === 0) {
        return;
      }
      if (shouldHideFields) {
        _this4.disableHiddenModifierField($field);
        $field.css('display', 'none').attr('aria-hidden', 'true').removeClass('form-field--error');
      } else {
        _this4.enableShownModifierField($field);
        $field.css('display', '').attr('aria-hidden', 'false');
      }
    });
  };
  _proto.disableHiddenModifierField = function disableHiddenModifierField($field) {
    $field.find('input:not([type="hidden"]), select, textarea').each(function (_i, el) {
      var $el = $(el);
      if (!$el.is('[data-original-required]')) {
        $el.attr('data-original-required', $el.prop('required') ? 'true' : 'false');
      }
      $el.prop('required', false).removeAttr('required');
      if ($el.is(':checkbox, :radio')) {
        $el.prop('checked', false);
      } else if ($el.is('select')) {
        $el.prop('selectedIndex', 0);
      } else {
        $el.val('');
      }
    });
  };
  _proto.enableShownModifierField = function enableShownModifierField($field) {
    $field.find('input:not([type="hidden"]), select, textarea').each(function (_i, el) {
      var $el = $(el);
      var wasRequired = $el.attr('data-original-required') === 'true';
      $el.prop('required', wasRequired);
      if (wasRequired) {
        $el.attr('required', '');
      } else {
        $el.removeAttr('required');
      }
    });
  }

  /**
   * Checks if the current window is being run inside an iframe
   * @returns {boolean}
   */;
  _proto.isRunningInIframe = function isRunningInIframe() {
    try {
      return window.self !== window.top;
    } catch (e) {
      return true;
    }
  }

  /**
   *
   * Handle product options changes
   *
   */;
  _proto.productOptionsChanged = function productOptionsChanged(event) {
    var _this5 = this;
    var $changedOption = $(event.target);
    var $form = $changedOption.parents('form');
    var productId = $('[name="product_id"]', $form).val();

    // Do not trigger an ajax request if it's a file or if the browser doesn't support FormData
    if ($changedOption.attr('type') === 'file' || window.FormData === undefined) {
      return;
    }
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__["default"].api.productAttributes.optionChange(productId, $form.serialize(), 'products/bulk-discount-rates', function (err, response) {
      var productAttributesData = response.data || {};
      var productAttributesContent = response.content || {};
      _this5.updateProductAttributes(productAttributesData);
      _this5.updateView(productAttributesData, productAttributesContent);
      _this5.toggleRenewingDataPlanFields($form.find('[data-product-option-change]'));
      _this5.updateProductDetailsData();
      _utils_banner_utils__WEBPACK_IMPORTED_MODULE_13__["default"].dispatchProductBannerEvent(productAttributesData);
      if (!_this5.checkIsQuickViewChild($form)) {
        var $context = $form.parents('.productView').find('.productView-info');
        (0,_global_modal__WEBPACK_IMPORTED_MODULE_7__["default"])('[data-reveal]', {
          $context: $context
        });
      }
      document.dispatchEvent(new CustomEvent('onProductOptionsChanged', {
        bubbles: true,
        detail: {
          content: productAttributesData,
          data: productAttributesContent
        }
      }));
    });
  }

  /**
   * if this setting is enabled in Page Builder
   * show name for swatch option
   */;
  _proto.showSwatchNameOnOption = function showSwatchNameOnOption($swatch, $swatchGroup) {
    var swatchName = $swatch.attr('aria-label');
    var activeSwatchGroupId = $swatchGroup.attr('aria-labelledby');
    var $swatchOptionMessage = $("#" + activeSwatchGroupId + " ~ .swatch-option-message");
    $('[data-option-value]', $swatchGroup).text(swatchName);
    $swatchOptionMessage.text(this.swatchInitMessageStorage[activeSwatchGroupId] + " " + swatchName);
    this.setLiveRegionAttributes($swatchOptionMessage, 'status', 'assertive');
  };
  _proto.setLiveRegionAttributes = function setLiveRegionAttributes($element, roleType, ariaLiveStatus) {
    $element.attr({
      role: roleType,
      'aria-live': ariaLiveStatus
    });
  };
  _proto.checkIsQuickViewChild = function checkIsQuickViewChild($element) {
    return !!$element.parents('.quickView').length;
  };
  _proto.showProductImage = function showProductImage(image) {
    if (lodash_isPlainObject__WEBPACK_IMPORTED_MODULE_0___default()(image)) {
      var zoomImageUrl = _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__["default"].tools.imageSrcset.getSrcset(image.data, {
        '1x': this.context.zoomSize
      }
      /*
          Should match zoom size used for data-zoom-image in
          components/products/product-view.html
           Note that this will only be used as a fallback image for browsers that do not support srcset
           Also note that getSrcset returns a simple src string when exactly one size is provided
      */);
      var mainImageUrl = _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__["default"].tools.imageSrcset.getSrcset(image.data, {
        '1x': this.context.productSize
      }
      /*
          Should match fallback image size used for the main product image in
          components/products/product-view.html
           Note that this will only be used as a fallback image for browsers that do not support srcset
           Also note that getSrcset returns a simple src string when exactly one size is provided
      */);
      var mainImageSrcset = _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__["default"].tools.imageSrcset.getSrcset(image.data);
      this.imageGallery.setAlternateImage({
        mainImageUrl: mainImageUrl,
        zoomImageUrl: zoomImageUrl,
        mainImageSrcset: mainImageSrcset
      });
    } else {
      this.imageGallery.restoreImage();
    }
  }

  /**
   *
   * Handle action when the shopper clicks on + / - for quantity
   *
   */;
  _proto.listenQuantityChange = function listenQuantityChange() {
    var _this6 = this;
    this.$scope.on('click', '[data-quantity-change] button', function (event) {
      event.preventDefault();
      var $target = $(event.currentTarget);
      var viewModel = _this6.getViewModel(_this6.$scope);
      var $input = viewModel.quantity.$input;
      var quantityMin = parseInt($input.data('quantityMin'), 10);
      var quantityMax = parseInt($input.data('quantityMax'), 10);
      var qty = _common_models_forms__WEBPACK_IMPORTED_MODULE_10__["default"].numbersOnly($input.val()) ? parseInt($input.val(), 10) : quantityMin;
      // If action is incrementing
      if ($target.data('action') === 'inc') {
        qty = _common_models_forms__WEBPACK_IMPORTED_MODULE_10__["default"].validateIncreaseAgainstMaxBoundary(qty, quantityMax);
      } else if (qty > 1) {
        qty = _common_models_forms__WEBPACK_IMPORTED_MODULE_10__["default"].validateDecreaseAgainstMinBoundary(qty, quantityMin);
      }

      // update hidden input
      viewModel.quantity.$input.val(qty);
      // update text
      viewModel.quantity.$text.text(qty);
      // perform validation after updating product quantity
      _this6.addToCartValidator.performCheck();
      _this6.updateProductDetailsData();
    });

    // Prevent triggering quantity change when pressing enter
    this.$scope.on('keypress', '.form-input--incrementTotal', function (event) {
      // If the browser supports event.which, then use event.which, otherwise use event.keyCode
      var x = event.which || event.keyCode;
      if (x === 13) {
        // Prevent default
        event.preventDefault();
      }
    });
    this.$scope.on('keyup', '.form-input--incrementTotal', function () {
      _this6.updateProductDetailsData();
    });
  }

  /**
   *
   * Add a product to cart
   *
   */;
  _proto.addProductToCart = function addProductToCart(event, form) {
    var _this7 = this;
    var $addToCartBtn = $('#form-action-addToCart', $(event.target));
    var originalBtnVal = $addToCartBtn.val();
    var waitMessage = $addToCartBtn.data('waitMessage');

    // Do not do AJAX if browser doesn't support FormData
    if (window.FormData === undefined) {
      return;
    }

    // Prevent default
    event.preventDefault();
    $addToCartBtn.val(waitMessage).prop('disabled', true);
    this.$overlay.show();

    // Add item to cart
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__["default"].api.cart.itemAdd((0,_utils_api__WEBPACK_IMPORTED_MODULE_11__.normalizeFormData)(new FormData(form)), function (err, response) {
      (0,_global_currency_selector__WEBPACK_IMPORTED_MODULE_14__["default"])(response.data.cart_id);
      var errorMessage = err || response.data.error;
      $addToCartBtn.val(originalBtnVal).prop('disabled', false);
      _this7.$overlay.hide();

      // Guard statement
      if (errorMessage) {
        // Strip the HTML from the error message
        var tmp = document.createElement('DIV');
        tmp.innerHTML = errorMessage;
        if (!_this7.checkIsQuickViewChild($addToCartBtn)) {
          (0,_global_modal__WEBPACK_IMPORTED_MODULE_7__.alertModal)().$preModalFocusedEl = $addToCartBtn;
        }
        return (0,_global_modal__WEBPACK_IMPORTED_MODULE_7__.showAlertModal)(tmp.textContent || tmp.innerText);
      }

      // Open preview modal and update content
      if (_this7.previewModal) {
        _this7.previewModal.open();
        if (window.ApplePaySession) {
          _this7.previewModal.$modal.addClass('apple-pay-supported');
        }
        if (!_this7.checkIsQuickViewChild($addToCartBtn)) {
          _this7.previewModal.$preModalFocusedEl = $addToCartBtn;
        }
        _this7.updateCartContent(_this7.previewModal, response.data.cart_item.id);
      } else {
        _this7.$overlay.show();
        // if no modal, redirect to the cart page
        _this7.redirectTo(response.data.cart_item.cart_url || _this7.context.urls.cart);
      }
    });
    this.setLiveRegionAttributes($addToCartBtn.next(), 'status', 'polite');
  }

  /**
   * Get cart contents
   *
   * @param {String} cartItemId
   * @param {Function} onComplete
   */;
  _proto.getCartContent = function getCartContent(cartItemId, onComplete) {
    var options = {
      template: 'cart/preview',
      params: {
        suggest: cartItemId
      },
      config: {
        cart: {
          suggestions: {
            limit: 4
          }
        }
      }
    };
    _bigcommerce_stencil_utils__WEBPACK_IMPORTED_MODULE_2__["default"].api.cart.getContent(options, onComplete);
  }

  /**
   * Redirect to url
   *
   * @param {String} url
   */;
  _proto.redirectTo = function redirectTo(url) {
    if (this.isRunningInIframe() && !window.iframeSdk) {
      window.top.location = url;
    } else {
      window.location = url;
    }
  }

  /**
   * Update cart content
   *
   * @param {Modal} modal
   * @param {String} cartItemId
   * @param {Function} onComplete
   */;
  _proto.updateCartContent = function updateCartContent(modal, cartItemId, onComplete) {
    this.getCartContent(cartItemId, function (err, response) {
      if (err) {
        return;
      }
      modal.updateContent(response);

      // Update cart counter
      var $body = $('body');
      var $cartQuantity = $('[data-cart-quantity]', modal.$content);
      var $cartCounter = $('.navUser-action .cart-count');
      var quantity = $cartQuantity.data('cartQuantity') || 0;
      var $promotionBanner = $('[data-promotion-banner]');
      var $backToShopppingBtn = $('.previewCartCheckout > [data-reveal-close]');
      var $modalCloseBtn = $('#previewModal > .modal-close');
      var bannerUpdateHandler = function bannerUpdateHandler() {
        var $productContainer = $('#main-content > .container');
        $productContainer.append('<div class="loadingOverlay pdp-update"></div>');
        $('.loadingOverlay.pdp-update', $productContainer).show();
        window.location.reload();
      };
      $cartCounter.addClass('cart-count--positive');
      $body.trigger('cart-quantity-update', quantity);
      if (onComplete) {
        onComplete(response);
      }
      if ($promotionBanner.length && $backToShopppingBtn.length) {
        $backToShopppingBtn.on('click', bannerUpdateHandler);
        $modalCloseBtn.on('click', bannerUpdateHandler);
      }
    });
  }

  /**
   * Hide or mark as unavailable out of stock attributes if enabled
   * @param  {Object} data Product attribute data
   */;
  _proto.updateProductAttributes = function updateProductAttributes(data) {
    _ProductDetailsBase.prototype.updateProductAttributes.call(this, data);
    this.showProductImage(data.image);
  };
  _proto.updateProductDetailsData = function updateProductDetailsData() {
    var $form = $('form[data-cart-item-add]');
    var formDataItems = $form.serializeArray();
    var productDetails = {};
    for (var _iterator = _createForOfIteratorHelperLoose(formDataItems), _step; !(_step = _iterator()).done;) {
      var formDataItem = _step.value;
      var name = formDataItem.name,
        value = formDataItem.value;
      if (name === 'product_id') {
        productDetails.productId = Number(value);
      }
      if (name === 'qty[]') {
        productDetails.quantity = Number(value);
      }
      if (name.match(/attribute/)) {
        var productOption = {
          optionId: Number(name.match(/\d+/g)[0]),
          optionValue: value
        };
        productDetails.optionSelections = productDetails != null && productDetails.optionSelections ? [].concat(productDetails.optionSelections, [productOption]) : [productOption];
      }
    }
    document.dispatchEvent(new CustomEvent('onProductUpdate', {
      bubbles: true,
      detail: {
        productDetails: productDetails
      }
    }));
  };
  _proto.updateDateSelector = function updateDateSelector() {
    this.$scope.each(function (i, scope) {
      function updateDays(dateOption) {
        var monthSelector = dateOption.querySelector('select[name$="[month]"]');
        var daySelector = dateOption.querySelector('select[name$="[day]"]');
        var yearSelector = dateOption.querySelector('select[name$="[year]"]');
        var month = parseInt(monthSelector.value, 10);
        var year = parseInt(yearSelector.value, 10);
        var daysInMonth;
        if (!Number.isNaN(month) && !Number.isNaN(year)) {
          switch (month) {
            case 2:
              daysInMonth = year % 4 === 0 && year % 100 !== 0 || year % 400 === 0 ? 29 : 28;
              break;
            case 4:
            case 6:
            case 9:
            case 11:
              daysInMonth = 30;
              break;
            default:
              daysInMonth = 31;
          }
        }
        for (var day = 29; day <= 31; day++) {
          var option = daySelector.querySelector("option[value=\"" + day + "\"]");
          if (day <= daysInMonth && !option) {
            daySelector.options.add(new Option(day, day));
          } else if (day > daysInMonth && option) {
            option.remove();
          }
        }
      }
      $(scope).on('change', function (e) {
        var dateOption = e.target && e.target.closest && e.target.closest('[data-product-attribute=date]');
        if (dateOption) {
          updateDays(dateOption);
        }
      });
      scope.querySelectorAll('[data-product-attribute=date]').forEach(function (dateOption) {
        updateDays(dateOption);
      });
    });
  };
  return ProductDetails;
}(_product_details_base__WEBPACK_IMPORTED_MODULE_3__["default"]);


/***/ },

/***/ "./assets/js/theme/common/utils/api.js"
/*!*********************************************!*\
  !*** ./assets/js/theme/common/utils/api.js ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   filterEmptyFilesFromForm: () => (/* binding */ filterEmptyFilesFromForm),
/* harmony export */   filterEmptyValuesFromForm: () => (/* binding */ filterEmptyValuesFromForm),
/* harmony export */   normalizeFormData: () => (/* binding */ normalizeFormData)
/* harmony export */ });
function _createForOfIteratorHelperLoose(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (t) return (t = t.call(r)).next.bind(t); if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var o = 0; return function () { return o >= r.length ? { done: !0 } : { done: !1, value: r[o++] }; }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
/**
 * This function removes any empty string values from the formData
 * @param formData: FormData object
 * @returns FormData object
*/
var filterEmptyValuesFromForm = function filterEmptyValuesFromForm(formData) {
  var res = new FormData();
  try {
    for (var _iterator = _createForOfIteratorHelperLoose(formData), _step; !(_step = _iterator()).done;) {
      var _step$value = _step.value,
        key = _step$value[0],
        val = _step$value[1];
      if (val !== '') {
        res.append(key, val);
      }
    }
  } catch (e) {
    console.log(e); // eslint-disable-line no-console
  }
  return res;
};

/**
 * https://stackoverflow.com/questions/49672992/ajax-request-fails-when-sending-formdata-including-empty-file-input-in-safari
 * Safari browser with jquery 3.3.1 has an issue uploading empty file parameters. This function removes any empty files from the form params
 * @param formData: FormData object
 * @returns FormData object
 */
var filterEmptyFilesFromForm = function filterEmptyFilesFromForm(formData) {
  var res = new FormData();
  try {
    for (var _iterator2 = _createForOfIteratorHelperLoose(formData), _step2; !(_step2 = _iterator2()).done;) {
      var _step2$value = _step2.value,
        key = _step2$value[0],
        val = _step2$value[1];
      if (!(val instanceof File) || val.name || val.size) {
        res.append(key, val);
      }
    }
  } catch (e) {
    console.error(e); // eslint-disable-line no-console
  }
  return res;
};

/**
 * This function removes empty string values and empty files from the formData
 * @param formData: FormData object
 * @returns FormData object
 */
var normalizeFormData = function normalizeFormData(formData) {
  return filterEmptyValuesFromForm(filterEmptyFilesFromForm(formData));
};

/***/ },

/***/ "./assets/js/theme/common/utils/banner-utils.js"
/*!******************************************************!*\
  !*** ./assets/js/theme/common/utils/banner-utils.js ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _ie_helpers__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ie-helpers */ "./assets/js/theme/common/utils/ie-helpers.js");

var bannerUtils = {
  dispatchProductBannerEvent: function dispatchProductBannerEvent(productAttributes) {
    if (!productAttributes.price || _ie_helpers__WEBPACK_IMPORTED_MODULE_0__.isBrowserIE) return;
    var price = 0;
    if (!productAttributes.price.price_range) {
      if (productAttributes.price.without_tax) {
        price = productAttributes.price.without_tax.value;
      }
      if (productAttributes.price.with_tax) {
        price = productAttributes.price.with_tax.value;
      }
    }
    var evt = new CustomEvent('bigcommerce.productpricechange', {
      detail: {
        amount: price
      }
    });
    window.dispatchEvent(evt);
  }
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (bannerUtils);

/***/ },

/***/ "./assets/js/theme/common/utils/ie-helpers.js"
/*!****************************************************!*\
  !*** ./assets/js/theme/common/utils/ie-helpers.js ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   convertIntoArray: () => (/* binding */ convertIntoArray),
/* harmony export */   isBrowserIE: () => (/* binding */ isBrowserIE)
/* harmony export */ });
var isBrowserIE = !!document.documentMode;
var convertIntoArray = function convertIntoArray(collection) {
  return Array.prototype.slice.call(collection);
};

/***/ },

/***/ "./assets/js/theme/product/image-gallery.js"
/*!**************************************************!*\
  !*** ./assets/js/theme/product/image-gallery.js ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ ImageGallery)
/* harmony export */ });
/* harmony import */ var easyzoom__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! easyzoom */ "./node_modules/easyzoom/dist/easyzoom.js");
/* harmony import */ var easyzoom__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(easyzoom__WEBPACK_IMPORTED_MODULE_0__);
/* provided dependency */ var $ = __webpack_require__(/*! jquery */ "./node_modules/jquery/dist/jquery.min.js");

var ImageGallery = /*#__PURE__*/function () {
  function ImageGallery($gallery) {
    this.$mainImage = $gallery.find('[data-image-gallery-main]');
    this.$mainImageNested = $gallery.find('[data-main-image]');
    this.$selectableImages = $gallery.find('[data-image-gallery-item]');
    this.currentImage = {};
  }
  var _proto = ImageGallery.prototype;
  _proto.init = function init() {
    this.bindEvents();
    this.setImageZoom();
  };
  _proto.setMainImage = function setMainImage(imgObj) {
    this.currentImage = Object.assign({}, imgObj);
    this.setActiveThumb();
    this.swapMainImage();
  };
  _proto.setAlternateImage = function setAlternateImage(imgObj) {
    if (!this.savedImage) {
      this.savedImage = {
        mainImageUrl: this.$mainImage.find('img').attr('src'),
        zoomImageUrl: this.$mainImage.attr('data-zoom-image'),
        mainImageSrcset: this.$mainImage.find('img').attr('srcset'),
        $selectedThumb: this.currentImage.$selectedThumb
      };
    }
    this.setMainImage(imgObj);
  };
  _proto.restoreImage = function restoreImage() {
    if (this.savedImage) {
      this.setMainImage(this.savedImage);
      delete this.savedImage;
    }
  };
  _proto.selectNewImage = function selectNewImage(e) {
    e.preventDefault();
    var $target = $(e.currentTarget);
    var imgObj = {
      mainImageUrl: $target.attr('data-image-gallery-new-image-url'),
      zoomImageUrl: $target.attr('data-image-gallery-zoom-image-url'),
      mainImageSrcset: $target.attr('data-image-gallery-new-image-srcset'),
      $selectedThumb: $target,
      mainImageAlt: $target.children().first().attr('alt')
    };
    this.setMainImage(imgObj);
  };
  _proto.setActiveThumb = function setActiveThumb() {
    this.$selectableImages.removeClass('is-active');
    if (this.currentImage.$selectedThumb) {
      this.currentImage.$selectedThumb.addClass('is-active');
    }
  };
  _proto.swapMainImage = function swapMainImage() {
    var isBrowserIE = navigator.userAgent.includes('Trident');
    this.easyzoom.data('easyZoom').swap(this.currentImage.mainImageUrl, this.currentImage.zoomImageUrl, this.currentImage.mainImageSrcset);
    this.$mainImage.attr({
      'data-zoom-image': this.currentImage.zoomImageUrl
    });
    this.$mainImageNested.attr({
      alt: this.currentImage.mainImageAlt,
      title: this.currentImage.mainImageAlt
    });
    if (isBrowserIE) {
      var fallbackStylesIE = {
        'background-image': "url(" + this.currentImage.mainImageUrl + ")",
        'background-position': 'center',
        'background-repeat': 'no-repeat',
        'background-origin': 'content-box',
        'background-size': 'contain'
      };
      this.$mainImageNested.css(fallbackStylesIE);
    }
  };
  _proto.checkImage = function checkImage() {
    var $imageContainer = $('.productView-image');
    var containerHeight = $imageContainer.height();
    var containerWidth = $imageContainer.width();
    var $image = this.easyzoom.data('easyZoom').$zoom;
    var height = $image.height();
    var width = $image.width();
    if (height < containerHeight || width < containerWidth) {
      this.easyzoom.data('easyZoom').hide();
    }
  };
  _proto.setImageZoom = function setImageZoom() {
    var _this = this;
    this.easyzoom = this.$mainImage.easyZoom({
      onShow: function onShow() {
        return _this.checkImage();
      },
      errorNotice: '',
      loadingNotice: ''
    });
  };
  _proto.bindEvents = function bindEvents() {
    this.$selectableImages.on('click', this.selectNewImage.bind(this));
  };
  return ImageGallery;
}();


/***/ }

}]);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUtYnVuZGxlLmNodW5rLmFzc2V0c19qc19wYXBhdGhlbWVzX2V5ZXZhX3Byb2R1Y3QtZGV0YWlsc19qcy5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7MEJBQ0EsdUtBQUFBLENBQUEsRUFBQUMsQ0FBQSxFQUFBQyxDQUFBLHdCQUFBQyxNQUFBLEdBQUFBLE1BQUEsT0FBQUMsQ0FBQSxHQUFBRixDQUFBLENBQUFHLFFBQUEsa0JBQUFDLENBQUEsR0FBQUosQ0FBQSxDQUFBSyxXQUFBLDhCQUFBQyxFQUFBTixDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLFFBQUFDLENBQUEsR0FBQUwsQ0FBQSxJQUFBQSxDQUFBLENBQUFNLFNBQUEsWUFBQUMsU0FBQSxHQUFBUCxDQUFBLEdBQUFPLFNBQUEsRUFBQUMsQ0FBQSxHQUFBQyxNQUFBLENBQUFDLE1BQUEsQ0FBQUwsQ0FBQSxDQUFBQyxTQUFBLFVBQUFLLG1CQUFBLENBQUFILENBQUEsdUJBQUFWLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLFFBQUFFLENBQUEsRUFBQUMsQ0FBQSxFQUFBRyxDQUFBLEVBQUFJLENBQUEsTUFBQUMsQ0FBQSxHQUFBWCxDQUFBLFFBQUFZLENBQUEsT0FBQUMsQ0FBQSxLQUFBRixDQUFBLEtBQUFiLENBQUEsS0FBQWdCLENBQUEsRUFBQXBCLENBQUEsRUFBQXFCLENBQUEsRUFBQUMsQ0FBQSxFQUFBTixDQUFBLEVBQUFNLENBQUEsQ0FBQUMsSUFBQSxDQUFBdkIsQ0FBQSxNQUFBc0IsQ0FBQSxXQUFBQSxFQUFBckIsQ0FBQSxFQUFBQyxDQUFBLFdBQUFNLENBQUEsR0FBQVAsQ0FBQSxFQUFBUSxDQUFBLE1BQUFHLENBQUEsR0FBQVosQ0FBQSxFQUFBbUIsQ0FBQSxDQUFBZixDQUFBLEdBQUFGLENBQUEsRUFBQW1CLENBQUEsZ0JBQUFDLEVBQUFwQixDQUFBLEVBQUFFLENBQUEsU0FBQUssQ0FBQSxHQUFBUCxDQUFBLEVBQUFVLENBQUEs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QyxJQUFJLENBQUMsQ0FBQztFQUN0RSxDQUFDO0VBQUEsT0FBQXVQLFlBQUE7QUFBQSIsInNvdXJjZXMiOlsid2VicGFjazovL0V5ZXZhLy4vYXNzZXRzL2pzL3BhcGF0aGVtZXMvZXlldmEvaW1hZ2UtZ2FsbGVyeS5qcyIsIndlYnBhY2s6Ly9FeWV2YS8uL2Fzc2V0cy9qcy9wYXBhdGhlbWVzL2V5ZXZhL3Byb2R1Y3QtZGV0YWlscy5qcyIsIndlYnBhY2s6Ly9FeWV2YS8uL2Fzc2V0cy9qcy9wYXBhdGhlbWVzL3NhbGUtY291bnRkb3duLmpzIiwid2VicGFjazovL0V5ZXZhLy4vYXNzZXRzL2pzL3RoZW1lL2NvbW1vbi9hcmlhL2NvbnN0YW50cy5qcyIsIndlYnBhY2s6Ly9FeWV2YS8uL2Fzc2V0cy9qcy90aGVtZS9jb21tb24vYXJpYS9yYWRpb09wdGlvbnMuanMiLCJ3ZWJwYWNrOi8vRXlldmEvLi9hc3NldHMvanMvdGhlbWUvY29tbW9uL3Byb2R1Y3QtZGV0YWlscy1iYXNlLmpzIiwid2VicGFjazovL0V5ZXZhLy4vYXNzZXRzL2pzL3RoZW1lL2NvbW1vbi9wcm9kdWN0LWRldGFpbHMuanMiLCJ3ZWJwYWNrOi8vRXlldmEvLi9hc3NldHMvanMvdGhlbWUvY29tbW9uL3V0aWxzL2FwaS5qcyIsIndlYnBhY2s6Ly9FeWV2YS8uL2Fzc2V0cy9qcy90aGVtZS9jb21tb24vdXRpbHMvYmFubmVyLXV0aWxzLmpzIiwid2VicGFjazovL0V5ZXZhLy4vYXNzZXRzL2pzL3RoZW1lL2NvbW1vbi91dGlscy9pZS1oZWxwZXJzLmpzIiwid2VicGFjazovL0V5ZXZhLy4vYXNzZXRzL2pzL3RoZW1lL3Byb2R1Y3QvaW1hZ2UtZ2FsbGVyeS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgJ2Vhc3l6b29tJztcbmltcG9ydCBtdXN0YWNoZSBmcm9tICdtdXN0YWNoZSc7XG5pbXBvcnQgeyBjcmVhdGVGb2N1c1RyYXAgfSBmcm9tICdmb2N1cy10cmFwJztcbmltcG9ydCB7IHRvb2xzIH0gZnJvbSAnQGJpZ2NvbW1lcmNlL3N0ZW5jaWwtdXRpbHMnO1xuaW1wb3J0IENvcm5lcnN0b25lSW1hZ2VHYWxsZXJ5IGZyb20gJy4uLy4uL3RoZW1lL3Byb2R1Y3QvaW1hZ2UtZ2FsbGVyeSc7XG5cbmNvbnN0IERFRkFVTFRfU1RFUCA9IDM2MDtcbmNsYXNzIEltYWdlR2FsbGVyeU1vZGFsIHtcbiAgICBtb2RhbFRlbXBsYXRlID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX2ltYWdlR2FsbGVyeU1vZGFsLW92ZXJsYXlcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9faW1hZ2VHYWxsZXJ5TW9kYWxcIj5cbiAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiZXlldmFfX2ltYWdlR2FsbGVyeU1vZGFsLWNsb3NlXCIgdHlwZT1cImJ1dHRvblwiIHRpdGxlPVwiQ2xvc2VcIiBkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtY2xvc2U+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYXJpYS1kZXNjcmlwdGlvbi0taGlkZGVuXCI+Q2xvc2U8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaWNvblwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgPHN2Zz48dXNlIGhyZWY9XCIjaWNvbi14bWFyay1sYXJnZVwiPjwvdXNlPjwvc3ZnPlxuICAgICAgICAgICAgICAgICAgICA8L3NwYW4+XG4gICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19pbWFnZUdhbGxlcnlNb2RhbC1ib2R5XCI+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9faW1hZ2VHYWxsZXJ5TW9kYWwtbWFpblwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19pbWFnZUdhbGxlcnlNb2RhbC1tYWluLWVhc3l6b29tXCIgZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLWVhc3l6b29tPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9faW1hZ2VHYWxsZXJ5TW9kYWwtbWFpbi1pbWctY29udGFpbmVyXCIgZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLW1haW4taW1nLWNvbnRhaW5lcj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge3smbWFpbkltYWdlTGlua0VsZW1lbnR9fVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX2ltYWdlR2FsbGVyeU1vZGFsLW1haW4tMzYwXCIgZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLTM2MCBzdHlsZT1cImRpc3BsYXk6bm9uZVwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9faW1hZ2VHYWxsZXJ5TW9kYWwtMzYwLWltZy1jb250YWluZXJcIiBkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtMzYwLWltZy1jb250YWluZXI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxpbWcgY2xhc3M9XCJsYXp5bG9hZFwiIGRhdGEtc2l6ZXM9XCJhdXRvXCIgLz5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX2ltYWdlR2FsbGVyeU1vZGFsLTM2MC1jb250cm9sc1wiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cIl9idG4gX2J0bi1wcmV2aW91c1wiIGRhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC0zNjAtcHJldmlvdXM+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImljb25cIiBhcmlhLWhpZGRlbj1cInRydWVcIj48c3ZnPjx1c2UgaHJlZj1cIiNpY29uLWFycm93LWxlZnQtbG9uZ1wiPjwvdXNlPjwvc3ZnPjwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaXMtc3JPbmx5XCI+UHJldmlvdXM8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cIl9idG4gX2J0bi1wbGF5XCIgZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLTM2MC1wbGF5PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJpY29uXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHN2Zz48dXNlIGhyZWY9XCIjaWNvbi1wbGF5XCI+PC91c2U+PC9zdmc+PC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJpcy1zck9ubHlcIj5QbGF5PC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJfYnRuIF9idG4tcGF1c2VcIiBkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtMzYwLXBhdXNlPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJpY29uXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHN2Zz48dXNlIGhyZWY9XCIjaWNvbi1wYXVzZVwiPjwvdXNlPjwvc3ZnPjwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaXMtc3JPbmx5XCI+UGF1c2U8L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8YnV0dG9uIHR5cGU9XCJidXR0b25cIiBjbGFzcz1cIl9idG4gX2J0bi1uZXh0XCIgZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLTM2MC1uZXh0PlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJpY29uXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHN2Zz48dXNlIGhyZWY9XCIjaWNvbi1hcnJvdy1yaWdodC1sb25nXCI+PC91c2U+PC9zdmc+PC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJpcy1zck9ubHlcIj5OZXh0PC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19pbWFnZUdhbGxlcnlNb2RhbC1tYWluLXZpZGVvXCIgZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLXZpZGVvLXBsYXllciBzdHlsZT1cImRpc3BsYXk6bm9uZVwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxpZnJhbWVcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJsYXp5bG9hZFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU9XCJ0ZXh0L2h0bWxcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB3aWR0aD1cIjY0MFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGhlaWdodD1cIjM5MFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZyYW1lYm9yZGVyPVwiMFwiXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHdlYmtpdEFsbG93RnVsbFNjcmVlblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtb3phbGxvd2Z1bGxzY3JlZW5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWxsb3dGdWxsU2NyZWVuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFsbG93PVwiYWNjZWxlcm9tZXRlcjsgYXV0b3BsYXk7IGVuY3J5cHRlZC1tZWRpYTsgZ3lyb3Njb3BlOyBwaWN0dXJlLWluLXBpY3R1cmVcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2lmcmFtZT5cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19pbWFnZUdhbGxlcnlNb2RhbC1jb250ZW50XCI+XG4gICAgICAgICAgICAgICAgICAgICAgICA8aDIgY2xhc3M9XCJleWV2YV9faW1hZ2VHYWxsZXJ5TW9kYWwtdGl0bGVcIj57e25hbWV9fTwvaDI+XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIHt7I3ZpZGVvcy5sZW5ndGh9fVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9faW1hZ2VHYWxsZXJ5TW9kYWwtdmlkZW9zXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxwIGNsYXNzPVwiZXlldmFfX2ltYWdlR2FsbGVyeU1vZGFsLWxhYmVsXCI+e3t2aWRlb3NMYWJlbH19PC9wPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8dWwgY2xhc3M9XCJleWV2YV9faW1hZ2VHYWxsZXJ5TW9kYWwtdGh1bWJuYWlsc1wiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge3sjdmlkZW9zfX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8bGkgY2xhc3M9XCJleWV2YV9faW1hZ2VHYWxsZXJ5TW9kYWwtdGh1bWJuYWlsXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHt7JmxpbmtFbGVtZW50fX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHt7L3ZpZGVvc319XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvdWw+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgICAgICB7ey92aWRlb3MubGVuZ3RofX1cblxuICAgICAgICAgICAgICAgICAgICAgICAge3sjaW1hZ2VzMzYwLmxlbmd0aH19XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19pbWFnZUdhbGxlcnlNb2RhbC0zNjBcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPHAgY2xhc3M9XCJleWV2YV9faW1hZ2VHYWxsZXJ5TW9kYWwtbGFiZWxcIj57e2ltYWdlczM2MExhYmVsfX08L3A+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDx1bCBjbGFzcz1cImV5ZXZhX19pbWFnZUdhbGxlcnlNb2RhbC10aHVtYm5haWxzXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7eyNpbWFnZXMzNjB9fVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxsaSBjbGFzcz1cImV5ZXZhX19pbWFnZUdhbGxlcnlNb2RhbC10aHVtYm5haWxcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge3smbGlua0VsZW1lbnR9fVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvbGk+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7ey9pbWFnZXMzNjB9fVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L3VsPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAge3svaW1hZ2VzMzYwLmxlbmd0aH19XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIHt7I2ltYWdlcy5sZW5ndGh9fVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9faW1hZ2VHYWxsZXJ5TW9kYWwtaW1hZ2VzXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxwIGNsYXNzPVwiZXlldmFfX2ltYWdlR2FsbGVyeU1vZGFsLWxhYmVsXCI+e3tpbWFnZXNMYWJlbH19PC9wPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8dWwgY2xhc3M9XCJleWV2YV9faW1hZ2VHYWxsZXJ5TW9kYWwtdGh1bWJuYWlsc1wiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge3sjaW1hZ2VzfX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8bGkgY2xhc3M9XCJleWV2YV9faW1hZ2VHYWxsZXJ5TW9kYWwtdGh1bWJuYWlsXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHt7JmxpbmtFbGVtZW50fX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2xpPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge3svaW1hZ2VzfX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC91bD5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgIHt7L2ltYWdlcy5sZW5ndGh9fVxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgLyoqXG4gICAgICpcbiAgICAgKiBAcGFyYW0ge0ltYWdlR2FsbGVyeT99IGltYWdlR2FsbGVyeVxuICAgICAqIEBwYXJhbSB7alF1ZXJ5P30gJGdhbGxlcnlcbiAgICAgKi9cbiAgICBjb25zdHJ1Y3RvcihpbWFnZUdhbGxlcnkgPSBudWxsLCAkZ2FsbGVyeSA9IG51bGwpIHtcbiAgICAgICAgdGhpcy5pbWFnZUdhbGxlcnkgPSBpbWFnZUdhbGxlcnk7XG4gICAgICAgIHRoaXMuJGdhbGxlcnkgPSAkZ2FsbGVyeTtcbiAgICAgICAgdGhpcy4kYm9keSA9ICQoJ2JvZHknKTtcblxuICAgICAgICBpZiAoaW1hZ2VHYWxsZXJ5ICYmICRnYWxsZXJ5KSB7XG4gICAgICAgICAgICB0aGlzLmNyZWF0ZU1vZGFsKCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBiaW5kRXZlbnRzKCkge1xuICAgICAgICBpZiAodGhpcy4kZ2FsbGVyeSkge1xuICAgICAgICAgICAgLy8gb3BlbiBtb2RhbCB3aGVuIGNsaWNrIG9uIHZpZGVvLCAzNjAgdmlldywgb3IgbW9yZSBpbWFnZSB0aHVtYm5haWxzXG4gICAgICAgICAgICB0aGlzLiRnYWxsZXJ5XG4gICAgICAgICAgICAgICAgLmZpbmQoJ1tkYXRhLWltYWdlLWdhbGxlcnktaXRlbS12aWRlb10sIFtkYXRhLWltYWdlLWdhbGxlcnktaXRlbS0zNjBdLCBbZGF0YS1pbWFnZS1nYWxsZXJ5LWl0ZW0tbW9yZV0nKVxuICAgICAgICAgICAgICAgIC5maW5kKCdbZGF0YS1pbWFnZS1nYWxsZXJ5LWl0ZW0tdmlkZW8taWRdLCBbZGF0YS1pbWFnZS1nYWxsZXJ5LWl0ZW1dJylcbiAgICAgICAgICAgICAgICAub2ZmKCdjbGljaycpXG4gICAgICAgICAgICAgICAgLm9uKCdjbGljaycsIChldmVudCkgPT4ge1xuICAgICAgICAgICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgICAgICAgICBjb25zdCAkYSA9ICQoZXZlbnQuY3VycmVudFRhcmdldCk7XG5cbiAgICAgICAgICAgICAgICAgICAgY29uc3QgaW1hZ2VVcmwgPSAkYS5kYXRhKCdpbWFnZUdhbGxlcnlOZXdJbWFnZVVybCcpO1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBpbWFnZVNyY3NldCA9ICRhLmRhdGEoJ2ltYWdlR2FsbGVyeU5ld0ltYWdlU3Jjc2V0Jyk7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHpvb21JbWFnZVVybCA9ICRhLmRhdGEoJ2ltYWdlR2FsbGVyeVpvb21JbWFnZVVybCcpO1xuICAgICAgICAgICAgICAgICAgICBjb25zdCB2aWRlb0lkID0gJGEuZGF0YSgnaW1hZ2VHYWxsZXJ5SXRlbVZpZGVvSWQnKTtcbiAgICAgICAgICAgICAgICAgICAgY29uc3Qgc3RlcCA9ICRhLmNsb3Nlc3QoJ1tkYXRhLWltYWdlLWdhbGxlcnktaXRlbS0zNjBdJykubGVuZ3RoID4gMFxuICAgICAgICAgICAgICAgICAgICAgICAgPyBOdW1iZXIoaW1hZ2VVcmwuc3BsaXQoJyMnKVsxXSkgfHwgREVGQVVMVF9TVEVQXG4gICAgICAgICAgICAgICAgICAgICAgICA6IG51bGw7XG5cbiAgICAgICAgICAgICAgICAgICAgdGhpcy5vcGVuTW9kYWwoaW1hZ2VVcmwsIGltYWdlU3Jjc2V0LCB6b29tSW1hZ2VVcmwsIHZpZGVvSWQsIHN0ZXApO1xuICAgICAgICAgICAgICAgIH0pO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gY2xvc2UgbW9kYWwgd2hlbiBjbGljayBjbG9zZSBidXR0b25cbiAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsLmZpbmQoJ1tkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtY2xvc2VdJykub24oJ2NsaWNrJywgKGV2ZW50KSA9PiB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgdGhpcy5jbG9zZU1vZGFsKCk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIC8vIGNsb3NlIG1vZGFsIHdoZW4gcHJlc3MgRXNjYXBlIGtleVxuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwub24oJ2tleWRvd24nLCAoZXZlbnQpID0+IHtcbiAgICAgICAgICAgIGlmIChldmVudC5rZXkgPT09ICdFc2NhcGUnKSB7XG4gICAgICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgICAgICB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgLy8gY2xvc2UgbW9kYWwgd2hlbiBjbGljayBvdXRzaWRlIChvdmVybGF5KVxuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwub24oJ2NsaWNrJywgKGV2ZW50KSA9PiB7XG4gICAgICAgICAgICBpZiAodGhpcy4kZ2FsbGVyeU1vZGFsLmlzKGV2ZW50LnRhcmdldCkpIHtcbiAgICAgICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICAvLyBpbWFnZSB0aHVtYm5haWxzXG4gICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLWl0ZW1dJykub24oJ2NsaWNrJywgKGV2ZW50KSA9PiB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgY29uc3QgJGEgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpO1xuICAgICAgICAgICAgdGhpcy5zZXRNYWluSW1hZ2UoXG4gICAgICAgICAgICAgICAgJGEuZGF0YSgnaW1hZ2VHYWxsZXJ5TmV3SW1hZ2VVcmwnKSxcbiAgICAgICAgICAgICAgICAkYS5kYXRhKCdpbWFnZUdhbGxlcnlOZXdJbWFnZVNyY3NldCcpLFxuICAgICAgICAgICAgICAgICRhLmRhdGEoJ2ltYWdlR2FsbGVyeVpvb21JbWFnZVVybCcpLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgLy8gdmlkZW8gdGh1bWJuYWlsc1xuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwuZmluZCgnW2RhdGEtaW1hZ2UtZ2FsbGVyeS1pdGVtLXZpZGVvLWlkXScpLm9uKCdjbGljaycsIChldmVudCkgPT4ge1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgIGNvbnN0ICRhID0gJChldmVudC5jdXJyZW50VGFyZ2V0KTtcbiAgICAgICAgICAgIGNvbnN0IHZpZGVvSWQgPSAkYS5kYXRhKCdpbWFnZUdhbGxlcnlJdGVtVmlkZW9JZCcpO1xuICAgICAgICAgICAgdGhpcy5zZXRNYWluVmlkZW8odmlkZW9JZCk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIC8vIDM2MCBpbWFnZSB0aHVtYm5haWxzXG4gICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLWl0ZW0tcm90YXRvcl0nKS5vbignY2xpY2snLCAoZXZlbnQpID0+IHtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICBjb25zdCAkYSA9ICQoZXZlbnQuY3VycmVudFRhcmdldCk7XG4gICAgICAgICAgICBjb25zdCB0b3RhbFN0ZXAgPSAkYS5kYXRhKCdleWV2YUltYWdlR2FsbGVyeU1vZGFsSXRlbVJvdGF0b3InKTtcbiAgICAgICAgICAgIHRoaXMuc2V0TWFpbjM2MChcbiAgICAgICAgICAgICAgICAkYS5kYXRhKCdpbWFnZUdhbGxlcnlOZXdJbWFnZVVybCcpLFxuICAgICAgICAgICAgICAgICRhLmRhdGEoJ2ltYWdlR2FsbGVyeU5ld0ltYWdlU3Jjc2V0JyksXG4gICAgICAgICAgICAgICAgJGEuZGF0YSgnaW1hZ2VHYWxsZXJ5Wm9vbUltYWdlVXJsJyksXG4gICAgICAgICAgICAgICAgdG90YWxTdGVwLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsLmZpbmQoJ1tkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtMzYwLXByZXZpb3VzXScpLm9uKCdjbGljaycsIChldmVudCkgPT4ge1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgIHRoaXMucHJldmlvdXMzNjBTdGVwKCk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLTM2MC1uZXh0XScpLm9uKCdjbGljaycsIChldmVudCkgPT4ge1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgIHRoaXMubmV4dDM2MFN0ZXAoKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsLmZpbmQoJ1tkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtMzYwLXBsYXldJykub24oJ2NsaWNrJywgKGV2ZW50KSA9PiB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgdGhpcy5wbGF5MzYwKCk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLTM2MC1wYXVzZV0nKS5vbignY2xpY2snLCAoZXZlbnQpID0+IHtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICB0aGlzLnBhdXNlMzYwKCk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGRlc3Ryb3lNb2RhbCgpIHtcbiAgICAgICAgaWYgKHRoaXMuJGdhbGxlcnlNb2RhbCkge1xuICAgICAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsLnJlbW92ZSgpO1xuICAgICAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsID0gJCgpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgY3JlYXRlTW9kYWwoKSB7XG4gICAgICAgIGNvbnN0ICRtYWluSW1hZ2VMaW5rID0gdGhpcy5pbWFnZUdhbGxlcnkuJG1haW5JbWFnZS5maW5kKCdhJykuY2xvbmUoKTtcbiAgICAgICAgJG1haW5JbWFnZUxpbmsuZmluZCgnaW1nJykucmVtb3ZlQXR0cignZGF0YS16b29tLWltYWdlJykuYXR0cignZGF0YS1leWV2YS1nYWxsZXJ5LW1vZGFsLW1haW4taW1hZ2UnLCAnJyk7XG5cbiAgICAgICAgY29uc3QgbWFpbkltYWdlTGlua0VsZW1lbnQgPSAkbWFpbkltYWdlTGluay5nZXQoMCk/Lm91dGVySFRNTDtcbiAgICAgICAgY29uc3QgbmFtZSA9IHRoaXMuJGdhbGxlcnkuY2xvc2VzdCgnLnByb2R1Y3RWaWV3JykuZmluZCgnW2RhdGEtZXlldmEtcHJvZHVjdC10aXRsZV0nKS50ZXh0KCk7XG4gICAgICAgIGNvbnN0IHZpZGVvc0xhYmVsID0gdGhpcy4kZ2FsbGVyeS5kYXRhKCd2aWRlb3NMYWJlbCcpIHx8ICdWaWRlb3MnO1xuICAgICAgICBjb25zdCBpbWFnZXMzNjBMYWJlbCA9IHRoaXMuJGdhbGxlcnkuZGF0YSgnaW1hZ2VzMzYwTGFiZWwnKSB8fCAnMzYwIFZpZXcnO1xuICAgICAgICBjb25zdCBpbWFnZXNMYWJlbCA9IHRoaXMuJGdhbGxlcnkuZGF0YSgnaW1hZ2VzTGFiZWwnKSB8fCAnUHJvZHVjdCBJbWFnZXMnO1xuXG4gICAgICAgIGNvbnN0IHZpZGVvcyA9IHRoaXMuJGdhbGxlcnkuZmluZCgnW2RhdGEtaW1hZ2UtZ2FsbGVyeS1pdGVtLXZpZGVvXScpLmdldCgpLm1hcChsaSA9PiAoe1xuICAgICAgICAgICAgbGlua0VsZW1lbnQ6ICQobGkpLmZpbmQoJ1tkYXRhLWltYWdlLWdhbGxlcnktaXRlbS12aWRlby1pZF0nKS5jbG9uZSgpLmdldCgwKT8ub3V0ZXJIVE1MLFxuICAgICAgICB9KSk7XG5cbiAgICAgICAgY29uc3QgaW1hZ2VzMzYwID0gdGhpcy4kZ2FsbGVyeS5maW5kKCdbZGF0YS1pbWFnZS1nYWxsZXJ5LWl0ZW0tMzYwXScpLmdldCgpLm1hcChsaSA9PiB7XG4gICAgICAgICAgICBjb25zdCAkZWwgPSAkKGxpKS5maW5kKCdbZGF0YS1pbWFnZS1nYWxsZXJ5LWl0ZW1dJykuY2xvbmUoKTtcbiAgICAgICAgICAgIGNvbnN0IGltYWdlVXJsID0gJGVsLmRhdGEoJ2ltYWdlR2FsbGVyeU5ld0ltYWdlVXJsJyk7XG4gICAgICAgICAgICBjb25zdCBzdGVwID0gTnVtYmVyKGltYWdlVXJsLnNwbGl0KCcjJylbMV0pIHx8IERFRkFVTFRfU1RFUDtcbiAgICAgICAgICAgICRlbC5yZW1vdmVBdHRyKCdkYXRhLWltYWdlLWdhbGxlcnktaXRlbScpLmF0dHIoJ2RhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC1pdGVtLXJvdGF0b3InLCBzdGVwKTtcblxuICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICBsaW5rRWxlbWVudDogJGVsLmdldCgwKT8ub3V0ZXJIVE1MLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgY29uc3QgaW1hZ2VzID0gdGhpcy4kZ2FsbGVyeS5maW5kKCdbZGF0YS1pbWFnZS1nYWxsZXJ5LWl0ZW1dJykuZ2V0KClcbiAgICAgICAgICAgIC5maWx0ZXIoYSA9PiAkKGEpLmNsb3Nlc3QoJ1tkYXRhLWltYWdlLWdhbGxlcnktaXRlbS12aWRlb10sIFtkYXRhLWltYWdlLWdhbGxlcnktaXRlbS0zNjBdLCBbZGF0YS1pbWFnZS1nYWxsZXJ5LWl0ZW0tbW9yZV0nKS5sZW5ndGggPT09IDApXG4gICAgICAgICAgICAubWFwKGEgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnN0ICRhID0gJChhKS5jbG9uZSgpXG4gICAgICAgICAgICAgICAgICAgIC5yZW1vdmVBdHRyKCdkYXRhLWltYWdlLWdhbGxlcnktaXRlbScpXG4gICAgICAgICAgICAgICAgICAgIC5hdHRyKCdkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtaXRlbScsICcnKTtcblxuICAgICAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgICAgIGxpbmtFbGVtZW50OiAkYS5nZXQoMCk/Lm91dGVySFRNTCxcbiAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsID0gJChtdXN0YWNoZS5yZW5kZXIodGhpcy5tb2RhbFRlbXBsYXRlLCB7XG4gICAgICAgICAgICBtYWluSW1hZ2VMaW5rRWxlbWVudCxcbiAgICAgICAgICAgIG5hbWUsXG4gICAgICAgICAgICB2aWRlb3NMYWJlbCxcbiAgICAgICAgICAgIGltYWdlczM2MExhYmVsLFxuICAgICAgICAgICAgaW1hZ2VzTGFiZWwsXG4gICAgICAgICAgICB2aWRlb3MsXG4gICAgICAgICAgICBpbWFnZXMzNjAsXG4gICAgICAgICAgICBpbWFnZXMsXG4gICAgICAgIH0pKTtcblxuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwuaGlkZSgpLmFwcGVuZFRvKHRoaXMuJGJvZHkpO1xuXG4gICAgICAgIHRoaXMuaW5pdEltYWdlWm9vbSgpO1xuXG4gICAgICAgIHRoaXMuZm9jdXNUcmFwID0gY3JlYXRlRm9jdXNUcmFwKHRoaXMuJGdhbGxlcnlNb2RhbC5nZXQoMCksIHtcbiAgICAgICAgICAgIGVzY2FwZURlYWN0aXZhdGVzOiBmYWxzZSxcbiAgICAgICAgICAgIHJldHVybkZvY3VzT25EZWFjdGl2YXRlOiBmYWxzZSxcbiAgICAgICAgICAgIGFsbG93T3V0c2lkZUNsaWNrOiB0cnVlLFxuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBvcGVuTW9kYWwoaW1hZ2VVcmwsIGltYWdlU3Jjc2V0LCB6b29tSW1hZ2VVcmwsIHZpZGVvSWQsIHRvdGFsU3RlcCkge1xuICAgICAgICB0aGlzLiRsYXN0QWN0aXZlRWxlbWVudCA9ICQoZG9jdW1lbnQuYWN0aXZlRWxlbWVudCk7XG4gICAgICAgIHRoaXMuJGJvZHkuYWRkQ2xhc3MoJ19nYWxsZXJ5TW9kYWwtb3BlbmVkJyk7XG5cbiAgICAgICAgaWYgKHRoaXMuaW1hZ2VHYWxsZXJ5KSB7XG4gICAgICAgICAgICBjb25zdCAkbWFpbkltZyA9IHRoaXMuaW1hZ2VHYWxsZXJ5LiRtYWluSW1hZ2UuZmluZCgnaW1nJyk7XG4gICAgICAgICAgICB0aGlzLnNldE1haW5JbWFnZShcbiAgICAgICAgICAgICAgICAkbWFpbkltZy5hdHRyKCdzcmMnKSxcbiAgICAgICAgICAgICAgICAkbWFpbkltZy5hdHRyKCdzcmNzZXQnKSxcbiAgICAgICAgICAgICAgICB0aGlzLmltYWdlR2FsbGVyeS4kbWFpbkltYWdlLmF0dHIoJ2RhdGEtem9vbS1pbWFnZScpLFxuICAgICAgICAgICAgKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmICh2aWRlb0lkKSB7XG4gICAgICAgICAgICB0aGlzLnNldE1haW5WaWRlbyh2aWRlb0lkKTtcbiAgICAgICAgfSBlbHNlIGlmICh0b3RhbFN0ZXApIHtcbiAgICAgICAgICAgIHRoaXMuc2V0TWFpbjM2MChpbWFnZVVybCwgaW1hZ2VTcmNzZXQsIHpvb21JbWFnZVVybCwgdG90YWxTdGVwKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5hZGRDbGFzcygnX29wZW5pbmcnKS5zaG93KCkucmVtb3ZlQ2xhc3MoJ19vcGVuaW5nJyk7XG4gICAgICAgIHRoaXMuZm9jdXNUcmFwLmFjdGl2YXRlKCk7XG5cbiAgICAgICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwuZmluZCgnW2RhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC1jbG9zZV0nKS50cmlnZ2VyKCdmb2N1cycpO1xuICAgICAgICB9LCAyMDApO1xuICAgIH1cblxuICAgIGNsb3NlTW9kYWwoKSB7XG4gICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5hZGRDbGFzcygnX2Nsb3NpbmcnKTtcbiAgICAgICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLmhpZGVNYWluVmlkZW8oKTtcbiAgICAgICAgICAgIHRoaXMuaGlkZTM2MFVJKCk7XG4gICAgICAgICAgICB0aGlzLiRib2R5LnJlbW92ZUNsYXNzKCdfZ2FsbGVyeU1vZGFsLW9wZW5lZCcpO1xuICAgICAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsLnJlbW92ZUNsYXNzKCdfY2xvc2luZycpLmhpZGUoKTtcbiAgICAgICAgICAgIHRoaXMuZm9jdXNUcmFwLmRlYWN0aXZhdGUoKTtcbiAgICAgICAgICAgIGlmICh0aGlzLiRsYXN0QWN0aXZlRWxlbWVudCkgdGhpcy4kbGFzdEFjdGl2ZUVsZW1lbnQudHJpZ2dlcignZm9jdXMnKTtcbiAgICAgICAgfSwgMzAwKTtcbiAgICB9XG5cbiAgICBzZXRNYWluSW1hZ2UobWFpbkltYWdlVXJsLCBtYWluSW1hZ2VTcmNzZXQsIHpvb21JbWFnZVVybCkge1xuICAgICAgICB0aGlzLmhpZGVNYWluVmlkZW8oKTtcbiAgICAgICAgdGhpcy5oaWRlMzYwVUkoKTtcbiAgICAgICAgdGhpcy5zaG93TWFpbkltYWdlKCk7XG5cbiAgICAgICAgdGhpcy5zZXRBY3RpdmVUaHVtYihtYWluSW1hZ2VVcmwpO1xuICAgICAgICB0aGlzLnN3YXBNYWluSW1hZ2UobWFpbkltYWdlVXJsLCBtYWluSW1hZ2VTcmNzZXQsIHpvb21JbWFnZVVybCk7XG4gICAgfVxuXG4gICAgc2hvd01haW5JbWFnZSgpIHtcbiAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsLmZpbmQoJ1tkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtZWFzeXpvb21dJykuc2hvdygpO1xuICAgIH1cblxuICAgIGhpZGVNYWluSW1hZ2UoKSB7XG4gICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLWVhc3l6b29tXScpLmhpZGUoKTtcbiAgICB9XG5cbiAgICBzZXRBY3RpdmVUaHVtYihtYWluSW1hZ2VVcmwsIHZpZGVvSWQpIHtcbiAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsLmZpbmQoJ1tkYXRhLWltYWdlLWdhbGxlcnktbmV3LWltYWdlLXVybF0sIFtkYXRhLWltYWdlLWdhbGxlcnktaXRlbS12aWRlby1pZF0nKS5yZW1vdmVDbGFzcygnaXMtYWN0aXZlJylcbiAgICAgICAgICAgIC5maWx0ZXIoKF9pLCBhKSA9PlxuICAgICAgICAgICAgICAgIG1haW5JbWFnZVVybCAmJiAkKGEpLmRhdGEoJ2ltYWdlR2FsbGVyeU5ld0ltYWdlVXJsJykgPT09IG1haW5JbWFnZVVybFxuICAgICAgICAgICAgICAgIHx8IHZpZGVvSWQgJiYgJChhKS5kYXRhKCdpbWFnZUdhbGxlcnlJdGVtVmlkZW9JZCcpID09PSB2aWRlb0lkKVxuICAgICAgICAgICAgLmFkZENsYXNzKCdpcy1hY3RpdmUnKTtcbiAgICB9XG5cbiAgICBzd2FwTWFpbkltYWdlKG1haW5JbWFnZVVybCwgbWFpbkltYWdlU3Jjc2V0LCB6b29tSW1hZ2VVcmwpIHtcbiAgICAgICAgY29uc3QgJGltYWdlQ29udGFpbmVyID0gdGhpcy4kZ2FsbGVyeU1vZGFsLmZpbmQoJ1tkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtZWFzeXpvb21dJyk7XG4gICAgICAgIGNvbnN0ICRhID0gJGltYWdlQ29udGFpbmVyLmZpbmQoJ2EnKTtcbiAgICAgICAgY29uc3QgJG1haW5JbWFnZSA9IHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1leWV2YS1nYWxsZXJ5LW1vZGFsLW1haW4taW1hZ2VdJyk7XG5cbiAgICAgICAgJGltYWdlQ29udGFpbmVyLmF0dHIoJ2RhdGEtem9vbS1pbWFnZScsIHpvb21JbWFnZVVybCk7XG4gICAgICAgICRhLmF0dHIoJ2hyZWYnLCB6b29tSW1hZ2VVcmwpO1xuICAgICAgICAkbWFpbkltYWdlLmF0dHIoJ3NyYycsIG1haW5JbWFnZVVybCkuYXR0cignc3Jjc2V0JywgbWFpbkltYWdlU3Jjc2V0KTtcblxuICAgICAgICB0aGlzLmVhc3l6b29tLmRhdGEoJ2Vhc3lab29tJykuc3dhcChcbiAgICAgICAgICAgIG1haW5JbWFnZVVybCxcbiAgICAgICAgICAgIHpvb21JbWFnZVVybCxcbiAgICAgICAgICAgIG1haW5JbWFnZVNyY3NldCxcbiAgICAgICAgKTtcblxuICAgICAgICBjb25zdCBpc0Jyb3dzZXJJRSA9IG5hdmlnYXRvci51c2VyQWdlbnQuaW5jbHVkZXMoJ1RyaWRlbnQnKTtcbiAgICAgICAgaWYgKGlzQnJvd3NlcklFKSB7XG4gICAgICAgICAgICBjb25zdCBmYWxsYmFja1N0eWxlc0lFID0ge1xuICAgICAgICAgICAgICAgICdiYWNrZ3JvdW5kLWltYWdlJzogYHVybCgke21haW5JbWFnZVVybH0pYCxcbiAgICAgICAgICAgICAgICAnYmFja2dyb3VuZC1wb3NpdGlvbic6ICdjZW50ZXInLFxuICAgICAgICAgICAgICAgICdiYWNrZ3JvdW5kLXJlcGVhdCc6ICduby1yZXBlYXQnLFxuICAgICAgICAgICAgICAgICdiYWNrZ3JvdW5kLW9yaWdpbic6ICdjb250ZW50LWJveCcsXG4gICAgICAgICAgICAgICAgJ2JhY2tncm91bmQtc2l6ZSc6ICdjb250YWluJyxcbiAgICAgICAgICAgIH07XG4gICAgICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwuZmluZCgnW2RhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC1tYWluLWltYWdlXScpLmNzcyhmYWxsYmFja1N0eWxlc0lFKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGNoZWNrSW1hZ2UoKSB7XG4gICAgICAgIGNvbnN0ICRpbWFnZUNvbnRhaW5lciA9IHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLW1haW4taW1nLWNvbnRhaW5lcl0nKTtcbiAgICAgICAgY29uc3QgY29udGFpbmVySGVpZ2h0ID0gJGltYWdlQ29udGFpbmVyLmhlaWdodCgpO1xuICAgICAgICBjb25zdCBjb250YWluZXJXaWR0aCA9ICRpbWFnZUNvbnRhaW5lci53aWR0aCgpO1xuXG4gICAgICAgIGNvbnN0ICRpbWFnZSA9IHRoaXMuZWFzeXpvb20uZGF0YSgnZWFzeVpvb20nKS4kem9vbTtcbiAgICAgICAgY29uc3QgaGVpZ2h0ID0gJGltYWdlLmhlaWdodCgpO1xuICAgICAgICBjb25zdCB3aWR0aCA9ICRpbWFnZS53aWR0aCgpO1xuXG4gICAgICAgIGlmIChoZWlnaHQgPCBjb250YWluZXJIZWlnaHQgfHwgd2lkdGggPCBjb250YWluZXJXaWR0aCkge1xuICAgICAgICAgICAgdGhpcy5lYXN5em9vbS5kYXRhKCdlYXN5Wm9vbScpLmhpZGUoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGluaXRJbWFnZVpvb20oKSB7XG4gICAgICAgIHRoaXMuZWFzeXpvb20gPSB0aGlzLiRnYWxsZXJ5TW9kYWwuZmluZCgnW2RhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC1lYXN5em9vbV0nKS5lYXN5Wm9vbSh7XG4gICAgICAgICAgICBvblNob3c6ICgpID0+IHRoaXMuY2hlY2tJbWFnZSgpLFxuICAgICAgICAgICAgZXJyb3JOb3RpY2U6ICcnLFxuICAgICAgICAgICAgbG9hZGluZ05vdGljZTogJycsXG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIHNob3dNYWluVmlkZW8oKSB7XG4gICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLXZpZGVvLXBsYXllcl0nKS5zaG93KCk7XG4gICAgfVxuXG4gICAgaGlkZU1haW5WaWRlbygpIHtcbiAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsLmZpbmQoJ1tkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtdmlkZW8tcGxheWVyXScpLmhpZGUoKVxuICAgICAgICAgICAgLmZpbmQoJ2lmcmFtZScpLmF0dHIoJ3NyYycsICcnKTtcbiAgICB9XG5cbiAgICBzZXRNYWluVmlkZW8odmlkZW9JZCkge1xuICAgICAgICB0aGlzLmhpZGVNYWluSW1hZ2UoKTtcbiAgICAgICAgdGhpcy5oaWRlMzYwVUkoKTtcbiAgICAgICAgdGhpcy5zaG93TWFpblZpZGVvKCk7XG5cbiAgICAgICAgY29uc3Qgc3JjID0gYGh0dHBzOi8vd3d3LnlvdXR1YmUuY29tL2VtYmVkLyR7dmlkZW9JZH0/cmVmPTAmYXV0b3BsYXk9MWA7XG4gICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLXZpZGVvLXBsYXllcl0nKS5zaG93KCkuZmluZCgnaWZyYW1lJykuYXR0cignc3JjJywgc3JjKTtcbiAgICAgICAgdGhpcy5zZXRBY3RpdmVUaHVtYihudWxsLCB2aWRlb0lkKTtcbiAgICB9XG5cbiAgICBzZXRNYWluMzYwKG1haW5JbWFnZVVybCwgbWFpbkltYWdlU3Jjc2V0LCB6b29tSW1hZ2VVcmwsIHRvdGFsU3RlcCkge1xuICAgICAgICB0aGlzLmhpZGVNYWluSW1hZ2UoKTtcbiAgICAgICAgdGhpcy5oaWRlTWFpblZpZGVvKCk7XG4gICAgICAgIHRoaXMuc2hvdzM2MFVJKCk7XG4gICAgICAgIHRoaXMuc2V0QWN0aXZlVGh1bWIobWFpbkltYWdlVXJsKTtcbiAgICAgICAgdGhpcy5zd2FwTWFpbjM2MChtYWluSW1hZ2VVcmwsIG1haW5JbWFnZVNyY3NldCwgem9vbUltYWdlVXJsLCB0b3RhbFN0ZXApO1xuICAgIH1cblxuICAgIHN3YXBNYWluMzYwKG1haW5JbWFnZVVybCwgbWFpbkltYWdlU3Jjc2V0LCB6b29tSW1hZ2VVcmwsIHRvdGFsU3RlcCkge1xuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwuZmluZCgnW2RhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC0zNjAtaW1nLWNvbnRhaW5lcl0gaW1nJylcbiAgICAgICAgICAgIC5hdHRyKCdzcmMnLCBtYWluSW1hZ2VVcmwpXG4gICAgICAgICAgICAuYXR0cignc3Jjc2V0JywgbWFpbkltYWdlU3Jjc2V0KVxuICAgICAgICAgICAgLmF0dHIoJ2RhdGEtem9vbS1pbWFnZScsIHpvb21JbWFnZVVybCk7XG4gICAgICAgIHRoaXMuc2V0MzYwQ3VycmVudFN0ZXAoMCwgdG90YWxTdGVwKTtcbiAgICB9XG5cbiAgICBzaG93MzYwVUkoKSB7XG4gICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLTM2MF0nKS5zaG93KCk7XG4gICAgfVxuXG4gICAgaGlkZTM2MFVJKCkge1xuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwuZmluZCgnW2RhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC0zNjBdJykuaGlkZSgpO1xuICAgICAgICB0aGlzLnBhdXNlMzYwKCk7XG4gICAgfVxuXG4gICAgc2V0MzYwQ3VycmVudFN0ZXAoY3VycmVudFN0ZXAsIHRvdGFsU3RlcCA9IERFRkFVTFRfU1RFUCkge1xuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwuZmluZCgnW2RhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC0zNjBdJylcbiAgICAgICAgICAgIC5jc3MoJy0taW1hZ2UtMzYwLWN1cnJlbnQnLCBjdXJyZW50U3RlcClcbiAgICAgICAgICAgIC5jc3MoJy0taW1hZ2UtMzYwLXN0ZXBzJywgdG90YWxTdGVwKTtcbiAgICB9XG5cbiAgICBuZXh0MzYwU3RlcCgpIHtcbiAgICAgICAgY29uc3QgJGVsID0gdGhpcy4kZ2FsbGVyeU1vZGFsLmZpbmQoJ1tkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtMzYwXScpO1xuICAgICAgICBjb25zdCBzdGVwID0gTnVtYmVyKCRlbC5jc3MoJy0taW1hZ2UtMzYwLWN1cnJlbnQnKSkgfHwgMDtcbiAgICAgICAgY29uc3QgdG90YWwgPSBOdW1iZXIoJGVsLmNzcygnLS1pbWFnZS0zNjAtc3RlcHMnKSkgfHwgREVGQVVMVF9TVEVQO1xuXG4gICAgICAgIGlmIChzdGVwIDwgdG90YWwgLSAxKSB7XG4gICAgICAgICAgICB0aGlzLnNldDM2MEN1cnJlbnRTdGVwKHN0ZXAgKyAxLCB0b3RhbCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLnNldDM2MEN1cnJlbnRTdGVwKDAsIHRvdGFsKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHByZXZpb3VzMzYwU3RlcCgpIHtcbiAgICAgICAgY29uc3QgJGVsID0gdGhpcy4kZ2FsbGVyeU1vZGFsLmZpbmQoJ1tkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtMzYwXScpO1xuICAgICAgICBjb25zdCBzdGVwID0gTnVtYmVyKCRlbC5jc3MoJy0taW1hZ2UtMzYwLWN1cnJlbnQnKSkgfHwgMDtcbiAgICAgICAgY29uc3QgdG90YWwgPSBOdW1iZXIoJGVsLmNzcygnLS1pbWFnZS0zNjAtc3RlcHMnKSkgfHwgREVGQVVMVF9TVEVQO1xuXG4gICAgICAgIGlmIChzdGVwID4gMCkge1xuICAgICAgICAgICAgdGhpcy5zZXQzNjBDdXJyZW50U3RlcChzdGVwIC0gMSwgdG90YWwpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5zZXQzNjBDdXJyZW50U3RlcCh0b3RhbCAtIDEsIHRvdGFsKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHBsYXkzNjAoKSB7XG4gICAgICAgIGNsZWFySW50ZXJ2YWwodGhpcy5pbnRlcnZhbDM2MCk7XG4gICAgICAgIHRoaXMuaW50ZXJ2YWwzNjAgPSBzZXRJbnRlcnZhbCgoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLm5leHQzNjBTdGVwKCk7XG4gICAgICAgIH0sIDEwMCk7XG4gICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLTM2MF0nKS5hZGRDbGFzcygnX3BsYXlpbmcnKTtcbiAgICB9XG5cbiAgICBwYXVzZTM2MCgpIHtcbiAgICAgICAgY2xlYXJJbnRlcnZhbCh0aGlzLmludGVydmFsMzYwKTtcbiAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsLmZpbmQoJ1tkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtMzYwXScpLnJlbW92ZUNsYXNzKCdfcGxheWluZycpO1xuICAgIH1cbn1cblxuZXhwb3J0IGNsYXNzIENhcmRJbWFnZUdhbGxlcnlNb2RhbCBleHRlbmRzIEltYWdlR2FsbGVyeU1vZGFsIHtcbiAgICBsb2FkaW5nTW9kYWxUZW1wbGF0ZSA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19pbWFnZUdhbGxlcnlNb2RhbC1vdmVybGF5XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX2ltYWdlR2FsbGVyeU1vZGFsXCI+XG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImxvYWRpbmdPdmVybGF5IGV5ZXZhX19pbWFnZUdhbGxlcnlNb2RhbC1sb2FkaW5nXCI+PC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIGNvbnN0cnVjdG9yKFxuICAgICAgICAkc2NvcGUsXG4gICAgICAgIHtcbiAgICAgICAgICAgIHByb2R1Y3RJZCxcbiAgICAgICAgICAgIGdyYXBoUUxUb2tlbixcbiAgICAgICAgICAgIHpvb21TaXplLFxuICAgICAgICAgICAgcHJvZHVjdFNpemUsXG4gICAgICAgICAgICB0aHVtYlNpemUsXG4gICAgICAgICAgICB0eHRWaWRlb3NMYWJlbCxcbiAgICAgICAgICAgIHR4dEltYWdlczM2MExhYmVsLFxuICAgICAgICAgICAgdHh0SW1hZ2VzTGFiZWwsXG4gICAgICAgIH0gPSB7fSxcbiAgICApIHtcbiAgICAgICAgc3VwZXIoKTtcbiAgICAgICAgdGhpcy4kc2NvcGUgPSAkc2NvcGU7XG4gICAgICAgIHRoaXMucHJvZHVjdElkID0gcHJvZHVjdElkO1xuICAgICAgICB0aGlzLmdyYXBoUUxUb2tlbiA9IGdyYXBoUUxUb2tlbjtcbiAgICAgICAgdGhpcy56b29tU2l6ZSA9IHpvb21TaXplO1xuICAgICAgICB0aGlzLnByb2R1Y3RTaXplID0gcHJvZHVjdFNpemU7XG4gICAgICAgIHRoaXMudGh1bWJTaXplID0gdGh1bWJTaXplO1xuICAgICAgICB0aGlzLnR4dFZpZGVvc0xhYmVsID0gdHh0VmlkZW9zTGFiZWw7XG4gICAgICAgIHRoaXMudHh0SW1hZ2VzMzYwTGFiZWwgPSB0eHRJbWFnZXMzNjBMYWJlbDtcbiAgICAgICAgdGhpcy50eHRJbWFnZXNMYWJlbCA9IHR4dEltYWdlc0xhYmVsO1xuICAgIH1cblxuICAgIGFzeW5jIG9wZW5Mb2FkaW5nTW9kYWwoKSB7XG4gICAgICAgIHRoaXMuZGVzdHJveU1vZGFsKCk7XG5cbiAgICAgICAgdGhpcy4kbGFzdEFjdGl2ZUVsZW1lbnQgPSAkKGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQpO1xuICAgICAgICB0aGlzLiRib2R5LmFkZENsYXNzKCdfZ2FsbGVyeU1vZGFsLW9wZW5lZCcpO1xuXG4gICAgICAgIC8vIGRpc3BsYXkgbG9hZGluZyBtb2RhbFxuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwgPSAkKG11c3RhY2hlLnJlbmRlcih0aGlzLmxvYWRpbmdNb2RhbFRlbXBsYXRlKSk7XG4gICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5oaWRlKCkuYXBwZW5kVG8odGhpcy4kYm9keSk7XG4gICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5hZGRDbGFzcygnX29wZW5pbmcnKS5zaG93KCkucmVtb3ZlQ2xhc3MoJ19vcGVuaW5nJyk7XG4gICAgfVxuXG4gICAgYXN5bmMgbG9hZE1vZGFsKCkge1xuICAgICAgICAvLyBmZXRjaCBwcm9kdWN0IGRhdGFcbiAgICAgICAgYXdhaXQgdGhpcy5mZXRjaFByb2R1Y3QoKTtcblxuICAgICAgICBjb25zdCBtYWluSW1hZ2UgPSB0aGlzLmltYWdlcy5maW5kKGltYWdlID0+IGltYWdlLmlzRGVmYXVsdCkgfHwgdGhpcy5pbWFnZXNbMF07XG4gICAgICAgIGNvbnN0IG1haW5JbWFnZVNyY3NldCA9IHRvb2xzLmltYWdlU3Jjc2V0LmdldFNyY3NldChtYWluSW1hZ2UudXJsVGVtcGxhdGUpO1xuXG4gICAgICAgIGNvbnN0IG1haW5JbWFnZUxpbmtFbGVtZW50ID0gYFxuICAgICAgICAgICAgPGFcbiAgICAgICAgICAgICAgICBocmVmPVwiJHttYWluSW1hZ2Uuem9vbVVybH1cIlxuICAgICAgICAgICAgICAgIGRhdGEtaW1hZ2UtZ2FsbGVyeS1uZXctaW1hZ2UtdXJsPVwiJHttYWluSW1hZ2UudXJsfVwiXG4gICAgICAgICAgICAgICAgZGF0YS1pbWFnZS1nYWxsZXJ5LW5ldy1pbWFnZS1zcmNzZXQ9XCIke21haW5JbWFnZVNyY3NldH1cIlxuICAgICAgICAgICAgICAgIGRhdGEtaW1hZ2UtZ2FsbGVyeS16b29tLWltYWdlLXVybD1cIiR7bWFpbkltYWdlLnpvb21Vcmx9XCJcbiAgICAgICAgICAgID48aW1nIGNsYXNzPVwibGF6eWxvYWRcIiBzcmM9XCIke21haW5JbWFnZS50aHVtYm5haWxVcmx9XCIgZGF0YS1zcmNzZXQ9XCIke21haW5JbWFnZVNyY3NldH1cIiBkYXRhLXNpemVzPVwiYXV0b1wiIGFsdD1cIiR7bWFpbkltYWdlLmFsdFRleHR9XCIgLz48L2E+YDtcblxuICAgICAgICBjb25zdCBuYW1lID0gdGhpcy4kc2NvcGUuZmluZCgnLmNhcmQtdGl0bGUnKS50ZXh0KCk7XG4gICAgICAgIGNvbnN0IHZpZGVvc0xhYmVsID0gdGhpcy50eHRWaWRlb3NMYWJlbCB8fCAnVmlkZW9zJztcbiAgICAgICAgY29uc3QgaW1hZ2VzMzYwTGFiZWwgPSB0aGlzLnR4dEltYWdlczM2MExhYmVsIHx8ICczNjAgVmlldyc7XG4gICAgICAgIGNvbnN0IGltYWdlc0xhYmVsID0gdGhpcy50eHRJbWFnZXNMYWJlbCB8fCAnUHJvZHVjdCBJbWFnZXMnO1xuXG4gICAgICAgIGNvbnN0IHZpZGVvcyA9IHRoaXMudmlkZW9zLm1hcCh2aWRlbyA9PiB7XG4gICAgICAgICAgICBjb25zdCB1cmwgPSBuZXcgVVJMKHZpZGVvLnVybCk7XG4gICAgICAgICAgICBjb25zdCB2aWRlb0lkID0gdXJsLnNlYXJjaFBhcmFtcy5nZXQoJ3YnKTtcbiAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgbGlua0VsZW1lbnQ6IGBcbiAgICAgICAgICAgICAgICAgICAgPGFcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzPVwicHJvZHVjdFZpZXctdGh1bWJuYWlsLWxpbmtcIlxuICAgICAgICAgICAgICAgICAgICAgICAgaHJlZj1cIiR7dmlkZW8udXJsfVwiXG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLWltYWdlLWdhbGxlcnktaXRlbS12aWRlby1pZD1cIiR7dmlkZW9JZH1cIlxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICA8aW1nIHNyYz1cImh0dHBzOi8vaS55dGltZy5jb20vdmkvJHt2aWRlb0lkfS9kZWZhdWx0LmpwZ1wiIC8+XG4gICAgICAgICAgICAgICAgICAgICAgICA8c3ZnIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjx1c2UgaHJlZj1cIiNpY29uLXBsYXktc29saWRcIj48L3VzZT48L3N2Zz5cbiAgICAgICAgICAgICAgICAgICAgPC9hPmAsXG4gICAgICAgICAgICB9O1xuICAgICAgICB9KTtcblxuICAgICAgICBjb25zdCBpbWFnZXMzNjAgPSB0aGlzLmltYWdlczM2MC5tYXAoKGltYWdlVXJsKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBzdGVwID0gTnVtYmVyKGltYWdlVXJsLnNwbGl0KCcjJylbMV0pIHx8IERFRkFVTFRfU1RFUDtcbiAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgbGlua0VsZW1lbnQ6IGBcbiAgICAgICAgICAgICAgICAgICAgPGFcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzPVwicHJvZHVjdFZpZXctdGh1bWJuYWlsLWxpbmtcIlxuICAgICAgICAgICAgICAgICAgICAgICAgaHJlZj1cIiR7aW1hZ2VVcmx9XCJcbiAgICAgICAgICAgICAgICAgICAgICAgIGRhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC1pdGVtLXJvdGF0b3I9XCIke3N0ZXB9XCJcbiAgICAgICAgICAgICAgICAgICAgICAgIGRhdGEtaW1hZ2UtZ2FsbGVyeS1uZXctaW1hZ2UtdXJsPVwiJHtpbWFnZVVybH1cIlxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YS1pbWFnZS1nYWxsZXJ5LW5ldy1pbWFnZS1zcmNzZXQ9XCIke2ltYWdlVXJsfVwiXG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLWltYWdlLWdhbGxlcnktem9vbS1pbWFnZS11cmw9XCIke2ltYWdlVXJsfVwiXG4gICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxpbWcgc3JjPVwiJHtpbWFnZVVybH1cIiAvPlxuICAgICAgICAgICAgICAgICAgICAgICAgPHN2ZyBhcmlhLWhpZGRlbj1cInRydWVcIj48dXNlIGhyZWY9XCIjaWNvbi0zNjBcIj48L3VzZT48L3N2Zz5cbiAgICAgICAgICAgICAgICAgICAgPC9hPmAsXG4gICAgICAgICAgICB9O1xuICAgICAgICB9KTtcblxuICAgICAgICBjb25zdCBpbWFnZXMgPSB0aGlzLmltYWdlcy5tYXAoaW1hZ2UgPT4ge1xuICAgICAgICAgICAgY29uc3QgaW1hZ2VTcmNzZXQgPSB0b29scy5pbWFnZVNyY3NldC5nZXRTcmNzZXQoaW1hZ2UudXJsVGVtcGxhdGUpO1xuICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICBsaW5rRWxlbWVudDogYFxuICAgICAgICAgICAgICAgICAgICA8YVxuICAgICAgICAgICAgICAgICAgICAgICAgY2xhc3M9XCJwcm9kdWN0Vmlldy10aHVtYm5haWwtbGlua1wiXG4gICAgICAgICAgICAgICAgICAgICAgICBocmVmPVwiJHtpbWFnZS56b29tVXJsfVwiXG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtaXRlbVxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YS1pbWFnZS1nYWxsZXJ5LW5ldy1pbWFnZS11cmw9XCIke2ltYWdlLnVybH1cIlxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YS1pbWFnZS1nYWxsZXJ5LW5ldy1pbWFnZS1zcmNzZXQ9XCIke2ltYWdlU3Jjc2V0fVwiXG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLWltYWdlLWdhbGxlcnktem9vbS1pbWFnZS11cmw9XCIke2ltYWdlLnpvb21Vcmx9XCJcbiAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgPGltZyBjbGFzcz1cImxhenlsb2FkXCIgc3JjPVwiJHtpbWFnZS50aHVtYm5haWxVcmx9XCIgZGF0YS1zcmNzZXQ9XCIke2ltYWdlU3Jjc2V0fVwiIGRhdGEtc2l6ZXM9XCJhdXRvXCIgYWx0PVwiJHtpbWFnZS5hbHRUZXh0fVwiIC8+XG4gICAgICAgICAgICAgICAgICAgIDwvYT5gLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgY29uc3QgJGdhbGxlcnlNb2RhbCA9ICQobXVzdGFjaGUucmVuZGVyKHRoaXMubW9kYWxUZW1wbGF0ZSwge1xuICAgICAgICAgICAgbWFpbkltYWdlTGlua0VsZW1lbnQsXG4gICAgICAgICAgICBuYW1lLFxuICAgICAgICAgICAgdmlkZW9zTGFiZWwsXG4gICAgICAgICAgICBpbWFnZXMzNjBMYWJlbCxcbiAgICAgICAgICAgIGltYWdlc0xhYmVsLFxuICAgICAgICAgICAgdmlkZW9zLFxuICAgICAgICAgICAgaW1hZ2VzMzYwLFxuICAgICAgICAgICAgaW1hZ2VzLFxuICAgICAgICB9KSk7XG5cbiAgICAgICAgLy8gcmVwbGFjZSBsb2FkaW5nIG1vZGFsIHdpdGggdGhlIGFjdHVhbCBtb2RhbFxuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwuaHRtbCgkZ2FsbGVyeU1vZGFsLmh0bWwoKSk7XG5cbiAgICAgICAgdGhpcy5pbml0SW1hZ2Vab29tKCk7XG5cbiAgICAgICAgdGhpcy5mb2N1c1RyYXAgPSBjcmVhdGVGb2N1c1RyYXAodGhpcy4kZ2FsbGVyeU1vZGFsLmdldCgwKSwge1xuICAgICAgICAgICAgZXNjYXBlRGVhY3RpdmF0ZXM6IGZhbHNlLFxuICAgICAgICAgICAgcmV0dXJuRm9jdXNPbkRlYWN0aXZhdGU6IGZhbHNlLFxuICAgICAgICAgICAgYWxsb3dPdXRzaWRlQ2xpY2s6IHRydWUsXG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICAgIH1cblxuICAgIG9wZW5Nb2RhbCh7XG4gICAgICAgIGZpcnN0VmlkZW8gPSBmYWxzZSxcbiAgICAgICAgZmlyc3QzNjAgPSBmYWxzZSxcbiAgICB9ID0ge30pIHtcbiAgICAgICAgdGhpcy5vcGVuTG9hZGluZ01vZGFsKCk7XG5cbiAgICAgICAgdGhpcy5sb2FkTW9kYWwoKS50aGVuKCgpID0+IHtcbiAgICAgICAgICAgIGlmIChmaXJzdFZpZGVvKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgdmlkZW9JZCA9IHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1pbWFnZS1nYWxsZXJ5LWl0ZW0tdmlkZW8taWRdJykuZmlyc3QoKS5kYXRhKCdpbWFnZUdhbGxlcnlJdGVtVmlkZW9JZCcpO1xuICAgICAgICAgICAgICAgIHRoaXMuc2V0TWFpblZpZGVvKHZpZGVvSWQpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAoZmlyc3QzNjApIHtcbiAgICAgICAgICAgICAgICBjb25zdCAkZWwgPSB0aGlzLiRnYWxsZXJ5TW9kYWwuZmluZCgnW2RhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC1pdGVtLXJvdGF0b3JdJykuZmlyc3QoKTtcbiAgICAgICAgICAgICAgICB0aGlzLnNldE1haW4zNjAoXG4gICAgICAgICAgICAgICAgICAgICRlbC5kYXRhKCdpbWFnZUdhbGxlcnlOZXdJbWFnZVVybCcpLFxuICAgICAgICAgICAgICAgICAgICAkZWwuZGF0YSgnaW1hZ2VHYWxsZXJ5TmV3SW1hZ2VTcmNzZXQnKSxcbiAgICAgICAgICAgICAgICAgICAgJGVsLmRhdGEoJ2ltYWdlR2FsbGVyeVpvb21JbWFnZVVybCcpLFxuICAgICAgICAgICAgICAgICAgICAkZWwuZGF0YSgnZXlldmFJbWFnZUdhbGxlcnlNb2RhbEl0ZW1Sb3RhdG9yJyksXG4gICAgICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgdGhpcy5mb2N1c1RyYXAuYWN0aXZhdGUoKTtcblxuICAgICAgICAgICAgc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsLmZpbmQoJ1tkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtY2xvc2VdJykudHJpZ2dlcignZm9jdXMnKTtcbiAgICAgICAgICAgIH0sIDIwMCk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGFzeW5jIGZldGNoUHJvZHVjdCgpIHtcbiAgICAgICAgaWYgKHRoaXMuaW1hZ2VzIHx8IHRoaXMudmlkZW9zIHx8IHRoaXMuaW1hZ2VzMzYwKSByZXR1cm47XG5cbiAgICAgICAgY29uc3QgW3pvb21XaWR0aCwgem9vbUhlaWdodF0gPSB0aGlzLnpvb21TaXplLnNwbGl0KCd4JykubWFwKE51bWJlcik7XG4gICAgICAgIGNvbnN0IFtpbWFnZVdpZHRoLCBpbWFnZUhlaWdodF0gPSB0aGlzLnByb2R1Y3RTaXplLnNwbGl0KCd4JykubWFwKE51bWJlcik7XG4gICAgICAgIGNvbnN0IFt0aHVtYldpZHRoLCB0aHVtYkhlaWdodF0gPSB0aGlzLnRodW1iU2l6ZS5zcGxpdCgneCcpLm1hcChOdW1iZXIpO1xuXG4gICAgICAgIGNvbnN0IHJlc3AgPSBhd2FpdCAkLmFqYXgoe1xuICAgICAgICAgICAgdXJsOiAnL2dyYXBocWwnLFxuICAgICAgICAgICAgbWV0aG9kOiAnUE9TVCcsXG4gICAgICAgICAgICBkYXRhOiBKU09OLnN0cmluZ2lmeSh7XG4gICAgICAgICAgICAgICAgcXVlcnk6IGBcbiAgICAgICAgICAgICAgICAgICAgcXVlcnkoXG4gICAgICAgICAgICAgICAgICAgICAgICAkcHJvZHVjdElkOiBJbnQhLFxuICAgICAgICAgICAgICAgICAgICAgICAgJHpvb21XaWR0aDogSW50ISxcbiAgICAgICAgICAgICAgICAgICAgICAgICR6b29tSGVpZ2h0OiBJbnQhLFxuICAgICAgICAgICAgICAgICAgICAgICAgJGltYWdlV2lkdGg6IEludCEsXG4gICAgICAgICAgICAgICAgICAgICAgICAkaW1hZ2VIZWlnaHQ6IEludCEsXG4gICAgICAgICAgICAgICAgICAgICAgICAkdGh1bWJXaWR0aDogSW50ISxcbiAgICAgICAgICAgICAgICAgICAgICAgICR0aHVtYkhlaWdodDogSW50IVxuICAgICAgICAgICAgICAgICAgICApIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHNpdGUge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb2R1Y3QoZW50aXR5SWQ6ICRwcm9kdWN0SWQpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaW1hZ2VzIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGVkZ2VzIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBub2RlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYWx0VGV4dFxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBpc0RlZmF1bHRcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdXJsKHdpZHRoOiAkaW1hZ2VXaWR0aCwgaGVpZ2h0OiAkaW1hZ2VIZWlnaHQpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRodW1ibmFpbFVybDogdXJsKHdpZHRoOiAkdGh1bWJXaWR0aCwgaGVpZ2h0OiAkdGh1bWJIZWlnaHQpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHpvb21Vcmw6IHVybCh3aWR0aDogJHpvb21XaWR0aCwgaGVpZ2h0OiAkem9vbUhlaWdodClcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdXJsVGVtcGxhdGVcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY3VzdG9tRmllbGRzKG5hbWVzOiBbXCJfX0AzNjBcIl0pIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGVkZ2VzIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBub2RlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbmFtZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2YWx1ZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB2aWRlb3Mge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgZWRnZXMge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG5vZGUge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aXRsZVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB1cmxcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBgLFxuICAgICAgICAgICAgICAgIHZhcmlhYmxlczoge1xuICAgICAgICAgICAgICAgICAgICBwcm9kdWN0SWQ6IHRoaXMucHJvZHVjdElkLFxuICAgICAgICAgICAgICAgICAgICB6b29tV2lkdGgsXG4gICAgICAgICAgICAgICAgICAgIHpvb21IZWlnaHQsXG4gICAgICAgICAgICAgICAgICAgIGltYWdlV2lkdGgsXG4gICAgICAgICAgICAgICAgICAgIGltYWdlSGVpZ2h0LFxuICAgICAgICAgICAgICAgICAgICB0aHVtYldpZHRoLFxuICAgICAgICAgICAgICAgICAgICB0aHVtYkhlaWdodCxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfSksXG4gICAgICAgICAgICBoZWFkZXJzOiB7XG4gICAgICAgICAgICAgICAgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJyxcbiAgICAgICAgICAgICAgICBBdXRob3JpemF0aW9uOiBgQmVhcmVyICR7dGhpcy5ncmFwaFFMVG9rZW59YCxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB4aHJGaWVsZHM6IHtcbiAgICAgICAgICAgICAgICB3aXRoQ3JlZGVudGlhbHM6IHRydWUsXG4gICAgICAgICAgICB9LFxuICAgICAgICB9KTtcblxuICAgICAgICBjb25zdCBbaW1hZ2VzLCB2aWRlb3MsIGltYWdlczM2MF0gPSBbXG4gICAgICAgICAgICByZXNwLmRhdGEuc2l0ZS5wcm9kdWN0LmltYWdlcy5lZGdlcy5tYXAoKHsgbm9kZSB9KSA9PiBub2RlKSxcbiAgICAgICAgICAgIHJlc3AuZGF0YS5zaXRlLnByb2R1Y3QudmlkZW9zLmVkZ2VzLm1hcCgoeyBub2RlIH0pID0+IG5vZGUpLFxuICAgICAgICAgICAgcmVzcC5kYXRhLnNpdGUucHJvZHVjdC5jdXN0b21GaWVsZHMuZWRnZXNcbiAgICAgICAgICAgICAgICAuZmlsdGVyKCh7IG5vZGUgfSkgPT4gbm9kZS5uYW1lID09PSAnX19AMzYwJylcbiAgICAgICAgICAgICAgICAubWFwKCh7IG5vZGUgfSkgPT4gbm9kZS52YWx1ZSksXG4gICAgICAgIF07XG5cbiAgICAgICAgLyoqXG4gICAgICAgICAqIEB0eXBlIHtBcnJheTx7YWx0VGV4dDogc3RyaW5nLCBpc0RlZmF1bHQ6IGJvb2xlYW4sIHVybD86IHN0cmluZywgdGh1bWJuYWlsVXJsPzogc3RyaW5nLCB6b29tVXJsPzogc3RyaW5nLCB1cmxUZW1wbGF0ZT86IHN0cmluZ30+fVxuICAgICAgICAgKi9cbiAgICAgICAgdGhpcy5pbWFnZXMgPSBpbWFnZXM7XG5cbiAgICAgICAgLyoqXG4gICAgICAgICAqIEB0eXBlIHtBcnJheTx7dGl0bGU6IHN0cmluZywgdXJsOiBzdHJpbmd9Pn1cbiAgICAgICAgICovXG4gICAgICAgIHRoaXMudmlkZW9zID0gdmlkZW9zO1xuXG4gICAgICAgIC8qKlxuICAgICAgICAgKiBAdHlwZSB7c3RyaW5nW119XG4gICAgICAgICAqL1xuICAgICAgICB0aGlzLmltYWdlczM2MCA9IGltYWdlczM2MDtcbiAgICB9XG59XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEltYWdlR2FsbGVyeSBleHRlbmRzIENvcm5lcnN0b25lSW1hZ2VHYWxsZXJ5IHtcbiAgICBjb25zdHJ1Y3RvcigkZ2FsbGVyeSkge1xuICAgICAgICBzdXBlcigkZ2FsbGVyeSk7XG4gICAgICAgIHRoaXMuaW1hZ2VHYWxsZXJ5TW9kYWwgPSBuZXcgSW1hZ2VHYWxsZXJ5TW9kYWwodGhpcywgJGdhbGxlcnkpO1xuICAgIH1cblxuICAgIGJpbmRFdmVudHMoKSB7XG4gICAgICAgIHN1cGVyLmJpbmRFdmVudHMoKTtcbiAgICAgICAgdGhpcy5pbWFnZUdhbGxlcnlNb2RhbC5iaW5kRXZlbnRzKCk7XG4gICAgfVxufVxuIiwiLyogZXNsaW50LWRpc2FibGUgbm8tY29uc29sZSAqL1xyXG4vKiBlc2xpbnQtZGlzYWJsZSBjYW1lbGNhc2UgKi9cclxuLy8gaW1wb3J0IHV0aWxzIGZyb20gJ0BiaWdjb21tZXJjZS9zdGVuY2lsLXV0aWxzJztcclxuaW1wb3J0IHV0aWxzIGZyb20gXCJAYmlnY29tbWVyY2Uvc3RlbmNpbC11dGlsc1wiO1xyXG5pbXBvcnQgbXVzdGFjaGUgZnJvbSBcIm11c3RhY2hlXCI7XHJcbmltcG9ydCBDb3JuZXJzdG9uZVByb2R1Y3REZXRhaWxzIGZyb20gXCIuLi8uLi90aGVtZS9jb21tb24vcHJvZHVjdC1kZXRhaWxzXCI7XHJcbmltcG9ydCB7IGFsZXJ0TW9kYWwsIHNob3dBbGVydE1vZGFsLCBNb2RhbEV2ZW50cyB9IGZyb20gXCIuLi8uLi90aGVtZS9nbG9iYWwvbW9kYWxcIjtcclxuaW1wb3J0IHsgZml4Rm9ybUVsZW1lbnRVbmlxdWVJZHMsIGN1cnJlbmN5Rm9ybWF0IH0gZnJvbSBcIi4uL3V0aWxzXCI7XHJcbmltcG9ydCBTYWxlQ291bnRkb3duIGZyb20gXCIuLi9zYWxlLWNvdW50ZG93blwiO1xyXG5cclxuY29uc3QgREVCVUdfTE9HID0gZmFsc2U7XHJcblxyXG5jb25zdCBub3JtYWxpemVPcHRpb25TdHJpbmcgPSAocykgPT5cclxuICBzXHJcbiAgICAucmVwbGFjZSgvOi9nLCBcIlwiKVxyXG4gICAgLnJlcGxhY2UoL1xcc3syLH0vZywgXCIgXCIpXHJcbiAgICAudG9Mb3dlckNhc2UoKTtcclxuXHJcbmZ1bmN0aW9uIGVxdWFsT3B0aW9uU3RyaW5nKGEsIGIpIHtcclxuICByZXR1cm4gbm9ybWFsaXplT3B0aW9uU3RyaW5nKGEpID09PSBub3JtYWxpemVPcHRpb25TdHJpbmcoYik7XHJcbn1cclxuXHJcbi8qKlxyXG4gKiBDaGVjayBpZiB0d28gYXJyYXlzIGFyZSBlcXVhbCByZWdhcmRsZXNzIG9mIG9yZGVyXHJcbiAqXHJcbiAqIEBwYXJhbSB7QXJyYXl9IGFycjFcclxuICogQHBhcmFtIHtBcnJheX0gYXJyMlxyXG4gKiBAcmV0dXJucyB7Ym9vbGVhbn1cclxuICovXHJcbmZ1bmN0aW9uIGFyZUFycmF5c0VxdWFsVW5vcmRlcmVkKGFycjEsIGFycjIpIHtcclxuICBjb25zdCBfYXJyMSA9IGFycjEuc2xpY2UoKS5zb3J0KChhLCBiKSA9PiBhIC0gYik7XHJcbiAgY29uc3QgX2FycjIgPSBhcnIyLnNsaWNlKCkuc29ydCgoYSwgYikgPT4gYSAtIGIpO1xyXG4gIHJldHVybiBfYXJyMS5sZW5ndGggPT09IF9hcnIyLmxlbmd0aCAmJiBfYXJyMS5ldmVyeSgodmFsdWUsIGluZGV4KSA9PiB2YWx1ZSA9PT0gX2FycjJbaW5kZXhdKTtcclxufVxyXG5cclxubGV0IGNhY2hlZFNldHRpbmdzO1xyXG5cclxuLyoqXHJcbiAqIEhhbmRsZSBtdWx0aXBsZSBwcm9taXNlcyB3aXRoIGEgY29uY3VycmVuY3kgbGltaXQgKGUuZy4sIHByb2Nlc3Npbmcgb25seSAxMCBwcm9taXNlcyBhdCBhIHRpbWUgb3V0IG9mIDEwKVxyXG4gKlxyXG4gKiBAcGFyYW0ge0FycmF5PEZ1bmN0aW9uPFQ+fSBwcm9taXNlcyBmdW5jdGlvbnMgdGhhdCByZXR1cm4gYSBwcm9taXNlXHJcbiAqIEBwYXJhbSB7Kn0gbGltaXQgbnVtYmVyIG9mIHByb21pc2VzIHRvIHByb2Nlc3MgYXQgYSB0aW1lXHJcbiAqIEByZXR1cm5zIHtQcm9taXNlPEFycmF5PFQ+Pn0gcmVzdWx0cyBvZiBhbGwgcHJvbWlzZXNcclxuICovXHJcbmFzeW5jIGZ1bmN0aW9uIGhhbmRsZVByb21pc2VzV2l0aExpbWl0KHByb21pc2VzLCBsaW1pdCA9IDEwKSB7XHJcbiAgY29uc3QgcmVzdWx0cyA9IFtdO1xyXG4gIGNvbnN0IGV4ZWN1dGluZyA9IFtdOyAvLyBUcmFjayB0aGUgcHJvbWlzZXMgY3VycmVudGx5IGV4ZWN1dGluZ1xyXG5cclxuICBmb3IgKGNvbnN0IHByb21pc2Ugb2YgcHJvbWlzZXMpIHtcclxuICAgIC8vIFN0YXJ0IHRoZSBwcm9taXNlIGFuZCBhZGQgaXQgdG8gdGhlIGV4ZWN1dGluZyBsaXN0XHJcbiAgICBjb25zdCBwID0gcHJvbWlzZSgpLnRoZW4oKHJlc3VsdCkgPT4ge1xyXG4gICAgICAvLyBSZW1vdmUgdGhlIGZpbmlzaGVkIHByb21pc2UgZnJvbSBleGVjdXRpbmcgbGlzdFxyXG4gICAgICBleGVjdXRpbmcuc3BsaWNlKGV4ZWN1dGluZy5pbmRleE9mKHApLCAxKTtcclxuICAgICAgcmV0dXJuIHJlc3VsdDtcclxuICAgIH0pO1xyXG4gICAgcmVzdWx0cy5wdXNoKHApO1xyXG4gICAgZXhlY3V0aW5nLnB1c2gocCk7XHJcblxyXG4gICAgLy8gSWYgd2UncmUgYXQgdGhlIGxpbWl0LCB3YWl0IGZvciB0aGUgZmlyc3QgdG8gZmluaXNoXHJcbiAgICBpZiAoZXhlY3V0aW5nLmxlbmd0aCA+PSBsaW1pdCkge1xyXG4gICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tYXdhaXQtaW4tbG9vcFxyXG4gICAgICBhd2FpdCBQcm9taXNlLnJhY2UoZXhlY3V0aW5nKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC8vIFdhaXQgZm9yIGFsbCByZW1haW5pbmcgcHJvbWlzZXMgdG8gY29tcGxldGVcclxuICByZXR1cm4gUHJvbWlzZS5hbGwocmVzdWx0cyk7XHJcbn1cclxuXHJcbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFByb2R1Y3REZXRhaWxzIGV4dGVuZHMgQ29ybmVyc3RvbmVQcm9kdWN0RGV0YWlscyB7XHJcbiAgbW9kaWZpZXJzTW9kYWxPdmVybGF5VGVtcGxhdGUgPSBgXHJcbiAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1tb2RpZmllcnNNb2RhbC1vdmVybGF5XCIgZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtb3ZlcmxheT48L2Rpdj5cclxuICAgIGA7XHJcblxyXG4gIG1vZGlmaWVyc01vZGFsVGVtcGxhdGUgPSBgXHJcbiAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1tb2RpZmllcnNNb2RhbFwiIGRhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsPlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LW1vZGlmaWVyc01vZGFsLXBhbmVsXCI+XHJcbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LW1vZGlmaWVyc01vZGFsLWhlYWRlclwiPlxyXG4gICAgICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctbW9kaWZpZXJzTW9kYWwtY2xvc2UtYnV0dG9uXCIgdHlwZT1cImJ1dHRvblwiIHRpdGxlPVwiQ2xvc2VcIiBkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC1jbG9zZT5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJhcmlhLWRlc2NyaXB0aW9uLS1oaWRkZW5cIj5DbG9zZTwvc3Bhbj5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJpY29uXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8c3ZnPjx1c2UgaHJlZj1cIiNpY29uLXhtYXJrLWxhcmdlXCI+PC91c2U+PC9zdmc+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDwvc3Bhbj5cclxuICAgICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cclxuICAgICAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LW1vZGlmaWVyc01vZGFsLWJhY2stYnV0dG9uXCIgdHlwZT1cImJ1dHRvblwiIHRpdGxlPVwiQmFja1wiIGRhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLWJhY2s+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYXJpYS1kZXNjcmlwdGlvbi0taGlkZGVuXCI+QmFjazwvc3Bhbj5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJpY29uXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8c3ZnPjx1c2UgaHJlZj1cIiNpY29uLWFycm93LWxlZnQtbG9uZ1wiPjwvdXNlPjwvc3ZnPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICA8L3NwYW4+XHJcbiAgICAgICAgICAgICAgICAgICAgPC9idXR0b24+XHJcbiAgICAgICAgICAgICAgICAgICAgPGgyIGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LW1vZGlmaWVyc01vZGFsLWhlYWRlci10aXRsZVwiPjwlJnByb2R1Y3RUaXRsZSU+PC9oMj5cclxuICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1tb2RpZmllcnNNb2RhbC1jb250ZW50XCIgZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtY29udGVudD5cclxuICAgICAgICAgICAgICAgICAgICA8aDMgY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctbW9kaWZpZXJzTW9kYWwtdGl0bGVcIiBkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC10aXRsZT5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPCEtLSBjb250YWluIGN1cnJlbnQgc3RlcCdzIHRpdGxlIC0tPlxyXG4gICAgICAgICAgICAgICAgICAgIDwvaDM+XHJcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1tb2RpZmllcnNNb2RhbC1vcHRpb25zXCIgZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtb3B0aW9ucz5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPCEtLSBjb250YWlucyBtb2RpZmllcnMgLS0+XHJcbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1tb2RpZmllcnNNb2RhbC1zdW1tYXJ5XCIgZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtc3VtbWFyeT5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPCEtLSBjb250YWlucyBzdW1tYXJ5IC0tPlxyXG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctbW9kaWZpZXJzTW9kYWwtY29tcGxldGVcIiBkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC1jb21wbGV0ZT5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPCEtLSBjb250YWlucyBhZGQgdG8gY2FydCBidXR0b24gJiBxdHkgYm94IC0tPlxyXG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LW1vZGlmaWVyc01vZGFsLWZvb3RlclwiIGRhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLWZvb3Rlcj5cclxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LW1vZGlmaWVyc01vZGFsLWNvbnRpbnVlXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidXR0b24gYnV0dG9uLS1wcmltYXJ5XCIgdHlwZT1cImJ1dHRvblwiIGRhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLWNvbnRpbnVlPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPCV0eHRDb250aW51ZSU+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxyXG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctbW9kaWZpZXJzTW9kYWwtZm9vdGVyLXN1YnRvdGFsXCIgZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtZm9vdGVyLXN1YnRvdGFsPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICA8IS0tIGNvbnRhaW5zIHN1YnRvdGFsIC0tPlxyXG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LW1vZGlmaWVyc01vZGFsLWltYWdlXCI+XHJcbiAgICAgICAgICAgICAgICA8JSNtYWluSW1hZ2VVcmwlPlxyXG4gICAgICAgICAgICAgICAgICAgIDxpbWdcclxuICAgICAgICAgICAgICAgICAgICAgICAgc3JjPVwiPCVtYWluSW1hZ2VVcmwlPlwiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGRhdGEtc3Jjc2V0PVwiPCVtYWluSW1hZ2VTcmNzZXQlPlwiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGRhdGEtem9vbS1pbWFnZT1cIjwlem9vbUltYWdlVXJsJT5cIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLXNpemVzPVwiYXV0b1wiXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzPVwibGF6eWxvYWRcIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC1pbWcgLz5cclxuICAgICAgICAgICAgICAgIDwlL21haW5JbWFnZVVybCU+XHJcbiAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgIDwvZGl2PlxyXG4gICAgYDtcclxuXHJcbiAgb3B0aW9uVG9vbHRpcFRlbXBsYXRlID0gYFxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctb3B0aW9uLXRvb2x0aXBcIj5cclxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctdG9vbHRpcC10cmlnZ2VyXCIgcm9sZT1cImJ1dHRvblwiIHRhYmluZGV4PVwiMFwiIGFyaWEtbGFiZWw9XCJNb3JlIGluZm9ybWF0aW9uXCIgdGl0bGU9XCJNb3JlIGluZm9ybWF0aW9uXCI+aTwvc3Bhbj5cclxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctdG9vbHRpcC1idWJibGVcIj48JXRvb2x0aXAlPjwvc3Bhbj5cclxuICAgICAgICA8L2Rpdj5cclxuICAgIGA7XHJcblxyXG4gIG9wdGlvblZhbHVlVG9vbHRpcFRlbXBsYXRlID0gYFxyXG4gICAgICAgIDxzcGFuIGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LXZhbHVlLXRvb2x0aXBcIj5cclxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctdG9vbHRpcC10cmlnZ2VyXCIgcm9sZT1cImJ1dHRvblwiIHRhYmluZGV4PVwiMFwiIGFyaWEtbGFiZWw9XCJNb3JlIGluZm9ybWF0aW9uXCIgdGl0bGU9XCJNb3JlIGluZm9ybWF0aW9uXCI+aTwvc3Bhbj5cclxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctdG9vbHRpcC1idWJibGVcIj48JXRvb2x0aXAlPjwvc3Bhbj5cclxuICAgICAgICA8L3NwYW4+XHJcbiAgICBgO1xyXG5cclxuICBvcHRpb25WYWx1ZVRvb2x0aXBIZWFkaW5nVGVtcGxhdGUgPSBgXHJcbiAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy12YWx1ZS10b29sdGlwLWhlYWRpbmdcIj48JWhlYWRpbmclPjwvZGl2PlxyXG4gICAgYDtcclxuXHJcbiAgb3B0aW9uUHJpY2VUZW1wbGF0ZSA9IGBcclxuICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LW9wdGlvbi1wcmljZS1ncm91cFwiPlxyXG4gICAgICAgICAgICA8JSNwcmVsb2FkZXIlPlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1vcHRpb24tcHJpY2UgX3ByZWxvYWRlclwiPi4uLjwvZGl2PlxyXG4gICAgICAgICAgICA8JS9wcmVsb2FkZXIlPlxyXG4gICAgICAgICAgICA8JSNwcmljZVdpdGhUYXglPlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1vcHRpb24tcHJpY2UgX3dpdGhUYXhcIj5cclxuICAgICAgICAgICAgICAgICAgICA8JSNub25TYWxlUHJpY2VXaXRoVGF4JT5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctb3B0aW9uLXByaWNlLW9sZCBfd2l0aFRheCBwcmljZVwiIGRhdGEtdmFsdWU9XCI8JW5vblNhbGVQcmljZVdpdGhUYXhWYWx1ZSU+XCI+PCVub25TYWxlUHJpY2VXaXRoVGF4JT48L3NwYW4+XHJcbiAgICAgICAgICAgICAgICAgICAgPCUvbm9uU2FsZVByaWNlV2l0aFRheCU+XHJcbiAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctb3B0aW9uLXByaWNlLW5vdyBfd2l0aFRheCBwcmljZVwiIGRhdGEtdmFsdWU9XCI8JXByaWNlV2l0aFRheFZhbHVlJT5cIj48JXByaWNlV2l0aFRheCU+PC9zcGFuPlxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgIDwlL3ByaWNlV2l0aFRheCU+XHJcbiAgICAgICAgICAgIDwlI3ByaWNlV2l0aG91dFRheCU+XHJcbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LW9wdGlvbi1wcmljZSBfd2l0aG91dFRheFwiPlxyXG4gICAgICAgICAgICAgICAgICAgIDwlI25vblNhbGVQcmljZVdpdGhvdXRUYXglPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1vcHRpb24tcHJpY2Utb2xkIF93aXRob3V0VGF4IHByaWNlXCIgZGF0YS12YWx1ZT1cIjwlbm9uU2FsZVByaWNlV2l0aG91dFRheFZhbHVlJT5cIj48JW5vblNhbGVQcmljZVdpdGhvdXRUYXglPjwvc3Bhbj5cclxuICAgICAgICAgICAgICAgICAgICA8JS9ub25TYWxlUHJpY2VXaXRob3V0VGF4JT5cclxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1vcHRpb24tcHJpY2Utbm93IF93aXRob3V0VGF4IHByaWNlXCIgZGF0YS12YWx1ZT1cIjwlcHJpY2VXaXRob3V0VGF4VmFsdWUlPlwiPjwlcHJpY2VXaXRob3V0VGF4JT48L3NwYW4+XHJcbiAgICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgPCUvcHJpY2VXaXRob3V0VGF4JT5cclxuICAgICAgICA8L2Rpdj5cclxuICAgIGA7XHJcblxyXG4gIG9wdGlvblByaWNlUGxhaW5UZW1wbGF0ZSA9IGBcclxuICAgICAgICA8JSNwcmljZVdpdGhUYXglPlxyXG4gICAgICAgICAgICAoPCVwcmljZVdpdGhUYXglPilcclxuICAgICAgICA8JS9wcmljZVdpdGhUYXglPlxyXG4gICAgICAgIDwlXnByaWNlV2l0aFRheCU+XHJcbiAgICAgICAgICAgIDwlI3ByaWNlV2l0aG91dFRheCU+XHJcbiAgICAgICAgICAgICAgICAoPCVwcmljZVdpdGhvdXRUYXglPilcclxuICAgICAgICAgICAgPCUvcHJpY2VXaXRob3V0VGF4JT5cclxuICAgICAgICA8JS9wcmljZVdpdGhUYXglPlxyXG4gICAgYDtcclxuXHJcbiAgc3VidG90YWxUZW1wbGF0ZSA9IGBcclxuICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LW9wdGlvbi1zdWJ0b3RhbC1ncm91cFwiPlxyXG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LW9wdGlvbi1zdWJ0b3RhbC1ncm91cC1sYWJlbFwiPjwldHh0U3VidG90YWwlPjwvZGl2PlxyXG4gICAgICAgICAgICA8JSNwcmVsb2FkZXIlPlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1vcHRpb24tc3VidG90YWwgX3ByZWxvYWRlclwiPi4uLjwvZGl2PlxyXG4gICAgICAgICAgICA8JS9wcmVsb2FkZXIlPlxyXG4gICAgICAgICAgICA8JSNwcmljZVdpdGhUYXglPlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1vcHRpb24tc3VidG90YWwgX3dpdGhUYXhcIj5cclxuICAgICAgICAgICAgICAgICAgICA8JSNub25TYWxlUHJpY2VXaXRoVGF4JT5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctb3B0aW9uLXN1YnRvdGFsLW9sZCBfd2l0aFRheCBwcmljZVwiIGRhdGEtdmFsdWU9XCI8JW5vblNhbGVQcmljZVdpdGhUYXhWYWx1ZSU+XCI+PCVub25TYWxlUHJpY2VXaXRoVGF4JT48L3NwYW4+XHJcbiAgICAgICAgICAgICAgICAgICAgPCUvbm9uU2FsZVByaWNlV2l0aFRheCU+XHJcbiAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctb3B0aW9uLXN1YnRvdGFsLW5vdyBfd2l0aFRheCBwcmljZVwiIGRhdGEtdmFsdWU9XCI8JXByaWNlV2l0aFRheFZhbHVlJT5cIj48JXByaWNlV2l0aFRheCU+PC9zcGFuPlxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgIDwlL3ByaWNlV2l0aFRheCU+XHJcbiAgICAgICAgICAgIDwlI3ByaWNlV2l0aG91dFRheCU+XHJcbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LW9wdGlvbi1zdWJ0b3RhbCBfd2l0aG91dFRheFwiPlxyXG4gICAgICAgICAgICAgICAgICAgIDwlI25vblNhbGVQcmljZVdpdGhvdXRUYXglPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1vcHRpb24tc3VidG90YWwtb2xkIF93aXRob3V0VGF4IHByaWNlXCIgZGF0YS12YWx1ZT1cIjwlbm9uU2FsZVByaWNlV2l0aG91dFRheFZhbHVlJT5cIj48JW5vblNhbGVQcmljZVdpdGhvdXRUYXglPjwvc3Bhbj5cclxuICAgICAgICAgICAgICAgICAgICA8JS9ub25TYWxlUHJpY2VXaXRob3V0VGF4JT5cclxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1vcHRpb24tc3VidG90YWwtbm93IF93aXRob3V0VGF4IHByaWNlXCIgZGF0YS12YWx1ZT1cIjwlcHJpY2VXaXRob3V0VGF4VmFsdWUlPlwiPjwlcHJpY2VXaXRob3V0VGF4JT48L3NwYW4+XHJcbiAgICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgPCUvcHJpY2VXaXRob3V0VGF4JT5cclxuICAgICAgICA8L2Rpdj5cclxuICAgIGA7XHJcblxyXG4gIHN1bW1hcnlUZW1wbGF0ZSA9IGBcclxuICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LXN1bW1hcnlPcHRpb25zXCI+XHJcbiAgICAgICAgICAgIDwlI29wdGlvbnMlPlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1zdW1tYXJ5T3B0aW9ucy1vcHRpb25cIj5cclxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1zdW1tYXJ5T3B0aW9ucy1vcHRpb24tbmFtZVwiPjwlbmFtZSU+PC9zcGFuPlxyXG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LXN1bW1hcnlPcHRpb25zLW9wdGlvbi12YWx1ZVwiPjwldmFsdWUlPjwvc3Bhbj5cclxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1zdW1tYXJ5T3B0aW9ucy1vcHRpb24tcHJpY2VzXCI+PCUmcHJpY2VIdG1sJT48L3NwYW4+XHJcbiAgICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgPCUvb3B0aW9ucyU+XHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICBgO1xyXG5cclxuICBzaG93UHJpY2VGcmVlID0gZmFsc2U7XHJcbiAgc2hvd1ByaWNlWmVybyA9IGZhbHNlO1xyXG5cclxuICBhZGRUb0NhcnRXcmFwcGVyU2VsZWN0b3IgPSBcIi5hZGQtdG8tY2FydC13cmFwcGVyXCI7XHJcblxyXG4gIC8qKlxyXG4gICAqIENhY2hlIGZvciBmdW5jdGlvbiBgZmV0Y2hPcHRpb25QcmljZWBcclxuICAgKiBAdHlwZSB7T2JqZWN0PHN0cmluZywgeyBwcmljZXNXaXRoVGF4OiB7IGJhc2VQcmljZTogeyB2YWx1ZTogbnVtYmVyLCBjdXJyZW5jeUNvZGU6IHN0cmluZyB9LCBwcmljZTogeyB2YWx1ZTogbnVtYmVyLCBjdXJyZW5jeUNvZGU6IHN0cmluZyB9LCBzYWxlUHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSB9LCBwcmljZXNXaXRob3V0VGF4OiB7IGJhc2VQcmljZTogeyB2YWx1ZTogbnVtYmVyLCBjdXJyZW5jeUNvZGU6IHN0cmluZyB9LCBwcmljZTogeyB2YWx1ZTogbnVtYmVyLCBjdXJyZW5jeUNvZGU6IHN0cmluZyB9LCBzYWxlUHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSB9IH0+fVxyXG4gICAqL1xyXG4gIGZldGNoT3B0aW9uUHJpY2VDYWNoZSA9IHt9O1xyXG5cclxuICBjb25zb2xlID0ge1xyXG4gICAgbG9nOiAoLi4uYXJncykgPT4ge1xyXG4gICAgICBpZiAoREVCVUdfTE9HKSB7XHJcbiAgICAgICAgY29uc29sZS5sb2coLi4uYXJncyk7XHJcbiAgICAgIH1cclxuICAgIH0sXHJcbiAgfTtcclxuXHJcbiAgY29uc3RydWN0b3IoJHNjb3BlLCAuLi5hcmdzKSB7XHJcbiAgICBmaXhGb3JtRWxlbWVudFVuaXF1ZUlkcygkc2NvcGUpO1xyXG5cclxuICAgIHN1cGVyKCRzY29wZSwgLi4uYXJncyk7XHJcblxyXG4gICAgY29uc3QgJGZvcm0gPSB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtY2FydC1pdGVtLWFkZF1cIik7XHJcbiAgICBjb25zdCAkY2hvb3NlT3B0aW9uc0J0biA9ICRmb3JtLmZpbmQoXCJbZGF0YS1leWV2YS1wcm9kdWN0LW9wdGlvbi1vcGVuXVwiKTtcclxuXHJcbiAgICAvKipcclxuICAgICAqIEB0eXBlIHtudW1iZXJ9XHJcbiAgICAgKi9cclxuICAgIHRoaXMucHJvZHVjdElkID0gTnVtYmVyKCRmb3JtLmZpbmQoJ1tuYW1lPVwicHJvZHVjdF9pZFwiXScpLnZhbCgpKTtcclxuICAgIHRoaXMucmVmcmVzaFByb2R1Y3RNZXRhZGF0YSgkZm9ybSk7XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBFbmFibGUgb3IgZGlzYWJsZSBtb2RpZmllcnMgbW9kYWwgZmVhdHVyZVxyXG4gICAgICogQHR5cGUge2Jvb2xlYW59XHJcbiAgICAgKi9cclxuICAgIC8vIGVuYWJsZSBtb2RpZmllcnMgbW9kYWwgaWYgb3VyIGNob29zZSBvcHRpb25zIGJ1dHRvbiBhcHBlYXJzIGluIHRoZSBwcm9kdWN0IGRldGFpbHNcclxuICAgIHRoaXMuZW5hYmxlTW9kaWZpZXJzTW9kYWwgPSAkY2hvb3NlT3B0aW9uc0J0bi5sZW5ndGggPiAwO1xyXG5cclxuICAgIGlmICh0aGlzLmVuYWJsZU1vZGlmaWVyc01vZGFsKSB7XHJcbiAgICAgIHRoaXMuY3JlYXRlTW9kaWZpZXJzTW9kYWwoKTtcclxuICAgIH1cclxuXHJcbiAgICB0aGlzLmJpbmRQcm9kdWN0RWRpdEV2ZW50cygpO1xyXG4gICAgdGhpcy5iaW5kU3RpY2t5QWRkVG9DYXJ0RXZlbnRzKCk7XHJcbiAgICB0aGlzLmJpbmRNb2RhbERlc3Ryb3koKTtcclxuICAgIHRoaXMuaW5pdE9wdGlvblN0ZXBwZXIoKTtcclxuICAgIHRoaXMuc3luY1Byb2R1Y3RDYXJkUXR5KCk7XHJcbiAgICB0aGlzLmluaXRTYWxlQ291bnRkb3duKCk7XHJcbiAgICB0aGlzLmJpbmRSZW5ld2luZ0RhdGFQbGFuVmlzaWJpbGl0eSgpO1xyXG4gICAgdGhpcy5yZW5kZXJJbmxpbmVPcHRpb25Ub29sdGlwcygpO1xyXG4gICAgdGhpcy5yZW5kZXJTcGVjVG9vbHRpcHMoKTtcclxuICAgIHRoaXMuaW5pdElubGluZU9wdGlvblByaWNlSGludHMoKTtcclxuICAgICQoXCJib2R5XCIpLnRyaWdnZXIoXCJ1cGRhdGUtd2lzaGxpc3QtYnV0dG9uc1wiLCBbdGhpcy4kc2NvcGVdKTtcclxuICB9XHJcblxyXG4gIHJlZnJlc2hQcm9kdWN0TWV0YWRhdGEoJGZvcm0gPSB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtY2FydC1pdGVtLWFkZF1cIikuZmlyc3QoKSkge1xyXG4gICAgY29uc3QgcGFyc2VNZXRhZGF0YSA9IChzZWxlY3RvcikgPT4ge1xyXG4gICAgICBjb25zdCB0ZXh0ID0gJGZvcm0uZmluZChzZWxlY3RvcikuZmlyc3QoKS50ZXh0KCk7XHJcblxyXG4gICAgICBpZiAodGV4dCkge1xyXG4gICAgICAgIHRyeSB7XHJcbiAgICAgICAgICByZXR1cm4gSlNPTi5wYXJzZSh0ZXh0KTtcclxuICAgICAgICB9IGNhdGNoIChlKSB7XHJcbiAgICAgICAgICAvLyBJZ25vcmUgaW52YWxpZCBtZXRhZGF0YSBwYXlsb2Fkcy5cclxuICAgICAgICB9XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIHJldHVybiBbXTtcclxuICAgIH07XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBAdHlwZSB7QXJyYXk8e25hbWU6IHN0cmluZywgdmFsdWU6IHN0cmluZ30+fVxyXG4gICAgICovXHJcbiAgICB0aGlzLmN1c3RvbUZpZWxkcyA9IHBhcnNlTWV0YWRhdGEoXCJbZGF0YS1leWV2YS1wcm9kdWN0LWN1c3RvbS1maWVsZHNdXCIpO1xyXG5cclxuICAgIC8qKlxyXG4gICAgICogQHR5cGUge0FycmF5PHtcclxuICAgICAqICAgaWQ6IG51bWJlcixcclxuICAgICAqICAgZGlzcGxheV9uYW1lOiBzdHJpbmcsXHJcbiAgICAgKiAgIHN0YXRlOiAnbW9kaWZpZXInIHwgJ3ZhcmlhbnRfb3B0aW9uJyxcclxuICAgICAqICAgcGFydGlhbDogJ3N3YXRjaCcgfCAnc2V0LXJlY3RhbmdsZScgfCAnc2V0LXNlbGVjdCcgfCAnc2V0LXJhZGlvJ1xyXG4gICAgICogICAgIHwgJ2lucHV0LXRleHQnIHwgJ2lucHV0LW51bWJlcnMnIHwgJ2lucHV0LWNoZWNrYm94JyB8ICdpbnB1dC1maWxlJ1xyXG4gICAgICogICAgIHwgJ2RhdGUnIHwgJ3RleHRhcmVhJyB8ICdwcm9kdWN0LWxpc3QnLFxyXG4gICAgICogICByZXF1aXJlZDogYm9vbGVhbixcclxuICAgICAqICAgcHJlZmlsbD86IHN0cmluZyxcclxuICAgICAqICAgc2VsZWN0ZWRfZGF0ZT86IHtcclxuICAgICAqICAgICBkYXk6IHN0cmluZyxcclxuICAgICAqICAgICBtb250aDogc3RyaW5nLFxyXG4gICAgICogICAgIHllYXI6IHN0cmluZ1xyXG4gICAgICogICB9LFxyXG4gICAgICogICBjaGVja2VkPzogYm9vbGVhbixcclxuICAgICAqICAgbm9WYWx1ZT86IG51bWJlcixcclxuICAgICAqICAgdmFsdWU/OiBudW1iZXIsXHJcbiAgICAgKiAgIHZhbHVlcz86IEFycmF5PHtcclxuICAgICAqICAgICBpZDogbnVtYmVyLFxyXG4gICAgICogICAgIGxhYmVsOiBzdHJpbmcsXHJcbiAgICAgKiAgICAgc2VsZWN0ZWQ6IGJvb2xlYW4sXHJcbiAgICAgKiAgICAgZGF0YTogc3RyaW5nIHwgQXJyYXk8c3RyaW5nPlxyXG4gICAgICogICB9PlxyXG4gICAgICogfT59XHJcbiAgICAgKi9cclxuICAgIHRoaXMucHJvZHVjdE9wdGlvbnMgPSBwYXJzZU1ldGFkYXRhKFwiW2RhdGEtZXlldmEtcHJvZHVjdC1vcHRpb25zXVwiKTtcclxuXHJcbiAgICB0aGlzLmNvbnNvbGUubG9nKFwiUHJvZHVjdERldGFpbHMuY3VzdG9tRmllbGRzOlwiLCB0aGlzLmN1c3RvbUZpZWxkcyk7XHJcbiAgICB0aGlzLmNvbnNvbGUubG9nKFwiUHJvZHVjdERldGFpbHMucHJvZHVjdE9wdGlvbnM6XCIsIHRoaXMucHJvZHVjdE9wdGlvbnMpO1xyXG4gIH1cclxuXHJcbiAgZ2V0ICR1cGRhdGVQcm9kdWN0V3JhcHBlcigpIHtcclxuICAgIHJldHVybiB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtdXBkYXRlLXByb2R1Y3Qtd3JhcHBlcl1cIik7XHJcbiAgfVxyXG5cclxuICBnZXRWaWV3TW9kZWwoLi4uYXJncykge1xyXG4gICAgY29uc3QgbW9kZWwgPSBzdXBlci5nZXRWaWV3TW9kZWwoLi4uYXJncyk7XHJcbiAgICBtb2RlbC4kdXBkYXRlUHJvZHVjdFdyYXBwZXIgPSB0aGlzLiR1cGRhdGVQcm9kdWN0V3JhcHBlcjtcclxuICAgIHJldHVybiBtb2RlbDtcclxuICB9XHJcblxyXG4gIHVwZGF0ZURlZmF1bHRBdHRyaWJ1dGVzRm9yT09TKGRhdGEpIHtcclxuICAgIHN1cGVyLnVwZGF0ZURlZmF1bHRBdHRyaWJ1dGVzRm9yT09TKGRhdGEpO1xyXG4gICAgY29uc3QgJGJ0biA9IHRoaXMuJHVwZGF0ZVByb2R1Y3RXcmFwcGVyLmZpbmQoXCJpbnB1dCwgYnV0dG9uXCIpO1xyXG4gICAgaWYgKCFkYXRhLnB1cmNoYXNhYmxlIHx8ICFkYXRhLmluc3RvY2spIHtcclxuICAgICAgJGJ0bi5wcm9wKFwiZGlzYWJsZWRcIiwgdHJ1ZSk7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICAkYnRuLnByb3AoXCJkaXNhYmxlZFwiLCBmYWxzZSk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBPdmVycmlkZSB0aGUgbWV0aG9kIHRvIHN1cHBvcnQgZWRpdCBwcm9kdWN0IGluIGNhcnRcclxuICAgKiBAcGFyYW0ge0V2ZW50fSBldmVudFxyXG4gICAqIEBwYXJhbSB7SFRNTEZvcm1FbGVtZW50fSBmb3JtXHJcbiAgICovXHJcbiAgYWRkUHJvZHVjdFRvQ2FydChldmVudCwgZm9ybSkge1xyXG4gICAgaWYgKGV2ZW50LmVkaXRQcm9kdWN0SW5DYXJ0KSB7XHJcbiAgICAgICQoZm9ybSkuZmluZCgnaW5wdXRbbmFtZT1cImFjdGlvblwiXScpLnZhbChcIkVkaXRQcm9kdWN0RmllbGRzSW5DYXJ0XCIpO1xyXG4gICAgICB0aGlzLmVkaXRQcm9kdWN0VG9DYXJ0KGV2ZW50LCBmb3JtKTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgICQoZm9ybSkuZmluZCgnaW5wdXRbbmFtZT1cImFjdGlvblwiXScpLnZhbChcImFkZFwiKTtcclxuICAgICAgc3VwZXIuYWRkUHJvZHVjdFRvQ2FydChldmVudCwgZm9ybSk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBFZGl0IHByb2R1Y3QgaW4gY2FydC5cclxuICAgKiBBbG1vc3QgY2xvbmUgZnJvbSBhZGRQcm9kdWN0VG9DYXJ0IG1ldGhvZCBmcm9tIHRoZSBwYXJlbnQgY2xhc3MuXHJcbiAgICogQHBhcmFtIHtFdmVudH0gZXZlbnRcclxuICAgKiBAcGFyYW0ge0hUTUxGb3JtRWxlbWVudH0gZm9ybVxyXG4gICAqIEByZXR1cm5zIHt2b2lkfVxyXG4gICAqL1xyXG4gIGFzeW5jIGVkaXRQcm9kdWN0VG9DYXJ0KGV2ZW50LCBmb3JtKSB7XHJcbiAgICBjb25zdCAkc2F2ZUJ0biA9ICQoXCJbZGF0YS11cGRhdGUtcHJvZHVjdC13cmFwcGVyXVwiLCAkKGV2ZW50LnRhcmdldCkpLmZpbmQoXCJpbnB1dCwgYnV0dG9uXCIpO1xyXG4gICAgY29uc3Qgb3JpZ2luYWxCdG5WYWwgPSAkc2F2ZUJ0bi52YWwoKTtcclxuICAgIGNvbnN0IHdhaXRNZXNzYWdlID0gJHNhdmVCdG4uZGF0YShcIndhaXRNZXNzYWdlXCIpO1xyXG5cclxuICAgIC8vIERvIG5vdCBkbyBBSkFYIGlmIGJyb3dzZXIgZG9lc24ndCBzdXBwb3J0IEZvcm1EYXRhXHJcbiAgICBpZiAod2luZG93LkZvcm1EYXRhID09PSB1bmRlZmluZWQpIHtcclxuICAgICAgcmV0dXJuO1xyXG4gICAgfVxyXG5cclxuICAgIGNvbnN0IGZvcm1EYXRhID0gbmV3IEZvcm1EYXRhKGZvcm0pO1xyXG5cclxuICAgIC8vIFByZXZlbnQgZGVmYXVsdFxyXG4gICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuXHJcbiAgICAkc2F2ZUJ0bi52YWwod2FpdE1lc3NhZ2UpLnByb3AoXCJkaXNhYmxlZFwiLCB0cnVlKTtcclxuXHJcbiAgICB0aGlzLiRvdmVybGF5LnNob3coKTtcclxuXHJcbiAgICB0aGlzLnNldExpdmVSZWdpb25BdHRyaWJ1dGVzKCRzYXZlQnRuLm5leHQoKSwgXCJzdGF0dXNcIiwgXCJwb2xpdGVcIik7XHJcblxyXG4gICAgY29uc3Qgc3VjY2VzcyA9IChyZXNwb25zZSkgPT4ge1xyXG4gICAgICAkc2F2ZUJ0bi52YWwob3JpZ2luYWxCdG5WYWwpLnByb3AoXCJkaXNhYmxlZFwiLCBmYWxzZSk7XHJcblxyXG4gICAgICB0aGlzLiRvdmVybGF5LmhpZGUoKTtcclxuXHJcbiAgICAgIGlmICh0eXBlb2YgdGhpcy5jb250ZXh0LmVkaXRQcm9kdWN0Q2FsbGJhY2sgPT09IFwiZnVuY3Rpb25cIikge1xyXG4gICAgICAgIHRoaXMuY29udGV4dC5lZGl0UHJvZHVjdENhbGxiYWNrKHJlc3BvbnNlKTtcclxuICAgICAgfVxyXG4gICAgfTtcclxuXHJcbiAgICBjb25zdCBmYWlsdXJlID0gKGVycm9yVGV4dCkgPT4ge1xyXG4gICAgICAvLyBTdHJpcCB0aGUgSFRNTCBmcm9tIHRoZSBlcnJvciBtZXNzYWdlXHJcbiAgICAgIGNvbnN0IHRtcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJESVZcIik7XHJcbiAgICAgIHRtcC5pbm5lckhUTUwgPSBlcnJvclRleHQ7XHJcblxyXG4gICAgICBpZiAoIXRoaXMuY2hlY2tJc1F1aWNrVmlld0NoaWxkKCRzYXZlQnRuKSkge1xyXG4gICAgICAgIGFsZXJ0TW9kYWwoKS4kcHJlTW9kYWxGb2N1c2VkRWwgPSAkc2F2ZUJ0bjtcclxuICAgICAgfVxyXG5cclxuICAgICAgcmV0dXJuIHNob3dBbGVydE1vZGFsKHRtcC50ZXh0Q29udGVudCB8fCB0bXAuaW5uZXJUZXh0KTtcclxuICAgIH07XHJcblxyXG4gICAgaWYgKHRoaXMuY29udGV4dC5lZGl0UHJvZHVjdFF1YW50aXR5KSB7XHJcbiAgICAgIGNvbnN0IGl0ZW1JZCA9IGZvcm1EYXRhLmdldChcIml0ZW1faWRcIik7XHJcbiAgICAgIGNvbnN0IG5ld1F0eSA9IGZvcm1EYXRhLmdldChcInF0eVtdXCIpO1xyXG5cclxuICAgICAgdHJ5IHtcclxuICAgICAgICBhd2FpdCB0aGlzLnVwZGF0ZUNhcnRJdGVtUXVhbnRpdHkoaXRlbUlkLCBuZXdRdHkpO1xyXG4gICAgICB9IGNhdGNoIChlcnJvcikge1xyXG4gICAgICAgIHJldHVybiBmYWlsdXJlKGVycm9yKTtcclxuICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIGF3YWl0ICQuYWpheCh7XHJcbiAgICAgIHR5cGU6IFwiUE9TVFwiLFxyXG4gICAgICB1cmw6IGZvcm0uZ2V0QXR0cmlidXRlKFwiYWN0aW9uXCIpLFxyXG4gICAgICBkYXRhOiBmb3JtRGF0YSxcclxuICAgICAgcHJvY2Vzc0RhdGE6IGZhbHNlLFxyXG4gICAgICBjb250ZW50VHlwZTogZmFsc2UsXHJcbiAgICB9KVxyXG4gICAgICAuZG9uZSgocmVzcG9uc2UpID0+IHN1Y2Nlc3MocmVzcG9uc2UpKVxyXG4gICAgICAuZmFpbCgoX3hociwgX3N0YXR1cywgZXJyb3IpID0+IGZhaWx1cmUoZXJyb3IpKTtcclxuICB9XHJcblxyXG4gIHVwZGF0ZUNhcnRJdGVtUXVhbnRpdHkoaXRlbUlkLCBuZXdRdHkpIHtcclxuICAgIHJldHVybiBuZXcgUHJvbWlzZSgocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XHJcbiAgICAgIHV0aWxzLmFwaS5jYXJ0Lml0ZW1VcGRhdGUoaXRlbUlkLCBuZXdRdHksIChlcnIsIHJlc3BvbnNlKSA9PiB7XHJcbiAgICAgICAgaWYgKGVycikge1xyXG4gICAgICAgICAgcmV0dXJuIHJlamVjdChlcnIpO1xyXG4gICAgICAgIH1cclxuICAgICAgICBpZiAocmVzcG9uc2U/LmRhdGE/LnN0YXR1cyAhPT0gXCJzdWNjZWVkXCIpIHtcclxuICAgICAgICAgIHJlamVjdChyZXNwb25zZS5kYXRhLmVycm9ycy5qb2luKFwiXFxuXCIpKTtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgcmVzb2x2ZShyZXNwb25zZSk7XHJcbiAgICAgICAgfVxyXG4gICAgICB9KTtcclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogV2hlbiBjbGljayBvbiB0aGUgQWRkIE5ldyB0byBDYXJ0IGJ1dHRvbiwgdHJpZ2dlciB0aGUgZm9ybSBzdWJtaXQgZXZlbnQgd2l0aCBgYWRkTmV3VG9DYXJ0YCBmbGFnXHJcbiAgICogc28gdGhhdCBuZXcgcHJvZHVjdCBpcyBhbHdheXMgYWRkZWQgdG8gY2FydCByZWdhcmRsZXNzIG9mIGVkaXQgcHJvZHVjdCBpbiBjYXJ0IG9yIG5vdFxyXG4gICAqL1xyXG4gIGJpbmRQcm9kdWN0RWRpdEV2ZW50cygpIHtcclxuICAgIGNvbnN0IHN1Ym1pdEV2ZW50ID0gJC5FdmVudChcInN1Ym1pdFwiLCB7IGVkaXRQcm9kdWN0SW5DYXJ0OiB0cnVlIH0pO1xyXG4gICAgY29uc3QgJGZvcm0gPSB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtY2FydC1pdGVtLWFkZF1cIik7XHJcblxyXG4gICAgdGhpcy4kdXBkYXRlUHJvZHVjdFdyYXBwZXIuZmluZChcImlucHV0LCBidXR0b25cIikub24oXCJjbGlja1wiLCAoZXZlbnQpID0+IHtcclxuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuICAgICAgJGZvcm0udHJpZ2dlcihzdWJtaXRFdmVudCk7XHJcbiAgICB9KTtcclxuICB9XHJcblxyXG4gIGJpbmRTdGlja3lBZGRUb0NhcnRFdmVudHMoKSB7XHJcbiAgICBjb25zdCBoYW5kbGVTdGlja3lBZGRUb0NhcnRDbGljayA9IChldmVudCkgPT4ge1xyXG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xyXG5cclxuICAgICAgY29uc3QgJGJ1dHRvbiA9ICQoZXZlbnQuY3VycmVudFRhcmdldCk7XHJcbiAgICAgIGlmICgkYnV0dG9uLnByb3AoXCJkaXNhYmxlZFwiKSB8fCAkYnV0dG9uLmF0dHIoXCJhcmlhLWRpc2FibGVkXCIpID09PSBcInRydWVcIikge1xyXG4gICAgICAgIHJldHVybjtcclxuICAgICAgfVxyXG5cclxuICAgICAgY29uc3QgJGZvcm0gPSB0aGlzLiRzY29wZS5maW5kKFwiZm9ybVtkYXRhLWNhcnQtaXRlbS1hZGRdXCIpLmZpcnN0KCk7XHJcbiAgICAgIGlmICghJGZvcm0ubGVuZ3RoKSB7XHJcbiAgICAgICAgcmV0dXJuO1xyXG4gICAgICB9XHJcblxyXG4gICAgICBjb25zdCAkc3RpY2t5UXR5ID0gJGJ1dHRvbi5zaWJsaW5ncyhcIi5wcm9kdWN0Vmlldy1zdGlja3ktYWRkLXRvLWNhcnRcIikuZmluZCgnLm1vYmlsZS1pbmNyZW1lbnQgaW5wdXRbbmFtZT1cInF0eVtdXCJdJykuZmlyc3QoKTtcclxuICAgICAgY29uc3QgJGZvcm1RdHkgPSAkZm9ybS5maW5kKCdbZGF0YS1xdWFudGl0eS1jaGFuZ2VdIGlucHV0W25hbWU9XCJxdHlbXVwiXScpLmZpcnN0KCk7XHJcblxyXG4gICAgICBpZiAoJHN0aWNreVF0eS5sZW5ndGggJiYgJGZvcm1RdHkubGVuZ3RoICYmICRmb3JtUXR5LnZhbCgpICE9PSAkc3RpY2t5UXR5LnZhbCgpKSB7XHJcbiAgICAgICAgJGZvcm1RdHkudmFsKCRzdGlja3lRdHkudmFsKCkpLnRyaWdnZXIoXCJjaGFuZ2VcIik7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGNvbnN0IGZvcm0gPSAkZm9ybVswXTtcclxuXHJcbiAgICAgIGlmIChmb3JtICYmICFmb3JtLmNoZWNrVmFsaWRpdHkoKSkge1xyXG4gICAgICAgIGNvbnN0IGludmFsaWRGaWVsZCA9IGZvcm0ucXVlcnlTZWxlY3RvcihcIjppbnZhbGlkXCIpO1xyXG5cclxuICAgICAgICBpZiAoaW52YWxpZEZpZWxkPy5zY3JvbGxJbnRvVmlldykge1xyXG4gICAgICAgICAgaW52YWxpZEZpZWxkLnNjcm9sbEludG9WaWV3KHsgYmVoYXZpb3I6IFwic21vb3RoXCIsIGJsb2NrOiBcImNlbnRlclwiIH0pO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKGludmFsaWRGaWVsZD8uZm9jdXMpIHtcclxuICAgICAgICAgIGludmFsaWRGaWVsZC5mb2N1cygpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKHR5cGVvZiBmb3JtLnJlcG9ydFZhbGlkaXR5ID09PSBcImZ1bmN0aW9uXCIpIHtcclxuICAgICAgICAgIGZvcm0ucmVwb3J0VmFsaWRpdHkoKTtcclxuICAgICAgICB9IGVsc2UgaWYgKGludmFsaWRGaWVsZD8ucmVwb3J0VmFsaWRpdHkpIHtcclxuICAgICAgICAgIGludmFsaWRGaWVsZC5yZXBvcnRWYWxpZGl0eSgpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgcmV0dXJuO1xyXG4gICAgICB9XHJcblxyXG4gICAgICAkZm9ybS50cmlnZ2VyKFwic3VibWl0XCIpO1xyXG4gICAgfTtcclxuXHJcbiAgICB0aGlzLiRzY29wZS5maW5kKFwiI3N0aWNreS1hZGQtdG8tY2FydFwiKS5vZmYoXCJjbGljay5leWV2YVN0aWNreUFkZFRvQ2FydFwiKS5vbihcImNsaWNrLmV5ZXZhU3RpY2t5QWRkVG9DYXJ0XCIsIGhhbmRsZVN0aWNreUFkZFRvQ2FydENsaWNrKTtcclxuICB9XHJcblxyXG4gIGJpbmRNb2RhbERlc3Ryb3koKSB7XHJcbiAgICAvLyBkZXN0cm95IHRoZSBpbWFnZSBnYWxsZXJ5IG1vZGFsIHdoZW4gcXVpY2stdmlldyBtb2RhbCBpcyBjbG9zZWRcclxuICAgIC8vIHRvIHByZXZlbnQgbWVtb3J5IGxlYWtcclxuICAgIHRoaXMuJHNjb3BlLmNsb3Nlc3QoXCIubW9kYWxcIikub25lKE1vZGFsRXZlbnRzLmNsb3NlZCwgKCkgPT4ge1xyXG4gICAgICB0aGlzLmltYWdlR2FsbGVyeS5pbWFnZUdhbGxlcnlNb2RhbC5kZXN0cm95TW9kYWwoKTtcclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgaW5pdE9wdGlvblN0ZXBwZXIoKSB7XHJcbiAgICB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtcHJvZHVjdC1vcHRpb24tc3RlcHBlcl1cIikuZWFjaCgoX2ksIGZvcm1GaWVsZEVsKSA9PiB7XHJcbiAgICAgIGNvbnN0ICRmb3JtRmllbGQgPSAkKGZvcm1GaWVsZEVsKTtcclxuICAgICAgY29uc3QgJGRlYyA9ICRmb3JtRmllbGQuZmluZCgnW2RhdGEtYWN0aW9uPVwiZGVjXCJdJyk7XHJcbiAgICAgIGNvbnN0ICRpbmMgPSAkZm9ybUZpZWxkLmZpbmQoJ1tkYXRhLWFjdGlvbj1cImluY1wiXScpO1xyXG4gICAgICBjb25zdCAkY2hlY2sgPSAkZm9ybUZpZWxkLmZpbmQoJ1tkYXRhLWFjdGlvbj1cImNoZWNrXCJdJyk7XHJcblxyXG4gICAgICBjb25zdCBpbml0ID0gKCkgPT4ge1xyXG4gICAgICAgICRmb3JtRmllbGQuZmluZChcIi5mb3JtLXJhZGlvXCIpLmFkZENsYXNzKFwiX2NoZWNraW5nXCIpO1xyXG5cclxuICAgICAgICBjb25zdCAkcmFkaW9zID0gJGZvcm1GaWVsZC5maW5kKFwiLmZvcm0tcmFkaW86dmlzaWJsZVwiKTtcclxuICAgICAgICBjb25zdCAkY2hlY2tlZCA9ICRyYWRpb3MuZmlsdGVyKFwiOmNoZWNrZWRcIik7XHJcbiAgICAgICAgY29uc3QgJGZpcnN0ID0gJHJhZGlvcy5maXJzdCgpO1xyXG5cclxuICAgICAgICBpZiAoJGNoZWNrZWQubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgY29uc3QgaSA9ICRyYWRpb3MuaW5kZXgoJGNoZWNrZWQpO1xyXG4gICAgICAgICAgJGRlYy5wcm9wKFwiZGlzYWJsZWRcIiwgaSA9PT0gMCk7XHJcbiAgICAgICAgICAkaW5jLnByb3AoXCJkaXNhYmxlZFwiLCBpID09PSAkcmFkaW9zLmxlbmd0aCAtIDEpO1xyXG4gICAgICAgICAgJGNoZWNrLmFkZENsYXNzKFwiX2NoZWNrZWRcIik7XHJcbiAgICAgICAgfSBlbHNlIGlmICgkZmlyc3QubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgJGRlYy5wcm9wKFwiZGlzYWJsZWRcIiwgdHJ1ZSk7XHJcbiAgICAgICAgICAkaW5jLnByb3AoXCJkaXNhYmxlZFwiLCBmYWxzZSk7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAkZm9ybUZpZWxkLmZpbmQoXCIuZm9ybS1yYWRpb1wiKS5yZW1vdmVDbGFzcyhcIl9jaGVja2luZ1wiKTtcclxuICAgICAgfTtcclxuXHJcbiAgICAgIGluaXQoKTtcclxuXHJcbiAgICAgIGNvbnN0IHNlbGVjdCA9IChpbmMpID0+IHtcclxuICAgICAgICAkZm9ybUZpZWxkLmZpbmQoXCIuZm9ybS1yYWRpb1wiKS5hZGRDbGFzcyhcIl9jaGVja2luZ1wiKTtcclxuXHJcbiAgICAgICAgY29uc3QgJHJhZGlvcyA9ICRmb3JtRmllbGQuZmluZChcIi5mb3JtLXJhZGlvOnZpc2libGVcIik7XHJcbiAgICAgICAgY29uc3QgJGNoZWNrZWQgPSAkcmFkaW9zLmZpbHRlcihcIjpjaGVja2VkXCIpO1xyXG4gICAgICAgIGNvbnN0ICRmaXJzdCA9ICRyYWRpb3MuZmlyc3QoKTtcclxuXHJcbiAgICAgICAgaWYgKCRjaGVja2VkLmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgIC8vIGZvdW5kIGNoZWNrZWQgcmFkaW9cclxuICAgICAgICAgIGNvbnN0IGkgPSAkcmFkaW9zLmluZGV4KCRjaGVja2VkKTtcclxuICAgICAgICAgIGlmIChpbmMpIHtcclxuICAgICAgICAgICAgLy8gc2VsZWN0IHRoZSBuZXh0IHJhZGlvXHJcbiAgICAgICAgICAgIGlmIChpIDwgJHJhZGlvcy5sZW5ndGggLSAxKSB7XHJcbiAgICAgICAgICAgICAgJHJhZGlvc1xyXG4gICAgICAgICAgICAgICAgLmVxKGkgKyAxKVxyXG4gICAgICAgICAgICAgICAgLnByb3AoXCJjaGVja2VkXCIsIHRydWUpXHJcbiAgICAgICAgICAgICAgICAudHJpZ2dlcihcImNoYW5nZVwiKTtcclxuICAgICAgICAgICAgICAkZGVjLnByb3AoXCJkaXNhYmxlZFwiLCBmYWxzZSk7XHJcbiAgICAgICAgICAgICAgJGluYy5wcm9wKFwiZGlzYWJsZWRcIiwgaSArIDEgPT09ICRyYWRpb3MubGVuZ3RoIC0gMSk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgIH0gZWxzZSBpZiAoaSA+IDApIHtcclxuICAgICAgICAgICAgLy8gc2VsZWN0IHRoZSBwcmV2aW91cyByYWRpb1xyXG4gICAgICAgICAgICAkcmFkaW9zXHJcbiAgICAgICAgICAgICAgLmVxKGkgLSAxKVxyXG4gICAgICAgICAgICAgIC5wcm9wKFwiY2hlY2tlZFwiLCB0cnVlKVxyXG4gICAgICAgICAgICAgIC50cmlnZ2VyKFwiY2hhbmdlXCIpO1xyXG4gICAgICAgICAgICAkaW5jLnByb3AoXCJkaXNhYmxlZFwiLCBmYWxzZSk7XHJcbiAgICAgICAgICAgICRkZWMucHJvcChcImRpc2FibGVkXCIsIGkgLSAxID09PSAwKTtcclxuICAgICAgICAgIH1cclxuICAgICAgICAgICRjaGVjay5hZGRDbGFzcyhcIl9jaGVja2VkXCIpO1xyXG4gICAgICAgIH0gZWxzZSBpZiAoJGZpcnN0Lmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgIC8vIG5vIGNoZWNrZWQgcmFkaW8sIGFuZCBmb3VuZCB0aGUgZmlyc3QgcmFkaW9cclxuICAgICAgICAgIGlmIChpbmMgJiYgJGZpcnN0LmZpbHRlcignW3ZhbHVlPVwiXCJdLCBbdmFsdWU9XCIwXCJdJykubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgICAvLyBpZiArIGFuZCBmaXJzdCBvcHRpb24gaXMgJ25vbmUnLCBpZ25vcmUgdGhlIG5vbmUgb3B0aW9uLCBzZWxlY3QgdGhlIGZpcnN0IHZhbHVlZCBvcHRpb25cclxuICAgICAgICAgICAgJHJhZGlvcy5ub3QoJGZpcnN0KS5maXJzdCgpLnByb3AoXCJjaGVja2VkXCIsIHRydWUpLnRyaWdnZXIoXCJjaGFuZ2VcIik7XHJcbiAgICAgICAgICAgICRkZWMucHJvcChcImRpc2FibGVkXCIsIGZhbHNlKTtcclxuICAgICAgICAgICAgJGluYy5wcm9wKFwiZGlzYWJsZWRcIiwgJHJhZGlvcy5sZW5ndGggPT09IDIpO1xyXG4gICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgLy8gZWxzZSwgc2VsZWN0IHRoZSBmaXJzdCByYWRpb1xyXG4gICAgICAgICAgICAkZmlyc3QucHJvcChcImNoZWNrZWRcIiwgdHJ1ZSkudHJpZ2dlcihcImNoYW5nZVwiKTtcclxuICAgICAgICAgICAgJGRlYy5wcm9wKFwiZGlzYWJsZWRcIiwgdHJ1ZSk7XHJcbiAgICAgICAgICAgICRpbmMucHJvcChcImRpc2FibGVkXCIsICRyYWRpb3MubGVuZ3RoID09PSAxKTtcclxuICAgICAgICAgIH1cclxuICAgICAgICAgICRjaGVjay5hZGRDbGFzcyhcIl9jaGVja2VkXCIpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgLy8gaWYgdGhlIGNoZWNrZWQgcmFkaW8gaXMgJ25vbmUnIHRoZW4gdW5jaGVjayB0aGUgY2hlY2sgYnV0dG9uXHJcbiAgICAgICAgaWYgKCRmb3JtRmllbGQuZmluZChcIi5mb3JtLXJhZGlvOmNoZWNrZWRcIikuZmlsdGVyKCdbdmFsdWU9XCJcIl0sIFt2YWx1ZT1cIjBcIl0nKS5sZW5ndGggPiAwKSB7XHJcbiAgICAgICAgICAkY2hlY2sucmVtb3ZlQ2xhc3MoXCJfY2hlY2tlZFwiKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgICRmb3JtRmllbGQuZmluZChcIi5mb3JtLXJhZGlvXCIpLnJlbW92ZUNsYXNzKFwiX2NoZWNraW5nXCIpO1xyXG4gICAgICB9O1xyXG5cclxuICAgICAgJGRlYy5vbihcImNsaWNrXCIsIChldmVudCkgPT4ge1xyXG4gICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICAgICAgc2VsZWN0KGZhbHNlKTtcclxuICAgICAgfSk7XHJcblxyXG4gICAgICAkaW5jLm9uKFwiY2xpY2tcIiwgKGV2ZW50KSA9PiB7XHJcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuICAgICAgICBzZWxlY3QodHJ1ZSk7XHJcbiAgICAgIH0pO1xyXG5cclxuICAgICAgJGNoZWNrLm9uKFwiY2xpY2tcIiwgKGV2ZW50KSA9PiB7XHJcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuICAgICAgICBpZiAoJGNoZWNrLmhhc0NsYXNzKFwiX2NoZWNrZWRcIikpIHtcclxuICAgICAgICAgIC8vIHVuY2hlY2sgdGhlIGNoZWNrZWQgcmFkaW8gYW5kIHNlbGVjdCB0aGUgJ25vbmUnIHJhZGlvXHJcbiAgICAgICAgICBjb25zdCAkdW5jaGVjayA9ICRmb3JtRmllbGQuZmluZChcIi5mb3JtLXJhZGlvOmNoZWNrZWRcIikucHJvcChcImNoZWNrZWRcIiwgZmFsc2UpO1xyXG4gICAgICAgICAgY29uc3QgJG5vbmUgPSAkZm9ybUZpZWxkLmZpbmQoXCIuZm9ybS1yYWRpb1wiKS5maWx0ZXIoJ1t2YWx1ZT1cIlwiXSwgW3ZhbHVlPVwiMFwiXScpLnByb3AoXCJjaGVja2VkXCIsIHRydWUpO1xyXG4gICAgICAgICAgaWYgKCRub25lLmxlbmd0aCA+IDApICRub25lLnRyaWdnZXIoXCJjaGFuZ2VcIik7XHJcbiAgICAgICAgICBlbHNlIGlmICgkdW5jaGVjay5sZW5ndGgpICR1bmNoZWNrLnRyaWdnZXIoXCJjaGFuZ2VcIik7XHJcbiAgICAgICAgICAkY2hlY2sucmVtb3ZlQ2xhc3MoXCJfY2hlY2tlZFwiKTtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgc2VsZWN0KHRydWUpO1xyXG4gICAgICAgIH1cclxuICAgICAgfSk7XHJcbiAgICB9KTtcclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIFN5bmMgcHJvZHVjdCBxdWFudGl0eSB3aXRoIHF0eSBvZiB0aGUgY29ycmVzcG9uZGluZyBwcm9kdWN0IGNhcmRcclxuICAgKi9cclxuICBzeW5jUHJvZHVjdENhcmRRdHkoKSB7XHJcbiAgICBpZiAodGhpcy5jb250ZXh0LmVkaXRQcm9kdWN0UXVhbnRpdHkpIHJldHVybjsgLy8gc3RvcCBpZiBlZGl0IHByb2R1Y3QgaW4gY2FydFxyXG5cclxuICAgIGNvbnN0IGNhcmRRdHkgPSAkKGBbZGF0YS1jYXJkLXF1YW50aXR5LWNoYW5nZV0gaW5wdXRbbmFtZT1cInF0eV8ke3RoaXMucHJvZHVjdElkfVwiXWApLnZhbCgpO1xyXG4gICAgaWYgKCFjYXJkUXR5KSByZXR1cm47XHJcblxyXG4gICAgY29uc3QgJHF0eSA9IHRoaXMuJHNjb3BlLmZpbmQoJ1tkYXRhLXF1YW50aXR5LWNoYW5nZV0gaW5wdXRbbmFtZT1cInF0eVtdXCJdJyk7XHJcbiAgICBjb25zdCBxdHkgPSAkcXR5LnZhbCgpO1xyXG4gICAgaWYgKCRxdHkubGVuZ3RoID4gMCAmJiBxdHkgIT09IGNhcmRRdHkpIHtcclxuICAgICAgJHF0eS52YWwoY2FyZFF0eSkudHJpZ2dlcihcImNoYW5nZVwiKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIGluaXRTYWxlQ291bnRkb3duKCkge1xyXG4gICAgY29uc3QgeyB0eHRTYWxlQ291bnRkb3duSlNPTiB9ID0gdGhpcy5jb250ZXh0O1xyXG4gICAgY29uc3QgJGVsID0gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLXNhbGUtY291bnRkb3duLWRhdGVdXCIpO1xyXG4gICAgJGVsLmRhdGEoXCJzYWxlQ291bnRkb3duVHJhbnNsYXRpb25zXCIsIHsgZW5kX2luOiAkZWwuZGF0YShcInNhbGVDb3VudGRvd25MYWJlbFwiKSB9KTtcclxuXHJcbiAgICBTYWxlQ291bnRkb3duLmNvbmZpZ3VyZSh7IHR4dFNhbGVDb3VudGRvd25KU09OIH0pO1xyXG4gICAgU2FsZUNvdW50ZG93bi5hZGQoJGVsKTtcclxuICB9XHJcblxyXG4gIGJpbmRSZW5ld2luZ0RhdGFQbGFuVmlzaWJpbGl0eSgpIHtcclxuICAgIHRoaXMuJHNjb3BlLm9mZihcImNoYW5nZS5leWV2YVJlbmV3aW5nRGF0YVBsYW5cIiwgJ1tuYW1lPVwiYXR0cmlidXRlWzEzMzAzXVwiXScpO1xyXG4gICAgdGhpcy4kc2NvcGUub24oXCJjaGFuZ2UuZXlldmFSZW5ld2luZ0RhdGFQbGFuXCIsICdbbmFtZT1cImF0dHJpYnV0ZVsxMzMwM11cIl0nLCAoKSA9PiB7XHJcbiAgICAgIHRoaXMudG9nZ2xlUmVuZXdpbmdEYXRhUGxhbkZpZWxkcygpO1xyXG4gICAgfSk7XHJcblxyXG4gICAgdGhpcy50b2dnbGVSZW5ld2luZ0RhdGFQbGFuRmllbGRzKCk7XHJcbiAgfVxyXG5cclxuICB0b2dnbGVSZW5ld2luZ0RhdGFQbGFuRmllbGRzKCkge1xyXG4gICAgY29uc3QgJGZvcm0gPSB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtY2FydC1pdGVtLWFkZF1cIikuZmlyc3QoKTtcclxuICAgIGNvbnN0ICRwcm9kdWN0T3B0aW9uc0VsID0gJGZvcm0uZmluZChcIltkYXRhLXByb2R1Y3Qtb3B0aW9uLWNoYW5nZV1cIikuZmlyc3QoKTtcclxuXHJcbiAgICBpZiAoJHByb2R1Y3RPcHRpb25zRWwubGVuZ3RoID09PSAwKSB7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCAkcmVuZXdpbmdSYWRpbyA9ICRwcm9kdWN0T3B0aW9uc0VsLmZpbmQoJ1tuYW1lPVwiYXR0cmlidXRlWzEzMzAzXVwiXVt2YWx1ZT1cIjE2OThcIl0nKS5maXJzdCgpO1xyXG5cclxuICAgIGlmICgkcmVuZXdpbmdSYWRpby5sZW5ndGggPT09IDApIHtcclxuICAgICAgcmV0dXJuO1xyXG4gICAgfVxyXG5cclxuICAgIGNvbnN0IHNob3VsZEhpZGVGaWVsZHMgPSAkcmVuZXdpbmdSYWRpby5pcyhcIjpjaGVja2VkXCIpO1xyXG4gICAgY29uc3QgZmllbGRJZHMgPSBbMTMzMDQsIDEzMzA1LCAxMzMwNl07XHJcblxyXG4gICAgZmllbGRJZHMuZm9yRWFjaCgoZmllbGRJZCkgPT4ge1xyXG4gICAgICBjb25zdCAkZmllbGQgPSAkcHJvZHVjdE9wdGlvbnNFbC5maW5kKGBbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS1pZD1cIiR7ZmllbGRJZH1cIl1gKS5maXJzdCgpO1xyXG4gICAgICBpZiAoJGZpZWxkLmxlbmd0aCA9PT0gMCkge1xyXG4gICAgICAgIHJldHVybjtcclxuICAgICAgfVxyXG5cclxuICAgICAgaWYgKHNob3VsZEhpZGVGaWVsZHMpIHtcclxuICAgICAgICB0aGlzLmRpc2FibGVIaWRkZW5Nb2RpZmllckZpZWxkKCRmaWVsZCk7XHJcbiAgICAgICAgJGZpZWxkLmNzcyhcImRpc3BsYXlcIiwgXCJub25lXCIpLmF0dHIoXCJhcmlhLWhpZGRlblwiLCBcInRydWVcIikucmVtb3ZlQ2xhc3MoXCJmb3JtLWZpZWxkLS1lcnJvclwiKTtcclxuICAgICAgfSBlbHNlIHtcclxuICAgICAgICB0aGlzLmVuYWJsZVNob3duTW9kaWZpZXJGaWVsZCgkZmllbGQpO1xyXG4gICAgICAgICRmaWVsZC5jc3MoXCJkaXNwbGF5XCIsIFwiXCIpLmF0dHIoXCJhcmlhLWhpZGRlblwiLCBcImZhbHNlXCIpO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuICB9XHJcblxyXG4gIGRpc2FibGVIaWRkZW5Nb2RpZmllckZpZWxkKCRmaWVsZCkge1xyXG4gICAgJGZpZWxkLmZpbmQoJ2lucHV0Om5vdChbdHlwZT1cImhpZGRlblwiXSksIHNlbGVjdCwgdGV4dGFyZWEnKS5lYWNoKChfaSwgZWwpID0+IHtcclxuICAgICAgY29uc3QgJGVsID0gJChlbCk7XHJcblxyXG4gICAgICBpZiAoISRlbC5pcyhcIltkYXRhLWV5ZXZhLW9yaWdpbmFsLXJlcXVpcmVkXVwiKSkge1xyXG4gICAgICAgICRlbC5hdHRyKFwiZGF0YS1leWV2YS1vcmlnaW5hbC1yZXF1aXJlZFwiLCAkZWwucHJvcChcInJlcXVpcmVkXCIpID8gXCJ0cnVlXCIgOiBcImZhbHNlXCIpO1xyXG4gICAgICB9XHJcblxyXG4gICAgICAkZWwucHJvcChcInJlcXVpcmVkXCIsIGZhbHNlKS5yZW1vdmVBdHRyKFwicmVxdWlyZWRcIik7XHJcblxyXG4gICAgICBpZiAoJGVsLmlzKFwiOmNoZWNrYm94LCA6cmFkaW9cIikpIHtcclxuICAgICAgICAkZWwucHJvcChcImNoZWNrZWRcIiwgZmFsc2UpO1xyXG4gICAgICB9IGVsc2UgaWYgKCRlbC5pcyhcInNlbGVjdFwiKSkge1xyXG4gICAgICAgICRlbC5wcm9wKFwic2VsZWN0ZWRJbmRleFwiLCAwKTtcclxuICAgICAgfSBlbHNlIHtcclxuICAgICAgICAkZWwudmFsKFwiXCIpO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuICB9XHJcblxyXG4gIGVuYWJsZVNob3duTW9kaWZpZXJGaWVsZCgkZmllbGQpIHtcclxuICAgICRmaWVsZC5maW5kKCdpbnB1dDpub3QoW3R5cGU9XCJoaWRkZW5cIl0pLCBzZWxlY3QsIHRleHRhcmVhJykuZWFjaCgoX2ksIGVsKSA9PiB7XHJcbiAgICAgIGNvbnN0ICRlbCA9ICQoZWwpO1xyXG4gICAgICBjb25zdCBvcmlnaW5hbFJlcXVpcmVkID0gJGVsLmF0dHIoXCJkYXRhLWV5ZXZhLW9yaWdpbmFsLXJlcXVpcmVkXCIpID09PSBcInRydWVcIjtcclxuXHJcbiAgICAgICRlbC5wcm9wKFwicmVxdWlyZWRcIiwgb3JpZ2luYWxSZXF1aXJlZCk7XHJcbiAgICAgIGlmIChvcmlnaW5hbFJlcXVpcmVkKSB7XHJcbiAgICAgICAgJGVsLmF0dHIoXCJyZXF1aXJlZFwiLCBcIlwiKTtcclxuICAgICAgfSBlbHNlIHtcclxuICAgICAgICAkZWwucmVtb3ZlQXR0cihcInJlcXVpcmVkXCIpO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuICB9XHJcblxyXG4gIHVwZGF0ZVZpZXcoZGF0YSwgLi4uYXJncykge1xyXG4gICAgc3VwZXIudXBkYXRlVmlldyhkYXRhLCAuLi5hcmdzKTtcclxuICAgIHRoaXMucmVmcmVzaFByb2R1Y3RNZXRhZGF0YSgpO1xyXG4gICAgdGhpcy50b2dnbGVSZW5ld2luZ0RhdGFQbGFuRmllbGRzKCk7XHJcbiAgICB0aGlzLnJlbmRlcklubGluZU9wdGlvblRvb2x0aXBzKCk7XHJcblxyXG4gICAgdGhpcy51cGRhdGVTYWxlUGVyY2VudChkYXRhKTtcclxuICAgIHRoaXMudXBkYXRlU2hpcHBpbmdDb3VudGRvd24oZGF0YSk7XHJcblxyXG4gICAgaWYgKHRoaXMuZW5hYmxlTW9kaWZpZXJzTW9kYWwpIHtcclxuICAgICAgdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLW9wZW5dXCIpLnByb3AoXCJkaXNhYmxlZFwiLCAhZGF0YT8ucHVyY2hhc2FibGUpO1xyXG5cclxuICAgICAgaWYgKHRoaXMuJHNjb3BlLmZpbmQoXCJbZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWxdXCIpLmhhc0NsYXNzKFwiaXMtb3BlblwiKSkge1xyXG4gICAgICAgIGlmICghdGhpcy5tYW51YWxVcGRhdGVNb2RpZmllcnNWaWV3KSB7XHJcbiAgICAgICAgICB0aGlzLnVwZGF0ZU1vZGlmaWVyc1ZpZXcoKTtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgY29uc3QgJGZvcm0gPSB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtY2FydC1pdGVtLWFkZF1cIik7XHJcbiAgICAgICAgICBjb25zdCAkcHJvZHVjdE9wdGlvbnNFbCA9ICRmb3JtLmZpbmQoXCJbZGF0YS1wcm9kdWN0LW9wdGlvbi1jaGFuZ2VdXCIpO1xyXG4gICAgICAgICAgY29uc3QgJG1vZGlmaWVyc01vZGFsT3B0aW9ucyA9ICRwcm9kdWN0T3B0aW9uc0VsLmZpbmQoXCJbZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtb3B0aW9uc11cIik7XHJcbiAgICAgICAgICBjb25zdCAkbW9kaWZpZXJzTW9kYWxTdWJ0b3RhbCA9ICRwcm9kdWN0T3B0aW9uc0VsLmZpbmQoXCJbZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtZm9vdGVyLXN1YnRvdGFsXVwiKTtcclxuICAgICAgICAgIGNvbnN0IGZvcm1EYXRhID0gbmV3IEZvcm1EYXRhKCRmb3JtWzBdKTtcclxuICAgICAgICAgIGNvbnN0IHNob3dPcHRpb25JZHMgPSB0aGlzLnN0YWNrZWRTaG93T3B0aW9uSWRzLnNsaWNlKC0xKVswXTtcclxuICAgICAgICAgIGNvbnN0IG5vbmVTYWxlcyA9IHRoaXMuY3VzdG9tRmllbGROb25lU2FsZXM7XHJcbiAgICAgICAgICBjb25zdCB0b29sdGlwcyA9IHt9O1xyXG5cclxuICAgICAgICAgIHRoaXMucHJvZHVjdE9wdGlvbnNcclxuICAgICAgICAgICAgLmZpbHRlcigoeyBpZCB9KSA9PiBzaG93T3B0aW9uSWRzLmluY2x1ZGVzKGlkKSlcclxuICAgICAgICAgICAgLmZvckVhY2goKG9wdGlvbikgPT4ge1xyXG4gICAgICAgICAgICAgIGNvbnN0IG9wdGlvblRvb2x0aXBzID0gdGhpcy5yZXNvbHZlT3B0aW9uVG9vbHRpcHMob3B0aW9uKTtcclxuICAgICAgICAgICAgICBpZiAob3B0aW9uVG9vbHRpcHMpIHtcclxuICAgICAgICAgICAgICAgIHRvb2x0aXBzW29wdGlvbi5pZF0gPSBvcHRpb25Ub29sdGlwcztcclxuICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgdGhpcy5zaG93T3B0aW9uVG9vbHRpcHMoJG1vZGlmaWVyc01vZGFsT3B0aW9ucywgJHByb2R1Y3RPcHRpb25zRWwuZmluZChcIltkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC10aXRsZV1cIiksIHRvb2x0aXBzLCB7fSwgc2hvd09wdGlvbklkcyk7XHJcblxyXG4gICAgICAgICAgdGhpcy5zaG93T3B0aW9uUHJpY2VzKCRtb2RpZmllcnNNb2RhbE9wdGlvbnMsICRtb2RpZmllcnNNb2RhbFN1YnRvdGFsLCBzaG93T3B0aW9uSWRzLCBmb3JtRGF0YSwgbm9uZVNhbGVzLCB0cnVlKTtcclxuICAgICAgICAgIHRoaXMudXBkYXRlTW9kaWZpZXJzU3VidG90YWwoZGF0YSk7XHJcbiAgICAgICAgfVxyXG4gICAgICB9XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICB1cGRhdGVTYWxlUGVyY2VudChkYXRhKSB7XHJcbiAgICBjb25zdCAkZGl2ID0gdGhpcy4kc2NvcGUuZmluZChcIi5wcmljZS1zZWN0aW9uLS1zYWxlUGVyY2VudFwiKTtcclxuICAgIGNvbnN0ICRzcGFuID0gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLXByb2R1Y3QtcHJpY2Utc2FsZS1wZXJjZW50XVwiKTtcclxuICAgIGxldCBzYWxlUGVyY2VudCA9IDA7XHJcblxyXG4gICAgaWYgKGRhdGE/LnByaWNlPy53aXRob3V0X3RheD8udmFsdWUpIHtcclxuICAgICAgaWYgKGRhdGE/LnByaWNlPy5ycnBfd2l0aG91dF90YXg/LnZhbHVlID4gMCkge1xyXG4gICAgICAgIHNhbGVQZXJjZW50ID0gTWF0aC5yb3VuZCgoMSAtIGRhdGEucHJpY2Uud2l0aG91dF90YXgudmFsdWUgLyBkYXRhLnByaWNlLnJycF93aXRob3V0X3RheC52YWx1ZSkgKiAxMDApO1xyXG4gICAgICB9IGVsc2UgaWYgKGRhdGE/LnByaWNlPy5ub25fc2FsZV9wcmljZV93aXRob3V0X3RheD8udmFsdWUgPiAwKSB7XHJcbiAgICAgICAgc2FsZVBlcmNlbnQgPSBNYXRoLnJvdW5kKCgxIC0gZGF0YS5wcmljZS53aXRob3V0X3RheC52YWx1ZSAvIGRhdGEucHJpY2Uubm9uX3NhbGVfcHJpY2Vfd2l0aG91dF90YXgudmFsdWUpICogMTAwKTtcclxuICAgICAgfVxyXG4gICAgfSBlbHNlIGlmIChkYXRhPy5wcmljZT8ud2l0aF90YXg/LnZhbHVlKSB7XHJcbiAgICAgIGlmIChkYXRhPy5wcmljZT8ucnJwX3dpdGhfdGF4Py52YWx1ZSA+IDApIHtcclxuICAgICAgICBzYWxlUGVyY2VudCA9IE1hdGgucm91bmQoKDEgLSBkYXRhLnByaWNlLndpdGhfdGF4LnZhbHVlIC8gZGF0YS5wcmljZS5ycnBfd2l0aF90YXgudmFsdWUpICogMTAwKTtcclxuICAgICAgfSBlbHNlIGlmIChkYXRhPy5wcmljZT8ubm9uX3NhbGVfcHJpY2Vfd2l0aF90YXg/LnZhbHVlID4gMCkge1xyXG4gICAgICAgIHNhbGVQZXJjZW50ID0gTWF0aC5yb3VuZCgoMSAtIGRhdGEucHJpY2Uud2l0aF90YXgudmFsdWUgLyBkYXRhLnByaWNlLm5vbl9zYWxlX3ByaWNlX3dpdGhfdGF4LnZhbHVlKSAqIDEwMCk7XHJcbiAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBpZiAoc2FsZVBlcmNlbnQgPiAwKSB7XHJcbiAgICAgICRzcGFuLnRleHQoYC0ke3NhbGVQZXJjZW50fSVgKTtcclxuICAgICAgJGRpdi5zaG93KCk7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICAkc3Bhbi50ZXh0KFwiXCIpO1xyXG4gICAgICAkZGl2LmhpZGUoKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIHVwZGF0ZVNoaXBwaW5nQ291bnRkb3duKGRhdGEpIHtcclxuICAgIGNvbnN0ICRzaGlwcGluZ0NvdW50ZG93biA9IHRoaXMuJHNjb3BlLmZpbmQoXCJbZGF0YS1wYXBhdGhlbWVzLXNoaXBwaW5nLWNvdW50ZG93bl1cIik7XHJcblxyXG4gICAgaWYgKCRzaGlwcGluZ0NvdW50ZG93bi5pcyhcIjpoaWRkZW5cIikgJiYgZGF0YT8ucHVyY2hhc2FibGUpIHtcclxuICAgICAgJHNoaXBwaW5nQ291bnRkb3duLmNzcyhcInN0eWxlXCIsIFwiZmxleFwiKTtcclxuICAgIH0gZWxzZSBpZiAoJHNoaXBwaW5nQ291bnRkb3duLmlzKFwiOnZpc2libGVcIikgJiYgIWRhdGE/LnB1cmNoYXNhYmxlKSB7XHJcbiAgICAgICRzaGlwcGluZ0NvdW50ZG93bi5oaWRlKCk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICB1cGRhdGVDYXJ0Q29udGVudCguLi5hcmdzKSB7XHJcbiAgICAvLyBjbG9zZSBtb2RpZmllcnMgbW9kYWwgYWZ0ZXIgYWRkZWQgcHJvZHVjdCB0byBjYXJ0XHJcbiAgICBpZiAodGhpcy5lbmFibGVNb2RpZmllcnNNb2RhbCkge1xyXG4gICAgICB0aGlzLmNsb3NlTW9kaWZpZXJzTW9kYWwoKTtcclxuICAgICAgaWYgKHRoaXMucHJldmlld01vZGFsKSB7XHJcbiAgICAgICAgdGhpcy5wcmV2aWV3TW9kYWwuJHByZU1vZGFsRm9jdXNlZEVsID0gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLW9wZW5dXCIpO1xyXG4gICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgc3VwZXIudXBkYXRlQ2FydENvbnRlbnQoLi4uYXJncyk7XHJcbiAgfVxyXG5cclxuICBzaG93UHJvZHVjdEltYWdlKGltYWdlLCAuLi5hcmdzKSB7XHJcbiAgICBzdXBlci5zaG93UHJvZHVjdEltYWdlKGltYWdlLCAuLi5hcmdzKTtcclxuXHJcbiAgICBjb25zdCAkbW9kaWZpZXJzTW9kYWxJbWcgPSB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLWltZ11cIik7XHJcbiAgICBjb25zdCB7IG1haW5JbWFnZVVybCwgem9vbUltYWdlVXJsLCBtYWluSW1hZ2VTcmNzZXQgfSA9IHRoaXMuaW1hZ2VHYWxsZXJ5LmN1cnJlbnRJbWFnZTtcclxuXHJcbiAgICBpZiAobWFpbkltYWdlVXJsICYmIG1haW5JbWFnZVVybCAhPT0gJG1vZGlmaWVyc01vZGFsSW1nLmF0dHIoXCJzcmNcIikpIHtcclxuICAgICAgJG1vZGlmaWVyc01vZGFsSW1nLmF0dHIoXCJzcmNcIiwgbWFpbkltYWdlVXJsKS5hdHRyKFwic3Jjc2V0XCIsIG1haW5JbWFnZVNyY3NldCkuYXR0cihcImRhdGEtc3Jjc2V0XCIsIG1haW5JbWFnZVNyY3NldCkuYXR0cihcImRhdGEtem9vbS1pbWFnZVwiLCB6b29tSW1hZ2VVcmwpO1xyXG5cclxuICAgICAgLy8gdXBkYXRlIG1haW4gaW1hZ2UgaW4gcXVpY2stdmlldyBvbiBtb2JpbGVcclxuICAgICAgdGhpcy4kc2NvcGVcclxuICAgICAgICAuZmluZChcIltkYXRhLW1haW4taW1hZ2VdXCIpXHJcbiAgICAgICAgLmZpbHRlcigoX2ksIGVsKSA9PiAkKGVsKS5jbG9zZXN0KFwiW2RhdGEtaW1hZ2UtZ2FsbGVyeV1cIikubGVuZ3RoID09PSAwKVxyXG4gICAgICAgIC5hdHRyKFwic3JjXCIsIG1haW5JbWFnZVVybClcclxuICAgICAgICAuYXR0cihcInNyY3NldFwiLCBtYWluSW1hZ2VTcmNzZXQpXHJcbiAgICAgICAgLmF0dHIoXCJkYXRhLXNyY3NldFwiLCBtYWluSW1hZ2VTcmNzZXQpO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogRm9ybWF0IHByaWNlIHdpdGggY3VycmVuY3kgc3ltYm9sIGFuZCBkZWNpbWFsIHBsYWNlc1xyXG4gICAqXHJcbiAgICogQHBhcmFtIHtudW1iZXJ9IHZhbHVlXHJcbiAgICogQHBhcmFtIHtib29sZWFufSBwbHVzU3ltYm9sIHdoZXRoZXIgdG8gc2hvdyBwbHVzIHN5bWJvbCBmb3IgcG9zaXRpdmUgdmFsdWVcclxuICAgKiBAcmV0dXJucyB7c3RyaW5nfVxyXG4gICAqL1xyXG4gIGZvcm1hdFByaWNlKHZhbHVlLCBwbHVzU3ltYm9sID0gZmFsc2UpIHtcclxuICAgIGNvbnN0IGRpc3BsYXkgPSBjYWNoZWRTZXR0aW5nc1xyXG4gICAgICA/IHtcclxuICAgICAgICAgIGN1cnJlbmN5X3Rva2VuOiBjYWNoZWRTZXR0aW5ncy5jdXJyZW5jeS5kaXNwbGF5LnN5bWJvbCxcclxuICAgICAgICAgIGN1cnJlbmN5X2xvY2F0aW9uOiBjYWNoZWRTZXR0aW5ncy5jdXJyZW5jeS5kaXNwbGF5LnN5bWJvbFBsYWNlbWVudCxcclxuICAgICAgICAgIGRlY2ltYWxfdG9rZW46IGNhY2hlZFNldHRpbmdzLmN1cnJlbmN5LmRpc3BsYXkuZGVjaW1hbFRva2VuLFxyXG4gICAgICAgICAgZGVjaW1hbF9wbGFjZXM6IGNhY2hlZFNldHRpbmdzLmN1cnJlbmN5LmRpc3BsYXkuZGVjaW1hbFBsYWNlcyxcclxuICAgICAgICAgIHRob3VzYW5kc190b2tlbjogY2FjaGVkU2V0dGluZ3MuY3VycmVuY3kuZGlzcGxheS50aG91c2FuZHNUb2tlbixcclxuICAgICAgICB9XHJcbiAgICAgIDoge307XHJcblxyXG4gICAgaWYgKHZhbHVlIDwgMCkge1xyXG4gICAgICBjb25zdCBmb3JtYXR0ZWQgPSBjdXJyZW5jeUZvcm1hdCgtdmFsdWUsIGRpc3BsYXkpO1xyXG4gICAgICByZXR1cm4gcGx1c1N5bWJvbCA/IGAtJHtmb3JtYXR0ZWR9YCA6IGZvcm1hdHRlZDtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBmb3JtYXR0ZWQgPSBjdXJyZW5jeUZvcm1hdCh2YWx1ZSwgZGlzcGxheSk7XHJcbiAgICByZXR1cm4gcGx1c1N5bWJvbCA/IGArJHtmb3JtYXR0ZWR9YCA6IGZvcm1hdHRlZDtcclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIEZpbmQgb3B0aW9uIHZhbHVlIGJ5IG9wdGlvbiBuYW1lIGFuZCB2YWx1ZSBuYW1lXHJcbiAgICpcclxuICAgKiBAcGFyYW0ge3N0cmluZ30gb3B0aW9uTmFtZSBvcHRpb24gZGlzcGxheSBuYW1lXHJcbiAgICogQHBhcmFtIHtzdHJpbmd9IHZhbHVlTmFtZSB2YWx1ZSBsYWJlbFxyXG4gICAqIEByZXR1cm5zIHtbbnVtYmVyLCBudW1iZXJdfSBvcHRpb25JZCwgdmFsdWVJZFxyXG4gICAqL1xyXG4gIGZpbmRPcHRpb25WYWx1ZShvcHRpb25OYW1lLCB2YWx1ZU5hbWUpIHtcclxuICAgIGNvbnN0IGhpZGVJZk9wdGlvbiA9IHRoaXMucHJvZHVjdE9wdGlvbnMuZmluZChcclxuICAgICAgKHsgZGlzcGxheV9uYW1lIH0pID0+XHJcbiAgICAgICAgZGlzcGxheV9uYW1lXHJcbiAgICAgICAgICAucmVwbGFjZShcIi86Oy9nXCIsIFwiXCIpXHJcbiAgICAgICAgICAucmVwbGFjZSgvXFxzezIsfS9nLCBcIiBcIilcclxuICAgICAgICAgIC50b0xvd2VyQ2FzZSgpID09PSBvcHRpb25OYW1lLnRvTG93ZXJDYXNlKCksXHJcbiAgICApO1xyXG4gICAgY29uc3QgdmFsdWUgPSBoaWRlSWZPcHRpb24/LnZhbHVlcz8uZmluZChcclxuICAgICAgKHsgbGFiZWwgfSkgPT5cclxuICAgICAgICBsYWJlbFxyXG4gICAgICAgICAgLnJlcGxhY2UoXCIvOjsvZ1wiLCBcIlwiKVxyXG4gICAgICAgICAgLnJlcGxhY2UoL1xcc3syLH0vZywgXCIgXCIpXHJcbiAgICAgICAgICAudG9Mb3dlckNhc2UoKSA9PT0gdmFsdWVOYW1lLnRvTG93ZXJDYXNlKCksXHJcbiAgICApO1xyXG4gICAgY29uc3Qgb3B0aW9uSWQgPSBoaWRlSWZPcHRpb24/LmlkO1xyXG4gICAgY29uc3QgdmFsdWVJZCA9IHZhbHVlPy5pZDtcclxuICAgIHJldHVybiBbb3B0aW9uSWQsIHZhbHVlSWRdO1xyXG4gIH1cclxuXHJcbiAgY3JlYXRlTW9kaWZpZXJzTW9kYWwoKSB7XHJcbiAgICBjb25zdCB6b29tSW1hZ2VVcmwgPSB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtaW1hZ2UtZ2FsbGVyeS1tYWluXVwiKS5hdHRyKFwiZGF0YS16b29tLWltYWdlXCIpO1xyXG4gICAgY29uc3QgbWFpbkltYWdlVXJsID0gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLW1haW4taW1hZ2VdXCIpLmF0dHIoXCJzcmNcIik7XHJcbiAgICBjb25zdCBtYWluSW1hZ2VTcmNzZXQgPSB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtbWFpbi1pbWFnZV1cIikuYXR0cihcImRhdGEtc3Jjc2V0XCIpO1xyXG4gICAgY29uc3QgJGZvcm0gPSB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtY2FydC1pdGVtLWFkZF1cIik7XHJcbiAgICBjb25zdCAkYXR0cmlidXRlTWVzc2FnZVdyYXBwZXIgPSB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtZXlldmEtcHJvZHVjdC1hdHRyaWJ1dGVzLW1lc3NhZ2VdXCIpO1xyXG4gICAgY29uc3QgJGFkZFRvQ2FydFdyYXBwZXIgPSAkZm9ybS5maW5kKFwiW2RhdGEtZXlldmEtYWRkLXRvLWNhcnQtd3JhcHBlcl1cIik7XHJcbiAgICBjb25zdCAkY2hvb3NlT3B0aW9uc0J0biA9ICRmb3JtLmZpbmQoXCJbZGF0YS1leWV2YS1wcm9kdWN0LW9wdGlvbi1vcGVuXVwiKTtcclxuICAgIGNvbnN0ICRwcm9kdWN0T3B0aW9uc0VsID0gJGZvcm0uZmluZChcIltkYXRhLXByb2R1Y3Qtb3B0aW9uLWNoYW5nZV1cIik7XHJcbiAgICBjb25zdCAkbW9kaWZpZXJzTW9kYWwgPSAkKFxyXG4gICAgICBtdXN0YWNoZS5yZW5kZXIoXHJcbiAgICAgICAgdGhpcy5tb2RpZmllcnNNb2RhbFRlbXBsYXRlLFxyXG4gICAgICAgIHtcclxuICAgICAgICAgIHR4dENvbnRpbnVlOiB0aGlzLmNvbnRleHQudHh0Q29udGludWUsXHJcbiAgICAgICAgICBwcm9kdWN0VGl0bGU6IHRoaXMuJHNjb3BlLmZpbmQoXCJbZGF0YS1leWV2YS1wcm9kdWN0LXRpdGxlXVwiKS5odG1sKCksXHJcbiAgICAgICAgICBtYWluSW1hZ2VVcmw6IHRoaXMuaW1hZ2VHYWxsZXJ5LmN1cnJlbnRJbWFnZS5tYWluSW1hZ2VVcmwgfHwgbWFpbkltYWdlVXJsLFxyXG4gICAgICAgICAgem9vbUltYWdlVXJsOiB0aGlzLmltYWdlR2FsbGVyeS5jdXJyZW50SW1hZ2Uuem9vbUltYWdlVXJsIHx8IHpvb21JbWFnZVVybCxcclxuICAgICAgICAgIG1haW5JbWFnZVNyY3NldDogdGhpcy5pbWFnZUdhbGxlcnkuY3VycmVudEltYWdlLm1haW5JbWFnZVNyY3NldCB8fCBtYWluSW1hZ2VTcmNzZXQsXHJcbiAgICAgICAgfSxcclxuICAgICAgICBudWxsLFxyXG4gICAgICAgIFtcIjwlXCIsIFwiJT5cIl0sXHJcbiAgICAgICksXHJcbiAgICApLmFwcGVuZFRvKCRwcm9kdWN0T3B0aW9uc0VsKTtcclxuICAgIGNvbnN0ICRtb2RpZmllcnNNb2RhbE9wdGlvbnMgPSAkbW9kaWZpZXJzTW9kYWwuZmluZChcIltkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC1vcHRpb25zXVwiKTtcclxuICAgIGNvbnN0ICRtb2RpZmllcnNNb2RhbENvbXBsZXRlID0gJG1vZGlmaWVyc01vZGFsLmZpbmQoXCJbZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtY29tcGxldGVdXCIpO1xyXG4gICAgY29uc3QgJG1vZGlmaWVyc01vZGFsQ2xvc2UgPSAkbW9kaWZpZXJzTW9kYWwuZmluZChcIltkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC1jbG9zZV1cIik7XHJcbiAgICBjb25zdCAkbW9kaWZpZXJzTW9kYWxDb250aW51ZSA9ICRtb2RpZmllcnNNb2RhbC5maW5kKFwiW2RhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLWNvbnRpbnVlXVwiKTtcclxuICAgIGNvbnN0ICRtb2RpZmllcnNNb2RhbEJhY2sgPSAkbW9kaWZpZXJzTW9kYWwuZmluZChcIltkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC1iYWNrXVwiKTtcclxuXHJcbiAgICAvLyBtb3ZlIG1vZGlmaWVyIG9wdGlvbnMgdG8gdGhlIG1vZGFsXHJcbiAgICAkcHJvZHVjdE9wdGlvbnNFbC5maW5kKCdbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS1zdGF0ZT1cIm1vZGlmaWVyXCJdJykuYXBwZW5kVG8oJG1vZGlmaWVyc01vZGFsT3B0aW9ucyk7XHJcblxyXG4gICAgLy8gbW92ZSBhZGQgdG8gY2FydCAmIHF0eSBib3ggdG8gdGhlIG1vZGFsXHJcbiAgICAkbW9kaWZpZXJzTW9kYWxDb21wbGV0ZS5hcHBlbmQoJGFkZFRvQ2FydFdyYXBwZXIpO1xyXG5cclxuICAgIC8vIGNsb25lIHB1cmNoYXNhYmxlIG1lc3NhZ2VcclxuICAgICRhZGRUb0NhcnRXcmFwcGVyLmZpbmQoXCIucHJvZHVjdEF0dHJpYnV0ZXMtbWVzc2FnZVwiKS5jbG9uZSgpLmFwcGVuZFRvKCRhdHRyaWJ1dGVNZXNzYWdlV3JhcHBlcik7XHJcblxyXG4gICAgJG1vZGlmaWVyc01vZGFsQ2xvc2Uub24oXCJjbGlja1wiLCAoZXZlbnQpID0+IHtcclxuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuICAgICAgdGhpcy5jbG9zZU1vZGlmaWVyc01vZGFsKCk7XHJcbiAgICB9KTtcclxuXHJcbiAgICAkbW9kaWZpZXJzTW9kYWxCYWNrLm9uKFwiY2xpY2tcIiwgKGV2ZW50KSA9PiB7XHJcbiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICAgIHRoaXMuZ29CYWNrU3RlcCgpO1xyXG4gICAgfSk7XHJcblxyXG4gICAgJG1vZGlmaWVyc01vZGFsQ29udGludWUub24oXCJjbGlja1wiLCAoZXZlbnQpID0+IHtcclxuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuXHJcbiAgICAgIC8vIHN0b3AgYW5kIHJlcG9ydCBpbnZhbGlkIGlucHV0cyBpZiBhbnlcclxuICAgICAgY29uc3Qgc2hvd09wdGlvbklkcyA9IHRoaXMuc3RhY2tlZFNob3dPcHRpb25JZHMuc2xpY2UoLTEpWzBdIHx8IFtdO1xyXG4gICAgICBjb25zdCBpbnZhbGlkSW5wdXRzID0gc2hvd09wdGlvbklkcy5yZWR1Y2UoXHJcbiAgICAgICAgKF9pbnZhbGlkSW5wdXRzLCBvcHRpb25JZCkgPT4gW1xyXG4gICAgICAgICAgLi4uX2ludmFsaWRJbnB1dHMsXHJcbiAgICAgICAgICAuLi4kbW9kaWZpZXJzTW9kYWxPcHRpb25zXHJcbiAgICAgICAgICAgIC5maW5kKGBbbmFtZT1cImF0dHJpYnV0ZVske29wdGlvbklkfV1cIl0sIFtuYW1lPVwiYXR0cmlidXRlWyR7b3B0aW9uSWR9XVtkYXldXCJdLCBbbmFtZT1cImF0dHJpYnV0ZVske29wdGlvbklkfV1bbW9udGhdXCJdLCBbbmFtZT1cImF0dHJpYnV0ZVske29wdGlvbklkfV1beWVhcl1cIl1gKVxyXG4gICAgICAgICAgICAuZ2V0KClcclxuICAgICAgICAgICAgLmZpbHRlcigoZWwpID0+ICFlbC5jaGVja1ZhbGlkaXR5KCkpLFxyXG4gICAgICAgIF0sXHJcbiAgICAgICAgW10sXHJcbiAgICAgICk7XHJcblxyXG4gICAgICBpZiAoaW52YWxpZElucHV0cy5sZW5ndGggPiAwKSB7XHJcbiAgICAgICAgcmV0dXJuIGludmFsaWRJbnB1dHNbMF0ucmVwb3J0VmFsaWRpdHkoKTtcclxuICAgICAgfVxyXG5cclxuICAgICAgLy8gYXV0byBzZWxlY3QgdGhlICdub25lJyBvcHRpb24gaWYgbm8gcmFkaW8gb3B0aW9uIG9yIG5vIHByb2R1Y3QgcGljayBsaXN0IG9wdGlvbiBpcyBzZWxlY3RlZFxyXG4gICAgICBzaG93T3B0aW9uSWRzLmZvckVhY2goKG9wdGlvbklkKSA9PiB7XHJcbiAgICAgICAgY29uc3QgJHJhZGlvcyA9ICRtb2RpZmllcnNNb2RhbE9wdGlvbnMuZmluZChgaW5wdXRbdHlwZT1cInJhZGlvXCJdW25hbWU9XCJhdHRyaWJ1dGVbJHtvcHRpb25JZH1dXCJdYCk7XHJcbiAgICAgICAgaWYgKCRyYWRpb3MubGVuZ3RoID4gMCAmJiAkcmFkaW9zLmZpbHRlcihcIjpjaGVja2VkXCIpLmxlbmd0aCA9PT0gMCkge1xyXG4gICAgICAgICAgJHJhZGlvcy5maWx0ZXIoJ1t2YWx1ZT1cIlwiXSwgW3ZhbHVlPVwiMFwiXScpLnByb3AoXCJjaGVja2VkXCIsIHRydWUpO1xyXG4gICAgICAgIH1cclxuICAgICAgfSk7XHJcblxyXG4gICAgICAvLyBhZnRlciBjbGlja2luZyBjb250aW51ZSBidXR0b24sIHVwZGF0ZSB0aGUgbW9kaWZpZXJzIHZpZXcgYXV0b21hdGljYWxseVxyXG4gICAgICB0aGlzLm1hbnVhbFVwZGF0ZU1vZGlmaWVyc1ZpZXcgPSBmYWxzZTtcclxuICAgICAgdGhpcy51cGRhdGVNb2RpZmllcnNWaWV3KCk7XHJcbiAgICB9KTtcclxuXHJcbiAgICAkY2hvb3NlT3B0aW9uc0J0bi5vbihcImNsaWNrXCIsIChldmVudCkgPT4ge1xyXG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xyXG5cclxuICAgICAgLy8gcmVxdWlyZSBzZWxlY3RpbmcgdmFyaWFudCBvcHRpb25zIGJlZm9yZSBvcGVuaW5nIHRoZSBtb2RhbFxyXG4gICAgICBpZiAodGhpcy52YWxpZGF0ZVZhcmlhbnRPcHRpb25zKCkpIHtcclxuICAgICAgICB0aGlzLmluaXRNb2RpZmllcnNWaWV3KCk7XHJcbiAgICAgICAgdGhpcy5vcGVuTW9kaWZpZXJzTW9kYWwoKTtcclxuICAgICAgfVxyXG4gICAgfSk7XHJcbiAgfVxyXG5cclxuICBvcGVuTW9kaWZpZXJzTW9kYWwoKSB7XHJcbiAgICB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsXVwiKS5hZGRDbGFzcyhcImlzLW9wZW5cIikuYmVmb3JlKHRoaXMubW9kaWZpZXJzTW9kYWxPdmVybGF5VGVtcGxhdGUpO1xyXG4gIH1cclxuXHJcbiAgY2xvc2VNb2RpZmllcnNNb2RhbCgpIHtcclxuICAgIHRoaXMuJHNjb3BlLmZpbmQoXCJbZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWxdXCIpLnJlbW92ZUNsYXNzKFwiaXMtb3BlblwiKTtcclxuICAgIHRoaXMuJHNjb3BlLmZpbmQoXCJbZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtb3ZlcmxheV1cIikucmVtb3ZlKCk7XHJcbiAgfVxyXG5cclxuICBpbml0TW9kaWZpZXJzVmlldygpIHtcclxuICAgIGNvbnN0ICRmb3JtID0gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLWNhcnQtaXRlbS1hZGRdXCIpO1xyXG4gICAgY29uc3QgJHByb2R1Y3RPcHRpb25zRWwgPSAkZm9ybS5maW5kKFwiW2RhdGEtcHJvZHVjdC1vcHRpb24tY2hhbmdlXVwiKTtcclxuICAgIGNvbnN0ICRtb2RpZmllcnNNb2RhbE9wdGlvbnMgPSAkcHJvZHVjdE9wdGlvbnNFbC5maW5kKFwiW2RhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLW9wdGlvbnNdXCIpO1xyXG5cclxuICAgICRtb2RpZmllcnNNb2RhbE9wdGlvbnMuZmluZChcImlucHV0LCBzZWxlY3QsIHRleHRhcmVhXCIpLm5vdCgnW3R5cGU9XCJjaGVja2JveFwiXSwgW3R5cGU9XCJyYWRpb1wiXSwgW3R5cGU9XCJmaWxlXCJdJykuZmlsdGVyKCdbbmFtZV49XCJhdHRyaWJ1dGVcIl0nKS52YWwoXCJcIik7XHJcblxyXG4gICAgJG1vZGlmaWVyc01vZGFsT3B0aW9ucy5maW5kKCdpbnB1dFt0eXBlPVwiY2hlY2tib3hcIl0sIGlucHV0W3R5cGU9XCJyYWRpb1wiXScpLmZpbHRlcignW25hbWVePVwiYXR0cmlidXRlXCJdJykucHJvcChcImNoZWNrZWRcIiwgZmFsc2UpO1xyXG5cclxuICAgIC8vIGZsYWcgYW55IGlucHV0L3NlbGVjdCBpcyBub3Qgc2hvd24geWV0IHNvIHRoYXQgdGhlIGNvbnRpbnVlIGJ1dHRvbiBpcyBzaG93blxyXG4gICAgJG1vZGlmaWVyc01vZGFsT3B0aW9ucy5maW5kKCdbbmFtZV49XCJhdHRyaWJ1dGVcIl0nKS5yZW1vdmVBdHRyKFwiZGF0YS1maWVsZC1zaG93blwiKTtcclxuXHJcbiAgICAvLyByZXNldCBtb2RhbCB0byB1cGRhdGUgdGhpcyB2aWV3IGF1dG9tYXRpY2FsbHkgd2hlbiBvcHRpb24gaXMgc2VsZWN0ZWRcclxuICAgIHRoaXMubWFudWFsVXBkYXRlTW9kaWZpZXJzVmlldyA9IGZhbHNlO1xyXG5cclxuICAgIC8qKlxyXG4gICAgICogQ29udGFpbnMgYWxsIG9wdGlvbiBpZHMgdGhhdCBhcmUgc2hvd24gaW4gZWFjaCBzdGVwXHJcbiAgICAgKiBAdHlwZSB7bnVtYmVyW11bXX1cclxuICAgICAqL1xyXG4gICAgLy8gcmVzZXQgdGhlIHNob3duIG9wdGlvbiBpZHMgaW4gYWxsIHN0ZXBzXHJcbiAgICB0aGlzLnN0YWNrZWRTaG93T3B0aW9uSWRzID0gW107XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBOb24tc2FsZSBwcmljZXMgZm9yIG9wdGlvbiB2YWx1ZXMuXHJcbiAgICAgKiBQdWxsaW5nIGZyb20gY3VzdG9tIGZpZWxkcyBgX19Abm9uc2FsZSBwcmljZSA9IG9wdGlvbiBuYW1lOiBvcHRpb24gdmFsdWVbOyBvcHRpb24gbmFtZTogb3B0aW9uIHZhbHVlOyAuLi5dYC5cclxuICAgICAqIFBvcHVsYXRlZCBpbiBgdXBkYXRlTW9kaWZpZXJzVmlldygpYC5cclxuICAgICAqIEB0eXBlIHt7IFtvcHRpb25JZDogbnVtYmVyXTogeyBbdmFsdWVJZDogbnVtYmVyXTogbnVtYmVyIH0gfX1cclxuICAgICAqL1xyXG4gICAgdGhpcy5jdXN0b21GaWVsZE5vbmVTYWxlcyA9IHt9O1xyXG5cclxuICAgIC8vIHVwZGF0ZSBtb2RpZmllcnMgbW9kYWwgYXNhcCBzbyB0aGF0IG5vdCBhbGwgb3B0aW9ucyBhcmUgZGlzcGxheWVkXHJcbiAgICB0aGlzLnVwZGF0ZU1vZGlmaWVyc1ZpZXcoeyBpZ25vcmVBUElDYWxsOiB0cnVlIH0pO1xyXG5cclxuICAgICRwcm9kdWN0T3B0aW9uc0VsLnRyaWdnZXIoXCJjaGFuZ2VcIik7XHJcbiAgfVxyXG5cclxuICBhc3luYyB1cGRhdGVNb2RpZmllcnNWaWV3KHsgaWdub3JlQVBJQ2FsbCA9IGZhbHNlIH0gPSB7fSkge1xyXG4gICAgY29uc3QgJGZvcm0gPSB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtY2FydC1pdGVtLWFkZF1cIik7XHJcbiAgICBjb25zdCAkcHJvZHVjdE9wdGlvbnNFbCA9ICRmb3JtLmZpbmQoXCJbZGF0YS1wcm9kdWN0LW9wdGlvbi1jaGFuZ2VdXCIpO1xyXG4gICAgY29uc3QgJG1vZGlmaWVyc01vZGFsQmFjayA9ICRwcm9kdWN0T3B0aW9uc0VsLmZpbmQoXCJbZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtYmFja11cIik7XHJcbiAgICBjb25zdCAkbW9kaWZpZXJzTW9kYWxPcHRpb25zID0gJHByb2R1Y3RPcHRpb25zRWwuZmluZChcIltkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC1vcHRpb25zXVwiKTtcclxuICAgIGNvbnN0ICRtb2RpZmllcnNNb2RhbFN1bW1hcnkgPSAkcHJvZHVjdE9wdGlvbnNFbC5maW5kKFwiW2RhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLXN1bW1hcnldXCIpLmVtcHR5KCk7XHJcbiAgICBjb25zdCAkbW9kaWZpZXJzTW9kYWxUaXRsZSA9ICRwcm9kdWN0T3B0aW9uc0VsLmZpbmQoXCJbZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtdGl0bGVdXCIpLmVtcHR5KCk7XHJcbiAgICBjb25zdCAkbW9kaWZpZXJzTW9kYWxGb290ZXIgPSAkcHJvZHVjdE9wdGlvbnNFbC5maW5kKFwiW2RhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLWZvb3Rlcl1cIik7XHJcbiAgICBjb25zdCAkbW9kaWZpZXJzTW9kYWxDb250aW51ZSA9ICRwcm9kdWN0T3B0aW9uc0VsLmZpbmQoXCJbZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtY29udGludWVdXCIpLmhpZGUoKTtcclxuICAgIGNvbnN0ICRtb2RpZmllcnNNb2RhbFN1YnRvdGFsID0gJHByb2R1Y3RPcHRpb25zRWwuZmluZChcIltkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC1mb290ZXItc3VidG90YWxdXCIpO1xyXG4gICAgY29uc3QgJGFkZFRvQ2FydFdyYXBwZXIgPSAkcHJvZHVjdE9wdGlvbnNFbC5maW5kKFwiW2RhdGEtZXlldmEtYWRkLXRvLWNhcnQtd3JhcHBlcl1cIikuaGlkZSgpO1xyXG4gICAgY29uc3QgZm9ybURhdGEgPSBuZXcgRm9ybURhdGEoJGZvcm1bMF0pO1xyXG5cclxuICAgIHRoaXMuY29uc29sZS5sb2coXCJQcm9kdWN0RGV0YWlscyAtIGZvcm1EYXRhOiBcIiwgQXJyYXkuZnJvbShmb3JtRGF0YS5lbnRyaWVzKCkpKTtcclxuXHJcbiAgICAvKipcclxuICAgICAqIEN1cnJlbnQgb3B0aW9uIGlkIHRoYXQgYXBwZWFycyBhbG9uZSB3aXRob3V0IGFueSBncm91cC5cclxuICAgICAqIEB0eXBlIHtudW1iZXJ8dW5kZWZpbmVkfVxyXG4gICAgICovXHJcbiAgICBsZXQgY3VycmVudE9wdGlvbklkO1xyXG5cclxuICAgIC8qKlxyXG4gICAgICogQ3VycmVudCBncm91cCBuYW1lIHRoYXQgdGhlIG9wdGlvbiBiZWxvbmdzIHRvLlxyXG4gICAgICogR3JvdXAgbmFtZSB0aGF0IGFwcGVhcnMgY3VzdG9tIGZpZWxkIGBfX0Bncm91cCAoZ3JvdXAgbmFtZSlgXHJcbiAgICAgKiBAdHlwZSB7c3RyaW5nfHVuZGVmaW5lZH1cclxuICAgICAqL1xyXG4gICAgbGV0IGN1cnJlbnRHcm91cE5hbWU7XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBPcHRpb24gaWRzIG9mIG9wdGlvbiBuYW1lcyBhcHBlYXIgaW4gdGhlIHZhbHVlIG9mIGN1c3RvbSBmaWVsZCBgX19AZ3JvdXBgLlxyXG4gICAgICogQGV4YW1wbGVcclxuICAgICAqICAgQ3VzdG9tIGZpZWxkOiBgX19AZ3JvdXAgU2VsZWN0IGEgcHJlc2NyaXB0aW9uIHR5cGVgID0gYHByZXNjcmlwdGlvbiB0eXBlYFxyXG4gICAgICogQHR5cGUge0FycmF5PG51bWJlcj59XHJcbiAgICAgKi9cclxuICAgIGxldCBjdXJyZW50R3JvdXBPcHRpb25JZHMgPSBbXTtcclxuXHJcbiAgICAvKipcclxuICAgICAqIG9wdGlvbiBpZHMgc2hvdWxkIGJlIGhpZGRlblxyXG4gICAgICogQHR5cGUge251bWJlcltdfVxyXG4gICAgICovXHJcbiAgICBjb25zdCBoaWRlT3B0aW9uSWRzID0gW107XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBAdHlwZSB7QXJyYXk8e29wdGlvbklkOiBudW1iZXIsIHZhbHVlSWQ6IG51bWJlcn0+fVxyXG4gICAgICovXHJcbiAgICBjb25zdCBoaWRlT3B0aW9uVmFsdWVzID0gW107XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBUb29sdGlwcyBmb3Igb3B0aW9ucyBhbmQgb3B0aW9uIHZhbHVlcywgaW5jbHVkaW5nIGN1c3RvbSBmaWVsZCBvdmVycmlkZXMuXHJcbiAgICAgKiBAdHlwZSB7T2JqZWN0PG51bWJlciwgeyB0b29sdGlwOiBzdHJpbmcsIHZhbHVlVG9vbHRpcHM6IHsgW3ZhbHVlSWQ6IG51bWJlcl06IHN0cmluZyB9IH0+XHJcbiAgICAgKi9cclxuICAgIGNvbnN0IHRvb2x0aXBzID0ge307XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBUb29sdGlwIGhlYWRpbmdzIGZvciBvcHRpb24gdmFsdWVzIGV4dHJhY3RlZCBmcm9tIGN1c3RvbSBmaWVsZHMgYF9fQHRvb2x0aXBfaGVhZGluZyBuYW1lOnZhbHVlID0gdG9vbHRpcCBoZWFkaW5nYFxyXG4gICAgICogQHR5cGUge3sgW29wdGlvbklkOiBudW1iZXJdOiB7IFt2YWx1ZUlkOiBudW1iZXJdOiBzdHJpbmcgfSB9fVxyXG4gICAgICogQGV4YW1wbGUgeyAyOiB7IDEyMzogJ1Rvb2x0aXAgSGVhZGluZycgfSB9XHJcbiAgICAgKi9cclxuICAgIGNvbnN0IHRvb2x0aXBIZWFkaW5ncyA9IHt9O1xyXG5cclxuICAgIC8qKlxyXG4gICAgICogTm9uLXNhbGUgcHJpY2VzIGZvciBvcHRpb24gdmFsdWVzLlxyXG4gICAgICogQ2FuIGJlIG92ZXJyaWRkZW4gYnkgY3VzdG9tIGZpZWxkcyBgX19Abm9uc2FsZSBwcmljZSA9IG9wdGlvbiBuYW1lOiBvcHRpb24gdmFsdWVbOyBvcHRpb24gbmFtZTogb3B0aW9uIHZhbHVlOyAuLi5dYFxyXG4gICAgICogQHR5cGUge3sgW29wdGlvbklkOiBudW1iZXJdOiB7IFt2YWx1ZUlkOiBudW1iZXJdOiBudW1iZXIgfSB9fVxyXG4gICAgICovXHJcbiAgICBjb25zdCBub25lU2FsZXMgPSB7fTtcclxuXHJcbiAgICAvKipcclxuICAgICAqIE9wdGlvbiByZW5hbWVzIGV4dHJhY3RlZCBmcm9tIGN1c3RvbSBmaWVsZHMgYF9fQHJlbmFtZSBvcHRpb24gbmFtZSA9IG5ldyBuYW1lYFxyXG4gICAgICogQHR5cGUge3sgW29wdGlvbklkOiBudW1iZXJdOiBzdHJpbmcgfX1cclxuICAgICAqIEBleGFtcGxlIHsgMTIzOiAnTmV3IE5hbWUnLCA0NTY6ICdBbm90aGVyIE5hbWUnIH1cclxuICAgICAqL1xyXG4gICAgY29uc3Qgb3B0aW9uUmVuYW1lcyA9IHt9O1xyXG5cclxuICAgIHRoaXMucHJvZHVjdE9wdGlvbnNcclxuICAgICAgLmZpbHRlcigoeyBzdGF0ZSB9KSA9PiBzdGF0ZSA9PT0gXCJtb2RpZmllclwiKVxyXG4gICAgICAuZm9yRWFjaCgob3B0aW9uKSA9PiB7XHJcbiAgICAgICAgdGhpcy5jb25zb2xlLmxvZyhcIiVjUHJvZHVjdERldGFpbHMgLSBvcHRpb246IFwiLCBcImNvbG9yOiBjeWFuXCIsIG9wdGlvbi5kaXNwbGF5X25hbWUpO1xyXG5cclxuICAgICAgICBsZXQgaGlkZU9wdGlvbiA9IGZhbHNlO1xyXG5cclxuICAgICAgICAvKipcclxuICAgICAgICAgKiBGaXJzdCBncm91cCBuYW1lIHRoYXQgdGhlIG9wdGlvbiBiZWxvbmdzIHRvLlxyXG4gICAgICAgICAqIEdyb3VwIG5hbWUgdGhhdCBhcHBlYXJzIGN1c3RvbSBmaWVsZCBgX19AZ3JvdXAgKGdyb3VwIG5hbWUpYFxyXG4gICAgICAgICAqIEB0eXBlIHtzdHJpbmd8dW5kZWZpbmVkfVxyXG4gICAgICAgICAqL1xyXG4gICAgICAgIGxldCBncm91cE5hbWU7XHJcblxyXG4gICAgICAgIC8qKlxyXG4gICAgICAgICAqIE9wdGlvbiBpZHMgb2Ygb3B0aW9uIG5hbWVzIGFwcGVhciBpbiB0aGUgdmFsdWUgb2YgY3VzdG9tIGZpZWxkIGBfX0Bncm91cGAuXHJcbiAgICAgICAgICogQGV4YW1wbGVcclxuICAgICAgICAgKiAgIEN1c3RvbSBmaWVsZDogYF9fQGdyb3VwIFNlbGVjdCBhIHByZXNjcmlwdGlvbiB0eXBlYCA9IGBwcmVzY3JpcHRpb24gdHlwZWBcclxuICAgICAgICAgKiBAdHlwZSB7QXJyYXk8bnVtYmVyPnx1bmRlZmluZWR9XHJcbiAgICAgICAgICovXHJcbiAgICAgICAgbGV0IGdyb3VwT3B0aW9uSWRzO1xyXG5cclxuICAgICAgICAvLyBkZXRlcm1pbmUgaWYgdGhpcyBvcHRpb24gaXMgYSByYWRpbyB0eXBlIGFuZCBoYXMgJ25vbmUnIHZhbHVlIGNoZWNrZWRcclxuICAgICAgICBjb25zdCBpc05vbmVSYWRpb0NoZWNrZWQgPSAkZm9ybS5maW5kKGBpbnB1dFt0eXBlPVwicmFkaW9cIl1bbmFtZT1cImF0dHJpYnV0ZVske29wdGlvbi5pZH1dXCJdW3ZhbHVlPVwiXCJdYCkucHJvcChcImNoZWNrZWRcIik7XHJcblxyXG4gICAgICAgIC8vIGRldGVybWluZSBpZiB0aGlzIG9wdGlvbiBpcyBhIGZpbGUgdHlwZSBhbmQgYWxyZWFkeSBzaG93biBhZnRlciBtb2RhbCBzaG93blxyXG4gICAgICAgIGNvbnN0ICRmaWxlID0gJGZvcm0uZmluZChgaW5wdXRbdHlwZT1cImZpbGVcIl1bbmFtZT1cImF0dHJpYnV0ZVske29wdGlvbi5pZH1dXCJdYCk7XHJcbiAgICAgICAgY29uc3QgaXNGaWxlU2hvd24gPSAkZmlsZS5sZW5ndGggPiAwICYmICRmaWxlLmF0dHIoXCJkYXRhLWZpZWxkLXNob3duXCIpO1xyXG5cclxuICAgICAgICAvLyBkZXRlcm1pbmUgaWYgdGhpcyBvcHRpb24gaXMgYSBvcHRpb25hbCBkYXRlIHR5cGUgYW5kIGFscmVhZHkgc2hvd24gYWZ0ZXIgbW9kYWwgc2hvd25cclxuICAgICAgICBjb25zdCAkZGF0ZSA9ICRmb3JtLmZpbmQoYHNlbGVjdFtuYW1lPVwiYXR0cmlidXRlWyR7b3B0aW9uLmlkfV1bZGF5XVwiXSwgc2VsZWN0W25hbWU9XCJhdHRyaWJ1dGVbJHtvcHRpb24uaWR9XVttb250aF1cIl0sIHNlbGVjdFtuYW1lPVwiYXR0cmlidXRlWyR7b3B0aW9uLmlkfV1beWVhcl1cIl1gKTtcclxuICAgICAgICBjb25zdCBpc09wdGlvbmFsRGF0ZVNob3duID0gJGRhdGUubGVuZ3RoID4gMCAmJiAhb3B0aW9uLnJlcXVpcmVkICYmICRkYXRlLmF0dHIoXCJkYXRhLWZpZWxkLXNob3duXCIpO1xyXG5cclxuICAgICAgICAvLyBkZXRlcm1pbmUgaWYgdGhpcyBvcHRpb24gaXMgYSBvcHRpb25hbCBzZWxlY3QgdHlwZSBhbmQgYWxyZWFkeSBzaG93biBhZnRlciBtb2RhbCBzaG93blxyXG4gICAgICAgIGNvbnN0ICRzZWxlY3QgPSAkZm9ybS5maW5kKGBzZWxlY3RbbmFtZT1cImF0dHJpYnV0ZVske29wdGlvbi5pZH1dXCJdYCk7XHJcbiAgICAgICAgY29uc3QgaXNPcHRpb25hbFNlbGVjdFNob3duID0gJHNlbGVjdC5sZW5ndGggPiAwICYmICFvcHRpb24ucmVxdWlyZWQgJiYgJHNlbGVjdC5hdHRyKFwiZGF0YS1maWVsZC1zaG93blwiKTtcclxuXHJcbiAgICAgICAgLy8gZGV0ZXJtaW5lIGlmIHRoaXMgb3B0aW9uIGlzIGEgb3B0aW9uYWwgdGV4dCAvIG11bHRpbGluZSAvIG51bWJlciB0eXBlIGFuZCBhbHJlYWR5IHNob3duIGFmdGVyIG1vZGFsIHNob3duXHJcbiAgICAgICAgY29uc3QgJHRleHQgPSAkZm9ybS5maW5kKCdpbnB1dFt0eXBlPVwidGV4dFwiXSwgaW5wdXRbdHlwZT1cIm51bWJlclwiXSwgdGV4dGFyZWEnKS5maWx0ZXIoYFtuYW1lPVwiYXR0cmlidXRlWyR7b3B0aW9uLmlkfV1cIl1gKTtcclxuICAgICAgICBjb25zdCBpc09wdGlvbmFsVGV4dFNob3duID0gJHRleHQubGVuZ3RoID4gMCAmJiAhb3B0aW9uLnJlcXVpcmVkICYmICR0ZXh0LmF0dHIoXCJkYXRhLWZpZWxkLXNob3duXCIpO1xyXG5cclxuICAgICAgICBjb25zdCBmb3JtVmFsdWUgPSBmb3JtRGF0YS5nZXQoYGF0dHJpYnV0ZVske29wdGlvbi5pZH1dYCk7XHJcblxyXG4gICAgICAgIGlmIChcclxuICAgICAgICAgIChmb3JtVmFsdWUgJiYgIShmb3JtVmFsdWUgaW5zdGFuY2VvZiBGaWxlKSkgfHxcclxuICAgICAgICAgIGlzTm9uZVJhZGlvQ2hlY2tlZCB8fFxyXG4gICAgICAgICAgaXNGaWxlU2hvd24gfHxcclxuICAgICAgICAgIGlzT3B0aW9uYWxEYXRlU2hvd24gfHxcclxuICAgICAgICAgIGlzT3B0aW9uYWxTZWxlY3RTaG93biB8fFxyXG4gICAgICAgICAgaXNPcHRpb25hbFRleHRTaG93biB8fFxyXG4gICAgICAgICAgZm9ybURhdGEuZ2V0KGBhdHRyaWJ1dGVbJHtvcHRpb24uaWR9XVtkYXldYCkgfHxcclxuICAgICAgICAgIGZvcm1EYXRhLmdldChgYXR0cmlidXRlWyR7b3B0aW9uLmlkfV1bbW9udGhdYCkgfHxcclxuICAgICAgICAgIGZvcm1EYXRhLmdldChgYXR0cmlidXRlWyR7b3B0aW9uLmlkfV1beWVhcl1gKVxyXG4gICAgICAgICkge1xyXG4gICAgICAgICAgLy8gaGlkZSBvcHRpb24gaWYgdGhlIG9wdGlvbiBpcyBzZWxlY3RlZFxyXG4gICAgICAgICAgaGlkZU9wdGlvbiA9IHRydWU7XHJcbiAgICAgICAgICB0aGlzLmNvbnNvbGUubG9nKFwiUHJvZHVjdERldGFpbHMgLSBoaWRlT3B0aW9uOiBcIiwgaGlkZU9wdGlvbik7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoIWhpZGVPcHRpb24pIHtcclxuICAgICAgICAgIHRoaXMuY3VzdG9tRmllbGRzLmZvckVhY2goKGN1c3RvbUZpZWxkKSA9PiB7XHJcbiAgICAgICAgICAgIC8vIG1hdGNoIF9fQGhpZGVfaWYgKC4qKVxyXG4gICAgICAgICAgICBjb25zdCBoaWRlSWZNYXRjaCA9IHRoaXMuY3VzdG9tRmllbGRNYXRjaEhpZGVJZih7IGN1c3RvbUZpZWxkLCBmb3JtRGF0YSwgb3B0aW9uIH0pO1xyXG4gICAgICAgICAgICBpZiAoaGlkZUlmTWF0Y2gpIHtcclxuICAgICAgICAgICAgICBoaWRlT3B0aW9uID0gaGlkZUlmTWF0Y2guaGlkZU9wdGlvbjtcclxuICAgICAgICAgICAgICBoaWRlT3B0aW9uVmFsdWVzLnB1c2goLi4uaGlkZUlmTWF0Y2guaGlkZU9wdGlvblZhbHVlcyk7XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIGlmICghZ3JvdXBOYW1lICYmICFoaWRlT3B0aW9uKSB7XHJcbiAgICAgICAgICAgICAgLy8gbWF0Y2ggX19AZ3JvdXAgKC4qKVxyXG4gICAgICAgICAgICAgIGNvbnN0IGdyb3VwTWF0Y2ggPSB0aGlzLmN1c3RvbUZpZWxkTWF0Y2hHcm91cCh7IGN1c3RvbUZpZWxkLCBvcHRpb24gfSk7XHJcbiAgICAgICAgICAgICAgaWYgKGdyb3VwTWF0Y2gpIHtcclxuICAgICAgICAgICAgICAgIGdyb3VwTmFtZSA9IGdyb3VwTWF0Y2guZ3JvdXBOYW1lO1xyXG4gICAgICAgICAgICAgICAgZ3JvdXBPcHRpb25JZHMgPSBncm91cE1hdGNoLmdyb3VwT3B0aW9uSWRzO1xyXG4gICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgaWYgKCFoaWRlT3B0aW9uKSB7XHJcbiAgICAgICAgICAgICAgLy8gbWF0Y2ggX19AdG9vbHRpcF9oZWFkaW5nIG5hbWU6dmFsdWUgPSB0b29sdGlwIGhlYWRpbmdcclxuICAgICAgICAgICAgICBjb25zdCB2YWx1ZVRvb2x0aXBIZWFkaW5ncyA9IHRoaXMuY3VzdG9tRmllbGRNYXRjaFRvb2x0aXBIZWFkaW5nKHsgY3VzdG9tRmllbGQsIG9wdGlvbiB9KTtcclxuICAgICAgICAgICAgICBpZiAodG9vbHRpcEhlYWRpbmdzKSB7XHJcbiAgICAgICAgICAgICAgICB0b29sdGlwSGVhZGluZ3Nbb3B0aW9uLmlkXSA9IE9iamVjdC5hc3NpZ24oe30sIHRvb2x0aXBIZWFkaW5nc1tvcHRpb24uaWRdLCB2YWx1ZVRvb2x0aXBIZWFkaW5ncyk7XHJcbiAgICAgICAgICAgICAgfVxyXG5cclxuICAgICAgICAgICAgICAvLyBtYXRjaCBfX0ByZW5hbWUgb3B0aW9uIG5hbWUgPSBuZXcgbmFtZVxyXG4gICAgICAgICAgICAgIGNvbnN0IG5ld05hbWUgPSB0aGlzLmN1c3RvbUZpZWxkTWF0Y2hSZW5hbWUoeyBjdXN0b21GaWVsZCwgb3B0aW9uIH0pO1xyXG4gICAgICAgICAgICAgIGlmIChuZXdOYW1lKSB7XHJcbiAgICAgICAgICAgICAgICBvcHRpb25SZW5hbWVzW29wdGlvbi5pZF0gPSBuZXdOYW1lO1xyXG4gICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgLy8gbWF0Y2ggX19Abm9uc2FsZSBwcmljZSA9IG9wdGlvbiBuYW1lOiBvcHRpb24gdmFsdWVbOyBvcHRpb24gbmFtZTogb3B0aW9uIHZhbHVlOyAuLi5dXHJcbiAgICAgICAgICAgICAgY29uc3QgdmFsdWVOb25TYWxlcyA9IHRoaXMuY3VzdG9tRmllbGRNYXRjaE5vblNhbGUoeyBjdXN0b21GaWVsZCwgb3B0aW9uIH0pO1xyXG4gICAgICAgICAgICAgIE9iamVjdC5hc3NpZ24obm9uZVNhbGVzLCB7XHJcbiAgICAgICAgICAgICAgICBbb3B0aW9uLmlkXToge1xyXG4gICAgICAgICAgICAgICAgICAuLi5ub25lU2FsZXNbb3B0aW9uLmlkXSxcclxuICAgICAgICAgICAgICAgICAgLi4udmFsdWVOb25TYWxlcyxcclxuICAgICAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgICAgfSk7XHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgIH0pO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCFoaWRlT3B0aW9uKSB7XHJcbiAgICAgICAgICBjb25zdCBvcHRpb25Ub29sdGlwcyA9IHRoaXMucmVzb2x2ZU9wdGlvblRvb2x0aXBzKG9wdGlvbik7XHJcbiAgICAgICAgICBpZiAob3B0aW9uVG9vbHRpcHMpIHtcclxuICAgICAgICAgICAgdG9vbHRpcHNbb3B0aW9uLmlkXSA9IG9wdGlvblRvb2x0aXBzO1xyXG4gICAgICAgICAgfVxyXG5cclxuICAgICAgICAgIGlmIChjdXJyZW50R3JvdXBPcHRpb25JZHMubGVuZ3RoID09PSAwICYmICFjdXJyZW50T3B0aW9uSWQpIHtcclxuICAgICAgICAgICAgLy8gbm8gdmlzaWJsZSBvcHRpb24gYmVmb3JlXHJcbiAgICAgICAgICAgIGlmIChncm91cE5hbWUpIHtcclxuICAgICAgICAgICAgICAvLyBvcHRpb24gZ3JvdXBcclxuICAgICAgICAgICAgICBjdXJyZW50R3JvdXBOYW1lID0gZ3JvdXBOYW1lO1xyXG4gICAgICAgICAgICAgIGN1cnJlbnRHcm91cE9wdGlvbklkcyA9IGdyb3VwT3B0aW9uSWRzO1xyXG4gICAgICAgICAgICAgIHRoaXMuY29uc29sZS5sb2coYFByb2R1Y3REZXRhaWxzIC0gY3VycmVudEdyb3VwTmFtZTogJHtjdXJyZW50R3JvdXBOYW1lfSwgY3VycmVudEdyb3VwT3B0aW9uSWRzOiAke2N1cnJlbnRHcm91cE9wdGlvbklkc31gKTtcclxuICAgICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgICAvLyBzdGFuZC1hbG9uZSBvcHRpb25cclxuICAgICAgICAgICAgICBjdXJyZW50T3B0aW9uSWQgPSBvcHRpb24uaWQ7XHJcbiAgICAgICAgICAgICAgdGhpcy5jb25zb2xlLmxvZyhgUHJvZHVjdERldGFpbHMgLSBjdXJyZW50T3B0aW9uSWQ6ICR7Y3VycmVudE9wdGlvbklkfWApO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoaGlkZU9wdGlvbikge1xyXG4gICAgICAgICAgaGlkZU9wdGlvbklkcy5wdXNoKG9wdGlvbi5pZCk7XHJcbiAgICAgICAgfVxyXG4gICAgICB9KTtcclxuXHJcbiAgICBpZiAoY3VycmVudEdyb3VwT3B0aW9uSWRzLmxlbmd0aCA+IDAgJiYgaGlkZU9wdGlvbklkcy5sZW5ndGggPiAwKSB7XHJcbiAgICAgIC8vIHJlbW92ZSBoaWRkZW4gb3B0aW9ucyBmcm9tIHRoZSBjdXJyZW50IGdyb3VwXHJcbiAgICAgIGN1cnJlbnRHcm91cE9wdGlvbklkcyA9IGN1cnJlbnRHcm91cE9wdGlvbklkcy5maWx0ZXIoKGlkKSA9PiAhaGlkZU9wdGlvbklkcy5pbmNsdWRlcyhpZCkpO1xyXG4gICAgICB0aGlzLmNvbnNvbGUubG9nKGBQcm9kdWN0RGV0YWlscyAtIGN1cnJlbnRHcm91cE9wdGlvbklkczogJHtjdXJyZW50R3JvdXBPcHRpb25JZHN9YCk7XHJcbiAgICB9XHJcblxyXG4gICAgdGhpcy5jb25zb2xlLmxvZyhcIlByb2R1Y3REZXRhaWxzIC0gY3VycmVudE9wdGlvbklkOiBcIiwgY3VycmVudE9wdGlvbklkKTtcclxuICAgIHRoaXMuY29uc29sZS5sb2coXCJQcm9kdWN0RGV0YWlscyAtIGN1cnJlbnRHcm91cE5hbWU6IFwiLCBjdXJyZW50R3JvdXBOYW1lKTtcclxuICAgIHRoaXMuY29uc29sZS5sb2coXCJQcm9kdWN0RGV0YWlscyAtIGN1cnJlbnRHcm91cE9wdGlvbklkczogXCIsIGN1cnJlbnRHcm91cE9wdGlvbklkcyk7XHJcbiAgICB0aGlzLmNvbnNvbGUubG9nKFwiUHJvZHVjdERldGFpbHMgLSBoaWRlT3B0aW9uVmFsdWVzOiBcIiwgaGlkZU9wdGlvblZhbHVlcyk7XHJcblxyXG4gICAgLy8gU3RvcmUgbm9uLXNhbGUgcHJpY2VzIG9mIG9wdGlvbiB2YWx1ZXNcclxuICAgIC8vIHRvIHVzZSB3aGVuIHVwZGF0aW5nIG9wdGlvbiBwcmljZXMgb25seSB3aXRob3V0IHVwZGF0ZSB0aGUgd2hvbGUgbW9kaWZpZXJzIHZpZXdcclxuICAgIE9iamVjdC5hc3NpZ24odGhpcy5jdXN0b21GaWVsZE5vbmVTYWxlcywgbm9uZVNhbGVzKTtcclxuXHJcbiAgICAvKipcclxuICAgICAqIElEcyBvZiBvcHRpb25zIHRoYXQgc2hvdWxkIGJlIGRpc3BsYXllZCBhdCB0aGUgY3VycmVudCBzdGVwXHJcbiAgICAgKiBAdHlwZSB7QXJyYXk8bnVtYmVyPn1cclxuICAgICAqL1xyXG4gICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLW5lc3RlZC10ZXJuYXJ5XHJcbiAgICBjb25zdCBzaG93T3B0aW9uSWRzID0gY3VycmVudEdyb3VwT3B0aW9uSWRzLmxlbmd0aCA+IDAgPyBjdXJyZW50R3JvdXBPcHRpb25JZHMgOiBjdXJyZW50T3B0aW9uSWQgPyBbY3VycmVudE9wdGlvbklkXSA6IFtdO1xyXG5cclxuICAgIC8vIHN0b3JlIHRoZSBzaG93biBvcHRpb24gaWRzIG9mIHRoZSBjdXJyZW50IHN0ZXAgdG8gdGhlIHN0YWNrXHJcbiAgICAvLyBpZiBub3QgdGhlIHNhbWUgYXMgdGhlIHByZXZpb3VzIHN0ZXAuXHJcbiAgICAvLyB0aGlzIGlzIHVzZWQgdG8gbmF2aWdhdGUgYmFjayB0byB0aGUgcHJldmlvdXMgc3RlcC5cclxuICAgIGlmICh0aGlzLnN0YWNrZWRTaG93T3B0aW9uSWRzLmxlbmd0aCA9PT0gMCB8fCAhYXJlQXJyYXlzRXF1YWxVbm9yZGVyZWQodGhpcy5zdGFja2VkU2hvd09wdGlvbklkcy5zbGljZSgtMSlbMF0sIHNob3dPcHRpb25JZHMpKSB7XHJcbiAgICAgIHRoaXMuc3RhY2tlZFNob3dPcHRpb25JZHMucHVzaChzaG93T3B0aW9uSWRzKTtcclxuICAgICAgdGhpcy5jb25zb2xlLmxvZyhcIlByb2R1Y3REZXRhaWxzIC0gc3RhY2tlZFNob3dPcHRpb25JZHM6IFwiLCB0aGlzLnN0YWNrZWRTaG93T3B0aW9uSWRzKTtcclxuICAgIH1cclxuXHJcbiAgICAvLyBzaG93IC8gaGlkZSBiYWNrIGJ1dHRvblxyXG4gICAgaWYgKHRoaXMuc3RhY2tlZFNob3dPcHRpb25JZHMubGVuZ3RoID4gMSkge1xyXG4gICAgICAkbW9kaWZpZXJzTW9kYWxCYWNrLnNob3coKTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgICRtb2RpZmllcnNNb2RhbEJhY2suaGlkZSgpO1xyXG4gICAgfVxyXG5cclxuICAgIC8vIHNob3cgZm9vdGVyLCBhbmQgaGlkZSBpdCBpZiBubyBtb3JlIG9wdGlvbiBzaG93blxyXG4gICAgaWYgKHNob3dPcHRpb25JZHMubGVuZ3RoID4gMCkge1xyXG4gICAgICAkbW9kaWZpZXJzTW9kYWxGb290ZXIuc2hvdygpO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgJG1vZGlmaWVyc01vZGFsRm9vdGVyLmhpZGUoKTtcclxuICAgIH1cclxuXHJcbiAgICAvLyBVcGRhdGUgbW9kYWwgdGl0bGUgZnJvbSB0aGUgY3VzdG9tIGZpZWxkIGBfX0Bncm91cCAoZ3JvdXAgbmFtZSlgIG9yIG9wdGlvbiBkaXNwbGF5IG5hbWVcclxuICAgIGlmIChjdXJyZW50R3JvdXBOYW1lKSB7XHJcbiAgICAgICRtb2RpZmllcnNNb2RhbFRpdGxlLmh0bWwoY3VycmVudEdyb3VwTmFtZSk7XHJcbiAgICB9IGVsc2UgaWYgKHNob3dPcHRpb25JZHMubGVuZ3RoID09PSAxKSB7XHJcbiAgICAgIGNvbnN0IHRpdGxlID0gb3B0aW9uUmVuYW1lc1tzaG93T3B0aW9uSWRzWzBdXSB8fCB0aGlzLnByb2R1Y3RPcHRpb25zLmZpbmQoKHsgaWQgfSkgPT4gaWQgPT09IHNob3dPcHRpb25JZHNbMF0pPy5kaXNwbGF5X25hbWU7XHJcbiAgICAgICRtb2RpZmllcnNNb2RhbFRpdGxlLnRleHQodGl0bGUpO1xyXG4gICAgfVxyXG5cclxuICAgIC8vIGhpZGUgdGhlIG9wdGlvbiBuYW1lIHdoZW4gaGVyZSBpcyBvbmx5IDEgb3B0aW9uIHNob3duIGluIHRoZSBjdXJyZW50IHN0ZXBcclxuICAgIGlmIChzaG93T3B0aW9uSWRzLmxlbmd0aCA9PT0gMSkge1xyXG4gICAgICAkbW9kaWZpZXJzTW9kYWxPcHRpb25zLmZpbmQoYFtkYXRhLXByb2R1Y3QtYXR0cmlidXRlLWlkPVwiJHtzaG93T3B0aW9uSWRzWzBdfVwiXSAuZm9ybS1sYWJlbGApLmZpcnN0KCkuaGlkZSgpO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgJG1vZGlmaWVyc01vZGFsT3B0aW9ucy5maW5kKFwiW2RhdGEtcHJvZHVjdC1hdHRyaWJ1dGUtaWRdIC5mb3JtLWxhYmVsXCIpLmZpcnN0KCkuc2hvdygpO1xyXG4gICAgfVxyXG5cclxuICAgIC8vIERpc3BsYXkgY3VycmVudCBwcm9kdWN0IG9wdGlvbnNcclxuICAgICRtb2RpZmllcnNNb2RhbE9wdGlvbnNcclxuICAgICAgLmZpbmQoXCJbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS1pZF1cIilcclxuICAgICAgLmFkZENsYXNzKFwiX3Nob3dcIilcclxuICAgICAgLmZpbHRlcigoXywgZWwpID0+ICFzaG93T3B0aW9uSWRzLmluY2x1ZGVzKE51bWJlcigkKGVsKS5kYXRhKFwicHJvZHVjdC1hdHRyaWJ1dGUtaWRcIikpKSlcclxuICAgICAgLnJlbW92ZUNsYXNzKFwiX3Nob3dcIik7XHJcblxyXG4gICAgLy8gUmVuYW1lIHRoZSBzaG93biBvcHRpb25zIGlmIG5lZWRlZFxyXG4gICAgc2hvd09wdGlvbklkcy5mb3JFYWNoKChvcHRpb25JZCkgPT4ge1xyXG4gICAgICBjb25zdCBuZXdOYW1lID0gb3B0aW9uUmVuYW1lc1tvcHRpb25JZF07XHJcbiAgICAgIGlmIChuZXdOYW1lKSB7XHJcbiAgICAgICAgJG1vZGlmaWVyc01vZGFsT3B0aW9ucy5maW5kKGBbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS1pZD1cIiR7b3B0aW9uSWR9XCJdIC5mb3JtLWxhYmVsYCkuZmlyc3QoKS5odG1sKG5ld05hbWUpO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuXHJcbiAgICAvLyBTaG93IHRvb2x0aXAgZm9yIGdyb3VwXHJcbiAgICBpZiAoY3VycmVudEdyb3VwTmFtZSkge1xyXG4gICAgICBsZXQgZ3JvdXBUb29sdGlwID0gXCJcIjtcclxuXHJcbiAgICAgIHRoaXMuY3VzdG9tRmllbGRzLmZvckVhY2goKGN1c3RvbUZpZWxkKSA9PiB7XHJcbiAgICAgICAgaWYgKCFncm91cFRvb2x0aXApIHtcclxuICAgICAgICAgIGdyb3VwVG9vbHRpcCA9IHRoaXMuY3VzdG9tRmllbGRNYXRjaFRvb2x0aXBHcm91cCh7IGN1c3RvbUZpZWxkLCBncm91cE5hbWU6IGN1cnJlbnRHcm91cE5hbWUgfSk7XHJcbiAgICAgICAgfVxyXG4gICAgICB9KTtcclxuXHJcbiAgICAgIGlmIChncm91cFRvb2x0aXApIHtcclxuICAgICAgICBjb25zdCAkdG9vbHRpcCA9ICQodGhpcy5vcHRpb25Ub29sdGlwVGVtcGxhdGUucmVwbGFjZShcIjwldG9vbHRpcCU+XCIsIGdyb3VwVG9vbHRpcCkpO1xyXG4gICAgICAgICRtb2RpZmllcnNNb2RhbFRpdGxlLmFwcGVuZCgkdG9vbHRpcCk7XHJcbiAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICAvLyBQb3B1bGF0ZSBkZWZhdWx0IHZhbHVlcyBmb3Igc2hvd24gb3B0aW9ucyBhbmQgZGlzcGxheSBDb250aW51ZSBidXR0b24gaWYgbmVlZGVkLlxyXG4gICAgaWYgKHNob3dPcHRpb25JZHMubGVuZ3RoID4gMCkge1xyXG4gICAgICB0aGlzLnBvcHVsYXRlRGVmYXVsdE9wdGlvblZhbHVlcyhzaG93T3B0aW9uSWRzLCAkbW9kaWZpZXJzTW9kYWxPcHRpb25zLCAkbW9kaWZpZXJzTW9kYWxDb250aW51ZSk7XHJcbiAgICB9XHJcblxyXG4gICAgLy8gU2hvdyB0b29sdGlwIGZvciBvcHRpb25zIGFuZCBvcHRpb24gdmFsdWVzXHJcbiAgICBpZiAoc2hvd09wdGlvbklkcy5sZW5ndGggPiAwKSB7XHJcbiAgICAgIHRoaXMuc2hvd09wdGlvblRvb2x0aXBzKCRtb2RpZmllcnNNb2RhbE9wdGlvbnMsICRtb2RpZmllcnNNb2RhbFRpdGxlLCB0b29sdGlwcywgdG9vbHRpcEhlYWRpbmdzLCBzaG93T3B0aW9uSWRzKTtcclxuICAgIH1cclxuXHJcbiAgICAvLyBEaXNwbGF5IHByaWNlcyBmb3Igb3B0aW9ucyBhbmQgb3B0aW9uIHZhbHVlc1xyXG4gICAgaWYgKCFpZ25vcmVBUElDYWxsKSB7XHJcbiAgICAgIGlmIChzaG93T3B0aW9uSWRzLmxlbmd0aCA+IDApIHtcclxuICAgICAgICB0aGlzLmRpc3BsYXlTaG93T3B0aW9uUHJpY2VzUHJlbG9hZGVyKCRtb2RpZmllcnNNb2RhbE9wdGlvbnMsICRtb2RpZmllcnNNb2RhbFN1YnRvdGFsLCBzaG93T3B0aW9uSWRzKTtcclxuICAgICAgfSBlbHNlIHtcclxuICAgICAgICAvLyBzaG93IHN1bW1hcnkgYnV0IHByZWxvYWRlciBmb3IgcHJpY2VzXHJcbiAgICAgICAgdGhpcy5zaG93U3VtbWFyeSgkbW9kaWZpZXJzTW9kYWxPcHRpb25zLCAkbW9kaWZpZXJzTW9kYWxTdW1tYXJ5LCAkbW9kaWZpZXJzTW9kYWxTdWJ0b3RhbCwgJG1vZGlmaWVyc01vZGFsVGl0bGUsICRhZGRUb0NhcnRXcmFwcGVyLCBmb3JtRGF0YSwgdHJ1ZSk7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGF3YWl0IHRoaXMuc2hvd09wdGlvblByaWNlcygkbW9kaWZpZXJzTW9kYWxPcHRpb25zLCAkbW9kaWZpZXJzTW9kYWxTdWJ0b3RhbCwgc2hvd09wdGlvbklkcywgZm9ybURhdGEsIG5vbmVTYWxlcyk7XHJcbiAgICB9XHJcblxyXG4gICAgLy8gU2hvdyBzdW1tYXJ5IGNvbnRlbnQgaWYgbm8gb3B0aW9uIHZpc2libGUgb24gdGhlIGN1cnJlbnQgc3RlcFxyXG4gICAgaWYgKHNob3dPcHRpb25JZHMubGVuZ3RoID09PSAwKSB7XHJcbiAgICAgIHRoaXMuc2hvd1N1bW1hcnkoJG1vZGlmaWVyc01vZGFsT3B0aW9ucywgJG1vZGlmaWVyc01vZGFsU3VtbWFyeSwgJG1vZGlmaWVyc01vZGFsU3VidG90YWwsICRtb2RpZmllcnNNb2RhbFRpdGxlLCAkYWRkVG9DYXJ0V3JhcHBlciwgZm9ybURhdGEpO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogVmFsaWRhdGUgcmVxdWlyZWQgdmFyaWFudCBvcHRpb25zIGFuZCByZXBvcnQgZXJyb3IgZm9yIHRoZSBmaXJzdCBpbnZhbGlkIG9wdGlvbi5cclxuICAgKlxyXG4gICAqIEByZXR1cm5zIHtib29sZWFufVxyXG4gICAqL1xyXG4gIHZhbGlkYXRlVmFyaWFudE9wdGlvbnMoKSB7XHJcbiAgICBjb25zdCAkZm9ybSA9IHRoaXMuJHNjb3BlLmZpbmQoXCJbZGF0YS1jYXJ0LWl0ZW0tYWRkXVwiKTtcclxuICAgIGNvbnN0IGZvcm1EYXRhID0gbmV3IEZvcm1EYXRhKCRmb3JtWzBdKTtcclxuXHJcbiAgICBjb25zdCBpbnZhbGlkID0gdGhpcy5wcm9kdWN0T3B0aW9uc1xyXG4gICAgICAuZmlsdGVyKCh7IHN0YXRlIH0pID0+IHN0YXRlID09PSBcInZhcmlhbnRfb3B0aW9uXCIpXHJcbiAgICAgIC5maW5kKChvcHRpb24pID0+IHtcclxuICAgICAgICBpZiAob3B0aW9uLnJlcXVpcmVkKSB7XHJcbiAgICAgICAgICBjb25zdCB2YWx1ZSA9IGZvcm1EYXRhLmdldChgYXR0cmlidXRlWyR7b3B0aW9uLmlkfV1gKTtcclxuICAgICAgICAgIGlmICghdmFsdWUpIHtcclxuICAgICAgICAgICAgdGhpcy5jb25zb2xlLmxvZyhgUHJvZHVjdERldGFpbHMgLSBSZXF1aXJlZCBvcHRpb24gXCIke29wdGlvbi5kaXNwbGF5X25hbWV9XCIgaXMgbm90IHNlbGVjdGVkYCk7XHJcbiAgICAgICAgICAgIHJldHVybiB0cnVlO1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgICAgICByZXR1cm4gZmFsc2U7XHJcbiAgICAgIH0pO1xyXG5cclxuICAgIGlmIChpbnZhbGlkKSB7XHJcbiAgICAgIGNvbnN0IGVsID0gJGZvcm0uZmluZChgW25hbWU9XCJhdHRyaWJ1dGVbJHtpbnZhbGlkLmlkfV1cIl1gKVswXTtcclxuICAgICAgZWwucmVwb3J0VmFsaWRpdHkoKTtcclxuICAgICAgcmV0dXJuIGZhbHNlO1xyXG4gICAgfVxyXG5cclxuICAgIHJldHVybiB0cnVlO1xyXG4gIH1cclxuXHJcbiAgZ29CYWNrU3RlcCgpIHtcclxuICAgIGNvbnN0ICRmb3JtID0gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLWNhcnQtaXRlbS1hZGRdXCIpO1xyXG4gICAgY29uc3QgJHByb2R1Y3RPcHRpb25zRWwgPSAkZm9ybS5maW5kKFwiW2RhdGEtcHJvZHVjdC1vcHRpb24tY2hhbmdlXVwiKTtcclxuICAgIGNvbnN0ICRtb2RpZmllcnNNb2RhbE9wdGlvbnMgPSAkcHJvZHVjdE9wdGlvbnNFbC5maW5kKFwiW2RhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLW9wdGlvbnNdXCIpO1xyXG5cclxuICAgIGNvbnN0IHNob3dPcHRpb25JZHMgPSBbXHJcbiAgICAgIC4uLnRoaXMuc3RhY2tlZFNob3dPcHRpb25JZHMucG9wKCksIC8vIGN1cnJlbnQgc3RlcCdzIHNob3duIG9wdGlvbiBpZHNcclxuICAgICAgLi4udGhpcy5zdGFja2VkU2hvd09wdGlvbklkcy5wb3AoKSwgLy8gcHJldmlvdXMgc3RlcCdzIHNob3duIG9wdGlvbiBpZHNcclxuICAgIF07XHJcblxyXG4gICAgLy8gcmVzZXQgdmFsdWVzIG9mIHNob3duIG9wdGlvbiBpZHMgaW4gY3VycmVudCBzdGVwICYgcHJldmlvdXMgc3RlcFxyXG4gICAgLy8gdG8gZGlzcGxheSBwcmV2aW91cyBzdGVwIGFnYWluLlxyXG4gICAgaWYgKHNob3dPcHRpb25JZHMpIHtcclxuICAgICAgY29uc3QgJG9wdGlvbiA9ICRtb2RpZmllcnNNb2RhbE9wdGlvbnMuZmluZChcIltkYXRhLXByb2R1Y3QtYXR0cmlidXRlLWlkXVwiKS5maWx0ZXIoKF9pLCBlbCkgPT4gc2hvd09wdGlvbklkcy5pbmNsdWRlcyhOdW1iZXIoJChlbCkuYXR0cihcImRhdGEtcHJvZHVjdC1hdHRyaWJ1dGUtaWRcIikpKSk7XHJcblxyXG4gICAgICAkb3B0aW9uLmZpbmQoXCJpbnB1dCwgc2VsZWN0LCB0ZXh0YXJlYVwiKS5ub3QoJ1t0eXBlPVwiY2hlY2tib3hcIl0sIFt0eXBlPVwicmFkaW9cIl0sIFt0eXBlPVwiZmlsZVwiXScpLmZpbHRlcignW25hbWVePVwiYXR0cmlidXRlXCJdJykudmFsKFwiXCIpO1xyXG5cclxuICAgICAgJG9wdGlvbi5maW5kKCdpbnB1dFt0eXBlPVwiY2hlY2tib3hcIl0sIGlucHV0W3R5cGU9XCJyYWRpb1wiXScpLmZpbHRlcignW25hbWVePVwiYXR0cmlidXRlXCJdJykucHJvcChcImNoZWNrZWRcIiwgZmFsc2UpO1xyXG5cclxuICAgICAgJG9wdGlvbi5maW5kKCdbbmFtZV49XCJhdHRyaWJ1dGVcIl0nKS5yZW1vdmVBdHRyKFwiZGF0YS1maWVsZC1zaG93blwiKTtcclxuXHJcbiAgICAgIHRoaXMubWFudWFsVXBkYXRlTW9kaWZpZXJzVmlldyA9IGZhbHNlO1xyXG5cclxuICAgICAgLy8gaW1tZWRpYXRlbHkgdXBkYXRlIGRpc3BsYXkgcHJldmlvdXMgb3B0aW9ucyBvbiBtb2RpZmllcnMgbW9kYWxcclxuICAgICAgdGhpcy51cGRhdGVNb2RpZmllcnNWaWV3KHsgaWdub3JlQVBJQ2FsbDogdHJ1ZSB9KTtcclxuXHJcbiAgICAgIC8vIHRyaWdnZXIgY2hhbmdlIGV2ZW50IHRvIHVwZGF0ZSBwcmljZXMgJiBkYXRhIGJlbG9uZ3MgdG8gQkNcclxuICAgICAgJHByb2R1Y3RPcHRpb25zRWwudHJpZ2dlcihcImNoYW5nZVwiKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIENoZWNrIGlmIHRoZSBvcHRpb24gc2hvdWxkIGJlIGhpZGRlbiBiYXNlZCBvbiB0aGUgY3VzdG9tIGZpZWxkIGBfX0BoaWRlX2lmYFxyXG4gICAqXHJcbiAgICogQHBhcmFtIHt7XHJcbiAgICogICBjdXN0b21GaWVsZDoge1xyXG4gICAqICAgICBuYW1lOiBzdHJpbmcsXHJcbiAgICogICAgIHZhbHVlOiBzdHJpbmcsXHJcbiAgICogICB9LFxyXG4gICAqICAgZm9ybURhdGE6IEZvcm1EYXRhLFxyXG4gICAqICAgb3B0aW9uOiB7XHJcbiAgICogICAgIGlkOiBOdW1iZXIsXHJcbiAgICogICAgIGRpc3BsYXlfbmFtZTogc3RyaW5nLFxyXG4gICAqICAgICB2YWx1ZXM6IFt7XHJcbiAgICogICAgICAgaWQ6IE51bWJlcixcclxuICAgKiAgICAgICBsYWJlbDogc3RyaW5nLFxyXG4gICAqICAgICB9XVxyXG4gICAqICAgfVxyXG4gICAqIH19IHBhcmFtMFxyXG4gICAqIEByZXR1cm5zIHt7IGhpZGVPcHRpb246IGJvb2xlYW4sIGhpZGVPcHRpb25WYWx1ZXM6IEFycmF5PHtvcHRpb25JZDogbnVtYmVyLCB2YWx1ZUlkOiBudW1iZXJ9PiB9IHwgdW5kZWZpbmVkfVxyXG4gICAqL1xyXG4gIGN1c3RvbUZpZWxkTWF0Y2hIaWRlSWYoeyBjdXN0b21GaWVsZCwgZm9ybURhdGEsIG9wdGlvbiB9KSB7XHJcbiAgICB0aGlzLmNvbnNvbGUubG9nKGBQcm9kdWN0RGV0YWlscyAtIGN1c3RvbUZpZWxkTWF0Y2hIaWRlSWY6IGNmX25hbWUgPSAke2N1c3RvbUZpZWxkLm5hbWV9IDsgb3BfbmFtZSA9ICR7b3B0aW9uLmRpc3BsYXlfbmFtZX1gKTtcclxuICAgIGxldCBoaWRlT3B0aW9uID0gZmFsc2U7XHJcbiAgICBjb25zdCBoaWRlT3B0aW9uVmFsdWVzID0gW107XHJcblxyXG4gICAgY29uc3QgbSA9IGN1c3RvbUZpZWxkLm5hbWUubWF0Y2goL15fX0BoaWRlX2lmXFxzKyguKikkL2kpO1xyXG4gICAgaWYgKCFtKSByZXR1cm47XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBAdHlwZSB7QXJyYXk8e25hbWU6IHN0cmluZywgdmFsdWU6IHN0cmluZ30+fVxyXG4gICAgICovXHJcbiAgICBjb25zdCBoaWRlSWZPcHRpb25zID0gbVsxXVxyXG4gICAgICAuc3BsaXQoXCI7XCIpXHJcbiAgICAgIC5tYXAoKGt2KSA9PiBrdi5zcGxpdChcIjpcIiwgMikpXHJcbiAgICAgIC5tYXAoKFtrZXksIHZhbHVlXSkgPT4gKHtcclxuICAgICAgICBuYW1lOiBrZXkudHJpbSgpLFxyXG4gICAgICAgIHZhbHVlOiB2YWx1ZSA/IHZhbHVlLnRyaW0oKSA6IHVuZGVmaW5lZCxcclxuICAgICAgfSkpO1xyXG4gICAgdGhpcy5jb25zb2xlLmxvZyhgUHJvZHVjdERldGFpbHMgLSBoaWRlSWZPcHRpb25zOiAke2hpZGVJZk9wdGlvbnMubWFwKCh7IG5hbWUsIHZhbHVlIH0pID0+ICh2YWx1ZSA/IGAke25hbWV9OiAke3ZhbHVlfWAgOiBuYW1lKSkuam9pbihcIjsgXCIpfWApO1xyXG5cclxuICAgIC8qKlxyXG4gICAgICogQHR5cGUge0FycmF5PHtuYW1lOiBzdHJpbmcsIHZhbHVlOiBzdHJpbmd9Pn1cclxuICAgICAqL1xyXG4gICAgY29uc3QgdGhlbk9wdGlvbnMgPSBjdXN0b21GaWVsZC52YWx1ZVxyXG4gICAgICAuc3BsaXQoXCI7XCIpXHJcbiAgICAgIC5tYXAoKGt2KSA9PiBrdi5zcGxpdChcIjpcIiwgMikpXHJcbiAgICAgIC5tYXAoKFtrZXksIHZhbHVlXSkgPT4gKHtcclxuICAgICAgICBuYW1lOiBrZXkudHJpbSgpLFxyXG4gICAgICAgIHZhbHVlOiB2YWx1ZSA/IHZhbHVlLnRyaW0oKSA6IHVuZGVmaW5lZCxcclxuICAgICAgfSkpO1xyXG4gICAgdGhpcy5jb25zb2xlLmxvZyhgUHJvZHVjdERldGFpbHMgLSB0aGVuT3B0aW9uczogJHt0aGVuT3B0aW9ucy5tYXAoKHsgbmFtZSwgdmFsdWUgfSkgPT4gKHZhbHVlID8gYCR7bmFtZX06ICR7dmFsdWV9YCA6IG5hbWUpKS5qb2luKFwiOyBcIil9YCk7XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBGbGFnIHRvIGNoZWNrIGlmIG9wdGlvbjp2YWx1ZSBpbiB0aGUgY3VzdG9tIGZpZWxkIGBfX0BoaWRlX2lmYCBtYXRjaGVzIHdpdGggY3VycmVudCBmb3JtIGRhdGFcclxuICAgICAqIEB0eXBlIHtib29sZWFufVxyXG4gICAgICovXHJcbiAgICBsZXQgaGlkZUlmTWF0Y2ggPSBmYWxzZTtcclxuXHJcbiAgICAvLyBjaGVjayB3aGV0aGVyIG9wdGlvbjp2YWx1ZSBpbiBjdXN0b20gZmllbGQgYF9fQGhpZGVfaWZgIG1hdGNoZXMgd2l0aCBjdXJyZW50IGZvcm0gZGF0YVxyXG4gICAgaGlkZUlmT3B0aW9ucy5mb3JFYWNoKCh7IG5hbWUsIHZhbHVlIH0pID0+IHtcclxuICAgICAgY29uc3QgW29wdGlvbklkLCB2YWx1ZUlkXSA9IHRoaXMuZmluZE9wdGlvblZhbHVlKG5hbWUsIHZhbHVlKTtcclxuICAgICAgY29uc3QgZm9ybVZhbHVlID0gTnVtYmVyKGZvcm1EYXRhLmdldEFsbChgYXR0cmlidXRlWyR7b3B0aW9uSWR9XWApLnNsaWNlKC0xKVswXSk7XHJcblxyXG4gICAgICBpZiAoZm9ybVZhbHVlID09PSB2YWx1ZUlkKSB7XHJcbiAgICAgICAgaGlkZUlmTWF0Y2ggPSB0cnVlO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuICAgIHRoaXMuY29uc29sZS5sb2coXCJQcm9kdWN0RGV0YWlscyAtIGhpZGVJZk1hdGNoOiBcIiwgaGlkZUlmTWF0Y2gpO1xyXG5cclxuICAgIGlmIChoaWRlSWZNYXRjaCkge1xyXG4gICAgICAvLyBDaGVjayBpZiB0aGUgY3VycmVudCBvcHRpb24gc2hvdWxkIGJlIGhpZGRlbiB3aGVuIG1hdGNoaW5nIHdpdGggdGhlIHZhbHVlIG9mIHRoZSBjdXN0b20gZmllbGQgYF9fQGhpZGVfaWZgXHJcbiAgICAgIHRoZW5PcHRpb25zLmZvckVhY2goKHsgbmFtZSwgdmFsdWUgfSkgPT4ge1xyXG4gICAgICAgIGlmIChlcXVhbE9wdGlvblN0cmluZyhvcHRpb24uZGlzcGxheV9uYW1lLCBuYW1lKSkge1xyXG4gICAgICAgICAgaWYgKCF2YWx1ZSkge1xyXG4gICAgICAgICAgICAvLyBpZiBjdXN0b20gZmllbGQgdmFsdWUgY29udGFpbiBvcHRpb24gbmFtZSB3aXRob3V0IHZhbHVlLCB0aGVuIGhpZGUgdGhlIHdob2xlIG9wdGlvblxyXG4gICAgICAgICAgICBoaWRlT3B0aW9uID0gdHJ1ZTtcclxuICAgICAgICAgICAgdGhpcy5jb25zb2xlLmxvZyhcIlByb2R1Y3REZXRhaWxzIC0gaGlkZU9wdGlvbjogXCIsIGhpZGVPcHRpb24pO1xyXG4gICAgICAgICAgfSBlbHNlIGlmIChvcHRpb24udmFsdWVzKSB7XHJcbiAgICAgICAgICAgIC8vIG90aGVyd2lzZSwgaGlkZSB0aGUgc3BlY2lmaWMgdmFsdWVzXHJcbiAgICAgICAgICAgIG9wdGlvbi52YWx1ZXMuZm9yRWFjaCgoeyBsYWJlbCwgaWQgfSkgPT4ge1xyXG4gICAgICAgICAgICAgIGlmIChlcXVhbE9wdGlvblN0cmluZyhsYWJlbCwgdmFsdWUpKSB7XHJcbiAgICAgICAgICAgICAgICBjb25zdCBfaGlkZU9wdGlvblZhbHVlID0ge1xyXG4gICAgICAgICAgICAgICAgICBvcHRpb25JZDogb3B0aW9uLmlkLFxyXG4gICAgICAgICAgICAgICAgICB2YWx1ZUlkOiBpZCxcclxuICAgICAgICAgICAgICAgIH07XHJcbiAgICAgICAgICAgICAgICBoaWRlT3B0aW9uVmFsdWVzLnB1c2goX2hpZGVPcHRpb25WYWx1ZSk7XHJcbiAgICAgICAgICAgICAgICB0aGlzLmNvbnNvbGUubG9nKFwiUHJvZHVjdERldGFpbHMgLSBoaWRlT3B0aW9uVmFsdWU6IFwiLCBfaGlkZU9wdGlvblZhbHVlKTtcclxuICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgICAgfSk7XHJcbiAgICB9XHJcblxyXG4gICAgaWYgKGhpZGVPcHRpb24gfHwgaGlkZU9wdGlvblZhbHVlcy5sZW5ndGggPiAwKSB7XHJcbiAgICAgIHJldHVybiB7IGhpZGVPcHRpb24sIGhpZGVPcHRpb25WYWx1ZXMgfTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIENoZWNrIGlmIHRoZSBvcHRpb24gYmVsb25ncyB0byB0aGUgZ3JvdXAgaW4gdGhlIGN1c3RvbSBmaWVsZCBgX19AZ3JvdXBgXHJcbiAgICpcclxuICAgKiBAcGFyYW0ge3tcclxuICAgKiAgIGN1c3RvbUZpZWxkOiB7XHJcbiAgICogICAgIG5hbWU6IHN0cmluZyxcclxuICAgKiAgICAgdmFsdWU6IHN0cmluZyxcclxuICAgKiAgIH0sXHJcbiAgICogICBvcHRpb246IHtcclxuICAgKiAgICAgaWQ6IE51bWJlcixcclxuICAgKiAgIH0sXHJcbiAgICogQHJldHVybnMge3sgZ3JvdXBOYW1lOiBzdHJpbmcsIGdyb3VwT3B0aW9uSWRzOiBBcnJheTxudW1iZXI+IH0gfCB1bmRlZmluZWR9XHJcbiAgICovXHJcbiAgY3VzdG9tRmllbGRNYXRjaEdyb3VwKHsgY3VzdG9tRmllbGQsIG9wdGlvbiB9KSB7XHJcbiAgICBjb25zdCBtID0gY3VzdG9tRmllbGQubmFtZS5tYXRjaCgvXl9fQGdyb3VwXFxzKyguKikkL2kpO1xyXG4gICAgaWYgKG0pIHtcclxuICAgICAgY29uc3QgZ3JvdXBOYW1lID0gbVsxXS50cmltKCk7XHJcbiAgICAgIGNvbnN0IGdyb3VwT3B0aW9uSWRzID0gY3VzdG9tRmllbGQudmFsdWVcclxuICAgICAgICAuc3BsaXQoXCI7XCIpXHJcbiAgICAgICAgLm1hcCgocykgPT4gcy50cmltKCkpIC8vIG9wdGlvbiBuYW1lc1xyXG4gICAgICAgIC5tYXAoKG9wdGlvbk5hbWUpID0+IHRoaXMucHJvZHVjdE9wdGlvbnMuZmluZCgoeyBkaXNwbGF5X25hbWUgfSkgPT4gZXF1YWxPcHRpb25TdHJpbmcoZGlzcGxheV9uYW1lLCBvcHRpb25OYW1lKSk/LmlkKVxyXG4gICAgICAgIC5maWx0ZXIoKGlkKSA9PiBpZCk7XHJcblxyXG4gICAgICBpZiAoZ3JvdXBPcHRpb25JZHMuaW5jbHVkZXMob3B0aW9uLmlkKSkge1xyXG4gICAgICAgIC8vIG9wdGlvbiBiZWxvbmdzIHRvIHRoZSBncm91cCBpbiB0aGlzIGN1c3RvbSBmaWVsZFxyXG4gICAgICAgIHRoaXMuY29uc29sZS5sb2coYFByb2R1Y3REZXRhaWxzIC0gZ3JvdXBOYW1lOiAke2dyb3VwTmFtZX0sIGdyb3VwT3B0aW9uSWRzOiAke2dyb3VwT3B0aW9uSWRzfWApO1xyXG4gICAgICAgIHJldHVybiB7IGdyb3VwTmFtZSwgZ3JvdXBPcHRpb25JZHMgfTtcclxuICAgICAgfVxyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogQ2hlY2sgaWYgdGhlIG9wdGlvbiB2YWx1ZSBoYXMgYSB0b29sdGlwIGluIHRoZSBjdXN0b20gZmllbGQgYF9fQHRvb2x0aXAgbmFtZVs6dmFsdWVdID0gdG9vbHRpcGBcclxuICAgKlxyXG4gICAqIEBwYXJhbSB7e1xyXG4gICAqICAgY3VzdG9tRmllbGQ6IHtcclxuICAgKiAgICAgbmFtZTogc3RyaW5nLFxyXG4gICAqICAgICB2YWx1ZTogc3RyaW5nLFxyXG4gICAqICAgfVxyXG4gICAqICAgb3B0aW9uOiB7XHJcbiAgICogICAgIGRpc3BsYXlfbmFtZSxcclxuICAgKiAgICAgdmFsdWVzOiBbe1xyXG4gICAqICAgICAgIGxhYmVsXHJcbiAgICogICAgIH1dXHJcbiAgICogICB9XHJcbiAgICogfX0gcGFyYW0wXHJcbiAgICogQHJldHVybnMge3sgdG9vbHRpcDogc3RyaW5nIH0gfCB7IHZhbHVlVG9vbHRpcHM6IHsgW3ZhbHVlSWQ6IG51bWJlcl06IHN0cmluZyB9IH0gfCB1bmRlZmluZWR9XHJcbiAgICovXHJcbiAgY3VzdG9tRmllbGRNYXRjaFRvb2x0aXAoeyBjdXN0b21GaWVsZCwgb3B0aW9uIH0pIHtcclxuICAgIGNvbnN0IG0gPSBjdXN0b21GaWVsZC5uYW1lLm1hdGNoKC9eX19AdG9vbHRpcFxccysoLiopJC9pKTtcclxuICAgIGlmIChtKSB7XHJcbiAgICAgIGNvbnN0IFtuYW1lLCB2YWx1ZV0gPSBtWzFdLnNwbGl0KFwiOlwiLCAyKS5tYXAoKHMpID0+IHMudHJpbSgpKTtcclxuICAgICAgY29uc3QgdG9vbHRpcCA9IGN1c3RvbUZpZWxkLnZhbHVlO1xyXG5cclxuICAgICAgLy8gc3RvcCBpZiBub3QgbWF0Y2ggb3B0aW9uIG5hbWVcclxuICAgICAgaWYgKCFuYW1lIHx8ICFlcXVhbE9wdGlvblN0cmluZyhvcHRpb24uZGlzcGxheV9uYW1lLCBuYW1lKSkgcmV0dXJuO1xyXG5cclxuICAgICAgaWYgKCF2YWx1ZSkge1xyXG4gICAgICAgIC8vIHRvb2x0aXAgZm9yIG9wdGlvbiBuYW1lXHJcbiAgICAgICAgdGhpcy5jb25zb2xlLmxvZyhgUHJvZHVjdERldGFpbHMgLSB0b29sdGlwIGZvciBvcHRpb24gXCIke25hbWV9XCIgPSBcIlwiXCIke3Rvb2x0aXB9XCJcIlwiYCk7XHJcbiAgICAgICAgcmV0dXJuIHsgdG9vbHRpcCB9O1xyXG4gICAgICB9XHJcblxyXG4gICAgICBjb25zdCB2YWx1ZVRvb2x0aXBzID0ge307XHJcblxyXG4gICAgICAvLyB0b29sdGlwIGZvciBvcHRpb24gdmFsdWVcclxuICAgICAgb3B0aW9uLnZhbHVlcy5mb3JFYWNoKCh7IGlkLCBsYWJlbCB9KSA9PiB7XHJcbiAgICAgICAgaWYgKGVxdWFsT3B0aW9uU3RyaW5nKGxhYmVsLCB2YWx1ZSkpIHtcclxuICAgICAgICAgIHRoaXMuY29uc29sZS5sb2coYFByb2R1Y3REZXRhaWxzIC0gdG9vbHRpcCBmb3Igb3B0aW9uIFwiJHtuYW1lfSA6ICR7dmFsdWV9XCIgPSBcIlwiXCIke3Rvb2x0aXB9XCJcIlwiYCk7XHJcbiAgICAgICAgICB2YWx1ZVRvb2x0aXBzW2lkXSA9IHRvb2x0aXA7XHJcbiAgICAgICAgfVxyXG4gICAgICB9KTtcclxuXHJcbiAgICAgIHJldHVybiB7IHZhbHVlVG9vbHRpcHMgfTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIENoZWNrIGlmIHRoZSBncm91cCBoYXMgYSB0b29sdGlwIGluIHRoZSBjdXN0b20gZmllbGQgYF9fQHRvb2x0aXAgKGdyb3VwIG5hbWUpID0gdG9vbHRpcGBcclxuICAgKiBAcGFyYW0ge3tcclxuICAgKiAgIGN1c3RvbUZpZWxkOiB7XHJcbiAgICogICAgIG5hbWU6IHN0cmluZyxcclxuICAgKiAgICAgdmFsdWU6IHN0cmluZyxcclxuICAgKiAgIH0sXHJcbiAgICogICBncm91cE5hbWU6IHN0cmluZ1xyXG4gICAqIH19IHBhcmFtMFxyXG4gICAqIEByZXR1cm5zIHtzdHJpbmcgfCB1bmRlZmluZWR9XHJcbiAgICovXHJcbiAgY3VzdG9tRmllbGRNYXRjaFRvb2x0aXBHcm91cCh7IGN1c3RvbUZpZWxkLCBncm91cE5hbWUgfSkge1xyXG4gICAgY29uc3QgbSA9IGN1c3RvbUZpZWxkLm5hbWUubWF0Y2goL15fX0B0b29sdGlwXFxzKyguKikkL2kpO1xyXG4gICAgaWYgKG0pIHtcclxuICAgICAgY29uc3QgbmFtZSA9IG1bMV0udHJpbSgpO1xyXG4gICAgICBjb25zdCB0b29sdGlwID0gY3VzdG9tRmllbGQudmFsdWU7XHJcblxyXG4gICAgICAvLyBzdG9wIGlmIG5vdCBtYXRjaCBncm91cCBuYW1lXHJcbiAgICAgIGlmICghbmFtZSB8fCAhZXF1YWxPcHRpb25TdHJpbmcoZ3JvdXBOYW1lLCBuYW1lKSkgcmV0dXJuO1xyXG5cclxuICAgICAgdGhpcy5jb25zb2xlLmxvZyhgUHJvZHVjdERldGFpbHMgLSB0b29sdGlwIGZvciBncm91cCBcIiR7bmFtZX1cIiA9IFwiXCJcIiR7dG9vbHRpcH1cIlwiXCJgKTtcclxuICAgICAgcmV0dXJuIHRvb2x0aXA7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBDaGVjayBpZiB0aGUgb3B0aW9uIHZhbHVlIGhhcyBhIHRvb2x0aXAgaGVhZGluZyBpbiB0aGUgY3VzdG9tIGZpZWxkIGBfX0B0b29sdGlwX2hlYWRpbmcgbmFtZTp2YWx1ZSA9IHRvb2x0aXAgaGVhZGluZ2BcclxuICAgKlxyXG4gICAqIEBwYXJhbSB7e1xyXG4gICAqICAgY3VzdG9tRmllbGQ6IHtcclxuICAgKiAgICAgbmFtZTogc3RyaW5nLFxyXG4gICAqICAgICB2YWx1ZTogc3RyaW5nLFxyXG4gICAqICAgfSxcclxuICAgKiAgIG9wdGlvbjoge1xyXG4gICAqICAgICBkaXNwbGF5X25hbWU6IHN0cmluZyxcclxuICAgKiAgICAgdmFsdWVzOiBbe1xyXG4gICAqICAgICAgIGlkOiBudW1iZXIsXHJcbiAgICogICAgICAgbGFiZWw6IHN0cmluZyxcclxuICAgKiAgICAgfV1cclxuICAgKiAgIH1cclxuICAgKiB9fSBwYXJhbTBcclxuICAgKiBAcmV0dXJucyB7eyBbdmFsdWVJZDogbnVtYmVyXTogc3RyaW5nIH0gfCB1bmRlZmluZWR9XHJcbiAgICovXHJcbiAgY3VzdG9tRmllbGRNYXRjaFRvb2x0aXBIZWFkaW5nKHsgY3VzdG9tRmllbGQsIG9wdGlvbiB9KSB7XHJcbiAgICBjb25zdCBtID0gY3VzdG9tRmllbGQubmFtZS5tYXRjaCgvXl9fQHRvb2x0aXBfaGVhZGluZ1xccysoLiopJC9pKTtcclxuICAgIGlmIChtKSB7XHJcbiAgICAgIGNvbnN0IFtuYW1lLCB2YWx1ZV0gPSBtWzFdLnNwbGl0KFwiOlwiLCAyKS5tYXAoKHMpID0+IHMudHJpbSgpKTtcclxuICAgICAgY29uc3QgaGVhZGluZyA9IGN1c3RvbUZpZWxkLnZhbHVlO1xyXG5cclxuICAgICAgLy8gc3RvcCBpZiBub3QgbWF0Y2ggb3B0aW9uIG5hbWUgb3Igbm90IHZhbHVlXHJcbiAgICAgIGlmICghbmFtZSB8fCAhdmFsdWUgfHwgIWVxdWFsT3B0aW9uU3RyaW5nKG9wdGlvbi5kaXNwbGF5X25hbWUsIG5hbWUpKSByZXR1cm47XHJcblxyXG4gICAgICBjb25zdCB2YWx1ZVRvb2x0aXBIZWFkaW5ncyA9IHt9O1xyXG5cclxuICAgICAgb3B0aW9uLnZhbHVlcy5mb3JFYWNoKCh7IGlkLCBsYWJlbCB9KSA9PiB7XHJcbiAgICAgICAgaWYgKGVxdWFsT3B0aW9uU3RyaW5nKGxhYmVsLCB2YWx1ZSkpIHtcclxuICAgICAgICAgIHRoaXMuY29uc29sZS5sb2coYFByb2R1Y3REZXRhaWxzIC0gdG9vbHRpcCBoZWFkaW5nIGZvciBvcHRpb24gXCIke25hbWV9IDogJHt2YWx1ZX1cIiA9IFwiXCJcIiR7aGVhZGluZ31cIlwiXCJgKTtcclxuICAgICAgICAgIHZhbHVlVG9vbHRpcEhlYWRpbmdzW2lkXSA9IGhlYWRpbmc7XHJcbiAgICAgICAgfVxyXG4gICAgICB9KTtcclxuXHJcbiAgICAgIHJldHVybiB2YWx1ZVRvb2x0aXBIZWFkaW5ncztcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIENoZWNrIGlmIHRoZSBvcHRpb24gbmFtZSBjb250YWlucyBpbiB0aGUgY3VzdG9tIGZpZWxkIGBfX0ByZW5hbWUgb3B0aW9uIG5hbWUgPSBuZXcgbmFtZWBcclxuICAgKiBhbmQgcmV0dXJuIHRoZSBuZXcgbmFtZVxyXG4gICAqXHJcbiAgICogQHBhcmFtIHtPYmplY3R9IHBhcmFtMFxyXG4gICAqIEBwYXJhbSB7T2JqZWN0fSBwYXJhbTAuY3VzdG9tRmllbGRcclxuICAgKiBAcGFyYW0ge3N0cmluZ30gcGFyYW0wLmN1c3RvbUZpZWxkLm5hbWVcclxuICAgKiBAcGFyYW0ge3N0cmluZ30gcGFyYW0wLmN1c3RvbUZpZWxkLnZhbHVlXHJcbiAgICogQHBhcmFtIHtPYmplY3R9IHBhcmFtMC5vcHRpb25cclxuICAgKiBAcGFyYW0ge3N0cmluZ30gcGFyYW0wLm9wdGlvbi5kaXNwbGF5X25hbWVcclxuICAgKiBAcmV0dXJucyB7c3RyaW5nIHwgdW5kZWZpbmVkfSBuZXcgb3B0aW9uIG5hbWVcclxuICAgKi9cclxuICBjdXN0b21GaWVsZE1hdGNoUmVuYW1lKHsgY3VzdG9tRmllbGQsIG9wdGlvbiB9KSB7XHJcbiAgICBjb25zdCBtID0gY3VzdG9tRmllbGQubmFtZS5tYXRjaCgvXl9fQHJlbmFtZVxccysoLiopJC9pKTtcclxuICAgIGlmIChtKSB7XHJcbiAgICAgIGNvbnN0IG5hbWUgPSBtWzFdLnRyaW0oKTtcclxuICAgICAgY29uc3QgbmV3TmFtZSA9IFN0cmluZyhjdXN0b21GaWVsZC52YWx1ZSkudHJpbSgpO1xyXG5cclxuICAgICAgLy8gc3RvcCBpZiBub3QgbWF0Y2ggb3B0aW9uIG5hbWVcclxuICAgICAgaWYgKCFuYW1lIHx8ICFlcXVhbE9wdGlvblN0cmluZyhvcHRpb24uZGlzcGxheV9uYW1lLCBuYW1lKSkgcmV0dXJuO1xyXG5cclxuICAgICAgdGhpcy5jb25zb2xlLmxvZyhgUHJvZHVjdERldGFpbHMgLSByZW5hbWUgb3B0aW9uIFwiJHtuYW1lfVwiIHRvIFwiJHtuZXdOYW1lfVwiYCk7XHJcbiAgICAgIHJldHVybiBuZXdOYW1lO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogQ2hlY2sgaWYgdGhlIG9wdGlvbiB2YWx1ZSBoYXMgYSBub24tc2FsZSBwcmljZSBpbiB0aGUgY3VzdG9tIGZpZWxkXHJcbiAgICogYF9fQG5vbnNhbGUgcHJpY2UgPSBvcHRpb24gbmFtZTogb3B0aW9uIHZhbHVlWzsgb3B0aW9uIG5hbWU6IG9wdGlvbiB2YWx1ZTsgLi4uXWBcclxuICAgKlxyXG4gICAqIEBwYXJhbSB7e1xyXG4gICAqICAgY3VzdG9tRmllbGQ6IHtcclxuICAgKiAgICAgbmFtZTogc3RyaW5nLFxyXG4gICAqICAgICB2YWx1ZTogc3RyaW5nLFxyXG4gICAqICAgfSxcclxuICAgKiAgIG9wdGlvbjoge1xyXG4gICAqICAgICBkaXNwbGF5X25hbWU6IHN0cmluZyxcclxuICAgKiAgICAgdmFsdWVzOiBbe1xyXG4gICAqICAgICAgIGlkOiBudW1iZXIsXHJcbiAgICogICAgICAgbGFiZWw6IHN0cmluZyxcclxuICAgKiAgICAgfV1cclxuICAgKiAgIH0sXHJcbiAgICogfX0gcGFyYW0wXHJcbiAgICogQHJldHVybnMge3sgW3ZhbHVlSWQ6IG51bWJlcl06IG51bWJlciB9fVxyXG4gICAqL1xyXG4gIGN1c3RvbUZpZWxkTWF0Y2hOb25TYWxlKHsgY3VzdG9tRmllbGQsIG9wdGlvbiB9KSB7XHJcbiAgICBjb25zdCB2YWx1ZU5vblNhbGVzID0ge307XHJcbiAgICBjb25zdCBtID0gY3VzdG9tRmllbGQubmFtZS5tYXRjaCgvXl9fQG5vbnNhbGVcXHMrKC4qKSQvaSk7XHJcbiAgICBpZiAobSkge1xyXG4gICAgICBjb25zdCBwcmljZSA9IE51bWJlcihtWzFdLnRyaW0oKSk7XHJcblxyXG4gICAgICAvLyBzcGxpdCBlYWNoIChvcHRpb24gbmFtZTogb3B0aW9uIHZhbHVlKSBwYWlyIHNlcGFyYXRlZCBieSBcIjtcIlxyXG4gICAgICBjdXN0b21GaWVsZC52YWx1ZS5zcGxpdChcIjtcIikuZm9yRWFjaCgoa3YpID0+IHtcclxuICAgICAgICAvLyBzcGxpdCBvcHRpb24gbmFtZSA6IG9wdGlvbiB2YWx1ZSBpbiBjdXN0b20gZmllbGQgdmFsdWUgc2VwYXJhdGVkIGJ5IFwiOlwiXHJcbiAgICAgICAgY29uc3QgW29wdGlvbk5hbWUsIHZhbHVlTGFiZWxdID0ga3Yuc3BsaXQoXCI6XCIsIDIpLm1hcCgocykgPT4gcy50cmltKCkpO1xyXG5cclxuICAgICAgICBpZiAoZXF1YWxPcHRpb25TdHJpbmcob3B0aW9uLmRpc3BsYXlfbmFtZSwgb3B0aW9uTmFtZSkpIHtcclxuICAgICAgICAgIC8vIG9wdGlvbiBuYW1lIGluIGN1c3RvbSBmaWVsZCBtYXRjaCB3aXRoIGN1cnJlbnQgb3B0aW9uXHJcblxyXG4gICAgICAgICAgLy8gZmluZCB0aGUgb3B0aW9uIHZhbHVlIElEIHRoYXQgbWF0Y2hlcyB3aXRoIHRoZSB2YWx1ZSBsYWJlbCBpbiBjdXN0b20gZmllbGRcclxuICAgICAgICAgIGNvbnN0IHZhbHVlSWQgPSBvcHRpb24udmFsdWVzLmZpbmQoKHsgbGFiZWwgfSkgPT4gZXF1YWxPcHRpb25TdHJpbmcobGFiZWwsIHZhbHVlTGFiZWwpKT8uaWQ7XHJcbiAgICAgICAgICBpZiAodmFsdWVJZCkge1xyXG4gICAgICAgICAgICAvLyByZXR1cm4gbm9uLXNhbGUgcHJpY2UgY29ycmVzcG9uZGluZyB0byB0aGUgb3B0aW9uIHZhbHVlIElEXHJcbiAgICAgICAgICAgIHZhbHVlTm9uU2FsZXNbdmFsdWVJZF0gPSBwcmljZTtcclxuICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICAgIH0pO1xyXG4gICAgfVxyXG4gICAgcmV0dXJuIHZhbHVlTm9uU2FsZXM7XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBGZXRjaCBzdG9yZSBzZXR0aW5ncyBpbmNsdWRpbmcgdGF4IGFuZCBhY3RpdmUgY3VycmVuY3lcclxuICAgKlxyXG4gICAqIEByZXR1cm5zIHtQcm9taXNlPHtcclxuICAgKiAgIHRheDogeyBwZHA6IG51bWJlciB9LFxyXG4gICAqICAgY3VycmVuY3k6IHtcclxuICAgKiAgICAgY29kZTogc3RyaW5nLFxyXG4gICAqICAgICBkaXNwbGF5OiB7IGRlY2ltYWxQbGFjZXM6IG51bWJlciwgZGVjaW1hbFRva2VuOiBzdHJpbmcsIHN5bWJvbDogc3RyaW5nLCBzeW1ib2xQbGFjZW1lbnQ6IHN0cmluZywgdGhvdXNhbmRzVG9rZW46IHN0cmluZyB9LFxyXG4gICAqICAgICBleGNoYW5nZVJhdGU6IG51bWJlciwgbmFtZTogc3RyaW5nLFxyXG4gICAqICAgfSxcclxuICAgKiAgIGRlZmF1bHRDdXJyZW5jeToge1xyXG4gICAqICAgICBjb2RlOiBzdHJpbmcsXHJcbiAgICogICAgIGRpc3BsYXk6IHsgZGVjaW1hbFBsYWNlczogbnVtYmVyLCBkZWNpbWFsVG9rZW46IHN0cmluZywgc3ltYm9sOiBzdHJpbmcsIHN5bWJvbFBsYWNlbWVudDogc3RyaW5nLCB0aG91c2FuZHNUb2tlbjogc3RyaW5nIH0sXHJcbiAgICogICAgIGV4Y2hhbmdlUmF0ZTogbnVtYmVyLCBuYW1lOiBzdHJpbmcsXHJcbiAgICogICB9LFxyXG4gICAqIH0+XHJcbiAgICovXHJcbiAgYXN5bmMgZmV0Y2hTZXR0aW5ncygpIHtcclxuICAgIGlmIChjYWNoZWRTZXR0aW5ncykgcmV0dXJuIGNhY2hlZFNldHRpbmdzO1xyXG5cclxuICAgIGNvbnN0IHJlc3AgPSBhd2FpdCAkLmFqYXgoe1xyXG4gICAgICB1cmw6IFwiL2dyYXBocWxcIixcclxuICAgICAgbWV0aG9kOiBcIlBPU1RcIixcclxuICAgICAgY29udGVudFR5cGU6IFwiYXBwbGljYXRpb24vanNvblwiLFxyXG4gICAgICBoZWFkZXJzOiB7XHJcbiAgICAgICAgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsXHJcbiAgICAgICAgQXV0aG9yaXphdGlvbjogYEJlYXJlciAke3RoaXMuY29udGV4dC5ncmFwaFFMVG9rZW59YCxcclxuICAgICAgfSxcclxuICAgICAgeGhyRmllbGRzOiB7XHJcbiAgICAgICAgd2l0aENyZWRlbnRpYWxzOiB0cnVlLFxyXG4gICAgICB9LFxyXG4gICAgICBkYXRhOiBKU09OLnN0cmluZ2lmeSh7XHJcbiAgICAgICAgcXVlcnk6IGBcclxuICAgICAgICAgICAgICAgICAgICBxdWVyeSAoXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICRjdXJyZW5jeUNvZGU6IGN1cnJlbmN5Q29kZSFcclxuICAgICAgICAgICAgICAgICAgICAgICAgJGRlZmF1bHRDdXJyZW5jeUNvZGU6IGN1cnJlbmN5Q29kZSFcclxuICAgICAgICAgICAgICAgICAgICApIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgc2l0ZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjdXJyZW5jeShjdXJyZW5jeUNvZGU6ICRjdXJyZW5jeUNvZGUpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuLi5DdXJyZW5jeUZpZWxkc1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZGVmYXVsdEN1cnJlbmN5OiBjdXJyZW5jeShjdXJyZW5jeUNvZGU6ICRkZWZhdWx0Q3VycmVuY3lDb2RlKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLi4uQ3VycmVuY3lGaWVsZHNcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHNldHRpbmdzIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0YXgge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBwZHBcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgZnJhZ21lbnQgQ3VycmVuY3lGaWVsZHMgb24gQ3VycmVuY3kge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICBjb2RlXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGRpc3BsYXkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZGVjaW1hbFBsYWNlc1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZGVjaW1hbFRva2VuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzeW1ib2xcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHN5bWJvbFBsYWNlbWVudFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgdGhvdXNhbmRzVG9rZW5cclxuICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBleGNoYW5nZVJhdGVcclxuICAgICAgICAgICAgICAgICAgICAgICAgbmFtZVxyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIGAsXHJcbiAgICAgICAgdmFyaWFibGVzOiB7XHJcbiAgICAgICAgICBjdXJyZW5jeUNvZGU6IHRoaXMuY29udGV4dC5hY3RpdmVfY3VycmVuY3lfY29kZSxcclxuICAgICAgICAgIGRlZmF1bHRDdXJyZW5jeUNvZGU6IHRoaXMuY29udGV4dC5kZWZhdWx0X2N1cnJlbmN5X2NvZGUsXHJcbiAgICAgICAgfSxcclxuICAgICAgfSksXHJcbiAgICB9KTtcclxuXHJcbiAgICBjYWNoZWRTZXR0aW5ncyA9IHtcclxuICAgICAgLi4ucmVzcC5kYXRhLnNpdGUuc2V0dGluZ3MsXHJcbiAgICAgIGN1cnJlbmN5OiByZXNwLmRhdGEuc2l0ZS5jdXJyZW5jeSxcclxuICAgIH07XHJcblxyXG4gICAgcmV0dXJuIGNhY2hlZFNldHRpbmdzO1xyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogRmV0Y2ggb3B0aW9uIHByaWNlc1xyXG4gICAqXHJcbiAgICogQHBhcmFtIHtBcnJheTx7IGlkOiBudW1iZXIsIHZhbHVlczogQXJyYXk8eyBpZDogbnVtYmVyIH0+IH0+fSBzaG93T3B0aW9uc1xyXG4gICAqIEBwYXJhbSB7Rm9ybURhdGF9IGZvcm1EYXRhXHJcbiAgICogQHJldHVybnMge1Byb21pc2U8QXJyYXk8e1xyXG4gICAqICAgb3B0aW9uSWQ6IG51bWJlcnxudWxsLFxyXG4gICAqICAgdmFsdWVJZDogbnVtYmVyfG51bGwsXHJcbiAgICogICBwcmljZXNXaXRoVGF4OiB7XHJcbiAgICogICAgIGJhc2VQcmljZTogeyB2YWx1ZTogbnVtYmVyLCBjdXJyZW5jeUNvZGU6IHN0cmluZyB9LFxyXG4gICAqICAgICBwcmljZTogeyB2YWx1ZTogbnVtYmVyLCBjdXJyZW5jeUNvZGU6IHN0cmluZyB9LFxyXG4gICAqICAgICBzYWxlUHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSxcclxuICAgKiAgIH0sXHJcbiAgICogICBwcmljZXNXaXRob3V0VGF4OiB7XHJcbiAgICogICAgIGJhc2VQcmljZTogeyB2YWx1ZTogbnVtYmVyLCBjdXJyZW5jeUNvZGU6IHN0cmluZyB9LFxyXG4gICAqICAgICBwcmljZTogeyB2YWx1ZTogbnVtYmVyLCBjdXJyZW5jeUNvZGU6IHN0cmluZyB9LFxyXG4gICAqICAgICBzYWxlUHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSxcclxuICAgKiAgIH0sXHJcbiAgICogICBhZGp1c3RlZFByaWNlc1dpdGhUYXg6IHtcclxuICAgKiAgICAgYmFzZVByaWNlOiB7IHZhbHVlOiBudW1iZXIsIGN1cnJlbmN5Q29kZTogc3RyaW5nIH0sXHJcbiAgICogICAgIHByaWNlOiB7IHZhbHVlOiBudW1iZXIsIGN1cnJlbmN5Q29kZTogc3RyaW5nIH0sXHJcbiAgICogICAgIG5vblNhbGVQcmljZVZhbHVlOiBudW1iZXIsXHJcbiAgICogICB9LFxyXG4gICAqICAgYWRqdXN0ZWRQcmljZXNXaXRob3V0VGF4OiB7XHJcbiAgICogICAgIGJhc2VQcmljZTogeyB2YWx1ZTogbnVtYmVyLCBjdXJyZW5jeUNvZGU6IHN0cmluZyB9LFxyXG4gICAqICAgICBwcmljZTogeyB2YWx1ZTogbnVtYmVyLCBjdXJyZW5jeUNvZGU6IHN0cmluZyB9LFxyXG4gICAqICAgICBub25TYWxlUHJpY2VWYWx1ZTogbnVtYmVyLFxyXG4gICAqICAgfSxcclxuICAgKiB9Pj59XHJcbiAgICovXHJcbiAgYXN5bmMgZmV0Y2hPcHRpb25QcmljZXMoc2hvd09wdGlvbnMsIGZvcm1EYXRhKSB7XHJcbiAgICBjb25zdCBzZWxlY3RlZE9wdGlvblZhbHVlSWRzID0gW107XHJcblxyXG4gICAgZm9ybURhdGEuZW50cmllcygpLmZvckVhY2goKFtrZXksIHZhbHVlXSkgPT4ge1xyXG4gICAgICBjb25zdCBtID0ga2V5Lm1hdGNoKC9eYXR0cmlidXRlXFxbKFxcZCspXFxdJC8pO1xyXG4gICAgICBpZiAobSkge1xyXG4gICAgICAgIGNvbnN0IG9wdGlvbkVudGl0eUlkID0gTnVtYmVyKG1bMV0pO1xyXG4gICAgICAgIGNvbnN0IHZhbHVlRW50aXR5SWQgPSBOdW1iZXIodmFsdWUpO1xyXG5cclxuICAgICAgICBpZiAodmFsdWVFbnRpdHlJZCkge1xyXG4gICAgICAgICAgaWYgKCFzaG93T3B0aW9ucy5maW5kKCh7IGlkIH0pID0+IGlkID09PSBvcHRpb25FbnRpdHlJZCkpIHtcclxuICAgICAgICAgICAgc2VsZWN0ZWRPcHRpb25WYWx1ZUlkcy5wdXNoKHsgb3B0aW9uRW50aXR5SWQsIHZhbHVlRW50aXR5SWQgfSk7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICB9XHJcbiAgICB9KTtcclxuXHJcbiAgICAvLyBjb21ib3NbMF0gaXMgdGhlIGJhc2VsaW5lIChhbHJlYWR5IHNlbGVjdGVkIG9wdGlvbnMpOyB0aGUgcmVzdCBhcmUgb25lIGNhbmRpZGF0ZSB2YWx1ZSBlYWNoXHJcbiAgICBjb25zdCBjb21ib3MgPSBbc2VsZWN0ZWRPcHRpb25WYWx1ZUlkc107XHJcbiAgICBjb25zdCBjb21ib3NNZXRhID0gW251bGxdO1xyXG5cclxuICAgIC8vIFZhcmlhbnQgb3B0aW9ucyAodGhvc2UgdGhhdCBjcmVhdGUgYSBTS1UpIG9ubHkgcmV0dXJuIHRoZSBTS1UncyBwcmljZSB3aGVuIGV2ZXJ5IHZhcmlhbnQgb3B0aW9uIGlzIHNwZWNpZmllZFxyXG4gICAgY29uc3QgdmFyaWFudElkcyA9IG5ldyBTZXQoXHJcbiAgICAgIHRoaXMuJHNjb3BlXHJcbiAgICAgICAgLmZpbmQoJ1tkYXRhLXByb2R1Y3QtYXR0cmlidXRlLXN0YXRlPVwidmFyaWFudF9vcHRpb25cIl0nKVxyXG4gICAgICAgIC5tYXAoKF9pLCBlbCkgPT4gTnVtYmVyKCQoZWwpLmF0dHIoXCJkYXRhLXByb2R1Y3QtYXR0cmlidXRlLWlkXCIpKSlcclxuICAgICAgICAuZ2V0KCksXHJcbiAgICApO1xyXG4gICAgY29uc3Qgc2VsZWN0ZWRWYXJpYW50VmFsdWVJZHMgPSBbXTtcclxuXHJcbiAgICBmb3JtRGF0YS5lbnRyaWVzKCkuZm9yRWFjaCgoW2tleSwgdmFsdWVdKSA9PiB7XHJcbiAgICAgIGNvbnN0IG0gPSBrZXkubWF0Y2goL15hdHRyaWJ1dGVcXFsoXFxkKylcXF0kLyk7XHJcbiAgICAgIGlmIChtICYmIHZhcmlhbnRJZHMuaGFzKE51bWJlcihtWzFdKSkgJiYgTnVtYmVyKHZhbHVlKSkge1xyXG4gICAgICAgIHNlbGVjdGVkVmFyaWFudFZhbHVlSWRzLnB1c2goeyBvcHRpb25FbnRpdHlJZDogTnVtYmVyKG1bMV0pLCB2YWx1ZUVudGl0eUlkOiBOdW1iZXIodmFsdWUpIH0pO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuXHJcbiAgICAvLyBwZXIgdmFyaWFudCBvcHRpb246IFNLVSBvZiB0aGUgb3RoZXIgc2VsZWN0ZWQgdmFyaWFudHMgKyB0aGlzIG9wdGlvbidzIGZpcnN0IChzdGFuZGFyZCkgdmFsdWVcclxuICAgIGNvbnN0IHZhcmlhbnRCYXNlbGluZUluZGV4ZXMgPSB7fTtcclxuICAgIGNvbnN0IGNhbmRpZGF0ZXMgPSBbXTtcclxuXHJcbiAgICBzaG93T3B0aW9ucy5mb3JFYWNoKChvcHRpb24pID0+IHtcclxuICAgICAgY29uc3QgdmFsdWVzID0gb3B0aW9uLnZhbHVlcyB8fCAob3B0aW9uLnZhbHVlID8gW3sgaWQ6IG9wdGlvbi52YWx1ZSB9XSA6IFtdKTtcclxuICAgICAgY29uc3QgaXNWYXJpYW50ID0gdmFyaWFudElkcy5oYXMob3B0aW9uLmlkKTtcclxuICAgICAgY29uc3Qgb3RoZXJWYXJpYW50cyA9IGlzVmFyaWFudCA/IHNlbGVjdGVkVmFyaWFudFZhbHVlSWRzLmZpbHRlcigoeyBvcHRpb25FbnRpdHlJZCB9KSA9PiBvcHRpb25FbnRpdHlJZCAhPT0gb3B0aW9uLmlkKSA6IFtdO1xyXG5cclxuICAgICAgaWYgKGlzVmFyaWFudCAmJiB2YWx1ZXMubGVuZ3RoID4gMCkge1xyXG4gICAgICAgIHZhcmlhbnRCYXNlbGluZUluZGV4ZXNbb3B0aW9uLmlkXSA9IGNvbWJvcy5sZW5ndGg7XHJcbiAgICAgICAgY29tYm9zLnB1c2goWy4uLm90aGVyVmFyaWFudHMsIHsgb3B0aW9uRW50aXR5SWQ6IG9wdGlvbi5pZCwgdmFsdWVFbnRpdHlJZDogdmFsdWVzWzBdLmlkIH1dKTtcclxuICAgICAgICBjb21ib3NNZXRhLnB1c2gobnVsbCk7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIHZhbHVlcy5mb3JFYWNoKCh2YWx1ZSkgPT4ge1xyXG4gICAgICAgIGNhbmRpZGF0ZXMucHVzaCh7XHJcbiAgICAgICAgICBjb21ibzogWy4uLnNlbGVjdGVkT3B0aW9uVmFsdWVJZHMsIC4uLm90aGVyVmFyaWFudHMsIHsgb3B0aW9uRW50aXR5SWQ6IG9wdGlvbi5pZCwgdmFsdWVFbnRpdHlJZDogdmFsdWUuaWQgfV0sXHJcbiAgICAgICAgICBtZXRhOiB7IG9wdGlvbklkOiBvcHRpb24uaWQsIHZhbHVlSWQ6IHZhbHVlLmlkIH0sXHJcbiAgICAgICAgfSk7XHJcbiAgICAgIH0pO1xyXG4gICAgfSk7XHJcblxyXG4gICAgY2FuZGlkYXRlcy5mb3JFYWNoKCh7IGNvbWJvLCBtZXRhIH0pID0+IHtcclxuICAgICAgY29tYm9zLnB1c2goY29tYm8pO1xyXG4gICAgICBjb21ib3NNZXRhLnB1c2gobWV0YSk7XHJcbiAgICB9KTtcclxuXHJcbiAgICBjb25zdCBwcm9kdWN0cyA9IGF3YWl0IHRoaXMuZmV0Y2hPcHRpb25QcmljZXNCYXRjaChjb21ib3MpO1xyXG4gICAgY29uc3QgcHJldiA9IHByb2R1Y3RzWzBdO1xyXG4gICAgY29uc3QgdmFyaWFudEJhc2VsaW5lcyA9IHt9O1xyXG4gICAgT2JqZWN0LmVudHJpZXModmFyaWFudEJhc2VsaW5lSW5kZXhlcykuZm9yRWFjaCgoW29wdGlvbklkLCBpbmRleF0pID0+IHtcclxuICAgICAgdmFyaWFudEJhc2VsaW5lc1tvcHRpb25JZF0gPSBwcm9kdWN0c1tpbmRleF07XHJcbiAgICB9KTtcclxuICAgIGNvbnN0IHNlbGVjdGlvbnMgPSBwcm9kdWN0cy5tYXAoKHByb2R1Y3QsIGkpID0+IChjb21ib3NNZXRhW2ldID8geyAuLi5jb21ib3NNZXRhW2ldLCAuLi5wcm9kdWN0IH0gOiBudWxsKSkuZmlsdGVyKEJvb2xlYW4pO1xyXG5cclxuICAgIHNlbGVjdGlvbnMuZm9yRWFjaCgoc2VsZWN0aW9uKSA9PiB7XHJcbiAgICAgIC8vIHZhcmlhbnQgb3B0aW9ucyBuZWVkIHRoZSBmdWxsIFNLVSBjb21iaW5hdGlvbiwgc28gdGhleSBjb21wYXJlIGFnYWluc3QgdGhlaXIgb3duIGJhc2VsaW5lXHJcbiAgICAgIGNvbnN0IGJhc2UgPSB2YXJpYW50QmFzZWxpbmVzW3NlbGVjdGlvbi5vcHRpb25JZF0gfHwgcHJldjtcclxuXHJcbiAgICAgIGlmIChzZWxlY3Rpb24ucHJpY2VzV2l0aFRheCkge1xyXG4gICAgICAgIC8vIGNhbGN1bGF0ZSB0aGUgbm9uLXNhbGUgcHJpY2UgYmFzZWQgb24gdGhlIHByZXZpb3VzIHByaWNlIGFuZCB0aGUgY3VycmVudCBwcmljZVxyXG4gICAgICAgIC8vIGNvbnNpZGVyIGFsbCBub3cgcHJpY2UgYW5kIHJlZ3VsYXIgcHJpY2VcclxuICAgICAgICBsZXQgbm9uU2FsZVByaWNlV2l0aFRheCA9XHJcbiAgICAgICAgICBzZWxlY3Rpb24ucHJpY2VzV2l0aFRheD8ucHJpY2UudmFsdWUgLSBiYXNlLnByaWNlc1dpdGhUYXg/LnByaWNlLnZhbHVlIHx8XHJcbiAgICAgICAgICBzZWxlY3Rpb24ucHJpY2VzV2l0aFRheD8uYmFzZVByaWNlLnZhbHVlIC0gYmFzZS5wcmljZXNXaXRoVGF4Py5iYXNlUHJpY2UudmFsdWUgfHxcclxuICAgICAgICAgIC8vIHx8IHNlbGVjdGlvbi5wcmljZXNXaXRoVGF4Py5wcmljZS52YWx1ZSAtIHNlbGVjdGlvbi5wcmljZXNXaXRoVGF4Py5iYXNlUHJpY2UudmFsdWVcclxuICAgICAgICAgIG51bGw7XHJcblxyXG4gICAgICAgIC8vIHJlbW92ZSBub24tc2FsZSBwcmljZSBpZiBpdCdzIGxlc3MgdGhhbiB0aGUgY3VycmVudCBwcmljZVxyXG4gICAgICAgIGlmIChub25TYWxlUHJpY2VXaXRoVGF4IDw9IHNlbGVjdGlvbi5wcmljZXNXaXRoVGF4LnByaWNlLnZhbHVlIC0gYmFzZS5wcmljZXNXaXRoVGF4LnByaWNlLnZhbHVlKSB7XHJcbiAgICAgICAgICBub25TYWxlUHJpY2VXaXRoVGF4ID0gbnVsbDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1wYXJhbS1yZWFzc2lnblxyXG4gICAgICAgIHNlbGVjdGlvbi5hZGp1c3RlZFByaWNlc1dpdGhUYXggPSB7XHJcbiAgICAgICAgICBiYXNlUHJpY2U6IHtcclxuICAgICAgICAgICAgLi4uc2VsZWN0aW9uLnByaWNlc1dpdGhUYXguYmFzZVByaWNlLFxyXG4gICAgICAgICAgICB2YWx1ZTogc2VsZWN0aW9uLnByaWNlc1dpdGhUYXguYmFzZVByaWNlLnZhbHVlIC0gYmFzZS5wcmljZXNXaXRoVGF4LmJhc2VQcmljZS52YWx1ZSxcclxuICAgICAgICAgIH0sXHJcbiAgICAgICAgICBwcmljZToge1xyXG4gICAgICAgICAgICAuLi5zZWxlY3Rpb24ucHJpY2VzV2l0aFRheC5wcmljZSxcclxuICAgICAgICAgICAgdmFsdWU6IHNlbGVjdGlvbi5wcmljZXNXaXRoVGF4LnByaWNlLnZhbHVlIC0gYmFzZS5wcmljZXNXaXRoVGF4LnByaWNlLnZhbHVlLFxyXG4gICAgICAgICAgfSxcclxuICAgICAgICAgIG5vblNhbGVQcmljZVZhbHVlOiBub25TYWxlUHJpY2VXaXRoVGF4LFxyXG4gICAgICAgIH07XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGlmIChzZWxlY3Rpb24ucHJpY2VzV2l0aG91dFRheCkge1xyXG4gICAgICAgIC8vIGNhbGN1bGF0ZSB0aGUgbm9uLXNhbGUgcHJpY2UgYmFzZWQgb24gdGhlIHByZXZpb3VzIHByaWNlIGFuZCB0aGUgY3VycmVudCBwcmljZVxyXG4gICAgICAgIC8vIGNvbnNpZGVyIGFsbCBub3cgcHJpY2UgYW5kIHJlZ3VsYXIgcHJpY2VcclxuICAgICAgICBsZXQgbm9uU2FsZVByaWNlV2l0aG91dFRheCA9XHJcbiAgICAgICAgICBzZWxlY3Rpb24ucHJpY2VzV2l0aG91dFRheD8ucHJpY2UudmFsdWUgLSBiYXNlLnByaWNlc1dpdGhvdXRUYXg/LnByaWNlLnZhbHVlIHx8XHJcbiAgICAgICAgICBzZWxlY3Rpb24ucHJpY2VzV2l0aG91dFRheD8uYmFzZVByaWNlLnZhbHVlIC0gYmFzZS5wcmljZXNXaXRob3V0VGF4Py5iYXNlUHJpY2UudmFsdWUgfHxcclxuICAgICAgICAgIC8vIHx8IHNlbGVjdGlvbi5wcmljZXNXaXRob3V0VGF4Py5wcmljZS52YWx1ZSAtIHNlbGVjdGlvbi5wcmljZXNXaXRob3V0VGF4Py5iYXNlUHJpY2UudmFsdWVcclxuICAgICAgICAgIG51bGw7XHJcblxyXG4gICAgICAgIC8vIHJlbW92ZSBub24tc2FsZSBwcmljZSBpZiBpdCdzIGxlc3MgdGhhbiB0aGUgY3VycmVudCBwcmljZVxyXG4gICAgICAgIGlmIChub25TYWxlUHJpY2VXaXRob3V0VGF4IDw9IHNlbGVjdGlvbi5wcmljZXNXaXRob3V0VGF4LnByaWNlLnZhbHVlIC0gYmFzZS5wcmljZXNXaXRob3V0VGF4LnByaWNlLnZhbHVlKSB7XHJcbiAgICAgICAgICBub25TYWxlUHJpY2VXaXRob3V0VGF4ID0gbnVsbDtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1wYXJhbS1yZWFzc2lnblxyXG4gICAgICAgIHNlbGVjdGlvbi5hZGp1c3RlZFByaWNlc1dpdGhvdXRUYXggPSB7XHJcbiAgICAgICAgICBiYXNlUHJpY2U6IHtcclxuICAgICAgICAgICAgLi4uc2VsZWN0aW9uLnByaWNlc1dpdGhvdXRUYXguYmFzZVByaWNlLFxyXG4gICAgICAgICAgICB2YWx1ZTogc2VsZWN0aW9uLnByaWNlc1dpdGhvdXRUYXguYmFzZVByaWNlLnZhbHVlIC0gYmFzZS5wcmljZXNXaXRob3V0VGF4LmJhc2VQcmljZS52YWx1ZSxcclxuICAgICAgICAgIH0sXHJcbiAgICAgICAgICBwcmljZToge1xyXG4gICAgICAgICAgICAuLi5zZWxlY3Rpb24ucHJpY2VzV2l0aG91dFRheC5wcmljZSxcclxuICAgICAgICAgICAgdmFsdWU6IHNlbGVjdGlvbi5wcmljZXNXaXRob3V0VGF4LnByaWNlLnZhbHVlIC0gYmFzZS5wcmljZXNXaXRob3V0VGF4LnByaWNlLnZhbHVlLFxyXG4gICAgICAgICAgfSxcclxuICAgICAgICAgIG5vblNhbGVQcmljZVZhbHVlOiBub25TYWxlUHJpY2VXaXRob3V0VGF4LFxyXG4gICAgICAgIH07XHJcbiAgICAgIH1cclxuICAgIH0pO1xyXG5cclxuICAgIHRoaXMuY29uc29sZS5sb2coXCJQcm9kdWN0RGV0YWlscyAtIGZldGNoT3B0aW9uUHJpY2VzIHJldHVybnM6IFwiLCBzZWxlY3Rpb25zKTtcclxuICAgIHJldHVybiBbcHJldiwgLi4uc2VsZWN0aW9uc107XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBGZXRjaCBwcm9kdWN0IHByaWNlIGZyb20gc3BlY2lmaWMgb3B0aW9uc1xyXG4gICAqXHJcbiAgICogQHBhcmFtIHtBcnJheTx7IG9wdGlvbkVudGl0eUlkOiBudW1iZXIsIHZhbHVlRW50aXR5SWQ6IG51bWJlcn0+fSBvcHRpb25WYWx1ZUlkc1xyXG4gICAqIEBwYXJhbSB7Ym9vbGVhbn0gaXNWYXJpYW50IGZldGNoIHRoZSBtYXRjaGluZyBTS1UvdmFyaWFudCdzIG93biBwcmljZSBpbnN0ZWFkIG9mIHRoZSBiYXNlIHByb2R1Y3QgKyBtb2RpZmllcnNcclxuICAgKiBAcmV0dXJucyB7UHJvbWlzZTx7IHByaWNlc1dpdGhUYXg6IHsgYmFzZVByaWNlOiB7IHZhbHVlOiBudW1iZXIsIGN1cnJlbmN5Q29kZTogc3RyaW5nIH0sIHByaWNlOiB7IHZhbHVlOiBudW1iZXIsIGN1cnJlbmN5Q29kZTogc3RyaW5nIH0sIHNhbGVQcmljZTogeyB2YWx1ZTogbnVtYmVyLCBjdXJyZW5jeUNvZGU6IHN0cmluZyB9IH0sIHByaWNlc1dpdGhvdXRUYXg6IHsgYmFzZVByaWNlOiB7IHZhbHVlOiBudW1iZXIsIGN1cnJlbmN5Q29kZTogc3RyaW5nIH0sIHByaWNlOiB7IHZhbHVlOiBudW1iZXIsIGN1cnJlbmN5Q29kZTogc3RyaW5nIH0sIHNhbGVQcmljZTogeyB2YWx1ZTogbnVtYmVyLCBjdXJyZW5jeUNvZGU6IHN0cmluZyB9IH0gfT5cclxuICAgKi9cclxuICBhc3luYyBmZXRjaE9wdGlvblByaWNlKG9wdGlvblZhbHVlSWRzKSB7XHJcbiAgICBjb25zdCBbcHJvZHVjdF0gPSBhd2FpdCB0aGlzLmZldGNoT3B0aW9uUHJpY2VzQmF0Y2goW29wdGlvblZhbHVlSWRzXSk7XHJcbiAgICByZXR1cm4gcHJvZHVjdDtcclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIEZldGNoIHByaWNlcyBmb3IgbXVsdGlwbGUgb3B0aW9uLXZhbHVlIGNvbWJpbmF0aW9ucywgbWVyZ2luZyBhcyBtYW55IGFzIHBvc3NpYmxlIGludG8gYVxyXG4gICAqIHNpbmdsZSBHcmFwaFFMIHJlcXVlc3QgKHZpYSBhbGlhc2VzKSBpbnN0ZWFkIG9mIG9uZSByZXF1ZXN0IHBlciBjb21iaW5hdGlvbiwgdG8gY3V0IGRvd25cclxuICAgKiBvbiB0aGUgbnVtYmVyIG9mIG5ldHdvcmsgcm91bmQtdHJpcHMgKHRoZSBtYWluIGNvc3QsIG5vdCBwYXlsb2FkIHNpemUpLlxyXG4gICAqXHJcbiAgICogQHBhcmFtIHtBcnJheTxBcnJheTx7IG9wdGlvbkVudGl0eUlkOiBudW1iZXIsIHZhbHVlRW50aXR5SWQ6IG51bWJlcn0+Pn0gY29tYm9zXHJcbiAgICogQHBhcmFtIHtBcnJheTxib29sZWFuPn0gaXNWYXJpYW50RmxhZ3MgcGVyLWNvbWJvOiBsb29rIHVwIHRoZSBtYXRjaGluZyB2YXJpYW50L1NLVSBwcmljZVxyXG4gICAqICAgKG5lZWRlZCBmb3IgXCJ2YXJpYW50IG9wdGlvblwiIGF0dHJpYnV0ZXMsIHdoaWNoIGRlZmluZSBzZXBhcmF0ZSBTS1VzKSBpbnN0ZWFkIG9mIHRoZVxyXG4gICAqICAgYmFzZSBwcm9kdWN0IHByaWNlICsgbW9kaWZpZXIgYWRqdXN0bWVudFxyXG4gICAqIEByZXR1cm5zIHtQcm9taXNlPEFycmF5PHsgcHJpY2VzV2l0aFRheDogb2JqZWN0LCBwcmljZXNXaXRob3V0VGF4OiBvYmplY3QgfT4+fSByZXN1bHRzLCBzYW1lIG9yZGVyL2xlbmd0aCBhcyBgY29tYm9zYFxyXG4gICAqL1xyXG4gIGFzeW5jIGZldGNoT3B0aW9uUHJpY2VzQmF0Y2goY29tYm9zKSB7XHJcbiAgICBjb25zdCBCQVRDSF9DSFVOS19TSVpFID0gODtcclxuICAgIGNvbnN0IGNhY2hlS2V5cyA9IGNvbWJvcy5tYXAoKGNvbWJvKSA9PiBgcHJvZHVjdDoke0pTT04uc3RyaW5naWZ5KGNvbWJvKX1gKTtcclxuICAgIGNvbnN0IHVuY2FjaGVkSW5kZXhlcyA9IGNhY2hlS2V5cy5tYXAoKGtleSwgaW5kZXgpID0+ICh0aGlzLmZldGNoT3B0aW9uUHJpY2VDYWNoZVtrZXldID8gbnVsbCA6IGluZGV4KSkuZmlsdGVyKChpbmRleCkgPT4gaW5kZXggIT09IG51bGwpO1xyXG5cclxuICAgIGNvbnN0IGNodW5rcyA9IFtdO1xyXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB1bmNhY2hlZEluZGV4ZXMubGVuZ3RoOyBpICs9IEJBVENIX0NIVU5LX1NJWkUpIHtcclxuICAgICAgY2h1bmtzLnB1c2godW5jYWNoZWRJbmRleGVzLnNsaWNlKGksIGkgKyBCQVRDSF9DSFVOS19TSVpFKSk7XHJcbiAgICB9XHJcblxyXG4gICAgYXdhaXQgaGFuZGxlUHJvbWlzZXNXaXRoTGltaXQoXHJcbiAgICAgIGNodW5rcy5tYXAoKGNodW5rSW5kZXhlcykgPT4gYXN5bmMgKCkgPT4ge1xyXG4gICAgICAgIGNvbnN0IHZhcmlhYmxlRGVmcyA9IGNodW5rSW5kZXhlcy5tYXAoKGkpID0+IGAkb3B0aW9uVmFsdWVJZHMke2l9OiBbT3B0aW9uVmFsdWVJZCFdYCkuam9pbihcIiwgXCIpO1xyXG4gICAgICAgIGNvbnN0IGFsaWFzRmllbGRzID0gY2h1bmtJbmRleGVzXHJcbiAgICAgICAgICAubWFwKFxyXG4gICAgICAgICAgICAoaSkgPT4gYFxyXG4gICAgICAgICAgICAgICAgZiR7aX06IHByb2R1Y3QoZW50aXR5SWQ6ICRwcm9kdWN0SWQsIG9wdGlvblZhbHVlSWRzOiAkb3B0aW9uVmFsdWVJZHMke2l9KSB7XHJcbiAgICAgICAgICAgICAgICAgICAgcHJpY2VzV2l0aFRheDogcHJpY2VzKGN1cnJlbmN5Q29kZTogJGN1cnJlbmN5Q29kZSwgaW5jbHVkZVRheDogdHJ1ZSkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAuLi5QcmljZUZpZWxkc1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICBwcmljZXNXaXRob3V0VGF4OiBwcmljZXMoY3VycmVuY3lDb2RlOiAkY3VycmVuY3lDb2RlLCBpbmNsdWRlVGF4OiBmYWxzZSkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAuLi5QcmljZUZpZWxkc1xyXG4gICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgYCxcclxuICAgICAgICAgIClcclxuICAgICAgICAgIC5qb2luKFwiXFxuXCIpO1xyXG5cclxuICAgICAgICBjb25zdCB2YXJpYWJsZXMgPSB7XHJcbiAgICAgICAgICBwcm9kdWN0SWQ6IHRoaXMucHJvZHVjdElkLFxyXG4gICAgICAgICAgY3VycmVuY3lDb2RlOiB0aGlzLmNvbnRleHQuYWN0aXZlX2N1cnJlbmN5X2NvZGUsXHJcbiAgICAgICAgfTtcclxuICAgICAgICBjaHVua0luZGV4ZXMuZm9yRWFjaCgoaSkgPT4ge1xyXG4gICAgICAgICAgdmFyaWFibGVzW2BvcHRpb25WYWx1ZUlkcyR7aX1gXSA9IGNvbWJvc1tpXTtcclxuICAgICAgICB9KTtcclxuXHJcbiAgICAgICAgdHJ5IHtcclxuICAgICAgICAgIGNvbnN0IHJlc3AgPSBhd2FpdCAkLmFqYXgoe1xyXG4gICAgICAgICAgICB1cmw6IFwiL2dyYXBocWxcIixcclxuICAgICAgICAgICAgbWV0aG9kOiBcIlBPU1RcIixcclxuICAgICAgICAgICAgY29udGVudFR5cGU6IFwiYXBwbGljYXRpb24vanNvblwiLFxyXG4gICAgICAgICAgICBoZWFkZXJzOiB7XHJcbiAgICAgICAgICAgICAgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsXHJcbiAgICAgICAgICAgICAgQXV0aG9yaXphdGlvbjogYEJlYXJlciAke3RoaXMuY29udGV4dC5ncmFwaFFMVG9rZW59YCxcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgeGhyRmllbGRzOiB7XHJcbiAgICAgICAgICAgICAgd2l0aENyZWRlbnRpYWxzOiB0cnVlLFxyXG4gICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICBkYXRhOiBKU09OLnN0cmluZ2lmeSh7XHJcbiAgICAgICAgICAgICAgcXVlcnk6IGBcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHF1ZXJ5ICgkcHJvZHVjdElkOiBJbnQhLCAkY3VycmVuY3lDb2RlOiBjdXJyZW5jeUNvZGUhLCAke3ZhcmlhYmxlRGVmc30pIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzaXRlIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgJHthbGlhc0ZpZWxkc31cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBmcmFnbWVudCBNb25leUZpZWxkcyBvbiBNb25leSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWVcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBjdXJyZW5jeUNvZGVcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGZyYWdtZW50IFByaWNlRmllbGRzIG9uIFByaWNlcyB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgYmFzZVByaWNlIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLi4uTW9uZXlGaWVsZHNcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcHJpY2Uge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuLi5Nb25leUZpZWxkc1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBzYWxlUHJpY2Uge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAuLi5Nb25leUZpZWxkc1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgYCxcclxuICAgICAgICAgICAgICB2YXJpYWJsZXMsXHJcbiAgICAgICAgICAgIH0pLFxyXG4gICAgICAgICAgfSk7XHJcblxyXG4gICAgICAgICAgY2h1bmtJbmRleGVzLmZvckVhY2goKGkpID0+IHtcclxuICAgICAgICAgICAgY29uc3QgcmVzdWx0ID0gcmVzcC5kYXRhPy5zaXRlPy5bYGYke2l9YF07XHJcbiAgICAgICAgICAgIHRoaXMuZmV0Y2hPcHRpb25QcmljZUNhY2hlW2NhY2hlS2V5c1tpXV0gPSByZXN1bHQ7XHJcbiAgICAgICAgICB9KTtcclxuICAgICAgICB9IGNhdGNoIChlcnIpIHtcclxuICAgICAgICAgIC8vIGRvbid0IGxldCBvbmUgYmFkIGNodW5rIChlLmcuIGFuIHVuc3VwcG9ydGVkIHZhcmlhbnQgcHJpY2luZyBxdWVyeSBvbiB0aGlzXHJcbiAgICAgICAgICAvLyBzdG9yZSkgdGFrZSBkb3duIHByaWNpbmcgZm9yIGV2ZXJ5IG90aGVyIG9wdGlvbiBvbiB0aGUgcGFnZVxyXG4gICAgICAgICAgdGhpcy5jb25zb2xlLmxvZyhcIlByb2R1Y3REZXRhaWxzIC0gZmV0Y2hPcHRpb25QcmljZXNCYXRjaCBjaHVuayBmYWlsZWQ6IFwiLCBlcnIpO1xyXG4gICAgICAgIH1cclxuICAgICAgfSksXHJcbiAgICAgIDQsXHJcbiAgICApO1xyXG5cclxuICAgIHJldHVybiBjYWNoZUtleXMubWFwKChrZXkpID0+IHRoaXMuZmV0Y2hPcHRpb25QcmljZUNhY2hlW2tleV0pO1xyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogRGlzcGxheSB0b29sdGlwcyB0byB0aGUgY29ycmVzcG9uZGluZyBzaG93biBvcHRpb25zIGFuZCBvcHRpb24gdmFsdWVzXHJcbiAgICpcclxuICAgKiBAcGFyYW0ge2pRdWVyeX0gJG1vZGlmaWVyc01vZGFsT3B0aW9uc1xyXG4gICAqIEBwYXJhbSB7alF1ZXJ5fSAkbW9kaWZpZXJzTW9kYWxUaXRsZVxyXG4gICAqIEBwYXJhbSB7eyBbb3B0aW9uSWQ6IG51bWJlcl06IHsgdG9vbHRpcDogc3RyaW5nLCB2YWx1ZVRvb2x0aXBzOiB7IFt2YWx1ZUlkOiBudW1iZXJdOiBzdHJpbmcgfSB9IH19IHRvb2x0aXBzXHJcbiAgICogQHBhcmFtIHt7IFtvcHRpb25JZDogbnVtYmVyXTogeyBbdmFsdWVJZDogbnVtYmVyXTogc3RyaW5nIH0gfX0gdG9vbHRpcEhlYWRpbmdzXHJcbiAgICogQHBhcmFtIHtBcnJheTxudW1iZXI+fSBzaG93T3B0aW9uSWRzIG9wdGlvbiBpZHMgdG8gc2hvdyB0b29sdGlwc1xyXG4gICAqL1xyXG4gIHNob3dPcHRpb25Ub29sdGlwcygkbW9kaWZpZXJzTW9kYWxPcHRpb25zLCAkbW9kaWZpZXJzTW9kYWxUaXRsZSwgdG9vbHRpcHMsIHRvb2x0aXBIZWFkaW5ncywgc2hvd09wdGlvbklkcykge1xyXG4gICAgLy8gRGlzcGxheSB0b29sdGlwXHJcbiAgICBPYmplY3QuZW50cmllcyh0b29sdGlwcykuZm9yRWFjaCgoW29wdGlvbklkLCB7IHRvb2x0aXAsIHZhbHVlVG9vbHRpcHMgfV0pID0+IHtcclxuICAgICAgaWYgKCFzaG93T3B0aW9uSWRzLmluY2x1ZGVzKE51bWJlcihvcHRpb25JZCkpKSByZXR1cm47XHJcblxyXG4gICAgICBjb25zdCAkb3B0aW9uID0gJG1vZGlmaWVyc01vZGFsT3B0aW9ucy5maW5kKGBbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS1pZD1cIiR7b3B0aW9uSWR9XCJdYCk7XHJcblxyXG4gICAgICBpZiAodG9vbHRpcCkge1xyXG4gICAgICAgIGNvbnN0ICR0b29sdGlwID0gJCh0aGlzLm9wdGlvblRvb2x0aXBUZW1wbGF0ZS5yZXBsYWNlKFwiPCV0b29sdGlwJT5cIiwgdG9vbHRpcCkpLmF0dHIoXCJkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLXRvb2x0aXAtaWRcIiwgb3B0aW9uSWQpO1xyXG5cclxuICAgICAgICAkb3B0aW9uLmZpbmQoYFtkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLXRvb2x0aXAtaWQ9XCIke29wdGlvbklkfVwiXWApLnJlbW92ZSgpO1xyXG4gICAgICAgICRtb2RpZmllcnNNb2RhbFRpdGxlLmZpbmQoYFtkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLXRvb2x0aXAtaWQ9XCIke29wdGlvbklkfVwiXWApLnJlbW92ZSgpO1xyXG5cclxuICAgICAgICBjb25zdCAkbGFiZWwgPSAkb3B0aW9uLmZpbmQoXCJsYWJlbFwiKS5maXJzdCgpO1xyXG5cclxuICAgICAgICBpZiAoJGxhYmVsLmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgICRsYWJlbC5hZnRlcigkdG9vbHRpcCk7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICRvcHRpb24ucHJlcGVuZCgkdG9vbHRpcCk7XHJcbiAgICAgICAgfVxyXG4gICAgICB9XHJcblxyXG4gICAgICBPYmplY3QuZW50cmllcyh2YWx1ZVRvb2x0aXBzKS5mb3JFYWNoKChbdmFsdWVJZCwgdmFsdWVUb29sdGlwXSkgPT4ge1xyXG4gICAgICAgIGNvbnN0ICR2YWx1ZSA9ICRvcHRpb24uZmluZChgW2RhdGEtcHJvZHVjdC1hdHRyaWJ1dGUtdmFsdWU9XCIke3ZhbHVlSWR9XCJdYCkuZmlyc3QoKTtcclxuICAgICAgICBjb25zdCAkdG9vbHRpcCA9ICQodGhpcy5vcHRpb25WYWx1ZVRvb2x0aXBUZW1wbGF0ZS5yZXBsYWNlKFwiPCV0b29sdGlwJT5cIiwgdmFsdWVUb29sdGlwKSkuYXR0cihcImRhdGEtZXlldmEtcHJvZHVjdC1vcHRpb24tdG9vbHRpcC1pZFwiLCBgJHtvcHRpb25JZH0tJHt2YWx1ZUlkfWApO1xyXG5cclxuICAgICAgICAkb3B0aW9uLmZpbmQoYFtkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLXRvb2x0aXAtaWQ9XCIke29wdGlvbklkfS0ke3ZhbHVlSWR9XCJdYCkucmVtb3ZlKCk7XHJcbiAgICAgICAgaWYgKCR2YWx1ZS5pcyhcIm9wdGlvblwiKSkge1xyXG4gICAgICAgICAgaWYgKCR2YWx1ZS5pcyhcIjpzZWxlY3RlZFwiKSkge1xyXG4gICAgICAgICAgICAkb3B0aW9uLmZpbmQoXCJzZWxlY3RcIikuZmlyc3QoKS5hZnRlcigkdG9vbHRpcCk7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICR2YWx1ZS5hZnRlcigkdG9vbHRpcCk7XHJcbiAgICAgICAgfVxyXG4gICAgICB9KTtcclxuICAgIH0pO1xyXG5cclxuICAgIC8vIGlmIG9ubHkgMSBvcHRpb24gc2hvd24gYXQgY3VycmVudCBzdGVwLFxyXG4gICAgLy8gdGhlbiBtb3ZlIGl0cyB0b29sdGlwIHRvIHRoZSBtb2RhbCB0aXRsZVxyXG4gICAgaWYgKHNob3dPcHRpb25JZHMubGVuZ3RoID09PSAxKSB7XHJcbiAgICAgIGNvbnN0ICR0b29sdGlwID0gJG1vZGlmaWVyc01vZGFsT3B0aW9ucy5maW5kKGBbZGF0YS1leWV2YS1wcm9kdWN0LW9wdGlvbi10b29sdGlwLWlkPVwiJHtzaG93T3B0aW9uSWRzWzBdfVwiXWApO1xyXG4gICAgICAkbW9kaWZpZXJzTW9kYWxUaXRsZS5hcHBlbmQoJHRvb2x0aXApO1xyXG4gICAgfVxyXG5cclxuICAgIC8vIERpc3BsYXkgdG9vbHRpcCBoZWFkaW5nXHJcbiAgICBPYmplY3QuZW50cmllcyh0b29sdGlwSGVhZGluZ3MpXHJcbiAgICAgIC5maWx0ZXIoKFtvcHRpb25JZF0pID0+IHNob3dPcHRpb25JZHMuaW5jbHVkZXMoTnVtYmVyKG9wdGlvbklkKSkpXHJcbiAgICAgIC5mb3JFYWNoKChbb3B0aW9uSWQsIHZhbHVlVG9vbHRpcEhlYWRpbmdzXSkgPT4ge1xyXG4gICAgICAgIGNvbnN0ICRvcHRpb24gPSAkbW9kaWZpZXJzTW9kYWxPcHRpb25zLmZpbmQoYFtkYXRhLXByb2R1Y3QtYXR0cmlidXRlLWlkPVwiJHtvcHRpb25JZH1cIl1gKTtcclxuXHJcbiAgICAgICAgT2JqZWN0LmVudHJpZXModmFsdWVUb29sdGlwSGVhZGluZ3MpLmZvckVhY2goKFt2YWx1ZUlkLCB2YWx1ZVRvb2x0aXBIZWFkaW5nXSkgPT4ge1xyXG4gICAgICAgICAgY29uc3QgJHZhbHVlID0gJG9wdGlvbi5maW5kKGBbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS12YWx1ZT1cIiR7dmFsdWVJZH1cIl1gKTtcclxuICAgICAgICAgIGNvbnN0ICR0b29sdGlwSGVhZGluZyA9ICQodGhpcy5vcHRpb25WYWx1ZVRvb2x0aXBIZWFkaW5nVGVtcGxhdGUucmVwbGFjZShcIjwlaGVhZGluZyU+XCIsIHZhbHVlVG9vbHRpcEhlYWRpbmcpKS5hdHRyKFwiZGF0YS1leWV2YS1wcm9kdWN0LW9wdGlvbi10b29sdGlwLWhlYWRpbmctaWRcIiwgYCR7b3B0aW9uSWR9LSR7dmFsdWVJZH1gKTtcclxuXHJcbiAgICAgICAgICAkdmFsdWUuZmluZChgW2RhdGEtZXlldmEtcHJvZHVjdC1vcHRpb24tdG9vbHRpcC1oZWFkaW5nLWlkPVwiJHtvcHRpb25JZH0tJHt2YWx1ZUlkfVwiXWApLnJlbW92ZSgpO1xyXG4gICAgICAgICAgJHZhbHVlLmFwcGVuZCgkdG9vbHRpcEhlYWRpbmcpO1xyXG4gICAgICAgIH0pO1xyXG4gICAgICB9KTtcclxuICB9XHJcblxyXG4gIHJlc29sdmVPcHRpb25Ub29sdGlwcyhvcHRpb24pIHtcclxuICAgIC8vIE1BU1RFUiBPUFRJT04gVE9PTFRJUFM6IHBlci1wcm9kdWN0IF9fQHRvb2x0aXAgZmllbGRzIG92ZXJyaWRlIHRoZXNlIGRlZmF1bHRzLlxyXG4gICAgY29uc3QgYmF0dGVyeVRvb2x0aXAgPSBcIlVzZWQgYmF0dGVyeShpZXMpIGFuZCBBQyBBZGFwdGVyIChjaGFyZ2VyKSBpbmNsdWRlZCAoUmVmZXIgdG8gc3BlY3MgdGFibGUpLiBVc2VkIGJhdHRlcmllcyBhcmUgdGVzdGVkIGZvciAxIGhvdXIgdW5kZXIgbW9kZXJhdGUgdXNlLlwiO1xyXG4gICAgY29uc3QgbWFzdGVyT3B0aW9uVG9vbHRpcHMgPSB7XHJcbiAgICAgIFwiRXh0ZW5kZWQgV2FycmFudHkgKFVTQSBvbmx5KVwiOiB7XHJcbiAgICAgICAgdG9vbHRpcDpcclxuICAgICAgICAgICdMZWFybiBtb3JlIGFib3V0IG91ciBMaW1pdGVkIExpZmUgVGltZSBXYXJyYW50eSBhbmQgb3VyIGV4dGVuZGVkIHdhcnJhbnR5IG9wdGlvbnMgYnkgdmlzaXRpbmcgb3VyIDxhIGhyZWY9XCJodHRwczovL3d3dy5ib2Jqb2huc29uLmNvbS93YXJyYW50aWVzL1wiIHRhcmdldD1cIl9ibGFua1wiPldhcnJhbnRpZXMgUGFnZTwvYT4uJyxcclxuICAgICAgfSxcclxuICAgICAgXCJNb2JpbGUgRGF0YSBNdWx0aS1DYXJyaWVyIDRHIExURSBDYXJkc1wiOiB7IHRvb2x0aXA6IFwiWW91IG5lZWQgYSBTaWVycmEgV2lyZWxlc3MgQ2FyZCBpbiBvcmRlciB0byB1c2UgdGhlIFNJTSBDYXJkIHNsb3Qgb24gdGhpcyBjb21wdXRlci5cIiB9LFxyXG4gICAgICBcIk1vYmlsZSBEYXRhIFBsYW5zXCI6IHtcclxuICAgICAgICB0b29sdGlwOiBcIllvdSBuZWVkIGEgU2llcnJhIFdpcmVsZXNzIENhcmQgaW4gb3JkZXIgdG8gdXNlIHRoZSBTSU0gQ2FyZCBzbG90IG9uIHRoaXMgY29tcHV0ZXIuXCIsXHJcbiAgICAgICAgdmFsdWVUb29sdGlwczoge1xyXG4gICAgICAgICAgXCI2IE1vbnRocyBVbmxpbWl0ZWQgRGF0YVwiOiBcIkF2ZXJhZ2VzICQzNSBvbiBtb250aC4gTXVzdCByZW5ldyBhZnRlciA2IG1vbnRocy5cIixcclxuICAgICAgICAgIFwiMTIgTW9udGhzIFVubGltaXRlZCBEYXRhXCI6IFwiQXZlcmFnZXMgJDMzIG9uIG1vbnRoLiBNdXN0IHJlbmV3IGFmdGVyIDEyIG1vbnRocy5cIixcclxuICAgICAgICB9LFxyXG4gICAgICB9LFxyXG4gICAgICBCYXR0ZXJ5OiB7IHRvb2x0aXA6IGJhdHRlcnlUb29sdGlwIH0sXHJcbiAgICAgIEJhdHRlcmllczogeyB0b29sdGlwOiBiYXR0ZXJ5VG9vbHRpcCB9LFxyXG4gICAgICBcIk5ldyBCYXR0ZXJpZXNcIjogeyB0b29sdGlwOiBiYXR0ZXJ5VG9vbHRpcCB9LFxyXG4gICAgICBcIkFjY2lkZW50YWwgRGFtYWdlIFdhcnJhbnR5XCI6IHsgdG9vbHRpcDogXCJXYXJyYW50eSBpcyBjb3ZlcmVkIGJ5IER1cmFib29rLiBDb21lcyBTdGFuZGFyZCB3aXRoIGEgMiBZZWFyIEFjY2lkZW50YWwgRGFtYWdlIFdhcnJhbnR5LlwiIH0sXHJcbiAgICAgIENvbW11bmljYXRpb25zOiB7IHRvb2x0aXA6IFwiWW91IG5lZWQgYSBNdWx0aS1jYXJyaWVyIDRHIExURSBNb2JpbGUgQnJvYWRiYW5kIENhcmQgdG8gdXNlIHRoZSBTSU0gY2FyZCBzbG90IG9uIHRoaXMgY29tcHV0ZXIuXCIgfSxcclxuICAgIH07XHJcblxyXG4gICAgY29uc3QgbWFzdGVyTmFtZSA9IE9iamVjdC5rZXlzKG1hc3Rlck9wdGlvblRvb2x0aXBzKS5maW5kKChuYW1lKSA9PiBlcXVhbE9wdGlvblN0cmluZyhvcHRpb24uZGlzcGxheV9uYW1lLCBuYW1lKSk7XHJcbiAgICBjb25zdCBtYXN0ZXIgPSBtYXN0ZXJPcHRpb25Ub29sdGlwc1ttYXN0ZXJOYW1lXTtcclxuICAgIGNvbnN0IHJlc29sdmVkID0geyB0b29sdGlwOiBtYXN0ZXI/LnRvb2x0aXAsIHZhbHVlVG9vbHRpcHM6IHt9IH07XHJcblxyXG4gICAgaWYgKG1hc3Rlcikge1xyXG4gICAgICAob3B0aW9uLnZhbHVlcyB8fCBbXSkuZm9yRWFjaCgoeyBpZCwgbGFiZWwgfSkgPT4ge1xyXG4gICAgICAgIGNvbnN0IHZhbHVlTmFtZSA9IE9iamVjdC5rZXlzKG1hc3Rlci52YWx1ZVRvb2x0aXBzIHx8IHt9KS5maW5kKChuYW1lKSA9PiBlcXVhbE9wdGlvblN0cmluZyhsYWJlbCwgbmFtZSkpO1xyXG4gICAgICAgIGlmICh2YWx1ZU5hbWUpIHtcclxuICAgICAgICAgIHJlc29sdmVkLnZhbHVlVG9vbHRpcHNbaWRdID0gbWFzdGVyLnZhbHVlVG9vbHRpcHNbdmFsdWVOYW1lXTtcclxuICAgICAgICB9XHJcbiAgICAgIH0pO1xyXG4gICAgfVxyXG5cclxuICAgIHRoaXMuY3VzdG9tRmllbGRzLmZvckVhY2goKGN1c3RvbUZpZWxkKSA9PiB7XHJcbiAgICAgIGNvbnN0IG1hdGNoID0gdGhpcy5jdXN0b21GaWVsZE1hdGNoVG9vbHRpcCh7IGN1c3RvbUZpZWxkLCBvcHRpb24gfSk7XHJcbiAgICAgIGlmIChtYXRjaCkge1xyXG4gICAgICAgIHJlc29sdmVkLnRvb2x0aXAgPSBtYXRjaC50b29sdGlwIHx8IHJlc29sdmVkLnRvb2x0aXA7XHJcbiAgICAgICAgT2JqZWN0LmFzc2lnbihyZXNvbHZlZC52YWx1ZVRvb2x0aXBzLCBtYXRjaC52YWx1ZVRvb2x0aXBzKTtcclxuICAgICAgfVxyXG4gICAgfSk7XHJcblxyXG4gICAgaWYgKHJlc29sdmVkLnRvb2x0aXAgfHwgT2JqZWN0LmtleXMocmVzb2x2ZWQudmFsdWVUb29sdGlwcykubGVuZ3RoKSB7XHJcbiAgICAgIHJldHVybiByZXNvbHZlZDtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIHJlbmRlcklubGluZU9wdGlvblRvb2x0aXBzKCkge1xyXG4gICAgY29uc3QgJHByb2R1Y3RPcHRpb25zRWwgPSB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtcHJvZHVjdC1vcHRpb24tY2hhbmdlXVwiKS5maXJzdCgpO1xyXG5cclxuICAgIGlmICghJHByb2R1Y3RPcHRpb25zRWwubGVuZ3RoKSB7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuXHJcbiAgICAkcHJvZHVjdE9wdGlvbnNFbFxyXG4gICAgICAuZmluZChcIltkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLXRvb2x0aXAtaWRdLCBbZGF0YS1leWV2YS1wcm9kdWN0LW9wdGlvbi10b29sdGlwLWhlYWRpbmctaWRdXCIpXHJcbiAgICAgIC5maWx0ZXIoKF9pbmRleCwgZWwpID0+ICEkKGVsKS5jbG9zZXN0KFwiW2RhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsXVwiKS5sZW5ndGgpXHJcbiAgICAgIC5yZW1vdmUoKTtcclxuXHJcbiAgICBpZiAoIXRoaXMucHJvZHVjdE9wdGlvbnMubGVuZ3RoKSB7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBvcHRpb25JZHMgPSAkcHJvZHVjdE9wdGlvbnNFbFxyXG4gICAgICAuZmluZChcIltkYXRhLXByb2R1Y3QtYXR0cmlidXRlLWlkXVwiKVxyXG4gICAgICAuZmlsdGVyKChfaW5kZXgsIGVsKSA9PiAhJChlbCkuY2xvc2VzdChcIltkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbF1cIikubGVuZ3RoKVxyXG4gICAgICAubWFwKChfaW5kZXgsIGVsKSA9PiBOdW1iZXIoJChlbCkuZGF0YShcInByb2R1Y3QtYXR0cmlidXRlLWlkXCIpKSlcclxuICAgICAgLmdldCgpO1xyXG4gICAgY29uc3QgdG9vbHRpcHMgPSB7fTtcclxuICAgIGNvbnN0IHRvb2x0aXBIZWFkaW5ncyA9IHt9O1xyXG5cclxuICAgIHRoaXMucHJvZHVjdE9wdGlvbnNcclxuICAgICAgLmZpbHRlcigoeyBpZCB9KSA9PiBvcHRpb25JZHMuaW5jbHVkZXMoaWQpKVxyXG4gICAgICAuZm9yRWFjaCgob3B0aW9uKSA9PiB7XHJcbiAgICAgICAgY29uc3Qgb3B0aW9uVG9vbHRpcHMgPSB0aGlzLnJlc29sdmVPcHRpb25Ub29sdGlwcyhvcHRpb24pO1xyXG4gICAgICAgIGlmIChvcHRpb25Ub29sdGlwcykge1xyXG4gICAgICAgICAgdG9vbHRpcHNbb3B0aW9uLmlkXSA9IG9wdGlvblRvb2x0aXBzO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jdXN0b21GaWVsZHMuZm9yRWFjaCgoY3VzdG9tRmllbGQpID0+IHtcclxuICAgICAgICAgIGNvbnN0IHZhbHVlVG9vbHRpcEhlYWRpbmdzID0gdGhpcy5jdXN0b21GaWVsZE1hdGNoVG9vbHRpcEhlYWRpbmcoeyBjdXN0b21GaWVsZCwgb3B0aW9uIH0pO1xyXG4gICAgICAgICAgaWYgKHZhbHVlVG9vbHRpcEhlYWRpbmdzKSB7XHJcbiAgICAgICAgICAgIHRvb2x0aXBIZWFkaW5nc1tvcHRpb24uaWRdID0gT2JqZWN0LmFzc2lnbih7fSwgdG9vbHRpcEhlYWRpbmdzW29wdGlvbi5pZF0sIHZhbHVlVG9vbHRpcEhlYWRpbmdzKTtcclxuICAgICAgICAgIH1cclxuICAgICAgICB9KTtcclxuICAgICAgfSk7XHJcblxyXG4gICAgdGhpcy5zaG93SW5saW5lT3B0aW9uVG9vbHRpcHMoJHByb2R1Y3RPcHRpb25zRWwsIHRvb2x0aXBzLCB0b29sdGlwSGVhZGluZ3MpO1xyXG4gIH1cclxuXHJcbiAgcmVuZGVyU3BlY1Rvb2x0aXBzKCkge1xyXG4gICAgY29uc3QgcHJlZml4ID0gXCJfX0BzcGVjX3Rvb2x0aXAgXCI7XHJcblxyXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgICAvLyBNQVNURVIgU1BFQyBUT09MVElQU1xyXG4gICAgLy8gQWRkIGVudHJpZXMgaGVyZSB0byBzaG93IGEgdG9vbHRpcCBvbiBldmVyeSBwcm9kdWN0IHBhZ2UgZm9yXHJcbiAgICAvLyB0aGF0IHNwZWMgcm93IGF1dG9tYXRpY2FsbHkuIE5vIGN1c3RvbSBmaWVsZCBuZWVkZWQgcGVyIHByb2R1Y3QuXHJcbiAgICAvLyBQZXItcHJvZHVjdCBjdXN0b20gZmllbGRzIChlLmcuIF9fQHNwZWNfdG9vbHRpcCBNZW1vcnkpIHdpbGxcclxuICAgIC8vIG92ZXJyaWRlIHRoZXNlIHZhbHVlcyBpZiBwcmVzZW50LlxyXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgICBjb25zdCBtYXN0ZXJUb29sdGlwcyA9IHtcclxuICAgICAgTWVtb3J5OlxyXG4gICAgICAgICdOb3Qgc3VyZSBpZiB0aGlzIGlzIHRoZSByaWdodCBhbW91bnQgb2YgbWVtb3J5IGZvciB5b3VyIG5lZWRzPyBSZWZlciB0byBvdXIgYmxvZyBvbiA8YSBocmVmPVwiaHR0cHM6Ly93d3cuYm9iam9obnNvbi5jb20vYmxvZy9ob3ctbXVjaC1yYW0tZG8teW91LWFjdHVhbGx5LW5lZWQtaW4tYS1ydWdnZWQtbGFwdG9wL1wiIHRhcmdldD1cIl9ibGFua1wiPlJBTSBOZWVkcyBpbiBhIHJ1Z2dlZCBsYXB0b3A8L2E+LicsXHJcbiAgICAgIC8vICdTdG9yYWdlJzogJ1RoZSBkcml2ZSB3aGVyZSB5b3VyIGZpbGVzIGFuZCBPUyBhcmUgc3RvcmVkLicsXHJcbiAgICAgIC8vICdQcm9jZXNzb3InOiAnVGhlIENQVSBpcyB0aGUgYnJhaW4gb2YgdGhlIGNvbXB1dGVyLicsXHJcbiAgICB9O1xyXG5cclxuICAgIC8vIFJlbW92ZSBhbnkgcHJldmlvdXNseSBpbmplY3RlZCBzcGVjIHRvb2x0aXBzXHJcbiAgICB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtZXlldmEtc3BlYy10b29sdGlwXVwiKS5yZW1vdmUoKTtcclxuXHJcbiAgICAvLyBCdWlsZCBmaW5hbCBtYXA6IHN0YXJ0IHdpdGggbWFzdGVyIGRlZmF1bHRzLCBvdmVycmlkZSB3aXRoIHBlci1wcm9kdWN0IGN1c3RvbSBmaWVsZHNcclxuICAgIGNvbnN0IHJlc29sdmVkVG9vbHRpcHMgPSB7IC4uLm1hc3RlclRvb2x0aXBzIH07XHJcblxyXG4gICAgdGhpcy5jdXN0b21GaWVsZHMuZm9yRWFjaCgoeyBuYW1lLCB2YWx1ZSB9KSA9PiB7XHJcbiAgICAgIGlmICghbmFtZS5zdGFydHNXaXRoKHByZWZpeCkpIHtcclxuICAgICAgICByZXR1cm47XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGNvbnN0IHNwZWNOYW1lID0gbmFtZS5zbGljZShwcmVmaXgubGVuZ3RoKS50cmltKCk7XHJcblxyXG4gICAgICBpZiAoc3BlY05hbWUgJiYgdmFsdWUpIHtcclxuICAgICAgICByZXNvbHZlZFRvb2x0aXBzW3NwZWNOYW1lXSA9IHZhbHVlO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuXHJcbiAgICBPYmplY3QuZW50cmllcyhyZXNvbHZlZFRvb2x0aXBzKS5mb3JFYWNoKChbc3BlY05hbWUsIHRvb2x0aXBUZXh0XSkgPT4ge1xyXG4gICAgICBjb25zdCAkZGQgPSB0aGlzLiRzY29wZS5maW5kKGBbZGF0YS1zcGVjLW5hbWU9XCIke3NwZWNOYW1lfVwiXWApLmZpcnN0KCk7XHJcblxyXG4gICAgICBpZiAoISRkZC5sZW5ndGgpIHtcclxuICAgICAgICByZXR1cm47XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGNvbnN0ICR0b29sdGlwID0gJCh0aGlzLm9wdGlvblRvb2x0aXBUZW1wbGF0ZS5yZXBsYWNlKFwiPCV0b29sdGlwJT5cIiwgdG9vbHRpcFRleHQpKS5hdHRyKFwiZGF0YS1leWV2YS1zcGVjLXRvb2x0aXBcIiwgc3BlY05hbWUpO1xyXG5cclxuICAgICAgJGRkLmFwcGVuZCgkdG9vbHRpcCk7XHJcbiAgICB9KTtcclxuICB9XHJcblxyXG4gIHNob3dJbmxpbmVPcHRpb25Ub29sdGlwcygkcHJvZHVjdE9wdGlvbnNFbCwgdG9vbHRpcHMsIHRvb2x0aXBIZWFkaW5ncykge1xyXG4gICAgT2JqZWN0LmVudHJpZXModG9vbHRpcHMpLmZvckVhY2goKFtvcHRpb25JZCwgeyB0b29sdGlwLCB2YWx1ZVRvb2x0aXBzID0ge30gfV0pID0+IHtcclxuICAgICAgY29uc3QgJG9wdGlvbiA9ICRwcm9kdWN0T3B0aW9uc0VsLmZpbmQoYFtkYXRhLXByb2R1Y3QtYXR0cmlidXRlLWlkPVwiJHtvcHRpb25JZH1cIl1gKS5maWx0ZXIoKF9pbmRleCwgZWwpID0+ICEkKGVsKS5jbG9zZXN0KFwiW2RhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsXVwiKS5sZW5ndGgpO1xyXG5cclxuICAgICAgaWYgKCEkb3B0aW9uLmxlbmd0aCkge1xyXG4gICAgICAgIHJldHVybjtcclxuICAgICAgfVxyXG5cclxuICAgICAgaWYgKHRvb2x0aXApIHtcclxuICAgICAgICBjb25zdCAkdG9vbHRpcCA9ICQodGhpcy5vcHRpb25Ub29sdGlwVGVtcGxhdGUucmVwbGFjZShcIjwldG9vbHRpcCU+XCIsIHRvb2x0aXApKS5hdHRyKFwiZGF0YS1leWV2YS1wcm9kdWN0LW9wdGlvbi10b29sdGlwLWlkXCIsIG9wdGlvbklkKTtcclxuICAgICAgICBjb25zdCAkbGFiZWwgPSAkb3B0aW9uLmZpbmQoXCJsYWJlbFwiKS5maXJzdCgpO1xyXG5cclxuICAgICAgICBpZiAoJGxhYmVsLmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgICRsYWJlbC5hcHBlbmQoJHRvb2x0aXApO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAkb3B0aW9uLnByZXBlbmQoJHRvb2x0aXApO1xyXG4gICAgICAgIH1cclxuICAgICAgfVxyXG5cclxuICAgICAgT2JqZWN0LmVudHJpZXModmFsdWVUb29sdGlwcykuZm9yRWFjaCgoW3ZhbHVlSWQsIHZhbHVlVG9vbHRpcF0pID0+IHtcclxuICAgICAgICBjb25zdCAkdmFsdWUgPSAkb3B0aW9uLmZpbmQoYFtkYXRhLXByb2R1Y3QtYXR0cmlidXRlLXZhbHVlPVwiJHt2YWx1ZUlkfVwiXWApLmZpcnN0KCk7XHJcblxyXG4gICAgICAgIGlmICghJHZhbHVlLmxlbmd0aCkge1xyXG4gICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgJHRvb2x0aXAgPSAkKHRoaXMub3B0aW9uVmFsdWVUb29sdGlwVGVtcGxhdGUucmVwbGFjZShcIjwldG9vbHRpcCU+XCIsIHZhbHVlVG9vbHRpcCkpLmF0dHIoXCJkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLXRvb2x0aXAtaWRcIiwgYCR7b3B0aW9uSWR9LSR7dmFsdWVJZH1gKTtcclxuXHJcbiAgICAgICAgaWYgKCR2YWx1ZS5pcyhcIm9wdGlvblwiKSkge1xyXG4gICAgICAgICAgaWYgKCR2YWx1ZS5pcyhcIjpzZWxlY3RlZFwiKSkge1xyXG4gICAgICAgICAgICBjb25zdCAkc2VsZWN0ID0gJG9wdGlvbi5maW5kKFwic2VsZWN0XCIpLmZpcnN0KCk7XHJcblxyXG4gICAgICAgICAgICBpZiAoJHNlbGVjdC5sZW5ndGggPiAwKSB7XHJcbiAgICAgICAgICAgICAgJHNlbGVjdC5hZnRlcigkdG9vbHRpcCk7XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgJG9wdGlvbi5hcHBlbmQoJHRvb2x0aXApO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgfSBlbHNlIGlmICgkdmFsdWUuaXMoXCJsYWJlbC5mb3JtLWxhYmVsXCIpICYmICRvcHRpb24uaXMoJ1tkYXRhLXByb2R1Y3QtYXR0cmlidXRlPVwic2V0LXJhZGlvXCJdLCBbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZT1cInByb2R1Y3QtbGlzdFwiXScpKSB7XHJcbiAgICAgICAgICAkdG9vbHRpcC5vbihcImNsaWNrXCIsIFwiLmV5ZXZhX19wcm9kdWN0Vmlldy10b29sdGlwLXRyaWdnZXJcIiwgKGV2ZW50KSA9PiBldmVudC5wcmV2ZW50RGVmYXVsdCgpKTtcclxuICAgICAgICAgIGNvbnN0ICRsYWJlbFRleHQgPSAkdmFsdWUuZmluZChcIi5fbGFiZWxcIikuZmlyc3QoKTtcclxuICAgICAgICAgIGlmICgkbGFiZWxUZXh0Lmxlbmd0aCkge1xyXG4gICAgICAgICAgICAkbGFiZWxUZXh0LmFmdGVyKCR0b29sdGlwKTtcclxuICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICR2YWx1ZS5hcHBlbmQoJHRvb2x0aXApO1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAkdmFsdWUuYWZ0ZXIoJHRvb2x0aXApO1xyXG4gICAgICAgIH1cclxuICAgICAgfSk7XHJcbiAgICB9KTtcclxuXHJcbiAgICBPYmplY3QuZW50cmllcyh0b29sdGlwSGVhZGluZ3MpLmZvckVhY2goKFtvcHRpb25JZCwgdmFsdWVUb29sdGlwSGVhZGluZ3NdKSA9PiB7XHJcbiAgICAgIGNvbnN0ICRvcHRpb24gPSAkcHJvZHVjdE9wdGlvbnNFbC5maW5kKGBbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS1pZD1cIiR7b3B0aW9uSWR9XCJdYCkuZmlsdGVyKChfaW5kZXgsIGVsKSA9PiAhJChlbCkuY2xvc2VzdChcIltkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbF1cIikubGVuZ3RoKTtcclxuXHJcbiAgICAgIGlmICghJG9wdGlvbi5sZW5ndGgpIHtcclxuICAgICAgICByZXR1cm47XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIE9iamVjdC5lbnRyaWVzKHZhbHVlVG9vbHRpcEhlYWRpbmdzKS5mb3JFYWNoKChbdmFsdWVJZCwgdmFsdWVUb29sdGlwSGVhZGluZ10pID0+IHtcclxuICAgICAgICBjb25zdCAkdmFsdWUgPSAkb3B0aW9uLmZpbmQoYFtkYXRhLXByb2R1Y3QtYXR0cmlidXRlLXZhbHVlPVwiJHt2YWx1ZUlkfVwiXWApLmZpcnN0KCk7XHJcblxyXG4gICAgICAgIGlmICghJHZhbHVlLmxlbmd0aCkge1xyXG4gICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgJHRvb2x0aXBIZWFkaW5nID0gJCh0aGlzLm9wdGlvblZhbHVlVG9vbHRpcEhlYWRpbmdUZW1wbGF0ZS5yZXBsYWNlKFwiPCVoZWFkaW5nJT5cIiwgdmFsdWVUb29sdGlwSGVhZGluZykpLmF0dHIoXCJkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLXRvb2x0aXAtaGVhZGluZy1pZFwiLCBgJHtvcHRpb25JZH0tJHt2YWx1ZUlkfWApO1xyXG5cclxuICAgICAgICBpZiAoJHZhbHVlLmlzKFwib3B0aW9uXCIpKSB7XHJcbiAgICAgICAgICBpZiAoJHZhbHVlLmlzKFwiOnNlbGVjdGVkXCIpKSB7XHJcbiAgICAgICAgICAgIGNvbnN0ICRzZWxlY3QgPSAkb3B0aW9uLmZpbmQoXCJzZWxlY3RcIikuZmlyc3QoKTtcclxuXHJcbiAgICAgICAgICAgIGlmICgkc2VsZWN0Lmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgICAgICAkc2VsZWN0LmFmdGVyKCR0b29sdGlwSGVhZGluZyk7XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgJG9wdGlvbi5hcHBlbmQoJHRvb2x0aXBIZWFkaW5nKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgfVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAkdmFsdWUuYXBwZW5kKCR0b29sdGlwSGVhZGluZyk7XHJcbiAgICAgICAgfVxyXG4gICAgICB9KTtcclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogUG9wdWxhdGUgZGVmYXVsdCB2YWx1ZXMgdG8gdGhlIHNob3duIG9wdGlvbnMgYW5kIGRpc3BsYXkgY29udGludWUgYnV0dG9uIGlmIG5lY2Vzc2FyeS5cclxuICAgKiBTdG9wIGF1dG8gdXBkYXRlIHRoZSBtb2RpZmllcnMgdmlldyB1bnRpbCB0aGUgY29udGludWUgYnV0dG9uIGlzIGNsaWNrZWQuXHJcbiAgICpcclxuICAgKiBDb250aW51ZSBidXR0b24gaXMgc2hvd24gaWYgYW55IG9mIHRoZSBmb2xsb3dpbmcgY29uZGl0aW9ucyBhcmUgbWV0OlxyXG4gICAqIC0gb3B0aW9ucyB0aGF0IGhhcyBkZWZhdWx0IHZhbHVlXHJcbiAgICogLSBjaGVja2JveCBvcHRpb25zXHJcbiAgICogLSBvcHRpb25hbCBzZWxlY3Qgb3B0aW9uc1xyXG4gICAqIC0gb3B0aW9uYWwgZGF0ZSBzZWxlY3Qgb3B0aW9uc1xyXG4gICAqIC0gZmlsZSBpbnB1dFxyXG4gICAqIC0gbW9yZSB0aGFuIDEgb3B0aW9uIGFyZSBzaG93biBhdCB0aGUgc2FtZSB0aW1lXHJcbiAgICpcclxuICAgKiBAcGFyYW0ge0FycmF5PE51bWJlcj59IHNob3dPcHRpb25JZHMgc2hvdyBvcHRpb24gaWRzXHJcbiAgICogQHBhcmFtIHtqUXVlcnl9ICRtb2RpZmllcnNNb2RhbE9wdGlvbnNcclxuICAgKiBAcGFyYW0ge2pRdWVyeX0gJG1vZGlmaWVyc01vZGFsQ29udGludWVcclxuICAgKi9cclxuICBwb3B1bGF0ZURlZmF1bHRPcHRpb25WYWx1ZXMoc2hvd09wdGlvbklkcywgJG1vZGlmaWVyc01vZGFsT3B0aW9ucywgJG1vZGlmaWVyc01vZGFsQ29udGludWUpIHtcclxuICAgIGNvbnN0IHNob3duT3B0aW9ucyA9IHRoaXMucHJvZHVjdE9wdGlvbnMuZmlsdGVyKCh7IGlkIH0pID0+IHNob3dPcHRpb25JZHMuaW5jbHVkZXMoaWQpKTtcclxuXHJcbiAgICAvKipcclxuICAgICAqIG9wdGlvbnMgdGhhdCBoYXMgZGVmYXVsdCB2YWx1ZVxyXG4gICAgICovXHJcbiAgICBjb25zdCBkZWZhdWx0T3B0aW9ucyA9IHNob3duT3B0aW9ucy5maWx0ZXIoXHJcbiAgICAgICh7IHByZWZpbGwsIHNlbGVjdGVkX2RhdGUsIHZhbHVlcyB9KSA9PiBwcmVmaWxsIHx8IChzZWxlY3RlZF9kYXRlICYmIChzZWxlY3RlZF9kYXRlLmRheSB8fCBzZWxlY3RlZF9kYXRlLm1vbnRoIHx8IHNlbGVjdGVkX2RhdGUueWVhcikpIHx8IHZhbHVlcz8uZmluZCgoeyBzZWxlY3RlZCB9KSA9PiBzZWxlY3RlZCksXHJcbiAgICApO1xyXG5cclxuICAgIC8qKlxyXG4gICAgICogY2hlY2tib3ggdHlwZSBvcHRpb25zXHJcbiAgICAgKi9cclxuICAgIGNvbnN0IGNoZWNrYm94T3B0aW9ucyA9IHNob3duT3B0aW9ucy5maWx0ZXIoKHsgbm9WYWx1ZSwgdmFsdWUgfSkgPT4gbm9WYWx1ZSB8fCB2YWx1ZSk7XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBmaWxlIHR5cGUgb3B0aW9uc1xyXG4gICAgICovXHJcbiAgICBjb25zdCBmaWxlT3B0aW9ucyA9IHNob3duT3B0aW9ucy5maWx0ZXIoKHsgcGFydGlhbCB9KSA9PiBwYXJ0aWFsID09PSBcImlucHV0LWZpbGVcIik7XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBkYXRlIHR5cGUgb3B0aW9uc1xyXG4gICAgICovXHJcbiAgICBjb25zdCBkYXRlT3B0aW9ucyA9IHNob3duT3B0aW9ucy5maWx0ZXIoKHsgcGFydGlhbCB9KSA9PiBwYXJ0aWFsID09PSBcImRhdGVcIik7XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBkcm9wZG93biB0eXBlIG9wdGlvbnNcclxuICAgICAqL1xyXG4gICAgY29uc3QgZHJvcGRvd25PcHRpb25zID0gc2hvd25PcHRpb25zLmZpbHRlcigoeyByZXF1aXJlZCwgcGFydGlhbCB9KSA9PiAhcmVxdWlyZWQgJiYgcGFydGlhbCA9PT0gXCJzZXQtc2VsZWN0XCIpO1xyXG5cclxuICAgIC8qKlxyXG4gICAgICogdGV4dCAvIG11bHRpbGluZSAvIG51bWJlciBvcHRpb25zXHJcbiAgICAgKi9cclxuICAgIGNvbnN0IHRleHRPcHRpb25zID0gc2hvd25PcHRpb25zLmZpbHRlcigoeyBwYXJ0aWFsIH0pID0+IHBhcnRpYWwgPT09IFwiaW5wdXQtdGV4dFwiIHx8IHBhcnRpYWwgPT09IFwidGV4dGFyZWFcIiB8fCBwYXJ0aWFsID09PSBcImlucHV0LW51bWJlcnNcIik7XHJcblxyXG4gICAgaWYgKFxyXG4gICAgICBzaG93T3B0aW9uSWRzLmxlbmd0aCA+IDEgfHxcclxuICAgICAgZGVmYXVsdE9wdGlvbnMubGVuZ3RoID4gMCB8fFxyXG4gICAgICBjaGVja2JveE9wdGlvbnMubGVuZ3RoID4gMCB8fFxyXG4gICAgICBmaWxlT3B0aW9ucy5sZW5ndGggPiAwIHx8XHJcbiAgICAgIGRhdGVPcHRpb25zLmxlbmd0aCA+IDAgfHxcclxuICAgICAgZHJvcGRvd25PcHRpb25zLmxlbmd0aCA+IDAgfHxcclxuICAgICAgdGV4dE9wdGlvbnMubGVuZ3RoID4gMFxyXG4gICAgKSB7XHJcbiAgICAgIC8vIHNob3cgY29udGludWUgYnV0dG9uXHJcbiAgICAgICRtb2RpZmllcnNNb2RhbENvbnRpbnVlLnNob3coKTtcclxuXHJcbiAgICAgIC8vIHN0b3AgYXV0byB1cGRhdGUgdGhlIG1vZGlmaWVycyB2aWV3IHVudGlsIHRoZSBjb250aW51ZSBidXR0b24gaXMgY2xpY2tlZFxyXG4gICAgICB0aGlzLm1hbnVhbFVwZGF0ZU1vZGlmaWVyc1ZpZXcgPSB0cnVlO1xyXG5cclxuICAgICAgLy8gcG9wdWxhdGUgZGVmYXVsdCB2YWx1ZXMgdG8gdGhlIHNob3duIG9wdGlvbnNcclxuICAgICAgZGVmYXVsdE9wdGlvbnMuZm9yRWFjaCgoeyBpZCwgcHJlZmlsbCwgc2VsZWN0ZWRfZGF0ZSwgdmFsdWVzIH0pID0+IHtcclxuICAgICAgICBjb25zdCB2YWx1ZUlkID0gdmFsdWVzPy5maW5kKCh7IHNlbGVjdGVkIH0pID0+IHNlbGVjdGVkKT8uaWQ7XHJcbiAgICAgICAgaWYgKHZhbHVlSWQpIHtcclxuICAgICAgICAgICRtb2RpZmllcnNNb2RhbE9wdGlvbnMuZmluZChcInNlbGVjdFwiKS5maWx0ZXIoYFtuYW1lPVwiYXR0cmlidXRlWyR7aWR9XVwiXWApLnZhbCh2YWx1ZUlkKTtcclxuICAgICAgICAgICRtb2RpZmllcnNNb2RhbE9wdGlvbnMuZmluZCgnaW5wdXRbdHlwZT1cInJhZGlvXCJdJykuZmlsdGVyKGBbbmFtZT1cImF0dHJpYnV0ZVske2lkfV1cIl1bdmFsdWU9XCIke3ZhbHVlSWR9XCJdYCkucHJvcChcImNoZWNrZWRcIiwgdHJ1ZSk7XHJcbiAgICAgICAgfSBlbHNlIGlmIChwcmVmaWxsKSB7XHJcbiAgICAgICAgICAkbW9kaWZpZXJzTW9kYWxPcHRpb25zLmZpbmQoXCJpbnB1dCwgdGV4dGFyZWFcIikuZmlsdGVyKGBbbmFtZT1cImF0dHJpYnV0ZVske2lkfV1cIl1gKS52YWwocHJlZmlsbCk7XHJcbiAgICAgICAgfSBlbHNlIGlmIChzZWxlY3RlZF9kYXRlKSB7XHJcbiAgICAgICAgICBpZiAoc2VsZWN0ZWRfZGF0ZS5kYXkpIHtcclxuICAgICAgICAgICAgJG1vZGlmaWVyc01vZGFsT3B0aW9ucy5maW5kKGBzZWxlY3RbbmFtZT1cImF0dHJpYnV0ZVske2lkfV1bZGF5XVwiXWApLnZhbChzZWxlY3RlZF9kYXRlLmRheSk7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgICBpZiAoc2VsZWN0ZWRfZGF0ZS5tb250aCkge1xyXG4gICAgICAgICAgICAkbW9kaWZpZXJzTW9kYWxPcHRpb25zLmZpbmQoYHNlbGVjdFtuYW1lPVwiYXR0cmlidXRlWyR7aWR9XVttb250aF1cIl1gKS52YWwoc2VsZWN0ZWRfZGF0ZS5tb250aCk7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgICBpZiAoc2VsZWN0ZWRfZGF0ZS55ZWFyKSB7XHJcbiAgICAgICAgICAgICRtb2RpZmllcnNNb2RhbE9wdGlvbnMuZmluZChgc2VsZWN0W25hbWU9XCJhdHRyaWJ1dGVbJHtpZH1dW3llYXJdXCJdYCkudmFsKHNlbGVjdGVkX2RhdGUueWVhcik7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICB9KTtcclxuXHJcbiAgICAgIC8vIHBvcHVsYXRlIGRlZmF1bHQgdmFsdWVzIHRvIHRoZSBzaG93biBjaGVja2JveCBvcHRpb25zXHJcbiAgICAgIGNoZWNrYm94T3B0aW9ucy5mb3JFYWNoKCh7IGlkLCBjaGVja2VkLCB2YWx1ZSwgbm9WYWx1ZSB9KSA9PiB7XHJcbiAgICAgICAgaWYgKGNoZWNrZWQpIHtcclxuICAgICAgICAgICRtb2RpZmllcnNNb2RhbE9wdGlvbnMuZmluZChgaW5wdXRbbmFtZT1cImF0dHJpYnV0ZVske2lkfV1cIl1bdHlwZT1cImhpZGRlblwiXWApLnZhbCh2YWx1ZSk7XHJcbiAgICAgICAgICAkbW9kaWZpZXJzTW9kYWxPcHRpb25zLmZpbmQoYGlucHV0W25hbWU9XCJhdHRyaWJ1dGVbJHtpZH1dXCJdW3R5cGU9XCJjaGVja2JveFwiXWApLnByb3AoXCJjaGVja2VkXCIsIHRydWUpO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAkbW9kaWZpZXJzTW9kYWxPcHRpb25zLmZpbmQoYGlucHV0W25hbWU9XCJhdHRyaWJ1dGVbJHtpZH1dXCJdW3R5cGU9XCJoaWRkZW5cIl1gKS52YWwobm9WYWx1ZSk7XHJcbiAgICAgICAgICAkbW9kaWZpZXJzTW9kYWxPcHRpb25zLmZpbmQoYGlucHV0W25hbWU9XCJhdHRyaWJ1dGVbJHtpZH1dXCJdW3R5cGU9XCJjaGVja2JveFwiXWApLnByb3AoXCJjaGVja2VkXCIsIGZhbHNlKTtcclxuICAgICAgICB9XHJcbiAgICAgIH0pO1xyXG5cclxuICAgICAgLy8gbWFyayBmaWxlIGlucHV0LCBkYXRlIGlucHV0LCBkcm9wZG93biBzZWxlY3QsIHRleHQgaW5wdXQgYXMgc2hvd25cclxuICAgICAgWy4uLmZpbGVPcHRpb25zLCAuLi5kYXRlT3B0aW9ucywgLi4uZHJvcGRvd25PcHRpb25zLCAuLi50ZXh0T3B0aW9uc10uZm9yRWFjaCgoeyBpZCB9KSA9PiB7XHJcbiAgICAgICAgJG1vZGlmaWVyc01vZGFsT3B0aW9ucy5maW5kKGBbbmFtZT1cImF0dHJpYnV0ZVske2lkfV1cIl0sIFtuYW1lPVwiYXR0cmlidXRlWyR7aWR9XVtkYXldXCJdLCBbbmFtZT1cImF0dHJpYnV0ZVske2lkfV1bbW9udGhdXCJdLCBbbmFtZT1cImF0dHJpYnV0ZVske2lkfV1beWVhcl1cIl1gKS5hdHRyKFwiZGF0YS1maWVsZC1zaG93blwiLCBcInRydWVcIik7XHJcbiAgICAgIH0pO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgZGlzcGxheVNob3dPcHRpb25QcmljZXNQcmVsb2FkZXIoJG1vZGlmaWVyc01vZGFsT3B0aW9ucywgJG1vZGlmaWVyc01vZGFsU3VidG90YWwsIHNob3dPcHRpb25JZHMpIHtcclxuICAgIGNvbnN0IHBhcmFtcyA9IHsgcHJlbG9hZGVyOiB0cnVlIH07XHJcbiAgICBjb25zdCBwcmljZUh0bWwgPSBtdXN0YWNoZS5yZW5kZXIodGhpcy5vcHRpb25QcmljZVRlbXBsYXRlLCBwYXJhbXMsIG51bGwsIFtcIjwlXCIsIFwiJT5cIl0pO1xyXG4gICAgY29uc3QgcHJpY2VUZXh0ID0gbXVzdGFjaGUucmVuZGVyKHRoaXMub3B0aW9uUHJpY2VQbGFpblRlbXBsYXRlLCBwYXJhbXMsIG51bGwsIFtcIjwlXCIsIFwiJT5cIl0pO1xyXG4gICAgY29uc3Qgc3VidG90YWxIdG1sID0gbXVzdGFjaGUucmVuZGVyKHRoaXMuc3VidG90YWxUZW1wbGF0ZSwgcGFyYW1zLCBudWxsLCBbXCI8JVwiLCBcIiU+XCJdKTtcclxuXHJcbiAgICBzaG93T3B0aW9uSWRzLmZvckVhY2goKG9wdGlvbklkKSA9PiB7XHJcbiAgICAgICRtb2RpZmllcnNNb2RhbE9wdGlvbnMuZmluZChgW2RhdGEtcHJvZHVjdC1hdHRyaWJ1dGUtaWQ9XCIke29wdGlvbklkfVwiXSBbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS12YWx1ZV1gKS5lYWNoKChfaSwgZWwpID0+IHtcclxuICAgICAgICBjb25zdCAkdmFsdWUgPSAkKGVsKTtcclxuICAgICAgICBjb25zdCB2YWx1ZUlkID0gTnVtYmVyKCR2YWx1ZS5hdHRyKFwiZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS12YWx1ZVwiKSk7XHJcbiAgICAgICAgaWYgKCF2YWx1ZUlkKSByZXR1cm47XHJcbiAgICAgICAgY29uc3QgJHByaWNlID0gJChwcmljZUh0bWwpLmF0dHIoXCJkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLXByaWNlLWlkXCIsIGAke29wdGlvbklkfS0ke3ZhbHVlSWR9YCk7XHJcblxyXG4gICAgICAgIGlmICgkdmFsdWUuaXMoXCJvcHRpb25cIikpIHtcclxuICAgICAgICAgIC8vIGlmIGFscmVhZHkgaGFzIHByaWNlIGRpc3BsYXllZCBiZWZvcmU/XHJcbiAgICAgICAgICBpZiAoJHZhbHVlLmRhdGEoXCJwcmljZUh0bWxcIikpIHtcclxuICAgICAgICAgICAgaWYgKCEkdmFsdWUuZGF0YShcIm9yaWdpbmFsVGV4dFwiKSkge1xyXG4gICAgICAgICAgICAgICR2YWx1ZS5kYXRhKFwib3JpZ2luYWxUZXh0XCIsICR2YWx1ZS50ZXh0KCkpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICR2YWx1ZS50ZXh0KGAkeyR2YWx1ZS5kYXRhKFwib3JpZ2luYWxUZXh0XCIpfSAke3ByaWNlVGV4dH1gKTtcclxuICAgICAgICAgIH1cclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgY29uc3QgJG9sZCA9ICR2YWx1ZS5maW5kKGBbZGF0YS1leWV2YS1wcm9kdWN0LW9wdGlvbi1wcmljZS1pZD1cIiR7b3B0aW9uSWR9LSR7dmFsdWVJZH1cIl1gKTtcclxuICAgICAgICAgIGlmICgkb2xkLmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgICAgJG9sZC5yZW1vdmUoKTtcclxuICAgICAgICAgICAgY29uc3QgJHBsYWNlaG9sZGVyID0gJHZhbHVlLmZpbmQoXCJbZGF0YS1leWV2YS1wcm9kdWN0LW9wdGlvbi1wcmljZS1wbGFjZWhvbGRlcl1cIik7XHJcbiAgICAgICAgICAgIGlmICgkcGxhY2Vob2xkZXIubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgICAgICRwbGFjZWhvbGRlci5odG1sKCRwcmljZSk7XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgJHZhbHVlLmFwcGVuZCgkcHJpY2UpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICB9KTtcclxuICAgIH0pO1xyXG5cclxuICAgICRtb2RpZmllcnNNb2RhbFN1YnRvdGFsLmh0bWwoc3VidG90YWxIdG1sKTtcclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIERpc3BsYXkgcHJpY2VzIHRvIGNvcnJlc3BvbmRpbmcgb3B0aW9ucyBhbmQgb3B0aW9uIHZhbHVlc1xyXG4gICAqXHJcbiAgICogQHBhcmFtIHtqUXVlcnl9ICRtb2RpZmllcnNNb2RhbE9wdGlvbnNcclxuICAgKiBAcGFyYW0ge2pRdWVyeX0gJG1vZGlmaWVyc01vZGFsU3VidG90YWxcclxuICAgKiBAcGFyYW0ge0FycmF5PG51bWJlcj59IHNob3dPcHRpb25JZHMgb3B0aW9uIGlkcyB0byBzaG93IHByaWNlc1xyXG4gICAqIEBwYXJhbSB7Rm9ybURhdGF9IGZvcm1EYXRhXHJcbiAgICogQHBhcmFtIHt7IFtvcHRpb25JZDogbnVtYmVyXTogeyBbdmFsdWVJZDogbnVtYmVyXTogbnVtYmVyIH0gfX0gbm9uZVNhbGVzIG9wdGlvbiB2YWx1ZXMgd2l0aCBub24tc2FsZSBwcmljZXNcclxuICAgKiBAcGFyYW0ge2Jvb2xlYW59IFtpZ25vcmVVcGRhdGVTdWJ0b3RhbD1mYWxzZV0gaWdub3JlIHVwZGF0ZSBzdWJ0b3RhbFxyXG4gICAqL1xyXG4gIC8qKlxyXG4gICAqIEF1dG8tY2FsY3VsYXRlIGFuZCBkaXNwbGF5IGVhY2ggb3B0aW9uIHZhbHVlJ3MgcHJpY2UgYWRqdXN0bWVudCAoZS5nLiBcIigrJDEwMC4wMClcIilcclxuICAgKiBuZXh0IHRvIGl0cyBsYWJlbCBvbiB0aGUgcGxhaW4gKG5vbi1tb2RhbCkgb3B0aW9uIGxpc3QsIHNvIGFkbWlucyBubyBsb25nZXIgbmVlZCB0b1xyXG4gICAqIG1hbnVhbGx5IHR5cGUgdGhlIHByaWNlIGRpZmZlcmVuY2UgaW50byB0aGUgb3B0aW9uIHZhbHVlIG5hbWUuXHJcbiAgICovXHJcbiAgaW5pdElubGluZU9wdGlvblByaWNlSGludHMoKSB7XHJcbiAgICBpZiAodGhpcy5lbmFibGVNb2RpZmllcnNNb2RhbCkgcmV0dXJuO1xyXG5cclxuICAgIGNvbnN0ICRmb3JtID0gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLWNhcnQtaXRlbS1hZGRdXCIpLmZpcnN0KCk7XHJcbiAgICBjb25zdCAkcHJvZHVjdE9wdGlvbnNFbCA9ICRmb3JtLmZpbmQoXCJbZGF0YS1wcm9kdWN0LW9wdGlvbi1jaGFuZ2VdXCIpLmZpcnN0KCk7XHJcblxyXG4gICAgaWYgKCRwcm9kdWN0T3B0aW9uc0VsLmxlbmd0aCA9PT0gMCB8fCAhdGhpcy5wcm9kdWN0T3B0aW9ucz8ubGVuZ3RoKSByZXR1cm47XHJcblxyXG4gICAgY29uc3QgZm9ybURhdGEgPSBuZXcgRm9ybURhdGEoJGZvcm1bMF0pO1xyXG4gICAgY29uc3Qgc2hvd09wdGlvbklkcyA9IHRoaXMucHJvZHVjdE9wdGlvbnMubWFwKCh7IGlkIH0pID0+IGlkKTtcclxuXHJcbiAgICB0aGlzLnNob3dPcHRpb25QcmljZXMoJHByb2R1Y3RPcHRpb25zRWwsICQoKSwgc2hvd09wdGlvbklkcywgZm9ybURhdGEsIHt9LCB0cnVlKS5jYXRjaCgoZXJyKSA9PiB0aGlzLmNvbnNvbGUubG9nKFwiUHJvZHVjdERldGFpbHMgLSBpbml0SW5saW5lT3B0aW9uUHJpY2VIaW50cyBmYWlsZWQ6IFwiLCBlcnIpKTtcclxuICB9XHJcblxyXG4gIGFzeW5jIHNob3dPcHRpb25QcmljZXMoJG1vZGlmaWVyc01vZGFsT3B0aW9ucywgJG1vZGlmaWVyc01vZGFsU3VidG90YWwsIHNob3dPcHRpb25JZHMsIGZvcm1EYXRhLCBub25lU2FsZXMsIGlnbm9yZVVwZGF0ZVN1YnRvdGFsID0gZmFsc2UpIHtcclxuICAgIGNvbnN0IFtzZXR0aW5ncywgW3ByZXYsIC4uLnNlbGVjdGlvbnNdXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcclxuICAgICAgdGhpcy5mZXRjaFNldHRpbmdzKCksXHJcbiAgICAgIHRoaXMuZmV0Y2hPcHRpb25QcmljZXMoXHJcbiAgICAgICAgc2hvd09wdGlvbklkcy5tYXAoKF9pZCkgPT4gdGhpcy5wcm9kdWN0T3B0aW9ucy5maW5kKCh7IGlkIH0pID0+IGlkID09PSBfaWQpKSxcclxuICAgICAgICBmb3JtRGF0YSxcclxuICAgICAgKSxcclxuICAgIF0pO1xyXG5cclxuICAgIGNvbnN0IHNob3dQcmljZSA9ICh2YWx1ZSkgPT4ge1xyXG4gICAgICBpZiAodmFsdWUgPT0gbnVsbCB8fCBNYXRoLmFicyhOdW1iZXIodmFsdWUpKSA8IDAuMDA1KSB7XHJcbiAgICAgICAgcmV0dXJuIFwiXCI7XHJcbiAgICAgIH1cclxuICAgICAgcmV0dXJuIHRoaXMuZm9ybWF0UHJpY2UodmFsdWUsIHRydWUpO1xyXG4gICAgfTtcclxuXHJcbiAgICBzZWxlY3Rpb25zLmZvckVhY2goKHsgb3B0aW9uSWQsIHZhbHVlSWQsIGFkanVzdGVkUHJpY2VzV2l0aFRheCwgYWRqdXN0ZWRQcmljZXNXaXRob3V0VGF4IH0pID0+IHtcclxuICAgICAgbGV0IHBhcmFtcyA9IHtcclxuICAgICAgICAuLi4oc2V0dGluZ3MudGF4LnBkcCAhPT0gXCJFWFwiXHJcbiAgICAgICAgICA/IHtcclxuICAgICAgICAgICAgICBwcmljZVdpdGhUYXhWYWx1ZTogYWRqdXN0ZWRQcmljZXNXaXRoVGF4Py5wcmljZT8udmFsdWUsXHJcbiAgICAgICAgICAgICAgcHJpY2VXaXRoVGF4OiBzaG93UHJpY2UoYWRqdXN0ZWRQcmljZXNXaXRoVGF4Py5wcmljZT8udmFsdWUpLFxyXG4gICAgICAgICAgICAgIG5vblNhbGVQcmljZVdpdGhUYXhWYWx1ZTogYWRqdXN0ZWRQcmljZXNXaXRoVGF4Py5ub25TYWxlUHJpY2VWYWx1ZSA/IGFkanVzdGVkUHJpY2VzV2l0aFRheD8ubm9uU2FsZVByaWNlVmFsdWUgOiBcIlwiLFxyXG4gICAgICAgICAgICAgIG5vblNhbGVQcmljZVdpdGhUYXg6IGFkanVzdGVkUHJpY2VzV2l0aFRheD8ubm9uU2FsZVByaWNlVmFsdWUgPyB0aGlzLmZvcm1hdFByaWNlKGFkanVzdGVkUHJpY2VzV2l0aFRheD8ubm9uU2FsZVByaWNlVmFsdWUsIHRydWUpIDogXCJcIixcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgOiB7fSksXHJcbiAgICAgICAgLi4uKHNldHRpbmdzLnRheC5wZHAgIT09IFwiSU5DXCJcclxuICAgICAgICAgID8ge1xyXG4gICAgICAgICAgICAgIHByaWNlV2l0aG91dFRheFZhbHVlOiBhZGp1c3RlZFByaWNlc1dpdGhvdXRUYXg/LnByaWNlPy52YWx1ZSxcclxuICAgICAgICAgICAgICBwcmljZVdpdGhvdXRUYXg6IHNob3dQcmljZShhZGp1c3RlZFByaWNlc1dpdGhvdXRUYXg/LnByaWNlPy52YWx1ZSksXHJcbiAgICAgICAgICAgICAgbm9uU2FsZVByaWNlV2l0aG91dFRheFZhbHVlOiBhZGp1c3RlZFByaWNlc1dpdGhvdXRUYXg/Lm5vblNhbGVQcmljZVZhbHVlID8gYWRqdXN0ZWRQcmljZXNXaXRob3V0VGF4Py5ub25TYWxlUHJpY2VWYWx1ZSA6IFwiXCIsXHJcbiAgICAgICAgICAgICAgbm9uU2FsZVByaWNlV2l0aG91dFRheDogYWRqdXN0ZWRQcmljZXNXaXRob3V0VGF4Py5ub25TYWxlUHJpY2VWYWx1ZSA/IHRoaXMuZm9ybWF0UHJpY2UoYWRqdXN0ZWRQcmljZXNXaXRob3V0VGF4Py5ub25TYWxlUHJpY2VWYWx1ZSwgdHJ1ZSkgOiBcIlwiLFxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICA6IHt9KSxcclxuICAgICAgfTtcclxuXHJcbiAgICAgIGlmIChwYXJhbXMucHJpY2VXaXRoVGF4IHx8IHBhcmFtcy5wcmljZVdpdGhvdXRUYXgpIHtcclxuICAgICAgICAvLyBvdmVycmlkZSBub24tc2FsZSBwcmljZSBmb3Igb3B0aW9uIHZhbHVlcyBpZiBpdCBpcyBhcHBlYXJzIGluIGN1c3RvbSBmaWVsZCBgX19Abm9uc2FsZWBcclxuICAgICAgICAvLyBhbmQgaWYgaXQncyBoaWdoZXIgdGhhbiB0aGUgY3VycmVudCBwcmljZVxyXG4gICAgICAgIGNvbnN0IG5vblNhbGUgPSBub25lU2FsZXNbb3B0aW9uSWRdPy5bdmFsdWVJZF07XHJcbiAgICAgICAgaWYgKG5vblNhbGUpIHtcclxuICAgICAgICAgIGNvbnN0IGV4Y2hhbmdlZE5vblNhbGUgPSBub25TYWxlICogc2V0dGluZ3MuY3VycmVuY3kuZXhjaGFuZ2VSYXRlO1xyXG4gICAgICAgICAgY29uc3QgcHJpY2VWYWx1ZSA9IHNldHRpbmdzLnRheC5wZHAgIT09IFwiSU5DXCIgPyBhZGp1c3RlZFByaWNlc1dpdGhvdXRUYXg/LnByaWNlPy52YWx1ZSA6IGFkanVzdGVkUHJpY2VzV2l0aFRheD8ucHJpY2U/LnZhbHVlO1xyXG4gICAgICAgICAgaWYgKGV4Y2hhbmdlZE5vblNhbGUgPiBwcmljZVZhbHVlKSB7XHJcbiAgICAgICAgICAgIHBhcmFtcyA9IHtcclxuICAgICAgICAgICAgICAuLi5wYXJhbXMsXHJcbiAgICAgICAgICAgICAgLi4uKHNldHRpbmdzLnRheC5wZHAgIT09IFwiRVhcIlxyXG4gICAgICAgICAgICAgICAgPyB7XHJcbiAgICAgICAgICAgICAgICAgICAgbm9uU2FsZVByaWNlV2l0aFRheFZhbHVlOiBleGNoYW5nZWROb25TYWxlLFxyXG4gICAgICAgICAgICAgICAgICAgIG5vblNhbGVQcmljZVdpdGhUYXg6IHRoaXMuZm9ybWF0UHJpY2UoZXhjaGFuZ2VkTm9uU2FsZSwgdHJ1ZSksXHJcbiAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIDoge30pLFxyXG4gICAgICAgICAgICAgIC4uLihzZXR0aW5ncy50YXgucGRwICE9PSBcIklOQ1wiXHJcbiAgICAgICAgICAgICAgICA/IHtcclxuICAgICAgICAgICAgICAgICAgICBub25TYWxlUHJpY2VXaXRob3V0VGF4VmFsdWU6IGV4Y2hhbmdlZE5vblNhbGUsXHJcbiAgICAgICAgICAgICAgICAgICAgbm9uU2FsZVByaWNlV2l0aG91dFRheDogdGhpcy5mb3JtYXRQcmljZShleGNoYW5nZWROb25TYWxlLCB0cnVlKSxcclxuICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgOiB7fSksXHJcbiAgICAgICAgICAgIH07XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBwcmljZUh0bWwgPSBtdXN0YWNoZS5yZW5kZXIodGhpcy5vcHRpb25QcmljZVRlbXBsYXRlLCBwYXJhbXMsIG51bGwsIFtcIjwlXCIsIFwiJT5cIl0pO1xyXG4gICAgICAgIGNvbnN0IHByaWNlVGV4dCA9IG11c3RhY2hlLnJlbmRlcih0aGlzLm9wdGlvblByaWNlUGxhaW5UZW1wbGF0ZSwgcGFyYW1zLCBudWxsLCBbXCI8JVwiLCBcIiU+XCJdKTtcclxuICAgICAgICBjb25zdCAkcHJpY2UgPSAkKHByaWNlSHRtbCkuYXR0cihcImRhdGEtZXlldmEtcHJvZHVjdC1vcHRpb24tcHJpY2UtaWRcIiwgYCR7b3B0aW9uSWR9LSR7dmFsdWVJZH1gKTtcclxuICAgICAgICBjb25zdCAkb3B0aW9uID0gJG1vZGlmaWVyc01vZGFsT3B0aW9ucy5maW5kKGBbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS1pZD1cIiR7b3B0aW9uSWR9XCJdYCk7XHJcbiAgICAgICAgLy8gc2NvcGUgdG8gdGhlIGxhYmVsIG9ubHk6IHNvbWUgbGF5b3V0cyAoZS5nLiBpbWFnZSBsaXN0IGl0ZW1zKSBhbHNvIHB1dFxyXG4gICAgICAgIC8vIGRhdGEtcHJvZHVjdC1hdHRyaWJ1dGUtdmFsdWUgb24gdGhlIHN1cnJvdW5kaW5nIDxsaT4sIHdoaWNoIHdvdWxkIG90aGVyd2lzZVxyXG4gICAgICAgIC8vIG1hdGNoIHRvbyBhbmQgZHVwbGljYXRlIHRoZSBwcmljZVxyXG4gICAgICAgIGNvbnN0ICR2YWx1ZSA9ICRvcHRpb24uZmluZChgbGFiZWxbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS12YWx1ZT1cIiR7dmFsdWVJZH1cIl0sIG9wdGlvbltkYXRhLXByb2R1Y3QtYXR0cmlidXRlLXZhbHVlPVwiJHt2YWx1ZUlkfVwiXWApO1xyXG5cclxuICAgICAgICBjb25zdCBwcmljZVNlbGVjdG9yID0gYFtkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLXByaWNlLWlkPVwiJHtvcHRpb25JZH0tJHt2YWx1ZUlkfVwiXWA7XHJcblxyXG4gICAgICAgIGlmICghcGFyYW1zLnByaWNlV2l0aFRheCAmJiAhcGFyYW1zLnByaWNlV2l0aG91dFRheCkge1xyXG4gICAgICAgICAgJHZhbHVlLmZpbmQocHJpY2VTZWxlY3RvcikucmVtb3ZlKCk7XHJcbiAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoJHZhbHVlLmlzKFwib3B0aW9uXCIpKSB7XHJcbiAgICAgICAgICBpZiAoISR2YWx1ZS5kYXRhKFwib3JpZ2luYWxUZXh0XCIpKSB7XHJcbiAgICAgICAgICAgICR2YWx1ZS5kYXRhKFwib3JpZ2luYWxUZXh0XCIsICR2YWx1ZS50ZXh0KCkpO1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgICAgJHZhbHVlLnRleHQoYCR7JHZhbHVlLmRhdGEoXCJvcmlnaW5hbFRleHRcIil9ICR7cHJpY2VUZXh0fWApO1xyXG4gICAgICAgICAgJHZhbHVlLmRhdGEoXCJwcmljZUh0bWxcIiwgcHJpY2VIdG1sKTtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgJHZhbHVlLmZpbmQocHJpY2VTZWxlY3RvcikucmVtb3ZlKCk7XHJcbiAgICAgICAgICBjb25zdCAkcGxhY2Vob2xkZXIgPSAkdmFsdWUuZmluZChcIltkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLXByaWNlLXBsYWNlaG9sZGVyXVwiKTtcclxuICAgICAgICAgIGlmICgkcGxhY2Vob2xkZXIubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgICAkcGxhY2Vob2xkZXIuaHRtbCgkcHJpY2UpO1xyXG4gICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgJHZhbHVlLmFwcGVuZCgkcHJpY2UpO1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgICAgfVxyXG4gICAgfSk7XHJcblxyXG4gICAgLy8gU2hvdyBzdWJ0b3RhbCBjYWxjdWxhdGVkIGZyb20gYWxsIHNlbGVjdGVkIG9wdGlvbnMgZm9yIHRoZSBjdXJyZW50IHN0ZXBcclxuICAgIGlmICghaWdub3JlVXBkYXRlU3VidG90YWwpIHtcclxuICAgICAgdGhpcy5zaG93T3B0aW9uU3VidG90YWwoJG1vZGlmaWVyc01vZGFsU3VidG90YWwsIHByZXYsIHNldHRpbmdzKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIERpc3BsYXkgc3VidG90YWwgZm9yIHRoZSBjdXJyZW50IHN0ZXBcclxuICAgKlxyXG4gICAqIEBwYXJhbSB7alF1ZXJ5fSAkbW9kaWZpZXJzTW9kYWxTdWJ0b3RhbFxyXG4gICAqIEBwYXJhbSB7e1xyXG4gICAqICAgcHJpY2VzV2l0aFRheDoge1xyXG4gICAqICAgICBwcmljZTogeyB2YWx1ZTogbnVtYmVyLCBjdXJyZW5jeUNvZGU6IHN0cmluZyB9LFxyXG4gICAqICAgICBiYXNlUHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSxcclxuICAgKiAgICAgc2FsZVByaWNlOiB7IHZhbHVlOiBudW1iZXIsIGN1cnJlbmN5Q29kZTogc3RyaW5nIH0gfCBudWxsLFxyXG4gICAqICAgfSxcclxuICAgKiAgIHByaWNlc1dpdGhvdXRUYXg6IHtcclxuICAgKiAgICAgcHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSxcclxuICAgKiAgICAgYmFzZVByaWNlOiB7IHZhbHVlOiBudW1iZXIsIGN1cnJlbmN5Q29kZTogc3RyaW5nIH0sXHJcbiAgICogICBzYWxlUHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSB8IG51bGwsXHJcbiAgICogfX0gcHJvZHVjdFxyXG4gICAqIEBwYXJhbSB7eyB0YXg6IHsgcGRwOiBudW1iZXIgfSB9fSBzZXR0aW5nc1xyXG4gICAqXHJcbiAgICovXHJcbiAgc2hvd09wdGlvblN1YnRvdGFsKCRtb2RpZmllcnNNb2RhbFN1YnRvdGFsLCBwcm9kdWN0LCBzZXR0aW5ncykge1xyXG4gICAgbGV0IHBhcmFtcyA9IHtcclxuICAgICAgdHh0U3VidG90YWw6IHRoaXMuY29udGV4dC50eHRTdWJ0b3RhbCxcclxuICAgICAgcHJpY2VXaXRoVGF4VmFsdWU6IFwiXCIsXHJcbiAgICAgIHByaWNlV2l0aFRheDogXCJcIixcclxuICAgICAgcHJpY2VXaXRob3V0VGF4VmFsdWU6IFwiXCIsXHJcbiAgICAgIHByaWNlV2l0aG91dFRheDogXCJcIixcclxuICAgIH07XHJcblxyXG4gICAgaWYgKHByb2R1Y3QucHJpY2VzV2l0aFRheD8ucHJpY2UgfHwgcHJvZHVjdC5wcmljZXNXaXRob3V0VGF4Py5wcmljZSkge1xyXG4gICAgICBwYXJhbXMgPSB7XHJcbiAgICAgICAgLi4ucGFyYW1zLFxyXG4gICAgICAgIC4uLihzZXR0aW5ncy50YXgucGRwICE9PSBcIkVYXCJcclxuICAgICAgICAgID8ge1xyXG4gICAgICAgICAgICAgIHByaWNlV2l0aFRheFZhbHVlOiBwcm9kdWN0LnByaWNlc1dpdGhUYXgucHJpY2UudmFsdWUsXHJcbiAgICAgICAgICAgICAgcHJpY2VXaXRoVGF4OiB0aGlzLmZvcm1hdFByaWNlKHByb2R1Y3QucHJpY2VzV2l0aFRheC5wcmljZS52YWx1ZSksXHJcbiAgICAgICAgICAgICAgbm9uU2FsZVByaWNlV2l0aFRheFZhbHVlOiBwcm9kdWN0LnByaWNlc1dpdGhUYXguYmFzZVByaWNlLnZhbHVlID4gcHJvZHVjdC5wcmljZXNXaXRoVGF4LnByaWNlLnZhbHVlID8gcHJvZHVjdC5wcmljZXNXaXRoVGF4LmJhc2VQcmljZS52YWx1ZSA6IFwiXCIsXHJcbiAgICAgICAgICAgICAgbm9uU2FsZVByaWNlV2l0aFRheDogcHJvZHVjdC5wcmljZXNXaXRoVGF4LmJhc2VQcmljZS52YWx1ZSA+IHByb2R1Y3QucHJpY2VzV2l0aFRheC5wcmljZS52YWx1ZSA/IHRoaXMuZm9ybWF0UHJpY2UocHJvZHVjdC5wcmljZXNXaXRoVGF4LmJhc2VQcmljZS52YWx1ZSkgOiBcIlwiLFxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICA6IHt9KSxcclxuICAgICAgICAuLi4oc2V0dGluZ3MudGF4LnBkcCAhPT0gXCJJTkNcIlxyXG4gICAgICAgICAgPyB7XHJcbiAgICAgICAgICAgICAgcHJpY2VXaXRob3V0VGF4VmFsdWU6IHByb2R1Y3QucHJpY2VzV2l0aG91dFRheC5wcmljZS52YWx1ZSxcclxuICAgICAgICAgICAgICBwcmljZVdpdGhvdXRUYXg6IHRoaXMuZm9ybWF0UHJpY2UocHJvZHVjdC5wcmljZXNXaXRob3V0VGF4LnByaWNlLnZhbHVlKSxcclxuICAgICAgICAgICAgICBub25TYWxlUHJpY2VXaXRob3V0VGF4VmFsdWU6IHByb2R1Y3QucHJpY2VzV2l0aG91dFRheC5iYXNlUHJpY2UudmFsdWUgPiBwcm9kdWN0LnByaWNlc1dpdGhvdXRUYXgucHJpY2UudmFsdWUgPyBwcm9kdWN0LnByaWNlc1dpdGhvdXRUYXguYmFzZVByaWNlLnZhbHVlIDogXCJcIixcclxuICAgICAgICAgICAgICBub25TYWxlUHJpY2VXaXRob3V0VGF4OiBwcm9kdWN0LnByaWNlc1dpdGhvdXRUYXguYmFzZVByaWNlLnZhbHVlID4gcHJvZHVjdC5wcmljZXNXaXRob3V0VGF4LnByaWNlLnZhbHVlID8gdGhpcy5mb3JtYXRQcmljZShwcm9kdWN0LnByaWNlc1dpdGhvdXRUYXguYmFzZVByaWNlLnZhbHVlKSA6IFwiXCIsXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgIDoge30pLFxyXG4gICAgICB9O1xyXG4gICAgfVxyXG5cclxuICAgIGNvbnN0IHN1YnRvdGFsSHRtbCA9IG11c3RhY2hlLnJlbmRlcih0aGlzLnN1YnRvdGFsVGVtcGxhdGUsIHBhcmFtcywgbnVsbCwgW1wiPCVcIiwgXCIlPlwiXSk7XHJcbiAgICAkbW9kaWZpZXJzTW9kYWxTdWJ0b3RhbC5odG1sKHN1YnRvdGFsSHRtbCk7XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBTaG93IHN1bW1hcnkgb2Ygc2VsZWN0ZWQgb3B0aW9ucyBiZWZvcmUgYWRkaW5nIHRvIGNhcnRcclxuICAgKlxyXG4gICAqIEBwYXJhbSB7alF1ZXJ5fSAkbW9kaWZpZXJzTW9kYWxPcHRpb25zXHJcbiAgICogQHBhcmFtIHtqUXVlcnl9ICRtb2RpZmllcnNNb2RhbFN1bW1hcnlcclxuICAgKiBAcGFyYW0ge2pRdWVyeX0gJG1vZGlmaWVyc01vZGFsU3VidG90YWxcclxuICAgKiBAcGFyYW0ge2pRdWVyeX0gJG1vZGlmaWVyc01vZGFsVGl0bGVcclxuICAgKiBAcGFyYW0ge2pRdWVyeX0gJGFkZFRvQ2FydFdyYXBwZXJcclxuICAgKiBAcGFyYW0ge0Zvcm1EYXRhfSBmb3JtRGF0YVxyXG4gICAqIEBwYXJhbSB7Ym9vbGVhbn0gcHJlbG9hZGVyXHJcbiAgICovXHJcbiAgc2hvd1N1bW1hcnkoJG1vZGlmaWVyc01vZGFsT3B0aW9ucywgJG1vZGlmaWVyc01vZGFsU3VtbWFyeSwgJG1vZGlmaWVyc01vZGFsU3VidG90YWwsICRtb2RpZmllcnNNb2RhbFRpdGxlLCAkYWRkVG9DYXJ0V3JhcHBlciwgZm9ybURhdGEsIHByZWxvYWRlciA9IGZhbHNlKSB7XHJcbiAgICAkbW9kaWZpZXJzTW9kYWxUaXRsZS5odG1sKHRoaXMuY29udGV4dC50eHRSZXZpZXdTZWxlY3Rpb25zKTtcclxuXHJcbiAgICBjb25zdCBvcHRpb25zID0gW107XHJcbiAgICBjb25zdCBzdWJ0b3RhbEh0bWwgPSAhcHJlbG9hZGVyID8gJG1vZGlmaWVyc01vZGFsU3VidG90YWwuaHRtbCgpIDogbXVzdGFjaGUucmVuZGVyKHRoaXMuc3VidG90YWxUZW1wbGF0ZSwgeyBwcmVsb2FkZXIgfSwgbnVsbCwgW1wiPCVcIiwgXCIlPlwiXSk7XHJcbiAgICBjb25zdCAkc3VidG90YWwgPSAkKHN1YnRvdGFsSHRtbCkuYXR0cihcImRhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLWNvbXBsZXRlLXN1YnRvdGFsXCIsIFwiXCIpO1xyXG5cclxuICAgIHRoaXMucHJvZHVjdE9wdGlvbnMuZm9yRWFjaCgob3B0aW9uKSA9PiB7XHJcbiAgICAgIGNvbnN0IGRheVN0ciA9IGZvcm1EYXRhLmdldChgYXR0cmlidXRlWyR7b3B0aW9uLmlkfV1bZGF5XWApO1xyXG4gICAgICBjb25zdCBtb250aFN0ciA9IGZvcm1EYXRhLmdldChgYXR0cmlidXRlWyR7b3B0aW9uLmlkfV1bbW9udGhdYCk7XHJcbiAgICAgIGNvbnN0IHllYXJTdHIgPSBmb3JtRGF0YS5nZXQoYGF0dHJpYnV0ZVske29wdGlvbi5pZH1dW3llYXJdYCk7XHJcblxyXG4gICAgICBpZiAoZGF5U3RyIHx8IG1vbnRoU3RyIHx8IHllYXJTdHIpIHtcclxuICAgICAgICBvcHRpb25zLnB1c2goe1xyXG4gICAgICAgICAgbmFtZTogb3B0aW9uLmRpc3BsYXlfbmFtZSxcclxuICAgICAgICAgIHZhbHVlOiBuZXcgRGF0ZShgJHt5ZWFyU3RyfS0ke21vbnRoU3RyfS0ke2RheVN0cn1gKS50b0xvY2FsZURhdGVTdHJpbmcoKSxcclxuICAgICAgICAgIC8vIHZhbHVlOiBgJHt5ZWFyU3RyfS0ke21vbnRoU3RyfS0ke2RheVN0cn1gLFxyXG4gICAgICAgIH0pO1xyXG4gICAgICAgIHJldHVybjtcclxuICAgICAgfVxyXG5cclxuICAgICAgY29uc3QgdmFsdWVTdHIgPSBmb3JtRGF0YS5nZXRBbGwoYGF0dHJpYnV0ZVske29wdGlvbi5pZH1dYCkuc2xpY2UoLTEpWzBdO1xyXG4gICAgICBpZiAoIXZhbHVlU3RyIHx8IHZhbHVlU3RyID09PSBcIjBcIikgcmV0dXJuO1xyXG5cclxuICAgICAgaWYgKHZhbHVlU3RyIGluc3RhbmNlb2YgRmlsZSkge1xyXG4gICAgICAgIGlmICh2YWx1ZVN0ci5uYW1lKSB7XHJcbiAgICAgICAgICBvcHRpb25zLnB1c2goe1xyXG4gICAgICAgICAgICBuYW1lOiBvcHRpb24uZGlzcGxheV9uYW1lLFxyXG4gICAgICAgICAgICB2YWx1ZTogdmFsdWVTdHIubmFtZSxcclxuICAgICAgICAgIH0pO1xyXG4gICAgICAgIH1cclxuICAgICAgICByZXR1cm47XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGNvbnN0IHZhbHVlSWQgPSB2YWx1ZVN0ciA/IE51bWJlcih2YWx1ZVN0cikgOiBudWxsO1xyXG5cclxuICAgICAgLy8gc3RvcCBpZiBpdCBpcyBjaGVja2JveCBhbmQgbm90IGNoZWNrZWRcclxuICAgICAgaWYgKG9wdGlvbi5ub1ZhbHVlICYmIG9wdGlvbi5ub1ZhbHVlID09PSB2YWx1ZUlkKSByZXR1cm47XHJcblxyXG4gICAgICBjb25zdCB2YWx1ZUxhYmVsID0gb3B0aW9uLnZhbHVlcz8uZmluZCgoeyBpZCB9KSA9PiBpZCA9PT0gdmFsdWVJZCk/LmxhYmVsIHx8IChvcHRpb24udmFsdWUgPT09IHZhbHVlSWQgPyBvcHRpb24ubGFiZWwgOiB1bmRlZmluZWQpO1xyXG5cclxuICAgICAgY29uc3QgcHJpY2VIdG1sID0gJG1vZGlmaWVyc01vZGFsT3B0aW9ucy5maW5kKGBbZGF0YS1leWV2YS1wcm9kdWN0LW9wdGlvbi1wcmljZS1pZD1cIiR7b3B0aW9uLmlkfS0ke3ZhbHVlSWR9XCJdYCkuZmlyc3QoKS5jbG9uZSgpLnJlbW92ZUF0dHIoXCJkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLXByaWNlLWlkXCIpWzBdPy5vdXRlckhUTUw7XHJcblxyXG4gICAgICBjb25zdCBvcHRpb25FbFByaWNlSHRtbCA9ICRtb2RpZmllcnNNb2RhbE9wdGlvbnMuZmluZChgc2VsZWN0W25hbWU9XCJhdHRyaWJ1dGVbJHtvcHRpb24uaWR9XVwiXSBvcHRpb25bdmFsdWU9XCIke3ZhbHVlSWR9XCJdYCkuZGF0YShcInByaWNlSHRtbFwiKTtcclxuXHJcbiAgICAgIG9wdGlvbnMucHVzaCh7XHJcbiAgICAgICAgbmFtZTogb3B0aW9uLmRpc3BsYXlfbmFtZSxcclxuICAgICAgICB2YWx1ZTogdmFsdWVMYWJlbCB8fCB2YWx1ZVN0cixcclxuICAgICAgICBwcmljZUh0bWw6IHByaWNlSHRtbCB8fCBvcHRpb25FbFByaWNlSHRtbCxcclxuICAgICAgfSk7XHJcbiAgICB9KTtcclxuXHJcbiAgICBjb25zdCBzdW1tYXJ5SHRtbCA9IG11c3RhY2hlLnJlbmRlcih0aGlzLnN1bW1hcnlUZW1wbGF0ZSwgeyBvcHRpb25zIH0sIG51bGwsIFtcIjwlXCIsIFwiJT5cIl0pO1xyXG4gICAgJG1vZGlmaWVyc01vZGFsU3VtbWFyeS5odG1sKHN1bW1hcnlIdG1sKTtcclxuXHJcbiAgICAvLyBJbnNlcnQgc3VidG90YWwgdG8gdG8gYWRkIHRvIGNhcnQgd3JhcHBlciBhbmQgc2hvdyBpdFxyXG4gICAgJGFkZFRvQ2FydFdyYXBwZXIuZmluZChcIltkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC1jb21wbGV0ZS1zdWJ0b3RhbF1cIikucmVtb3ZlKCk7XHJcbiAgICAkYWRkVG9DYXJ0V3JhcHBlci5maW5kKHRoaXMuYWRkVG9DYXJ0V3JhcHBlclNlbGVjdG9yKS5wcmVwZW5kKCRzdWJ0b3RhbCk7XHJcbiAgICAkYWRkVG9DYXJ0V3JhcHBlci5zaG93KCk7XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKlxyXG4gICAqIEBwYXJhbSB7T2JqZWN0fSBkYXRhXHJcbiAgICogQHBhcmFtIHtPYmplY3R9IFtkYXRhLnByaWNlXVxyXG4gICAqIEBwYXJhbSB7T2JqZWN0fSBbZGF0YS5wcmljZS53aXRob3V0X3RheF1cclxuICAgKiBAcGFyYW0ge3N0cmluZ30gZGF0YS5wcmljZS53aXRob3V0X3RheC5mb3JtYXR0ZWRcclxuICAgKiBAcGFyYW0ge251bWJlcn0gZGF0YS5wcmljZS53aXRob3V0X3RheC52YWx1ZVxyXG4gICAqIEBwYXJhbSB7c3RyaW5nfSBkYXRhLnByaWNlLndpdGhvdXRfdGF4LmN1cnJlbmN5XHJcbiAgICogQHBhcmFtIHtzdHJpbmd9IGRhdGEucHJpY2UudGF4X2xhYmVsXHJcbiAgICogQHBhcmFtIHtPYmplY3R9IFtkYXRhLnByaWNlLnNhbGVfcHJpY2Vfd2l0aG91dF90YXhdXHJcbiAgICogQHBhcmFtIHtzdHJpbmd9IGRhdGEucHJpY2Uuc2FsZV9wcmljZV93aXRob3V0X3RheC5mb3JtYXR0ZWRcclxuICAgKiBAcGFyYW0ge251bWJlcn0gZGF0YS5wcmljZS5zYWxlX3ByaWNlX3dpdGhvdXRfdGF4LnZhbHVlXHJcbiAgICogQHBhcmFtIHtzdHJpbmd9IGRhdGEucHJpY2Uuc2FsZV9wcmljZV93aXRob3V0X3RheC5jdXJyZW5jeVxyXG4gICAqIEBwYXJhbSB7T2JqZWN0fSBbZGF0YS5wcmljZS53aXRoX3RheF1cclxuICAgKiBAcGFyYW0ge3N0cmluZ30gZGF0YS5wcmljZS53aXRoX3RheC5mb3JtYXR0ZWRcclxuICAgKiBAcGFyYW0ge251bWJlcn0gZGF0YS5wcmljZS53aXRoX3RheC52YWx1ZVxyXG4gICAqIEBwYXJhbSB7c3RyaW5nfSBkYXRhLnByaWNlLndpdGhfdGF4LmN1cnJlbmN5XHJcbiAgICogQHBhcmFtIHtPYmplY3R9IFtkYXRhLnByaWNlLnNhbGVfcHJpY2Vfd2l0aF90YXhdXHJcbiAgICogQHBhcmFtIHtzdHJpbmd9IGRhdGEucHJpY2Uuc2FsZV9wcmljZV93aXRoX3RheC5mb3JtYXR0ZWRcclxuICAgKiBAcGFyYW0ge251bWJlcn0gZGF0YS5wcmljZS5zYWxlX3ByaWNlX3dpdGhfdGF4LnZhbHVlXHJcbiAgICogQHBhcmFtIHtzdHJpbmd9IGRhdGEucHJpY2Uuc2FsZV9wcmljZV93aXRoX3RheC5jdXJyZW5jeVxyXG4gICAqL1xyXG4gIHVwZGF0ZU1vZGlmaWVyc1N1YnRvdGFsKGRhdGEpIHtcclxuICAgIGNvbnN0ICRmb3JtID0gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLWNhcnQtaXRlbS1hZGRdXCIpO1xyXG4gICAgY29uc3QgJHByb2R1Y3RPcHRpb25zRWwgPSAkZm9ybS5maW5kKFwiW2RhdGEtcHJvZHVjdC1vcHRpb24tY2hhbmdlXVwiKTtcclxuICAgIGNvbnN0ICRtb2RpZmllcnNNb2RhbFN1YnRvdGFsID0gJHByb2R1Y3RPcHRpb25zRWwuZmluZChcIltkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC1mb290ZXItc3VidG90YWxdXCIpO1xyXG5cclxuICAgIGxldCBwYXJhbXMgPSB7XHJcbiAgICAgIHR4dFN1YnRvdGFsOiB0aGlzLmNvbnRleHQudHh0U3VidG90YWwsXHJcbiAgICAgIHByaWNlV2l0aFRheFZhbHVlOiBcIlwiLFxyXG4gICAgICBwcmljZVdpdGhUYXg6IFwiXCIsXHJcbiAgICAgIHByaWNlV2l0aG91dFRheFZhbHVlOiBcIlwiLFxyXG4gICAgICBwcmljZVdpdGhvdXRUYXg6IFwiXCIsXHJcbiAgICB9O1xyXG5cclxuICAgIGlmIChkYXRhLnByaWNlKSB7XHJcbiAgICAgIHBhcmFtcyA9IHtcclxuICAgICAgICAuLi5wYXJhbXMsXHJcbiAgICAgICAgLi4uKGRhdGEucHJpY2Uud2l0aF90YXhcclxuICAgICAgICAgID8ge1xyXG4gICAgICAgICAgICAgIHByaWNlV2l0aFRheFZhbHVlOiBkYXRhLnByaWNlLndpdGhfdGF4LnZhbHVlLFxyXG4gICAgICAgICAgICAgIHByaWNlV2l0aFRheDogZGF0YS5wcmljZS53aXRoX3RheC5mb3JtYXR0ZWQsXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgIDoge30pLFxyXG4gICAgICAgIC4uLihkYXRhLnByaWNlLndpdGhvdXRfdGF4XHJcbiAgICAgICAgICA/IHtcclxuICAgICAgICAgICAgICBwcmljZVdpdGhvdXRUYXhWYWx1ZTogZGF0YS5wcmljZS53aXRob3V0X3RheC52YWx1ZSxcclxuICAgICAgICAgICAgICBwcmljZVdpdGhvdXRUYXg6IGRhdGEucHJpY2Uud2l0aG91dF90YXguZm9ybWF0dGVkLFxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICA6IHt9KSxcclxuICAgICAgfTtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBzdWJ0b3RhbEh0bWwgPSBtdXN0YWNoZS5yZW5kZXIodGhpcy5zdWJ0b3RhbFRlbXBsYXRlLCBwYXJhbXMsIG51bGwsIFtcIjwlXCIsIFwiJT5cIl0pO1xyXG4gICAgJG1vZGlmaWVyc01vZGFsU3VidG90YWwuaHRtbChzdWJ0b3RhbEh0bWwpO1xyXG4gIH1cclxufVxyXG4iLCIvKipcbiAqIFBhcnNlcyBhbiBJU08gZGF0ZS10aW1lIHN0cmluZyBhbmQgZXh0cmFjdHMgdGhlIGNvbXBvbmVudHMuXG4gKlxuICogQHBhcmFtIHtzdHJpbmd9IHN0ciAtIFRoZSBkYXRlLXRpbWUgc3RyaW5nIHRvIHBhcnNlLlxuICogQHJldHVybnMge09iamVjdHxudWxsfSBBbiBvYmplY3QgY29udGFpbmluZyB0aGUgZXh0cmFjdGVkIGNvbXBvbmVudHMsIG9yIGBudWxsYCBpZiB0aGUgZm9ybWF0IGlzIGludmFsaWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBwYXJzZURhdGVUaW1lU3RyaW5nKHN0cikge1xuICAgIGNvbnN0IHJlZ2V4ID0gL15cXHMqKD86KD86KFxcZHs0fSktKFxcZHsyfSktKFxcZHsyfSkpfCg/OihcXGR7Mn0pLShcXGR7Mn0pKSk/KD86W1RcXHNdKT8oPzooXFxkezJ9KTooXFxkezJ9KTooXFxkezJ9KSg/OlxcLlxcZCspP3woXFxkezJ9KTooXFxkezJ9KXwoXFxkezJ9KSk/XFxzKig/Olp8KFsrLV0pKFxcZHsxLDJ9KSg/Ojo/KFxcZHsyfSkpPyk/XFxzKiQvO1xuXG4gICAgY29uc3QgbWF0Y2ggPSBzdHIudHJpbSgpLm1hdGNoKHJlZ2V4KTtcbiAgICBpZiAoIW1hdGNoKSB7XG4gICAgICAgIHJldHVybiBudWxsOyAvLyBJbnZhbGlkIGZvcm1hdFxuICAgIH1cblxuICAgIGNvbnN0IFtcbiAgICAgICAgLFxuICAgICAgICB5ZWFyLCBtb250aCwgZGF5LCAvLyBbMV0sIFsyXSwgWzNdXG4gICAgICAgIHNob3J0TW9udGgsIHNob3J0RGF5LCAvLyBbNF0sIFs1XVxuICAgICAgICBob3VyLCBtaW51dGUsIHNlY29uZCwgLy8gWzZdLCBbN10sIFs4XVxuICAgICAgICBzaG9ydEhvdXIsIHNob3J0TWludXRlLCAvLyBbOV0sIFsxMF1cbiAgICAgICAgc2luZ2xlVGltZUNvbXBvbmVudCwgLy8gWzExXVxuICAgICAgICB0elNpZ24sIHR6SG91ck9mZnNldCwgdHpNaW51dGVPZmZzZXQsIC8vIFsxMl0sIFsxM10sIFsxNF1cbiAgICBdID0gbWF0Y2g7XG5cbiAgICBjb25zdCByZXN1bHQgPSB7fTtcblxuICAgIC8vIERhdGUgY29tcG9uZW50c1xuICAgIGlmICh5ZWFyICYmIG1vbnRoICYmIGRheSkge1xuICAgICAgICByZXN1bHQueWVhciA9IHBhcnNlSW50KHllYXIsIDEwKTtcbiAgICAgICAgcmVzdWx0Lm1vbnRoID0gcGFyc2VJbnQobW9udGgsIDEwKTtcbiAgICAgICAgcmVzdWx0LmRheSA9IHBhcnNlSW50KGRheSwgMTApO1xuICAgIH0gZWxzZSBpZiAoc2hvcnRNb250aCAmJiBzaG9ydERheSkge1xuICAgICAgICByZXN1bHQubW9udGggPSBwYXJzZUludChzaG9ydE1vbnRoLCAxMCk7XG4gICAgICAgIHJlc3VsdC5kYXkgPSBwYXJzZUludChzaG9ydERheSwgMTApO1xuICAgIH1cblxuICAgIC8vIFRpbWUgY29tcG9uZW50c1xuICAgIGlmIChob3VyICE9PSB1bmRlZmluZWQgJiYgbWludXRlICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgcmVzdWx0LmhvdXIgPSBwYXJzZUludChob3VyLCAxMCk7XG4gICAgICAgIHJlc3VsdC5taW51dGUgPSBwYXJzZUludChtaW51dGUsIDEwKTtcbiAgICAgICAgaWYgKHNlY29uZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICByZXN1bHQuc2Vjb25kID0gcGFyc2VJbnQoc2Vjb25kLCAxMCk7XG4gICAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHNob3J0SG91ciAhPT0gdW5kZWZpbmVkICYmIHNob3J0TWludXRlICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgcmVzdWx0LmhvdXIgPSBwYXJzZUludChzaG9ydEhvdXIsIDEwKTtcbiAgICAgICAgcmVzdWx0Lm1pbnV0ZSA9IHBhcnNlSW50KHNob3J0TWludXRlLCAxMCk7XG4gICAgfSBlbHNlIGlmIChzaW5nbGVUaW1lQ29tcG9uZW50ICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgcmVzdWx0LmhvdXIgPSBwYXJzZUludChzaW5nbGVUaW1lQ29tcG9uZW50LCAxMCk7XG4gICAgfVxuXG4gICAgLy8gVGltZXpvbmVcbiAgICBpZiAodHpTaWduICYmIHR6SG91ck9mZnNldCkge1xuICAgICAgICBjb25zdCBzaWduID0gdHpTaWduID09PSAnKycgPyAxIDogLTE7XG4gICAgICAgIGNvbnN0IHR6SG91ciA9IHBhcnNlSW50KHR6SG91ck9mZnNldCwgMTApO1xuICAgICAgICBjb25zdCB0ek1pbnV0ZSA9IHR6TWludXRlT2Zmc2V0ID8gcGFyc2VJbnQodHpNaW51dGVPZmZzZXQsIDEwKSA6IDA7XG4gICAgICAgIHJlc3VsdC50aW1lem9uZSA9IHNpZ24gKiAodHpIb3VyICsgdHpNaW51dGUgLyA2MCk7XG4gICAgfSBlbHNlIGlmIChzdHIuaW5jbHVkZXMoJ1onKSkge1xuICAgICAgICByZXN1bHQudGltZXpvbmUgPSAwO1xuICAgIH1cblxuICAgIHJldHVybiByZXN1bHQ7XG59XG5cbi8qKlxuICogQ29udmVydHMgYSBkYXRlLXRpbWUgc3RyaW5nIGludG8gYSBEYXRlIG9iamVjdCBhZGp1c3RlZCBmb3IgY291bnRkb3duIHB1cnBvc2VzLlxuICpcbiAqIC0gSWYgdGhlIGRhdGUtdGltZSBzdHJpbmcgZG9lcyBub3QgaW5jbHVkZSBhIHllYXIsIG1vbnRoLCBvciBkYXksIGl0IGlzIHRyZWF0ZWQgYXMgYSBkYWlseSBjb3VudGRvd24uXG4gKiAgIFRoZSBmdW5jdGlvbiB3aWxsIHNldCB0aGUgZGF0ZSB0byB0b2RheSBvciByb2xsIG92ZXIgdG8gdGhlIG5leHQgZGF5IGlmIHRoZSB0aW1lIGhhcyBhbHJlYWR5IHBhc3NlZC5cbiAqIC0gSWYgdGhlIGRhdGUtdGltZSBzdHJpbmcgZG9lcyBub3QgaW5jbHVkZSBhbiBob3VyLCBtaW51dGUsIG9yIHNlY29uZCwgdGhleSBkZWZhdWx0IHRvIDAuXG4gKiAtIFRoZSBmdW5jdGlvbiBhZGp1c3RzIGZvciB0aGUgc3BlY2lmaWVkIHRpbWV6b25lIG9mZnNldC5cbiAqXG4gKiBAcGFyYW0ge3N0cmluZ30gc3RyIC0gVGhlIGRhdGUtdGltZSBzdHJpbmcgdG8gcGFyc2UuXG4gKiBAcmV0dXJucyB7RGF0ZXx1bmRlZmluZWR9IEEgRGF0ZSBvYmplY3QgdXNlZCBmb3IgdGhlIGNvdW50ZG93biwgb3IgYHVuZGVmaW5lZGAgaWYgcGFyc2luZyBmYWlscy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHBhcnNlQ291bnRkb3duRGF0ZShzdHIpIHtcbiAgICBjb25zdCBwYXJzZWREYXRlID0gcGFyc2VEYXRlVGltZVN0cmluZyhzdHIpO1xuICAgIGlmICghcGFyc2VkRGF0ZSkgcmV0dXJuO1xuXG4gICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG9iamVjdC1jdXJseS1uZXdsaW5lXG4gICAgY29uc3QgeyB5ZWFyLCBtb250aCwgZGF5LCBob3VyLCBtaW51dGUsIHNlY29uZCwgdGltZXpvbmUgfSA9IHBhcnNlZERhdGU7XG5cbiAgICBjb25zdCBub3cgPSBuZXcgRGF0ZSgpO1xuICAgIGNvbnN0IHkgPSB5ZWFyID8/IG5vdy5nZXRGdWxsWWVhcigpO1xuICAgIGNvbnN0IG0gPSBtb250aCA/PyAobm93LmdldE1vbnRoKCkgKyAxKTtcbiAgICBjb25zdCBkID0gZGF5ID8/IG5vdy5nZXREYXRlKCk7XG4gICAgY29uc3QgaCA9IGhvdXIgfHwgMDtcbiAgICBjb25zdCBtaW4gPSBtaW51dGUgfHwgMDtcbiAgICBjb25zdCBzZWMgPSBzZWNvbmQgfHwgMDtcblxuICAgIGxldCBkYXRlO1xuXG4gICAgaWYgKHRpbWV6b25lICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgY29uc3QgdXRjTWlsbGlzID0gRGF0ZS5VVEMoeSwgbSAtIDEsIGQsIGgsIG1pbiwgc2VjKSAtICh0aW1lem9uZSAqIDYwICogNjAgKiAxMDAwKTtcbiAgICAgICAgZGF0ZSA9IG5ldyBEYXRlKHV0Y01pbGxpcyk7XG4gICAgfSBlbHNlIHtcbiAgICAgICAgZGF0ZSA9IG5ldyBEYXRlKCk7XG4gICAgICAgIGlmICh5ZWFyKSBkYXRlLnNldEZ1bGxZZWFyKHllYXIpO1xuICAgICAgICBpZiAobW9udGgpIGRhdGUuc2V0TW9udGgobW9udGggLSAxKTtcbiAgICAgICAgaWYgKGRheSkgZGF0ZS5zZXREYXRlKGRheSk7XG4gICAgICAgIGRhdGUuc2V0SG91cnMoaCk7XG4gICAgICAgIGRhdGUuc2V0TWludXRlcyhtaW4pO1xuICAgICAgICBkYXRlLnNldFNlY29uZHMoc2VjKTtcbiAgICB9XG5cbiAgICBpZiAoIXllYXIgJiYgIW1vbnRoICYmICFkYXkpIHtcbiAgICAgICAgLy8gZm9yIGRhaWx5IGNvdW50ZG93biwgYWRkIDEgZGF5IGlmIGRhdGUgaXMgaW4gdGhlIHBhc3RcbiAgICAgICAgaWYgKGRhdGUgPCBub3cpIHtcbiAgICAgICAgICAgIGRhdGUuc2V0RGF0ZShkYXRlLmdldERhdGUoKSArIDEpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIGRhdGU7XG59XG5cbi8qKlxuICogKipTYWxlQ291bnRkb3duIFNpbmdsZXRvbiBPYmplY3QqKlxuICpcbiAqIE1hbmFnZXMgY291bnRkb3duIHRpbWVycyBmb3Igc2FsZXMgb3IgcHJvbW90aW9uYWwgZXZlbnRzIG9uIHlvdXIgd2Vic2l0ZS5cbiAqIEl0IGhhbmRsZXMgbXVsdGlwbGUgY291bnRkb3duIGVsZW1lbnRzLCB1cGRhdGVzIHRoZW0gaW4gcmVhbC10aW1lLCBhbmQgbWFuYWdlcyB2aXNpYmlsaXR5IGJhc2VkIG9uIHRoZSB2aWV3cG9ydC5cbiAqXG4gKiAtLS1cbiAqXG4gKiAqKlVzYWdlOioqXG4gKlxuICogKioxLiBDb25maWd1cmUgdGhlIENvdW50ZG93biAoT3B0aW9uYWwpOioqXG4gKlxuICogYGBgamF2YXNjcmlwdFxuICogU2FsZUNvdW50ZG93bi5jb25maWd1cmUoe1xuICogICAvLyBPcHRpb25hbCBzZXR0aW5nc1xuICogICBkYXRlRGF0YU5hbWU6ICdzYWxlQ291bnRkb3duRGF0ZScsICAgICAgIC8vIERhdGEgYXR0cmlidXRlIGZvciBjb3VudGRvd24gZGF0ZVxuICogICBpblZpZXdwb3J0RGF0YU5hbWU6ICdzYWxlQ291bnRkb3duSW5WaWV3cG9ydCcsIC8vIERhdGEgYXR0cmlidXRlIGZvciB2aWV3cG9ydCB2aXNpYmlsaXR5XG4gKiAgIHNlbGVjdG9yczogeyAuLi4gfSxcbiAqICAgdGVtcGxhdGU6ICcuLi4nLCAgICAgICAgICAgICAgICAgICAgICAgICAvLyBDdXN0b20gSFRNTCB0ZW1wbGF0ZSBmb3IgdGhlIGNvdW50ZG93blxuICogICBoaWRlQ2xhc3M6ICdfaGlkZScsICAgICAgICAgICAgICAgICAgICAgIC8vIENsYXNzIHRvIGhpZGUgZWxlbWVudHNcbiAqICAgc2FsZUVuZENsYXNzOiAnX3NhbGVFbmRlZCcsICAgICAgICAgICAgICAvLyBDbGFzcyB3aGVuIHNhbGUgZW5kc1xuICogICBhY3RpdmVDbGFzczogJ19hY3RpdmUnLCAgICAgICAgICAgICAgICAgIC8vIENsYXNzIHdoZW4gY291bnRkb3duIGlzIGFjdGl2ZVxuICogICB0cmFuc2xhdGlvbnM6IHtcbiAqICAgICBlbmRfaW46ICdFbmRzIGluJyxcbiAqICAgICBkYXk6ICdEYXknLFxuICogICAgIGRheXM6ICdEYXlzJyxcbiAqICAgICBob3VyOiAnSG91cicsXG4gKiAgICAgaG91cnM6ICdIb3VycycsXG4gKiAgICAgbWludXRlOiAnTWludXRlJyxcbiAqICAgICBtaW51dGVzOiAnTWludXRlcycsXG4gKiAgICAgc2Vjb25kOiAnU2Vjb25kJyxcbiAqICAgICBzZWNvbmRzOiAnU2Vjb25kcycsXG4gKiAgIH0sXG4gKiAgIHR4dFNhbGVDb3VudGRvd25KU09OOiAneyBcInRyYW5zbGF0aW9uc1wiOiB7IC4uLiB9IH0nLCAvLyBKU09OIHN0cmluZyBmb3IgdHJhbnNsYXRpb25zXG4gKiB9KTtcbiAqIGBgYFxuICpcbiAqICoqMi4gQWRkIENvdW50ZG93biBFbGVtZW50czoqKlxuICpcbiAqIC0gKipPcHRpb24gMToqKiBEaXJlY3RseSBzcGVjaWZ5IHRoZSBkYXRlIHdoZW4gYWRkaW5nIHRoZSBlbGVtZW50LlxuICpcbiAqICAgYGBgamF2YXNjcmlwdFxuICogICBjb25zdCAkZWwgPSAkKCcjY291bnRkb3duLWVsZW1lbnQnKTtcbiAqICAgY29uc3QgZGF0ZSA9IG5ldyBEYXRlKCcyMDIzLTEyLTMxVDIzOjU5OjU5Jyk7XG4gKiAgIFNhbGVDb3VudGRvd24uYWRkKCRlbCwgZGF0ZSk7XG4gKiAgIGBgYFxuICpcbiAqIC0gKipPcHRpb24gMjoqKiBTZXQgZGF0YSBhdHRyaWJ1dGVzIG9uIHRoZSBlbGVtZW50IGFuZCBhZGQgaXQuXG4gKlxuICogICBgYGBqYXZhc2NyaXB0XG4gKiAgIGNvbnN0ICRlbCA9ICQoJyNjb3VudGRvd24tZWxlbWVudCcpO1xuICogICAkZWwuZGF0YSgnc2FsZUNvdW50ZG93bkRhdGUnLCAnMjAyMy0xMi0zMVQyMzo1OTo1OScpO1xuICogICAkZWwuZGF0YSgnc2FsZUNvdW50ZG93blRyYW5zbGF0aW9ucycsIHsgZW5kX2luOiAnRW5kcyBpbicsIC4uLiB9KTtcbiAqICAgU2FsZUNvdW50ZG93bi5hZGQoJGVsKTtcbiAqICAgYGBgXG4gKlxuICogLS0tXG4gKlxuICogKipOb3RlczoqKlxuICpcbiAqIC0gVGhlIGNvdW50ZG93biBhdXRvbWF0aWNhbGx5IHVwZGF0ZXMgdmlzaWJsZSBlbGVtZW50cyBpbiB0aGUgdmlld3BvcnQuXG4gKiAtIFN1cHBvcnRzIGN1c3RvbWl6YXRpb24gdGhyb3VnaCBjb25maWd1cmF0aW9uIGFuZCBkYXRhIGF0dHJpYnV0ZXMuXG4gKiAtIEhhbmRsZXMgYXV0b21hdGljIHN0b3BwaW5nIHdoZW4gbm8gZWxlbWVudHMgcmVtYWluLlxuICpcbiAqIC0tLVxuICpcbiAqICoqRXhhbXBsZToqKlxuICpcbiAqIGBgYGphdmFzY3JpcHRcbiAqIC8vIEluaXRpYWxpemUgYW5kIGNvbmZpZ3VyZVxuICogU2FsZUNvdW50ZG93bi5jb25maWd1cmUoe1xuICogICB0cmFuc2xhdGlvbnM6IHtcbiAqICAgICBlbmRfaW46ICdTYWxlIGVuZHMgaW4nLFxuICogICAgIC8vIE90aGVyIHRyYW5zbGF0aW9ucy4uLlxuICogICB9LFxuICogfSk7XG4gKlxuICogLy8gQWRkIGNvdW50ZG93biBlbGVtZW50XG4gKiBjb25zdCAkY291bnRkb3duID0gJCgnI2NvdW50ZG93bicpO1xuICogY29uc3QgZW5kRGF0ZSA9IG5ldyBEYXRlKCcyMDIzLTEyLTMxVDIzOjU5OjU5Jyk7XG4gKiBTYWxlQ291bnRkb3duLmFkZCgkY291bnRkb3duLCBlbmREYXRlKTtcbiAqIGBgYFxuICovXG5cbmNvbnN0IFNhbGVDb3VudGRvd24gPSB7XG4gICAgLyoqXG4gICAgICogQ29sbGVjdGlvbiBvZiBjb3VudGRvd24gZWxlbWVudHNcbiAgICAgKiBAdHlwZSB7U2V0PEVsZW1lbnQ+fVxuICAgICAqIEBwcml2YXRlXG4gICAgICovXG4gICAgZWxlbWVudHM6IG5ldyBTZXQoKSxcblxuICAgIC8qKlxuICAgICAqIFRpbWVyIGludGVydmFsIElEXG4gICAgICogQHR5cGUge251bWJlcnxudWxsfVxuICAgICAqIEBwcml2YXRlXG4gICAgICovXG4gICAgdGltZXI6IG51bGwsXG5cbiAgICAvKipcbiAgICAgKiBJbnRlcnNlY3Rpb25PYnNlcnZlciBpbnN0YW5jZVxuICAgICAqIEB0eXBlIHtJbnRlcnNlY3Rpb25PYnNlcnZlcnxudWxsfVxuICAgICAqIEBwcml2YXRlXG4gICAgICovXG4gICAgb2JzZXJ2ZXI6IG51bGwsXG5cbiAgICAvKipcbiAgICAqIERhdGEgYXR0cmlidXRlIG5hbWUgZm9yIGNvdW50ZG93biBkYXRlXG4gICAgKiBAdHlwZSB7c3RyaW5nfVxuICAgICogQHByaXZhdGVcbiAgICAqL1xuICAgIGRhdGVEYXRhTmFtZTogJ3NhbGVDb3VudGRvd25EYXRlJyxcblxuICAgIC8qKlxuICAgICAqIERhdGEgYXR0cmlidXRlIG5hbWUgZm9yIGluIHZpZXdwb3J0IHZpc2liaWxpdHlcbiAgICAgKiBAdHlwZSB7c3RyaW5nfVxuICAgICAqIEBwcml2YXRlXG4gICAgICovXG4gICAgaW5WaWV3cG9ydERhdGFOYW1lOiAnc2FsZUNvdW50ZG93bkluVmlld3BvcnQnLFxuXG4gICAgLyoqXG4gICAgICogRGF0YSBhdHRyaWJ1dGUgbmFtZSBmb3IgdHJhbnNsYXRpb25zIEpTT05cbiAgICAgKiBAdHlwZSB7c3RyaW5nfVxuICAgICAqIEBwcml2YXRlXG4gICAgICovXG4gICAgdHJhbnNsYXRpb25zRGF0YU5hbWU6ICdzYWxlQ291bnRkb3duVHJhbnNsYXRpb25zJyxcblxuICAgIC8qKlxuICAgICAqIFNlbGVjdG9ycyBmb3IgY291bnRkb3duIGVsZW1lbnRzXG4gICAgICogQHR5cGUge3tlbmRMYWJlbDogc3RyaW5nLCBkYXk6IHN0cmluZywgZGF5VmFsdWU6IHN0cmluZywgZGF5TGFiZWw6IHN0cmluZywgaG91cjogc3RyaW5nLCBob3VyVmFsdWU6IHN0cmluZywgaG91ckxhYmVsOiBzdHJpbmcsIG1pbnV0ZTogc3RyaW5nLCBtaW51dGVWYWx1ZTogc3RyaW5nLCBtaW51dGVMYWJlbDogc3RyaW5nLCBzZWNvbmQ6IHN0cmluZywgc2Vjb25kVmFsdWU6IHN0cmluZywgc2Vjb25kTGFiZWw6IHN0cmluZ319XG4gICAgICovXG4gICAgc2VsZWN0b3JzOiB7XG4gICAgICAgIGVuZExhYmVsOiAnW2RhdGEtc2FsZS1jb3VudGRvd24tZW5kLWxhYmVsXScsXG4gICAgICAgIGRheTogJ1tkYXRhLXNhbGUtY291bnRkb3duLWRheV0nLFxuICAgICAgICBkYXlWYWx1ZTogJ1tkYXRhLXNhbGUtY291bnRkb3duLWRheS12YWx1ZV0nLFxuICAgICAgICBkYXlMYWJlbDogJ1tkYXRhLXNhbGUtY291bnRkb3duLWRheS1sYWJlbF0nLFxuICAgICAgICBob3VyOiAnW2RhdGEtc2FsZS1jb3VudGRvd24taG91cl0nLFxuICAgICAgICBob3VyVmFsdWU6ICdbZGF0YS1zYWxlLWNvdW50ZG93bi1ob3VyLXZhbHVlXScsXG4gICAgICAgIGhvdXJMYWJlbDogJ1tkYXRhLXNhbGUtY291bnRkb3duLWhvdXItbGFiZWxdJyxcbiAgICAgICAgbWludXRlOiAnW2RhdGEtc2FsZS1jb3VudGRvd24tbWludXRlXScsXG4gICAgICAgIG1pbnV0ZVZhbHVlOiAnW2RhdGEtc2FsZS1jb3VudGRvd24tbWludXRlLXZhbHVlXScsXG4gICAgICAgIG1pbnV0ZUxhYmVsOiAnW2RhdGEtc2FsZS1jb3VudGRvd24tbWludXRlLWxhYmVsXScsXG4gICAgICAgIHNlY29uZDogJ1tkYXRhLXNhbGUtY291bnRkb3duLXNlY29uZF0nLFxuICAgICAgICBzZWNvbmRWYWx1ZTogJ1tkYXRhLXNhbGUtY291bnRkb3duLXNlY29uZC12YWx1ZV0nLFxuICAgICAgICBzZWNvbmRMYWJlbDogJ1tkYXRhLXNhbGUtY291bnRkb3duLXNlY29uZC1sYWJlbF0nLFxuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBUZW1wbGF0ZSBmb3IgY291bnRkb3duIGVsZW1lbnRzXG4gICAgICogQHR5cGUge3N0cmluZ31cbiAgICAgKiBAcHJpdmF0ZVxuICAgICAqL1xuICAgIHRlbXBsYXRlOiBgXG4gICAgICAgIDxpIGNsYXNzPVwiaWNvblwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxzdmc+PHVzZSBocmVmPVwiI2ljb24tYmFkZ2UtcGVyY2VudFwiPjwvdXNlPjwvc3ZnPjwvaT5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJfZW5kXCIgZGF0YS1zYWxlLWNvdW50ZG93bi1lbmQtbGFiZWw+PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cIl9kYXlcIiBkYXRhLXNhbGUtY291bnRkb3duLWRheT48c3BhbiBjbGFzcz1cIl92YWx1ZVwiIGRhdGEtc2FsZS1jb3VudGRvd24tZGF5LXZhbHVlPjwvc3Bhbj48c3BhbiBjbGFzcz1cIl9sYWJlbFwiIGRhdGEtc2FsZS1jb3VudGRvd24tZGF5LWxhYmVsPjwvc3Bhbj48L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiX2hvdXJcIiBkYXRhLXNhbGUtY291bnRkb3duLWhvdXI+PHNwYW4gY2xhc3M9XCJfdmFsdWVcIiBkYXRhLXNhbGUtY291bnRkb3duLWhvdXItdmFsdWU+PC9zcGFuPjxzcGFuIGNsYXNzPVwiX2xhYmVsXCIgZGF0YS1zYWxlLWNvdW50ZG93bi1ob3VyLWxhYmVsPjwvc3Bhbj48L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiX21pbnV0ZVwiIGRhdGEtc2FsZS1jb3VudGRvd24tbWludXRlPjxzcGFuIGNsYXNzPVwiX3ZhbHVlXCIgZGF0YS1zYWxlLWNvdW50ZG93bi1taW51dGUtdmFsdWU+PC9zcGFuPjxzcGFuIGNsYXNzPVwiX2xhYmVsXCIgZGF0YS1zYWxlLWNvdW50ZG93bi1taW51dGUtbGFiZWw+PC9zcGFuPjwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJfc2Vjb25kXCIgZGF0YS1zYWxlLWNvdW50ZG93bi1zZWNvbmQ+PHNwYW4gY2xhc3M9XCJfdmFsdWVcIiBkYXRhLXNhbGUtY291bnRkb3duLXNlY29uZC12YWx1ZT48L3NwYW4+PHNwYW4gY2xhc3M9XCJfbGFiZWxcIiBkYXRhLXNhbGUtY291bnRkb3duLXNlY29uZC1sYWJlbD48L3NwYW4+PC9zcGFuPlxuICAgIGAsXG5cbiAgICAvKipcbiAgICAgKiBDbGFzcyBuYW1lIHRvIGhpZGUgZWxlbWVudHNcbiAgICAgKiBAdHlwZSB7c3RyaW5nfVxuICAgICAqIEBwcml2YXRlXG4gICAgICovXG4gICAgaGlkZUNsYXNzOiAnX2hpZGUnLFxuXG4gICAgLyoqXG4gICAgICogQ2xhc3MgbmFtZSB0byBpbmRpY2F0ZSBzYWxlIGhhcyBlbmRlZFxuICAgICAqIEB0eXBlIHtzdHJpbmd9XG4gICAgICogQHByaXZhdGVcbiAgICAgKi9cbiAgICBzYWxlRW5kQ2xhc3M6ICdfc2FsZUVuZGVkJyxcblxuICAgIC8qKlxuICAgICAqIENsYXNzIG5hbWUgdG8gaW5kaWNhdGUgYWN0aXZlIGNvdW50ZG93blxuICAgICAqIEB0eXBlIHtzdHJpbmd9XG4gICAgICogQHByaXZhdGVcbiAgICAgKi9cbiAgICBhY3RpdmVDbGFzczogJ19hY3RpdmUnLFxuXG4gICAgLyoqXG4gICAgICogVHJhbnNsYXRpb25zIGZvciBjb3VudGRvd24gbGFiZWxzXG4gICAgICogQHR5cGUge3tlbmRfaW46IHN0cmluZywgZGF5OiBzdHJpbmcsIGRheXM6IHN0cmluZywgaG91cjogc3RyaW5nLCBob3Vyczogc3RyaW5nLCBtaW51dGU6IHN0cmluZywgbWludXRlczogc3RyaW5nLCBzZWNvbmQ6IHN0cmluZywgc2Vjb25kczogc3RyaW5nfX1cbiAgICAgKiBAcHJpdmF0ZVxuICAgICAqL1xuICAgIHRyYW5zbGF0aW9uczoge1xuICAgICAgICBlbmRfaW46ICdFbmQgaW4nLFxuICAgICAgICBkYXk6ICdEYXknLFxuICAgICAgICBkYXlzOiAnRGF5cycsXG4gICAgICAgIGhvdXI6ICdIb3VyJyxcbiAgICAgICAgaG91cnM6ICdIb3VycycsXG4gICAgICAgIG1pbnV0ZTogJ01pbnV0ZScsXG4gICAgICAgIG1pbnV0ZXM6ICdNaW51dGVzJyxcbiAgICAgICAgc2Vjb25kOiAnU2Vjb25kJyxcbiAgICAgICAgc2Vjb25kczogJ1NlY29uZHMnLFxuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBDb25maWd1cmUgdGhlIGNvdW50ZG93biBzZXR0aW5nc1xuICAgICAqIEBwdWJsaWNcbiAgICAgKiBAcGFyYW0ge09iamVjdH0gb3B0aW9uc1xuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLmRhdGVEYXRhTmFtZSAtIERhdGEgYXR0cmlidXRlIG5hbWUgZm9yIGNvdW50ZG93biBkYXRlXG4gICAgICogQHBhcmFtIHtzdHJpbmd9IG9wdGlvbnMuaW5WaWV3cG9ydERhdGFOYW1lIC0gRGF0YSBhdHRyaWJ1dGUgbmFtZSBmb3IgaW4gdmlld3BvcnQgdmlzaWJpbGl0eVxuICAgICAqIEBwYXJhbSB7T2JqZWN0fSBvcHRpb25zLnNlbGVjdG9ycyAtIFNlbGVjdG9ycyBmb3IgY291bnRkb3duIGVsZW1lbnRzXG4gICAgICogQHBhcmFtIHtzdHJpbmd9IG9wdGlvbnMuc2VsZWN0b3JzLmVuZExhYmVsXG4gICAgICogQHBhcmFtIHtzdHJpbmd9IG9wdGlvbnMuc2VsZWN0b3JzLmRheVxuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnNlbGVjdG9ycy5kYXlWYWx1ZVxuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnNlbGVjdG9ycy5kYXlMYWJlbFxuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnNlbGVjdG9ycy5ob3VyXG4gICAgICogQHBhcmFtIHtzdHJpbmd9IG9wdGlvbnMuc2VsZWN0b3JzLmhvdXJWYWx1ZVxuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnNlbGVjdG9ycy5ob3VyTGFiZWxcbiAgICAgKiBAcGFyYW0ge3N0cmluZ30gb3B0aW9ucy5zZWxlY3RvcnMubWludXRlXG4gICAgICogQHBhcmFtIHtzdHJpbmd9IG9wdGlvbnMuc2VsZWN0b3JzLm1pbnV0ZVZhbHVlXG4gICAgICogQHBhcmFtIHtzdHJpbmd9IG9wdGlvbnMuc2VsZWN0b3JzLm1pbnV0ZUxhYmVsXG4gICAgICogQHBhcmFtIHtzdHJpbmd9IG9wdGlvbnMuc2VsZWN0b3JzLnNlY29uZFxuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnNlbGVjdG9ycy5zZWNvbmRWYWx1ZVxuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnNlbGVjdG9ycy5zZWNvbmRMYWJlbFxuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnRlbXBsYXRlIC0gVGVtcGxhdGUgZm9yIGNvdW50ZG93biBlbGVtZW50c1xuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLmhpZGVDbGFzcyAtIENsYXNzIG5hbWUgdG8gaGlkZSBlbGVtZW50c1xuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnNhbGVFbmRDbGFzcyAtIENsYXNzIG5hbWUgdG8gaW5kaWNhdGUgc2FsZSBoYXMgZW5kZWRcbiAgICAgKiBAcGFyYW0ge3N0cmluZ30gb3B0aW9ucy5hY3RpdmVDbGFzcyAtIENsYXNzIG5hbWUgdG8gaW5kaWNhdGUgYWN0aXZlIGNvdW50ZG93blxuICAgICAqIEBwYXJhbSB7T2JqZWN0fSBvcHRpb25zLnRyYW5zbGF0aW9ucyAtIFRyYW5zbGF0aW9ucyBmb3IgY291bnRkb3duIGxhYmVsc1xuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnRyYW5zbGF0aW9ucy5lbmRfaW5cbiAgICAgKiBAcGFyYW0ge3N0cmluZ30gb3B0aW9ucy50cmFuc2xhdGlvbnMuZGF5XG4gICAgICogQHBhcmFtIHtzdHJpbmd9IG9wdGlvbnMudHJhbnNsYXRpb25zLmRheXNcbiAgICAgKiBAcGFyYW0ge3N0cmluZ30gb3B0aW9ucy50cmFuc2xhdGlvbnMuaG91clxuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnRyYW5zbGF0aW9ucy5ob3Vyc1xuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnRyYW5zbGF0aW9ucy5taW51dGVcbiAgICAgKiBAcGFyYW0ge3N0cmluZ30gb3B0aW9ucy50cmFuc2xhdGlvbnMubWludXRlc1xuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnRyYW5zbGF0aW9ucy5zZWNvbmRcbiAgICAgKiBAcGFyYW0ge3N0cmluZ30gb3B0aW9ucy50cmFuc2xhdGlvbnMuc2Vjb25kc1xuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnR4dFNhbGVDb3VudGRvd25KU09OIC0gSlNPTiBzdHJpbmcgZm9yIHRyYW5zbGF0aW9uc1xuICAgICAqL1xuICAgIGNvbmZpZ3VyZSh7XG4gICAgICAgIGRhdGVEYXRhTmFtZSxcbiAgICAgICAgaW5WaWV3cG9ydERhdGFOYW1lLFxuICAgICAgICBzZWxlY3RvcnMsXG4gICAgICAgIHRlbXBsYXRlLFxuICAgICAgICBoaWRlQ2xhc3MsXG4gICAgICAgIHNhbGVFbmRDbGFzcyxcbiAgICAgICAgYWN0aXZlQ2xhc3MsXG4gICAgICAgIHRyYW5zbGF0aW9ucyxcbiAgICAgICAgdHh0U2FsZUNvdW50ZG93bkpTT04sXG4gICAgfSA9IHt9KSB7XG4gICAgICAgIGlmIChkYXRlRGF0YU5hbWUpIHtcbiAgICAgICAgICAgIHRoaXMuZGF0ZURhdGFOYW1lID0gZGF0ZURhdGFOYW1lO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGluVmlld3BvcnREYXRhTmFtZSkge1xuICAgICAgICAgICAgdGhpcy5pblZpZXdwb3J0RGF0YU5hbWUgPSBpblZpZXdwb3J0RGF0YU5hbWU7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoc2VsZWN0b3JzKSB7XG4gICAgICAgICAgICB0aGlzLnNlbGVjdG9ycyA9IHsgLi4udGhpcy5zZWxlY3RvcnMsIC4uLnNlbGVjdG9ycyB9O1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHRlbXBsYXRlKSB7XG4gICAgICAgICAgICB0aGlzLnRlbXBsYXRlID0gdGVtcGxhdGU7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoaGlkZUNsYXNzKSB7XG4gICAgICAgICAgICB0aGlzLmhpZGVDbGFzcyA9IGhpZGVDbGFzcztcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChzYWxlRW5kQ2xhc3MpIHtcbiAgICAgICAgICAgIHRoaXMuc2FsZUVuZENsYXNzID0gc2FsZUVuZENsYXNzO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGFjdGl2ZUNsYXNzKSB7XG4gICAgICAgICAgICB0aGlzLmFjdGl2ZUNsYXNzID0gYWN0aXZlQ2xhc3M7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodHJhbnNsYXRpb25zKSB7XG4gICAgICAgICAgICB0aGlzLnRyYW5zbGF0aW9ucyA9IHsgLi4udGhpcy50cmFuc2xhdGlvbnMsIC4uLnRyYW5zbGF0aW9ucyB9O1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHR4dFNhbGVDb3VudGRvd25KU09OKSB7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGpzb24gPSBKU09OLnBhcnNlKHR4dFNhbGVDb3VudGRvd25KU09OKTtcbiAgICAgICAgICAgICAgICBjb25zdCB0cmFucyA9IE9iamVjdC5rZXlzKGpzb24udHJhbnNsYXRpb25zKS5yZWR1Y2UoKF90cmFucywga2V5KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHNob3J0S2V5ID0ga2V5LnNwbGl0KCcuJykucG9wKCk7XG4gICAgICAgICAgICAgICAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1wYXJhbS1yZWFzc2lnblxuICAgICAgICAgICAgICAgICAgICBfdHJhbnNbc2hvcnRLZXldID0ganNvbi50cmFuc2xhdGlvbnNba2V5XTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIF90cmFucztcbiAgICAgICAgICAgICAgICB9LCB7fSk7XG5cbiAgICAgICAgICAgICAgICB0aGlzLnRyYW5zbGF0aW9ucyA9IHsgLi4udGhpcy50cmFuc2xhdGlvbnMsIC4uLnRyYW5zIH07XG4gICAgICAgICAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgICAgICAgICAgIC8vIGRvIG5vdGhpbmdcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBBZGQgdGhlIGVsZW1lbnQgJiBjb3JyZXNwb25kaW5nIGRhdGUgdG8gdGhlIGNvdW50ZG93biBjb2xsZWN0aW9uXG4gICAgICogQHB1YmxpY1xuICAgICAqIEBwYXJhbSB7alF1ZXJ5fSAkZWxcbiAgICAgKiBAcGFyYW0ge0RhdGV8bnVsbH0gZGF0ZSAtIFRoZSBjb3VudGRvd24gZGF0ZS4gSWYgbm90IHByb3ZpZGVkLCBpdCB3aWxsIGJlIGV4dHJhY3RlZCBmcm9tIHRoZSBkYXRhIGF0dHJpYnV0ZSBgZGF0YS1zYWxlLWNvdW50ZG93bi1kYXRlYFxuICAgICAqL1xuICAgIGFkZCgkZWwsIGRhdGUgPSBudWxsKSB7XG4gICAgICAgIGxldCB2YWxpZERhdGUgPSBkYXRlIHx8ICRlbC5kYXRhKHRoaXMuZGF0ZURhdGFOYW1lKTtcbiAgICAgICAgaWYgKHZhbGlkRGF0ZSAmJiB0eXBlb2YgdmFsaWREYXRlID09PSAnc3RyaW5nJykgdmFsaWREYXRlID0gcGFyc2VDb3VudGRvd25EYXRlKHZhbGlkRGF0ZSk7XG4gICAgICAgIGlmICghdmFsaWREYXRlKSByZXR1cm47XG4gICAgICAgICRlbC5kYXRhKHRoaXMuZGF0ZURhdGFOYW1lLCB2YWxpZERhdGUpLmh0bWwodGhpcy50ZW1wbGF0ZSlcbiAgICAgICAgICAgIC5nZXQoKS5mb3JFYWNoKGVsID0+IHRoaXMuZWxlbWVudHMuYWRkKGVsKSk7XG4gICAgICAgIHRoaXMub2JzZXJ2ZSgkZWwpO1xuICAgICAgICB0aGlzLnN0YXJ0KCk7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIE9ic2VydmUgdGhlIGVsZW1lbnQgZm9yIGluIHZpZXdwb3J0IHZpc2liaWxpdHkgY2hlY2tcbiAgICAgKiBAcGFyYW0ge2pRdWVyeX0gJGVsXG4gICAgICogQHByaXZhdGVcbiAgICAgKi9cbiAgICBvYnNlcnZlKCRlbCkge1xuICAgICAgICBpZiAoIXdpbmRvdy5JbnRlcnNlY3Rpb25PYnNlcnZlcikge1xuICAgICAgICAgICAgLy8gYXNzdW1lIGVsZW1lbnQgaXMgaW4gdmlld3BvcnQgaWYgSW50ZXJzZWN0aW9uT2JzZXJ2ZXIgaXMgbm90IHN1cHBvcnRlZFxuICAgICAgICAgICAgJGVsLmRhdGEodGhpcy5pblZpZXdwb3J0RGF0YU5hbWUsIHRydWUpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9IGVsc2UgaWYgKCF0aGlzLm9ic2VydmVyKSB7XG4gICAgICAgICAgICAvLyBjcmVhdGUgSW50ZXJzZWN0aW9uT2JzZXJ2ZXIgaW5zdGFuY2UgaWYgbm90IGFscmVhZHkgY3JlYXRlZFxuICAgICAgICAgICAgdGhpcy5vYnNlcnZlciA9IG5ldyBJbnRlcnNlY3Rpb25PYnNlcnZlcihlbnRyaWVzID0+IHtcbiAgICAgICAgICAgICAgICBlbnRyaWVzLmZvckVhY2goZW50cnkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAkKGVudHJ5LnRhcmdldCkuZGF0YSh0aGlzLmluVmlld3BvcnREYXRhTmFtZSwgZW50cnkuaXNJbnRlcnNlY3RpbmcpO1xuICAgICAgICAgICAgICAgICAgICAvLyBjb25zb2xlLmxvZygnaXNJbnRlcnNlY3RpbmcnLCBlbnRyeS50YXJnZXQsIGVudHJ5LmlzSW50ZXJzZWN0aW5nKTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH0sIHtcbiAgICAgICAgICAgICAgICByb290OiBudWxsLCAvLyBEZWZhdWx0cyB0byB2aWV3cG9ydFxuICAgICAgICAgICAgICAgIHRocmVzaG9sZDogMCwgLy8gQ2FsbGJhY2sgaXMgdHJpZ2dlcmVkIHdoZW4gYW55IHBhcnQgb2YgdGhlIGVsZW1lbnQgaXMgdmlzaWJsZVxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cblxuICAgICAgICAkZWwuZ2V0KCkuZm9yRWFjaChlbCA9PiB0aGlzLm9ic2VydmVyLm9ic2VydmUoZWwpKTtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogU3RvcCBvYnNlcnZpbmcgdGhlIGVsZW1lbnRcbiAgICAgKiBAcGFyYW0ge0VsZW1lbnR9IGVsXG4gICAgICogQHByaXZhdGVcbiAgICAgKi9cbiAgICB1bm9ic2VydmUoZWwpIHtcbiAgICAgICAgaWYgKHRoaXMub2JzZXJ2ZXIpIHtcbiAgICAgICAgICAgIHRoaXMub2JzZXJ2ZXIudW5vYnNlcnZlKGVsKTtcbiAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKCd1bm9ic2VydmUnLCBlbCk7XG4gICAgICAgIH1cbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogQ2hlY2sgaWYgdGhlIGVsZW1lbnQgaXMgaW4gdmlld3BvcnQgYW5kIHZpc2libGVcbiAgICAgKiBAcGFyYW0ge2pRdWVyeX0gJGVsXG4gICAgICogQHJldHVybnMge2Jvb2xlYW59XG4gICAgICogQHByaXZhdGVcbiAgICAgKi9cbiAgICBpc1Zpc2libGVJblZpZXdwb3J0KCRlbCkge1xuICAgICAgICByZXR1cm4gJGVsLmRhdGEodGhpcy5pblZpZXdwb3J0RGF0YU5hbWUpICYmICRlbC5pcygnOnZpc2libGUnKTtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogc3RhcnQgcnVubmluZyBjb3VudGRvd24gZXZlcnkgc2Vjb25kXG4gICAgICogQHB1YmxpY1xuICAgICAqL1xuICAgIHN0YXJ0KCkge1xuICAgICAgICBpZiAoIXRoaXMudGltZXIgJiYgdGhpcy5lbGVtZW50cy5zaXplID4gMCkge1xuICAgICAgICAgICAgdGhpcy5ydW4oKTtcbiAgICAgICAgICAgIHRoaXMudGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB0aGlzLnJ1bigpLCAxMDAwKTtcbiAgICAgICAgfVxuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBzdG9wIGNvdW50ZG93blxuICAgICAqIEBwdWJsaWNcbiAgICAgKi9cbiAgICBzdG9wKCkge1xuICAgICAgICBjbGVhckludGVydmFsKHRoaXMudGltZXIpO1xuICAgICAgICB0aGlzLnRpbWVyID0gbnVsbDtcbiAgICAgICAgdGhpcy5vYnNlcnZlci5kaXNjb25uZWN0KCk7XG4gICAgICAgIHRoaXMub2JzZXJ2ZXIgPSBudWxsO1xuICAgICAgICAvLyBjb25zb2xlLmxvZygnc3RvcCBjb3VudGRvd24nKTtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogcnVubmluZyBjb3VudGRvd24gcHJvY2Vzc1xuICAgICAqIEBwcml2YXRlXG4gICAgICovXG4gICAgcnVuKCkge1xuICAgICAgICB0aGlzLmVsZW1lbnRzLmZvckVhY2goZWwgPT4ge1xuICAgICAgICAgICAgLy8gY2hlY2sgYW5kIHN0b3AgaWYgZWxlbWVudCBubyBsb25nZXIgZXhpc3RzIGluIERPTVxuICAgICAgICAgICAgaWYgKCFkb2N1bWVudC5ib2R5LmNvbnRhaW5zKGVsKSkge1xuICAgICAgICAgICAgICAgIHRoaXMuZWxlbWVudHMuZGVsZXRlKGVsKTtcbiAgICAgICAgICAgICAgICB0aGlzLnVub2JzZXJ2ZShlbCk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBjb25zdCAkZWwgPSAkKGVsKTtcbiAgICAgICAgICAgIGNvbnN0IGRhdGUgPSAkZWwuZGF0YSh0aGlzLmRhdGVEYXRhTmFtZSk7XG5cbiAgICAgICAgICAgIC8vIHN0b3AgY291bnRkb3duIGlmIGVsZW1lbnQgaXMgbm90IGluIHZpZXdwb3J0IG9yIG5vdCB2aXNpYmxlXG4gICAgICAgICAgICBpZiAoIWRhdGUgfHwgIXRoaXMuaXNWaXNpYmxlSW5WaWV3cG9ydCgkZWwpKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBjb25zdCBub3cgPSBuZXcgRGF0ZSgpO1xuXG4gICAgICAgICAgICBpZiAoZGF0ZSA8PSBub3cpIHtcbiAgICAgICAgICAgICAgICAvLyBDb3VudCBkb3duIGRhdGUgaGFzIHBhc3NlZFxuICAgICAgICAgICAgICAgICRlbC5hZGRDbGFzcyh0aGlzLnNhbGVFbmRDbGFzcyk7XG4gICAgICAgICAgICAgICAgdGhpcy5lbGVtZW50cy5kZWxldGUoZWwpO1xuICAgICAgICAgICAgICAgIHRoaXMudW5vYnNlcnZlKGVsKTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC8vIENhbGN1bGF0ZSB0aGUgcmVtYWluaW5nIHRpbWUgKGRheXMsIGhvdXJzLCBtaW51dGVzLCBzZWNvbmRzKVxuICAgICAgICAgICAgY29uc3QgZGlmZiA9IGRhdGUgLSBub3c7XG4gICAgICAgICAgICBjb25zdCBkYXlzID0gTWF0aC5mbG9vcihkaWZmIC8gKDEwMDAgKiA2MCAqIDYwICogMjQpKTtcbiAgICAgICAgICAgIGNvbnN0IGhvdXJzID0gTWF0aC5mbG9vcigoZGlmZiAlICgxMDAwICogNjAgKiA2MCAqIDI0KSkgLyAoMTAwMCAqIDYwICogNjApKTtcbiAgICAgICAgICAgIGNvbnN0IG1pbnV0ZXMgPSBNYXRoLmZsb29yKChkaWZmICUgKDEwMDAgKiA2MCAqIDYwKSkgLyAoMTAwMCAqIDYwKSk7XG4gICAgICAgICAgICBjb25zdCBzZWNvbmRzID0gTWF0aC5mbG9vcigoZGlmZiAlICgxMDAwICogNjApKSAvIDEwMDApO1xuXG4gICAgICAgICAgICBjb25zdCAkZW5kTGFiZWwgPSAkZWwuZmluZCh0aGlzLnNlbGVjdG9ycy5lbmRMYWJlbCk7XG4gICAgICAgICAgICBjb25zdCAkZGF5ID0gJGVsLmZpbmQodGhpcy5zZWxlY3RvcnMuZGF5KTtcbiAgICAgICAgICAgIGNvbnN0ICRkYXlWYWx1ZSA9ICRlbC5maW5kKHRoaXMuc2VsZWN0b3JzLmRheVZhbHVlKTtcbiAgICAgICAgICAgIGNvbnN0ICRkYXlMYWJlbCA9ICRlbC5maW5kKHRoaXMuc2VsZWN0b3JzLmRheUxhYmVsKTtcbiAgICAgICAgICAgIGNvbnN0ICRob3VyID0gJGVsLmZpbmQodGhpcy5zZWxlY3RvcnMuaG91cik7XG4gICAgICAgICAgICBjb25zdCAkaG91clZhbHVlID0gJGVsLmZpbmQodGhpcy5zZWxlY3RvcnMuaG91clZhbHVlKTtcbiAgICAgICAgICAgIGNvbnN0ICRob3VyTGFiZWwgPSAkZWwuZmluZCh0aGlzLnNlbGVjdG9ycy5ob3VyTGFiZWwpO1xuICAgICAgICAgICAgY29uc3QgJG1pbnV0ZSA9ICRlbC5maW5kKHRoaXMuc2VsZWN0b3JzLm1pbnV0ZSk7XG4gICAgICAgICAgICBjb25zdCAkbWludXRlVmFsdWUgPSAkZWwuZmluZCh0aGlzLnNlbGVjdG9ycy5taW51dGVWYWx1ZSk7XG4gICAgICAgICAgICBjb25zdCAkbWludXRlTGFiZWwgPSAkZWwuZmluZCh0aGlzLnNlbGVjdG9ycy5taW51dGVMYWJlbCk7XG4gICAgICAgICAgICBjb25zdCAkc2Vjb25kID0gJGVsLmZpbmQodGhpcy5zZWxlY3RvcnMuc2Vjb25kKTtcbiAgICAgICAgICAgIGNvbnN0ICRzZWNvbmRWYWx1ZSA9ICRlbC5maW5kKHRoaXMuc2VsZWN0b3JzLnNlY29uZFZhbHVlKTtcbiAgICAgICAgICAgIGNvbnN0ICRzZWNvbmRMYWJlbCA9ICRlbC5maW5kKHRoaXMuc2VsZWN0b3JzLnNlY29uZExhYmVsKTtcblxuICAgICAgICAgICAgY29uc3QgdHJhbnNsYXRpb25zID0geyAuLi50aGlzLnRyYW5zbGF0aW9ucywgLi4uJGVsLmRhdGEodGhpcy50cmFuc2xhdGlvbnNEYXRhTmFtZSkgfTtcblxuICAgICAgICAgICAgJGVsLmFkZENsYXNzKHRoaXMuYWN0aXZlQ2xhc3MpO1xuICAgICAgICAgICAgJGVuZExhYmVsLmh0bWwodHJhbnNsYXRpb25zLmVuZF9pbik7XG4gICAgICAgICAgICAkZGF5VmFsdWUudGV4dChkYXlzKTtcbiAgICAgICAgICAgICRkYXlMYWJlbC5odG1sKGRheXMgPT09IDEgPyB0cmFuc2xhdGlvbnMuZGF5IDogdHJhbnNsYXRpb25zLmRheXMpO1xuICAgICAgICAgICAgJGRheS50b2dnbGVDbGFzcyh0aGlzLmhpZGVDbGFzcywgZGF5cyA9PT0gMCk7XG4gICAgICAgICAgICAkaG91clZhbHVlLnRleHQoaG91cnMpO1xuICAgICAgICAgICAgJGhvdXJMYWJlbC5odG1sKGhvdXJzID09PSAxID8gdHJhbnNsYXRpb25zLmhvdXIgOiB0cmFuc2xhdGlvbnMuaG91cnMpO1xuICAgICAgICAgICAgJGhvdXIudG9nZ2xlQ2xhc3ModGhpcy5oaWRlQ2xhc3MsIGRheXMgPT09IDAgJiYgaG91cnMgPT09IDApO1xuICAgICAgICAgICAgJG1pbnV0ZVZhbHVlLnRleHQobWludXRlcyk7XG4gICAgICAgICAgICAkbWludXRlTGFiZWwuaHRtbChtaW51dGVzID09PSAxID8gdHJhbnNsYXRpb25zLm1pbnV0ZSA6IHRyYW5zbGF0aW9ucy5taW51dGVzKTtcbiAgICAgICAgICAgICRtaW51dGUudG9nZ2xlQ2xhc3ModGhpcy5oaWRlQ2xhc3MsIGRheXMgPT09IDAgJiYgaG91cnMgPT09IDAgJiYgbWludXRlcyA9PT0gMCk7XG4gICAgICAgICAgICAkc2Vjb25kVmFsdWUudGV4dChzZWNvbmRzKTtcbiAgICAgICAgICAgICRzZWNvbmRMYWJlbC5odG1sKHNlY29uZHMgPT09IDEgPyB0cmFuc2xhdGlvbnMuc2Vjb25kIDogdHJhbnNsYXRpb25zLnNlY29uZHMpO1xuICAgICAgICAgICAgJHNlY29uZC50b2dnbGVDbGFzcyh0aGlzLmhpZGVDbGFzcywgZGF5cyA9PT0gMCAmJiBob3VycyA9PT0gMCAmJiBtaW51dGVzID09PSAwICYmIHNlY29uZHMgPT09IDApO1xuICAgICAgICB9KTtcblxuICAgICAgICBpZiAodGhpcy5lbGVtZW50cy5zaXplID09PSAwKSB7XG4gICAgICAgICAgICB0aGlzLnN0b3AoKTtcbiAgICAgICAgfVxuICAgIH0sXG59O1xuXG5leHBvcnQgZGVmYXVsdCBTYWxlQ291bnRkb3duO1xuIiwiZXhwb3J0IGNvbnN0IGFyaWFLZXlDb2RlcyA9IHtcbiAgICBSRVRVUk46IDEzLFxuICAgIFNQQUNFOiAzMixcbiAgICBMRUZUOiAzNyxcbiAgICBVUDogMzgsXG4gICAgUklHSFQ6IDM5LFxuICAgIERPV046IDQwLFxufTtcbiIsImltcG9ydCB7IGFyaWFLZXlDb2RlcyB9IGZyb20gJy4vY29uc3RhbnRzJztcblxuY29uc3Qgc2V0Q2hlY2tlZFJhZGlvSXRlbSA9IChpdGVtQ29sbGVjdGlvbiwgaXRlbUlkeCkgPT4ge1xuICAgIGl0ZW1Db2xsZWN0aW9uLmVhY2goKGlkeCwgaXRlbSkgPT4ge1xuICAgICAgICBjb25zdCAkaXRlbSA9ICQoaXRlbSk7XG4gICAgICAgIGlmIChpZHggIT09IGl0ZW1JZHgpIHtcbiAgICAgICAgICAgICRpdGVtLmF0dHIoJ2FyaWEtY2hlY2tlZCcsIGZhbHNlKS5wcm9wKCdjaGVja2VkJywgZmFsc2UpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgJGl0ZW0uYXR0cignYXJpYS1jaGVja2VkJywgdHJ1ZSkucHJvcCgnY2hlY2tlZCcsIHRydWUpLnRyaWdnZXIoJ2ZvY3VzJyk7XG4gICAgICAgICRpdGVtLnRyaWdnZXIoJ2NoYW5nZScpO1xuICAgIH0pO1xufTtcblxuY29uc3QgY2FsY3VsYXRlVGFyZ2V0SXRlbVBvc2l0aW9uID0gKGxhc3RJdGVtSWR4LCBjdXJyZW50SWR4KSA9PiB7XG4gICAgc3dpdGNoICh0cnVlKSB7XG4gICAgY2FzZSBjdXJyZW50SWR4ID4gbGFzdEl0ZW1JZHg6IHJldHVybiAwO1xuICAgIGNhc2UgY3VycmVudElkeCA8IDA6IHJldHVybiBsYXN0SXRlbUlkeDtcbiAgICBkZWZhdWx0OiByZXR1cm4gY3VycmVudElkeDtcbiAgICB9XG59O1xuXG5jb25zdCBoYW5kbGVJdGVtS2V5RG93biA9IGl0ZW1Db2xsZWN0aW9uID0+IGUgPT4ge1xuICAgIGNvbnN0IHsga2V5Q29kZSB9ID0gZTtcbiAgICBjb25zdCBpdGVtSWR4ID0gaXRlbUNvbGxlY3Rpb24uaW5kZXgoZS5jdXJyZW50VGFyZ2V0KTtcbiAgICBjb25zdCBsYXN0Q29sbGVjdGlvbkl0ZW1JZHggPSBpdGVtQ29sbGVjdGlvbi5sZW5ndGggLSAxO1xuXG4gICAgaWYgKE9iamVjdC52YWx1ZXMoYXJpYUtleUNvZGVzKS5pbmNsdWRlcyhrZXlDb2RlKSkge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgfVxuXG4gICAgc3dpdGNoIChrZXlDb2RlKSB7XG4gICAgY2FzZSBhcmlhS2V5Q29kZXMuTEVGVDpcbiAgICBjYXNlIGFyaWFLZXlDb2Rlcy5VUDoge1xuICAgICAgICBjb25zdCBwcmV2SXRlbUlkeCA9IGNhbGN1bGF0ZVRhcmdldEl0ZW1Qb3NpdGlvbihsYXN0Q29sbGVjdGlvbkl0ZW1JZHgsIGl0ZW1JZHggLSAxKTtcbiAgICAgICAgaXRlbUNvbGxlY3Rpb24uZ2V0KHByZXZJdGVtSWR4KS50cmlnZ2VyKCdmb2N1cycpO1xuICAgICAgICBzZXRDaGVja2VkUmFkaW9JdGVtKGl0ZW1Db2xsZWN0aW9uLCBpdGVtSWR4IC0gMSk7XG4gICAgICAgIGJyZWFrO1xuICAgIH1cbiAgICBjYXNlIGFyaWFLZXlDb2Rlcy5SSUdIVDpcbiAgICBjYXNlIGFyaWFLZXlDb2Rlcy5ET1dOOiB7XG4gICAgICAgIGNvbnN0IG5leHRJdGVtSWR4ID0gY2FsY3VsYXRlVGFyZ2V0SXRlbVBvc2l0aW9uKGxhc3RDb2xsZWN0aW9uSXRlbUlkeCwgaXRlbUlkeCArIDEpO1xuICAgICAgICBpdGVtQ29sbGVjdGlvbi5nZXQobmV4dEl0ZW1JZHgpLnRyaWdnZXIoJ2ZvY3VzJyk7XG4gICAgICAgIHNldENoZWNrZWRSYWRpb0l0ZW0oaXRlbUNvbGxlY3Rpb24sIGl0ZW1JZHggKyAxKTtcbiAgICAgICAgYnJlYWs7XG4gICAgfVxuXG4gICAgZGVmYXVsdDogYnJlYWs7XG4gICAgfVxufTtcblxuZXhwb3J0IGRlZmF1bHQgKCRjb250YWluZXIsIGl0ZW1TZWxlY3RvcikgPT4ge1xuICAgIGNvbnN0ICRpdGVtQ29sbGVjdGlvbiA9ICRjb250YWluZXIuZmluZChpdGVtU2VsZWN0b3IpO1xuXG4gICAgJGNvbnRhaW5lci5vbigna2V5ZG93bicsIGl0ZW1TZWxlY3RvciwgaGFuZGxlSXRlbUtleURvd24oJGl0ZW1Db2xsZWN0aW9uKSk7XG59O1xuIiwiLy8gaW1wb3J0IFdpc2hsaXN0IGZyb20gJy4uL3dpc2hsaXN0JzsgLy8gcGFwYXRoZW1lcy1ldmV2YTogZGlzYWJsZWRcbmltcG9ydCB7IGluaXRSYWRpb09wdGlvbnMgfSBmcm9tICcuL2FyaWEnO1xuXG5jb25zdCBvcHRpb25zVHlwZXNNYXAgPSB7XG4gICAgSU5QVVRfRklMRTogJ2lucHV0LWZpbGUnLFxuICAgIElOUFVUX1RFWFQ6ICdpbnB1dC10ZXh0JyxcbiAgICBJTlBVVF9OVU1CRVI6ICdpbnB1dC1udW1iZXInLFxuICAgIElOUFVUX0NIRUNLQk9YOiAnaW5wdXQtY2hlY2tib3gnLFxuICAgIFRFWFRBUkVBOiAndGV4dGFyZWEnLFxuICAgIERBVEU6ICdkYXRlJyxcbiAgICBTRVRfU0VMRUNUOiAnc2V0LXNlbGVjdCcsXG4gICAgU0VUX1JFQ1RBTkdMRTogJ3NldC1yZWN0YW5nbGUnLFxuICAgIFNFVF9SQURJTzogJ3NldC1yYWRpbycsXG4gICAgU1dBVENIOiAnc3dhdGNoJyxcbiAgICBQUk9EVUNUX0xJU1Q6ICdwcm9kdWN0LWxpc3QnLFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIG9wdGlvbkNoYW5nZURlY29yYXRvcihhcmVEZWZhdWx0T3B0aW9uc1NldCkge1xuICAgIHJldHVybiAoZXJyLCByZXNwb25zZSkgPT4ge1xuICAgICAgICBjb25zdCBhdHRyaWJ1dGVzRGF0YSA9IHJlc3BvbnNlLmRhdGEgfHwge307XG4gICAgICAgIGNvbnN0IGF0dHJpYnV0ZXNDb250ZW50ID0gcmVzcG9uc2UuY29udGVudCB8fCB7fTtcblxuICAgICAgICB0aGlzLnVwZGF0ZVByb2R1Y3RBdHRyaWJ1dGVzKGF0dHJpYnV0ZXNEYXRhKTtcbiAgICAgICAgaWYgKGFyZURlZmF1bHRPcHRpb25zU2V0KSB7XG4gICAgICAgICAgICB0aGlzLnVwZGF0ZVZpZXcoYXR0cmlidXRlc0RhdGEsIGF0dHJpYnV0ZXNDb250ZW50KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMudXBkYXRlRGVmYXVsdEF0dHJpYnV0ZXNGb3JPT1MoYXR0cmlidXRlc0RhdGEpO1xuICAgICAgICB9XG4gICAgfTtcbn1cblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUHJvZHVjdERldGFpbHNCYXNlIHtcbiAgICBjb25zdHJ1Y3Rvcigkc2NvcGUsIGNvbnRleHQpIHtcbiAgICAgICAgdGhpcy4kc2NvcGUgPSAkc2NvcGU7XG4gICAgICAgIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gICAgICAgIHRoaXMuaW5pdFJhZGlvQXR0cmlidXRlcygpO1xuICAgICAgICAvLyBXaXNobGlzdC5sb2FkKHRoaXMuY29udGV4dCk7IC8vIHBhcGF0aGVtZXMtZXZldmE6IGRpc2FibGVkXG4gICAgICAgIHRoaXMuZ2V0VGFiUmVxdWVzdHMoKTtcblxuICAgICAgICAkKCdbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZV0nKS5lYWNoKChfXywgdmFsdWUpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IHR5cGUgPSB2YWx1ZS5nZXRBdHRyaWJ1dGUoJ2RhdGEtcHJvZHVjdC1hdHRyaWJ1dGUnKTtcblxuICAgICAgICAgICAgdGhpcy5fbWFrZVByb2R1Y3RWYXJpYW50QWNjZXNzaWJsZSh2YWx1ZSwgdHlwZSk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIF9tYWtlUHJvZHVjdFZhcmlhbnRBY2Nlc3NpYmxlKHZhcmlhbnREb21Ob2RlLCB2YXJpYW50VHlwZSkge1xuICAgICAgICBzd2l0Y2ggKHZhcmlhbnRUeXBlKSB7XG4gICAgICAgIGNhc2Ugb3B0aW9uc1R5cGVzTWFwLlNFVF9SQURJTzpcbiAgICAgICAgY2FzZSBvcHRpb25zVHlwZXNNYXAuU1dBVENIOiB7XG4gICAgICAgICAgICBpbml0UmFkaW9PcHRpb25zKCQodmFyaWFudERvbU5vZGUpLCAnW3R5cGU9cmFkaW9dJyk7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuXG4gICAgICAgIGRlZmF1bHQ6IGJyZWFrO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQWxsb3cgcmFkaW8gYnV0dG9ucyB0byBnZXQgZGVzZWxlY3RlZFxuICAgICAqL1xuICAgIGluaXRSYWRpb0F0dHJpYnV0ZXMoKSB7XG4gICAgICAgICQoJ1tkYXRhLXByb2R1Y3QtYXR0cmlidXRlXSBpbnB1dFt0eXBlPVwicmFkaW9cIl0nLCB0aGlzLiRzY29wZSkuZWFjaCgoaSwgcmFkaW8pID0+IHtcbiAgICAgICAgICAgIGNvbnN0ICRyYWRpbyA9ICQocmFkaW8pO1xuXG4gICAgICAgICAgICAvLyBPbmx5IGJpbmQgdG8gY2xpY2sgb25jZVxuICAgICAgICAgICAgaWYgKCRyYWRpby5hdHRyKCdkYXRhLXN0YXRlJykgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgICAgICRyYWRpby5vbignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGlmICgkcmFkaW8uZGF0YSgnc3RhdGUnKSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgJHJhZGlvLnByb3AoJ2NoZWNrZWQnLCBmYWxzZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAkcmFkaW8uZGF0YSgnc3RhdGUnLCBmYWxzZSk7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgICRyYWRpby50cmlnZ2VyKCdjaGFuZ2UnKTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICRyYWRpby5kYXRhKCdzdGF0ZScsIHRydWUpO1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgdGhpcy5pbml0UmFkaW9BdHRyaWJ1dGVzKCk7XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICRyYWRpby5hdHRyKCdkYXRhLXN0YXRlJywgJHJhZGlvLnByb3AoJ2NoZWNrZWQnKSk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEhpZGUgb3IgbWFyayBhcyB1bmF2YWlsYWJsZSBvdXQgb2Ygc3RvY2sgYXR0cmlidXRlcyBpZiBlbmFibGVkXG4gICAgICogQHBhcmFtICB7T2JqZWN0fSBkYXRhIFByb2R1Y3QgYXR0cmlidXRlIGRhdGFcbiAgICAgKi9cbiAgICB1cGRhdGVQcm9kdWN0QXR0cmlidXRlcyhkYXRhKSB7XG4gICAgICAgIGNvbnN0IGJlaGF2aW9yID0gZGF0YS5vdXRfb2Zfc3RvY2tfYmVoYXZpb3I7XG4gICAgICAgIGNvbnN0IGluU3RvY2tJZHMgPSBkYXRhLmluX3N0b2NrX2F0dHJpYnV0ZXM7XG4gICAgICAgIGNvbnN0IG91dE9mU3RvY2tEZWZhdWx0TWVzc2FnZSA9IHRoaXMuY29udGV4dC5vdXRPZlN0b2NrRGVmYXVsdE1lc3NhZ2U7XG4gICAgICAgIGxldCBvdXRPZlN0b2NrTWVzc2FnZSA9IGRhdGEub3V0X29mX3N0b2NrX21lc3NhZ2U7XG5cbiAgICAgICAgaWYgKGJlaGF2aW9yICE9PSAnaGlkZV9vcHRpb24nICYmIGJlaGF2aW9yICE9PSAnbGFiZWxfb3B0aW9uJykge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKG91dE9mU3RvY2tNZXNzYWdlKSB7XG4gICAgICAgICAgICBvdXRPZlN0b2NrTWVzc2FnZSA9IGAgKCR7b3V0T2ZTdG9ja01lc3NhZ2V9KWA7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBvdXRPZlN0b2NrTWVzc2FnZSA9IGAgKCR7b3V0T2ZTdG9ja0RlZmF1bHRNZXNzYWdlfSlgO1xuICAgICAgICB9XG5cbiAgICAgICAgJCgnW2RhdGEtcHJvZHVjdC1hdHRyaWJ1dGUtdmFsdWVdJywgdGhpcy4kc2NvcGUpLmVhY2goKGksIGF0dHJpYnV0ZSkgPT4ge1xuICAgICAgICAgICAgY29uc3QgJGF0dHJpYnV0ZSA9ICQoYXR0cmlidXRlKTtcbiAgICAgICAgICAgIGNvbnN0IGF0dHJJZCA9IHBhcnNlSW50KCRhdHRyaWJ1dGUuZGF0YSgncHJvZHVjdEF0dHJpYnV0ZVZhbHVlJyksIDEwKTtcblxuXG4gICAgICAgICAgICBpZiAoaW5TdG9ja0lkcy5pbmRleE9mKGF0dHJJZCkgIT09IC0xKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5lbmFibGVBdHRyaWJ1dGUoJGF0dHJpYnV0ZSwgYmVoYXZpb3IsIG91dE9mU3RvY2tNZXNzYWdlKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdGhpcy5kaXNhYmxlQXR0cmlidXRlKCRhdHRyaWJ1dGUsIGJlaGF2aW9yLCBvdXRPZlN0b2NrTWVzc2FnZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIENoZWNrIGZvciBmcmFnbWVudCBpZGVudGlmaWVyIGluIFVSTCByZXF1ZXN0aW5nIGEgc3BlY2lmaWMgdGFiXG4gICAgICovXG4gICAgZ2V0VGFiUmVxdWVzdHMoKSB7XG4gICAgICAgIGlmICh3aW5kb3cubG9jYXRpb24uaGFzaCAmJiB3aW5kb3cubG9jYXRpb24uaGFzaC5pbmRleE9mKCcjdGFiLScpID09PSAwKSB7XG4gICAgICAgICAgICBjb25zdCAkYWN0aXZlVGFiID0gJCgnLnRhYnMnKS5oYXMoYFtocmVmPScke3dpbmRvdy5sb2NhdGlvbi5oYXNofSddYCk7XG4gICAgICAgICAgICBjb25zdCAkdGFiQ29udGVudCA9ICQoYCR7d2luZG93LmxvY2F0aW9uLmhhc2h9YCk7XG5cbiAgICAgICAgICAgIGlmICgkYWN0aXZlVGFiLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgICAgICAkYWN0aXZlVGFiLmZpbmQoJy50YWInKVxuICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ2lzLWFjdGl2ZScpXG4gICAgICAgICAgICAgICAgICAgIC5oYXMoYFtocmVmPScke3dpbmRvdy5sb2NhdGlvbi5oYXNofSddYClcbiAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdpcy1hY3RpdmUnKTtcblxuICAgICAgICAgICAgICAgICR0YWJDb250ZW50LmFkZENsYXNzKCdpcy1hY3RpdmUnKVxuICAgICAgICAgICAgICAgICAgICAuc2libGluZ3MoKVxuICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ2lzLWFjdGl2ZScpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogU2luY2UgJHByb2R1Y3RWaWV3IGNhbiBiZSBkeW5hbWljYWxseSBpbnNlcnRlZCB1c2luZyByZW5kZXJfd2l0aCxcbiAgICAgKiBXZSBoYXZlIHRvIHJldHJpZXZlIHRoZSByZXNwZWN0aXZlIGVsZW1lbnRzXG4gICAgICpcbiAgICAgKiBAcGFyYW0gJHNjb3BlXG4gICAgICovXG4gICAgZ2V0Vmlld01vZGVsKCRzY29wZSkge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgcHJpY2VXaXRoVGF4OiB7XG4gICAgICAgICAgICAgICAgJGRpdjogJCgnLnByaWNlLS13aXRoVGF4JywgJHNjb3BlKSxcbiAgICAgICAgICAgICAgICAkc3BhbjogJCgnW2RhdGEtcHJvZHVjdC1wcmljZS13aXRoLXRheF0nLCAkc2NvcGUpLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHByaWNlV2l0aG91dFRheDoge1xuICAgICAgICAgICAgICAgICRkaXY6ICQoJy5wcmljZS0td2l0aG91dFRheCcsICRzY29wZSksXG4gICAgICAgICAgICAgICAgJHNwYW46ICQoJ1tkYXRhLXByb2R1Y3QtcHJpY2Utd2l0aG91dC10YXhdJywgJHNjb3BlKSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBycnBXaXRoVGF4OiB7XG4gICAgICAgICAgICAgICAgJGRpdjogJCgnLnJycC1wcmljZS0td2l0aFRheCcsICRzY29wZSksXG4gICAgICAgICAgICAgICAgJHNwYW46ICQoJ1tkYXRhLXByb2R1Y3QtcnJwLXdpdGgtdGF4XScsICRzY29wZSksXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgcnJwV2l0aG91dFRheDoge1xuICAgICAgICAgICAgICAgICRkaXY6ICQoJy5ycnAtcHJpY2UtLXdpdGhvdXRUYXgnLCAkc2NvcGUpLFxuICAgICAgICAgICAgICAgICRzcGFuOiAkKCdbZGF0YS1wcm9kdWN0LXJycC1wcmljZS13aXRob3V0LXRheF0nLCAkc2NvcGUpLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIG5vblNhbGVXaXRoVGF4OiB7XG4gICAgICAgICAgICAgICAgJGRpdjogJCgnLm5vbi1zYWxlLXByaWNlLS13aXRoVGF4JywgJHNjb3BlKSxcbiAgICAgICAgICAgICAgICAkc3BhbjogJCgnW2RhdGEtcHJvZHVjdC1ub24tc2FsZS1wcmljZS13aXRoLXRheF0nLCAkc2NvcGUpLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIG5vblNhbGVXaXRob3V0VGF4OiB7XG4gICAgICAgICAgICAgICAgJGRpdjogJCgnLm5vbi1zYWxlLXByaWNlLS13aXRob3V0VGF4JywgJHNjb3BlKSxcbiAgICAgICAgICAgICAgICAkc3BhbjogJCgnW2RhdGEtcHJvZHVjdC1ub24tc2FsZS1wcmljZS13aXRob3V0LXRheF0nLCAkc2NvcGUpLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHByaWNlU2F2ZWQ6IHtcbiAgICAgICAgICAgICAgICAkZGl2OiAkKCcucHJpY2Utc2VjdGlvbi0tc2F2aW5nJywgJHNjb3BlKSxcbiAgICAgICAgICAgICAgICAkc3BhbjogJCgnW2RhdGEtcHJvZHVjdC1wcmljZS1zYXZlZF0nLCAkc2NvcGUpLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHByaWNlTm93TGFiZWw6IHtcbiAgICAgICAgICAgICAgICAkc3BhbjogJCgnLnByaWNlLW5vdy1sYWJlbCcsICRzY29wZSksXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgcHJpY2VMYWJlbDoge1xuICAgICAgICAgICAgICAgICRzcGFuOiAkKCcucHJpY2UtbGFiZWwnLCAkc2NvcGUpLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICR3ZWlnaHQ6ICQoJy5wcm9kdWN0Vmlldy1pbmZvIFtkYXRhLXByb2R1Y3Qtd2VpZ2h0XScsICRzY29wZSksXG4gICAgICAgICAgICAkaW5jcmVtZW50czogJCgnLmZvcm0tZmllbGQtLWluY3JlbWVudHMgOmlucHV0JywgJHNjb3BlKSxcbiAgICAgICAgICAgICRhZGRUb0NhcnQ6ICQoJyNmb3JtLWFjdGlvbi1hZGRUb0NhcnQnLCAkc2NvcGUpLFxuICAgICAgICAgICAgJGFkZFRvQ2FydEZvcm06ICQoJ2Zvcm1bZGF0YS1jYXJ0LWl0ZW0tYWRkXScsICRzY29wZSksXG4gICAgICAgICAgICAkd2lzaGxpc3RWYXJpYXRpb246ICQoJ1tkYXRhLXdpc2hsaXN0LWFkZF0gW25hbWU9XCJ2YXJpYXRpb25faWRcIl0nLCAkc2NvcGUpLFxuICAgICAgICAgICAgc3RvY2s6IHtcbiAgICAgICAgICAgICAgICAkY29udGFpbmVyOiAkKCcuZm9ybS1maWVsZC0tc3RvY2snLCAkc2NvcGUpLFxuICAgICAgICAgICAgICAgICRpbnB1dDogJCgnW2RhdGEtcHJvZHVjdC1zdG9ja10nLCAkc2NvcGUpLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHNrdToge1xuICAgICAgICAgICAgICAgICRsYWJlbDogJCgnZHQuc2t1LWxhYmVsJywgJHNjb3BlKSxcbiAgICAgICAgICAgICAgICAkdmFsdWU6ICQoJ1tkYXRhLXByb2R1Y3Qtc2t1XScsICRzY29wZSksXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgdXBjOiB7XG4gICAgICAgICAgICAgICAgJGxhYmVsOiAkKCdkdC51cGMtbGFiZWwnLCAkc2NvcGUpLFxuICAgICAgICAgICAgICAgICR2YWx1ZTogJCgnW2RhdGEtcHJvZHVjdC11cGNdJywgJHNjb3BlKSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBxdWFudGl0eToge1xuICAgICAgICAgICAgICAgICR0ZXh0OiAkKCcuaW5jcmVtZW50VG90YWwnLCAkc2NvcGUpLFxuICAgICAgICAgICAgICAgICRpbnB1dDogJCgnW25hbWU9cXR5XFxcXFtcXFxcXV0nLCAkc2NvcGUpLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICRidWxrUHJpY2luZzogJCgnLnByb2R1Y3RWaWV3LWluZm8tYnVsa1ByaWNpbmcnLCAkc2NvcGUpLFxuICAgICAgICAgICAgJHdhbGxldEJ1dHRvbnM6ICQoJ1tkYXRhLWFkZC10by1jYXJ0LXdhbGxldC1idXR0b25zXScsICRzY29wZSksXG4gICAgICAgIH07XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogSGlkZSB0aGUgcHJpY2luZyBlbGVtZW50cyB0aGF0IHdpbGwgc2hvdyB1cCBvbmx5IHdoZW4gdGhlIHByaWNlIGV4aXN0cyBpbiBBUElcbiAgICAgKiBAcGFyYW0gdmlld01vZGVsXG4gICAgICovXG4gICAgY2xlYXJQcmljaW5nTm90Rm91bmQodmlld01vZGVsKSB7XG4gICAgICAgIHZpZXdNb2RlbC5ycnBXaXRoVGF4LiRkaXYuaGlkZSgpO1xuICAgICAgICB2aWV3TW9kZWwucnJwV2l0aG91dFRheC4kZGl2LmhpZGUoKTtcbiAgICAgICAgdmlld01vZGVsLm5vblNhbGVXaXRoVGF4LiRkaXYuaGlkZSgpO1xuICAgICAgICB2aWV3TW9kZWwubm9uU2FsZVdpdGhvdXRUYXguJGRpdi5oaWRlKCk7XG4gICAgICAgIHZpZXdNb2RlbC5wcmljZVNhdmVkLiRkaXYuaGlkZSgpO1xuICAgICAgICB2aWV3TW9kZWwucHJpY2VOb3dMYWJlbC4kc3Bhbi5oaWRlKCk7XG4gICAgICAgIHZpZXdNb2RlbC5wcmljZUxhYmVsLiRzcGFuLmhpZGUoKTtcbiAgICAgICAgdmlld01vZGVsLnByaWNlV2l0aFRheC4kZGl2LmhpZGUoKTtcbiAgICAgICAgdmlld01vZGVsLnByaWNlV2l0aG91dFRheC4kZGl2LmhpZGUoKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBVcGRhdGUgdGhlIHZpZXcgb2YgcHJpY2UsIG1lc3NhZ2VzLCBTS1UgYW5kIHN0b2NrIG9wdGlvbnMgd2hlbiBhIHByb2R1Y3Qgb3B0aW9uIGNoYW5nZXNcbiAgICAgKiBAcGFyYW0gIHtPYmplY3R9IGRhdGEgUHJvZHVjdCBhdHRyaWJ1dGUgZGF0YVxuICAgICAqL1xuICAgIHVwZGF0ZVZpZXcoZGF0YSwgY29udGVudCA9IG51bGwpIHtcbiAgICAgICAgY29uc3Qgdmlld01vZGVsID0gdGhpcy5nZXRWaWV3TW9kZWwodGhpcy4kc2NvcGUpO1xuXG4gICAgICAgIGNvbnN0IG1lc3NhZ2UgPSAhZGF0YS5pbnN0b2NrXG4gICAgICAgICAgICA/IChkYXRhLnN0b2NrX21lc3NhZ2UgfHwgZGF0YS5vdXRfb2Zfc3RvY2tfbWVzc2FnZSB8fCB0aGlzLmNvbnRleHQub3V0T2ZTdG9ja0RlZmF1bHRNZXNzYWdlKVxuICAgICAgICAgICAgOiAoZGF0YS5zdG9ja19tZXNzYWdlIHx8IGRhdGEucHVyY2hhc2luZ19tZXNzYWdlKTtcblxuICAgICAgICB0aGlzLnNob3dNZXNzYWdlQm94KG1lc3NhZ2UpO1xuXG4gICAgICAgIGlmIChkYXRhLnByaWNlIGluc3RhbmNlb2YgT2JqZWN0KSB7XG4gICAgICAgICAgICB0aGlzLnVwZGF0ZVByaWNlVmlldyh2aWV3TW9kZWwsIGRhdGEucHJpY2UpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5jbGVhclByaWNpbmdOb3RGb3VuZCh2aWV3TW9kZWwpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGRhdGEud2VpZ2h0IGluc3RhbmNlb2YgT2JqZWN0KSB7XG4gICAgICAgICAgICB2aWV3TW9kZWwuJHdlaWdodC5odG1sKGRhdGEud2VpZ2h0LmZvcm1hdHRlZCk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBTZXQgdmFyaWF0aW9uX2lkIGlmIGl0IGV4aXN0cyBmb3IgYWRkaW5nIHRvIHdpc2hsaXN0XG4gICAgICAgIGlmIChkYXRhLnZhcmlhbnRJZCkge1xuICAgICAgICAgICAgdmlld01vZGVsLiR3aXNobGlzdFZhcmlhdGlvbi52YWwoZGF0YS52YXJpYW50SWQpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gSWYgU0tVIGlzIGF2YWlsYWJsZVxuICAgICAgICBpZiAoZGF0YS5za3UpIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5za3UuJHZhbHVlLnRleHQoZGF0YS5za3UpO1xuICAgICAgICAgICAgdmlld01vZGVsLnNrdS4kbGFiZWwuc2hvdygpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdmlld01vZGVsLnNrdS4kbGFiZWwuaGlkZSgpO1xuICAgICAgICAgICAgdmlld01vZGVsLnNrdS4kdmFsdWUudGV4dCgnJyk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBJZiBVUEMgaXMgYXZhaWxhYmxlXG4gICAgICAgIGlmIChkYXRhLnVwYykge1xuICAgICAgICAgICAgdmlld01vZGVsLnVwYy4kdmFsdWUudGV4dChkYXRhLnVwYyk7XG4gICAgICAgICAgICB2aWV3TW9kZWwudXBjLiRsYWJlbC5zaG93KCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB2aWV3TW9kZWwudXBjLiRsYWJlbC5oaWRlKCk7XG4gICAgICAgICAgICB2aWV3TW9kZWwudXBjLiR2YWx1ZS50ZXh0KCcnKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIGlmIHN0b2NrIHZpZXcgaXMgb24gKENQIHNldHRpbmdzKVxuICAgICAgICBpZiAodmlld01vZGVsLnN0b2NrLiRjb250YWluZXIubGVuZ3RoICYmIHR5cGVvZiBkYXRhLnN0b2NrID09PSAnbnVtYmVyJykge1xuICAgICAgICAgICAgLy8gaWYgdGhlIHN0b2NrIGNvbnRhaW5lciBpcyBoaWRkZW4sIHNob3dcbiAgICAgICAgICAgIHZpZXdNb2RlbC5zdG9jay4kY29udGFpbmVyLnJlbW92ZUNsYXNzKCd1LWhpZGRlblZpc3VhbGx5Jyk7XG5cbiAgICAgICAgICAgIHZpZXdNb2RlbC5zdG9jay4kaW5wdXQudGV4dChkYXRhLnN0b2NrKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5zdG9jay4kY29udGFpbmVyLmFkZENsYXNzKCd1LWhpZGRlblZpc3VhbGx5Jyk7XG4gICAgICAgICAgICB2aWV3TW9kZWwuc3RvY2suJGlucHV0LnRleHQoZGF0YS5zdG9jayk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLnVwZGF0ZURlZmF1bHRBdHRyaWJ1dGVzRm9yT09TKGRhdGEpO1xuICAgICAgICB0aGlzLnVwZGF0ZVdhbGxldEJ1dHRvbnNWaWV3KGRhdGEpO1xuXG4gICAgICAgIC8vIElmIEJ1bGsgUHJpY2luZyByZW5kZXJlZCBIVE1MIGlzIGF2YWlsYWJsZVxuICAgICAgICBpZiAoZGF0YS5idWxrX2Rpc2NvdW50X3JhdGVzICYmIGNvbnRlbnQpIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC4kYnVsa1ByaWNpbmcuaHRtbChjb250ZW50KTtcbiAgICAgICAgfSBlbHNlIGlmICh0eXBlb2YgKGRhdGEuYnVsa19kaXNjb3VudF9yYXRlcykgIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICB2aWV3TW9kZWwuJGJ1bGtQcmljaW5nLmh0bWwoJycpO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgYWRkVG9DYXJ0V3JhcHBlciA9ICQoJyNhZGQtdG8tY2FydC13cmFwcGVyJyk7XG5cbiAgICAgICAgaWYgKGFkZFRvQ2FydFdyYXBwZXIuaXMoJzpoaWRkZW4nKSAmJiBkYXRhLnB1cmNoYXNhYmxlKSB7XG4gICAgICAgICAgICBhZGRUb0NhcnRXcmFwcGVyLnNob3coKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIFVwZGF0ZSB0aGUgdmlldyBvZiBwcmljZSwgbWVzc2FnZXMsIFNLVSBhbmQgc3RvY2sgb3B0aW9ucyB3aGVuIGEgcHJvZHVjdCBvcHRpb24gY2hhbmdlc1xuICAgICAqIEBwYXJhbSAge09iamVjdH0gZGF0YSBQcm9kdWN0IGF0dHJpYnV0ZSBkYXRhXG4gICAgICovXG4gICAgdXBkYXRlUHJpY2VWaWV3KHZpZXdNb2RlbCwgcHJpY2UpIHtcbiAgICAgICAgdGhpcy5jbGVhclByaWNpbmdOb3RGb3VuZCh2aWV3TW9kZWwpO1xuXG4gICAgICAgIGlmIChwcmljZS53aXRoX3RheCkge1xuICAgICAgICAgICAgY29uc3QgdXBkYXRlZFByaWNlID0gcHJpY2UucHJpY2VfcmFuZ2UgP1xuICAgICAgICAgICAgICAgIGAke3ByaWNlLnByaWNlX3JhbmdlLm1pbi53aXRoX3RheC5mb3JtYXR0ZWR9IC0gJHtwcmljZS5wcmljZV9yYW5nZS5tYXgud2l0aF90YXguZm9ybWF0dGVkfWBcbiAgICAgICAgICAgICAgICA6IHByaWNlLndpdGhfdGF4LmZvcm1hdHRlZDtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5wcmljZUxhYmVsLiRzcGFuLnNob3coKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5wcmljZVdpdGhUYXguJGRpdi5zaG93KCk7XG4gICAgICAgICAgICB2aWV3TW9kZWwucHJpY2VXaXRoVGF4LiRzcGFuLmh0bWwodXBkYXRlZFByaWNlKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChwcmljZS53aXRob3V0X3RheCkge1xuICAgICAgICAgICAgY29uc3QgdXBkYXRlZFByaWNlID0gcHJpY2UucHJpY2VfcmFuZ2UgP1xuICAgICAgICAgICAgICAgIGAke3ByaWNlLnByaWNlX3JhbmdlLm1pbi53aXRob3V0X3RheC5mb3JtYXR0ZWR9IC0gJHtwcmljZS5wcmljZV9yYW5nZS5tYXgud2l0aG91dF90YXguZm9ybWF0dGVkfWBcbiAgICAgICAgICAgICAgICA6IHByaWNlLndpdGhvdXRfdGF4LmZvcm1hdHRlZDtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5wcmljZUxhYmVsLiRzcGFuLnNob3coKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5wcmljZVdpdGhvdXRUYXguJGRpdi5zaG93KCk7XG4gICAgICAgICAgICB2aWV3TW9kZWwucHJpY2VXaXRob3V0VGF4LiRzcGFuLmh0bWwodXBkYXRlZFByaWNlKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChwcmljZS5ycnBfd2l0aF90YXgpIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5ycnBXaXRoVGF4LiRkaXYuc2hvdygpO1xuICAgICAgICAgICAgdmlld01vZGVsLnJycFdpdGhUYXguJHNwYW4uaHRtbChwcmljZS5ycnBfd2l0aF90YXguZm9ybWF0dGVkKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChwcmljZS5ycnBfd2l0aG91dF90YXgpIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5ycnBXaXRob3V0VGF4LiRkaXYuc2hvdygpO1xuICAgICAgICAgICAgdmlld01vZGVsLnJycFdpdGhvdXRUYXguJHNwYW4uaHRtbChwcmljZS5ycnBfd2l0aG91dF90YXguZm9ybWF0dGVkKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChwcmljZS5zYXZlZCkge1xuICAgICAgICAgICAgdmlld01vZGVsLnByaWNlU2F2ZWQuJGRpdi5zaG93KCk7XG4gICAgICAgICAgICB2aWV3TW9kZWwucHJpY2VTYXZlZC4kc3Bhbi5odG1sKHByaWNlLnNhdmVkLmZvcm1hdHRlZCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAocHJpY2Uubm9uX3NhbGVfcHJpY2Vfd2l0aF90YXgpIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5wcmljZUxhYmVsLiRzcGFuLmhpZGUoKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5ub25TYWxlV2l0aFRheC4kZGl2LnNob3coKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5wcmljZU5vd0xhYmVsLiRzcGFuLnNob3coKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5ub25TYWxlV2l0aFRheC4kc3Bhbi5odG1sKHByaWNlLm5vbl9zYWxlX3ByaWNlX3dpdGhfdGF4LmZvcm1hdHRlZCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAocHJpY2Uubm9uX3NhbGVfcHJpY2Vfd2l0aG91dF90YXgpIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5wcmljZUxhYmVsLiRzcGFuLmhpZGUoKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5ub25TYWxlV2l0aG91dFRheC4kZGl2LnNob3coKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5wcmljZU5vd0xhYmVsLiRzcGFuLnNob3coKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5ub25TYWxlV2l0aG91dFRheC4kc3Bhbi5odG1sKHByaWNlLm5vbl9zYWxlX3ByaWNlX3dpdGhvdXRfdGF4LmZvcm1hdHRlZCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBTaG93IGFuIG1lc3NhZ2UgYm94IGlmIGEgbWVzc2FnZSBpcyBwYXNzZWRcbiAgICAgKiBIaWRlIHRoZSBib3ggaWYgdGhlIG1lc3NhZ2UgaXMgZW1wdHlcbiAgICAgKiBAcGFyYW0gIHtTdHJpbmd9IG1lc3NhZ2VcbiAgICAgKi9cbiAgICBzaG93TWVzc2FnZUJveChtZXNzYWdlKSB7XG4gICAgICAgIGNvbnN0ICRtZXNzYWdlQm94ID0gJCgnLnByb2R1Y3RBdHRyaWJ1dGVzLW1lc3NhZ2UnKTtcblxuICAgICAgICBpZiAobWVzc2FnZSkge1xuICAgICAgICAgICAgJCgnLmFsZXJ0Qm94LW1lc3NhZ2UnLCAkbWVzc2FnZUJveCkudGV4dChtZXNzYWdlKTtcbiAgICAgICAgICAgICRtZXNzYWdlQm94LnNob3coKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICRtZXNzYWdlQm94LmhpZGUoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHVwZGF0ZURlZmF1bHRBdHRyaWJ1dGVzRm9yT09TKGRhdGEpIHtcbiAgICAgICAgY29uc3Qgdmlld01vZGVsID0gdGhpcy5nZXRWaWV3TW9kZWwodGhpcy4kc2NvcGUpO1xuICAgICAgICBpZiAoIWRhdGEucHVyY2hhc2FibGUgfHwgIWRhdGEuaW5zdG9jaykge1xuICAgICAgICAgICAgdmlld01vZGVsLiRhZGRUb0NhcnQucHJvcCgnZGlzYWJsZWQnLCB0cnVlKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC4kaW5jcmVtZW50cy5wcm9wKCdkaXNhYmxlZCcsIHRydWUpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdmlld01vZGVsLiRhZGRUb0NhcnQucHJvcCgnZGlzYWJsZWQnLCBmYWxzZSk7XG4gICAgICAgICAgICB2aWV3TW9kZWwuJGluY3JlbWVudHMucHJvcCgnZGlzYWJsZWQnLCBmYWxzZSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICB1cGRhdGVXYWxsZXRCdXR0b25zVmlldyhkYXRhKSB7XG4gICAgICAgIGNvbnN0IHZpZXdNb2RlbCA9IHRoaXMuZ2V0Vmlld01vZGVsKHRoaXMuJHNjb3BlKTtcbiAgICAgICAgY29uc3QgaXNWYWxpZEZvcm0gPSB2aWV3TW9kZWwuJGFkZFRvQ2FydEZvcm1bMF0uY2hlY2tWYWxpZGl0eSgpO1xuICAgICAgICB0aGlzLnRvZ2dsZVdhbGxldEJ1dHRvbnNWaXNpYmlsaXR5KGlzVmFsaWRGb3JtICYmIGRhdGEucHVyY2hhc2FibGUgJiYgZGF0YS5pbnN0b2NrKTtcbiAgICB9XG5cbiAgICB0b2dnbGVXYWxsZXRCdXR0b25zVmlzaWJpbGl0eShzaG91bGRTaG93KSB7XG4gICAgICAgIGNvbnN0IHZpZXdNb2RlbCA9IHRoaXMuZ2V0Vmlld01vZGVsKHRoaXMuJHNjb3BlKTtcblxuICAgICAgICBpZiAoc2hvdWxkU2hvdykge1xuICAgICAgICAgICAgdmlld01vZGVsLiR3YWxsZXRCdXR0b25zLnNob3coKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC4kd2FsbGV0QnV0dG9ucy5oaWRlKCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBlbmFibGVBdHRyaWJ1dGUoJGF0dHJpYnV0ZSwgYmVoYXZpb3IsIG91dE9mU3RvY2tNZXNzYWdlKSB7XG4gICAgICAgIGlmICh0aGlzLmdldEF0dHJpYnV0ZVR5cGUoJGF0dHJpYnV0ZSkgPT09ICdzZXQtc2VsZWN0Jykge1xuICAgICAgICAgICAgcmV0dXJuIHRoaXMuZW5hYmxlU2VsZWN0T3B0aW9uQXR0cmlidXRlKCRhdHRyaWJ1dGUsIGJlaGF2aW9yLCBvdXRPZlN0b2NrTWVzc2FnZSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoYmVoYXZpb3IgPT09ICdoaWRlX29wdGlvbicpIHtcbiAgICAgICAgICAgICRhdHRyaWJ1dGUuc2hvdygpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgJGF0dHJpYnV0ZS5yZW1vdmVDbGFzcygndW5hdmFpbGFibGUnKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGRpc2FibGVBdHRyaWJ1dGUoJGF0dHJpYnV0ZSwgYmVoYXZpb3IsIG91dE9mU3RvY2tNZXNzYWdlKSB7XG4gICAgICAgIGlmICh0aGlzLmdldEF0dHJpYnV0ZVR5cGUoJGF0dHJpYnV0ZSkgPT09ICdzZXQtc2VsZWN0Jykge1xuICAgICAgICAgICAgcmV0dXJuIHRoaXMuZGlzYWJsZVNlbGVjdE9wdGlvbkF0dHJpYnV0ZSgkYXR0cmlidXRlLCBiZWhhdmlvciwgb3V0T2ZTdG9ja01lc3NhZ2UpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGJlaGF2aW9yID09PSAnaGlkZV9vcHRpb24nKSB7XG4gICAgICAgICAgICAkYXR0cmlidXRlLmhpZGUoMCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAkYXR0cmlidXRlLmFkZENsYXNzKCd1bmF2YWlsYWJsZScpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgZ2V0QXR0cmlidXRlVHlwZSgkYXR0cmlidXRlKSB7XG4gICAgICAgIGNvbnN0ICRwYXJlbnQgPSAkYXR0cmlidXRlLmNsb3Nlc3QoJ1tkYXRhLXByb2R1Y3QtYXR0cmlidXRlXScpO1xuXG4gICAgICAgIHJldHVybiAkcGFyZW50ID8gJHBhcmVudC5kYXRhKCdwcm9kdWN0QXR0cmlidXRlJykgOiBudWxsO1xuICAgIH1cblxuICAgIGRpc2FibGVTZWxlY3RPcHRpb25BdHRyaWJ1dGUoJGF0dHJpYnV0ZSwgYmVoYXZpb3IsIG91dE9mU3RvY2tNZXNzYWdlKSB7XG4gICAgICAgIGNvbnN0ICRzZWxlY3QgPSAkYXR0cmlidXRlLnBhcmVudCgpO1xuXG4gICAgICAgIGlmIChiZWhhdmlvciA9PT0gJ2hpZGVfb3B0aW9uJykge1xuICAgICAgICAgICAgJGF0dHJpYnV0ZS50b2dnbGVPcHRpb24oZmFsc2UpO1xuICAgICAgICAgICAgLy8gSWYgdGhlIGF0dHJpYnV0ZSBpcyB0aGUgc2VsZWN0ZWQgb3B0aW9uIGluIGEgc2VsZWN0IGRyb3Bkb3duLCBzZWxlY3QgdGhlIGZpcnN0IG9wdGlvbiAoTUVSQy02MzkpXG4gICAgICAgICAgICBpZiAoJHNlbGVjdC52YWwoKSA9PT0gJGF0dHJpYnV0ZS5hdHRyKCd2YWx1ZScpKSB7XG4gICAgICAgICAgICAgICAgJHNlbGVjdFswXS5zZWxlY3RlZEluZGV4ID0gMDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICRhdHRyaWJ1dGUuaHRtbCgkYXR0cmlidXRlLmh0bWwoKS5yZXBsYWNlKG91dE9mU3RvY2tNZXNzYWdlLCAnJykgKyBvdXRPZlN0b2NrTWVzc2FnZSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBlbmFibGVTZWxlY3RPcHRpb25BdHRyaWJ1dGUoJGF0dHJpYnV0ZSwgYmVoYXZpb3IsIG91dE9mU3RvY2tNZXNzYWdlKSB7XG4gICAgICAgIGlmIChiZWhhdmlvciA9PT0gJ2hpZGVfb3B0aW9uJykge1xuICAgICAgICAgICAgJGF0dHJpYnV0ZS50b2dnbGVPcHRpb24odHJ1ZSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAkYXR0cmlidXRlLmh0bWwoJGF0dHJpYnV0ZS5odG1sKCkucmVwbGFjZShvdXRPZlN0b2NrTWVzc2FnZSwgJycpKTtcbiAgICAgICAgfVxuICAgIH1cbn1cbiIsImltcG9ydCB1dGlscyBmcm9tICdAYmlnY29tbWVyY2Uvc3RlbmNpbC11dGlscyc7XG5pbXBvcnQgUHJvZHVjdERldGFpbHNCYXNlLCB7IG9wdGlvbkNoYW5nZURlY29yYXRvciB9IGZyb20gJy4vcHJvZHVjdC1kZXRhaWxzLWJhc2UnO1xuaW1wb3J0ICdmb3VuZGF0aW9uLXNpdGVzL2pzL2ZvdW5kYXRpb24vZm91bmRhdGlvbic7XG5pbXBvcnQgJ2ZvdW5kYXRpb24tc2l0ZXMvanMvZm91bmRhdGlvbi9mb3VuZGF0aW9uLnJldmVhbCc7XG5pbXBvcnQgSW1hZ2VHYWxsZXJ5IGZyb20gJy4uLy4uL3BhcGF0aGVtZXMvZXlldmEvaW1hZ2UtZ2FsbGVyeSc7IC8vIHBhcGF0aGVtZXMtZXlldmEgZWRpdGVkXG5pbXBvcnQgbW9kYWxGYWN0b3J5LCB7IGFsZXJ0TW9kYWwsIHNob3dBbGVydE1vZGFsIH0gZnJvbSAnLi4vZ2xvYmFsL21vZGFsJztcbmltcG9ydCB7IGlzRW1wdHksIGlzUGxhaW5PYmplY3QgfSBmcm9tICdsb2Rhc2gnO1xuaW1wb3J0IG5vZCBmcm9tICcuLi9jb21tb24vbm9kJztcbmltcG9ydCB7IGFubm91bmNlSW5wdXRFcnJvck1lc3NhZ2UgfSBmcm9tICcuLi9jb21tb24vdXRpbHMvZm9ybS11dGlscyc7XG5pbXBvcnQgZm9ybXMgZnJvbSAnLi4vY29tbW9uL21vZGVscy9mb3Jtcyc7XG5pbXBvcnQgeyBub3JtYWxpemVGb3JtRGF0YSB9IGZyb20gJy4vdXRpbHMvYXBpJztcbmltcG9ydCB7IGlzQnJvd3NlcklFLCBjb252ZXJ0SW50b0FycmF5IH0gZnJvbSAnLi91dGlscy9pZS1oZWxwZXJzJztcbmltcG9ydCBiYW5uZXJVdGlscyBmcm9tICcuL3V0aWxzL2Jhbm5lci11dGlscyc7XG5pbXBvcnQgY3VycmVuY3lTZWxlY3RvciBmcm9tICcuLi9nbG9iYWwvY3VycmVuY3ktc2VsZWN0b3InO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBQcm9kdWN0RGV0YWlscyBleHRlbmRzIFByb2R1Y3REZXRhaWxzQmFzZSB7XG4gICAgY29uc3RydWN0b3IoJHNjb3BlLCBjb250ZXh0LCBwcm9kdWN0QXR0cmlidXRlc0RhdGEgPSB7fSkge1xuICAgICAgICBzdXBlcigkc2NvcGUsIGNvbnRleHQpO1xuXG4gICAgICAgIHRoaXMuJG92ZXJsYXkgPSAkKCdbZGF0YS1jYXJ0LWl0ZW0tYWRkXSAubG9hZGluZ092ZXJsYXknKTtcbiAgICAgICAgdGhpcy5pbWFnZUdhbGxlcnkgPSBuZXcgSW1hZ2VHYWxsZXJ5KCQoJ1tkYXRhLWltYWdlLWdhbGxlcnldJywgdGhpcy4kc2NvcGUpKTtcbiAgICAgICAgdGhpcy5pbWFnZUdhbGxlcnkuaW5pdCgpO1xuICAgICAgICB0aGlzLmxpc3RlblF1YW50aXR5Q2hhbmdlKCk7XG4gICAgICAgIHRoaXMuJHN3YXRjaE9wdGlvbk1lc3NhZ2UgPSAkKCcuc3dhdGNoLW9wdGlvbi1tZXNzYWdlJyk7XG4gICAgICAgIHRoaXMuc3dhdGNoSW5pdE1lc3NhZ2VTdG9yYWdlID0ge307XG4gICAgICAgIHRoaXMuc3dhdGNoR3JvdXBJZExpc3QgPSAkKCdbaWRePVwic3dhdGNoR3JvdXBcIl0nKS5tYXAoKF8sIGdyb3VwKSA9PiAkKGdyb3VwKS5hdHRyKCdpZCcpKTtcbiAgICAgICAgdGhpcy5zdG9yZUluaXRNZXNzYWdlc0ZvclN3YXRjaGVzKCk7XG4gICAgICAgIHRoaXMudXBkYXRlRGF0ZVNlbGVjdG9yKCk7XG5cbiAgICAgICAgY29uc3QgJGZvcm0gPSAkKCdmb3JtW2RhdGEtY2FydC1pdGVtLWFkZF0nLCAkc2NvcGUpO1xuXG4gICAgICAgIGlmICgkZm9ybVswXS5jaGVja1ZhbGlkaXR5KCkpIHtcbiAgICAgICAgICAgIHRoaXMudXBkYXRlUHJvZHVjdERldGFpbHNEYXRhKCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLnRvZ2dsZVdhbGxldEJ1dHRvbnNWaXNpYmlsaXR5KGZhbHNlKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuYWRkVG9DYXJ0VmFsaWRhdG9yID0gbm9kKHtcbiAgICAgICAgICAgIHN1Ym1pdDogJGZvcm0uZmluZCgnaW5wdXQjZm9ybS1hY3Rpb24tYWRkVG9DYXJ0JyksXG4gICAgICAgICAgICB0YXA6IGFubm91bmNlSW5wdXRFcnJvck1lc3NhZ2UsXG4gICAgICAgIH0pO1xuXG4gICAgICAgIGNvbnN0ICRwcm9kdWN0T3B0aW9uc0VsZW1lbnQgPSAkKCdbZGF0YS1wcm9kdWN0LW9wdGlvbi1jaGFuZ2VdJywgJGZvcm0pO1xuICAgICAgICB0aGlzLmJpbmRSZW5ld2luZ0RhdGFQbGFuVmlzaWJpbGl0eSgkcHJvZHVjdE9wdGlvbnNFbGVtZW50KTtcbiAgICAgICAgY29uc3QgaGFzT3B0aW9ucyA9ICRwcm9kdWN0T3B0aW9uc0VsZW1lbnQuaHRtbCgpLnRyaW0oKS5sZW5ndGg7XG4gICAgICAgIGNvbnN0IGhhc0RlZmF1bHRPcHRpb25zID0gJHByb2R1Y3RPcHRpb25zRWxlbWVudC5maW5kKCdbZGF0YS1kZWZhdWx0XScpLmxlbmd0aDtcbiAgICAgICAgY29uc3QgJHByb2R1Y3RTd2F0Y2hHcm91cCA9ICQoJ1tpZCo9XCJhdHRyaWJ1dGVfc3dhdGNoXCJdJywgJGZvcm0pO1xuICAgICAgICBjb25zdCAkcHJvZHVjdFN3YXRjaExhYmVscyA9ICQoJy5mb3JtLW9wdGlvbi1zd2F0Y2gnLCAkZm9ybSk7XG4gICAgICAgIGNvbnN0IHBsYWNlU3dhdGNoTGFiZWxJbWFnZSA9IChfLCBsYWJlbCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgJG9wdGlvbkltYWdlID0gJCgnLmZvcm0tb3B0aW9uLWV4cGFuZGVkJywgJChsYWJlbCkpO1xuICAgICAgICAgICAgY29uc3Qgb3B0aW9uSW1hZ2VXaWR0aCA9ICRvcHRpb25JbWFnZS5vdXRlcldpZHRoKCk7XG4gICAgICAgICAgICBjb25zdCBleHRlbmRlZE9wdGlvbkltYWdlT2Zmc2V0TGVmdCA9IDU1O1xuICAgICAgICAgICAgY29uc3QgeyByaWdodCB9ID0gbGFiZWwuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgICAgICAgICBjb25zdCBlbXB0eVNwYWNlVG9TY3JlZW5SaWdodEJvcmRlciA9IHdpbmRvdy5zY3JlZW4ud2lkdGggLSByaWdodDtcbiAgICAgICAgICAgIGNvbnN0IHNoaWZ0VmFsdWUgPSBvcHRpb25JbWFnZVdpZHRoIC0gZW1wdHlTcGFjZVRvU2NyZWVuUmlnaHRCb3JkZXI7XG5cbiAgICAgICAgICAgIGlmIChlbXB0eVNwYWNlVG9TY3JlZW5SaWdodEJvcmRlciA8IChvcHRpb25JbWFnZVdpZHRoICsgZXh0ZW5kZWRPcHRpb25JbWFnZU9mZnNldExlZnQpKSB7XG4gICAgICAgICAgICAgICAgJG9wdGlvbkltYWdlLmNzcygnbGVmdCcsIGAke3NoaWZ0VmFsdWUgPiAwID8gLXNoaWZ0VmFsdWUgOiBzaGlmdFZhbHVlfXB4YCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH07XG5cbiAgICAgICAgJCh3aW5kb3cpLm9uKCdsb2FkJywgKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5yZWdpc3RlckFkZFRvQ2FydFZhbGlkYXRpb24oKTtcbiAgICAgICAgICAgICQuZWFjaCgkcHJvZHVjdFN3YXRjaExhYmVscywgcGxhY2VTd2F0Y2hMYWJlbEltYWdlKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgaWYgKGNvbnRleHQuc2hvd1N3YXRjaE5hbWVzKSB7XG4gICAgICAgICAgICB0aGlzLiRzd2F0Y2hPcHRpb25NZXNzYWdlLnJlbW92ZUNsYXNzKCd1LWhpZGRlbicpO1xuXG4gICAgICAgICAgICAkcHJvZHVjdFN3YXRjaEdyb3VwLm9uKCdjaGFuZ2UnLCAoeyB0YXJnZXQgfSkgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnN0IHN3YXRjaEdyb3VwRWxlbWVudCA9IHRhcmdldC5wYXJlbnROb2RlLnBhcmVudE5vZGU7XG5cbiAgICAgICAgICAgICAgICB0aGlzLnNob3dTd2F0Y2hOYW1lT25PcHRpb24oJCh0YXJnZXQpLCAkKHN3YXRjaEdyb3VwRWxlbWVudCkpO1xuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgICQuZWFjaCgkcHJvZHVjdFN3YXRjaEdyb3VwLCAoXywgZWxlbWVudCkgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnN0IHN3YXRjaEdyb3VwRWxlbWVudCA9IGVsZW1lbnQucGFyZW50Tm9kZS5wYXJlbnROb2RlO1xuXG4gICAgICAgICAgICAgICAgaWYgKCQoZWxlbWVudCkuaXMoJzpjaGVja2VkJykpIHRoaXMuc2hvd1N3YXRjaE5hbWVPbk9wdGlvbigkKGVsZW1lbnQpLCAkKHN3YXRjaEdyb3VwRWxlbWVudCkpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cblxuICAgICAgICAkcHJvZHVjdE9wdGlvbnNFbGVtZW50Lm9uKCdjaGFuZ2UnLCBldmVudCA9PiB7XG4gICAgICAgICAgICB0aGlzLnByb2R1Y3RPcHRpb25zQ2hhbmdlZChldmVudCk7XG4gICAgICAgICAgICB0aGlzLnNldFByb2R1Y3RWYXJpYW50KCk7XG4gICAgICAgICAgICB0aGlzLnRvZ2dsZVJlbmV3aW5nRGF0YVBsYW5GaWVsZHMoJHByb2R1Y3RPcHRpb25zRWxlbWVudCk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgICRmb3JtLm9uKCdzdWJtaXQnLCBldmVudCA9PiB7XG4gICAgICAgICAgICB0aGlzLmFkZFRvQ2FydFZhbGlkYXRvci5wZXJmb3JtQ2hlY2soKTtcblxuICAgICAgICAgICAgaWYgKHRoaXMuYWRkVG9DYXJ0VmFsaWRhdG9yLmFyZUFsbCgndmFsaWQnKSkge1xuICAgICAgICAgICAgICAgIHRoaXMuYWRkUHJvZHVjdFRvQ2FydChldmVudCwgJGZvcm1bMF0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICAvLyBVcGRhdGUgcHJvZHVjdCBhdHRyaWJ1dGVzLiBBbHNvIHVwZGF0ZSB0aGUgaW5pdGlhbCB2aWV3IGluIGNhc2UgaXRlbXMgYXJlIG9vc1xuICAgICAgICAvLyBvciBoYXZlIGRlZmF1bHQgdmFyaWFudCBwcm9wZXJ0aWVzIHRoYXQgY2hhbmdlIHRoZSB2aWV3XG4gICAgICAgIGlmICgoaXNFbXB0eShwcm9kdWN0QXR0cmlidXRlc0RhdGEpIHx8IGhhc0RlZmF1bHRPcHRpb25zKSAmJiBoYXNPcHRpb25zKSB7XG4gICAgICAgICAgICBjb25zdCAkcHJvZHVjdElkID0gJCgnW25hbWU9XCJwcm9kdWN0X2lkXCJdJywgJGZvcm0pLnZhbCgpO1xuICAgICAgICAgICAgY29uc3Qgb3B0aW9uQ2hhbmdlQ2FsbGJhY2sgPSBvcHRpb25DaGFuZ2VEZWNvcmF0b3IuY2FsbCh0aGlzLCBoYXNEZWZhdWx0T3B0aW9ucyk7XG5cbiAgICAgICAgICAgIHV0aWxzLmFwaS5wcm9kdWN0QXR0cmlidXRlcy5vcHRpb25DaGFuZ2UoJHByb2R1Y3RJZCwgJGZvcm0uc2VyaWFsaXplKCksICdwcm9kdWN0cy9idWxrLWRpc2NvdW50LXJhdGVzJywgb3B0aW9uQ2hhbmdlQ2FsbGJhY2spO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy51cGRhdGVQcm9kdWN0QXR0cmlidXRlcyhwcm9kdWN0QXR0cmlidXRlc0RhdGEpO1xuICAgICAgICAgICAgdGhpcy51cGRhdGVWaWV3KHByb2R1Y3RBdHRyaWJ1dGVzRGF0YSk7XG4gICAgICAgICAgICBiYW5uZXJVdGlscy5kaXNwYXRjaFByb2R1Y3RCYW5uZXJFdmVudChwcm9kdWN0QXR0cmlidXRlc0RhdGEpO1xuICAgICAgICB9XG5cbiAgICAgICAgJHByb2R1Y3RPcHRpb25zRWxlbWVudC5zaG93KCk7XG5cbiAgICAgICAgdGhpcy5wcmV2aWV3TW9kYWwgPSBtb2RhbEZhY3RvcnkoJyNwcmV2aWV3TW9kYWwnKVswXTtcbiAgICB9XG5cbiAgICByZWdpc3RlckFkZFRvQ2FydFZhbGlkYXRpb24oKSB7XG4gICAgICAgIHRoaXMuYWRkVG9DYXJ0VmFsaWRhdG9yLmFkZChbe1xuICAgICAgICAgICAgc2VsZWN0b3I6ICdbZGF0YS1xdWFudGl0eS1jaGFuZ2VdID4gLmZvcm0taW5wdXQtLWluY3JlbWVudFRvdGFsJyxcbiAgICAgICAgICAgIHZhbGlkYXRlOiAoY2IsIHZhbCkgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnN0IHJlc3VsdCA9IGZvcm1zLm51bWJlcnNPbmx5KHZhbCk7XG4gICAgICAgICAgICAgICAgY2IocmVzdWx0KTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBlcnJvck1lc3NhZ2U6IHRoaXMuY29udGV4dC5wcm9kdWN0UXVhbnRpdHlFcnJvck1lc3NhZ2UsXG4gICAgICAgIH1dKTtcblxuICAgICAgICByZXR1cm4gdGhpcy5hZGRUb0NhcnRWYWxpZGF0b3I7XG4gICAgfVxuXG4gICAgc3RvcmVJbml0TWVzc2FnZXNGb3JTd2F0Y2hlcygpIHtcbiAgICAgICAgaWYgKHRoaXMuc3dhdGNoR3JvdXBJZExpc3QubGVuZ3RoICYmIGlzRW1wdHkodGhpcy5zd2F0Y2hJbml0TWVzc2FnZVN0b3JhZ2UpKSB7XG4gICAgICAgICAgICB0aGlzLnN3YXRjaEdyb3VwSWRMaXN0LmVhY2goKF8sIHN3YXRjaEdyb3VwSWQpID0+IHtcbiAgICAgICAgICAgICAgICBpZiAoIXRoaXMuc3dhdGNoSW5pdE1lc3NhZ2VTdG9yYWdlW3N3YXRjaEdyb3VwSWRdKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuc3dhdGNoSW5pdE1lc3NhZ2VTdG9yYWdlW3N3YXRjaEdyb3VwSWRdID0gJChgIyR7c3dhdGNoR3JvdXBJZH0gfiAuc3dhdGNoLW9wdGlvbi1tZXNzYWdlYCkudGV4dCgpLnRyaW0oKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHNldFByb2R1Y3RWYXJpYW50KCkge1xuICAgICAgICBjb25zdCB1bnNhdGlzZmllZFJlcXVpcmVkRmllbGRzID0gW107XG4gICAgICAgIGNvbnN0IG9wdGlvbnMgPSBbXTtcblxuICAgICAgICAkLmVhY2goJCgnW2RhdGEtcHJvZHVjdC1hdHRyaWJ1dGVdJyksIChpbmRleCwgdmFsdWUpID0+IHtcbiAgICAgICAgICAgIGlmICgkKHZhbHVlKS5pcygnOmhpZGRlbicpIHx8IHZhbHVlLmdldEF0dHJpYnV0ZSgnYXJpYS1oaWRkZW4nKSA9PT0gJ3RydWUnKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBjb25zdCBvcHRpb25MYWJlbCA9IHZhbHVlLmNoaWxkcmVuWzBdLmlubmVyVGV4dDtcbiAgICAgICAgICAgIGNvbnN0IG9wdGlvblRpdGxlID0gb3B0aW9uTGFiZWwuc3BsaXQoJzonKVswXS50cmltKCk7XG4gICAgICAgICAgICBjb25zdCByZXF1aXJlZCA9IG9wdGlvbkxhYmVsLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoJ3JlcXVpcmVkJyk7XG4gICAgICAgICAgICBjb25zdCB0eXBlID0gdmFsdWUuZ2V0QXR0cmlidXRlKCdkYXRhLXByb2R1Y3QtYXR0cmlidXRlJyk7XG5cbiAgICAgICAgICAgIGlmICgodHlwZSA9PT0gJ2lucHV0LWZpbGUnIHx8IHR5cGUgPT09ICdpbnB1dC10ZXh0JyB8fCB0eXBlID09PSAnaW5wdXQtbnVtYmVyJykgJiYgdmFsdWUucXVlcnlTZWxlY3RvcignaW5wdXQnKS52YWx1ZSA9PT0gJycgJiYgcmVxdWlyZWQpIHtcbiAgICAgICAgICAgICAgICB1bnNhdGlzZmllZFJlcXVpcmVkRmllbGRzLnB1c2godmFsdWUpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAodHlwZSA9PT0gJ3RleHRhcmVhJyAmJiB2YWx1ZS5xdWVyeVNlbGVjdG9yKCd0ZXh0YXJlYScpLnZhbHVlID09PSAnJyAmJiByZXF1aXJlZCkge1xuICAgICAgICAgICAgICAgIHVuc2F0aXNmaWVkUmVxdWlyZWRGaWVsZHMucHVzaCh2YWx1ZSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmICh0eXBlID09PSAnZGF0ZScpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBpc1NhdGlzZmllZCA9IEFycmF5LmZyb20odmFsdWUucXVlcnlTZWxlY3RvckFsbCgnc2VsZWN0JykpLmV2ZXJ5KChzZWxlY3QpID0+IHNlbGVjdC5zZWxlY3RlZEluZGV4ICE9PSAwKTtcblxuICAgICAgICAgICAgICAgIGlmIChpc1NhdGlzZmllZCkge1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBkYXRlU3RyaW5nID0gQXJyYXkuZnJvbSh2YWx1ZS5xdWVyeVNlbGVjdG9yQWxsKCdzZWxlY3QnKSkubWFwKCh4KSA9PiB4LnZhbHVlKS5qb2luKCctJyk7XG4gICAgICAgICAgICAgICAgICAgIG9wdGlvbnMucHVzaChgJHtvcHRpb25UaXRsZX06JHtkYXRlU3RyaW5nfWApO1xuXG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAocmVxdWlyZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgdW5zYXRpc2ZpZWRSZXF1aXJlZEZpZWxkcy5wdXNoKHZhbHVlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmICh0eXBlID09PSAnc2V0LXNlbGVjdCcpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBzZWxlY3QgPSB2YWx1ZS5xdWVyeVNlbGVjdG9yKCdzZWxlY3QnKTtcbiAgICAgICAgICAgICAgICBjb25zdCBzZWxlY3RlZEluZGV4ID0gc2VsZWN0LnNlbGVjdGVkSW5kZXg7XG5cbiAgICAgICAgICAgICAgICBpZiAoc2VsZWN0ZWRJbmRleCAhPT0gMCkge1xuICAgICAgICAgICAgICAgICAgICBvcHRpb25zLnB1c2goYCR7b3B0aW9uVGl0bGV9OiR7c2VsZWN0Lm9wdGlvbnNbc2VsZWN0ZWRJbmRleF0uaW5uZXJUZXh0fWApO1xuXG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAocmVxdWlyZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgdW5zYXRpc2ZpZWRSZXF1aXJlZEZpZWxkcy5wdXNoKHZhbHVlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmICh0eXBlID09PSAnc2V0LXJlY3RhbmdsZScgfHwgdHlwZSA9PT0gJ3NldC1yYWRpbycgfHwgdHlwZSA9PT0gJ3N3YXRjaCcgfHwgdHlwZSA9PT0gJ2lucHV0LWNoZWNrYm94JyB8fCB0eXBlID09PSAncHJvZHVjdC1saXN0Jykge1xuICAgICAgICAgICAgICAgIGNvbnN0IGNoZWNrZWQgPSB2YWx1ZS5xdWVyeVNlbGVjdG9yKCc6Y2hlY2tlZCcpO1xuICAgICAgICAgICAgICAgIGlmIChjaGVja2VkKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGdldFNlbGVjdGVkT3B0aW9uTGFiZWwgPSAoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBwcm9kdWN0VmFyaWFudHNsaXN0ID0gY29udmVydEludG9BcnJheSh2YWx1ZS5jaGlsZHJlbik7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBtYXRjaExhYmVsRm9yQ2hlY2tlZElucHV0ID0gaW5wdCA9PiBpbnB0LmRhdGFzZXQucHJvZHVjdEF0dHJpYnV0ZVZhbHVlID09PSBjaGVja2VkLnZhbHVlO1xuICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHByb2R1Y3RWYXJpYW50c2xpc3QuZmlsdGVyKG1hdGNoTGFiZWxGb3JDaGVja2VkSW5wdXQpWzBdO1xuICAgICAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgICAgICBpZiAodHlwZSA9PT0gJ3NldC1yZWN0YW5nbGUnIHx8IHR5cGUgPT09ICdzZXQtcmFkaW8nIHx8IHR5cGUgPT09ICdwcm9kdWN0LWxpc3QnKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBsYWJlbCA9IGlzQnJvd3NlcklFID8gZ2V0U2VsZWN0ZWRPcHRpb25MYWJlbCgpLmlubmVyVGV4dC50cmltKCkgOiBjaGVja2VkLmxhYmVsc1swXS5pbm5lclRleHQ7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAobGFiZWwpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBvcHRpb25zLnB1c2goYCR7b3B0aW9uVGl0bGV9OiR7bGFiZWx9YCk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICBpZiAodHlwZSA9PT0gJ3N3YXRjaCcpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGxhYmVsID0gaXNCcm93c2VySUUgPyBnZXRTZWxlY3RlZE9wdGlvbkxhYmVsKCkuY2hpbGRyZW5bMF0gOiBjaGVja2VkLmxhYmVsc1swXS5jaGlsZHJlblswXTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChsYWJlbCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9wdGlvbnMucHVzaChgJHtvcHRpb25UaXRsZX06JHtsYWJlbC50aXRsZX1gKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIGlmICh0eXBlID09PSAnaW5wdXQtY2hlY2tib3gnKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBvcHRpb25zLnB1c2goYCR7b3B0aW9uVGl0bGV9Olllc2ApO1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGlmICh0eXBlID09PSAnaW5wdXQtY2hlY2tib3gnKSB7XG4gICAgICAgICAgICAgICAgICAgIG9wdGlvbnMucHVzaChgJHtvcHRpb25UaXRsZX06Tm9gKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAocmVxdWlyZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgdW5zYXRpc2ZpZWRSZXF1aXJlZEZpZWxkcy5wdXNoKHZhbHVlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIGxldCBwcm9kdWN0VmFyaWFudCA9IHVuc2F0aXNmaWVkUmVxdWlyZWRGaWVsZHMubGVuZ3RoID09PSAwID8gb3B0aW9ucy5zb3J0KCkuam9pbignLCAnKSA6ICd1bnNhdGlzZmllZCc7XG4gICAgICAgIGNvbnN0IHZpZXcgPSAkKCcucHJvZHVjdFZpZXcnKTtcblxuICAgICAgICBpZiAocHJvZHVjdFZhcmlhbnQpIHtcbiAgICAgICAgICAgIHByb2R1Y3RWYXJpYW50ID0gcHJvZHVjdFZhcmlhbnQgPT09ICd1bnNhdGlzZmllZCcgPyAnJyA6IHByb2R1Y3RWYXJpYW50O1xuICAgICAgICAgICAgaWYgKHZpZXcuYXR0cignZGF0YS1ldmVudC10eXBlJykpIHtcbiAgICAgICAgICAgICAgICB2aWV3LmF0dHIoJ2RhdGEtcHJvZHVjdC12YXJpYW50JywgcHJvZHVjdFZhcmlhbnQpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBjb25zdCBwcm9kdWN0TmFtZSA9IHZpZXcuZmluZCgnLnByb2R1Y3RWaWV3LXRpdGxlJylbMF0uaW5uZXJUZXh0LnJlcGxhY2UoL1wiL2csICdcXFxcJCYnKTtcbiAgICAgICAgICAgICAgICBjb25zdCBjYXJkID0gJChgW2RhdGEtbmFtZT1cIiR7cHJvZHVjdE5hbWV9XCJdYCk7XG4gICAgICAgICAgICAgICAgY2FyZC5hdHRyKCdkYXRhLXByb2R1Y3QtdmFyaWFudCcsIHByb2R1Y3RWYXJpYW50KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIGJpbmRSZW5ld2luZ0RhdGFQbGFuVmlzaWJpbGl0eSgkcHJvZHVjdE9wdGlvbnNFbGVtZW50KSB7XG4gICAgICAgICRwcm9kdWN0T3B0aW9uc0VsZW1lbnQub2ZmKCdjaGFuZ2UucmVuZXdpbmdEYXRhUGxhbicsICdbbmFtZT1cImF0dHJpYnV0ZVsxMzMwM11cIl0nKTtcbiAgICAgICAgJHByb2R1Y3RPcHRpb25zRWxlbWVudC5vbignY2hhbmdlLnJlbmV3aW5nRGF0YVBsYW4nLCAnW25hbWU9XCJhdHRyaWJ1dGVbMTMzMDNdXCJdJywgKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy50b2dnbGVSZW5ld2luZ0RhdGFQbGFuRmllbGRzKCRwcm9kdWN0T3B0aW9uc0VsZW1lbnQpO1xuICAgICAgICB9KTtcblxuICAgICAgICB0aGlzLnRvZ2dsZVJlbmV3aW5nRGF0YVBsYW5GaWVsZHMoJHByb2R1Y3RPcHRpb25zRWxlbWVudCk7XG4gICAgfVxuXG4gICAgdG9nZ2xlUmVuZXdpbmdEYXRhUGxhbkZpZWxkcygkcHJvZHVjdE9wdGlvbnNFbGVtZW50KSB7XG4gICAgICAgIGlmICghJHByb2R1Y3RPcHRpb25zRWxlbWVudCB8fCAkcHJvZHVjdE9wdGlvbnNFbGVtZW50Lmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgJHJlbmV3aW5nUmFkaW8gPSAkcHJvZHVjdE9wdGlvbnNFbGVtZW50XG4gICAgICAgICAgICAuZmluZCgnW25hbWU9XCJhdHRyaWJ1dGVbMTMzMDNdXCJdW3ZhbHVlPVwiMTY5OFwiXScpXG4gICAgICAgICAgICAuZmlyc3QoKTtcblxuICAgICAgICBpZiAoJHJlbmV3aW5nUmFkaW8ubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBzaG91bGRIaWRlRmllbGRzID0gJHJlbmV3aW5nUmFkaW8uaXMoJzpjaGVja2VkJyk7XG4gICAgICAgIGNvbnN0IGZpZWxkSWRzID0gWzEzMzA0LCAxMzMwNSwgMTMzMDZdO1xuXG4gICAgICAgIGZpZWxkSWRzLmZvckVhY2goZmllbGRJZCA9PiB7XG4gICAgICAgICAgICBjb25zdCAkZmllbGQgPSAkcHJvZHVjdE9wdGlvbnNFbGVtZW50LmZpbmQoYFtkYXRhLXByb2R1Y3QtYXR0cmlidXRlLWlkPVwiJHtmaWVsZElkfVwiXWApLmZpcnN0KCk7XG4gICAgICAgICAgICBpZiAoJGZpZWxkLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKHNob3VsZEhpZGVGaWVsZHMpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmRpc2FibGVIaWRkZW5Nb2RpZmllckZpZWxkKCRmaWVsZCk7XG4gICAgICAgICAgICAgICAgJGZpZWxkLmNzcygnZGlzcGxheScsICdub25lJykuYXR0cignYXJpYS1oaWRkZW4nLCAndHJ1ZScpLnJlbW92ZUNsYXNzKCdmb3JtLWZpZWxkLS1lcnJvcicpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB0aGlzLmVuYWJsZVNob3duTW9kaWZpZXJGaWVsZCgkZmllbGQpO1xuICAgICAgICAgICAgICAgICRmaWVsZC5jc3MoJ2Rpc3BsYXknLCAnJykuYXR0cignYXJpYS1oaWRkZW4nLCAnZmFsc2UnKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgZGlzYWJsZUhpZGRlbk1vZGlmaWVyRmllbGQoJGZpZWxkKSB7XG4gICAgICAgICRmaWVsZC5maW5kKCdpbnB1dDpub3QoW3R5cGU9XCJoaWRkZW5cIl0pLCBzZWxlY3QsIHRleHRhcmVhJykuZWFjaCgoX2ksIGVsKSA9PiB7XG4gICAgICAgICAgICBjb25zdCAkZWwgPSAkKGVsKTtcblxuICAgICAgICAgICAgaWYgKCEkZWwuaXMoJ1tkYXRhLW9yaWdpbmFsLXJlcXVpcmVkXScpKSB7XG4gICAgICAgICAgICAgICAgJGVsLmF0dHIoJ2RhdGEtb3JpZ2luYWwtcmVxdWlyZWQnLCAkZWwucHJvcCgncmVxdWlyZWQnKSA/ICd0cnVlJyA6ICdmYWxzZScpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAkZWwucHJvcCgncmVxdWlyZWQnLCBmYWxzZSkucmVtb3ZlQXR0cigncmVxdWlyZWQnKTtcblxuICAgICAgICAgICAgaWYgKCRlbC5pcygnOmNoZWNrYm94LCA6cmFkaW8nKSkge1xuICAgICAgICAgICAgICAgICRlbC5wcm9wKCdjaGVja2VkJywgZmFsc2UpO1xuICAgICAgICAgICAgfSBlbHNlIGlmICgkZWwuaXMoJ3NlbGVjdCcpKSB7XG4gICAgICAgICAgICAgICAgJGVsLnByb3AoJ3NlbGVjdGVkSW5kZXgnLCAwKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgJGVsLnZhbCgnJyk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGVuYWJsZVNob3duTW9kaWZpZXJGaWVsZCgkZmllbGQpIHtcbiAgICAgICAgJGZpZWxkLmZpbmQoJ2lucHV0Om5vdChbdHlwZT1cImhpZGRlblwiXSksIHNlbGVjdCwgdGV4dGFyZWEnKS5lYWNoKChfaSwgZWwpID0+IHtcbiAgICAgICAgICAgIGNvbnN0ICRlbCA9ICQoZWwpO1xuICAgICAgICAgICAgY29uc3Qgd2FzUmVxdWlyZWQgPSAkZWwuYXR0cignZGF0YS1vcmlnaW5hbC1yZXF1aXJlZCcpID09PSAndHJ1ZSc7XG5cbiAgICAgICAgICAgICRlbC5wcm9wKCdyZXF1aXJlZCcsIHdhc1JlcXVpcmVkKTtcbiAgICAgICAgICAgIGlmICh3YXNSZXF1aXJlZCkge1xuICAgICAgICAgICAgICAgICRlbC5hdHRyKCdyZXF1aXJlZCcsICcnKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgJGVsLnJlbW92ZUF0dHIoJ3JlcXVpcmVkJyk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIENoZWNrcyBpZiB0aGUgY3VycmVudCB3aW5kb3cgaXMgYmVpbmcgcnVuIGluc2lkZSBhbiBpZnJhbWVcbiAgICAgKiBAcmV0dXJucyB7Ym9vbGVhbn1cbiAgICAgKi9cbiAgICBpc1J1bm5pbmdJbklmcmFtZSgpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHJldHVybiB3aW5kb3cuc2VsZiAhPT0gd2luZG93LnRvcDtcbiAgICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKlxuICAgICAqIEhhbmRsZSBwcm9kdWN0IG9wdGlvbnMgY2hhbmdlc1xuICAgICAqXG4gICAgICovXG4gICAgcHJvZHVjdE9wdGlvbnNDaGFuZ2VkKGV2ZW50KSB7XG4gICAgICAgIGNvbnN0ICRjaGFuZ2VkT3B0aW9uID0gJChldmVudC50YXJnZXQpO1xuICAgICAgICBjb25zdCAkZm9ybSA9ICRjaGFuZ2VkT3B0aW9uLnBhcmVudHMoJ2Zvcm0nKTtcbiAgICAgICAgY29uc3QgcHJvZHVjdElkID0gJCgnW25hbWU9XCJwcm9kdWN0X2lkXCJdJywgJGZvcm0pLnZhbCgpO1xuXG4gICAgICAgIC8vIERvIG5vdCB0cmlnZ2VyIGFuIGFqYXggcmVxdWVzdCBpZiBpdCdzIGEgZmlsZSBvciBpZiB0aGUgYnJvd3NlciBkb2Vzbid0IHN1cHBvcnQgRm9ybURhdGFcbiAgICAgICAgaWYgKCRjaGFuZ2VkT3B0aW9uLmF0dHIoJ3R5cGUnKSA9PT0gJ2ZpbGUnIHx8IHdpbmRvdy5Gb3JtRGF0YSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICB1dGlscy5hcGkucHJvZHVjdEF0dHJpYnV0ZXMub3B0aW9uQ2hhbmdlKHByb2R1Y3RJZCwgJGZvcm0uc2VyaWFsaXplKCksICdwcm9kdWN0cy9idWxrLWRpc2NvdW50LXJhdGVzJywgKGVyciwgcmVzcG9uc2UpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IHByb2R1Y3RBdHRyaWJ1dGVzRGF0YSA9IHJlc3BvbnNlLmRhdGEgfHwge307XG4gICAgICAgICAgICBjb25zdCBwcm9kdWN0QXR0cmlidXRlc0NvbnRlbnQgPSByZXNwb25zZS5jb250ZW50IHx8IHt9O1xuICAgICAgICAgICAgdGhpcy51cGRhdGVQcm9kdWN0QXR0cmlidXRlcyhwcm9kdWN0QXR0cmlidXRlc0RhdGEpO1xuICAgICAgICAgICAgdGhpcy51cGRhdGVWaWV3KHByb2R1Y3RBdHRyaWJ1dGVzRGF0YSwgcHJvZHVjdEF0dHJpYnV0ZXNDb250ZW50KTtcbiAgICAgICAgICAgIHRoaXMudG9nZ2xlUmVuZXdpbmdEYXRhUGxhbkZpZWxkcygkZm9ybS5maW5kKCdbZGF0YS1wcm9kdWN0LW9wdGlvbi1jaGFuZ2VdJykpO1xuICAgICAgICAgICAgdGhpcy51cGRhdGVQcm9kdWN0RGV0YWlsc0RhdGEoKTtcbiAgICAgICAgICAgIGJhbm5lclV0aWxzLmRpc3BhdGNoUHJvZHVjdEJhbm5lckV2ZW50KHByb2R1Y3RBdHRyaWJ1dGVzRGF0YSk7XG5cbiAgICAgICAgICAgIGlmICghdGhpcy5jaGVja0lzUXVpY2tWaWV3Q2hpbGQoJGZvcm0pKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgJGNvbnRleHQgPSAkZm9ybS5wYXJlbnRzKCcucHJvZHVjdFZpZXcnKS5maW5kKCcucHJvZHVjdFZpZXctaW5mbycpO1xuICAgICAgICAgICAgICAgIG1vZGFsRmFjdG9yeSgnW2RhdGEtcmV2ZWFsXScsIHsgJGNvbnRleHQgfSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGRvY3VtZW50LmRpc3BhdGNoRXZlbnQobmV3IEN1c3RvbUV2ZW50KCdvblByb2R1Y3RPcHRpb25zQ2hhbmdlZCcsIHtcbiAgICAgICAgICAgICAgICBidWJibGVzOiB0cnVlLFxuICAgICAgICAgICAgICAgIGRldGFpbDoge1xuICAgICAgICAgICAgICAgICAgICBjb250ZW50OiBwcm9kdWN0QXR0cmlidXRlc0RhdGEsXG4gICAgICAgICAgICAgICAgICAgIGRhdGE6IHByb2R1Y3RBdHRyaWJ1dGVzQ29udGVudCxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfSkpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBpZiB0aGlzIHNldHRpbmcgaXMgZW5hYmxlZCBpbiBQYWdlIEJ1aWxkZXJcbiAgICAgKiBzaG93IG5hbWUgZm9yIHN3YXRjaCBvcHRpb25cbiAgICAgKi9cbiAgICBzaG93U3dhdGNoTmFtZU9uT3B0aW9uKCRzd2F0Y2gsICRzd2F0Y2hHcm91cCkge1xuICAgICAgICBjb25zdCBzd2F0Y2hOYW1lID0gJHN3YXRjaC5hdHRyKCdhcmlhLWxhYmVsJyk7XG4gICAgICAgIGNvbnN0IGFjdGl2ZVN3YXRjaEdyb3VwSWQgPSAkc3dhdGNoR3JvdXAuYXR0cignYXJpYS1sYWJlbGxlZGJ5Jyk7XG4gICAgICAgIGNvbnN0ICRzd2F0Y2hPcHRpb25NZXNzYWdlID0gJChgIyR7YWN0aXZlU3dhdGNoR3JvdXBJZH0gfiAuc3dhdGNoLW9wdGlvbi1tZXNzYWdlYCk7XG5cbiAgICAgICAgJCgnW2RhdGEtb3B0aW9uLXZhbHVlXScsICRzd2F0Y2hHcm91cCkudGV4dChzd2F0Y2hOYW1lKTtcbiAgICAgICAgJHN3YXRjaE9wdGlvbk1lc3NhZ2UudGV4dChgJHt0aGlzLnN3YXRjaEluaXRNZXNzYWdlU3RvcmFnZVthY3RpdmVTd2F0Y2hHcm91cElkXX0gJHtzd2F0Y2hOYW1lfWApO1xuICAgICAgICB0aGlzLnNldExpdmVSZWdpb25BdHRyaWJ1dGVzKCRzd2F0Y2hPcHRpb25NZXNzYWdlLCAnc3RhdHVzJywgJ2Fzc2VydGl2ZScpO1xuICAgIH1cblxuICAgIHNldExpdmVSZWdpb25BdHRyaWJ1dGVzKCRlbGVtZW50LCByb2xlVHlwZSwgYXJpYUxpdmVTdGF0dXMpIHtcbiAgICAgICAgJGVsZW1lbnQuYXR0cih7XG4gICAgICAgICAgICByb2xlOiByb2xlVHlwZSxcbiAgICAgICAgICAgICdhcmlhLWxpdmUnOiBhcmlhTGl2ZVN0YXR1cyxcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgY2hlY2tJc1F1aWNrVmlld0NoaWxkKCRlbGVtZW50KSB7XG4gICAgICAgIHJldHVybiAhISRlbGVtZW50LnBhcmVudHMoJy5xdWlja1ZpZXcnKS5sZW5ndGg7XG4gICAgfVxuXG4gICAgc2hvd1Byb2R1Y3RJbWFnZShpbWFnZSkge1xuICAgICAgICBpZiAoaXNQbGFpbk9iamVjdChpbWFnZSkpIHtcbiAgICAgICAgICAgIGNvbnN0IHpvb21JbWFnZVVybCA9IHV0aWxzLnRvb2xzLmltYWdlU3Jjc2V0LmdldFNyY3NldChcbiAgICAgICAgICAgICAgICBpbWFnZS5kYXRhLFxuICAgICAgICAgICAgICAgIHsgJzF4JzogdGhpcy5jb250ZXh0Lnpvb21TaXplIH0sXG4gICAgICAgICAgICAgICAgLypcbiAgICAgICAgICAgICAgICAgICAgU2hvdWxkIG1hdGNoIHpvb20gc2l6ZSB1c2VkIGZvciBkYXRhLXpvb20taW1hZ2UgaW5cbiAgICAgICAgICAgICAgICAgICAgY29tcG9uZW50cy9wcm9kdWN0cy9wcm9kdWN0LXZpZXcuaHRtbFxuXG4gICAgICAgICAgICAgICAgICAgIE5vdGUgdGhhdCB0aGlzIHdpbGwgb25seSBiZSB1c2VkIGFzIGEgZmFsbGJhY2sgaW1hZ2UgZm9yIGJyb3dzZXJzIHRoYXQgZG8gbm90IHN1cHBvcnQgc3Jjc2V0XG5cbiAgICAgICAgICAgICAgICAgICAgQWxzbyBub3RlIHRoYXQgZ2V0U3Jjc2V0IHJldHVybnMgYSBzaW1wbGUgc3JjIHN0cmluZyB3aGVuIGV4YWN0bHkgb25lIHNpemUgaXMgcHJvdmlkZWRcbiAgICAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgKTtcblxuICAgICAgICAgICAgY29uc3QgbWFpbkltYWdlVXJsID0gdXRpbHMudG9vbHMuaW1hZ2VTcmNzZXQuZ2V0U3Jjc2V0KFxuICAgICAgICAgICAgICAgIGltYWdlLmRhdGEsXG4gICAgICAgICAgICAgICAgeyAnMXgnOiB0aGlzLmNvbnRleHQucHJvZHVjdFNpemUgfSxcbiAgICAgICAgICAgICAgICAvKlxuICAgICAgICAgICAgICAgICAgICBTaG91bGQgbWF0Y2ggZmFsbGJhY2sgaW1hZ2Ugc2l6ZSB1c2VkIGZvciB0aGUgbWFpbiBwcm9kdWN0IGltYWdlIGluXG4gICAgICAgICAgICAgICAgICAgIGNvbXBvbmVudHMvcHJvZHVjdHMvcHJvZHVjdC12aWV3Lmh0bWxcblxuICAgICAgICAgICAgICAgICAgICBOb3RlIHRoYXQgdGhpcyB3aWxsIG9ubHkgYmUgdXNlZCBhcyBhIGZhbGxiYWNrIGltYWdlIGZvciBicm93c2VycyB0aGF0IGRvIG5vdCBzdXBwb3J0IHNyY3NldFxuXG4gICAgICAgICAgICAgICAgICAgIEFsc28gbm90ZSB0aGF0IGdldFNyY3NldCByZXR1cm5zIGEgc2ltcGxlIHNyYyBzdHJpbmcgd2hlbiBleGFjdGx5IG9uZSBzaXplIGlzIHByb3ZpZGVkXG4gICAgICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICk7XG5cbiAgICAgICAgICAgIGNvbnN0IG1haW5JbWFnZVNyY3NldCA9IHV0aWxzLnRvb2xzLmltYWdlU3Jjc2V0LmdldFNyY3NldChpbWFnZS5kYXRhKTtcblxuICAgICAgICAgICAgdGhpcy5pbWFnZUdhbGxlcnkuc2V0QWx0ZXJuYXRlSW1hZ2Uoe1xuICAgICAgICAgICAgICAgIG1haW5JbWFnZVVybCxcbiAgICAgICAgICAgICAgICB6b29tSW1hZ2VVcmwsXG4gICAgICAgICAgICAgICAgbWFpbkltYWdlU3Jjc2V0LFxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLmltYWdlR2FsbGVyeS5yZXN0b3JlSW1hZ2UoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqXG4gICAgICogSGFuZGxlIGFjdGlvbiB3aGVuIHRoZSBzaG9wcGVyIGNsaWNrcyBvbiArIC8gLSBmb3IgcXVhbnRpdHlcbiAgICAgKlxuICAgICAqL1xuICAgIGxpc3RlblF1YW50aXR5Q2hhbmdlKCkge1xuICAgICAgICB0aGlzLiRzY29wZS5vbignY2xpY2snLCAnW2RhdGEtcXVhbnRpdHktY2hhbmdlXSBidXR0b24nLCBldmVudCA9PiB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgY29uc3QgJHRhcmdldCA9ICQoZXZlbnQuY3VycmVudFRhcmdldCk7XG4gICAgICAgICAgICBjb25zdCB2aWV3TW9kZWwgPSB0aGlzLmdldFZpZXdNb2RlbCh0aGlzLiRzY29wZSk7XG4gICAgICAgICAgICBjb25zdCAkaW5wdXQgPSB2aWV3TW9kZWwucXVhbnRpdHkuJGlucHV0O1xuICAgICAgICAgICAgY29uc3QgcXVhbnRpdHlNaW4gPSBwYXJzZUludCgkaW5wdXQuZGF0YSgncXVhbnRpdHlNaW4nKSwgMTApO1xuICAgICAgICAgICAgY29uc3QgcXVhbnRpdHlNYXggPSBwYXJzZUludCgkaW5wdXQuZGF0YSgncXVhbnRpdHlNYXgnKSwgMTApO1xuXG4gICAgICAgICAgICBsZXQgcXR5ID0gZm9ybXMubnVtYmVyc09ubHkoJGlucHV0LnZhbCgpKSA/IHBhcnNlSW50KCRpbnB1dC52YWwoKSwgMTApIDogcXVhbnRpdHlNaW47XG4gICAgICAgICAgICAvLyBJZiBhY3Rpb24gaXMgaW5jcmVtZW50aW5nXG4gICAgICAgICAgICBpZiAoJHRhcmdldC5kYXRhKCdhY3Rpb24nKSA9PT0gJ2luYycpIHtcbiAgICAgICAgICAgICAgICBxdHkgPSBmb3Jtcy52YWxpZGF0ZUluY3JlYXNlQWdhaW5zdE1heEJvdW5kYXJ5KHF0eSwgcXVhbnRpdHlNYXgpO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChxdHkgPiAxKSB7XG4gICAgICAgICAgICAgICAgcXR5ID0gZm9ybXMudmFsaWRhdGVEZWNyZWFzZUFnYWluc3RNaW5Cb3VuZGFyeShxdHksIHF1YW50aXR5TWluKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgLy8gdXBkYXRlIGhpZGRlbiBpbnB1dFxuICAgICAgICAgICAgdmlld01vZGVsLnF1YW50aXR5LiRpbnB1dC52YWwocXR5KTtcbiAgICAgICAgICAgIC8vIHVwZGF0ZSB0ZXh0XG4gICAgICAgICAgICB2aWV3TW9kZWwucXVhbnRpdHkuJHRleHQudGV4dChxdHkpO1xuICAgICAgICAgICAgLy8gcGVyZm9ybSB2YWxpZGF0aW9uIGFmdGVyIHVwZGF0aW5nIHByb2R1Y3QgcXVhbnRpdHlcbiAgICAgICAgICAgIHRoaXMuYWRkVG9DYXJ0VmFsaWRhdG9yLnBlcmZvcm1DaGVjaygpO1xuXG4gICAgICAgICAgICB0aGlzLnVwZGF0ZVByb2R1Y3REZXRhaWxzRGF0YSgpO1xuICAgICAgICB9KTtcblxuICAgICAgICAvLyBQcmV2ZW50IHRyaWdnZXJpbmcgcXVhbnRpdHkgY2hhbmdlIHdoZW4gcHJlc3NpbmcgZW50ZXJcbiAgICAgICAgdGhpcy4kc2NvcGUub24oJ2tleXByZXNzJywgJy5mb3JtLWlucHV0LS1pbmNyZW1lbnRUb3RhbCcsIGV2ZW50ID0+IHtcbiAgICAgICAgICAgIC8vIElmIHRoZSBicm93c2VyIHN1cHBvcnRzIGV2ZW50LndoaWNoLCB0aGVuIHVzZSBldmVudC53aGljaCwgb3RoZXJ3aXNlIHVzZSBldmVudC5rZXlDb2RlXG4gICAgICAgICAgICBjb25zdCB4ID0gZXZlbnQud2hpY2ggfHwgZXZlbnQua2V5Q29kZTtcbiAgICAgICAgICAgIGlmICh4ID09PSAxMykge1xuICAgICAgICAgICAgICAgIC8vIFByZXZlbnQgZGVmYXVsdFxuICAgICAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMuJHNjb3BlLm9uKCdrZXl1cCcsICcuZm9ybS1pbnB1dC0taW5jcmVtZW50VG90YWwnLCAoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLnVwZGF0ZVByb2R1Y3REZXRhaWxzRGF0YSgpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKlxuICAgICAqIEFkZCBhIHByb2R1Y3QgdG8gY2FydFxuICAgICAqXG4gICAgICovXG4gICAgYWRkUHJvZHVjdFRvQ2FydChldmVudCwgZm9ybSkge1xuICAgICAgICBjb25zdCAkYWRkVG9DYXJ0QnRuID0gJCgnI2Zvcm0tYWN0aW9uLWFkZFRvQ2FydCcsICQoZXZlbnQudGFyZ2V0KSk7XG4gICAgICAgIGNvbnN0IG9yaWdpbmFsQnRuVmFsID0gJGFkZFRvQ2FydEJ0bi52YWwoKTtcbiAgICAgICAgY29uc3Qgd2FpdE1lc3NhZ2UgPSAkYWRkVG9DYXJ0QnRuLmRhdGEoJ3dhaXRNZXNzYWdlJyk7XG5cbiAgICAgICAgLy8gRG8gbm90IGRvIEFKQVggaWYgYnJvd3NlciBkb2Vzbid0IHN1cHBvcnQgRm9ybURhdGFcbiAgICAgICAgaWYgKHdpbmRvdy5Gb3JtRGF0YSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICAvLyBQcmV2ZW50IGRlZmF1bHRcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcblxuICAgICAgICAkYWRkVG9DYXJ0QnRuXG4gICAgICAgICAgICAudmFsKHdhaXRNZXNzYWdlKVxuICAgICAgICAgICAgLnByb3AoJ2Rpc2FibGVkJywgdHJ1ZSk7XG5cbiAgICAgICAgdGhpcy4kb3ZlcmxheS5zaG93KCk7XG5cbiAgICAgICAgLy8gQWRkIGl0ZW0gdG8gY2FydFxuICAgICAgICB1dGlscy5hcGkuY2FydC5pdGVtQWRkKG5vcm1hbGl6ZUZvcm1EYXRhKG5ldyBGb3JtRGF0YShmb3JtKSksIChlcnIsIHJlc3BvbnNlKSA9PiB7XG4gICAgICAgICAgICBjdXJyZW5jeVNlbGVjdG9yKHJlc3BvbnNlLmRhdGEuY2FydF9pZCk7XG4gICAgICAgICAgICBjb25zdCBlcnJvck1lc3NhZ2UgPSBlcnIgfHwgcmVzcG9uc2UuZGF0YS5lcnJvcjtcblxuICAgICAgICAgICAgJGFkZFRvQ2FydEJ0blxuICAgICAgICAgICAgICAgIC52YWwob3JpZ2luYWxCdG5WYWwpXG4gICAgICAgICAgICAgICAgLnByb3AoJ2Rpc2FibGVkJywgZmFsc2UpO1xuXG4gICAgICAgICAgICB0aGlzLiRvdmVybGF5LmhpZGUoKTtcblxuICAgICAgICAgICAgLy8gR3VhcmQgc3RhdGVtZW50XG4gICAgICAgICAgICBpZiAoZXJyb3JNZXNzYWdlKSB7XG4gICAgICAgICAgICAgICAgLy8gU3RyaXAgdGhlIEhUTUwgZnJvbSB0aGUgZXJyb3IgbWVzc2FnZVxuICAgICAgICAgICAgICAgIGNvbnN0IHRtcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ0RJVicpO1xuICAgICAgICAgICAgICAgIHRtcC5pbm5lckhUTUwgPSBlcnJvck1lc3NhZ2U7XG5cbiAgICAgICAgICAgICAgICBpZiAoIXRoaXMuY2hlY2tJc1F1aWNrVmlld0NoaWxkKCRhZGRUb0NhcnRCdG4pKSB7XG4gICAgICAgICAgICAgICAgICAgIGFsZXJ0TW9kYWwoKS4kcHJlTW9kYWxGb2N1c2VkRWwgPSAkYWRkVG9DYXJ0QnRuO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIHJldHVybiBzaG93QWxlcnRNb2RhbCh0bXAudGV4dENvbnRlbnQgfHwgdG1wLmlubmVyVGV4dCk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC8vIE9wZW4gcHJldmlldyBtb2RhbCBhbmQgdXBkYXRlIGNvbnRlbnRcbiAgICAgICAgICAgIGlmICh0aGlzLnByZXZpZXdNb2RhbCkge1xuICAgICAgICAgICAgICAgIHRoaXMucHJldmlld01vZGFsLm9wZW4oKTtcblxuICAgICAgICAgICAgICAgIGlmICh3aW5kb3cuQXBwbGVQYXlTZXNzaW9uKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMucHJldmlld01vZGFsLiRtb2RhbC5hZGRDbGFzcygnYXBwbGUtcGF5LXN1cHBvcnRlZCcpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGlmICghdGhpcy5jaGVja0lzUXVpY2tWaWV3Q2hpbGQoJGFkZFRvQ2FydEJ0bikpIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5wcmV2aWV3TW9kYWwuJHByZU1vZGFsRm9jdXNlZEVsID0gJGFkZFRvQ2FydEJ0bjtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICB0aGlzLnVwZGF0ZUNhcnRDb250ZW50KHRoaXMucHJldmlld01vZGFsLCByZXNwb25zZS5kYXRhLmNhcnRfaXRlbS5pZCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRoaXMuJG92ZXJsYXkuc2hvdygpO1xuICAgICAgICAgICAgICAgIC8vIGlmIG5vIG1vZGFsLCByZWRpcmVjdCB0byB0aGUgY2FydCBwYWdlXG4gICAgICAgICAgICAgICAgdGhpcy5yZWRpcmVjdFRvKHJlc3BvbnNlLmRhdGEuY2FydF9pdGVtLmNhcnRfdXJsIHx8IHRoaXMuY29udGV4dC51cmxzLmNhcnQpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICB0aGlzLnNldExpdmVSZWdpb25BdHRyaWJ1dGVzKCRhZGRUb0NhcnRCdG4ubmV4dCgpLCAnc3RhdHVzJywgJ3BvbGl0ZScpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEdldCBjYXJ0IGNvbnRlbnRzXG4gICAgICpcbiAgICAgKiBAcGFyYW0ge1N0cmluZ30gY2FydEl0ZW1JZFxuICAgICAqIEBwYXJhbSB7RnVuY3Rpb259IG9uQ29tcGxldGVcbiAgICAgKi9cbiAgICBnZXRDYXJ0Q29udGVudChjYXJ0SXRlbUlkLCBvbkNvbXBsZXRlKSB7XG4gICAgICAgIGNvbnN0IG9wdGlvbnMgPSB7XG4gICAgICAgICAgICB0ZW1wbGF0ZTogJ2NhcnQvcHJldmlldycsXG4gICAgICAgICAgICBwYXJhbXM6IHtcbiAgICAgICAgICAgICAgICBzdWdnZXN0OiBjYXJ0SXRlbUlkLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGNvbmZpZzoge1xuICAgICAgICAgICAgICAgIGNhcnQ6IHtcbiAgICAgICAgICAgICAgICAgICAgc3VnZ2VzdGlvbnM6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGxpbWl0OiA0LFxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB9LFxuICAgICAgICB9O1xuXG4gICAgICAgIHV0aWxzLmFwaS5jYXJ0LmdldENvbnRlbnQob3B0aW9ucywgb25Db21wbGV0ZSk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogUmVkaXJlY3QgdG8gdXJsXG4gICAgICpcbiAgICAgKiBAcGFyYW0ge1N0cmluZ30gdXJsXG4gICAgICovXG4gICAgcmVkaXJlY3RUbyh1cmwpIHtcbiAgICAgICAgaWYgKHRoaXMuaXNSdW5uaW5nSW5JZnJhbWUoKSAmJiAhd2luZG93LmlmcmFtZVNkaykge1xuICAgICAgICAgICAgd2luZG93LnRvcC5sb2NhdGlvbiA9IHVybDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHdpbmRvdy5sb2NhdGlvbiA9IHVybDtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIFVwZGF0ZSBjYXJ0IGNvbnRlbnRcbiAgICAgKlxuICAgICAqIEBwYXJhbSB7TW9kYWx9IG1vZGFsXG4gICAgICogQHBhcmFtIHtTdHJpbmd9IGNhcnRJdGVtSWRcbiAgICAgKiBAcGFyYW0ge0Z1bmN0aW9ufSBvbkNvbXBsZXRlXG4gICAgICovXG4gICAgdXBkYXRlQ2FydENvbnRlbnQobW9kYWwsIGNhcnRJdGVtSWQsIG9uQ29tcGxldGUpIHtcbiAgICAgICAgdGhpcy5nZXRDYXJ0Q29udGVudChjYXJ0SXRlbUlkLCAoZXJyLCByZXNwb25zZSkgPT4ge1xuICAgICAgICAgICAgaWYgKGVycikge1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgbW9kYWwudXBkYXRlQ29udGVudChyZXNwb25zZSk7XG5cbiAgICAgICAgICAgIC8vIFVwZGF0ZSBjYXJ0IGNvdW50ZXJcbiAgICAgICAgICAgIGNvbnN0ICRib2R5ID0gJCgnYm9keScpO1xuICAgICAgICAgICAgY29uc3QgJGNhcnRRdWFudGl0eSA9ICQoJ1tkYXRhLWNhcnQtcXVhbnRpdHldJywgbW9kYWwuJGNvbnRlbnQpO1xuICAgICAgICAgICAgY29uc3QgJGNhcnRDb3VudGVyID0gJCgnLm5hdlVzZXItYWN0aW9uIC5jYXJ0LWNvdW50Jyk7XG4gICAgICAgICAgICBjb25zdCBxdWFudGl0eSA9ICRjYXJ0UXVhbnRpdHkuZGF0YSgnY2FydFF1YW50aXR5JykgfHwgMDtcbiAgICAgICAgICAgIGNvbnN0ICRwcm9tb3Rpb25CYW5uZXIgPSAkKCdbZGF0YS1wcm9tb3Rpb24tYmFubmVyXScpO1xuICAgICAgICAgICAgY29uc3QgJGJhY2tUb1Nob3BwcGluZ0J0biA9ICQoJy5wcmV2aWV3Q2FydENoZWNrb3V0ID4gW2RhdGEtcmV2ZWFsLWNsb3NlXScpO1xuICAgICAgICAgICAgY29uc3QgJG1vZGFsQ2xvc2VCdG4gPSAkKCcjcHJldmlld01vZGFsID4gLm1vZGFsLWNsb3NlJyk7XG4gICAgICAgICAgICBjb25zdCBiYW5uZXJVcGRhdGVIYW5kbGVyID0gKCkgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnN0ICRwcm9kdWN0Q29udGFpbmVyID0gJCgnI21haW4tY29udGVudCA+IC5jb250YWluZXInKTtcblxuICAgICAgICAgICAgICAgICRwcm9kdWN0Q29udGFpbmVyLmFwcGVuZCgnPGRpdiBjbGFzcz1cImxvYWRpbmdPdmVybGF5IHBkcC11cGRhdGVcIj48L2Rpdj4nKTtcbiAgICAgICAgICAgICAgICAkKCcubG9hZGluZ092ZXJsYXkucGRwLXVwZGF0ZScsICRwcm9kdWN0Q29udGFpbmVyKS5zaG93KCk7XG4gICAgICAgICAgICAgICAgd2luZG93LmxvY2F0aW9uLnJlbG9hZCgpO1xuICAgICAgICAgICAgfTtcblxuICAgICAgICAgICAgJGNhcnRDb3VudGVyLmFkZENsYXNzKCdjYXJ0LWNvdW50LS1wb3NpdGl2ZScpO1xuICAgICAgICAgICAgJGJvZHkudHJpZ2dlcignY2FydC1xdWFudGl0eS11cGRhdGUnLCBxdWFudGl0eSk7XG5cbiAgICAgICAgICAgIGlmIChvbkNvbXBsZXRlKSB7XG4gICAgICAgICAgICAgICAgb25Db21wbGV0ZShyZXNwb25zZSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmICgkcHJvbW90aW9uQmFubmVyLmxlbmd0aCAmJiAkYmFja1RvU2hvcHBwaW5nQnRuLmxlbmd0aCkge1xuICAgICAgICAgICAgICAgICRiYWNrVG9TaG9wcHBpbmdCdG4ub24oJ2NsaWNrJywgYmFubmVyVXBkYXRlSGFuZGxlcik7XG4gICAgICAgICAgICAgICAgJG1vZGFsQ2xvc2VCdG4ub24oJ2NsaWNrJywgYmFubmVyVXBkYXRlSGFuZGxlcik7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEhpZGUgb3IgbWFyayBhcyB1bmF2YWlsYWJsZSBvdXQgb2Ygc3RvY2sgYXR0cmlidXRlcyBpZiBlbmFibGVkXG4gICAgICogQHBhcmFtICB7T2JqZWN0fSBkYXRhIFByb2R1Y3QgYXR0cmlidXRlIGRhdGFcbiAgICAgKi9cbiAgICB1cGRhdGVQcm9kdWN0QXR0cmlidXRlcyhkYXRhKSB7XG4gICAgICAgIHN1cGVyLnVwZGF0ZVByb2R1Y3RBdHRyaWJ1dGVzKGRhdGEpO1xuICAgICAgICB0aGlzLnNob3dQcm9kdWN0SW1hZ2UoZGF0YS5pbWFnZSk7XG4gICAgfVxuXG4gICAgdXBkYXRlUHJvZHVjdERldGFpbHNEYXRhKCkge1xuICAgICAgICBjb25zdCAkZm9ybSA9ICQoJ2Zvcm1bZGF0YS1jYXJ0LWl0ZW0tYWRkXScpO1xuICAgICAgICBjb25zdCBmb3JtRGF0YUl0ZW1zID0gJGZvcm0uc2VyaWFsaXplQXJyYXkoKTtcblxuICAgICAgICBjb25zdCBwcm9kdWN0RGV0YWlscyA9IHt9O1xuXG4gICAgICAgIGZvciAoY29uc3QgZm9ybURhdGFJdGVtIG9mIGZvcm1EYXRhSXRlbXMpIHtcbiAgICAgICAgICAgIGNvbnN0IHsgbmFtZSwgdmFsdWUgfSA9IGZvcm1EYXRhSXRlbTtcblxuICAgICAgICAgICAgaWYgKG5hbWUgPT09ICdwcm9kdWN0X2lkJykge1xuICAgICAgICAgICAgICAgIHByb2R1Y3REZXRhaWxzLnByb2R1Y3RJZCA9IE51bWJlcih2YWx1ZSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChuYW1lID09PSAncXR5W10nKSB7XG4gICAgICAgICAgICAgICAgcHJvZHVjdERldGFpbHMucXVhbnRpdHkgPSBOdW1iZXIodmFsdWUpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAobmFtZS5tYXRjaCgvYXR0cmlidXRlLykpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBwcm9kdWN0T3B0aW9uID0ge1xuICAgICAgICAgICAgICAgICAgICBvcHRpb25JZDogTnVtYmVyKG5hbWUubWF0Y2goL1xcZCsvZylbMF0pLFxuICAgICAgICAgICAgICAgICAgICBvcHRpb25WYWx1ZTogdmFsdWUsXG4gICAgICAgICAgICAgICAgfTtcblxuICAgICAgICAgICAgICAgIHByb2R1Y3REZXRhaWxzLm9wdGlvblNlbGVjdGlvbnMgPSBwcm9kdWN0RGV0YWlscz8ub3B0aW9uU2VsZWN0aW9uc1xuICAgICAgICAgICAgICAgICAgICA/IFsuLi5wcm9kdWN0RGV0YWlscy5vcHRpb25TZWxlY3Rpb25zLCBwcm9kdWN0T3B0aW9uXVxuICAgICAgICAgICAgICAgICAgICA6IFtwcm9kdWN0T3B0aW9uXTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGRvY3VtZW50LmRpc3BhdGNoRXZlbnQobmV3IEN1c3RvbUV2ZW50KCdvblByb2R1Y3RVcGRhdGUnLCB7XG4gICAgICAgICAgICBidWJibGVzOiB0cnVlLFxuICAgICAgICAgICAgZGV0YWlsOiB7IHByb2R1Y3REZXRhaWxzIH0sXG4gICAgICAgIH0pKTtcbiAgICB9XG5cbiAgICB1cGRhdGVEYXRlU2VsZWN0b3IoKSB7XG4gICAgICAgIHRoaXMuJHNjb3BlLmVhY2goKGksIHNjb3BlKSA9PiB7XG4gICAgICAgICAgICBmdW5jdGlvbiB1cGRhdGVEYXlzKGRhdGVPcHRpb24pIHtcbiAgICAgICAgICAgICAgICBjb25zdCBtb250aFNlbGVjdG9yID0gZGF0ZU9wdGlvbi5xdWVyeVNlbGVjdG9yKCdzZWxlY3RbbmFtZSQ9XCJbbW9udGhdXCJdJyk7XG4gICAgICAgICAgICAgICAgY29uc3QgZGF5U2VsZWN0b3IgPSBkYXRlT3B0aW9uLnF1ZXJ5U2VsZWN0b3IoJ3NlbGVjdFtuYW1lJD1cIltkYXldXCJdJyk7XG4gICAgICAgICAgICAgICAgY29uc3QgeWVhclNlbGVjdG9yID0gZGF0ZU9wdGlvbi5xdWVyeVNlbGVjdG9yKCdzZWxlY3RbbmFtZSQ9XCJbeWVhcl1cIl0nKTtcbiAgICAgICAgICAgICAgICBjb25zdCBtb250aCA9IHBhcnNlSW50KG1vbnRoU2VsZWN0b3IudmFsdWUsIDEwKTtcbiAgICAgICAgICAgICAgICBjb25zdCB5ZWFyID0gcGFyc2VJbnQoeWVhclNlbGVjdG9yLnZhbHVlLCAxMCk7XG4gICAgICAgICAgICAgICAgbGV0IGRheXNJbk1vbnRoO1xuXG4gICAgICAgICAgICAgICAgaWYgKCFOdW1iZXIuaXNOYU4obW9udGgpICYmICFOdW1iZXIuaXNOYU4oeWVhcikpIHtcbiAgICAgICAgICAgICAgICAgICAgc3dpdGNoIChtb250aCkge1xuICAgICAgICAgICAgICAgICAgICBjYXNlIDI6XG4gICAgICAgICAgICAgICAgICAgICAgICBkYXlzSW5Nb250aCA9ICgoeWVhciAlIDQgPT09IDAgJiYgeWVhciAlIDEwMCAhPT0gMCkgfHwgeWVhciAlIDQwMCA9PT0gMCkgPyAyOSA6IDI4O1xuICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgICAgIGNhc2UgNDogY2FzZSA2OiBjYXNlIDk6IGNhc2UgMTE6XG4gICAgICAgICAgICAgICAgICAgICAgICBkYXlzSW5Nb250aCA9IDMwO1xuICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgICAgICAgICAgICAgICBkYXlzSW5Nb250aCA9IDMxO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgZm9yIChsZXQgZGF5ID0gMjk7IGRheSA8PSAzMTsgZGF5KyspIHtcbiAgICAgICAgICAgICAgICAgICAgY29uc3Qgb3B0aW9uID0gZGF5U2VsZWN0b3IucXVlcnlTZWxlY3Rvcihgb3B0aW9uW3ZhbHVlPVwiJHtkYXl9XCJdYCk7XG4gICAgICAgICAgICAgICAgICAgIGlmIChkYXkgPD0gZGF5c0luTW9udGggJiYgIW9wdGlvbikge1xuICAgICAgICAgICAgICAgICAgICAgICAgZGF5U2VsZWN0b3Iub3B0aW9ucy5hZGQobmV3IE9wdGlvbihkYXksIGRheSkpO1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKGRheSA+IGRheXNJbk1vbnRoICYmIG9wdGlvbikge1xuICAgICAgICAgICAgICAgICAgICAgICAgb3B0aW9uLnJlbW92ZSgpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAkKHNjb3BlKS5vbignY2hhbmdlJywgKGUpID0+IHtcbiAgICAgICAgICAgICAgICBjb25zdCBkYXRlT3B0aW9uID0gZS50YXJnZXQgJiYgZS50YXJnZXQuY2xvc2VzdCAmJiBlLnRhcmdldC5jbG9zZXN0KCdbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZT1kYXRlXScpO1xuICAgICAgICAgICAgICAgIGlmIChkYXRlT3B0aW9uKSB7XG4gICAgICAgICAgICAgICAgICAgIHVwZGF0ZURheXMoZGF0ZU9wdGlvbik7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIHNjb3BlLnF1ZXJ5U2VsZWN0b3JBbGwoJ1tkYXRhLXByb2R1Y3QtYXR0cmlidXRlPWRhdGVdJykuZm9yRWFjaCgoZGF0ZU9wdGlvbikgPT4ge1xuICAgICAgICAgICAgICAgIHVwZGF0ZURheXMoZGF0ZU9wdGlvbik7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG4gICAgfVxufVxuIiwiLyoqXG4gKiBUaGlzIGZ1bmN0aW9uIHJlbW92ZXMgYW55IGVtcHR5IHN0cmluZyB2YWx1ZXMgZnJvbSB0aGUgZm9ybURhdGFcbiAqIEBwYXJhbSBmb3JtRGF0YTogRm9ybURhdGEgb2JqZWN0XG4gKiBAcmV0dXJucyBGb3JtRGF0YSBvYmplY3RcbiovXG5leHBvcnQgY29uc3QgZmlsdGVyRW1wdHlWYWx1ZXNGcm9tRm9ybSA9IGZvcm1EYXRhID0+IHtcbiAgICBjb25zdCByZXMgPSBuZXcgRm9ybURhdGEoKTtcblxuICAgIHRyeSB7XG4gICAgICAgIGZvciAoY29uc3QgW2tleSwgdmFsXSBvZiBmb3JtRGF0YSkge1xuICAgICAgICAgICAgaWYgKHZhbCAhPT0gJycpIHtcbiAgICAgICAgICAgICAgICByZXMuYXBwZW5kKGtleSwgdmFsKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgY29uc29sZS5sb2coZSk7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tY29uc29sZVxuICAgIH1cblxuICAgIHJldHVybiByZXM7XG59O1xuXG4vKipcbiAqIGh0dHBzOi8vc3RhY2tvdmVyZmxvdy5jb20vcXVlc3Rpb25zLzQ5NjcyOTkyL2FqYXgtcmVxdWVzdC1mYWlscy13aGVuLXNlbmRpbmctZm9ybWRhdGEtaW5jbHVkaW5nLWVtcHR5LWZpbGUtaW5wdXQtaW4tc2FmYXJpXG4gKiBTYWZhcmkgYnJvd3NlciB3aXRoIGpxdWVyeSAzLjMuMSBoYXMgYW4gaXNzdWUgdXBsb2FkaW5nIGVtcHR5IGZpbGUgcGFyYW1ldGVycy4gVGhpcyBmdW5jdGlvbiByZW1vdmVzIGFueSBlbXB0eSBmaWxlcyBmcm9tIHRoZSBmb3JtIHBhcmFtc1xuICogQHBhcmFtIGZvcm1EYXRhOiBGb3JtRGF0YSBvYmplY3RcbiAqIEByZXR1cm5zIEZvcm1EYXRhIG9iamVjdFxuICovXG5leHBvcnQgY29uc3QgZmlsdGVyRW1wdHlGaWxlc0Zyb21Gb3JtID0gZm9ybURhdGEgPT4ge1xuICAgIGNvbnN0IHJlcyA9IG5ldyBGb3JtRGF0YSgpO1xuXG4gICAgdHJ5IHtcbiAgICAgICAgZm9yIChjb25zdCBba2V5LCB2YWxdIG9mIGZvcm1EYXRhKSB7XG4gICAgICAgICAgICBpZiAoISh2YWwgaW5zdGFuY2VvZiBGaWxlKSB8fCB2YWwubmFtZSB8fCB2YWwuc2l6ZSkge1xuICAgICAgICAgICAgICAgIHJlcy5hcHBlbmQoa2V5LCB2YWwpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgICBjb25zb2xlLmVycm9yKGUpOyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLWNvbnNvbGVcbiAgICB9XG5cbiAgICByZXR1cm4gcmVzO1xufTtcblxuLyoqXG4gKiBUaGlzIGZ1bmN0aW9uIHJlbW92ZXMgZW1wdHkgc3RyaW5nIHZhbHVlcyBhbmQgZW1wdHkgZmlsZXMgZnJvbSB0aGUgZm9ybURhdGFcbiAqIEBwYXJhbSBmb3JtRGF0YTogRm9ybURhdGEgb2JqZWN0XG4gKiBAcmV0dXJucyBGb3JtRGF0YSBvYmplY3RcbiAqL1xuZXhwb3J0IGNvbnN0IG5vcm1hbGl6ZUZvcm1EYXRhID0gZm9ybURhdGEgPT4gZmlsdGVyRW1wdHlWYWx1ZXNGcm9tRm9ybShmaWx0ZXJFbXB0eUZpbGVzRnJvbUZvcm0oZm9ybURhdGEpKTtcbiIsImltcG9ydCB7IGlzQnJvd3NlcklFIH0gZnJvbSAnLi9pZS1oZWxwZXJzJztcblxuY29uc3QgYmFubmVyVXRpbHMgPSB7XG4gICAgZGlzcGF0Y2hQcm9kdWN0QmFubmVyRXZlbnQ6IChwcm9kdWN0QXR0cmlidXRlcykgPT4ge1xuICAgICAgICBpZiAoIXByb2R1Y3RBdHRyaWJ1dGVzLnByaWNlIHx8IGlzQnJvd3NlcklFKSByZXR1cm47XG5cbiAgICAgICAgbGV0IHByaWNlID0gMDtcblxuICAgICAgICBpZiAoIXByb2R1Y3RBdHRyaWJ1dGVzLnByaWNlLnByaWNlX3JhbmdlKSB7XG4gICAgICAgICAgICBpZiAocHJvZHVjdEF0dHJpYnV0ZXMucHJpY2Uud2l0aG91dF90YXgpIHtcbiAgICAgICAgICAgICAgICBwcmljZSA9IHByb2R1Y3RBdHRyaWJ1dGVzLnByaWNlLndpdGhvdXRfdGF4LnZhbHVlO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAocHJvZHVjdEF0dHJpYnV0ZXMucHJpY2Uud2l0aF90YXgpIHtcbiAgICAgICAgICAgICAgICBwcmljZSA9IHByb2R1Y3RBdHRyaWJ1dGVzLnByaWNlLndpdGhfdGF4LnZhbHVlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZXZ0ID0gbmV3IEN1c3RvbUV2ZW50KCdiaWdjb21tZXJjZS5wcm9kdWN0cHJpY2VjaGFuZ2UnLCB7XG4gICAgICAgICAgICBkZXRhaWw6IHtcbiAgICAgICAgICAgICAgICBhbW91bnQ6IHByaWNlLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgfSk7XG5cbiAgICAgICAgd2luZG93LmRpc3BhdGNoRXZlbnQoZXZ0KTtcbiAgICB9LFxufTtcblxuZXhwb3J0IGRlZmF1bHQgYmFubmVyVXRpbHM7XG4iLCJleHBvcnQgY29uc3QgaXNCcm93c2VySUUgPSAhIWRvY3VtZW50LmRvY3VtZW50TW9kZTtcblxuZXhwb3J0IGNvbnN0IGNvbnZlcnRJbnRvQXJyYXkgPSBjb2xsZWN0aW9uID0+IEFycmF5LnByb3RvdHlwZS5zbGljZS5jYWxsKGNvbGxlY3Rpb24pO1xuIiwiaW1wb3J0ICdlYXN5em9vbSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEltYWdlR2FsbGVyeSB7XG4gICAgY29uc3RydWN0b3IoJGdhbGxlcnkpIHtcbiAgICAgICAgdGhpcy4kbWFpbkltYWdlID0gJGdhbGxlcnkuZmluZCgnW2RhdGEtaW1hZ2UtZ2FsbGVyeS1tYWluXScpO1xuICAgICAgICB0aGlzLiRtYWluSW1hZ2VOZXN0ZWQgPSAkZ2FsbGVyeS5maW5kKCdbZGF0YS1tYWluLWltYWdlXScpO1xuICAgICAgICB0aGlzLiRzZWxlY3RhYmxlSW1hZ2VzID0gJGdhbGxlcnkuZmluZCgnW2RhdGEtaW1hZ2UtZ2FsbGVyeS1pdGVtXScpO1xuICAgICAgICB0aGlzLmN1cnJlbnRJbWFnZSA9IHt9O1xuICAgIH1cblxuICAgIGluaXQoKSB7XG4gICAgICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICAgICAgICB0aGlzLnNldEltYWdlWm9vbSgpO1xuICAgIH1cblxuICAgIHNldE1haW5JbWFnZShpbWdPYmopIHtcbiAgICAgICAgdGhpcy5jdXJyZW50SW1hZ2UgPSB7IC4uLmltZ09iaiB9O1xuXG4gICAgICAgIHRoaXMuc2V0QWN0aXZlVGh1bWIoKTtcbiAgICAgICAgdGhpcy5zd2FwTWFpbkltYWdlKCk7XG4gICAgfVxuXG4gICAgc2V0QWx0ZXJuYXRlSW1hZ2UoaW1nT2JqKSB7XG4gICAgICAgIGlmICghdGhpcy5zYXZlZEltYWdlKSB7XG4gICAgICAgICAgICB0aGlzLnNhdmVkSW1hZ2UgPSB7XG4gICAgICAgICAgICAgICAgbWFpbkltYWdlVXJsOiB0aGlzLiRtYWluSW1hZ2UuZmluZCgnaW1nJykuYXR0cignc3JjJyksXG4gICAgICAgICAgICAgICAgem9vbUltYWdlVXJsOiB0aGlzLiRtYWluSW1hZ2UuYXR0cignZGF0YS16b29tLWltYWdlJyksXG4gICAgICAgICAgICAgICAgbWFpbkltYWdlU3Jjc2V0OiB0aGlzLiRtYWluSW1hZ2UuZmluZCgnaW1nJykuYXR0cignc3Jjc2V0JyksXG4gICAgICAgICAgICAgICAgJHNlbGVjdGVkVGh1bWI6IHRoaXMuY3VycmVudEltYWdlLiRzZWxlY3RlZFRodW1iLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnNldE1haW5JbWFnZShpbWdPYmopO1xuICAgIH1cblxuICAgIHJlc3RvcmVJbWFnZSgpIHtcbiAgICAgICAgaWYgKHRoaXMuc2F2ZWRJbWFnZSkge1xuICAgICAgICAgICAgdGhpcy5zZXRNYWluSW1hZ2UodGhpcy5zYXZlZEltYWdlKTtcbiAgICAgICAgICAgIGRlbGV0ZSB0aGlzLnNhdmVkSW1hZ2U7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBzZWxlY3ROZXdJbWFnZShlKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgY29uc3QgJHRhcmdldCA9ICQoZS5jdXJyZW50VGFyZ2V0KTtcbiAgICAgICAgY29uc3QgaW1nT2JqID0ge1xuICAgICAgICAgICAgbWFpbkltYWdlVXJsOiAkdGFyZ2V0LmF0dHIoJ2RhdGEtaW1hZ2UtZ2FsbGVyeS1uZXctaW1hZ2UtdXJsJyksXG4gICAgICAgICAgICB6b29tSW1hZ2VVcmw6ICR0YXJnZXQuYXR0cignZGF0YS1pbWFnZS1nYWxsZXJ5LXpvb20taW1hZ2UtdXJsJyksXG4gICAgICAgICAgICBtYWluSW1hZ2VTcmNzZXQ6ICR0YXJnZXQuYXR0cignZGF0YS1pbWFnZS1nYWxsZXJ5LW5ldy1pbWFnZS1zcmNzZXQnKSxcbiAgICAgICAgICAgICRzZWxlY3RlZFRodW1iOiAkdGFyZ2V0LFxuICAgICAgICAgICAgbWFpbkltYWdlQWx0OiAkdGFyZ2V0LmNoaWxkcmVuKCkuZmlyc3QoKS5hdHRyKCdhbHQnKSxcbiAgICAgICAgfTtcbiAgICAgICAgdGhpcy5zZXRNYWluSW1hZ2UoaW1nT2JqKTtcbiAgICB9XG5cbiAgICBzZXRBY3RpdmVUaHVtYigpIHtcbiAgICAgICAgdGhpcy4kc2VsZWN0YWJsZUltYWdlcy5yZW1vdmVDbGFzcygnaXMtYWN0aXZlJyk7XG4gICAgICAgIGlmICh0aGlzLmN1cnJlbnRJbWFnZS4kc2VsZWN0ZWRUaHVtYikge1xuICAgICAgICAgICAgdGhpcy5jdXJyZW50SW1hZ2UuJHNlbGVjdGVkVGh1bWIuYWRkQ2xhc3MoJ2lzLWFjdGl2ZScpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgc3dhcE1haW5JbWFnZSgpIHtcbiAgICAgICAgY29uc3QgaXNCcm93c2VySUUgPSBuYXZpZ2F0b3IudXNlckFnZW50LmluY2x1ZGVzKCdUcmlkZW50Jyk7XG5cbiAgICAgICAgdGhpcy5lYXN5em9vbS5kYXRhKCdlYXN5Wm9vbScpLnN3YXAoXG4gICAgICAgICAgICB0aGlzLmN1cnJlbnRJbWFnZS5tYWluSW1hZ2VVcmwsXG4gICAgICAgICAgICB0aGlzLmN1cnJlbnRJbWFnZS56b29tSW1hZ2VVcmwsXG4gICAgICAgICAgICB0aGlzLmN1cnJlbnRJbWFnZS5tYWluSW1hZ2VTcmNzZXQsXG4gICAgICAgICk7XG5cbiAgICAgICAgdGhpcy4kbWFpbkltYWdlLmF0dHIoe1xuICAgICAgICAgICAgJ2RhdGEtem9vbS1pbWFnZSc6IHRoaXMuY3VycmVudEltYWdlLnpvb21JbWFnZVVybCxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuJG1haW5JbWFnZU5lc3RlZC5hdHRyKHtcbiAgICAgICAgICAgIGFsdDogdGhpcy5jdXJyZW50SW1hZ2UubWFpbkltYWdlQWx0LFxuICAgICAgICAgICAgdGl0bGU6IHRoaXMuY3VycmVudEltYWdlLm1haW5JbWFnZUFsdCxcbiAgICAgICAgfSk7XG5cbiAgICAgICAgaWYgKGlzQnJvd3NlcklFKSB7XG4gICAgICAgICAgICBjb25zdCBmYWxsYmFja1N0eWxlc0lFID0ge1xuICAgICAgICAgICAgICAgICdiYWNrZ3JvdW5kLWltYWdlJzogYHVybCgke3RoaXMuY3VycmVudEltYWdlLm1haW5JbWFnZVVybH0pYCxcbiAgICAgICAgICAgICAgICAnYmFja2dyb3VuZC1wb3NpdGlvbic6ICdjZW50ZXInLFxuICAgICAgICAgICAgICAgICdiYWNrZ3JvdW5kLXJlcGVhdCc6ICduby1yZXBlYXQnLFxuICAgICAgICAgICAgICAgICdiYWNrZ3JvdW5kLW9yaWdpbic6ICdjb250ZW50LWJveCcsXG4gICAgICAgICAgICAgICAgJ2JhY2tncm91bmQtc2l6ZSc6ICdjb250YWluJyxcbiAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgIHRoaXMuJG1haW5JbWFnZU5lc3RlZC5jc3MoZmFsbGJhY2tTdHlsZXNJRSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBjaGVja0ltYWdlKCkge1xuICAgICAgICBjb25zdCAkaW1hZ2VDb250YWluZXIgPSAkKCcucHJvZHVjdFZpZXctaW1hZ2UnKTtcbiAgICAgICAgY29uc3QgY29udGFpbmVySGVpZ2h0ID0gJGltYWdlQ29udGFpbmVyLmhlaWdodCgpO1xuICAgICAgICBjb25zdCBjb250YWluZXJXaWR0aCA9ICRpbWFnZUNvbnRhaW5lci53aWR0aCgpO1xuXG4gICAgICAgIGNvbnN0ICRpbWFnZSA9IHRoaXMuZWFzeXpvb20uZGF0YSgnZWFzeVpvb20nKS4kem9vbTtcbiAgICAgICAgY29uc3QgaGVpZ2h0ID0gJGltYWdlLmhlaWdodCgpO1xuICAgICAgICBjb25zdCB3aWR0aCA9ICRpbWFnZS53aWR0aCgpO1xuXG4gICAgICAgIGlmIChoZWlnaHQgPCBjb250YWluZXJIZWlnaHQgfHwgd2lkdGggPCBjb250YWluZXJXaWR0aCkge1xuICAgICAgICAgICAgdGhpcy5lYXN5em9vbS5kYXRhKCdlYXN5Wm9vbScpLmhpZGUoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHNldEltYWdlWm9vbSgpIHtcbiAgICAgICAgdGhpcy5lYXN5em9vbSA9IHRoaXMuJG1haW5JbWFnZS5lYXN5Wm9vbSh7XG4gICAgICAgICAgICBvblNob3c6ICgpID0+IHRoaXMuY2hlY2tJbWFnZSgpLFxuICAgICAgICAgICAgZXJyb3JOb3RpY2U6ICcnLFxuICAgICAgICAgICAgbG9hZGluZ05vdGljZTogJycsXG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGJpbmRFdmVudHMoKSB7XG4gICAgICAgIHRoaXMuJHNlbGVjdGFibGVJbWFnZXMub24oJ2NsaWNrJywgdGhpcy5zZWxlY3ROZXdJbWFnZS5iaW5kKHRoaXMpKTtcbiAgICB9XG59XG4iXSwibmFtZXMiOlsiZSIsInQiLCJyIiwiU3ltYm9sIiwibiIsIml0ZXJhdG9yIiwibyIsInRvU3RyaW5nVGFnIiwiaSIsImMiLCJwcm90b3R5cGUiLCJHZW5lcmF0b3IiLCJ1IiwiT2JqZWN0IiwiY3JlYXRlIiwiX3JlZ2VuZXJhdG9yRGVmaW5lMiIsImYiLCJwIiwieSIsIkciLCJ2IiwiYSIsImQiLCJiaW5kIiwibGVuZ3RoIiwibCIsIlR5cGVFcnJvciIsImNhbGwiLCJkb25lIiwidmFsdWUiLCJHZW5lcmF0b3JGdW5jdGlvbiIsIkdlbmVyYXRvckZ1bmN0aW9uUHJvdG90eXBlIiwiZ2V0UHJvdG90eXBlT2YiLCJzZXRQcm90b3R5cGVPZiIsIl9fcHJvdG9fXyIsImRpc3BsYXlOYW1lIiwiX3JlZ2VuZXJhdG9yIiwidyIsIm0iLCJkZWZpbmVQcm9wZXJ0eSIsIl9yZWdlbmVyYXRvckRlZmluZSIsIl9pbnZva2UiLCJlbnVtZXJhYmxlIiwiY29uZmlndXJhYmxlIiwid3JpdGFibGUiLCJhc3luY0dlbmVyYXRvclN0ZXAiLCJQcm9taXNlIiwicmVzb2x2ZSIsInRoZW4iLCJfYXN5bmNUb0dlbmVyYXRvciIsImFyZ3VtZW50cyIsImFwcGx5IiwiX25leHQiLCJfdGhyb3ciLCJfaW5oZXJpdHNMb29zZSIsImNvbnN0cnVjdG9yIiwiX3NldFByb3RvdHlwZU9mIiwibXVzdGFjaGUiLCJjcmVhdGVGb2N1c1RyYXAiLCJ0b29scyIsIkNvcm5lcnN0b25lSW1hZ2VHYWxsZXJ5IiwiREVGQVVMVF9TVEVQIiwiSW1hZ2VHYWxsZXJ5TW9kYWwiLCJpbWFnZUdhbGxlcnkiLCIkZ2FsbGVyeSIsIm1vZGFsVGVtcGxhdGUiLCIkYm9keSIsIiQiLCJjcmVhdGVNb2RhbCIsIl9wcm90byIsImJpbmRFdmVudHMiLCJfdGhpcyIsImZpbmQiLCJvZmYiLCJvbiIsImV2ZW50IiwicHJldmVudERlZmF1bHQiLCIkYSIsImN1cnJlbnRUYXJnZXQiLCJpbWFnZVVybCIsImRhdGEiLCJpbWFnZVNyY3NldCIsInpvb21JbWFnZVVybCIsInZpZGVvSWQiLCJzdGVwIiwiY2xvc2VzdCIsIk51bWJlciIsInNwbGl0Iiwib3Blbk1vZGFsIiwiJGdhbGxlcnlNb2RhbCIsImNsb3NlTW9kYWwiLCJrZXkiLCJpcyIsInRhcmdldCIsInNldE1haW5JbWFnZSIsInNldE1haW5WaWRlbyIsInRvdGFsU3RlcCIsInNldE1haW4zNjAiLCJwcmV2aW91czM2MFN0ZXAiLCJuZXh0MzYwU3RlcCIsInBsYXkzNjAiLCJwYXVzZTM2MCIsImRlc3Ryb3lNb2RhbCIsInJlbW92ZSIsIl8kbWFpbkltYWdlTGluayRnZXQiLCIkbWFpbkltYWdlTGluayIsIiRtYWluSW1hZ2UiLCJjbG9uZSIsInJlbW92ZUF0dHIiLCJhdHRyIiwibWFpbkltYWdlTGlua0VsZW1lbnQiLCJnZXQiLCJvdXRlckhUTUwiLCJuYW1lIiwidGV4dCIsInZpZGVvc0xhYmVsIiwiaW1hZ2VzMzYwTGFiZWwiLCJpbWFnZXNMYWJlbCIsInZpZGVvcyIsIm1hcCIsImxpIiwiXyQkZmluZCRjbG9uZSRnZXQiLCJsaW5rRWxlbWVudCIsImltYWdlczM2MCIsIl8kZWwkZ2V0IiwiJGVsIiwiaW1hZ2VzIiwiZmlsdGVyIiwiXyRhJGdldCIsInJlbmRlciIsImhpZGUiLCJhcHBlbmRUbyIsImluaXRJbWFnZVpvb20iLCJmb2N1c1RyYXAiLCJlc2NhcGVEZWFjdGl2YXRlcyIsInJldHVybkZvY3VzT25EZWFjdGl2YXRlIiwiYWxsb3dPdXRzaWRlQ2xpY2siLCJfdGhpczIiLCIkbGFzdEFjdGl2ZUVsZW1lbnQiLCJkb2N1bWVudCIsImFjdGl2ZUVsZW1lbnQiLCJhZGRDbGFzcyIsIiRtYWluSW1nIiwic2hvdyIsInJlbW92ZUNsYXNzIiwiYWN0aXZhdGUiLCJzZXRUaW1lb3V0IiwidHJpZ2dlciIsIl90aGlzMyIsImhpZGVNYWluVmlkZW8iLCJoaWRlMzYwVUkiLCJkZWFjdGl2YXRlIiwibWFpbkltYWdlVXJsIiwibWFpbkltYWdlU3Jjc2V0Iiwic2hvd01haW5JbWFnZSIsInNldEFjdGl2ZVRodW1iIiwic3dhcE1haW5JbWFnZSIsImhpZGVNYWluSW1hZ2UiLCJfaSIsIiRpbWFnZUNvbnRhaW5lciIsImVhc3l6b29tIiwic3dhcCIsImlzQnJvd3NlcklFIiwibmF2aWdhdG9yIiwidXNlckFnZW50IiwiaW5jbHVkZXMiLCJmYWxsYmFja1N0eWxlc0lFIiwiY3NzIiwiY2hlY2tJbWFnZSIsImNvbnRhaW5lckhlaWdodCIsImhlaWdodCIsImNvbnRhaW5lcldpZHRoIiwid2lkdGgiLCIkaW1hZ2UiLCIkem9vbSIsIl90aGlzNCIsImVhc3lab29tIiwib25TaG93IiwiZXJyb3JOb3RpY2UiLCJsb2FkaW5nTm90aWNlIiwic2hvd01haW5WaWRlbyIsInNyYyIsInNob3czNjBVSSIsInN3YXBNYWluMzYwIiwic2V0MzYwQ3VycmVudFN0ZXAiLCJjdXJyZW50U3RlcCIsInRvdGFsIiwiX3RoaXM1IiwiY2xlYXJJbnRlcnZhbCIsImludGVydmFsMzYwIiwic2V0SW50ZXJ2YWwiLCJDYXJkSW1hZ2VHYWxsZXJ5TW9kYWwiLCJfSW1hZ2VHYWxsZXJ5TW9kYWwyIiwiJHNjb3BlIiwiX3RlbXAiLCJfdGhpczYiLCJfcmVmIiwicHJvZHVjdElkIiwiZ3JhcGhRTFRva2VuIiwiem9vbVNpemUiLCJwcm9kdWN0U2l6ZSIsInRodW1iU2l6ZSIsInR4dFZpZGVvc0xhYmVsIiwidHh0SW1hZ2VzMzYwTGFiZWwiLCJ0eHRJbWFnZXNMYWJlbCIsImxvYWRpbmdNb2RhbFRlbXBsYXRlIiwiX3Byb3RvMiIsIm9wZW5Mb2FkaW5nTW9kYWwiLCJfb3BlbkxvYWRpbmdNb2RhbCIsIl9jYWxsZWUiLCJfY29udGV4dCIsImxvYWRNb2RhbCIsIl9sb2FkTW9kYWwiLCJfY2FsbGVlMiIsIm1haW5JbWFnZSIsIl9jb250ZXh0MiIsImZldGNoUHJvZHVjdCIsImltYWdlIiwiaXNEZWZhdWx0IiwiZ2V0U3Jjc2V0IiwidXJsVGVtcGxhdGUiLCJ6b29tVXJsIiwidXJsIiwidGh1bWJuYWlsVXJsIiwiYWx0VGV4dCIsInZpZGVvIiwiVVJMIiwic2VhcmNoUGFyYW1zIiwiaHRtbCIsIl90ZW1wMiIsIl90aGlzNyIsIl9yZWYyIiwiX3JlZjIkZmlyc3RWaWRlbyIsImZpcnN0VmlkZW8iLCJfcmVmMiRmaXJzdCIsImZpcnN0MzYwIiwiZmlyc3QiLCJfZmV0Y2hQcm9kdWN0IiwiX2NhbGxlZTMiLCJfdGhpcyR6b29tU2l6ZSRzcGxpdCQiLCJ6b29tV2lkdGgiLCJ6b29tSGVpZ2h0IiwiX3RoaXMkcHJvZHVjdFNpemUkc3BsIiwiaW1hZ2VXaWR0aCIsImltYWdlSGVpZ2h0IiwiX3RoaXMkdGh1bWJTaXplJHNwbGl0IiwidGh1bWJXaWR0aCIsInRodW1iSGVpZ2h0IiwicmVzcCIsIl9yZWYzIiwiX2NvbnRleHQzIiwiYWpheCIsIm1ldGhvZCIsIkpTT04iLCJzdHJpbmdpZnkiLCJxdWVyeSIsInZhcmlhYmxlcyIsImhlYWRlcnMiLCJBdXRob3JpemF0aW9uIiwieGhyRmllbGRzIiwid2l0aENyZWRlbnRpYWxzIiwic2l0ZSIsInByb2R1Y3QiLCJlZGdlcyIsIl9yZWY0Iiwibm9kZSIsIl9yZWY1IiwiY3VzdG9tRmllbGRzIiwiX3JlZjYiLCJfcmVmNyIsIkltYWdlR2FsbGVyeSIsIl9Db3JuZXJzdG9uZUltYWdlR2FsbCIsIl90aGlzOCIsImltYWdlR2FsbGVyeU1vZGFsIiwiX3Byb3RvMyIsImRlZmF1bHQiLCJfZGVmaW5lUHJvcGVydGllcyIsIl90b1Byb3BlcnR5S2V5IiwiX2NyZWF0ZUNsYXNzIiwiX3RvUHJpbWl0aXZlIiwidG9QcmltaXRpdmUiLCJTdHJpbmciLCJ1dGlscyIsIkNvcm5lcnN0b25lUHJvZHVjdERldGFpbHMiLCJhbGVydE1vZGFsIiwic2hvd0FsZXJ0TW9kYWwiLCJNb2RhbEV2ZW50cyIsImZpeEZvcm1FbGVtZW50VW5pcXVlSWRzIiwiY3VycmVuY3lGb3JtYXQiLCJTYWxlQ291bnRkb3duIiwiREVCVUdfTE9HIiwibm9ybWFsaXplT3B0aW9uU3RyaW5nIiwicyIsInJlcGxhY2UiLCJ0b0xvd2VyQ2FzZSIsImVxdWFsT3B0aW9uU3RyaW5nIiwiYiIsImFyZUFycmF5c0VxdWFsVW5vcmRlcmVkIiwiYXJyMSIsImFycjIiLCJfYXJyMSIsInNsaWNlIiwic29ydCIsIl9hcnIyIiwiZXZlcnkiLCJpbmRleCIsImNhY2hlZFNldHRpbmdzIiwiaGFuZGxlUHJvbWlzZXNXaXRoTGltaXQiLCJfeCIsIl94MiIsIl9oYW5kbGVQcm9taXNlc1dpdGhMaW1pdCIsIl9jYWxsZWU5IiwicHJvbWlzZXMiLCJsaW1pdCIsInJlc3VsdHMiLCJleGVjdXRpbmciLCJfbG9vcCIsIl9pdGVyYXRvciIsIl9zdGVwIiwiX2NvbnRleHQwIiwicHJvbWlzZSIsIl9jb250ZXh0OSIsInJlc3VsdCIsInNwbGljZSIsImluZGV4T2YiLCJwdXNoIiwicmFjZSIsIl9jcmVhdGVGb3JPZkl0ZXJhdG9ySGVscGVyTG9vc2UiLCJfcmVnZW5lcmF0b3JWYWx1ZXMiLCJhbGwiLCJQcm9kdWN0RGV0YWlscyIsIl9Db3JuZXJzdG9uZVByb2R1Y3REZSIsIl9sZW4iLCJhcmdzIiwiQXJyYXkiLCJfa2V5IiwiY29uY2F0IiwibW9kaWZpZXJzTW9kYWxPdmVybGF5VGVtcGxhdGUiLCJtb2RpZmllcnNNb2RhbFRlbXBsYXRlIiwib3B0aW9uVG9vbHRpcFRlbXBsYXRlIiwib3B0aW9uVmFsdWVUb29sdGlwVGVtcGxhdGUiLCJvcHRpb25WYWx1ZVRvb2x0aXBIZWFkaW5nVGVtcGxhdGUiLCJvcHRpb25QcmljZVRlbXBsYXRlIiwib3B0aW9uUHJpY2VQbGFpblRlbXBsYXRlIiwic3VidG90YWxUZW1wbGF0ZSIsInN1bW1hcnlUZW1wbGF0ZSIsInNob3dQcmljZUZyZWUiLCJzaG93UHJpY2VaZXJvIiwiYWRkVG9DYXJ0V3JhcHBlclNlbGVjdG9yIiwiZmV0Y2hPcHRpb25QcmljZUNhY2hlIiwiY29uc29sZSIsImxvZyIsIl9jb25zb2xlIiwiJGZvcm0iLCIkY2hvb3NlT3B0aW9uc0J0biIsInZhbCIsInJlZnJlc2hQcm9kdWN0TWV0YWRhdGEiLCJlbmFibGVNb2RpZmllcnNNb2RhbCIsImNyZWF0ZU1vZGlmaWVyc01vZGFsIiwiYmluZFByb2R1Y3RFZGl0RXZlbnRzIiwiYmluZFN0aWNreUFkZFRvQ2FydEV2ZW50cyIsImJpbmRNb2RhbERlc3Ryb3kiLCJpbml0T3B0aW9uU3RlcHBlciIsInN5bmNQcm9kdWN0Q2FyZFF0eSIsImluaXRTYWxlQ291bnRkb3duIiwiYmluZFJlbmV3aW5nRGF0YVBsYW5WaXNpYmlsaXR5IiwicmVuZGVySW5saW5lT3B0aW9uVG9vbHRpcHMiLCJyZW5kZXJTcGVjVG9vbHRpcHMiLCJpbml0SW5saW5lT3B0aW9uUHJpY2VIaW50cyIsInBhcnNlTWV0YWRhdGEiLCJzZWxlY3RvciIsInBhcnNlIiwicHJvZHVjdE9wdGlvbnMiLCJnZXRWaWV3TW9kZWwiLCJfQ29ybmVyc3RvbmVQcm9kdWN0RGUyIiwiX2xlbjIiLCJfa2V5MiIsIm1vZGVsIiwiJHVwZGF0ZVByb2R1Y3RXcmFwcGVyIiwidXBkYXRlRGVmYXVsdEF0dHJpYnV0ZXNGb3JPT1MiLCIkYnRuIiwicHVyY2hhc2FibGUiLCJpbnN0b2NrIiwicHJvcCIsImFkZFByb2R1Y3RUb0NhcnQiLCJmb3JtIiwiZWRpdFByb2R1Y3RJbkNhcnQiLCJlZGl0UHJvZHVjdFRvQ2FydCIsIl9lZGl0UHJvZHVjdFRvQ2FydCIsIiRzYXZlQnRuIiwib3JpZ2luYWxCdG5WYWwiLCJ3YWl0TWVzc2FnZSIsImZvcm1EYXRhIiwic3VjY2VzcyIsImZhaWx1cmUiLCJpdGVtSWQiLCJuZXdRdHkiLCJfdCIsIndpbmRvdyIsIkZvcm1EYXRhIiwidW5kZWZpbmVkIiwiJG92ZXJsYXkiLCJzZXRMaXZlUmVnaW9uQXR0cmlidXRlcyIsIm5leHQiLCJyZXNwb25zZSIsImNvbnRleHQiLCJlZGl0UHJvZHVjdENhbGxiYWNrIiwiZXJyb3JUZXh0IiwidG1wIiwiY3JlYXRlRWxlbWVudCIsImlubmVySFRNTCIsImNoZWNrSXNRdWlja1ZpZXdDaGlsZCIsIiRwcmVNb2RhbEZvY3VzZWRFbCIsInRleHRDb250ZW50IiwiaW5uZXJUZXh0IiwiZWRpdFByb2R1Y3RRdWFudGl0eSIsInVwZGF0ZUNhcnRJdGVtUXVhbnRpdHkiLCJ0eXBlIiwiZ2V0QXR0cmlidXRlIiwicHJvY2Vzc0RhdGEiLCJjb250ZW50VHlwZSIsImZhaWwiLCJfeGhyIiwiX3N0YXR1cyIsImVycm9yIiwiX3gzIiwiX3g0IiwicmVqZWN0IiwiYXBpIiwiY2FydCIsIml0ZW1VcGRhdGUiLCJlcnIiLCJfcmVzcG9uc2UkZGF0YSIsInN0YXR1cyIsImVycm9ycyIsImpvaW4iLCJzdWJtaXRFdmVudCIsIkV2ZW50IiwiaGFuZGxlU3RpY2t5QWRkVG9DYXJ0Q2xpY2siLCIkYnV0dG9uIiwiJHN0aWNreVF0eSIsInNpYmxpbmdzIiwiJGZvcm1RdHkiLCJjaGVja1ZhbGlkaXR5IiwiaW52YWxpZEZpZWxkIiwicXVlcnlTZWxlY3RvciIsInNjcm9sbEludG9WaWV3IiwiYmVoYXZpb3IiLCJibG9jayIsImZvY3VzIiwicmVwb3J0VmFsaWRpdHkiLCJvbmUiLCJjbG9zZWQiLCJlYWNoIiwiZm9ybUZpZWxkRWwiLCIkZm9ybUZpZWxkIiwiJGRlYyIsIiRpbmMiLCIkY2hlY2siLCJpbml0IiwiJHJhZGlvcyIsIiRjaGVja2VkIiwiJGZpcnN0Iiwic2VsZWN0IiwiaW5jIiwiZXEiLCJub3QiLCJoYXNDbGFzcyIsIiR1bmNoZWNrIiwiJG5vbmUiLCJjYXJkUXR5IiwiJHF0eSIsInF0eSIsInR4dFNhbGVDb3VudGRvd25KU09OIiwiZW5kX2luIiwiY29uZmlndXJlIiwiYWRkIiwidG9nZ2xlUmVuZXdpbmdEYXRhUGxhbkZpZWxkcyIsIiRwcm9kdWN0T3B0aW9uc0VsIiwiJHJlbmV3aW5nUmFkaW8iLCJzaG91bGRIaWRlRmllbGRzIiwiZmllbGRJZHMiLCJmb3JFYWNoIiwiZmllbGRJZCIsIiRmaWVsZCIsImRpc2FibGVIaWRkZW5Nb2RpZmllckZpZWxkIiwiZW5hYmxlU2hvd25Nb2RpZmllckZpZWxkIiwiZWwiLCJvcmlnaW5hbFJlcXVpcmVkIiwidXBkYXRlVmlldyIsIl9Db3JuZXJzdG9uZVByb2R1Y3REZTMiLCJfbGVuMyIsIl9rZXkzIiwidXBkYXRlU2FsZVBlcmNlbnQiLCJ1cGRhdGVTaGlwcGluZ0NvdW50ZG93biIsIm1hbnVhbFVwZGF0ZU1vZGlmaWVyc1ZpZXciLCJ1cGRhdGVNb2RpZmllcnNWaWV3IiwiJG1vZGlmaWVyc01vZGFsT3B0aW9ucyIsIiRtb2RpZmllcnNNb2RhbFN1YnRvdGFsIiwic2hvd09wdGlvbklkcyIsInN0YWNrZWRTaG93T3B0aW9uSWRzIiwibm9uZVNhbGVzIiwiY3VzdG9tRmllbGROb25lU2FsZXMiLCJ0b29sdGlwcyIsImlkIiwib3B0aW9uIiwib3B0aW9uVG9vbHRpcHMiLCJyZXNvbHZlT3B0aW9uVG9vbHRpcHMiLCJzaG93T3B0aW9uVG9vbHRpcHMiLCJzaG93T3B0aW9uUHJpY2VzIiwidXBkYXRlTW9kaWZpZXJzU3VidG90YWwiLCJfZGF0YSRwcmljZSIsIl9kYXRhJHByaWNlNCIsIiRkaXYiLCIkc3BhbiIsInNhbGVQZXJjZW50IiwicHJpY2UiLCJ3aXRob3V0X3RheCIsIl9kYXRhJHByaWNlMiIsIl9kYXRhJHByaWNlMyIsInJycF93aXRob3V0X3RheCIsIk1hdGgiLCJyb3VuZCIsIm5vbl9zYWxlX3ByaWNlX3dpdGhvdXRfdGF4Iiwid2l0aF90YXgiLCJfZGF0YSRwcmljZTUiLCJfZGF0YSRwcmljZTYiLCJycnBfd2l0aF90YXgiLCJub25fc2FsZV9wcmljZV93aXRoX3RheCIsIiRzaGlwcGluZ0NvdW50ZG93biIsInVwZGF0ZUNhcnRDb250ZW50IiwiX0Nvcm5lcnN0b25lUHJvZHVjdERlNCIsImNsb3NlTW9kaWZpZXJzTW9kYWwiLCJwcmV2aWV3TW9kYWwiLCJfbGVuNCIsIl9rZXk0Iiwic2hvd1Byb2R1Y3RJbWFnZSIsIl9Db3JuZXJzdG9uZVByb2R1Y3REZTUiLCJfbGVuNSIsIl9rZXk1IiwiJG1vZGlmaWVyc01vZGFsSW1nIiwiX3RoaXMkaW1hZ2VHYWxsZXJ5JGN1IiwiY3VycmVudEltYWdlIiwiZm9ybWF0UHJpY2UiLCJwbHVzU3ltYm9sIiwiZGlzcGxheSIsImN1cnJlbmN5X3Rva2VuIiwiY3VycmVuY3kiLCJzeW1ib2wiLCJjdXJyZW5jeV9sb2NhdGlvbiIsInN5bWJvbFBsYWNlbWVudCIsImRlY2ltYWxfdG9rZW4iLCJkZWNpbWFsVG9rZW4iLCJkZWNpbWFsX3BsYWNlcyIsImRlY2ltYWxQbGFjZXMiLCJ0aG91c2FuZHNfdG9rZW4iLCJ0aG91c2FuZHNUb2tlbiIsImZvcm1hdHRlZCIsImZpbmRPcHRpb25WYWx1ZSIsIm9wdGlvbk5hbWUiLCJ2YWx1ZU5hbWUiLCJfaGlkZUlmT3B0aW9uJHZhbHVlcyIsImhpZGVJZk9wdGlvbiIsImRpc3BsYXlfbmFtZSIsInZhbHVlcyIsImxhYmVsIiwib3B0aW9uSWQiLCJ2YWx1ZUlkIiwiJGF0dHJpYnV0ZU1lc3NhZ2VXcmFwcGVyIiwiJGFkZFRvQ2FydFdyYXBwZXIiLCIkbW9kaWZpZXJzTW9kYWwiLCJ0eHRDb250aW51ZSIsInByb2R1Y3RUaXRsZSIsIiRtb2RpZmllcnNNb2RhbENvbXBsZXRlIiwiJG1vZGlmaWVyc01vZGFsQ2xvc2UiLCIkbW9kaWZpZXJzTW9kYWxDb250aW51ZSIsIiRtb2RpZmllcnNNb2RhbEJhY2siLCJhcHBlbmQiLCJnb0JhY2tTdGVwIiwiaW52YWxpZElucHV0cyIsInJlZHVjZSIsIl9pbnZhbGlkSW5wdXRzIiwidmFsaWRhdGVWYXJpYW50T3B0aW9ucyIsImluaXRNb2RpZmllcnNWaWV3Iiwib3Blbk1vZGlmaWVyc01vZGFsIiwiYmVmb3JlIiwiaWdub3JlQVBJQ2FsbCIsIl91cGRhdGVNb2RpZmllcnNWaWV3IiwiX3RoaXM5IiwiX3JlZjQkaWdub3JlQVBJQ2FsbCIsIiRtb2RpZmllcnNNb2RhbFN1bW1hcnkiLCIkbW9kaWZpZXJzTW9kYWxUaXRsZSIsIiRtb2RpZmllcnNNb2RhbEZvb3RlciIsImN1cnJlbnRPcHRpb25JZCIsImN1cnJlbnRHcm91cE5hbWUiLCJjdXJyZW50R3JvdXBPcHRpb25JZHMiLCJoaWRlT3B0aW9uSWRzIiwiaGlkZU9wdGlvblZhbHVlcyIsInRvb2x0aXBIZWFkaW5ncyIsIm9wdGlvblJlbmFtZXMiLCJfdGhpcyRwcm9kdWN0T3B0aW9ucyQiLCJ0aXRsZSIsImdyb3VwVG9vbHRpcCIsIiR0b29sdGlwIiwiZW1wdHkiLCJmcm9tIiwiZW50cmllcyIsInN0YXRlIiwiaGlkZU9wdGlvbiIsImdyb3VwTmFtZSIsImdyb3VwT3B0aW9uSWRzIiwiaXNOb25lUmFkaW9DaGVja2VkIiwiJGZpbGUiLCJpc0ZpbGVTaG93biIsIiRkYXRlIiwiaXNPcHRpb25hbERhdGVTaG93biIsInJlcXVpcmVkIiwiJHNlbGVjdCIsImlzT3B0aW9uYWxTZWxlY3RTaG93biIsIiR0ZXh0IiwiaXNPcHRpb25hbFRleHRTaG93biIsImZvcm1WYWx1ZSIsIkZpbGUiLCJjdXN0b21GaWVsZCIsImhpZGVJZk1hdGNoIiwiY3VzdG9tRmllbGRNYXRjaEhpZGVJZiIsImdyb3VwTWF0Y2giLCJjdXN0b21GaWVsZE1hdGNoR3JvdXAiLCJfT2JqZWN0JGFzc2lnbiIsInZhbHVlVG9vbHRpcEhlYWRpbmdzIiwiY3VzdG9tRmllbGRNYXRjaFRvb2x0aXBIZWFkaW5nIiwiYXNzaWduIiwibmV3TmFtZSIsImN1c3RvbUZpZWxkTWF0Y2hSZW5hbWUiLCJ2YWx1ZU5vblNhbGVzIiwiY3VzdG9tRmllbGRNYXRjaE5vblNhbGUiLCJfIiwiY3VzdG9tRmllbGRNYXRjaFRvb2x0aXBHcm91cCIsInBvcHVsYXRlRGVmYXVsdE9wdGlvblZhbHVlcyIsImRpc3BsYXlTaG93T3B0aW9uUHJpY2VzUHJlbG9hZGVyIiwic2hvd1N1bW1hcnkiLCJfeDUiLCJfdGhpczAiLCJpbnZhbGlkIiwicG9wIiwiJG9wdGlvbiIsIl9yZWY4IiwiX3RoaXMxIiwibWF0Y2giLCJoaWRlSWZPcHRpb25zIiwia3YiLCJfcmVmOSIsInRyaW0iLCJfcmVmMCIsInRoZW5PcHRpb25zIiwiX3JlZjEiLCJfcmVmMTAiLCJfcmVmMTEiLCJfdGhpczEkZmluZE9wdGlvblZhbHUiLCJnZXRBbGwiLCJfcmVmMTIiLCJfcmVmMTMiLCJfaGlkZU9wdGlvblZhbHVlIiwiX3JlZjE0IiwiX3RoaXMxMCIsIl90aGlzMTAkcHJvZHVjdE9wdGlvbiIsIl9yZWYxNSIsImN1c3RvbUZpZWxkTWF0Y2hUb29sdGlwIiwiX3JlZjE2IiwiX3RoaXMxMSIsIl9tJDEkc3BsaXQkbWFwIiwidG9vbHRpcCIsInZhbHVlVG9vbHRpcHMiLCJfcmVmMTciLCJfcmVmMTgiLCJfcmVmMTkiLCJfdGhpczEyIiwiX20kMSRzcGxpdCRtYXAyIiwiaGVhZGluZyIsIl9yZWYyMCIsIl9yZWYyMSIsIl9yZWYyMiIsIl9rdiRzcGxpdCRtYXAiLCJ2YWx1ZUxhYmVsIiwiX29wdGlvbiR2YWx1ZXMkZmluZCIsIl9yZWYyMyIsImZldGNoU2V0dGluZ3MiLCJfZmV0Y2hTZXR0aW5ncyIsImN1cnJlbmN5Q29kZSIsImFjdGl2ZV9jdXJyZW5jeV9jb2RlIiwiZGVmYXVsdEN1cnJlbmN5Q29kZSIsImRlZmF1bHRfY3VycmVuY3lfY29kZSIsInNldHRpbmdzIiwiZmV0Y2hPcHRpb25QcmljZXMiLCJfZmV0Y2hPcHRpb25QcmljZXMiLCJfY2FsbGVlNCIsInNob3dPcHRpb25zIiwic2VsZWN0ZWRPcHRpb25WYWx1ZUlkcyIsImNvbWJvcyIsImNvbWJvc01ldGEiLCJ2YXJpYW50SWRzIiwic2VsZWN0ZWRWYXJpYW50VmFsdWVJZHMiLCJ2YXJpYW50QmFzZWxpbmVJbmRleGVzIiwiY2FuZGlkYXRlcyIsInByb2R1Y3RzIiwicHJldiIsInZhcmlhbnRCYXNlbGluZXMiLCJzZWxlY3Rpb25zIiwiX2NvbnRleHQ0IiwiX3JlZjI0Iiwib3B0aW9uRW50aXR5SWQiLCJ2YWx1ZUVudGl0eUlkIiwiX3JlZjI1IiwiU2V0IiwiX3JlZjI2IiwiaGFzIiwiaXNWYXJpYW50Iiwib3RoZXJWYXJpYW50cyIsIl9yZWYyNyIsImNvbWJvIiwibWV0YSIsIl9yZWYyOCIsImZldGNoT3B0aW9uUHJpY2VzQmF0Y2giLCJfcmVmMjkiLCJCb29sZWFuIiwic2VsZWN0aW9uIiwiYmFzZSIsInByaWNlc1dpdGhUYXgiLCJfc2VsZWN0aW9uJHByaWNlc1dpdGgiLCJfYmFzZSRwcmljZXNXaXRoVGF4IiwiX3NlbGVjdGlvbiRwcmljZXNXaXRoMiIsIl9iYXNlJHByaWNlc1dpdGhUYXgyIiwibm9uU2FsZVByaWNlV2l0aFRheCIsImJhc2VQcmljZSIsImFkanVzdGVkUHJpY2VzV2l0aFRheCIsIm5vblNhbGVQcmljZVZhbHVlIiwicHJpY2VzV2l0aG91dFRheCIsIl9zZWxlY3Rpb24kcHJpY2VzV2l0aDMiLCJfYmFzZSRwcmljZXNXaXRob3V0VGEiLCJfc2VsZWN0aW9uJHByaWNlc1dpdGg0IiwiX2Jhc2UkcHJpY2VzV2l0aG91dFRhMiIsIm5vblNhbGVQcmljZVdpdGhvdXRUYXgiLCJhZGp1c3RlZFByaWNlc1dpdGhvdXRUYXgiLCJfeDYiLCJfeDciLCJmZXRjaE9wdGlvblByaWNlIiwiX2ZldGNoT3B0aW9uUHJpY2UiLCJfY2FsbGVlNSIsIm9wdGlvblZhbHVlSWRzIiwiX3lpZWxkJHRoaXMkZmV0Y2hPcHRpIiwiX2NvbnRleHQ1IiwiX3g4IiwiX2ZldGNoT3B0aW9uUHJpY2VzQmF0Y2giLCJfY2FsbGVlNyIsIl90aGlzMTMiLCJCQVRDSF9DSFVOS19TSVpFIiwiY2FjaGVLZXlzIiwidW5jYWNoZWRJbmRleGVzIiwiY2h1bmtzIiwiX2NvbnRleHQ3IiwiY2h1bmtJbmRleGVzIiwiX2NhbGxlZTYiLCJ2YXJpYWJsZURlZnMiLCJhbGlhc0ZpZWxkcyIsIl90MiIsIl9jb250ZXh0NiIsIl9yZXNwJGRhdGEiLCJfeDkiLCJfdGhpczE0IiwiX3JlZjMxIiwiX3JlZjMxJCIsIiRsYWJlbCIsImFmdGVyIiwicHJlcGVuZCIsIl9yZWYzMiIsInZhbHVlVG9vbHRpcCIsIiR2YWx1ZSIsIl9yZWYzMyIsIl9yZWYzNCIsIl9yZWYzNSIsInZhbHVlVG9vbHRpcEhlYWRpbmciLCIkdG9vbHRpcEhlYWRpbmciLCJfdGhpczE1IiwiYmF0dGVyeVRvb2x0aXAiLCJtYXN0ZXJPcHRpb25Ub29sdGlwcyIsIkJhdHRlcnkiLCJCYXR0ZXJpZXMiLCJDb21tdW5pY2F0aW9ucyIsIm1hc3Rlck5hbWUiLCJrZXlzIiwibWFzdGVyIiwicmVzb2x2ZWQiLCJfcmVmMzYiLCJfdGhpczE2IiwiX2luZGV4Iiwib3B0aW9uSWRzIiwiX3JlZjM3Iiwic2hvd0lubGluZU9wdGlvblRvb2x0aXBzIiwiX3RoaXMxNyIsInByZWZpeCIsIm1hc3RlclRvb2x0aXBzIiwiTWVtb3J5IiwicmVzb2x2ZWRUb29sdGlwcyIsIl9yZWYzOCIsInN0YXJ0c1dpdGgiLCJzcGVjTmFtZSIsIl9yZWYzOSIsInRvb2x0aXBUZXh0IiwiJGRkIiwiX3RoaXMxOCIsIl9yZWY0MCIsIl9yZWY0MCQiLCJfcmVmNDAkJHZhbHVlVG9vbHRpcHMiLCJfcmVmNDEiLCIkbGFiZWxUZXh0IiwiX3JlZjQyIiwiX3JlZjQzIiwic2hvd25PcHRpb25zIiwiX3JlZjQ0IiwiZGVmYXVsdE9wdGlvbnMiLCJfcmVmNDUiLCJwcmVmaWxsIiwic2VsZWN0ZWRfZGF0ZSIsImRheSIsIm1vbnRoIiwieWVhciIsIl9yZWY0NiIsInNlbGVjdGVkIiwiY2hlY2tib3hPcHRpb25zIiwiX3JlZjQ3Iiwibm9WYWx1ZSIsImZpbGVPcHRpb25zIiwiX3JlZjQ4IiwicGFydGlhbCIsImRhdGVPcHRpb25zIiwiX3JlZjQ5IiwiZHJvcGRvd25PcHRpb25zIiwiX3JlZjUwIiwidGV4dE9wdGlvbnMiLCJfcmVmNTEiLCJfcmVmNTIiLCJfdmFsdWVzJGZpbmQiLCJfcmVmNTMiLCJfcmVmNTQiLCJjaGVja2VkIiwiX3JlZjU1IiwicGFyYW1zIiwicHJlbG9hZGVyIiwicHJpY2VIdG1sIiwicHJpY2VUZXh0Iiwic3VidG90YWxIdG1sIiwiJHByaWNlIiwiJG9sZCIsIiRwbGFjZWhvbGRlciIsIl90aGlzJHByb2R1Y3RPcHRpb25zIiwiX3RoaXMxOSIsIl9yZWY1NiIsIl9zaG93T3B0aW9uUHJpY2VzIiwiX2NhbGxlZTgiLCJpZ25vcmVVcGRhdGVTdWJ0b3RhbCIsIl90aGlzMjAiLCJfeWllbGQkUHJvbWlzZSRhbGwiLCJfeWllbGQkUHJvbWlzZSRhbGwkIiwic2hvd1ByaWNlIiwiX2NvbnRleHQ4IiwiX2lkIiwiX3JlZjU3IiwiX2FycmF5TGlrZVRvQXJyYXkiLCJhYnMiLCJfcmVmNTgiLCJfYWRqdXN0ZWRQcmljZXNXaXRoVGEiLCJfYWRqdXN0ZWRQcmljZXNXaXRoVGEyIiwiX2FkanVzdGVkUHJpY2VzV2l0aG91IiwiX2FkanVzdGVkUHJpY2VzV2l0aG91MiIsInRheCIsInBkcCIsInByaWNlV2l0aFRheFZhbHVlIiwicHJpY2VXaXRoVGF4Iiwibm9uU2FsZVByaWNlV2l0aFRheFZhbHVlIiwicHJpY2VXaXRob3V0VGF4VmFsdWUiLCJwcmljZVdpdGhvdXRUYXgiLCJub25TYWxlUHJpY2VXaXRob3V0VGF4VmFsdWUiLCJfbm9uZVNhbGVzJG9wdGlvbklkIiwibm9uU2FsZSIsIl9hZGp1c3RlZFByaWNlc1dpdGhvdTMiLCJfYWRqdXN0ZWRQcmljZXNXaXRoVGEzIiwiZXhjaGFuZ2VkTm9uU2FsZSIsImV4Y2hhbmdlUmF0ZSIsInByaWNlVmFsdWUiLCJwcmljZVNlbGVjdG9yIiwic2hvd09wdGlvblN1YnRvdGFsIiwiX3gwIiwiX3gxIiwiX3gxMCIsIl94MTEiLCJfeDEyIiwiX3gxMyIsIl9wcm9kdWN0JHByaWNlc1dpdGhUYSIsIl9wcm9kdWN0JHByaWNlc1dpdGhvdSIsInR4dFN1YnRvdGFsIiwidHh0UmV2aWV3U2VsZWN0aW9ucyIsIm9wdGlvbnMiLCIkc3VidG90YWwiLCJfb3B0aW9uJHZhbHVlcyIsIl8kbW9kaWZpZXJzTW9kYWxPcHRpbyIsImRheVN0ciIsIm1vbnRoU3RyIiwieWVhclN0ciIsIkRhdGUiLCJ0b0xvY2FsZURhdGVTdHJpbmciLCJ2YWx1ZVN0ciIsIl9yZWY1OSIsIm9wdGlvbkVsUHJpY2VIdG1sIiwic3VtbWFyeUh0bWwiLCJwYXJzZURhdGVUaW1lU3RyaW5nIiwic3RyIiwicmVnZXgiLCJzaG9ydE1vbnRoIiwic2hvcnREYXkiLCJob3VyIiwibWludXRlIiwic2Vjb25kIiwic2hvcnRIb3VyIiwic2hvcnRNaW51dGUiLCJzaW5nbGVUaW1lQ29tcG9uZW50IiwidHpTaWduIiwidHpIb3VyT2Zmc2V0IiwidHpNaW51dGVPZmZzZXQiLCJwYXJzZUludCIsInNpZ24iLCJ0ekhvdXIiLCJ0ek1pbnV0ZSIsInRpbWV6b25lIiwicGFyc2VDb3VudGRvd25EYXRlIiwicGFyc2VkRGF0ZSIsIm5vdyIsImdldEZ1bGxZZWFyIiwiZ2V0TW9udGgiLCJnZXREYXRlIiwiaCIsIm1pbiIsInNlYyIsImRhdGUiLCJ1dGNNaWxsaXMiLCJVVEMiLCJzZXRGdWxsWWVhciIsInNldE1vbnRoIiwic2V0RGF0ZSIsInNldEhvdXJzIiwic2V0TWludXRlcyIsInNldFNlY29uZHMiLCJlbGVtZW50cyIsInRpbWVyIiwib2JzZXJ2ZXIiLCJkYXRlRGF0YU5hbWUiLCJpblZpZXdwb3J0RGF0YU5hbWUiLCJ0cmFuc2xhdGlvbnNEYXRhTmFtZSIsInNlbGVjdG9ycyIsImVuZExhYmVsIiwiZGF5VmFsdWUiLCJkYXlMYWJlbCIsImhvdXJWYWx1ZSIsImhvdXJMYWJlbCIsIm1pbnV0ZVZhbHVlIiwibWludXRlTGFiZWwiLCJzZWNvbmRWYWx1ZSIsInNlY29uZExhYmVsIiwidGVtcGxhdGUiLCJoaWRlQ2xhc3MiLCJzYWxlRW5kQ2xhc3MiLCJhY3RpdmVDbGFzcyIsInRyYW5zbGF0aW9ucyIsImRheXMiLCJob3VycyIsIm1pbnV0ZXMiLCJzZWNvbmRzIiwianNvbiIsInRyYW5zIiwiX3RyYW5zIiwic2hvcnRLZXkiLCJ2YWxpZERhdGUiLCJvYnNlcnZlIiwic3RhcnQiLCJJbnRlcnNlY3Rpb25PYnNlcnZlciIsImVudHJ5IiwiaXNJbnRlcnNlY3RpbmciLCJyb290IiwidGhyZXNob2xkIiwidW5vYnNlcnZlIiwiaXNWaXNpYmxlSW5WaWV3cG9ydCIsInNpemUiLCJydW4iLCJzdG9wIiwiZGlzY29ubmVjdCIsImJvZHkiLCJjb250YWlucyIsImRpZmYiLCJmbG9vciIsIiRlbmRMYWJlbCIsIiRkYXkiLCIkZGF5VmFsdWUiLCIkZGF5TGFiZWwiLCIkaG91ciIsIiRob3VyVmFsdWUiLCIkaG91ckxhYmVsIiwiJG1pbnV0ZSIsIiRtaW51dGVWYWx1ZSIsIiRtaW51dGVMYWJlbCIsIiRzZWNvbmQiLCIkc2Vjb25kVmFsdWUiLCIkc2Vjb25kTGFiZWwiLCJ0b2dnbGVDbGFzcyIsImFyaWFLZXlDb2RlcyIsIlJFVFVSTiIsIlNQQUNFIiwiTEVGVCIsIlVQIiwiUklHSFQiLCJET1dOIiwic2V0Q2hlY2tlZFJhZGlvSXRlbSIsIml0ZW1Db2xsZWN0aW9uIiwiaXRlbUlkeCIsImlkeCIsIml0ZW0iLCIkaXRlbSIsImNhbGN1bGF0ZVRhcmdldEl0ZW1Qb3NpdGlvbiIsImxhc3RJdGVtSWR4IiwiY3VycmVudElkeCIsImhhbmRsZUl0ZW1LZXlEb3duIiwia2V5Q29kZSIsImxhc3RDb2xsZWN0aW9uSXRlbUlkeCIsInN0b3BQcm9wYWdhdGlvbiIsInByZXZJdGVtSWR4IiwibmV4dEl0ZW1JZHgiLCIkY29udGFpbmVyIiwiaXRlbVNlbGVjdG9yIiwiJGl0ZW1Db2xsZWN0aW9uIiwiaW5pdFJhZGlvT3B0aW9ucyIsIm9wdGlvbnNUeXBlc01hcCIsIklOUFVUX0ZJTEUiLCJJTlBVVF9URVhUIiwiSU5QVVRfTlVNQkVSIiwiSU5QVVRfQ0hFQ0tCT1giLCJURVhUQVJFQSIsIkRBVEUiLCJTRVRfU0VMRUNUIiwiU0VUX1JFQ1RBTkdMRSIsIlNFVF9SQURJTyIsIlNXQVRDSCIsIlBST0RVQ1RfTElTVCIsIm9wdGlvbkNoYW5nZURlY29yYXRvciIsImFyZURlZmF1bHRPcHRpb25zU2V0IiwiYXR0cmlidXRlc0RhdGEiLCJhdHRyaWJ1dGVzQ29udGVudCIsImNvbnRlbnQiLCJ1cGRhdGVQcm9kdWN0QXR0cmlidXRlcyIsIlByb2R1Y3REZXRhaWxzQmFzZSIsImluaXRSYWRpb0F0dHJpYnV0ZXMiLCJnZXRUYWJSZXF1ZXN0cyIsIl9fIiwiX21ha2VQcm9kdWN0VmFyaWFudEFjY2Vzc2libGUiLCJ2YXJpYW50RG9tTm9kZSIsInZhcmlhbnRUeXBlIiwicmFkaW8iLCIkcmFkaW8iLCJvdXRfb2Zfc3RvY2tfYmVoYXZpb3IiLCJpblN0b2NrSWRzIiwiaW5fc3RvY2tfYXR0cmlidXRlcyIsIm91dE9mU3RvY2tEZWZhdWx0TWVzc2FnZSIsIm91dE9mU3RvY2tNZXNzYWdlIiwib3V0X29mX3N0b2NrX21lc3NhZ2UiLCJhdHRyaWJ1dGUiLCIkYXR0cmlidXRlIiwiYXR0cklkIiwiZW5hYmxlQXR0cmlidXRlIiwiZGlzYWJsZUF0dHJpYnV0ZSIsImxvY2F0aW9uIiwiaGFzaCIsIiRhY3RpdmVUYWIiLCIkdGFiQ29udGVudCIsInJycFdpdGhUYXgiLCJycnBXaXRob3V0VGF4Iiwibm9uU2FsZVdpdGhUYXgiLCJub25TYWxlV2l0aG91dFRheCIsInByaWNlU2F2ZWQiLCJwcmljZU5vd0xhYmVsIiwicHJpY2VMYWJlbCIsIiR3ZWlnaHQiLCIkaW5jcmVtZW50cyIsIiRhZGRUb0NhcnQiLCIkYWRkVG9DYXJ0Rm9ybSIsIiR3aXNobGlzdFZhcmlhdGlvbiIsInN0b2NrIiwiJGlucHV0Iiwic2t1IiwidXBjIiwicXVhbnRpdHkiLCIkYnVsa1ByaWNpbmciLCIkd2FsbGV0QnV0dG9ucyIsImNsZWFyUHJpY2luZ05vdEZvdW5kIiwidmlld01vZGVsIiwibWVzc2FnZSIsInN0b2NrX21lc3NhZ2UiLCJwdXJjaGFzaW5nX21lc3NhZ2UiLCJzaG93TWVzc2FnZUJveCIsInVwZGF0ZVByaWNlVmlldyIsIndlaWdodCIsInZhcmlhbnRJZCIsInVwZGF0ZVdhbGxldEJ1dHRvbnNWaWV3IiwiYnVsa19kaXNjb3VudF9yYXRlcyIsImFkZFRvQ2FydFdyYXBwZXIiLCJ1cGRhdGVkUHJpY2UiLCJwcmljZV9yYW5nZSIsIm1heCIsInNhdmVkIiwiJG1lc3NhZ2VCb3giLCJpc1ZhbGlkRm9ybSIsInRvZ2dsZVdhbGxldEJ1dHRvbnNWaXNpYmlsaXR5Iiwic2hvdWxkU2hvdyIsImdldEF0dHJpYnV0ZVR5cGUiLCJlbmFibGVTZWxlY3RPcHRpb25BdHRyaWJ1dGUiLCJkaXNhYmxlU2VsZWN0T3B0aW9uQXR0cmlidXRlIiwiJHBhcmVudCIsInBhcmVudCIsInRvZ2dsZU9wdGlvbiIsInNlbGVjdGVkSW5kZXgiLCJtb2RhbEZhY3RvcnkiLCJub2QiLCJhbm5vdW5jZUlucHV0RXJyb3JNZXNzYWdlIiwiZm9ybXMiLCJub3JtYWxpemVGb3JtRGF0YSIsImNvbnZlcnRJbnRvQXJyYXkiLCJiYW5uZXJVdGlscyIsImN1cnJlbmN5U2VsZWN0b3IiLCJfUHJvZHVjdERldGFpbHNCYXNlIiwicHJvZHVjdEF0dHJpYnV0ZXNEYXRhIiwibGlzdGVuUXVhbnRpdHlDaGFuZ2UiLCIkc3dhdGNoT3B0aW9uTWVzc2FnZSIsInN3YXRjaEluaXRNZXNzYWdlU3RvcmFnZSIsInN3YXRjaEdyb3VwSWRMaXN0IiwiZ3JvdXAiLCJzdG9yZUluaXRNZXNzYWdlc0ZvclN3YXRjaGVzIiwidXBkYXRlRGF0ZVNlbGVjdG9yIiwidXBkYXRlUHJvZHVjdERldGFpbHNEYXRhIiwiYWRkVG9DYXJ0VmFsaWRhdG9yIiwic3VibWl0IiwidGFwIiwiJHByb2R1Y3RPcHRpb25zRWxlbWVudCIsImhhc09wdGlvbnMiLCJoYXNEZWZhdWx0T3B0aW9ucyIsIiRwcm9kdWN0U3dhdGNoR3JvdXAiLCIkcHJvZHVjdFN3YXRjaExhYmVscyIsInBsYWNlU3dhdGNoTGFiZWxJbWFnZSIsIiRvcHRpb25JbWFnZSIsIm9wdGlvbkltYWdlV2lkdGgiLCJvdXRlcldpZHRoIiwiZXh0ZW5kZWRPcHRpb25JbWFnZU9mZnNldExlZnQiLCJfbGFiZWwkZ2V0Qm91bmRpbmdDbGkiLCJnZXRCb3VuZGluZ0NsaWVudFJlY3QiLCJyaWdodCIsImVtcHR5U3BhY2VUb1NjcmVlblJpZ2h0Qm9yZGVyIiwic2NyZWVuIiwic2hpZnRWYWx1ZSIsInJlZ2lzdGVyQWRkVG9DYXJ0VmFsaWRhdGlvbiIsInNob3dTd2F0Y2hOYW1lcyIsInN3YXRjaEdyb3VwRWxlbWVudCIsInBhcmVudE5vZGUiLCJzaG93U3dhdGNoTmFtZU9uT3B0aW9uIiwiZWxlbWVudCIsInByb2R1Y3RPcHRpb25zQ2hhbmdlZCIsInNldFByb2R1Y3RWYXJpYW50IiwicGVyZm9ybUNoZWNrIiwiYXJlQWxsIiwiX2lzRW1wdHkiLCIkcHJvZHVjdElkIiwib3B0aW9uQ2hhbmdlQ2FsbGJhY2siLCJwcm9kdWN0QXR0cmlidXRlcyIsIm9wdGlvbkNoYW5nZSIsInNlcmlhbGl6ZSIsImRpc3BhdGNoUHJvZHVjdEJhbm5lckV2ZW50IiwidmFsaWRhdGUiLCJjYiIsIm51bWJlcnNPbmx5IiwiZXJyb3JNZXNzYWdlIiwicHJvZHVjdFF1YW50aXR5RXJyb3JNZXNzYWdlIiwic3dhdGNoR3JvdXBJZCIsInVuc2F0aXNmaWVkUmVxdWlyZWRGaWVsZHMiLCJvcHRpb25MYWJlbCIsImNoaWxkcmVuIiwib3B0aW9uVGl0bGUiLCJpc1NhdGlzZmllZCIsInF1ZXJ5U2VsZWN0b3JBbGwiLCJkYXRlU3RyaW5nIiwieCIsImdldFNlbGVjdGVkT3B0aW9uTGFiZWwiLCJwcm9kdWN0VmFyaWFudHNsaXN0IiwibWF0Y2hMYWJlbEZvckNoZWNrZWRJbnB1dCIsImlucHQiLCJkYXRhc2V0IiwicHJvZHVjdEF0dHJpYnV0ZVZhbHVlIiwibGFiZWxzIiwicHJvZHVjdFZhcmlhbnQiLCJ2aWV3IiwicHJvZHVjdE5hbWUiLCJjYXJkIiwid2FzUmVxdWlyZWQiLCJpc1J1bm5pbmdJbklmcmFtZSIsInNlbGYiLCJ0b3AiLCIkY2hhbmdlZE9wdGlvbiIsInBhcmVudHMiLCJwcm9kdWN0QXR0cmlidXRlc0NvbnRlbnQiLCIkY29udGV4dCIsImRpc3BhdGNoRXZlbnQiLCJDdXN0b21FdmVudCIsImJ1YmJsZXMiLCJkZXRhaWwiLCIkc3dhdGNoIiwiJHN3YXRjaEdyb3VwIiwic3dhdGNoTmFtZSIsImFjdGl2ZVN3YXRjaEdyb3VwSWQiLCIkZWxlbWVudCIsInJvbGVUeXBlIiwiYXJpYUxpdmVTdGF0dXMiLCJyb2xlIiwiX2lzUGxhaW5PYmplY3QiLCJzZXRBbHRlcm5hdGVJbWFnZSIsInJlc3RvcmVJbWFnZSIsIiR0YXJnZXQiLCJxdWFudGl0eU1pbiIsInF1YW50aXR5TWF4IiwidmFsaWRhdGVJbmNyZWFzZUFnYWluc3RNYXhCb3VuZGFyeSIsInZhbGlkYXRlRGVjcmVhc2VBZ2FpbnN0TWluQm91bmRhcnkiLCJ3aGljaCIsIiRhZGRUb0NhcnRCdG4iLCJpdGVtQWRkIiwiY2FydF9pZCIsIm9wZW4iLCJBcHBsZVBheVNlc3Npb24iLCIkbW9kYWwiLCJjYXJ0X2l0ZW0iLCJyZWRpcmVjdFRvIiwiY2FydF91cmwiLCJ1cmxzIiwiZ2V0Q2FydENvbnRlbnQiLCJjYXJ0SXRlbUlkIiwib25Db21wbGV0ZSIsInN1Z2dlc3QiLCJjb25maWciLCJzdWdnZXN0aW9ucyIsImdldENvbnRlbnQiLCJpZnJhbWVTZGsiLCJtb2RhbCIsInVwZGF0ZUNvbnRlbnQiLCIkY2FydFF1YW50aXR5IiwiJGNvbnRlbnQiLCIkY2FydENvdW50ZXIiLCIkcHJvbW90aW9uQmFubmVyIiwiJGJhY2tUb1Nob3BwcGluZ0J0biIsIiRtb2RhbENsb3NlQnRuIiwiYmFubmVyVXBkYXRlSGFuZGxlciIsIiRwcm9kdWN0Q29udGFpbmVyIiwicmVsb2FkIiwiZm9ybURhdGFJdGVtcyIsInNlcmlhbGl6ZUFycmF5IiwicHJvZHVjdERldGFpbHMiLCJmb3JtRGF0YUl0ZW0iLCJwcm9kdWN0T3B0aW9uIiwib3B0aW9uVmFsdWUiLCJvcHRpb25TZWxlY3Rpb25zIiwic2NvcGUiLCJ1cGRhdGVEYXlzIiwiZGF0ZU9wdGlvbiIsIm1vbnRoU2VsZWN0b3IiLCJkYXlTZWxlY3RvciIsInllYXJTZWxlY3RvciIsImRheXNJbk1vbnRoIiwiaXNOYU4iLCJPcHRpb24iLCJmaWx0ZXJFbXB0eVZhbHVlc0Zyb21Gb3JtIiwicmVzIiwiX3N0ZXAkdmFsdWUiLCJmaWx0ZXJFbXB0eUZpbGVzRnJvbUZvcm0iLCJfaXRlcmF0b3IyIiwiX3N0ZXAyIiwiX3N0ZXAyJHZhbHVlIiwiZXZ0IiwiYW1vdW50IiwiZG9jdW1lbnRNb2RlIiwiY29sbGVjdGlvbiIsIiRtYWluSW1hZ2VOZXN0ZWQiLCIkc2VsZWN0YWJsZUltYWdlcyIsInNldEltYWdlWm9vbSIsImltZ09iaiIsInNhdmVkSW1hZ2UiLCIkc2VsZWN0ZWRUaHVtYiIsInNlbGVjdE5ld0ltYWdlIiwibWFpbkltYWdlQWx0IiwiYWx0Il0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=