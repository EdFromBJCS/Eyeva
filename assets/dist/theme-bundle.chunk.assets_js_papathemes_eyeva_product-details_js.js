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
        tooltip: "If you would like to learn more about warranty coverage and exclusions, visit <a href='https://www.durabook.com/us/accidental-damage-warranty/' target='_blank'>Durabook's warranty page</a> to learn more. "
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidGhlbWUtYnVuZGxlLmNodW5rLmFzc2V0c19qc19wYXBhdGhlbWVzX2V5ZXZhX3Byb2R1Y3QtZGV0YWlsc19qcy5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7MEJBQ0EsdUtBQUFBLENBQUEsRUFBQUMsQ0FBQSxFQUFBQyxDQUFBLHdCQUFBQyxNQUFBLEdBQUFBLE1BQUEsT0FBQUMsQ0FBQSxHQUFBRixDQUFBLENBQUFHLFFBQUEsa0JBQUFDLENBQUEsR0FBQUosQ0FBQSxDQUFBSyxXQUFBLDhCQUFBQyxFQUFBTixDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLFFBQUFDLENBQUEsR0FBQUwsQ0FBQSxJQUFBQSxDQUFBLENBQUFNLFNBQUEsWUFBQUMsU0FBQSxHQUFBUCxDQUFBLEdBQUFPLFNBQUEsRUFBQUMsQ0FBQSxHQUFBQyxNQUFBLENBQUFDLE1BQUEsQ0FBQUwsQ0FBQSxDQUFBQyxTQUFBLFVBQUFLLG1CQUFBLENBQUFILENBQUEsdUJBQUFWLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLFFBQUFFLENBQUEsRUFBQUMsQ0FBQSxFQUFBRyxDQUFBLEVBQUFJLENBQUEsTUFBQUMsQ0FBQSxHQUFBWCxDQUFBLFFBQUFZLENBQUEsT0FBQUMsQ0FBQSxLQUFBRixDQUFBLEtBQUFiLENBQUEsS0FBQWdCLENBQUEsRUFBQXBCLENBQUEsRUFBQXFCLENBQUEsRUFBQUMsQ0FBQSxFQUFBTixDQUFBLEVBQUFNLENBQUEsQ0FBQUMsSUFBQSxDQUFBdkIsQ0FBQSxNQUFBc0IsQ0FBQSxXQUFBQSxFQUFBckIsQ0FBQSxFQUFBQyxDQUFBLFdBQUFNLENBQUEsR0FBQVAsQ0FBQSxFQUFBUSxDQUFBLE1BQUFHLENBQUEsR0FBQVosQ0FBQSxFQUFBbUIsQ0FBQSxDQUFBZixDQUFBLEdBQUFGLENBQUEsRUFBQW1CLENBQUEsZ0JBQUFDLEVBQUFwQixDQUFBLEVBQUFFLENBQUEsU0FBQUssQ0FBQSxHQUFBUCxDQUFBLEVBQUFVLENBQUEsR0FBQVIsQ0FBQSxFQUFBSCxDQUFBLE9BQUFpQixDQUFBLElBQUFGLENBQUEsS0FBQVYsQ0FBQSxJQUFBTCxDQUFBLEdBQUFnQixDQUFBLENBQUFPLE1BQUEsRUFBQXZCLENBQUEsVUFBQUssQ0FBQSxFQUFBRSxDQUFBLEdBQUFTLENBQUEsQ0FBQWhCLENBQUEsR0FBQXFCLENBQUEsR0FBQUgsQ0FBQSxDQUFBRixDQUFBLEVBQUFRLENBQUEsR0FBQWpCLENBQUEsS0FBQU4sQ0FBQSxRQUFBSSxDQUFBLEdBQUFtQixDQUFBLEtBQUFyQixDQUFBLE1BQUFRLENBQUEsR0FBQUosQ0FBQSxFQUFBQyxDQUFBLEdBQUFELENBQUEsWUFBQUMsQ0FBQSxXQUFBRCxDQUFBLE1BQUFBLENBQUEsTUFBQVIsQ0FBQSxJQUFBUSxDQUFBLE9BQUFjLENBQUEsTUFBQWhCLENBQUEsR0FBQUosQ0FBQSxRQUFBb0IsQ0FBQSxHQUFBZCxDQUFBLFFBQUFDLENBQUEsTUFBQVUsQ0FBQSxDQUFBQyxDQUFBLEdBQUFoQixDQUFBLEVBQUFlLENBQUEsQ0FBQWYsQ0FBQSxHQUFBSSxDQUFBLE9BQUFjLENBQUEsR0FBQUcsQ0FBQSxLQUFBbkIsQ0FBQSxHQUFBSixDQUFBLFFBQUFNLENBQUEsTUFBQUosQ0FBQSxJQUFBQSxDQUFBLEdBQUFxQixDQUFBLE1BQUFqQixDQUFBLE1BQUFOLENBQUEsRUFBQU0sQ0FBQSxNQUFBSixDQUFBLEVBQUFlLENBQUEsQ0FBQWYsQ0FBQSxHQUFBcUIsQ0FBQSxFQUFBaEIsQ0FBQSxjQUFBSCxDQUFBLElBQUFKLENBQUEsYUFBQW1CLENBQUEsUUFBQUgsQ0FBQSxPQUFBZCxDQUFBLHFCQUFBRSxDQUFBLEVBQUFXLENBQUEsRUFBQVEsQ0FBQSxRQUFBVCxDQUFBLFlBQUFVLFNBQUEsdUNBQUFSLENBQUEsVUFBQUQsQ0FBQSxJQUFBSyxDQUFBLENBQUFMLENBQUEsRUFBQVEsQ0FBQSxHQUFBaEIsQ0FBQSxHQUFBUSxDQUFBLEVBQUFMLENBQUEsR0FBQWEsQ0FBQSxHQUFBeEIsQ0FBQSxHQUFBUSxDQUFBLE9BQUFULENBQUEsR0FBQVksQ0FBQSxNQUFBTSxDQUFBLEtBQUFWLENBQUEsS0FBQUMsQ0FBQSxHQUFBQSxDQUFBLFFBQUFBLENBQUEsU0FBQVUsQ0FBQSxDQUFBZixDQUFBLFFBQUFrQixDQUFBLENBQUFiLENBQUEsRUFBQUcsQ0FBQSxLQUFBTyxDQUFBLENBQUFmLENBQUEsR0FBQVEsQ0FBQSxHQUFBTyxDQUFBLENBQUFDLENBQUEsR0FBQVIsQ0FBQSxhQUFBSSxDQUFBLE1BQUFSLENBQUEsUUFBQUMsQ0FBQSxLQUFBSCxDQUFBLFlBQUFMLENBQUEsR0FBQU8sQ0FBQSxDQUFBRixDQUFBLFdBQUFMLENBQUEsR0FBQUEsQ0FBQSxDQUFBMEIsSUFBQSxDQUFBbkIsQ0FBQSxFQUFBSSxDQUFBLFVBQUFjLFNBQUEsMkNBQUF6QixDQUFBLENBQUEyQixJQUFBLFNBQUEzQixDQUFBLEVBQUFXLENBQUEsR0FBQVgsQ0FBQSxDQUFBNEIsS0FBQSxFQUFBcEIsQ0FBQSxTQUFBQSxDQUFBLG9CQUFBQSxDQUFBLEtBQUFSLENBQUEsR0FBQU8sQ0FBQSxlQUFBUCxDQUFBLENBQUEwQixJQUFBLENBQUFuQixDQUFBLEdBQUFDLENBQUEsU0FBQUcsQ0FBQSxHQUFBYyxTQUFBLHVDQUFBcEIsQ0FBQSxnQkFBQUcsQ0FBQSxPQUFBRCxDQUFBLEdBQUFSLENBQUEsY0FBQUMsQ0FBQSxJQUFBaUIsQ0FBQSxHQUFBQyxDQUFBLENBQUFmLENBQUEsUUFBQVEsQ0FBQSxHQUFBVixDQUFBLENBQUF5QixJQUFBLENBQUF2QixDQUFBLEVBQUFlLENBQUEsT0FBQUUsQ0FBQSxrQkFBQXBCLENBQUEsSUFBQU8sQ0FBQSxHQUFBUixDQUFBLEVBQUFTLENBQUEsTUFBQUcsQ0FBQSxHQUFBWCxDQUFBLGNBQUFlLENBQUEsbUJBQUFhLEtBQUEsRUFBQTVCLENBQUEsRUFBQTJCLElBQUEsRUFBQVYsQ0FBQSxTQUFBaEIsQ0FBQSxFQUFBSSxDQUFBLEVBQUFFLENBQUEsUUFBQUksQ0FBQSxRQUFBUyxDQUFBLGdCQUFBVixVQUFBLGNBQUFtQixrQkFBQSxjQUFBQywyQkFBQSxLQUFBOUIsQ0FBQSxHQUFBWSxNQUFBLENBQUFtQixjQUFBLE1BQUF2QixDQUFBLE1BQUFMLENBQUEsSUFBQUgsQ0FBQSxDQUFBQSxDQUFBLElBQUFHLENBQUEsU0FBQVcsbUJBQUEsQ0FBQWQsQ0FBQSxPQUFBRyxDQUFBLGlDQUFBSCxDQUFBLEdBQUFXLENBQUEsR0FBQW1CLDBCQUFBLENBQUFyQixTQUFBLEdBQUFDLFNBQUEsQ0FBQUQsU0FBQSxHQUFBRyxNQUFBLENBQUFDLE1BQUEsQ0FBQUwsQ0FBQSxZQUFBTyxFQUFBaEIsQ0FBQSxXQUFBYSxNQUFBLENBQUFvQixjQUFBLEdBQUFwQixNQUFBLENBQUFvQixjQUFBLENBQUFqQyxDQUFBLEVBQUErQiwwQkFBQSxLQUFBL0IsQ0FBQSxDQUFBa0MsU0FBQSxHQUFBSCwwQkFBQSxFQUFBaEIsbUJBQUEsQ0FBQWYsQ0FBQSxFQUFBTSxDQUFBLHlCQUFBTixDQUFBLENBQUFVLFNBQUEsR0FBQUcsTUFBQSxDQUFBQyxNQUFBLENBQUFGLENBQUEsR0FBQVosQ0FBQSxXQUFBOEIsaUJBQUEsQ0FBQXBCLFNBQUEsR0FBQXFCLDBCQUFBLEVBQUFoQixtQkFBQSxDQUFBSCxDQUFBLGlCQUFBbUIsMEJBQUEsR0FBQWhCLG1CQUFBLENBQUFnQiwwQkFBQSxpQkFBQUQsaUJBQUEsR0FBQUEsaUJBQUEsQ0FBQUssV0FBQSx3QkFBQXBCLG1CQUFBLENBQUFnQiwwQkFBQSxFQUFBekIsQ0FBQSx3QkFBQVMsbUJBQUEsQ0FBQUgsQ0FBQSxHQUFBRyxtQkFBQSxDQUFBSCxDQUFBLEVBQUFOLENBQUEsZ0JBQUFTLG1CQUFBLENBQUFILENBQUEsRUFBQVIsQ0FBQSxpQ0FBQVcsbUJBQUEsQ0FBQUgsQ0FBQSw4REFBQXdCLFlBQUEsWUFBQUEsYUFBQSxhQUFBQyxDQUFBLEVBQUE3QixDQUFBLEVBQUE4QixDQUFBLEVBQUF0QixDQUFBO0FBQUEsU0FBQUQsb0JBQUFmLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLEVBQUFILENBQUEsUUFBQU8sQ0FBQSxHQUFBSyxNQUFBLENBQUEwQixjQUFBLFFBQUEvQixDQUFBLHVCQUFBUixDQUFBLElBQUFRLENBQUEsUUFBQU8sbUJBQUEsWUFBQXlCLG1CQUFBeEMsQ0FBQSxFQUFBRSxDQUFBLEVBQUFFLENBQUEsRUFBQUgsQ0FBQSxhQUFBSyxFQUFBSixDQUFBLEVBQUFFLENBQUEsSUFBQVcsbUJBQUEsQ0FBQWYsQ0FBQSxFQUFBRSxDQUFBLFlBQUFGLENBQUEsZ0JBQUF5QyxPQUFBLENBQUF2QyxDQUFBLEVBQUFFLENBQUEsRUFBQUosQ0FBQSxTQUFBRSxDQUFBLEdBQUFNLENBQUEsR0FBQUEsQ0FBQSxDQUFBUixDQUFBLEVBQUFFLENBQUEsSUFBQTJCLEtBQUEsRUFBQXpCLENBQUEsRUFBQXNDLFVBQUEsR0FBQXpDLENBQUEsRUFBQTBDLFlBQUEsR0FBQTFDLENBQUEsRUFBQTJDLFFBQUEsR0FBQTNDLENBQUEsTUFBQUQsQ0FBQSxDQUFBRSxDQUFBLElBQUFFLENBQUEsSUFBQUUsQ0FBQSxhQUFBQSxDQUFBLGNBQUFBLENBQUEsbUJBQUFTLG1CQUFBLENBQUFmLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLEVBQUFILENBQUE7QUFBQSxTQUFBNEMsbUJBQUF6QyxDQUFBLEVBQUFILENBQUEsRUFBQUQsQ0FBQSxFQUFBRSxDQUFBLEVBQUFJLENBQUEsRUFBQWUsQ0FBQSxFQUFBWixDQUFBLGNBQUFELENBQUEsR0FBQUosQ0FBQSxDQUFBaUIsQ0FBQSxFQUFBWixDQUFBLEdBQUFHLENBQUEsR0FBQUosQ0FBQSxDQUFBcUIsS0FBQSxXQUFBekIsQ0FBQSxnQkFBQUosQ0FBQSxDQUFBSSxDQUFBLEtBQUFJLENBQUEsQ0FBQW9CLElBQUEsR0FBQTNCLENBQUEsQ0FBQVcsQ0FBQSxJQUFBa0MsT0FBQSxDQUFBQyxPQUFBLENBQUFuQyxDQUFBLEVBQUFvQyxJQUFBLENBQUE5QyxDQUFBLEVBQUFJLENBQUE7QUFBQSxTQUFBMkMsa0JBQUE3QyxDQUFBLDZCQUFBSCxDQUFBLFNBQUFELENBQUEsR0FBQWtELFNBQUEsYUFBQUosT0FBQSxXQUFBNUMsQ0FBQSxFQUFBSSxDQUFBLFFBQUFlLENBQUEsR0FBQWpCLENBQUEsQ0FBQStDLEtBQUEsQ0FBQWxELENBQUEsRUFBQUQsQ0FBQSxZQUFBb0QsTUFBQWhELENBQUEsSUFBQXlDLGtCQUFBLENBQUF4QixDQUFBLEVBQUFuQixDQUFBLEVBQUFJLENBQUEsRUFBQThDLEtBQUEsRUFBQUMsTUFBQSxVQUFBakQsQ0FBQSxjQUFBaUQsT0FBQWpELENBQUEsSUFBQXlDLGtCQUFBLENBQUF4QixDQUFBLEVBQUFuQixDQUFBLEVBQUFJLENBQUEsRUFBQThDLEtBQUEsRUFBQUMsTUFBQSxXQUFBakQsQ0FBQSxLQUFBZ0QsS0FBQTtBQUFBLFNBQUFFLGVBQUFyRCxDQUFBLEVBQUFLLENBQUEsSUFBQUwsQ0FBQSxDQUFBUyxTQUFBLEdBQUFHLE1BQUEsQ0FBQUMsTUFBQSxDQUFBUixDQUFBLENBQUFJLFNBQUEsR0FBQVQsQ0FBQSxDQUFBUyxTQUFBLENBQUE2QyxXQUFBLEdBQUF0RCxDQUFBLEVBQUF1RCxlQUFBLENBQUF2RCxDQUFBLEVBQUFLLENBQUE7QUFBQSxTQUFBa0QsZ0JBQUF2RCxDQUFBLEVBQUFELENBQUEsV0FBQXdELGVBQUEsR0FBQTNDLE1BQUEsQ0FBQW9CLGNBQUEsR0FBQXBCLE1BQUEsQ0FBQW9CLGNBQUEsQ0FBQVYsSUFBQSxlQUFBdEIsQ0FBQSxFQUFBRCxDQUFBLFdBQUFDLENBQUEsQ0FBQWlDLFNBQUEsR0FBQWxDLENBQUEsRUFBQUMsQ0FBQSxLQUFBdUQsZUFBQSxDQUFBdkQsQ0FBQSxFQUFBRCxDQUFBO0FBRGtCO0FBQ2M7QUFDYTtBQUNNO0FBQ3FCO0FBRXhFLElBQU02RCxZQUFZLEdBQUcsR0FBRztBQUFDLElBQ25CQyxpQkFBaUI7RUFvR25CO0FBQ0o7QUFDQTtBQUNBO0FBQ0E7RUFDSSxTQUFBQSxrQkFBWUMsWUFBWSxFQUFTQyxRQUFRLEVBQVM7SUFBQSxJQUF0Q0QsWUFBWTtNQUFaQSxZQUFZLEdBQUcsSUFBSTtJQUFBO0lBQUEsSUFBRUMsUUFBUTtNQUFSQSxRQUFRLEdBQUcsSUFBSTtJQUFBO0lBQUEsS0F4R2hEQyxhQUFhO0lBeUdULElBQUksQ0FBQ0YsWUFBWSxHQUFHQSxZQUFZO0lBQ2hDLElBQUksQ0FBQ0MsUUFBUSxHQUFHQSxRQUFRO0lBQ3hCLElBQUksQ0FBQ0UsS0FBSyxHQUFHQyxDQUFDLENBQUMsTUFBTSxDQUFDO0lBRXRCLElBQUlKLFlBQVksSUFBSUMsUUFBUSxFQUFFO01BQzFCLElBQUksQ0FBQ0ksV0FBVyxDQUFDLENBQUM7SUFDdEI7RUFDSjtFQUFDLElBQUFDLE1BQUEsR0FBQVAsaUJBQUEsQ0FBQXBELFNBQUE7RUFBQTJELE1BQUEsQ0FFREMsVUFBVSxHQUFWLFNBQUFBLFVBQVVBLENBQUEsRUFBRztJQUFBLElBQUFDLEtBQUE7SUFDVCxJQUFJLElBQUksQ0FBQ1AsUUFBUSxFQUFFO01BQ2Y7TUFDQSxJQUFJLENBQUNBLFFBQVEsQ0FDUlEsSUFBSSxDQUFDLGdHQUFnRyxDQUFDLENBQ3RHQSxJQUFJLENBQUMsK0RBQStELENBQUMsQ0FDckVDLEdBQUcsQ0FBQyxPQUFPLENBQUMsQ0FDWkMsRUFBRSxDQUFDLE9BQU8sRUFBRSxVQUFDQyxLQUFLLEVBQUs7UUFDcEJBLEtBQUssQ0FBQ0MsY0FBYyxDQUFDLENBQUM7UUFDdEIsSUFBTUMsRUFBRSxHQUFHVixDQUFDLENBQUNRLEtBQUssQ0FBQ0csYUFBYSxDQUFDO1FBRWpDLElBQU1DLFFBQVEsR0FBR0YsRUFBRSxDQUFDRyxJQUFJLENBQUMseUJBQXlCLENBQUM7UUFDbkQsSUFBTUMsV0FBVyxHQUFHSixFQUFFLENBQUNHLElBQUksQ0FBQyw0QkFBNEIsQ0FBQztRQUN6RCxJQUFNRSxZQUFZLEdBQUdMLEVBQUUsQ0FBQ0csSUFBSSxDQUFDLDBCQUEwQixDQUFDO1FBQ3hELElBQU1HLE9BQU8sR0FBR04sRUFBRSxDQUFDRyxJQUFJLENBQUMseUJBQXlCLENBQUM7UUFDbEQsSUFBTUksSUFBSSxHQUFHUCxFQUFFLENBQUNRLE9BQU8sQ0FBQywrQkFBK0IsQ0FBQyxDQUFDN0QsTUFBTSxHQUFHLENBQUMsR0FDN0Q4RCxNQUFNLENBQUNQLFFBQVEsQ0FBQ1EsS0FBSyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUkxQixZQUFZLEdBQzlDLElBQUk7UUFFVlUsS0FBSSxDQUFDaUIsU0FBUyxDQUFDVCxRQUFRLEVBQUVFLFdBQVcsRUFBRUMsWUFBWSxFQUFFQyxPQUFPLEVBQUVDLElBQUksQ0FBQztNQUN0RSxDQUFDLENBQUM7SUFDVjs7SUFFQTtJQUNBLElBQUksQ0FBQ0ssYUFBYSxDQUFDakIsSUFBSSxDQUFDLHdDQUF3QyxDQUFDLENBQUNFLEVBQUUsQ0FBQyxPQUFPLEVBQUUsVUFBQ0MsS0FBSyxFQUFLO01BQ3JGQSxLQUFLLENBQUNDLGNBQWMsQ0FBQyxDQUFDO01BQ3RCTCxLQUFJLENBQUNtQixVQUFVLENBQUMsQ0FBQztJQUNyQixDQUFDLENBQUM7O0lBRUY7SUFDQSxJQUFJLENBQUNELGFBQWEsQ0FBQ2YsRUFBRSxDQUFDLFNBQVMsRUFBRSxVQUFDQyxLQUFLLEVBQUs7TUFDeEMsSUFBSUEsS0FBSyxDQUFDZ0IsR0FBRyxLQUFLLFFBQVEsRUFBRTtRQUN4QmhCLEtBQUssQ0FBQ0MsY0FBYyxDQUFDLENBQUM7UUFDdEJMLEtBQUksQ0FBQ21CLFVBQVUsQ0FBQyxDQUFDO01BQ3JCO0lBQ0osQ0FBQyxDQUFDOztJQUVGO0lBQ0EsSUFBSSxDQUFDRCxhQUFhLENBQUNmLEVBQUUsQ0FBQyxPQUFPLEVBQUUsVUFBQ0MsS0FBSyxFQUFLO01BQ3RDLElBQUlKLEtBQUksQ0FBQ2tCLGFBQWEsQ0FBQ0csRUFBRSxDQUFDakIsS0FBSyxDQUFDa0IsTUFBTSxDQUFDLEVBQUU7UUFDckNsQixLQUFLLENBQUNDLGNBQWMsQ0FBQyxDQUFDO1FBQ3RCTCxLQUFJLENBQUNtQixVQUFVLENBQUMsQ0FBQztNQUNyQjtJQUNKLENBQUMsQ0FBQzs7SUFFRjtJQUNBLElBQUksQ0FBQ0QsYUFBYSxDQUFDakIsSUFBSSxDQUFDLHVDQUF1QyxDQUFDLENBQUNFLEVBQUUsQ0FBQyxPQUFPLEVBQUUsVUFBQ0MsS0FBSyxFQUFLO01BQ3BGQSxLQUFLLENBQUNDLGNBQWMsQ0FBQyxDQUFDO01BQ3RCLElBQU1DLEVBQUUsR0FBR1YsQ0FBQyxDQUFDUSxLQUFLLENBQUNHLGFBQWEsQ0FBQztNQUNqQ1AsS0FBSSxDQUFDdUIsWUFBWSxDQUNiakIsRUFBRSxDQUFDRyxJQUFJLENBQUMseUJBQXlCLENBQUMsRUFDbENILEVBQUUsQ0FBQ0csSUFBSSxDQUFDLDRCQUE0QixDQUFDLEVBQ3JDSCxFQUFFLENBQUNHLElBQUksQ0FBQywwQkFBMEIsQ0FDdEMsQ0FBQztJQUNMLENBQUMsQ0FBQzs7SUFFRjtJQUNBLElBQUksQ0FBQ1MsYUFBYSxDQUFDakIsSUFBSSxDQUFDLG9DQUFvQyxDQUFDLENBQUNFLEVBQUUsQ0FBQyxPQUFPLEVBQUUsVUFBQ0MsS0FBSyxFQUFLO01BQ2pGQSxLQUFLLENBQUNDLGNBQWMsQ0FBQyxDQUFDO01BQ3RCLElBQU1DLEVBQUUsR0FBR1YsQ0FBQyxDQUFDUSxLQUFLLENBQUNHLGFBQWEsQ0FBQztNQUNqQyxJQUFNSyxPQUFPLEdBQUdOLEVBQUUsQ0FBQ0csSUFBSSxDQUFDLHlCQUF5QixDQUFDO01BQ2xEVCxLQUFJLENBQUN3QixZQUFZLENBQUNaLE9BQU8sQ0FBQztJQUM5QixDQUFDLENBQUM7O0lBRUY7SUFDQSxJQUFJLENBQUNNLGFBQWEsQ0FBQ2pCLElBQUksQ0FBQywrQ0FBK0MsQ0FBQyxDQUFDRSxFQUFFLENBQUMsT0FBTyxFQUFFLFVBQUNDLEtBQUssRUFBSztNQUM1RkEsS0FBSyxDQUFDQyxjQUFjLENBQUMsQ0FBQztNQUN0QixJQUFNQyxFQUFFLEdBQUdWLENBQUMsQ0FBQ1EsS0FBSyxDQUFDRyxhQUFhLENBQUM7TUFDakMsSUFBTWtCLFNBQVMsR0FBR25CLEVBQUUsQ0FBQ0csSUFBSSxDQUFDLG1DQUFtQyxDQUFDO01BQzlEVCxLQUFJLENBQUMwQixVQUFVLENBQ1hwQixFQUFFLENBQUNHLElBQUksQ0FBQyx5QkFBeUIsQ0FBQyxFQUNsQ0gsRUFBRSxDQUFDRyxJQUFJLENBQUMsNEJBQTRCLENBQUMsRUFDckNILEVBQUUsQ0FBQ0csSUFBSSxDQUFDLDBCQUEwQixDQUFDLEVBQ25DZ0IsU0FDSixDQUFDO0lBQ0wsQ0FBQyxDQUFDO0lBRUYsSUFBSSxDQUFDUCxhQUFhLENBQUNqQixJQUFJLENBQUMsK0NBQStDLENBQUMsQ0FBQ0UsRUFBRSxDQUFDLE9BQU8sRUFBRSxVQUFDQyxLQUFLLEVBQUs7TUFDNUZBLEtBQUssQ0FBQ0MsY0FBYyxDQUFDLENBQUM7TUFDdEJMLEtBQUksQ0FBQzJCLGVBQWUsQ0FBQyxDQUFDO0lBQzFCLENBQUMsQ0FBQztJQUVGLElBQUksQ0FBQ1QsYUFBYSxDQUFDakIsSUFBSSxDQUFDLDJDQUEyQyxDQUFDLENBQUNFLEVBQUUsQ0FBQyxPQUFPLEVBQUUsVUFBQ0MsS0FBSyxFQUFLO01BQ3hGQSxLQUFLLENBQUNDLGNBQWMsQ0FBQyxDQUFDO01BQ3RCTCxLQUFJLENBQUM0QixXQUFXLENBQUMsQ0FBQztJQUN0QixDQUFDLENBQUM7SUFFRixJQUFJLENBQUNWLGFBQWEsQ0FBQ2pCLElBQUksQ0FBQywyQ0FBMkMsQ0FBQyxDQUFDRSxFQUFFLENBQUMsT0FBTyxFQUFFLFVBQUNDLEtBQUssRUFBSztNQUN4RkEsS0FBSyxDQUFDQyxjQUFjLENBQUMsQ0FBQztNQUN0QkwsS0FBSSxDQUFDNkIsT0FBTyxDQUFDLENBQUM7SUFDbEIsQ0FBQyxDQUFDO0lBRUYsSUFBSSxDQUFDWCxhQUFhLENBQUNqQixJQUFJLENBQUMsNENBQTRDLENBQUMsQ0FBQ0UsRUFBRSxDQUFDLE9BQU8sRUFBRSxVQUFDQyxLQUFLLEVBQUs7TUFDekZBLEtBQUssQ0FBQ0MsY0FBYyxDQUFDLENBQUM7TUFDdEJMLEtBQUksQ0FBQzhCLFFBQVEsQ0FBQyxDQUFDO0lBQ25CLENBQUMsQ0FBQztFQUNOLENBQUM7RUFBQWhDLE1BQUEsQ0FFRGlDLFlBQVksR0FBWixTQUFBQSxZQUFZQSxDQUFBLEVBQUc7SUFDWCxJQUFJLElBQUksQ0FBQ2IsYUFBYSxFQUFFO01BQ3BCLElBQUksQ0FBQ0EsYUFBYSxDQUFDYyxNQUFNLENBQUMsQ0FBQztNQUMzQixJQUFJLENBQUNkLGFBQWEsR0FBR3RCLENBQUMsQ0FBQyxDQUFDO0lBQzVCO0VBQ0osQ0FBQztFQUFBRSxNQUFBLENBRURELFdBQVcsR0FBWCxTQUFBQSxXQUFXQSxDQUFBLEVBQUc7SUFBQSxJQUFBb0MsbUJBQUE7SUFDVixJQUFNQyxjQUFjLEdBQUcsSUFBSSxDQUFDMUMsWUFBWSxDQUFDMkMsVUFBVSxDQUFDbEMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxDQUFDbUMsS0FBSyxDQUFDLENBQUM7SUFDckVGLGNBQWMsQ0FBQ2pDLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQ29DLFVBQVUsQ0FBQyxpQkFBaUIsQ0FBQyxDQUFDQyxJQUFJLENBQUMscUNBQXFDLEVBQUUsRUFBRSxDQUFDO0lBRXhHLElBQU1DLG9CQUFvQixJQUFBTixtQkFBQSxHQUFHQyxjQUFjLENBQUNNLEdBQUcsQ0FBQyxDQUFDLENBQUMscUJBQXJCUCxtQkFBQSxDQUF1QlEsU0FBUztJQUM3RCxJQUFNQyxJQUFJLEdBQUcsSUFBSSxDQUFDakQsUUFBUSxDQUFDcUIsT0FBTyxDQUFDLGNBQWMsQ0FBQyxDQUFDYixJQUFJLENBQUMsNEJBQTRCLENBQUMsQ0FBQzBDLElBQUksQ0FBQyxDQUFDO0lBQzVGLElBQU1DLFdBQVcsR0FBRyxJQUFJLENBQUNuRCxRQUFRLENBQUNnQixJQUFJLENBQUMsYUFBYSxDQUFDLElBQUksUUFBUTtJQUNqRSxJQUFNb0MsY0FBYyxHQUFHLElBQUksQ0FBQ3BELFFBQVEsQ0FBQ2dCLElBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxJQUFJLFVBQVU7SUFDekUsSUFBTXFDLFdBQVcsR0FBRyxJQUFJLENBQUNyRCxRQUFRLENBQUNnQixJQUFJLENBQUMsYUFBYSxDQUFDLElBQUksZ0JBQWdCO0lBRXpFLElBQU1zQyxNQUFNLEdBQUcsSUFBSSxDQUFDdEQsUUFBUSxDQUFDUSxJQUFJLENBQUMsaUNBQWlDLENBQUMsQ0FBQ3VDLEdBQUcsQ0FBQyxDQUFDLENBQUNRLEdBQUcsQ0FBQyxVQUFBQyxFQUFFO01BQUEsSUFBQUMsaUJBQUE7TUFBQSxPQUFLO1FBQ2xGQyxXQUFXLEdBQUFELGlCQUFBLEdBQUV0RCxDQUFDLENBQUNxRCxFQUFFLENBQUMsQ0FBQ2hELElBQUksQ0FBQyxvQ0FBb0MsQ0FBQyxDQUFDbUMsS0FBSyxDQUFDLENBQUMsQ0FBQ0ksR0FBRyxDQUFDLENBQUMsQ0FBQyxxQkFBL0RVLGlCQUFBLENBQWlFVDtNQUNsRixDQUFDO0lBQUEsQ0FBQyxDQUFDO0lBRUgsSUFBTVcsU0FBUyxHQUFHLElBQUksQ0FBQzNELFFBQVEsQ0FBQ1EsSUFBSSxDQUFDLCtCQUErQixDQUFDLENBQUN1QyxHQUFHLENBQUMsQ0FBQyxDQUFDUSxHQUFHLENBQUMsVUFBQUMsRUFBRSxFQUFJO01BQUEsSUFBQUksUUFBQTtNQUNsRixJQUFNQyxHQUFHLEdBQUcxRCxDQUFDLENBQUNxRCxFQUFFLENBQUMsQ0FBQ2hELElBQUksQ0FBQywyQkFBMkIsQ0FBQyxDQUFDbUMsS0FBSyxDQUFDLENBQUM7TUFDM0QsSUFBTTVCLFFBQVEsR0FBRzhDLEdBQUcsQ0FBQzdDLElBQUksQ0FBQyx5QkFBeUIsQ0FBQztNQUNwRCxJQUFNSSxJQUFJLEdBQUdFLE1BQU0sQ0FBQ1AsUUFBUSxDQUFDUSxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSTFCLFlBQVk7TUFDM0RnRSxHQUFHLENBQUNqQixVQUFVLENBQUMseUJBQXlCLENBQUMsQ0FBQ0MsSUFBSSxDQUFDLDZDQUE2QyxFQUFFekIsSUFBSSxDQUFDO01BRW5HLE9BQU87UUFDSHNDLFdBQVcsR0FBQUUsUUFBQSxHQUFFQyxHQUFHLENBQUNkLEdBQUcsQ0FBQyxDQUFDLENBQUMscUJBQVZhLFFBQUEsQ0FBWVo7TUFDN0IsQ0FBQztJQUNMLENBQUMsQ0FBQztJQUVGLElBQU1jLE1BQU0sR0FBRyxJQUFJLENBQUM5RCxRQUFRLENBQUNRLElBQUksQ0FBQywyQkFBMkIsQ0FBQyxDQUFDdUMsR0FBRyxDQUFDLENBQUMsQ0FDL0RnQixNQUFNLENBQUMsVUFBQTFHLENBQUM7TUFBQSxPQUFJOEMsQ0FBQyxDQUFDOUMsQ0FBQyxDQUFDLENBQUNnRSxPQUFPLENBQUMsZ0dBQWdHLENBQUMsQ0FBQzdELE1BQU0sS0FBSyxDQUFDO0lBQUEsRUFBQyxDQUN4SStGLEdBQUcsQ0FBQyxVQUFBbEcsQ0FBQyxFQUFJO01BQUEsSUFBQTJHLE9BQUE7TUFDTixJQUFNbkQsRUFBRSxHQUFHVixDQUFDLENBQUM5QyxDQUFDLENBQUMsQ0FBQ3NGLEtBQUssQ0FBQyxDQUFDLENBQ2xCQyxVQUFVLENBQUMseUJBQXlCLENBQUMsQ0FDckNDLElBQUksQ0FBQyxxQ0FBcUMsRUFBRSxFQUFFLENBQUM7TUFFcEQsT0FBTztRQUNIYSxXQUFXLEdBQUFNLE9BQUEsR0FBRW5ELEVBQUUsQ0FBQ2tDLEdBQUcsQ0FBQyxDQUFDLENBQUMscUJBQVRpQixPQUFBLENBQVdoQjtNQUM1QixDQUFDO0lBQ0wsQ0FBQyxDQUFDO0lBRU4sSUFBSSxDQUFDdkIsYUFBYSxHQUFHdEIsQ0FBQyxDQUFDVixnREFBUSxDQUFDd0UsTUFBTSxDQUFDLElBQUksQ0FBQ2hFLGFBQWEsRUFBRTtNQUN2RDZDLG9CQUFvQixFQUFwQkEsb0JBQW9CO01BQ3BCRyxJQUFJLEVBQUpBLElBQUk7TUFDSkUsV0FBVyxFQUFYQSxXQUFXO01BQ1hDLGNBQWMsRUFBZEEsY0FBYztNQUNkQyxXQUFXLEVBQVhBLFdBQVc7TUFDWEMsTUFBTSxFQUFOQSxNQUFNO01BQ05LLFNBQVMsRUFBVEEsU0FBUztNQUNURyxNQUFNLEVBQU5BO0lBQ0osQ0FBQyxDQUFDLENBQUM7SUFFSCxJQUFJLENBQUNyQyxhQUFhLENBQUN5QyxJQUFJLENBQUMsQ0FBQyxDQUFDQyxRQUFRLENBQUMsSUFBSSxDQUFDakUsS0FBSyxDQUFDO0lBRTlDLElBQUksQ0FBQ2tFLGFBQWEsQ0FBQyxDQUFDO0lBRXBCLElBQUksQ0FBQ0MsU0FBUyxHQUFHM0UsMkRBQWUsQ0FBQyxJQUFJLENBQUMrQixhQUFhLENBQUNzQixHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUU7TUFDeER1QixpQkFBaUIsRUFBRSxLQUFLO01BQ3hCQyx1QkFBdUIsRUFBRSxLQUFLO01BQzlCQyxpQkFBaUIsRUFBRTtJQUN2QixDQUFDLENBQUM7RUFDTixDQUFDO0VBQUFuRSxNQUFBLENBRURtQixTQUFTLEdBQVQsU0FBQUEsU0FBU0EsQ0FBQ1QsUUFBUSxFQUFFRSxXQUFXLEVBQUVDLFlBQVksRUFBRUMsT0FBTyxFQUFFYSxTQUFTLEVBQUU7SUFBQSxJQUFBeUMsTUFBQTtJQUMvRCxJQUFJLENBQUNDLGtCQUFrQixHQUFHdkUsQ0FBQyxDQUFDd0UsUUFBUSxDQUFDQyxhQUFhLENBQUM7SUFDbkQsSUFBSSxDQUFDMUUsS0FBSyxDQUFDMkUsUUFBUSxDQUFDLHNCQUFzQixDQUFDO0lBRTNDLElBQUksSUFBSSxDQUFDOUUsWUFBWSxFQUFFO01BQ25CLElBQU0rRSxRQUFRLEdBQUcsSUFBSSxDQUFDL0UsWUFBWSxDQUFDMkMsVUFBVSxDQUFDbEMsSUFBSSxDQUFDLEtBQUssQ0FBQztNQUN6RCxJQUFJLENBQUNzQixZQUFZLENBQ2JnRCxRQUFRLENBQUNqQyxJQUFJLENBQUMsS0FBSyxDQUFDLEVBQ3BCaUMsUUFBUSxDQUFDakMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxFQUN2QixJQUFJLENBQUM5QyxZQUFZLENBQUMyQyxVQUFVLENBQUNHLElBQUksQ0FBQyxpQkFBaUIsQ0FDdkQsQ0FBQztJQUNMO0lBRUEsSUFBSTFCLE9BQU8sRUFBRTtNQUNULElBQUksQ0FBQ1ksWUFBWSxDQUFDWixPQUFPLENBQUM7SUFDOUIsQ0FBQyxNQUFNLElBQUlhLFNBQVMsRUFBRTtNQUNsQixJQUFJLENBQUNDLFVBQVUsQ0FBQ2xCLFFBQVEsRUFBRUUsV0FBVyxFQUFFQyxZQUFZLEVBQUVjLFNBQVMsQ0FBQztJQUNuRTtJQUVBLElBQUksQ0FBQ1AsYUFBYSxDQUFDb0QsUUFBUSxDQUFDLFVBQVUsQ0FBQyxDQUFDRSxJQUFJLENBQUMsQ0FBQyxDQUFDQyxXQUFXLENBQUMsVUFBVSxDQUFDO0lBQ3RFLElBQUksQ0FBQ1gsU0FBUyxDQUFDWSxRQUFRLENBQUMsQ0FBQztJQUV6QkMsVUFBVSxDQUFDLFlBQU07TUFDYlQsTUFBSSxDQUFDaEQsYUFBYSxDQUFDakIsSUFBSSxDQUFDLHdDQUF3QyxDQUFDLENBQUMyRSxPQUFPLENBQUMsT0FBTyxDQUFDO0lBQ3RGLENBQUMsRUFBRSxHQUFHLENBQUM7RUFDWCxDQUFDO0VBQUE5RSxNQUFBLENBRURxQixVQUFVLEdBQVYsU0FBQUEsVUFBVUEsQ0FBQSxFQUFHO0lBQUEsSUFBQTBELE1BQUE7SUFDVCxJQUFJLENBQUMzRCxhQUFhLENBQUNvRCxRQUFRLENBQUMsVUFBVSxDQUFDO0lBQ3ZDSyxVQUFVLENBQUMsWUFBTTtNQUNiRSxNQUFJLENBQUNDLGFBQWEsQ0FBQyxDQUFDO01BQ3BCRCxNQUFJLENBQUNFLFNBQVMsQ0FBQyxDQUFDO01BQ2hCRixNQUFJLENBQUNsRixLQUFLLENBQUM4RSxXQUFXLENBQUMsc0JBQXNCLENBQUM7TUFDOUNJLE1BQUksQ0FBQzNELGFBQWEsQ0FBQ3VELFdBQVcsQ0FBQyxVQUFVLENBQUMsQ0FBQ2QsSUFBSSxDQUFDLENBQUM7TUFDakRrQixNQUFJLENBQUNmLFNBQVMsQ0FBQ2tCLFVBQVUsQ0FBQyxDQUFDO01BQzNCLElBQUlILE1BQUksQ0FBQ1Ysa0JBQWtCLEVBQUVVLE1BQUksQ0FBQ1Ysa0JBQWtCLENBQUNTLE9BQU8sQ0FBQyxPQUFPLENBQUM7SUFDekUsQ0FBQyxFQUFFLEdBQUcsQ0FBQztFQUNYLENBQUM7RUFBQTlFLE1BQUEsQ0FFRHlCLFlBQVksR0FBWixTQUFBQSxZQUFZQSxDQUFDMEQsWUFBWSxFQUFFQyxlQUFlLEVBQUV2RSxZQUFZLEVBQUU7SUFDdEQsSUFBSSxDQUFDbUUsYUFBYSxDQUFDLENBQUM7SUFDcEIsSUFBSSxDQUFDQyxTQUFTLENBQUMsQ0FBQztJQUNoQixJQUFJLENBQUNJLGFBQWEsQ0FBQyxDQUFDO0lBRXBCLElBQUksQ0FBQ0MsY0FBYyxDQUFDSCxZQUFZLENBQUM7SUFDakMsSUFBSSxDQUFDSSxhQUFhLENBQUNKLFlBQVksRUFBRUMsZUFBZSxFQUFFdkUsWUFBWSxDQUFDO0VBQ25FLENBQUM7RUFBQWIsTUFBQSxDQUVEcUYsYUFBYSxHQUFiLFNBQUFBLGFBQWFBLENBQUEsRUFBRztJQUNaLElBQUksQ0FBQ2pFLGFBQWEsQ0FBQ2pCLElBQUksQ0FBQywyQ0FBMkMsQ0FBQyxDQUFDdUUsSUFBSSxDQUFDLENBQUM7RUFDL0UsQ0FBQztFQUFBMUUsTUFBQSxDQUVEd0YsYUFBYSxHQUFiLFNBQUFBLGFBQWFBLENBQUEsRUFBRztJQUNaLElBQUksQ0FBQ3BFLGFBQWEsQ0FBQ2pCLElBQUksQ0FBQywyQ0FBMkMsQ0FBQyxDQUFDMEQsSUFBSSxDQUFDLENBQUM7RUFDL0UsQ0FBQztFQUFBN0QsTUFBQSxDQUVEc0YsY0FBYyxHQUFkLFNBQUFBLGNBQWNBLENBQUNILFlBQVksRUFBRXJFLE9BQU8sRUFBRTtJQUNsQyxJQUFJLENBQUNNLGFBQWEsQ0FBQ2pCLElBQUksQ0FBQyx3RUFBd0UsQ0FBQyxDQUFDd0UsV0FBVyxDQUFDLFdBQVcsQ0FBQyxDQUNySGpCLE1BQU0sQ0FBQyxVQUFDK0IsRUFBRSxFQUFFekksQ0FBQztNQUFBLE9BQ1ZtSSxZQUFZLElBQUlyRixDQUFDLENBQUM5QyxDQUFDLENBQUMsQ0FBQzJELElBQUksQ0FBQyx5QkFBeUIsQ0FBQyxLQUFLd0UsWUFBWSxJQUNsRXJFLE9BQU8sSUFBSWhCLENBQUMsQ0FBQzlDLENBQUMsQ0FBQyxDQUFDMkQsSUFBSSxDQUFDLHlCQUF5QixDQUFDLEtBQUtHLE9BQU87SUFBQSxFQUFDLENBQ2xFMEQsUUFBUSxDQUFDLFdBQVcsQ0FBQztFQUM5QixDQUFDO0VBQUF4RSxNQUFBLENBRUR1RixhQUFhLEdBQWIsU0FBQUEsYUFBYUEsQ0FBQ0osWUFBWSxFQUFFQyxlQUFlLEVBQUV2RSxZQUFZLEVBQUU7SUFDdkQsSUFBTTZFLGVBQWUsR0FBRyxJQUFJLENBQUN0RSxhQUFhLENBQUNqQixJQUFJLENBQUMsMkNBQTJDLENBQUM7SUFDNUYsSUFBTUssRUFBRSxHQUFHa0YsZUFBZSxDQUFDdkYsSUFBSSxDQUFDLEdBQUcsQ0FBQztJQUNwQyxJQUFNa0MsVUFBVSxHQUFHLElBQUksQ0FBQ2pCLGFBQWEsQ0FBQ2pCLElBQUksQ0FBQyx1Q0FBdUMsQ0FBQztJQUVuRnVGLGVBQWUsQ0FBQ2xELElBQUksQ0FBQyxpQkFBaUIsRUFBRTNCLFlBQVksQ0FBQztJQUNyREwsRUFBRSxDQUFDZ0MsSUFBSSxDQUFDLE1BQU0sRUFBRTNCLFlBQVksQ0FBQztJQUM3QndCLFVBQVUsQ0FBQ0csSUFBSSxDQUFDLEtBQUssRUFBRTJDLFlBQVksQ0FBQyxDQUFDM0MsSUFBSSxDQUFDLFFBQVEsRUFBRTRDLGVBQWUsQ0FBQztJQUVwRSxJQUFJLENBQUNPLFFBQVEsQ0FBQ2hGLElBQUksQ0FBQyxVQUFVLENBQUMsQ0FBQ2lGLElBQUksQ0FDL0JULFlBQVksRUFDWnRFLFlBQVksRUFDWnVFLGVBQ0osQ0FBQztJQUVELElBQU1TLFdBQVcsR0FBR0MsU0FBUyxDQUFDQyxTQUFTLENBQUNDLFFBQVEsQ0FBQyxTQUFTLENBQUM7SUFDM0QsSUFBSUgsV0FBVyxFQUFFO01BQ2IsSUFBTUksZ0JBQWdCLEdBQUc7UUFDckIsa0JBQWtCLFdBQVNkLFlBQVksTUFBRztRQUMxQyxxQkFBcUIsRUFBRSxRQUFRO1FBQy9CLG1CQUFtQixFQUFFLFdBQVc7UUFDaEMsbUJBQW1CLEVBQUUsYUFBYTtRQUNsQyxpQkFBaUIsRUFBRTtNQUN2QixDQUFDO01BQ0QsSUFBSSxDQUFDL0QsYUFBYSxDQUFDakIsSUFBSSxDQUFDLDZDQUE2QyxDQUFDLENBQUMrRixHQUFHLENBQUNELGdCQUFnQixDQUFDO0lBQ2hHO0VBQ0osQ0FBQztFQUFBakcsTUFBQSxDQUVEbUcsVUFBVSxHQUFWLFNBQUFBLFVBQVVBLENBQUEsRUFBRztJQUNULElBQU1ULGVBQWUsR0FBRyxJQUFJLENBQUN0RSxhQUFhLENBQUNqQixJQUFJLENBQUMscURBQXFELENBQUM7SUFDdEcsSUFBTWlHLGVBQWUsR0FBR1YsZUFBZSxDQUFDVyxNQUFNLENBQUMsQ0FBQztJQUNoRCxJQUFNQyxjQUFjLEdBQUdaLGVBQWUsQ0FBQ2EsS0FBSyxDQUFDLENBQUM7SUFFOUMsSUFBTUMsTUFBTSxHQUFHLElBQUksQ0FBQ2IsUUFBUSxDQUFDaEYsSUFBSSxDQUFDLFVBQVUsQ0FBQyxDQUFDOEYsS0FBSztJQUNuRCxJQUFNSixNQUFNLEdBQUdHLE1BQU0sQ0FBQ0gsTUFBTSxDQUFDLENBQUM7SUFDOUIsSUFBTUUsS0FBSyxHQUFHQyxNQUFNLENBQUNELEtBQUssQ0FBQyxDQUFDO0lBRTVCLElBQUlGLE1BQU0sR0FBR0QsZUFBZSxJQUFJRyxLQUFLLEdBQUdELGNBQWMsRUFBRTtNQUNwRCxJQUFJLENBQUNYLFFBQVEsQ0FBQ2hGLElBQUksQ0FBQyxVQUFVLENBQUMsQ0FBQ2tELElBQUksQ0FBQyxDQUFDO0lBQ3pDO0VBQ0osQ0FBQztFQUFBN0QsTUFBQSxDQUVEK0QsYUFBYSxHQUFiLFNBQUFBLGFBQWFBLENBQUEsRUFBRztJQUFBLElBQUEyQyxNQUFBO0lBQ1osSUFBSSxDQUFDZixRQUFRLEdBQUcsSUFBSSxDQUFDdkUsYUFBYSxDQUFDakIsSUFBSSxDQUFDLDJDQUEyQyxDQUFDLENBQUN3RyxRQUFRLENBQUM7TUFDMUZDLE1BQU0sRUFBRSxTQUFSQSxNQUFNQSxDQUFBO1FBQUEsT0FBUUYsTUFBSSxDQUFDUCxVQUFVLENBQUMsQ0FBQztNQUFBO01BQy9CVSxXQUFXLEVBQUUsRUFBRTtNQUNmQyxhQUFhLEVBQUU7SUFDbkIsQ0FBQyxDQUFDO0VBQ04sQ0FBQztFQUFBOUcsTUFBQSxDQUVEK0csYUFBYSxHQUFiLFNBQUFBLGFBQWFBLENBQUEsRUFBRztJQUNaLElBQUksQ0FBQzNGLGFBQWEsQ0FBQ2pCLElBQUksQ0FBQywrQ0FBK0MsQ0FBQyxDQUFDdUUsSUFBSSxDQUFDLENBQUM7RUFDbkYsQ0FBQztFQUFBMUUsTUFBQSxDQUVEZ0YsYUFBYSxHQUFiLFNBQUFBLGFBQWFBLENBQUEsRUFBRztJQUNaLElBQUksQ0FBQzVELGFBQWEsQ0FBQ2pCLElBQUksQ0FBQywrQ0FBK0MsQ0FBQyxDQUFDMEQsSUFBSSxDQUFDLENBQUMsQ0FDMUUxRCxJQUFJLENBQUMsUUFBUSxDQUFDLENBQUNxQyxJQUFJLENBQUMsS0FBSyxFQUFFLEVBQUUsQ0FBQztFQUN2QyxDQUFDO0VBQUF4QyxNQUFBLENBRUQwQixZQUFZLEdBQVosU0FBQUEsWUFBWUEsQ0FBQ1osT0FBTyxFQUFFO0lBQ2xCLElBQUksQ0FBQzBFLGFBQWEsQ0FBQyxDQUFDO0lBQ3BCLElBQUksQ0FBQ1AsU0FBUyxDQUFDLENBQUM7SUFDaEIsSUFBSSxDQUFDOEIsYUFBYSxDQUFDLENBQUM7SUFFcEIsSUFBTUMsR0FBRyxzQ0FBb0NsRyxPQUFPLHNCQUFtQjtJQUN2RSxJQUFJLENBQUNNLGFBQWEsQ0FBQ2pCLElBQUksQ0FBQywrQ0FBK0MsQ0FBQyxDQUFDdUUsSUFBSSxDQUFDLENBQUMsQ0FBQ3ZFLElBQUksQ0FBQyxRQUFRLENBQUMsQ0FBQ3FDLElBQUksQ0FBQyxLQUFLLEVBQUV3RSxHQUFHLENBQUM7SUFDL0csSUFBSSxDQUFDMUIsY0FBYyxDQUFDLElBQUksRUFBRXhFLE9BQU8sQ0FBQztFQUN0QyxDQUFDO0VBQUFkLE1BQUEsQ0FFRDRCLFVBQVUsR0FBVixTQUFBQSxVQUFVQSxDQUFDdUQsWUFBWSxFQUFFQyxlQUFlLEVBQUV2RSxZQUFZLEVBQUVjLFNBQVMsRUFBRTtJQUMvRCxJQUFJLENBQUM2RCxhQUFhLENBQUMsQ0FBQztJQUNwQixJQUFJLENBQUNSLGFBQWEsQ0FBQyxDQUFDO0lBQ3BCLElBQUksQ0FBQ2lDLFNBQVMsQ0FBQyxDQUFDO0lBQ2hCLElBQUksQ0FBQzNCLGNBQWMsQ0FBQ0gsWUFBWSxDQUFDO0lBQ2pDLElBQUksQ0FBQytCLFdBQVcsQ0FBQy9CLFlBQVksRUFBRUMsZUFBZSxFQUFFdkUsWUFBWSxFQUFFYyxTQUFTLENBQUM7RUFDNUUsQ0FBQztFQUFBM0IsTUFBQSxDQUVEa0gsV0FBVyxHQUFYLFNBQUFBLFdBQVdBLENBQUMvQixZQUFZLEVBQUVDLGVBQWUsRUFBRXZFLFlBQVksRUFBRWMsU0FBUyxFQUFFO0lBQ2hFLElBQUksQ0FBQ1AsYUFBYSxDQUFDakIsSUFBSSxDQUFDLHdEQUF3RCxDQUFDLENBQzVFcUMsSUFBSSxDQUFDLEtBQUssRUFBRTJDLFlBQVksQ0FBQyxDQUN6QjNDLElBQUksQ0FBQyxRQUFRLEVBQUU0QyxlQUFlLENBQUMsQ0FDL0I1QyxJQUFJLENBQUMsaUJBQWlCLEVBQUUzQixZQUFZLENBQUM7SUFDMUMsSUFBSSxDQUFDc0csaUJBQWlCLENBQUMsQ0FBQyxFQUFFeEYsU0FBUyxDQUFDO0VBQ3hDLENBQUM7RUFBQTNCLE1BQUEsQ0FFRGlILFNBQVMsR0FBVCxTQUFBQSxTQUFTQSxDQUFBLEVBQUc7SUFDUixJQUFJLENBQUM3RixhQUFhLENBQUNqQixJQUFJLENBQUMsc0NBQXNDLENBQUMsQ0FBQ3VFLElBQUksQ0FBQyxDQUFDO0VBQzFFLENBQUM7RUFBQTFFLE1BQUEsQ0FFRGlGLFNBQVMsR0FBVCxTQUFBQSxTQUFTQSxDQUFBLEVBQUc7SUFDUixJQUFJLENBQUM3RCxhQUFhLENBQUNqQixJQUFJLENBQUMsc0NBQXNDLENBQUMsQ0FBQzBELElBQUksQ0FBQyxDQUFDO0lBQ3RFLElBQUksQ0FBQzdCLFFBQVEsQ0FBQyxDQUFDO0VBQ25CLENBQUM7RUFBQWhDLE1BQUEsQ0FFRG1ILGlCQUFpQixHQUFqQixTQUFBQSxpQkFBaUJBLENBQUNDLFdBQVcsRUFBRXpGLFNBQVMsRUFBaUI7SUFBQSxJQUExQkEsU0FBUztNQUFUQSxTQUFTLEdBQUduQyxZQUFZO0lBQUE7SUFDbkQsSUFBSSxDQUFDNEIsYUFBYSxDQUFDakIsSUFBSSxDQUFDLHNDQUFzQyxDQUFDLENBQzFEK0YsR0FBRyxDQUFDLHFCQUFxQixFQUFFa0IsV0FBVyxDQUFDLENBQ3ZDbEIsR0FBRyxDQUFDLG1CQUFtQixFQUFFdkUsU0FBUyxDQUFDO0VBQzVDLENBQUM7RUFBQTNCLE1BQUEsQ0FFRDhCLFdBQVcsR0FBWCxTQUFBQSxXQUFXQSxDQUFBLEVBQUc7SUFDVixJQUFNMEIsR0FBRyxHQUFHLElBQUksQ0FBQ3BDLGFBQWEsQ0FBQ2pCLElBQUksQ0FBQyxzQ0FBc0MsQ0FBQztJQUMzRSxJQUFNWSxJQUFJLEdBQUdFLE1BQU0sQ0FBQ3VDLEdBQUcsQ0FBQzBDLEdBQUcsQ0FBQyxxQkFBcUIsQ0FBQyxDQUFDLElBQUksQ0FBQztJQUN4RCxJQUFNbUIsS0FBSyxHQUFHcEcsTUFBTSxDQUFDdUMsR0FBRyxDQUFDMEMsR0FBRyxDQUFDLG1CQUFtQixDQUFDLENBQUMsSUFBSTFHLFlBQVk7SUFFbEUsSUFBSXVCLElBQUksR0FBR3NHLEtBQUssR0FBRyxDQUFDLEVBQUU7TUFDbEIsSUFBSSxDQUFDRixpQkFBaUIsQ0FBQ3BHLElBQUksR0FBRyxDQUFDLEVBQUVzRyxLQUFLLENBQUM7SUFDM0MsQ0FBQyxNQUFNO01BQ0gsSUFBSSxDQUFDRixpQkFBaUIsQ0FBQyxDQUFDLEVBQUVFLEtBQUssQ0FBQztJQUNwQztFQUNKLENBQUM7RUFBQXJILE1BQUEsQ0FFRDZCLGVBQWUsR0FBZixTQUFBQSxlQUFlQSxDQUFBLEVBQUc7SUFDZCxJQUFNMkIsR0FBRyxHQUFHLElBQUksQ0FBQ3BDLGFBQWEsQ0FBQ2pCLElBQUksQ0FBQyxzQ0FBc0MsQ0FBQztJQUMzRSxJQUFNWSxJQUFJLEdBQUdFLE1BQU0sQ0FBQ3VDLEdBQUcsQ0FBQzBDLEdBQUcsQ0FBQyxxQkFBcUIsQ0FBQyxDQUFDLElBQUksQ0FBQztJQUN4RCxJQUFNbUIsS0FBSyxHQUFHcEcsTUFBTSxDQUFDdUMsR0FBRyxDQUFDMEMsR0FBRyxDQUFDLG1CQUFtQixDQUFDLENBQUMsSUFBSTFHLFlBQVk7SUFFbEUsSUFBSXVCLElBQUksR0FBRyxDQUFDLEVBQUU7TUFDVixJQUFJLENBQUNvRyxpQkFBaUIsQ0FBQ3BHLElBQUksR0FBRyxDQUFDLEVBQUVzRyxLQUFLLENBQUM7SUFDM0MsQ0FBQyxNQUFNO01BQ0gsSUFBSSxDQUFDRixpQkFBaUIsQ0FBQ0UsS0FBSyxHQUFHLENBQUMsRUFBRUEsS0FBSyxDQUFDO0lBQzVDO0VBQ0osQ0FBQztFQUFBckgsTUFBQSxDQUVEK0IsT0FBTyxHQUFQLFNBQUFBLE9BQU9BLENBQUEsRUFBRztJQUFBLElBQUF1RixNQUFBO0lBQ05DLGFBQWEsQ0FBQyxJQUFJLENBQUNDLFdBQVcsQ0FBQztJQUMvQixJQUFJLENBQUNBLFdBQVcsR0FBR0MsV0FBVyxDQUFDLFlBQU07TUFDakNILE1BQUksQ0FBQ3hGLFdBQVcsQ0FBQyxDQUFDO0lBQ3RCLENBQUMsRUFBRSxHQUFHLENBQUM7SUFDUCxJQUFJLENBQUNWLGFBQWEsQ0FBQ2pCLElBQUksQ0FBQyxzQ0FBc0MsQ0FBQyxDQUFDcUUsUUFBUSxDQUFDLFVBQVUsQ0FBQztFQUN4RixDQUFDO0VBQUF4RSxNQUFBLENBRURnQyxRQUFRLEdBQVIsU0FBQUEsUUFBUUEsQ0FBQSxFQUFHO0lBQ1B1RixhQUFhLENBQUMsSUFBSSxDQUFDQyxXQUFXLENBQUM7SUFDL0IsSUFBSSxDQUFDcEcsYUFBYSxDQUFDakIsSUFBSSxDQUFDLHNDQUFzQyxDQUFDLENBQUN3RSxXQUFXLENBQUMsVUFBVSxDQUFDO0VBQzNGLENBQUM7RUFBQSxPQUFBbEYsaUJBQUE7QUFBQTtBQUdFLElBQU1pSSxxQkFBcUIsMEJBQUFDLG1CQUFBO0VBUzlCLFNBQUFELHNCQUNJRSxNQUFNLEVBQUFDLEtBQUEsRUFXUjtJQUFBLElBQUFDLE1BQUE7SUFBQSxJQUFBQyxJQUFBLEdBQUFGLEtBQUEsY0FETSxDQUFDLENBQUMsR0FBQUEsS0FBQTtNQVJGRyxTQUFTLEdBQUFELElBQUEsQ0FBVEMsU0FBUztNQUNUQyxZQUFZLEdBQUFGLElBQUEsQ0FBWkUsWUFBWTtNQUNaQyxRQUFRLEdBQUFILElBQUEsQ0FBUkcsUUFBUTtNQUNSQyxXQUFXLEdBQUFKLElBQUEsQ0FBWEksV0FBVztNQUNYQyxTQUFTLEdBQUFMLElBQUEsQ0FBVEssU0FBUztNQUNUQyxjQUFjLEdBQUFOLElBQUEsQ0FBZE0sY0FBYztNQUNkQyxpQkFBaUIsR0FBQVAsSUFBQSxDQUFqQk8saUJBQWlCO01BQ2pCQyxjQUFjLEdBQUFSLElBQUEsQ0FBZFEsY0FBYztJQUdsQlQsTUFBQSxHQUFBSCxtQkFBQSxDQUFBckssSUFBQSxLQUFNLENBQUM7SUFBQ3dLLE1BQUEsQ0FyQlpVLG9CQUFvQjtJQXNCaEJWLE1BQUEsQ0FBS0YsTUFBTSxHQUFHQSxNQUFNO0lBQ3BCRSxNQUFBLENBQUtFLFNBQVMsR0FBR0EsU0FBUztJQUMxQkYsTUFBQSxDQUFLRyxZQUFZLEdBQUdBLFlBQVk7SUFDaENILE1BQUEsQ0FBS0ksUUFBUSxHQUFHQSxRQUFRO0lBQ3hCSixNQUFBLENBQUtLLFdBQVcsR0FBR0EsV0FBVztJQUM5QkwsTUFBQSxDQUFLTSxTQUFTLEdBQUdBLFNBQVM7SUFDMUJOLE1BQUEsQ0FBS08sY0FBYyxHQUFHQSxjQUFjO0lBQ3BDUCxNQUFBLENBQUtRLGlCQUFpQixHQUFHQSxpQkFBaUI7SUFDMUNSLE1BQUEsQ0FBS1MsY0FBYyxHQUFHQSxjQUFjO0lBQUMsT0FBQVQsTUFBQTtFQUN6QztFQUFDN0ksY0FBQSxDQUFBeUkscUJBQUEsRUFBQUMsbUJBQUE7RUFBQSxJQUFBYyxPQUFBLEdBQUFmLHFCQUFBLENBQUFyTCxTQUFBO0VBQUFvTSxPQUFBLENBRUtDLGdCQUFnQjtJQUFBLElBQUFDLGlCQUFBLEdBQUEvSixpQkFBQSxjQUFBYixZQUFBLEdBQUFFLENBQUEsQ0FBdEIsU0FBQTJLLFFBQUE7TUFBQSxPQUFBN0ssWUFBQSxHQUFBQyxDQUFBLFdBQUE2SyxRQUFBO1FBQUEsa0JBQUFBLFFBQUEsQ0FBQTlNLENBQUE7VUFBQTtZQUNJLElBQUksQ0FBQ2tHLFlBQVksQ0FBQyxDQUFDO1lBRW5CLElBQUksQ0FBQ29DLGtCQUFrQixHQUFHdkUsQ0FBQyxDQUFDd0UsUUFBUSxDQUFDQyxhQUFhLENBQUM7WUFDbkQsSUFBSSxDQUFDMUUsS0FBSyxDQUFDMkUsUUFBUSxDQUFDLHNCQUFzQixDQUFDOztZQUUzQztZQUNBLElBQUksQ0FBQ3BELGFBQWEsR0FBR3RCLENBQUMsQ0FBQ1YsZ0RBQVEsQ0FBQ3dFLE1BQU0sQ0FBQyxJQUFJLENBQUM0RSxvQkFBb0IsQ0FBQyxDQUFDO1lBQ2xFLElBQUksQ0FBQ3BILGFBQWEsQ0FBQ3lDLElBQUksQ0FBQyxDQUFDLENBQUNDLFFBQVEsQ0FBQyxJQUFJLENBQUNqRSxLQUFLLENBQUM7WUFDOUMsSUFBSSxDQUFDdUIsYUFBYSxDQUFDb0QsUUFBUSxDQUFDLFVBQVUsQ0FBQyxDQUFDRSxJQUFJLENBQUMsQ0FBQyxDQUFDQyxXQUFXLENBQUMsVUFBVSxDQUFDO1VBQUM7WUFBQSxPQUFBa0UsUUFBQSxDQUFBN0wsQ0FBQTtRQUFBO01BQUEsR0FBQTRMLE9BQUE7SUFBQSxDQUMxRTtJQUFBLFNBVktGLGdCQUFnQkEsQ0FBQTtNQUFBLE9BQUFDLGlCQUFBLENBQUE3SixLQUFBLE9BQUFELFNBQUE7SUFBQTtJQUFBLE9BQWhCNkosZ0JBQWdCO0VBQUE7RUFBQUQsT0FBQSxDQVloQkssU0FBUztJQUFBLElBQUFDLFVBQUEsR0FBQW5LLGlCQUFBLGNBQUFiLFlBQUEsR0FBQUUsQ0FBQSxDQUFmLFNBQUErSyxTQUFBO01BQUEsSUFBQUMsU0FBQSxFQUFBN0QsZUFBQSxFQUFBM0Msb0JBQUEsRUFBQUcsSUFBQSxFQUFBRSxXQUFBLEVBQUFDLGNBQUEsRUFBQUMsV0FBQSxFQUFBQyxNQUFBLEVBQUFLLFNBQUEsRUFBQUcsTUFBQSxFQUFBckMsYUFBQTtNQUFBLE9BQUFyRCxZQUFBLEdBQUFDLENBQUEsV0FBQWtMLFNBQUE7UUFBQSxrQkFBQUEsU0FBQSxDQUFBbk4sQ0FBQTtVQUFBO1lBQUFtTixTQUFBLENBQUFuTixDQUFBO1lBQUEsT0FFVSxJQUFJLENBQUNvTixZQUFZLENBQUMsQ0FBQztVQUFBO1lBRW5CRixTQUFTLEdBQUcsSUFBSSxDQUFDeEYsTUFBTSxDQUFDdEQsSUFBSSxDQUFDLFVBQUFpSixLQUFLO2NBQUEsT0FBSUEsS0FBSyxDQUFDQyxTQUFTO1lBQUEsRUFBQyxJQUFJLElBQUksQ0FBQzVGLE1BQU0sQ0FBQyxDQUFDLENBQUM7WUFDeEUyQixlQUFlLEdBQUc5Riw2REFBSyxDQUFDc0IsV0FBVyxDQUFDMEksU0FBUyxDQUFDTCxTQUFTLENBQUNNLFdBQVcsQ0FBQztZQUVwRTlHLG9CQUFvQixpREFFVndHLFNBQVMsQ0FBQ08sT0FBTywrREFDV1AsU0FBUyxDQUFDUSxHQUFHLGtFQUNWckUsZUFBZSxnRUFDakI2RCxTQUFTLENBQUNPLE9BQU8sdURBQzVCUCxTQUFTLENBQUNTLFlBQVkseUJBQWtCdEUsZUFBZSxxQ0FBNEI2RCxTQUFTLENBQUNVLE9BQU87WUFFaEkvRyxJQUFJLEdBQUcsSUFBSSxDQUFDZ0YsTUFBTSxDQUFDekgsSUFBSSxDQUFDLGFBQWEsQ0FBQyxDQUFDMEMsSUFBSSxDQUFDLENBQUM7WUFDN0NDLFdBQVcsR0FBRyxJQUFJLENBQUN1RixjQUFjLElBQUksUUFBUTtZQUM3Q3RGLGNBQWMsR0FBRyxJQUFJLENBQUN1RixpQkFBaUIsSUFBSSxVQUFVO1lBQ3JEdEYsV0FBVyxHQUFHLElBQUksQ0FBQ3VGLGNBQWMsSUFBSSxnQkFBZ0I7WUFFckR0RixNQUFNLEdBQUcsSUFBSSxDQUFDQSxNQUFNLENBQUNDLEdBQUcsQ0FBQyxVQUFBMEcsS0FBSyxFQUFJO2NBQ3BDLElBQU1ILEdBQUcsR0FBRyxJQUFJSSxHQUFHLENBQUNELEtBQUssQ0FBQ0gsR0FBRyxDQUFDO2NBQzlCLElBQU0zSSxPQUFPLEdBQUcySSxHQUFHLENBQUNLLFlBQVksQ0FBQ3BILEdBQUcsQ0FBQyxHQUFHLENBQUM7Y0FDekMsT0FBTztnQkFDSFcsV0FBVyw4SEFHS3VHLEtBQUssQ0FBQ0gsR0FBRyx1RUFDbUIzSSxPQUFPLDZGQUVSQSxPQUFPO2NBR3RELENBQUM7WUFDTCxDQUFDLENBQUM7WUFFSXdDLFNBQVMsR0FBRyxJQUFJLENBQUNBLFNBQVMsQ0FBQ0osR0FBRyxDQUFDLFVBQUN4QyxRQUFRLEVBQUs7Y0FDL0MsSUFBTUssSUFBSSxHQUFHRSxNQUFNLENBQUNQLFFBQVEsQ0FBQ1EsS0FBSyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUkxQixZQUFZO2NBQzNELE9BQU87Z0JBQ0g2RCxXQUFXLDhIQUdLM0MsUUFBUSxrRkFDK0JLLElBQUksdUVBQ2ZMLFFBQVEsMEVBQ0xBLFFBQVEsd0VBQ1ZBLFFBQVEsc0VBRWpDQSxRQUFRO2NBR2hDLENBQUM7WUFDTCxDQUFDLENBQUM7WUFFSStDLE1BQU0sR0FBRyxJQUFJLENBQUNBLE1BQU0sQ0FBQ1AsR0FBRyxDQUFDLFVBQUFrRyxLQUFLLEVBQUk7Y0FDcEMsSUFBTXhJLFdBQVcsR0FBR3RCLDZEQUFLLENBQUNzQixXQUFXLENBQUMwSSxTQUFTLENBQUNGLEtBQUssQ0FBQ0csV0FBVyxDQUFDO2NBQ2xFLE9BQU87Z0JBQ0hsRyxXQUFXLDhIQUdLK0YsS0FBSyxDQUFDSSxPQUFPLG9JQUVlSixLQUFLLENBQUNLLEdBQUcsMEVBQ043SSxXQUFXLHdFQUNid0ksS0FBSyxDQUFDSSxPQUFPLHlGQUVyQkosS0FBSyxDQUFDTSxZQUFZLHlCQUFrQjlJLFdBQVcscUNBQTRCd0ksS0FBSyxDQUFDTyxPQUFPO2NBRWpJLENBQUM7WUFDTCxDQUFDLENBQUM7WUFFSXZJLGFBQWEsR0FBR3RCLENBQUMsQ0FBQ1YsZ0RBQVEsQ0FBQ3dFLE1BQU0sQ0FBQyxJQUFJLENBQUNoRSxhQUFhLEVBQUU7Y0FDeEQ2QyxvQkFBb0IsRUFBcEJBLG9CQUFvQjtjQUNwQkcsSUFBSSxFQUFKQSxJQUFJO2NBQ0pFLFdBQVcsRUFBWEEsV0FBVztjQUNYQyxjQUFjLEVBQWRBLGNBQWM7Y0FDZEMsV0FBVyxFQUFYQSxXQUFXO2NBQ1hDLE1BQU0sRUFBTkEsTUFBTTtjQUNOSyxTQUFTLEVBQVRBLFNBQVM7Y0FDVEcsTUFBTSxFQUFOQTtZQUNKLENBQUMsQ0FBQyxDQUFDLEVBRUg7WUFDQSxJQUFJLENBQUNyQyxhQUFhLENBQUMySSxJQUFJLENBQUMzSSxhQUFhLENBQUMySSxJQUFJLENBQUMsQ0FBQyxDQUFDO1lBRTdDLElBQUksQ0FBQ2hHLGFBQWEsQ0FBQyxDQUFDO1lBRXBCLElBQUksQ0FBQ0MsU0FBUyxHQUFHM0UsMkRBQWUsQ0FBQyxJQUFJLENBQUMrQixhQUFhLENBQUNzQixHQUFHLENBQUMsQ0FBQyxDQUFDLEVBQUU7Y0FDeER1QixpQkFBaUIsRUFBRSxLQUFLO2NBQ3hCQyx1QkFBdUIsRUFBRSxLQUFLO2NBQzlCQyxpQkFBaUIsRUFBRTtZQUN2QixDQUFDLENBQUM7WUFFRixJQUFJLENBQUNsRSxVQUFVLENBQUMsQ0FBQztVQUFDO1lBQUEsT0FBQWlKLFNBQUEsQ0FBQWxNLENBQUE7UUFBQTtNQUFBLEdBQUFnTSxRQUFBO0lBQUEsQ0FDckI7SUFBQSxTQTlGS0YsU0FBU0EsQ0FBQTtNQUFBLE9BQUFDLFVBQUEsQ0FBQWpLLEtBQUEsT0FBQUQsU0FBQTtJQUFBO0lBQUEsT0FBVGlLLFNBQVM7RUFBQTtFQUFBTCxPQUFBLENBZ0dmdEgsU0FBUyxHQUFULFNBQUFBLFNBQVNBLENBQUE2SSxNQUFBLEVBR0Q7SUFBQSxJQUFBQyxNQUFBO0lBQUEsSUFBQUMsS0FBQSxHQUFBRixNQUFBLGNBQUosQ0FBQyxDQUFDLEdBQUFBLE1BQUE7TUFBQUcsZ0JBQUEsR0FBQUQsS0FBQSxDQUZGRSxVQUFVO01BQVZBLFVBQVUsR0FBQUQsZ0JBQUEsY0FBRyxLQUFLLEdBQUFBLGdCQUFBO01BQUFFLFdBQUEsR0FBQUgsS0FBQSxDQUNsQkksUUFBUTtNQUFSQSxRQUFRLEdBQUFELFdBQUEsY0FBRyxLQUFLLEdBQUFBLFdBQUE7SUFFaEIsSUFBSSxDQUFDM0IsZ0JBQWdCLENBQUMsQ0FBQztJQUV2QixJQUFJLENBQUNJLFNBQVMsQ0FBQyxDQUFDLENBQUNuSyxJQUFJLENBQUMsWUFBTTtNQUN4QixJQUFJeUwsVUFBVSxFQUFFO1FBQ1osSUFBTXRKLE9BQU8sR0FBR21KLE1BQUksQ0FBQzdJLGFBQWEsQ0FBQ2pCLElBQUksQ0FBQyxvQ0FBb0MsQ0FBQyxDQUFDb0ssS0FBSyxDQUFDLENBQUMsQ0FBQzVKLElBQUksQ0FBQyx5QkFBeUIsQ0FBQztRQUNySHNKLE1BQUksQ0FBQ3ZJLFlBQVksQ0FBQ1osT0FBTyxDQUFDO01BQzlCO01BRUEsSUFBSXdKLFFBQVEsRUFBRTtRQUNWLElBQU05RyxHQUFHLEdBQUd5RyxNQUFJLENBQUM3SSxhQUFhLENBQUNqQixJQUFJLENBQUMsK0NBQStDLENBQUMsQ0FBQ29LLEtBQUssQ0FBQyxDQUFDO1FBQzVGTixNQUFJLENBQUNySSxVQUFVLENBQ1g0QixHQUFHLENBQUM3QyxJQUFJLENBQUMseUJBQXlCLENBQUMsRUFDbkM2QyxHQUFHLENBQUM3QyxJQUFJLENBQUMsNEJBQTRCLENBQUMsRUFDdEM2QyxHQUFHLENBQUM3QyxJQUFJLENBQUMsMEJBQTBCLENBQUMsRUFDcEM2QyxHQUFHLENBQUM3QyxJQUFJLENBQUMsbUNBQW1DLENBQ2hELENBQUM7TUFDTDtNQUVBc0osTUFBSSxDQUFDakcsU0FBUyxDQUFDWSxRQUFRLENBQUMsQ0FBQztNQUV6QkMsVUFBVSxDQUFDLFlBQU07UUFDYm9GLE1BQUksQ0FBQzdJLGFBQWEsQ0FBQ2pCLElBQUksQ0FBQyx3Q0FBd0MsQ0FBQyxDQUFDMkUsT0FBTyxDQUFDLE9BQU8sQ0FBQztNQUN0RixDQUFDLEVBQUUsR0FBRyxDQUFDO0lBQ1gsQ0FBQyxDQUFDO0VBQ04sQ0FBQztFQUFBMkQsT0FBQSxDQUVLVSxZQUFZO0lBQUEsSUFBQXFCLGFBQUEsR0FBQTVMLGlCQUFBLGNBQUFiLFlBQUEsR0FBQUUsQ0FBQSxDQUFsQixTQUFBd00sU0FBQTtNQUFBLElBQUFDLHFCQUFBLEVBQUFDLFNBQUEsRUFBQUMsVUFBQSxFQUFBQyxxQkFBQSxFQUFBQyxVQUFBLEVBQUFDLFdBQUEsRUFBQUMscUJBQUEsRUFBQUMsVUFBQSxFQUFBQyxXQUFBLEVBQUFDLElBQUEsRUFBQUMsS0FBQSxFQUFBM0gsTUFBQSxFQUFBUixNQUFBLEVBQUFLLFNBQUE7TUFBQSxPQUFBdkYsWUFBQSxHQUFBQyxDQUFBLFdBQUFxTixTQUFBO1FBQUEsa0JBQUFBLFNBQUEsQ0FBQXRQLENBQUE7VUFBQTtZQUFBLE1BQ1EsSUFBSSxDQUFDMEgsTUFBTSxJQUFJLElBQUksQ0FBQ1IsTUFBTSxJQUFJLElBQUksQ0FBQ0ssU0FBUztjQUFBK0gsU0FBQSxDQUFBdFAsQ0FBQTtjQUFBO1lBQUE7WUFBQSxPQUFBc1AsU0FBQSxDQUFBck8sQ0FBQTtVQUFBO1lBQUEwTixxQkFBQSxHQUVoQixJQUFJLENBQUN4QyxRQUFRLENBQUNoSCxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUNnQyxHQUFHLENBQUNqQyxNQUFNLENBQUMsRUFBN0QwSixTQUFTLEdBQUFELHFCQUFBLEtBQUVFLFVBQVUsR0FBQUYscUJBQUE7WUFBQUcscUJBQUEsR0FDTSxJQUFJLENBQUMxQyxXQUFXLENBQUNqSCxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUNnQyxHQUFHLENBQUNqQyxNQUFNLENBQUMsRUFBbEU2SixVQUFVLEdBQUFELHFCQUFBLEtBQUVFLFdBQVcsR0FBQUYscUJBQUE7WUFBQUcscUJBQUEsR0FDSSxJQUFJLENBQUM1QyxTQUFTLENBQUNsSCxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUNnQyxHQUFHLENBQUNqQyxNQUFNLENBQUMsRUFBaEVnSyxVQUFVLEdBQUFELHFCQUFBLEtBQUVFLFdBQVcsR0FBQUYscUJBQUE7WUFBQUssU0FBQSxDQUFBdFAsQ0FBQTtZQUFBLE9BRVgrRCxDQUFDLENBQUN3TCxJQUFJLENBQUM7Y0FDdEI3QixHQUFHLEVBQUUsVUFBVTtjQUNmOEIsTUFBTSxFQUFFLE1BQU07Y0FDZDVLLElBQUksRUFBRTZLLElBQUksQ0FBQ0MsU0FBUyxDQUFDO2dCQUNqQkMsS0FBSywrOERBMkNKO2dCQUNEQyxTQUFTLEVBQUU7a0JBQ1AzRCxTQUFTLEVBQUUsSUFBSSxDQUFDQSxTQUFTO2tCQUN6QjJDLFNBQVMsRUFBVEEsU0FBUztrQkFDVEMsVUFBVSxFQUFWQSxVQUFVO2tCQUNWRSxVQUFVLEVBQVZBLFVBQVU7a0JBQ1ZDLFdBQVcsRUFBWEEsV0FBVztrQkFDWEUsVUFBVSxFQUFWQSxVQUFVO2tCQUNWQyxXQUFXLEVBQVhBO2dCQUNKO2NBQ0osQ0FBQyxDQUFDO2NBQ0ZVLE9BQU8sRUFBRTtnQkFDTCxjQUFjLEVBQUUsa0JBQWtCO2dCQUNsQ0MsYUFBYSxjQUFZLElBQUksQ0FBQzVEO2NBQ2xDLENBQUM7Y0FDRDZELFNBQVMsRUFBRTtnQkFDUEMsZUFBZSxFQUFFO2NBQ3JCO1lBQ0osQ0FBQyxDQUFDO1VBQUE7WUFqRUlaLElBQUksR0FBQUUsU0FBQSxDQUFBdE8sQ0FBQTtZQUFBcU8sS0FBQSxHQW1FMEIsQ0FDaENELElBQUksQ0FBQ3hLLElBQUksQ0FBQ3FMLElBQUksQ0FBQ0MsT0FBTyxDQUFDeEksTUFBTSxDQUFDeUksS0FBSyxDQUFDaEosR0FBRyxDQUFDLFVBQUFpSixLQUFBO2NBQUEsSUFBR0MsSUFBSSxHQUFBRCxLQUFBLENBQUpDLElBQUk7Y0FBQSxPQUFPQSxJQUFJO1lBQUEsRUFBQyxFQUMzRGpCLElBQUksQ0FBQ3hLLElBQUksQ0FBQ3FMLElBQUksQ0FBQ0MsT0FBTyxDQUFDaEosTUFBTSxDQUFDaUosS0FBSyxDQUFDaEosR0FBRyxDQUFDLFVBQUFtSixLQUFBO2NBQUEsSUFBR0QsSUFBSSxHQUFBQyxLQUFBLENBQUpELElBQUk7Y0FBQSxPQUFPQSxJQUFJO1lBQUEsRUFBQyxFQUMzRGpCLElBQUksQ0FBQ3hLLElBQUksQ0FBQ3FMLElBQUksQ0FBQ0MsT0FBTyxDQUFDSyxZQUFZLENBQUNKLEtBQUssQ0FDcEN4SSxNQUFNLENBQUMsVUFBQTZJLEtBQUE7Y0FBQSxJQUFHSCxJQUFJLEdBQUFHLEtBQUEsQ0FBSkgsSUFBSTtjQUFBLE9BQU9BLElBQUksQ0FBQ3hKLElBQUksS0FBSyxRQUFRO1lBQUEsRUFBQyxDQUM1Q00sR0FBRyxDQUFDLFVBQUFzSixLQUFBO2NBQUEsSUFBR0osSUFBSSxHQUFBSSxLQUFBLENBQUpKLElBQUk7Y0FBQSxPQUFPQSxJQUFJLENBQUM1TyxLQUFLO1lBQUEsRUFBQyxDQUNyQyxFQU5NaUcsTUFBTSxHQUFBMkgsS0FBQSxLQUFFbkksTUFBTSxHQUFBbUksS0FBQSxLQUFFOUgsU0FBUyxHQUFBOEgsS0FBQTtZQVFoQztBQUNSO0FBQ0E7WUFDUSxJQUFJLENBQUMzSCxNQUFNLEdBQUdBLE1BQU07O1lBRXBCO0FBQ1I7QUFDQTtZQUNRLElBQUksQ0FBQ1IsTUFBTSxHQUFHQSxNQUFNOztZQUVwQjtBQUNSO0FBQ0E7WUFDUSxJQUFJLENBQUNLLFNBQVMsR0FBR0EsU0FBUztVQUFDO1lBQUEsT0FBQStILFNBQUEsQ0FBQXJPLENBQUE7UUFBQTtNQUFBLEdBQUF5TixRQUFBO0lBQUEsQ0FDOUI7SUFBQSxTQWhHS3RCLFlBQVlBLENBQUE7TUFBQSxPQUFBcUIsYUFBQSxDQUFBMUwsS0FBQSxPQUFBRCxTQUFBO0lBQUE7SUFBQSxPQUFac0ssWUFBWTtFQUFBO0VBQUEsT0FBQXpCLHFCQUFBO0FBQUEsRUE1S3FCakksaUJBQWlCO0FBNlEzRCxJQUVvQmdOLFlBQVksMEJBQUFDLHFCQUFBO0VBQzdCLFNBQUFELGFBQVk5TSxRQUFRLEVBQUU7SUFBQSxJQUFBZ04sTUFBQTtJQUNsQkEsTUFBQSxHQUFBRCxxQkFBQSxDQUFBcFAsSUFBQSxPQUFNcUMsUUFBUSxDQUFDO0lBQ2ZnTixNQUFBLENBQUtDLGlCQUFpQixHQUFHLElBQUluTixpQkFBaUIsQ0FBQWtOLE1BQUEsRUFBT2hOLFFBQVEsQ0FBQztJQUFDLE9BQUFnTixNQUFBO0VBQ25FO0VBQUMxTixjQUFBLENBQUF3TixZQUFBLEVBQUFDLHFCQUFBO0VBQUEsSUFBQUcsT0FBQSxHQUFBSixZQUFBLENBQUFwUSxTQUFBO0VBQUF3USxPQUFBLENBRUQ1TSxVQUFVLEdBQVYsU0FBQUEsVUFBVUEsQ0FBQSxFQUFHO0lBQ1R5TSxxQkFBQSxDQUFBclEsU0FBQSxDQUFNNEQsVUFBVSxDQUFBM0MsSUFBQTtJQUNoQixJQUFJLENBQUNzUCxpQkFBaUIsQ0FBQzNNLFVBQVUsQ0FBQyxDQUFDO0VBQ3ZDLENBQUM7RUFBQSxPQUFBd00sWUFBQTtBQUFBLEVBVHFDbE4sb0VBQXVCOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OzswQkN0dkJqRSx1S0FBQTVELENBQUEsRUFBQUMsQ0FBQSxFQUFBQyxDQUFBLHdCQUFBQyxNQUFBLEdBQUFBLE1BQUEsT0FBQUMsQ0FBQSxHQUFBRixDQUFBLENBQUFHLFFBQUEsa0JBQUFDLENBQUEsR0FBQUosQ0FBQSxDQUFBSyxXQUFBLDhCQUFBQyxFQUFBTixDQUFBLEVBQUFFLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLFFBQUFDLENBQUEsR0FBQUwsQ0FBQSxJQUFBQSxDQUFBLENBQUFNLFNBQUEsWUFBQUMsU0FBQSxHQUFBUCxDQUFBLEdBQUFPLFNBQUEsRUFBQUMsQ0FBQSxHQUFBQyxNQUFBLENBQUFDLE1BQUEsQ0FBQUwsQ0FBQSxDQUFBQyxTQUFBLFVBQUFLLG1CQUFBLENBQUFILENBQUEsdUJBQUFWLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLFFBQUFFLENBQUEsRUFBQUMsQ0FBQSxFQUFBRyxDQUFBLEVBQUFJLENBQUEsTUFBQUMsQ0FBQSxHQUFBWCxDQUFBLFFBQUFZLENBQUEsT0FBQUMsQ0FBQSxLQUFBRixDQUFBLEtBQUFiLENBQUEsS0FBQWdCLENBQUEsRUFBQXBCLENBQUEsRUFBQXFCLENBQUEsRUFBQUMsQ0FBQSxFQUFBTixDQUFBLEVBQUFNLENBQUEsQ0FBQUMsSUFBQSxDQUFBdkIsQ0FBQSxNQUFBc0IsQ0FBQSxXQUFBQSxFQUFBckIsQ0FBQSxFQUFBQyxDQUFBLFdBQUFNLENBQUEsR0FBQVAsQ0FBQSxFQUFBUSxDQUFBLE1BQUFHLENBQUEsR0FBQVosQ0FBQSxFQUFBbUIsQ0FBQSxDQUFBZixDQUFBLEdBQUFGLENBQUEsRUFBQW1CLENBQUEsZ0JBQUFDLEVBQUFwQixDQUFBLEVBQUFFLENBQUEsU0FBQUssQ0FBQSxHQUFBUCxDQUFBLEVBQUFVLENBQUEsR0FBQVIsQ0FBQSxFQUFBSCxDQUFBLE9BQUFpQixDQUFBLElBQUFGLENBQUEsS0FBQVYsQ0FBQSxJQUFBTCxDQUFBLEdBQUFnQixDQUFBLENBQUFPLE1BQUEsRUFBQXZCLENBQUEsVUFBQUssQ0FBQSxFQUFBRSxDQUFBLEdBQUFTLENBQUEsQ0FBQWhCLENBQUEsR0FBQXFCLENBQUEsR0FBQUgsQ0FBQSxDQUFBRixDQUFBLEVBQUFRLENBQUEsR0FBQWpCLENBQUEsS0FBQU4sQ0FBQSxRQUFBSSxDQUFBLEdBQUFtQixDQUFBLEtBQUFyQixDQUFBLE1BQUFRLENBQUEsR0FBQUosQ0FBQSxFQUFBQyxDQUFBLEdBQUFELENBQUEsWUFBQUMsQ0FBQSxXQUFBRCxDQUFBLE1BQUFBLENBQUEsTUFBQVIsQ0FBQSxJQUFBUSxDQUFBLE9BQUFjLENBQUEsTUFBQWhCLENBQUEsR0FBQUosQ0FBQSxRQUFBb0IsQ0FBQSxHQUFBZCxDQUFBLFFBQUFDLENBQUEsTUFBQVUsQ0FBQSxDQUFBQyxDQUFBLEdBQUFoQixDQUFBLEVBQUFlLENBQUEsQ0FBQWYsQ0FBQSxHQUFBSSxDQUFBLE9BQUFjLENBQUEsR0FBQUcsQ0FBQSxLQUFBbkIsQ0FBQSxHQUFBSixDQUFBLFFBQUFNLENBQUEsTUFBQUosQ0FBQSxJQUFBQSxDQUFBLEdBQUFxQixDQUFBLE1BQUFqQixDQUFBLE1BQUFOLENBQUEsRUFBQU0sQ0FBQSxNQUFBSixDQUFBLEVBQUFlLENBQUEsQ0FBQWYsQ0FBQSxHQUFBcUIsQ0FBQSxFQUFBaEIsQ0FBQSxjQUFBSCxDQUFBLElBQUFKLENBQUEsYUFBQW1CLENBQUEsUUFBQUgsQ0FBQSxPQUFBZCxDQUFBLHFCQUFBRSxDQUFBLEVBQUFXLENBQUEsRUFBQVEsQ0FBQSxRQUFBVCxDQUFBLFlBQUFVLFNBQUEsdUNBQUFSLENBQUEsVUFBQUQsQ0FBQSxJQUFBSyxDQUFBLENBQUFMLENBQUEsRUFBQVEsQ0FBQSxHQUFBaEIsQ0FBQSxHQUFBUSxDQUFBLEVBQUFMLENBQUEsR0FBQWEsQ0FBQSxHQUFBeEIsQ0FBQSxHQUFBUSxDQUFBLE9BQUFULENBQUEsR0FBQVksQ0FBQSxNQUFBTSxDQUFBLEtBQUFWLENBQUEsS0FBQUMsQ0FBQSxHQUFBQSxDQUFBLFFBQUFBLENBQUEsU0FBQVUsQ0FBQSxDQUFBZixDQUFBLFFBQUFrQixDQUFBLENBQUFiLENBQUEsRUFBQUcsQ0FBQSxLQUFBTyxDQUFBLENBQUFmLENBQUEsR0FBQVEsQ0FBQSxHQUFBTyxDQUFBLENBQUFDLENBQUEsR0FBQVIsQ0FBQSxhQUFBSSxDQUFBLE1BQUFSLENBQUEsUUFBQUMsQ0FBQSxLQUFBSCxDQUFBLFlBQUFMLENBQUEsR0FBQU8sQ0FBQSxDQUFBRixDQUFBLFdBQUFMLENBQUEsR0FBQUEsQ0FBQSxDQUFBMEIsSUFBQSxDQUFBbkIsQ0FBQSxFQUFBSSxDQUFBLFVBQUFjLFNBQUEsMkNBQUF6QixDQUFBLENBQUEyQixJQUFBLFNBQUEzQixDQUFBLEVBQUFXLENBQUEsR0FBQVgsQ0FBQSxDQUFBNEIsS0FBQSxFQUFBcEIsQ0FBQSxTQUFBQSxDQUFBLG9CQUFBQSxDQUFBLEtBQUFSLENBQUEsR0FBQU8sQ0FBQSxlQUFBUCxDQUFBLENBQUEwQixJQUFBLENBQUFuQixDQUFBLEdBQUFDLENBQUEsU0FBQUcsQ0FBQSxHQUFBYyxTQUFBLHVDQUFBcEIsQ0FBQSxnQkFBQUcsQ0FBQSxPQUFBRCxDQUFBLEdBQUFSLENBQUEsY0FBQUMsQ0FBQSxJQUFBaUIsQ0FBQSxHQUFBQyxDQUFBLENBQUFmLENBQUEsUUFBQVEsQ0FBQSxHQUFBVixDQUFBLENBQUF5QixJQUFBLENBQUF2QixDQUFBLEVBQUFlLENBQUEsT0FBQUUsQ0FBQSxrQkFBQXBCLENBQUEsSUFBQU8sQ0FBQSxHQUFBUixDQUFBLEVBQUFTLENBQUEsTUFBQUcsQ0FBQSxHQUFBWCxDQUFBLGNBQUFlLENBQUEsbUJBQUFhLEtBQUEsRUFBQTVCLENBQUEsRUFBQTJCLElBQUEsRUFBQVYsQ0FBQSxTQUFBaEIsQ0FBQSxFQUFBSSxDQUFBLEVBQUFFLENBQUEsUUFBQUksQ0FBQSxRQUFBUyxDQUFBLGdCQUFBVixVQUFBLGNBQUFtQixrQkFBQSxjQUFBQywyQkFBQSxLQUFBOUIsQ0FBQSxHQUFBWSxNQUFBLENBQUFtQixjQUFBLE1BQUF2QixDQUFBLE1BQUFMLENBQUEsSUFBQUgsQ0FBQSxDQUFBQSxDQUFBLElBQUFHLENBQUEsU0FBQVcsbUJBQUEsQ0FBQWQsQ0FBQSxPQUFBRyxDQUFBLGlDQUFBSCxDQUFBLEdBQUFXLENBQUEsR0FBQW1CLDBCQUFBLENBQUFyQixTQUFBLEdBQUFDLFNBQUEsQ0FBQUQsU0FBQSxHQUFBRyxNQUFBLENBQUFDLE1BQUEsQ0FBQUwsQ0FBQSxZQUFBTyxFQUFBaEIsQ0FBQSxXQUFBYSxNQUFBLENBQUFvQixjQUFBLEdBQUFwQixNQUFBLENBQUFvQixjQUFBLENBQUFqQyxDQUFBLEVBQUErQiwwQkFBQSxLQUFBL0IsQ0FBQSxDQUFBa0MsU0FBQSxHQUFBSCwwQkFBQSxFQUFBaEIsbUJBQUEsQ0FBQWYsQ0FBQSxFQUFBTSxDQUFBLHlCQUFBTixDQUFBLENBQUFVLFNBQUEsR0FBQUcsTUFBQSxDQUFBQyxNQUFBLENBQUFGLENBQUEsR0FBQVosQ0FBQSxXQUFBOEIsaUJBQUEsQ0FBQXBCLFNBQUEsR0FBQXFCLDBCQUFBLEVBQUFoQixtQkFBQSxDQUFBSCxDQUFBLGlCQUFBbUIsMEJBQUEsR0FBQWhCLG1CQUFBLENBQUFnQiwwQkFBQSxpQkFBQUQsaUJBQUEsR0FBQUEsaUJBQUEsQ0FBQUssV0FBQSx3QkFBQXBCLG1CQUFBLENBQUFnQiwwQkFBQSxFQUFBekIsQ0FBQSx3QkFBQVMsbUJBQUEsQ0FBQUgsQ0FBQSxHQUFBRyxtQkFBQSxDQUFBSCxDQUFBLEVBQUFOLENBQUEsZ0JBQUFTLG1CQUFBLENBQUFILENBQUEsRUFBQVIsQ0FBQSxpQ0FBQVcsbUJBQUEsQ0FBQUgsQ0FBQSw4REFBQXdCLFlBQUEsWUFBQUEsYUFBQSxhQUFBQyxDQUFBLEVBQUE3QixDQUFBLEVBQUE4QixDQUFBLEVBQUF0QixDQUFBO0FBQUEsU0FBQUQsb0JBQUFmLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLEVBQUFILENBQUEsUUFBQU8sQ0FBQSxHQUFBSyxNQUFBLENBQUEwQixjQUFBLFFBQUEvQixDQUFBLHVCQUFBUixDQUFBLElBQUFRLENBQUEsUUFBQU8sbUJBQUEsWUFBQXlCLG1CQUFBeEMsQ0FBQSxFQUFBRSxDQUFBLEVBQUFFLENBQUEsRUFBQUgsQ0FBQSxhQUFBSyxFQUFBSixDQUFBLEVBQUFFLENBQUEsSUFBQVcsbUJBQUEsQ0FBQWYsQ0FBQSxFQUFBRSxDQUFBLFlBQUFGLENBQUEsZ0JBQUF5QyxPQUFBLENBQUF2QyxDQUFBLEVBQUFFLENBQUEsRUFBQUosQ0FBQSxTQUFBRSxDQUFBLEdBQUFNLENBQUEsR0FBQUEsQ0FBQSxDQUFBUixDQUFBLEVBQUFFLENBQUEsSUFBQTJCLEtBQUEsRUFBQXpCLENBQUEsRUFBQXNDLFVBQUEsR0FBQXpDLENBQUEsRUFBQTBDLFlBQUEsR0FBQTFDLENBQUEsRUFBQTJDLFFBQUEsR0FBQTNDLENBQUEsTUFBQUQsQ0FBQSxDQUFBRSxDQUFBLElBQUFFLENBQUEsSUFBQUUsQ0FBQSxhQUFBQSxDQUFBLGNBQUFBLENBQUEsbUJBQUFTLG1CQUFBLENBQUFmLENBQUEsRUFBQUUsQ0FBQSxFQUFBRSxDQUFBLEVBQUFILENBQUE7QUFBQSxTQUFBbVIsa0JBQUFwUixDQUFBLEVBQUFFLENBQUEsYUFBQUQsQ0FBQSxNQUFBQSxDQUFBLEdBQUFDLENBQUEsQ0FBQXNCLE1BQUEsRUFBQXZCLENBQUEsVUFBQUssQ0FBQSxHQUFBSixDQUFBLENBQUFELENBQUEsR0FBQUssQ0FBQSxDQUFBb0MsVUFBQSxHQUFBcEMsQ0FBQSxDQUFBb0MsVUFBQSxRQUFBcEMsQ0FBQSxDQUFBcUMsWUFBQSxrQkFBQXJDLENBQUEsS0FBQUEsQ0FBQSxDQUFBc0MsUUFBQSxRQUFBL0IsTUFBQSxDQUFBMEIsY0FBQSxDQUFBdkMsQ0FBQSxFQUFBcVIsY0FBQSxDQUFBL1EsQ0FBQSxDQUFBcUYsR0FBQSxHQUFBckYsQ0FBQTtBQUFBLFNBQUFnUixhQUFBdFIsQ0FBQSxFQUFBRSxDQUFBLEVBQUFELENBQUEsV0FBQUMsQ0FBQSxJQUFBa1IsaUJBQUEsQ0FBQXBSLENBQUEsQ0FBQVUsU0FBQSxFQUFBUixDQUFBLEdBQUFELENBQUEsSUFBQW1SLGlCQUFBLENBQUFwUixDQUFBLEVBQUFDLENBQUEsR0FBQVksTUFBQSxDQUFBMEIsY0FBQSxDQUFBdkMsQ0FBQSxpQkFBQTRDLFFBQUEsU0FBQTVDLENBQUE7QUFBQSxTQUFBcVIsZUFBQXBSLENBQUEsUUFBQU8sQ0FBQSxHQUFBK1EsWUFBQSxDQUFBdFIsQ0FBQSx1Q0FBQU8sQ0FBQSxHQUFBQSxDQUFBLEdBQUFBLENBQUE7QUFBQSxTQUFBK1EsYUFBQXRSLENBQUEsRUFBQUMsQ0FBQSwyQkFBQUQsQ0FBQSxLQUFBQSxDQUFBLFNBQUFBLENBQUEsTUFBQUQsQ0FBQSxHQUFBQyxDQUFBLENBQUFFLE1BQUEsQ0FBQXFSLFdBQUEsa0JBQUF4UixDQUFBLFFBQUFRLENBQUEsR0FBQVIsQ0FBQSxDQUFBMkIsSUFBQSxDQUFBMUIsQ0FBQSxFQUFBQyxDQUFBLHVDQUFBTSxDQUFBLFNBQUFBLENBQUEsWUFBQWtCLFNBQUEseUVBQUF4QixDQUFBLEdBQUF1UixNQUFBLEdBQUFuTSxNQUFBLEVBQUFyRixDQUFBO0FBQUEsU0FBQXFELGVBQUFyRCxDQUFBLEVBQUFLLENBQUEsSUFBQUwsQ0FBQSxDQUFBUyxTQUFBLEdBQUFHLE1BQUEsQ0FBQUMsTUFBQSxDQUFBUixDQUFBLENBQUFJLFNBQUEsR0FBQVQsQ0FBQSxDQUFBUyxTQUFBLENBQUE2QyxXQUFBLEdBQUF0RCxDQUFBLEVBQUF1RCxlQUFBLENBQUF2RCxDQUFBLEVBQUFLLENBQUE7QUFBQSxTQUFBa0QsZ0JBQUF2RCxDQUFBLEVBQUFELENBQUEsV0FBQXdELGVBQUEsR0FBQTNDLE1BQUEsQ0FBQW9CLGNBQUEsR0FBQXBCLE1BQUEsQ0FBQW9CLGNBQUEsQ0FBQVYsSUFBQSxlQUFBdEIsQ0FBQSxFQUFBRCxDQUFBLFdBQUFDLENBQUEsQ0FBQWlDLFNBQUEsR0FBQWxDLENBQUEsRUFBQUMsQ0FBQSxLQUFBdUQsZUFBQSxDQUFBdkQsQ0FBQSxFQUFBRCxDQUFBO0FBQUEsU0FBQTZDLG1CQUFBekMsQ0FBQSxFQUFBSCxDQUFBLEVBQUFELENBQUEsRUFBQUUsQ0FBQSxFQUFBSSxDQUFBLEVBQUFlLENBQUEsRUFBQVosQ0FBQSxjQUFBRCxDQUFBLEdBQUFKLENBQUEsQ0FBQWlCLENBQUEsRUFBQVosQ0FBQSxHQUFBRyxDQUFBLEdBQUFKLENBQUEsQ0FBQXFCLEtBQUEsV0FBQXpCLENBQUEsZ0JBQUFKLENBQUEsQ0FBQUksQ0FBQSxLQUFBSSxDQUFBLENBQUFvQixJQUFBLEdBQUEzQixDQUFBLENBQUFXLENBQUEsSUFBQWtDLE9BQUEsQ0FBQUMsT0FBQSxDQUFBbkMsQ0FBQSxFQUFBb0MsSUFBQSxDQUFBOUMsQ0FBQSxFQUFBSSxDQUFBO0FBQUEsU0FBQTJDLGtCQUFBN0MsQ0FBQSw2QkFBQUgsQ0FBQSxTQUFBRCxDQUFBLEdBQUFrRCxTQUFBLGFBQUFKLE9BQUEsV0FBQTVDLENBQUEsRUFBQUksQ0FBQSxRQUFBZSxDQUFBLEdBQUFqQixDQUFBLENBQUErQyxLQUFBLENBQUFsRCxDQUFBLEVBQUFELENBQUEsWUFBQW9ELE1BQUFoRCxDQUFBLElBQUF5QyxrQkFBQSxDQUFBeEIsQ0FBQSxFQUFBbkIsQ0FBQSxFQUFBSSxDQUFBLEVBQUE4QyxLQUFBLEVBQUFDLE1BQUEsVUFBQWpELENBQUEsY0FBQWlELE9BQUFqRCxDQUFBLElBQUF5QyxrQkFBQSxDQUFBeEIsQ0FBQSxFQUFBbkIsQ0FBQSxFQUFBSSxDQUFBLEVBQUE4QyxLQUFBLEVBQUFDLE1BQUEsV0FBQWpELENBQUEsS0FBQWdELEtBQUE7QUFEQTtBQUNBO0FBQ0E7QUFDK0M7QUFDZjtBQUMyQztBQUNRO0FBQ2hCO0FBQ3JCO0FBRTlDLElBQU04TyxTQUFTLEdBQUcsS0FBSztBQUV2QixJQUFNQyxxQkFBcUIsR0FBRyxTQUF4QkEscUJBQXFCQSxDQUFJQyxDQUFDO0VBQUEsT0FDOUJBLENBQUMsQ0FDRUMsT0FBTyxDQUFDLElBQUksRUFBRSxFQUFFLENBQUMsQ0FDakJBLE9BQU8sQ0FBQyxTQUFTLEVBQUUsR0FBRyxDQUFDLENBQ3ZCQyxXQUFXLENBQUMsQ0FBQztBQUFBO0FBRWxCLFNBQVNDLGlCQUFpQkEsQ0FBQ2xSLENBQUMsRUFBRW1SLENBQUMsRUFBRTtFQUMvQixPQUFPTCxxQkFBcUIsQ0FBQzlRLENBQUMsQ0FBQyxLQUFLOFEscUJBQXFCLENBQUNLLENBQUMsQ0FBQztBQUM5RDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFNBQVNDLHVCQUF1QkEsQ0FBQ0MsSUFBSSxFQUFFQyxJQUFJLEVBQUU7RUFDM0MsSUFBTUMsS0FBSyxHQUFHRixJQUFJLENBQUNHLEtBQUssQ0FBQyxDQUFDLENBQUNDLElBQUksQ0FBQyxVQUFDelIsQ0FBQyxFQUFFbVIsQ0FBQztJQUFBLE9BQUtuUixDQUFDLEdBQUdtUixDQUFDO0VBQUEsRUFBQztFQUNoRCxJQUFNTyxLQUFLLEdBQUdKLElBQUksQ0FBQ0UsS0FBSyxDQUFDLENBQUMsQ0FBQ0MsSUFBSSxDQUFDLFVBQUN6UixDQUFDLEVBQUVtUixDQUFDO0lBQUEsT0FBS25SLENBQUMsR0FBR21SLENBQUM7RUFBQSxFQUFDO0VBQ2hELE9BQU9JLEtBQUssQ0FBQ3BSLE1BQU0sS0FBS3VSLEtBQUssQ0FBQ3ZSLE1BQU0sSUFBSW9SLEtBQUssQ0FBQ0ksS0FBSyxDQUFDLFVBQUNuUixLQUFLLEVBQUVvUixLQUFLO0lBQUEsT0FBS3BSLEtBQUssS0FBS2tSLEtBQUssQ0FBQ0UsS0FBSyxDQUFDO0VBQUEsRUFBQztBQUMvRjtBQUVBLElBQUlDLGNBQWM7O0FBRWxCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBTkEsU0FPZUMsdUJBQXVCQSxDQUFBQyxFQUFBLEVBQUFDLEdBQUE7RUFBQSxPQUFBQyx3QkFBQSxDQUFBblEsS0FBQSxPQUFBRCxTQUFBO0FBQUE7QUFBQSxTQUFBb1EseUJBQUE7RUFBQUEsd0JBQUEsR0FBQXJRLGlCQUFBLGNBQUFiLFlBQUEsR0FBQUUsQ0FBQSxDQUF0QyxTQUFBaVIsU0FBdUNDLFFBQVEsRUFBRUMsS0FBSztJQUFBLElBQUFDLE9BQUEsRUFBQUMsU0FBQSxFQUFBQyxLQUFBLEVBQUFDLFNBQUEsRUFBQUMsS0FBQTtJQUFBLE9BQUExUixZQUFBLEdBQUFDLENBQUEsV0FBQTBSLFNBQUE7TUFBQSxrQkFBQUEsU0FBQSxDQUFBM1QsQ0FBQTtRQUFBO1VBQUEsSUFBTHFULEtBQUs7WUFBTEEsS0FBSyxHQUFHLEVBQUU7VUFBQTtVQUNuREMsT0FBTyxHQUFHLEVBQUU7VUFDWkMsU0FBUyxHQUFHLEVBQUUsRUFBRTtVQUFBQyxLQUFBLGdCQUFBeFIsWUFBQSxHQUFBRSxDQUFBLFVBQUFzUixNQUFBO1lBQUEsSUFBQUksT0FBQSxFQUFBL1MsQ0FBQTtZQUFBLE9BQUFtQixZQUFBLEdBQUFDLENBQUEsV0FBQTRSLFNBQUE7Y0FBQSxrQkFBQUEsU0FBQSxDQUFBN1QsQ0FBQTtnQkFBQTtrQkFFWDRULE9BQU8sR0FBQUYsS0FBQSxDQUFBalMsS0FBQTtrQkFDaEI7a0JBQ01aLENBQUMsR0FBRytTLE9BQU8sQ0FBQyxDQUFDLENBQUNoUixJQUFJLENBQUMsVUFBQ2tSLE1BQU0sRUFBSztvQkFDbkM7b0JBQ0FQLFNBQVMsQ0FBQ1EsTUFBTSxDQUFDUixTQUFTLENBQUNTLE9BQU8sQ0FBQ25ULENBQUMsQ0FBQyxFQUFFLENBQUMsQ0FBQztvQkFDekMsT0FBT2lULE1BQU07a0JBQ2YsQ0FBQyxDQUFDO2tCQUNGUixPQUFPLENBQUNXLElBQUksQ0FBQ3BULENBQUMsQ0FBQztrQkFDZjBTLFNBQVMsQ0FBQ1UsSUFBSSxDQUFDcFQsQ0FBQyxDQUFDOztrQkFFakI7a0JBQUEsTUFDSTBTLFNBQVMsQ0FBQ25TLE1BQU0sSUFBSWlTLEtBQUs7b0JBQUFRLFNBQUEsQ0FBQTdULENBQUE7b0JBQUE7a0JBQUE7a0JBQUE2VCxTQUFBLENBQUE3VCxDQUFBO2tCQUFBLE9BRXJCMEMsT0FBTyxDQUFDd1IsSUFBSSxDQUFDWCxTQUFTLENBQUM7Z0JBQUE7a0JBQUEsT0FBQU0sU0FBQSxDQUFBNVMsQ0FBQTtjQUFBO1lBQUEsR0FBQXVTLEtBQUE7VUFBQTtVQUFBQyxTQUFBLEdBQUFVLCtCQUFBLENBYlhmLFFBQVE7UUFBQTtVQUFBLEtBQUFNLEtBQUEsR0FBQUQsU0FBQSxJQUFBalMsSUFBQTtZQUFBbVMsU0FBQSxDQUFBM1QsQ0FBQTtZQUFBO1VBQUE7VUFBQSxPQUFBMlQsU0FBQSxDQUFBelMsQ0FBQSxDQUFBa1Qsa0JBQUEsQ0FBQVosS0FBQTtRQUFBO1VBQUFHLFNBQUEsQ0FBQTNULENBQUE7VUFBQTtRQUFBO1VBQUEsT0FBQTJULFNBQUEsQ0FBQTFTLENBQUEsSUFrQnZCeUIsT0FBTyxDQUFDMlIsR0FBRyxDQUFDZixPQUFPLENBQUM7TUFBQTtJQUFBLEdBQUFILFFBQUE7RUFBQSxDQUM1QjtFQUFBLE9BQUFELHdCQUFBLENBQUFuUSxLQUFBLE9BQUFELFNBQUE7QUFBQTtBQUFBLElBRW9Cd1IsY0FBYywwQkFBQUMscUJBQUE7RUEyS2pDLFNBQUFELGVBQVl6SSxNQUFNLEVBQVc7SUFBQSxJQUFBMUgsS0FBQTtJQUMzQndOLCtEQUF1QixDQUFDOUYsTUFBTSxDQUFDO0lBQUMsU0FBQTJJLElBQUEsR0FBQTFSLFNBQUEsQ0FBQTFCLE1BQUEsRUFEWHFULEtBQUksT0FBQUMsS0FBQSxDQUFBRixJQUFBLE9BQUFBLElBQUEsV0FBQUcsSUFBQSxNQUFBQSxJQUFBLEdBQUFILElBQUEsRUFBQUcsSUFBQTtNQUFKRixLQUFJLENBQUFFLElBQUEsUUFBQTdSLFNBQUEsQ0FBQTZSLElBQUE7SUFBQTtJQUd6QnhRLEtBQUEsR0FBQW9RLHFCQUFBLENBQUFoVCxJQUFBLENBQUF3QixLQUFBLENBQUF3UixxQkFBQSxTQUFNMUksTUFBTSxFQUFBK0ksTUFBQSxDQUFLSCxLQUFJLEVBQUM7SUFBQ3RRLEtBQUEsQ0E3S3pCMFEsNkJBQTZCO0lBQUExUSxLQUFBLENBSTdCMlEsc0JBQXNCO0lBQUEzUSxLQUFBLENBeUR0QjRRLHFCQUFxQjtJQUFBNVEsS0FBQSxDQU9yQjZRLDBCQUEwQjtJQUFBN1EsS0FBQSxDQU8xQjhRLGlDQUFpQztJQUFBOVEsS0FBQSxDQUlqQytRLG1CQUFtQjtJQUFBL1EsS0FBQSxDQXdCbkJnUix3QkFBd0I7SUFBQWhSLEtBQUEsQ0FXeEJpUixnQkFBZ0I7SUFBQWpSLEtBQUEsQ0F5QmhCa1IsZUFBZTtJQUFBbFIsS0FBQSxDQVlmbVIsYUFBYSxHQUFHLEtBQUs7SUFBQW5SLEtBQUEsQ0FDckJvUixhQUFhLEdBQUcsS0FBSztJQUFBcFIsS0FBQSxDQUVyQnFSLHdCQUF3QixHQUFHLHNCQUFzQjtJQUVqRDtBQUNGO0FBQ0E7QUFDQTtJQUhFclIsS0FBQSxDQUlBc1IscUJBQXFCLEdBQUcsQ0FBQyxDQUFDO0lBQUF0UixLQUFBLENBRTFCdVIsT0FBTyxHQUFHO01BQ1JDLEdBQUcsRUFBRSxTQUFMQSxHQUFHQSxDQUFBLEVBQWU7UUFDaEIsSUFBSTdELFNBQVMsRUFBRTtVQUFBLElBQUE4RCxRQUFBO1VBQ2IsQ0FBQUEsUUFBQSxHQUFBRixPQUFPLEVBQUNDLEdBQUcsQ0FBQTVTLEtBQUEsQ0FBQTZTLFFBQUEsRUFBQTlTLFNBQVEsQ0FBQztRQUN0QjtNQUNGO0lBQ0YsQ0FBQztJQU9DLElBQU0rUyxLQUFLLEdBQUcxUixLQUFBLENBQUswSCxNQUFNLENBQUN6SCxJQUFJLENBQUMsc0JBQXNCLENBQUM7SUFDdEQsSUFBTTBSLGlCQUFpQixHQUFHRCxLQUFLLENBQUN6UixJQUFJLENBQUMsa0NBQWtDLENBQUM7O0lBRXhFO0FBQ0o7QUFDQTtJQUNJRCxLQUFBLENBQUs4SCxTQUFTLEdBQUcvRyxNQUFNLENBQUMyUSxLQUFLLENBQUN6UixJQUFJLENBQUMscUJBQXFCLENBQUMsQ0FBQzJSLEdBQUcsQ0FBQyxDQUFDLENBQUM7SUFDaEU1UixLQUFBLENBQUs2UixzQkFBc0IsQ0FBQ0gsS0FBSyxDQUFDOztJQUVsQztBQUNKO0FBQ0E7QUFDQTtJQUNJO0lBQ0ExUixLQUFBLENBQUs4UixvQkFBb0IsR0FBR0gsaUJBQWlCLENBQUMxVSxNQUFNLEdBQUcsQ0FBQztJQUV4RCxJQUFJK0MsS0FBQSxDQUFLOFIsb0JBQW9CLEVBQUU7TUFDN0I5UixLQUFBLENBQUsrUixvQkFBb0IsQ0FBQyxDQUFDO0lBQzdCO0lBRUEvUixLQUFBLENBQUtnUyxxQkFBcUIsQ0FBQyxDQUFDO0lBQzVCaFMsS0FBQSxDQUFLaVMseUJBQXlCLENBQUMsQ0FBQztJQUNoQ2pTLEtBQUEsQ0FBS2tTLGdCQUFnQixDQUFDLENBQUM7SUFDdkJsUyxLQUFBLENBQUttUyxpQkFBaUIsQ0FBQyxDQUFDO0lBQ3hCblMsS0FBQSxDQUFLb1Msa0JBQWtCLENBQUMsQ0FBQztJQUN6QnBTLEtBQUEsQ0FBS3FTLGlCQUFpQixDQUFDLENBQUM7SUFDeEJyUyxLQUFBLENBQUtzUyw4QkFBOEIsQ0FBQyxDQUFDO0lBQ3JDdFMsS0FBQSxDQUFLdVMsMEJBQTBCLENBQUMsQ0FBQztJQUNqQ3ZTLEtBQUEsQ0FBS3dTLGtCQUFrQixDQUFDLENBQUM7SUFDekJ4UyxLQUFBLENBQUt5UywwQkFBMEIsQ0FBQyxDQUFDO0lBQ2pDN1MsQ0FBQyxDQUFDLE1BQU0sQ0FBQyxDQUFDZ0YsT0FBTyxDQUFDLHlCQUF5QixFQUFFLENBQUM1RSxLQUFBLENBQUswSCxNQUFNLENBQUMsQ0FBQztJQUFDLE9BQUExSCxLQUFBO0VBQzlEO0VBQUNqQixjQUFBLENBQUFvUixjQUFBLEVBQUFDLHFCQUFBO0VBQUEsSUFBQXRRLE1BQUEsR0FBQXFRLGNBQUEsQ0FBQWhVLFNBQUE7RUFBQTJELE1BQUEsQ0FFRCtSLHNCQUFzQixHQUF0QixTQUFBQSxzQkFBc0JBLENBQUNILEtBQUssRUFBcUQ7SUFBQSxJQUExREEsS0FBSztNQUFMQSxLQUFLLEdBQUcsSUFBSSxDQUFDaEssTUFBTSxDQUFDekgsSUFBSSxDQUFDLHNCQUFzQixDQUFDLENBQUNvSyxLQUFLLENBQUMsQ0FBQztJQUFBO0lBQzdFLElBQU1xSSxhQUFhLEdBQUcsU0FBaEJBLGFBQWFBLENBQUlDLFFBQVEsRUFBSztNQUNsQyxJQUFNaFEsSUFBSSxHQUFHK08sS0FBSyxDQUFDelIsSUFBSSxDQUFDMFMsUUFBUSxDQUFDLENBQUN0SSxLQUFLLENBQUMsQ0FBQyxDQUFDMUgsSUFBSSxDQUFDLENBQUM7TUFFaEQsSUFBSUEsSUFBSSxFQUFFO1FBQ1IsSUFBSTtVQUNGLE9BQU8ySSxJQUFJLENBQUNzSCxLQUFLLENBQUNqUSxJQUFJLENBQUM7UUFDekIsQ0FBQyxDQUFDLE9BQU9sSCxDQUFDLEVBQUU7VUFDVjtRQUFBO01BRUo7TUFFQSxPQUFPLEVBQUU7SUFDWCxDQUFDOztJQUVEO0FBQ0o7QUFDQTtJQUNJLElBQUksQ0FBQzJRLFlBQVksR0FBR3NHLGFBQWEsQ0FBQyxvQ0FBb0MsQ0FBQzs7SUFFdkU7QUFDSjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtJQUNJLElBQUksQ0FBQ0csY0FBYyxHQUFHSCxhQUFhLENBQUMsOEJBQThCLENBQUM7SUFFbkUsSUFBSSxDQUFDbkIsT0FBTyxDQUFDQyxHQUFHLENBQUMsOEJBQThCLEVBQUUsSUFBSSxDQUFDcEYsWUFBWSxDQUFDO0lBQ25FLElBQUksQ0FBQ21GLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLGdDQUFnQyxFQUFFLElBQUksQ0FBQ3FCLGNBQWMsQ0FBQztFQUN6RSxDQUFDO0VBQUEvUyxNQUFBLENBTURnVCxZQUFZLEdBQVosU0FBQUEsWUFBWUEsQ0FBQSxFQUFVO0lBQUEsSUFBQUMsc0JBQUE7SUFBQSxTQUFBQyxLQUFBLEdBQUFyVSxTQUFBLENBQUExQixNQUFBLEVBQU5xVCxJQUFJLE9BQUFDLEtBQUEsQ0FBQXlDLEtBQUEsR0FBQUMsS0FBQSxNQUFBQSxLQUFBLEdBQUFELEtBQUEsRUFBQUMsS0FBQTtNQUFKM0MsSUFBSSxDQUFBMkMsS0FBQSxJQUFBdFUsU0FBQSxDQUFBc1UsS0FBQTtJQUFBO0lBQ2xCLElBQU1DLEtBQUssSUFBQUgsc0JBQUEsR0FBQTNDLHFCQUFBLENBQUFqVSxTQUFBLENBQVMyVyxZQUFZLEVBQUExVixJQUFBLENBQUF3QixLQUFBLENBQUFtVSxzQkFBQSxTQUFBdEMsTUFBQSxDQUFJSCxJQUFJLEVBQUM7SUFDekM0QyxLQUFLLENBQUNDLHFCQUFxQixHQUFHLElBQUksQ0FBQ0EscUJBQXFCO0lBQ3hELE9BQU9ELEtBQUs7RUFDZCxDQUFDO0VBQUFwVCxNQUFBLENBRURzVCw2QkFBNkIsR0FBN0IsU0FBQUEsNkJBQTZCQSxDQUFDM1MsSUFBSSxFQUFFO0lBQ2xDMlAscUJBQUEsQ0FBQWpVLFNBQUEsQ0FBTWlYLDZCQUE2QixDQUFBaFcsSUFBQSxPQUFDcUQsSUFBSTtJQUN4QyxJQUFNNFMsSUFBSSxHQUFHLElBQUksQ0FBQ0YscUJBQXFCLENBQUNsVCxJQUFJLENBQUMsZUFBZSxDQUFDO0lBQzdELElBQUksQ0FBQ1EsSUFBSSxDQUFDNlMsV0FBVyxJQUFJLENBQUM3UyxJQUFJLENBQUM4UyxPQUFPLEVBQUU7TUFDdENGLElBQUksQ0FBQ0csSUFBSSxDQUFDLFVBQVUsRUFBRSxJQUFJLENBQUM7SUFDN0IsQ0FBQyxNQUFNO01BQ0xILElBQUksQ0FBQ0csSUFBSSxDQUFDLFVBQVUsRUFBRSxLQUFLLENBQUM7SUFDOUI7RUFDRjs7RUFFQTtBQUNGO0FBQ0E7QUFDQTtBQUNBLEtBSkU7RUFBQTFULE1BQUEsQ0FLQTJULGdCQUFnQixHQUFoQixTQUFBQSxnQkFBZ0JBLENBQUNyVCxLQUFLLEVBQUVzVCxJQUFJLEVBQUU7SUFDNUIsSUFBSXRULEtBQUssQ0FBQ3VULGlCQUFpQixFQUFFO01BQzNCL1QsQ0FBQyxDQUFDOFQsSUFBSSxDQUFDLENBQUN6VCxJQUFJLENBQUMsc0JBQXNCLENBQUMsQ0FBQzJSLEdBQUcsQ0FBQyx5QkFBeUIsQ0FBQztNQUNuRSxJQUFJLENBQUNnQyxpQkFBaUIsQ0FBQ3hULEtBQUssRUFBRXNULElBQUksQ0FBQztJQUNyQyxDQUFDLE1BQU07TUFDTDlULENBQUMsQ0FBQzhULElBQUksQ0FBQyxDQUFDelQsSUFBSSxDQUFDLHNCQUFzQixDQUFDLENBQUMyUixHQUFHLENBQUMsS0FBSyxDQUFDO01BQy9DeEIscUJBQUEsQ0FBQWpVLFNBQUEsQ0FBTXNYLGdCQUFnQixDQUFBclcsSUFBQSxPQUFDZ0QsS0FBSyxFQUFFc1QsSUFBSTtJQUNwQztFQUNGOztFQUVBO0FBQ0Y7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBTkU7RUFBQTVULE1BQUEsQ0FPTThULGlCQUFpQjtFQUFBO0VBQUE7SUFBQSxJQUFBQyxrQkFBQSxHQUFBblYsaUJBQUEsY0FBQWIsWUFBQSxHQUFBRSxDQUFBLENBQXZCLFNBQUEySyxRQUF3QnRJLEtBQUssRUFBRXNULElBQUk7TUFBQSxJQUFBeFAsTUFBQTtNQUFBLElBQUE0UCxRQUFBLEVBQUFDLGNBQUEsRUFBQUMsV0FBQSxFQUFBQyxRQUFBLEVBQUFDLE9BQUEsRUFBQUMsT0FBQSxFQUFBQyxNQUFBLEVBQUFDLE1BQUEsRUFBQUMsRUFBQTtNQUFBLE9BQUF6VyxZQUFBLEdBQUFDLENBQUEsV0FBQTZLLFFBQUE7UUFBQSxrQkFBQUEsUUFBQSxDQUFBak0sQ0FBQSxHQUFBaU0sUUFBQSxDQUFBOU0sQ0FBQTtVQUFBO1lBQzNCaVksUUFBUSxHQUFHbFUsQ0FBQyxDQUFDLCtCQUErQixFQUFFQSxDQUFDLENBQUNRLEtBQUssQ0FBQ2tCLE1BQU0sQ0FBQyxDQUFDLENBQUNyQixJQUFJLENBQUMsZUFBZSxDQUFDO1lBQ3BGOFQsY0FBYyxHQUFHRCxRQUFRLENBQUNsQyxHQUFHLENBQUMsQ0FBQztZQUMvQm9DLFdBQVcsR0FBR0YsUUFBUSxDQUFDclQsSUFBSSxDQUFDLGFBQWEsQ0FBQyxFQUVoRDtZQUFBLE1BQ0k4VCxNQUFNLENBQUNDLFFBQVEsS0FBS0MsU0FBUztjQUFBOUwsUUFBQSxDQUFBOU0sQ0FBQTtjQUFBO1lBQUE7WUFBQSxPQUFBOE0sUUFBQSxDQUFBN0wsQ0FBQTtVQUFBO1lBSTNCbVgsUUFBUSxHQUFHLElBQUlPLFFBQVEsQ0FBQ2QsSUFBSSxDQUFDLEVBRW5DO1lBQ0F0VCxLQUFLLENBQUNDLGNBQWMsQ0FBQyxDQUFDO1lBRXRCeVQsUUFBUSxDQUFDbEMsR0FBRyxDQUFDb0MsV0FBVyxDQUFDLENBQUNSLElBQUksQ0FBQyxVQUFVLEVBQUUsSUFBSSxDQUFDO1lBRWhELElBQUksQ0FBQ2tCLFFBQVEsQ0FBQ2xRLElBQUksQ0FBQyxDQUFDO1lBRXBCLElBQUksQ0FBQ21RLHVCQUF1QixDQUFDYixRQUFRLENBQUNjLElBQUksQ0FBQyxDQUFDLEVBQUUsUUFBUSxFQUFFLFFBQVEsQ0FBQztZQUUzRFYsT0FBTyxHQUFHLFNBQVZBLE9BQU9BLENBQUlXLFFBQVEsRUFBSztjQUM1QmYsUUFBUSxDQUFDbEMsR0FBRyxDQUFDbUMsY0FBYyxDQUFDLENBQUNQLElBQUksQ0FBQyxVQUFVLEVBQUUsS0FBSyxDQUFDO2NBRXBEdFAsTUFBSSxDQUFDd1EsUUFBUSxDQUFDL1EsSUFBSSxDQUFDLENBQUM7Y0FFcEIsSUFBSSxPQUFPTyxNQUFJLENBQUM0USxPQUFPLENBQUNDLG1CQUFtQixLQUFLLFVBQVUsRUFBRTtnQkFDMUQ3USxNQUFJLENBQUM0USxPQUFPLENBQUNDLG1CQUFtQixDQUFDRixRQUFRLENBQUM7Y0FDNUM7WUFDRixDQUFDO1lBRUtWLE9BQU8sR0FBRyxTQUFWQSxPQUFPQSxDQUFJYSxTQUFTLEVBQUs7Y0FDN0I7Y0FDQSxJQUFNQyxHQUFHLEdBQUc3USxRQUFRLENBQUM4USxhQUFhLENBQUMsS0FBSyxDQUFDO2NBQ3pDRCxHQUFHLENBQUNFLFNBQVMsR0FBR0gsU0FBUztjQUV6QixJQUFJLENBQUM5USxNQUFJLENBQUNrUixxQkFBcUIsQ0FBQ3RCLFFBQVEsQ0FBQyxFQUFFO2dCQUN6Q3pHLCtEQUFVLENBQUMsQ0FBQyxDQUFDZ0ksa0JBQWtCLEdBQUd2QixRQUFRO2NBQzVDO2NBRUEsT0FBT3hHLG1FQUFjLENBQUMySCxHQUFHLENBQUNLLFdBQVcsSUFBSUwsR0FBRyxDQUFDTSxTQUFTLENBQUM7WUFDekQsQ0FBQztZQUFBLEtBRUcsSUFBSSxDQUFDVCxPQUFPLENBQUNVLG1CQUFtQjtjQUFBN00sUUFBQSxDQUFBOU0sQ0FBQTtjQUFBO1lBQUE7WUFDNUJ1WSxNQUFNLEdBQUdILFFBQVEsQ0FBQ3pSLEdBQUcsQ0FBQyxTQUFTLENBQUM7WUFDaEM2UixNQUFNLEdBQUdKLFFBQVEsQ0FBQ3pSLEdBQUcsQ0FBQyxPQUFPLENBQUM7WUFBQW1HLFFBQUEsQ0FBQWpNLENBQUE7WUFBQWlNLFFBQUEsQ0FBQTlNLENBQUE7WUFBQSxPQUc1QixJQUFJLENBQUM0WixzQkFBc0IsQ0FBQ3JCLE1BQU0sRUFBRUMsTUFBTSxDQUFDO1VBQUE7WUFBQTFMLFFBQUEsQ0FBQTlNLENBQUE7WUFBQTtVQUFBO1lBQUE4TSxRQUFBLENBQUFqTSxDQUFBO1lBQUE0WCxFQUFBLEdBQUEzTCxRQUFBLENBQUE5TCxDQUFBO1lBQUEsT0FBQThMLFFBQUEsQ0FBQTdMLENBQUEsSUFFMUNxWCxPQUFPLENBQUFHLEVBQU0sQ0FBQztVQUFBO1lBQUEzTCxRQUFBLENBQUE5TSxDQUFBO1lBQUEsT0FJbkIrRCxDQUFDLENBQUN3TCxJQUFJLENBQUM7Y0FDWHNLLElBQUksRUFBRSxNQUFNO2NBQ1puTSxHQUFHLEVBQUVtSyxJQUFJLENBQUNpQyxZQUFZLENBQUMsUUFBUSxDQUFDO2NBQ2hDbFYsSUFBSSxFQUFFd1QsUUFBUTtjQUNkMkIsV0FBVyxFQUFFLEtBQUs7Y0FDbEJDLFdBQVcsRUFBRTtZQUNmLENBQUMsQ0FBQyxDQUNDeFksSUFBSSxDQUFDLFVBQUN3WCxRQUFRO2NBQUEsT0FBS1gsT0FBTyxDQUFDVyxRQUFRLENBQUM7WUFBQSxFQUFDLENBQ3JDaUIsSUFBSSxDQUFDLFVBQUNDLElBQUksRUFBRUMsT0FBTyxFQUFFQyxLQUFLO2NBQUEsT0FBSzlCLE9BQU8sQ0FBQzhCLEtBQUssQ0FBQztZQUFBLEVBQUM7VUFBQTtZQUFBLE9BQUF0TixRQUFBLENBQUE3TCxDQUFBO1FBQUE7TUFBQSxHQUFBNEwsT0FBQTtJQUFBLENBQ2xEO0lBQUEsU0EvREtrTCxpQkFBaUJBLENBQUFzQyxHQUFBLEVBQUFDLEdBQUE7TUFBQSxPQUFBdEMsa0JBQUEsQ0FBQWpWLEtBQUEsT0FBQUQsU0FBQTtJQUFBO0lBQUEsT0FBakJpVixpQkFBaUI7RUFBQTtFQUFBOVQsTUFBQSxDQWlFdkIyVixzQkFBc0IsR0FBdEIsU0FBQUEsc0JBQXNCQSxDQUFDckIsTUFBTSxFQUFFQyxNQUFNLEVBQUU7SUFDckMsT0FBTyxJQUFJOVYsT0FBTyxDQUFDLFVBQUNDLE9BQU8sRUFBRTRYLE1BQU0sRUFBSztNQUN0Q2pKLHNFQUFTLENBQUNtSixJQUFJLENBQUNDLFVBQVUsQ0FBQ25DLE1BQU0sRUFBRUMsTUFBTSxFQUFFLFVBQUNtQyxHQUFHLEVBQUUzQixRQUFRLEVBQUs7UUFBQSxJQUFBNEIsY0FBQTtRQUMzRCxJQUFJRCxHQUFHLEVBQUU7VUFDUCxPQUFPSixNQUFNLENBQUNJLEdBQUcsQ0FBQztRQUNwQjtRQUNBLElBQUksQ0FBQTNCLFFBQVEsYUFBQTRCLGNBQUEsR0FBUjVCLFFBQVEsQ0FBRXBVLElBQUkscUJBQWRnVyxjQUFBLENBQWdCQyxNQUFNLE1BQUssU0FBUyxFQUFFO1VBQ3hDTixNQUFNLENBQUN2QixRQUFRLENBQUNwVSxJQUFJLENBQUNrVyxNQUFNLENBQUNDLElBQUksQ0FBQyxJQUFJLENBQUMsQ0FBQztRQUN6QyxDQUFDLE1BQU07VUFDTHBZLE9BQU8sQ0FBQ3FXLFFBQVEsQ0FBQztRQUNuQjtNQUNGLENBQUMsQ0FBQztJQUNKLENBQUMsQ0FBQztFQUNKOztFQUVBO0FBQ0Y7QUFDQTtBQUNBLEtBSEU7RUFBQS9VLE1BQUEsQ0FJQWtTLHFCQUFxQixHQUFyQixTQUFBQSxxQkFBcUJBLENBQUEsRUFBRztJQUN0QixJQUFNNkUsV0FBVyxHQUFHalgsQ0FBQyxDQUFDa1gsS0FBSyxDQUFDLFFBQVEsRUFBRTtNQUFFbkQsaUJBQWlCLEVBQUU7SUFBSyxDQUFDLENBQUM7SUFDbEUsSUFBTWpDLEtBQUssR0FBRyxJQUFJLENBQUNoSyxNQUFNLENBQUN6SCxJQUFJLENBQUMsc0JBQXNCLENBQUM7SUFFdEQsSUFBSSxDQUFDa1QscUJBQXFCLENBQUNsVCxJQUFJLENBQUMsZUFBZSxDQUFDLENBQUNFLEVBQUUsQ0FBQyxPQUFPLEVBQUUsVUFBQ0MsS0FBSyxFQUFLO01BQ3RFQSxLQUFLLENBQUNDLGNBQWMsQ0FBQyxDQUFDO01BQ3RCcVIsS0FBSyxDQUFDOU0sT0FBTyxDQUFDaVMsV0FBVyxDQUFDO0lBQzVCLENBQUMsQ0FBQztFQUNKLENBQUM7RUFBQS9XLE1BQUEsQ0FFRG1TLHlCQUF5QixHQUF6QixTQUFBQSx5QkFBeUJBLENBQUEsRUFBRztJQUFBLElBQUFwTixNQUFBO0lBQzFCLElBQU1rUywwQkFBMEIsR0FBRyxTQUE3QkEsMEJBQTBCQSxDQUFJM1csS0FBSyxFQUFLO01BQzVDQSxLQUFLLENBQUNDLGNBQWMsQ0FBQyxDQUFDO01BRXRCLElBQU0yVyxPQUFPLEdBQUdwWCxDQUFDLENBQUNRLEtBQUssQ0FBQ0csYUFBYSxDQUFDO01BQ3RDLElBQUl5VyxPQUFPLENBQUN4RCxJQUFJLENBQUMsVUFBVSxDQUFDLElBQUl3RCxPQUFPLENBQUMxVSxJQUFJLENBQUMsZUFBZSxDQUFDLEtBQUssTUFBTSxFQUFFO1FBQ3hFO01BQ0Y7TUFFQSxJQUFNb1AsS0FBSyxHQUFHN00sTUFBSSxDQUFDNkMsTUFBTSxDQUFDekgsSUFBSSxDQUFDLDBCQUEwQixDQUFDLENBQUNvSyxLQUFLLENBQUMsQ0FBQztNQUNsRSxJQUFJLENBQUNxSCxLQUFLLENBQUN6VSxNQUFNLEVBQUU7UUFDakI7TUFDRjtNQUVBLElBQU1nYSxVQUFVLEdBQUdELE9BQU8sQ0FBQ0UsUUFBUSxDQUFDLGlDQUFpQyxDQUFDLENBQUNqWCxJQUFJLENBQUMsdUNBQXVDLENBQUMsQ0FBQ29LLEtBQUssQ0FBQyxDQUFDO01BQzVILElBQU04TSxRQUFRLEdBQUd6RixLQUFLLENBQUN6UixJQUFJLENBQUMsNENBQTRDLENBQUMsQ0FBQ29LLEtBQUssQ0FBQyxDQUFDO01BRWpGLElBQUk0TSxVQUFVLENBQUNoYSxNQUFNLElBQUlrYSxRQUFRLENBQUNsYSxNQUFNLElBQUlrYSxRQUFRLENBQUN2RixHQUFHLENBQUMsQ0FBQyxLQUFLcUYsVUFBVSxDQUFDckYsR0FBRyxDQUFDLENBQUMsRUFBRTtRQUMvRXVGLFFBQVEsQ0FBQ3ZGLEdBQUcsQ0FBQ3FGLFVBQVUsQ0FBQ3JGLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQ2hOLE9BQU8sQ0FBQyxRQUFRLENBQUM7TUFDbEQ7TUFFQSxJQUFNOE8sSUFBSSxHQUFHaEMsS0FBSyxDQUFDLENBQUMsQ0FBQztNQUVyQixJQUFJZ0MsSUFBSSxJQUFJLENBQUNBLElBQUksQ0FBQzBELGFBQWEsQ0FBQyxDQUFDLEVBQUU7UUFDakMsSUFBTUMsWUFBWSxHQUFHM0QsSUFBSSxDQUFDNEQsYUFBYSxDQUFDLFVBQVUsQ0FBQztRQUVuRCxJQUFJRCxZQUFZLFlBQVpBLFlBQVksQ0FBRUUsY0FBYyxFQUFFO1VBQ2hDRixZQUFZLENBQUNFLGNBQWMsQ0FBQztZQUFFQyxRQUFRLEVBQUUsUUFBUTtZQUFFQyxLQUFLLEVBQUU7VUFBUyxDQUFDLENBQUM7UUFDdEU7UUFFQSxJQUFJSixZQUFZLFlBQVpBLFlBQVksQ0FBRUssS0FBSyxFQUFFO1VBQ3ZCTCxZQUFZLENBQUNLLEtBQUssQ0FBQyxDQUFDO1FBQ3RCO1FBRUEsSUFBSSxPQUFPaEUsSUFBSSxDQUFDaUUsY0FBYyxLQUFLLFVBQVUsRUFBRTtVQUM3Q2pFLElBQUksQ0FBQ2lFLGNBQWMsQ0FBQyxDQUFDO1FBQ3ZCLENBQUMsTUFBTSxJQUFJTixZQUFZLFlBQVpBLFlBQVksQ0FBRU0sY0FBYyxFQUFFO1VBQ3ZDTixZQUFZLENBQUNNLGNBQWMsQ0FBQyxDQUFDO1FBQy9CO1FBRUE7TUFDRjtNQUVBakcsS0FBSyxDQUFDOU0sT0FBTyxDQUFDLFFBQVEsQ0FBQztJQUN6QixDQUFDO0lBRUQsSUFBSSxDQUFDOEMsTUFBTSxDQUFDekgsSUFBSSxDQUFDLHFCQUFxQixDQUFDLENBQUNDLEdBQUcsQ0FBQyw0QkFBNEIsQ0FBQyxDQUFDQyxFQUFFLENBQUMsNEJBQTRCLEVBQUU0VywwQkFBMEIsQ0FBQztFQUN4SSxDQUFDO0VBQUFqWCxNQUFBLENBRURvUyxnQkFBZ0IsR0FBaEIsU0FBQUEsZ0JBQWdCQSxDQUFBLEVBQUc7SUFBQSxJQUFBMUwsTUFBQTtJQUNqQjtJQUNBO0lBQ0EsSUFBSSxDQUFDa0IsTUFBTSxDQUFDNUcsT0FBTyxDQUFDLFFBQVEsQ0FBQyxDQUFDOFcsR0FBRyxDQUFDckssNERBQVcsQ0FBQ3NLLE1BQU0sRUFBRSxZQUFNO01BQzFEclIsTUFBSSxDQUFDaEgsWUFBWSxDQUFDa04saUJBQWlCLENBQUMzSyxZQUFZLENBQUMsQ0FBQztJQUNwRCxDQUFDLENBQUM7RUFDSixDQUFDO0VBQUFqQyxNQUFBLENBRURxUyxpQkFBaUIsR0FBakIsU0FBQUEsaUJBQWlCQSxDQUFBLEVBQUc7SUFDbEIsSUFBSSxDQUFDekssTUFBTSxDQUFDekgsSUFBSSxDQUFDLCtCQUErQixDQUFDLENBQUM2WCxJQUFJLENBQUMsVUFBQ3ZTLEVBQUUsRUFBRXdTLFdBQVcsRUFBSztNQUMxRSxJQUFNQyxVQUFVLEdBQUdwWSxDQUFDLENBQUNtWSxXQUFXLENBQUM7TUFDakMsSUFBTUUsSUFBSSxHQUFHRCxVQUFVLENBQUMvWCxJQUFJLENBQUMscUJBQXFCLENBQUM7TUFDbkQsSUFBTWlZLElBQUksR0FBR0YsVUFBVSxDQUFDL1gsSUFBSSxDQUFDLHFCQUFxQixDQUFDO01BQ25ELElBQU1rWSxNQUFNLEdBQUdILFVBQVUsQ0FBQy9YLElBQUksQ0FBQyx1QkFBdUIsQ0FBQztNQUV2RCxJQUFNbVksSUFBSSxHQUFHLFNBQVBBLElBQUlBLENBQUEsRUFBUztRQUNqQkosVUFBVSxDQUFDL1gsSUFBSSxDQUFDLGFBQWEsQ0FBQyxDQUFDcUUsUUFBUSxDQUFDLFdBQVcsQ0FBQztRQUVwRCxJQUFNK1QsT0FBTyxHQUFHTCxVQUFVLENBQUMvWCxJQUFJLENBQUMscUJBQXFCLENBQUM7UUFDdEQsSUFBTXFZLFFBQVEsR0FBR0QsT0FBTyxDQUFDN1UsTUFBTSxDQUFDLFVBQVUsQ0FBQztRQUMzQyxJQUFNK1UsTUFBTSxHQUFHRixPQUFPLENBQUNoTyxLQUFLLENBQUMsQ0FBQztRQUU5QixJQUFJaU8sUUFBUSxDQUFDcmIsTUFBTSxHQUFHLENBQUMsRUFBRTtVQUN2QixJQUFNaEIsQ0FBQyxHQUFHb2MsT0FBTyxDQUFDM0osS0FBSyxDQUFDNEosUUFBUSxDQUFDO1VBQ2pDTCxJQUFJLENBQUN6RSxJQUFJLENBQUMsVUFBVSxFQUFFdlgsQ0FBQyxLQUFLLENBQUMsQ0FBQztVQUM5QmljLElBQUksQ0FBQzFFLElBQUksQ0FBQyxVQUFVLEVBQUV2WCxDQUFDLEtBQUtvYyxPQUFPLENBQUNwYixNQUFNLEdBQUcsQ0FBQyxDQUFDO1VBQy9Da2IsTUFBTSxDQUFDN1QsUUFBUSxDQUFDLFVBQVUsQ0FBQztRQUM3QixDQUFDLE1BQU0sSUFBSWlVLE1BQU0sQ0FBQ3RiLE1BQU0sR0FBRyxDQUFDLEVBQUU7VUFDNUJnYixJQUFJLENBQUN6RSxJQUFJLENBQUMsVUFBVSxFQUFFLElBQUksQ0FBQztVQUMzQjBFLElBQUksQ0FBQzFFLElBQUksQ0FBQyxVQUFVLEVBQUUsS0FBSyxDQUFDO1FBQzlCO1FBRUF3RSxVQUFVLENBQUMvWCxJQUFJLENBQUMsYUFBYSxDQUFDLENBQUN3RSxXQUFXLENBQUMsV0FBVyxDQUFDO01BQ3pELENBQUM7TUFFRDJULElBQUksQ0FBQyxDQUFDO01BRU4sSUFBTUksTUFBTSxHQUFHLFNBQVRBLE1BQU1BLENBQUlDLEdBQUcsRUFBSztRQUN0QlQsVUFBVSxDQUFDL1gsSUFBSSxDQUFDLGFBQWEsQ0FBQyxDQUFDcUUsUUFBUSxDQUFDLFdBQVcsQ0FBQztRQUVwRCxJQUFNK1QsT0FBTyxHQUFHTCxVQUFVLENBQUMvWCxJQUFJLENBQUMscUJBQXFCLENBQUM7UUFDdEQsSUFBTXFZLFFBQVEsR0FBR0QsT0FBTyxDQUFDN1UsTUFBTSxDQUFDLFVBQVUsQ0FBQztRQUMzQyxJQUFNK1UsTUFBTSxHQUFHRixPQUFPLENBQUNoTyxLQUFLLENBQUMsQ0FBQztRQUU5QixJQUFJaU8sUUFBUSxDQUFDcmIsTUFBTSxHQUFHLENBQUMsRUFBRTtVQUN2QjtVQUNBLElBQU1oQixDQUFDLEdBQUdvYyxPQUFPLENBQUMzSixLQUFLLENBQUM0SixRQUFRLENBQUM7VUFDakMsSUFBSUcsR0FBRyxFQUFFO1lBQ1A7WUFDQSxJQUFJeGMsQ0FBQyxHQUFHb2MsT0FBTyxDQUFDcGIsTUFBTSxHQUFHLENBQUMsRUFBRTtjQUMxQm9iLE9BQU8sQ0FDSkssRUFBRSxDQUFDemMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUNUdVgsSUFBSSxDQUFDLFNBQVMsRUFBRSxJQUFJLENBQUMsQ0FDckI1TyxPQUFPLENBQUMsUUFBUSxDQUFDO2NBQ3BCcVQsSUFBSSxDQUFDekUsSUFBSSxDQUFDLFVBQVUsRUFBRSxLQUFLLENBQUM7Y0FDNUIwRSxJQUFJLENBQUMxRSxJQUFJLENBQUMsVUFBVSxFQUFFdlgsQ0FBQyxHQUFHLENBQUMsS0FBS29jLE9BQU8sQ0FBQ3BiLE1BQU0sR0FBRyxDQUFDLENBQUM7WUFDckQ7VUFDRixDQUFDLE1BQU0sSUFBSWhCLENBQUMsR0FBRyxDQUFDLEVBQUU7WUFDaEI7WUFDQW9jLE9BQU8sQ0FDSkssRUFBRSxDQUFDemMsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUNUdVgsSUFBSSxDQUFDLFNBQVMsRUFBRSxJQUFJLENBQUMsQ0FDckI1TyxPQUFPLENBQUMsUUFBUSxDQUFDO1lBQ3BCc1QsSUFBSSxDQUFDMUUsSUFBSSxDQUFDLFVBQVUsRUFBRSxLQUFLLENBQUM7WUFDNUJ5RSxJQUFJLENBQUN6RSxJQUFJLENBQUMsVUFBVSxFQUFFdlgsQ0FBQyxHQUFHLENBQUMsS0FBSyxDQUFDLENBQUM7VUFDcEM7VUFDQWtjLE1BQU0sQ0FBQzdULFFBQVEsQ0FBQyxVQUFVLENBQUM7UUFDN0IsQ0FBQyxNQUFNLElBQUlpVSxNQUFNLENBQUN0YixNQUFNLEdBQUcsQ0FBQyxFQUFFO1VBQzVCO1VBQ0EsSUFBSXdiLEdBQUcsSUFBSUYsTUFBTSxDQUFDL1UsTUFBTSxDQUFDLHlCQUF5QixDQUFDLENBQUN2RyxNQUFNLEdBQUcsQ0FBQyxFQUFFO1lBQzlEO1lBQ0FvYixPQUFPLENBQUNNLEdBQUcsQ0FBQ0osTUFBTSxDQUFDLENBQUNsTyxLQUFLLENBQUMsQ0FBQyxDQUFDbUosSUFBSSxDQUFDLFNBQVMsRUFBRSxJQUFJLENBQUMsQ0FBQzVPLE9BQU8sQ0FBQyxRQUFRLENBQUM7WUFDbkVxVCxJQUFJLENBQUN6RSxJQUFJLENBQUMsVUFBVSxFQUFFLEtBQUssQ0FBQztZQUM1QjBFLElBQUksQ0FBQzFFLElBQUksQ0FBQyxVQUFVLEVBQUU2RSxPQUFPLENBQUNwYixNQUFNLEtBQUssQ0FBQyxDQUFDO1VBQzdDLENBQUMsTUFBTTtZQUNMO1lBQ0FzYixNQUFNLENBQUMvRSxJQUFJLENBQUMsU0FBUyxFQUFFLElBQUksQ0FBQyxDQUFDNU8sT0FBTyxDQUFDLFFBQVEsQ0FBQztZQUM5Q3FULElBQUksQ0FBQ3pFLElBQUksQ0FBQyxVQUFVLEVBQUUsSUFBSSxDQUFDO1lBQzNCMEUsSUFBSSxDQUFDMUUsSUFBSSxDQUFDLFVBQVUsRUFBRTZFLE9BQU8sQ0FBQ3BiLE1BQU0sS0FBSyxDQUFDLENBQUM7VUFDN0M7VUFDQWtiLE1BQU0sQ0FBQzdULFFBQVEsQ0FBQyxVQUFVLENBQUM7UUFDN0I7O1FBRUE7UUFDQSxJQUFJMFQsVUFBVSxDQUFDL1gsSUFBSSxDQUFDLHFCQUFxQixDQUFDLENBQUN1RCxNQUFNLENBQUMseUJBQXlCLENBQUMsQ0FBQ3ZHLE1BQU0sR0FBRyxDQUFDLEVBQUU7VUFDdkZrYixNQUFNLENBQUMxVCxXQUFXLENBQUMsVUFBVSxDQUFDO1FBQ2hDO1FBRUF1VCxVQUFVLENBQUMvWCxJQUFJLENBQUMsYUFBYSxDQUFDLENBQUN3RSxXQUFXLENBQUMsV0FBVyxDQUFDO01BQ3pELENBQUM7TUFFRHdULElBQUksQ0FBQzlYLEVBQUUsQ0FBQyxPQUFPLEVBQUUsVUFBQ0MsS0FBSyxFQUFLO1FBQzFCQSxLQUFLLENBQUNDLGNBQWMsQ0FBQyxDQUFDO1FBQ3RCbVksTUFBTSxDQUFDLEtBQUssQ0FBQztNQUNmLENBQUMsQ0FBQztNQUVGTixJQUFJLENBQUMvWCxFQUFFLENBQUMsT0FBTyxFQUFFLFVBQUNDLEtBQUssRUFBSztRQUMxQkEsS0FBSyxDQUFDQyxjQUFjLENBQUMsQ0FBQztRQUN0Qm1ZLE1BQU0sQ0FBQyxJQUFJLENBQUM7TUFDZCxDQUFDLENBQUM7TUFFRkwsTUFBTSxDQUFDaFksRUFBRSxDQUFDLE9BQU8sRUFBRSxVQUFDQyxLQUFLLEVBQUs7UUFDNUJBLEtBQUssQ0FBQ0MsY0FBYyxDQUFDLENBQUM7UUFDdEIsSUFBSThYLE1BQU0sQ0FBQ1MsUUFBUSxDQUFDLFVBQVUsQ0FBQyxFQUFFO1VBQy9CO1VBQ0EsSUFBTUMsUUFBUSxHQUFHYixVQUFVLENBQUMvWCxJQUFJLENBQUMscUJBQXFCLENBQUMsQ0FBQ3VULElBQUksQ0FBQyxTQUFTLEVBQUUsS0FBSyxDQUFDO1VBQzlFLElBQU1zRixLQUFLLEdBQUdkLFVBQVUsQ0FBQy9YLElBQUksQ0FBQyxhQUFhLENBQUMsQ0FBQ3VELE1BQU0sQ0FBQyx5QkFBeUIsQ0FBQyxDQUFDZ1EsSUFBSSxDQUFDLFNBQVMsRUFBRSxJQUFJLENBQUM7VUFDcEcsSUFBSXNGLEtBQUssQ0FBQzdiLE1BQU0sR0FBRyxDQUFDLEVBQUU2YixLQUFLLENBQUNsVSxPQUFPLENBQUMsUUFBUSxDQUFDLENBQUMsS0FDekMsSUFBSWlVLFFBQVEsQ0FBQzViLE1BQU0sRUFBRTRiLFFBQVEsQ0FBQ2pVLE9BQU8sQ0FBQyxRQUFRLENBQUM7VUFDcER1VCxNQUFNLENBQUMxVCxXQUFXLENBQUMsVUFBVSxDQUFDO1FBQ2hDLENBQUMsTUFBTTtVQUNMK1QsTUFBTSxDQUFDLElBQUksQ0FBQztRQUNkO01BQ0YsQ0FBQyxDQUFDO0lBQ0osQ0FBQyxDQUFDO0VBQ0o7O0VBRUE7QUFDRjtBQUNBLEtBRkU7RUFBQTFZLE1BQUEsQ0FHQXNTLGtCQUFrQixHQUFsQixTQUFBQSxrQkFBa0JBLENBQUEsRUFBRztJQUNuQixJQUFJLElBQUksQ0FBQzBDLE9BQU8sQ0FBQ1UsbUJBQW1CLEVBQUUsT0FBTyxDQUFDOztJQUU5QyxJQUFNdUQsT0FBTyxHQUFHblosQ0FBQyxtREFBZ0QsSUFBSSxDQUFDa0ksU0FBUyxRQUFJLENBQUMsQ0FBQzhKLEdBQUcsQ0FBQyxDQUFDO0lBQzFGLElBQUksQ0FBQ21ILE9BQU8sRUFBRTtJQUVkLElBQU1DLElBQUksR0FBRyxJQUFJLENBQUN0UixNQUFNLENBQUN6SCxJQUFJLENBQUMsNENBQTRDLENBQUM7SUFDM0UsSUFBTWdaLEdBQUcsR0FBR0QsSUFBSSxDQUFDcEgsR0FBRyxDQUFDLENBQUM7SUFDdEIsSUFBSW9ILElBQUksQ0FBQy9iLE1BQU0sR0FBRyxDQUFDLElBQUlnYyxHQUFHLEtBQUtGLE9BQU8sRUFBRTtNQUN0Q0MsSUFBSSxDQUFDcEgsR0FBRyxDQUFDbUgsT0FBTyxDQUFDLENBQUNuVSxPQUFPLENBQUMsUUFBUSxDQUFDO0lBQ3JDO0VBQ0YsQ0FBQztFQUFBOUUsTUFBQSxDQUVEdVMsaUJBQWlCLEdBQWpCLFNBQUFBLGlCQUFpQkEsQ0FBQSxFQUFHO0lBQ2xCLElBQVE2RyxvQkFBb0IsR0FBSyxJQUFJLENBQUNwRSxPQUFPLENBQXJDb0Usb0JBQW9CO0lBQzVCLElBQU01VixHQUFHLEdBQUcsSUFBSSxDQUFDb0UsTUFBTSxDQUFDekgsSUFBSSxDQUFDLDRCQUE0QixDQUFDO0lBQzFEcUQsR0FBRyxDQUFDN0MsSUFBSSxDQUFDLDJCQUEyQixFQUFFO01BQUUwWSxNQUFNLEVBQUU3VixHQUFHLENBQUM3QyxJQUFJLENBQUMsb0JBQW9CO0lBQUUsQ0FBQyxDQUFDO0lBRWpGaU4sdURBQWEsQ0FBQzBMLFNBQVMsQ0FBQztNQUFFRixvQkFBb0IsRUFBcEJBO0lBQXFCLENBQUMsQ0FBQztJQUNqRHhMLHVEQUFhLENBQUMyTCxHQUFHLENBQUMvVixHQUFHLENBQUM7RUFDeEIsQ0FBQztFQUFBeEQsTUFBQSxDQUVEd1MsOEJBQThCLEdBQTlCLFNBQUFBLDhCQUE4QkEsQ0FBQSxFQUFHO0lBQUEsSUFBQWxMLE1BQUE7SUFDL0IsSUFBSSxDQUFDTSxNQUFNLENBQUN4SCxHQUFHLENBQUMsOEJBQThCLEVBQUUsMkJBQTJCLENBQUM7SUFDNUUsSUFBSSxDQUFDd0gsTUFBTSxDQUFDdkgsRUFBRSxDQUFDLDhCQUE4QixFQUFFLDJCQUEyQixFQUFFLFlBQU07TUFDaEZpSCxNQUFJLENBQUNrUyw0QkFBNEIsQ0FBQyxDQUFDO0lBQ3JDLENBQUMsQ0FBQztJQUVGLElBQUksQ0FBQ0EsNEJBQTRCLENBQUMsQ0FBQztFQUNyQyxDQUFDO0VBQUF4WixNQUFBLENBRUR3Wiw0QkFBNEIsR0FBNUIsU0FBQUEsNEJBQTRCQSxDQUFBLEVBQUc7SUFBQSxJQUFBMVIsTUFBQTtJQUM3QixJQUFNOEosS0FBSyxHQUFHLElBQUksQ0FBQ2hLLE1BQU0sQ0FBQ3pILElBQUksQ0FBQyxzQkFBc0IsQ0FBQyxDQUFDb0ssS0FBSyxDQUFDLENBQUM7SUFDOUQsSUFBTWtQLGlCQUFpQixHQUFHN0gsS0FBSyxDQUFDelIsSUFBSSxDQUFDLDhCQUE4QixDQUFDLENBQUNvSyxLQUFLLENBQUMsQ0FBQztJQUU1RSxJQUFJa1AsaUJBQWlCLENBQUN0YyxNQUFNLEtBQUssQ0FBQyxFQUFFO01BQ2xDO0lBQ0Y7SUFFQSxJQUFNdWMsY0FBYyxHQUFHRCxpQkFBaUIsQ0FBQ3RaLElBQUksQ0FBQyx5Q0FBeUMsQ0FBQyxDQUFDb0ssS0FBSyxDQUFDLENBQUM7SUFFaEcsSUFBSW1QLGNBQWMsQ0FBQ3ZjLE1BQU0sS0FBSyxDQUFDLEVBQUU7TUFDL0I7SUFDRjtJQUVBLElBQU13YyxnQkFBZ0IsR0FBR0QsY0FBYyxDQUFDblksRUFBRSxDQUFDLFVBQVUsQ0FBQztJQUN0RCxJQUFNcVksUUFBUSxHQUFHLENBQUMsS0FBSyxFQUFFLEtBQUssRUFBRSxLQUFLLENBQUM7SUFFdENBLFFBQVEsQ0FBQ0MsT0FBTyxDQUFDLFVBQUNDLE9BQU8sRUFBSztNQUM1QixJQUFNQyxNQUFNLEdBQUdOLGlCQUFpQixDQUFDdFosSUFBSSxtQ0FBZ0MyWixPQUFPLFFBQUksQ0FBQyxDQUFDdlAsS0FBSyxDQUFDLENBQUM7TUFDekYsSUFBSXdQLE1BQU0sQ0FBQzVjLE1BQU0sS0FBSyxDQUFDLEVBQUU7UUFDdkI7TUFDRjtNQUVBLElBQUl3YyxnQkFBZ0IsRUFBRTtRQUNwQjdSLE1BQUksQ0FBQ2tTLDBCQUEwQixDQUFDRCxNQUFNLENBQUM7UUFDdkNBLE1BQU0sQ0FBQzdULEdBQUcsQ0FBQyxTQUFTLEVBQUUsTUFBTSxDQUFDLENBQUMxRCxJQUFJLENBQUMsYUFBYSxFQUFFLE1BQU0sQ0FBQyxDQUFDbUMsV0FBVyxDQUFDLG1CQUFtQixDQUFDO01BQzVGLENBQUMsTUFBTTtRQUNMbUQsTUFBSSxDQUFDbVMsd0JBQXdCLENBQUNGLE1BQU0sQ0FBQztRQUNyQ0EsTUFBTSxDQUFDN1QsR0FBRyxDQUFDLFNBQVMsRUFBRSxFQUFFLENBQUMsQ0FBQzFELElBQUksQ0FBQyxhQUFhLEVBQUUsT0FBTyxDQUFDO01BQ3hEO0lBQ0YsQ0FBQyxDQUFDO0VBQ0osQ0FBQztFQUFBeEMsTUFBQSxDQUVEZ2EsMEJBQTBCLEdBQTFCLFNBQUFBLDBCQUEwQkEsQ0FBQ0QsTUFBTSxFQUFFO0lBQ2pDQSxNQUFNLENBQUM1WixJQUFJLENBQUMsOENBQThDLENBQUMsQ0FBQzZYLElBQUksQ0FBQyxVQUFDdlMsRUFBRSxFQUFFeVUsRUFBRSxFQUFLO01BQzNFLElBQU0xVyxHQUFHLEdBQUcxRCxDQUFDLENBQUNvYSxFQUFFLENBQUM7TUFFakIsSUFBSSxDQUFDMVcsR0FBRyxDQUFDakMsRUFBRSxDQUFDLGdDQUFnQyxDQUFDLEVBQUU7UUFDN0NpQyxHQUFHLENBQUNoQixJQUFJLENBQUMsOEJBQThCLEVBQUVnQixHQUFHLENBQUNrUSxJQUFJLENBQUMsVUFBVSxDQUFDLEdBQUcsTUFBTSxHQUFHLE9BQU8sQ0FBQztNQUNuRjtNQUVBbFEsR0FBRyxDQUFDa1EsSUFBSSxDQUFDLFVBQVUsRUFBRSxLQUFLLENBQUMsQ0FBQ25SLFVBQVUsQ0FBQyxVQUFVLENBQUM7TUFFbEQsSUFBSWlCLEdBQUcsQ0FBQ2pDLEVBQUUsQ0FBQyxtQkFBbUIsQ0FBQyxFQUFFO1FBQy9CaUMsR0FBRyxDQUFDa1EsSUFBSSxDQUFDLFNBQVMsRUFBRSxLQUFLLENBQUM7TUFDNUIsQ0FBQyxNQUFNLElBQUlsUSxHQUFHLENBQUNqQyxFQUFFLENBQUMsUUFBUSxDQUFDLEVBQUU7UUFDM0JpQyxHQUFHLENBQUNrUSxJQUFJLENBQUMsZUFBZSxFQUFFLENBQUMsQ0FBQztNQUM5QixDQUFDLE1BQU07UUFDTGxRLEdBQUcsQ0FBQ3NPLEdBQUcsQ0FBQyxFQUFFLENBQUM7TUFDYjtJQUNGLENBQUMsQ0FBQztFQUNKLENBQUM7RUFBQTlSLE1BQUEsQ0FFRGlhLHdCQUF3QixHQUF4QixTQUFBQSx3QkFBd0JBLENBQUNGLE1BQU0sRUFBRTtJQUMvQkEsTUFBTSxDQUFDNVosSUFBSSxDQUFDLDhDQUE4QyxDQUFDLENBQUM2WCxJQUFJLENBQUMsVUFBQ3ZTLEVBQUUsRUFBRXlVLEVBQUUsRUFBSztNQUMzRSxJQUFNMVcsR0FBRyxHQUFHMUQsQ0FBQyxDQUFDb2EsRUFBRSxDQUFDO01BQ2pCLElBQU1DLGdCQUFnQixHQUFHM1csR0FBRyxDQUFDaEIsSUFBSSxDQUFDLDhCQUE4QixDQUFDLEtBQUssTUFBTTtNQUU1RWdCLEdBQUcsQ0FBQ2tRLElBQUksQ0FBQyxVQUFVLEVBQUV5RyxnQkFBZ0IsQ0FBQztNQUN0QyxJQUFJQSxnQkFBZ0IsRUFBRTtRQUNwQjNXLEdBQUcsQ0FBQ2hCLElBQUksQ0FBQyxVQUFVLEVBQUUsRUFBRSxDQUFDO01BQzFCLENBQUMsTUFBTTtRQUNMZ0IsR0FBRyxDQUFDakIsVUFBVSxDQUFDLFVBQVUsQ0FBQztNQUM1QjtJQUNGLENBQUMsQ0FBQztFQUNKLENBQUM7RUFBQXZDLE1BQUEsQ0FFRG9hLFVBQVUsR0FBVixTQUFBQSxVQUFVQSxDQUFDelosSUFBSSxFQUFXO0lBQUEsSUFBQTBaLHNCQUFBO01BQUFwUSxNQUFBO0lBQUEsU0FBQXFRLEtBQUEsR0FBQXpiLFNBQUEsQ0FBQTFCLE1BQUEsRUFBTnFULElBQUksT0FBQUMsS0FBQSxDQUFBNkosS0FBQSxPQUFBQSxLQUFBLFdBQUFDLEtBQUEsTUFBQUEsS0FBQSxHQUFBRCxLQUFBLEVBQUFDLEtBQUE7TUFBSi9KLElBQUksQ0FBQStKLEtBQUEsUUFBQTFiLFNBQUEsQ0FBQTBiLEtBQUE7SUFBQTtJQUN0QixDQUFBRixzQkFBQSxHQUFBL0oscUJBQUEsQ0FBQWpVLFNBQUEsQ0FBTStkLFVBQVUsRUFBQTljLElBQUEsQ0FBQXdCLEtBQUEsQ0FBQXViLHNCQUFBLFNBQUMxWixJQUFJLEVBQUFnUSxNQUFBLENBQUtILElBQUk7SUFDOUIsSUFBSSxDQUFDdUIsc0JBQXNCLENBQUMsQ0FBQztJQUM3QixJQUFJLENBQUN5SCw0QkFBNEIsQ0FBQyxDQUFDO0lBQ25DLElBQUksQ0FBQy9HLDBCQUEwQixDQUFDLENBQUM7SUFFakMsSUFBSSxDQUFDK0gsaUJBQWlCLENBQUM3WixJQUFJLENBQUM7SUFDNUIsSUFBSSxDQUFDOFosdUJBQXVCLENBQUM5WixJQUFJLENBQUM7SUFFbEMsSUFBSSxJQUFJLENBQUNxUixvQkFBb0IsRUFBRTtNQUM3QixJQUFJLENBQUNwSyxNQUFNLENBQUN6SCxJQUFJLENBQUMsa0NBQWtDLENBQUMsQ0FBQ3VULElBQUksQ0FBQyxVQUFVLEVBQUUsRUFBQy9TLElBQUksWUFBSkEsSUFBSSxDQUFFNlMsV0FBVyxFQUFDO01BRXpGLElBQUksSUFBSSxDQUFDNUwsTUFBTSxDQUFDekgsSUFBSSxDQUFDLDhCQUE4QixDQUFDLENBQUMyWSxRQUFRLENBQUMsU0FBUyxDQUFDLEVBQUU7UUFDeEUsSUFBSSxDQUFDLElBQUksQ0FBQzRCLHlCQUF5QixFQUFFO1VBQ25DLElBQUksQ0FBQ0MsbUJBQW1CLENBQUMsQ0FBQztRQUM1QixDQUFDLE1BQU07VUFDTCxJQUFNL0ksS0FBSyxHQUFHLElBQUksQ0FBQ2hLLE1BQU0sQ0FBQ3pILElBQUksQ0FBQyxzQkFBc0IsQ0FBQztVQUN0RCxJQUFNc1osaUJBQWlCLEdBQUc3SCxLQUFLLENBQUN6UixJQUFJLENBQUMsOEJBQThCLENBQUM7VUFDcEUsSUFBTXlhLHNCQUFzQixHQUFHbkIsaUJBQWlCLENBQUN0WixJQUFJLENBQUMsc0NBQXNDLENBQUM7VUFDN0YsSUFBTTBhLHVCQUF1QixHQUFHcEIsaUJBQWlCLENBQUN0WixJQUFJLENBQUMsOENBQThDLENBQUM7VUFDdEcsSUFBTWdVLFFBQVEsR0FBRyxJQUFJTyxRQUFRLENBQUM5QyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUM7VUFDdkMsSUFBTWtKLGFBQWEsR0FBRyxJQUFJLENBQUNDLG9CQUFvQixDQUFDdk0sS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1VBQzVELElBQU13TSxTQUFTLEdBQUcsSUFBSSxDQUFDQyxvQkFBb0I7VUFDM0MsSUFBTUMsUUFBUSxHQUFHLENBQUMsQ0FBQztVQUVuQixJQUFJLENBQUNuSSxjQUFjLENBQ2hCclAsTUFBTSxDQUFDLFVBQUFxRSxJQUFBO1lBQUEsSUFBR29ULEVBQUUsR0FBQXBULElBQUEsQ0FBRm9ULEVBQUU7WUFBQSxPQUFPTCxhQUFhLENBQUM5VSxRQUFRLENBQUNtVixFQUFFLENBQUM7VUFBQSxFQUFDLENBQzlDdEIsT0FBTyxDQUFDLFVBQUN1QixNQUFNLEVBQUs7WUFDbkIsSUFBTUMsY0FBYyxHQUFHcFIsTUFBSSxDQUFDcVIscUJBQXFCLENBQUNGLE1BQU0sQ0FBQztZQUN6RCxJQUFJQyxjQUFjLEVBQUU7Y0FDbEJILFFBQVEsQ0FBQ0UsTUFBTSxDQUFDRCxFQUFFLENBQUMsR0FBR0UsY0FBYztZQUN0QztVQUNGLENBQUMsQ0FBQztVQUNKLElBQUksQ0FBQ0Usa0JBQWtCLENBQUNYLHNCQUFzQixFQUFFbkIsaUJBQWlCLENBQUN0WixJQUFJLENBQUMsb0NBQW9DLENBQUMsRUFBRSthLFFBQVEsRUFBRSxDQUFDLENBQUMsRUFBRUosYUFBYSxDQUFDO1VBRTFJLElBQUksQ0FBQ1UsZ0JBQWdCLENBQUNaLHNCQUFzQixFQUFFQyx1QkFBdUIsRUFBRUMsYUFBYSxFQUFFM0csUUFBUSxFQUFFNkcsU0FBUyxFQUFFLElBQUksQ0FBQztVQUNoSCxJQUFJLENBQUNTLHVCQUF1QixDQUFDOWEsSUFBSSxDQUFDO1FBQ3BDO01BQ0Y7SUFDRjtFQUNGLENBQUM7RUFBQVgsTUFBQSxDQUVEd2EsaUJBQWlCLEdBQWpCLFNBQUFBLGlCQUFpQkEsQ0FBQzdaLElBQUksRUFBRTtJQUFBLElBQUErYSxXQUFBLEVBQUFDLFlBQUE7SUFDdEIsSUFBTUMsSUFBSSxHQUFHLElBQUksQ0FBQ2hVLE1BQU0sQ0FBQ3pILElBQUksQ0FBQyw2QkFBNkIsQ0FBQztJQUM1RCxJQUFNMGIsS0FBSyxHQUFHLElBQUksQ0FBQ2pVLE1BQU0sQ0FBQ3pILElBQUksQ0FBQyxtQ0FBbUMsQ0FBQztJQUNuRSxJQUFJMmIsV0FBVyxHQUFHLENBQUM7SUFFbkIsSUFBSW5iLElBQUksYUFBQSthLFdBQUEsR0FBSi9hLElBQUksQ0FBRW9iLEtBQUssY0FBQUwsV0FBQSxHQUFYQSxXQUFBLENBQWFNLFdBQVcsYUFBeEJOLFdBQUEsQ0FBMEJsZSxLQUFLLEVBQUU7TUFBQSxJQUFBeWUsWUFBQSxFQUFBQyxZQUFBO01BQ25DLElBQUksQ0FBQXZiLElBQUksYUFBQXNiLFlBQUEsR0FBSnRiLElBQUksQ0FBRW9iLEtBQUssY0FBQUUsWUFBQSxHQUFYQSxZQUFBLENBQWFFLGVBQWUscUJBQTVCRixZQUFBLENBQThCemUsS0FBSyxJQUFHLENBQUMsRUFBRTtRQUMzQ3NlLFdBQVcsR0FBR00sSUFBSSxDQUFDQyxLQUFLLENBQUMsQ0FBQyxDQUFDLEdBQUcxYixJQUFJLENBQUNvYixLQUFLLENBQUNDLFdBQVcsQ0FBQ3hlLEtBQUssR0FBR21ELElBQUksQ0FBQ29iLEtBQUssQ0FBQ0ksZUFBZSxDQUFDM2UsS0FBSyxJQUFJLEdBQUcsQ0FBQztNQUN2RyxDQUFDLE1BQU0sSUFBSSxDQUFBbUQsSUFBSSxhQUFBdWIsWUFBQSxHQUFKdmIsSUFBSSxDQUFFb2IsS0FBSyxjQUFBRyxZQUFBLEdBQVhBLFlBQUEsQ0FBYUksMEJBQTBCLHFCQUF2Q0osWUFBQSxDQUF5QzFlLEtBQUssSUFBRyxDQUFDLEVBQUU7UUFDN0RzZSxXQUFXLEdBQUdNLElBQUksQ0FBQ0MsS0FBSyxDQUFDLENBQUMsQ0FBQyxHQUFHMWIsSUFBSSxDQUFDb2IsS0FBSyxDQUFDQyxXQUFXLENBQUN4ZSxLQUFLLEdBQUdtRCxJQUFJLENBQUNvYixLQUFLLENBQUNPLDBCQUEwQixDQUFDOWUsS0FBSyxJQUFJLEdBQUcsQ0FBQztNQUNsSDtJQUNGLENBQUMsTUFBTSxJQUFJbUQsSUFBSSxhQUFBZ2IsWUFBQSxHQUFKaGIsSUFBSSxDQUFFb2IsS0FBSyxjQUFBSixZQUFBLEdBQVhBLFlBQUEsQ0FBYVksUUFBUSxhQUFyQlosWUFBQSxDQUF1Qm5lLEtBQUssRUFBRTtNQUFBLElBQUFnZixZQUFBLEVBQUFDLFlBQUE7TUFDdkMsSUFBSSxDQUFBOWIsSUFBSSxhQUFBNmIsWUFBQSxHQUFKN2IsSUFBSSxDQUFFb2IsS0FBSyxjQUFBUyxZQUFBLEdBQVhBLFlBQUEsQ0FBYUUsWUFBWSxxQkFBekJGLFlBQUEsQ0FBMkJoZixLQUFLLElBQUcsQ0FBQyxFQUFFO1FBQ3hDc2UsV0FBVyxHQUFHTSxJQUFJLENBQUNDLEtBQUssQ0FBQyxDQUFDLENBQUMsR0FBRzFiLElBQUksQ0FBQ29iLEtBQUssQ0FBQ1EsUUFBUSxDQUFDL2UsS0FBSyxHQUFHbUQsSUFBSSxDQUFDb2IsS0FBSyxDQUFDVyxZQUFZLENBQUNsZixLQUFLLElBQUksR0FBRyxDQUFDO01BQ2pHLENBQUMsTUFBTSxJQUFJLENBQUFtRCxJQUFJLGFBQUE4YixZQUFBLEdBQUo5YixJQUFJLENBQUVvYixLQUFLLGNBQUFVLFlBQUEsR0FBWEEsWUFBQSxDQUFhRSx1QkFBdUIscUJBQXBDRixZQUFBLENBQXNDamYsS0FBSyxJQUFHLENBQUMsRUFBRTtRQUMxRHNlLFdBQVcsR0FBR00sSUFBSSxDQUFDQyxLQUFLLENBQUMsQ0FBQyxDQUFDLEdBQUcxYixJQUFJLENBQUNvYixLQUFLLENBQUNRLFFBQVEsQ0FBQy9lLEtBQUssR0FBR21ELElBQUksQ0FBQ29iLEtBQUssQ0FBQ1ksdUJBQXVCLENBQUNuZixLQUFLLElBQUksR0FBRyxDQUFDO01BQzVHO0lBQ0Y7SUFFQSxJQUFJc2UsV0FBVyxHQUFHLENBQUMsRUFBRTtNQUNuQkQsS0FBSyxDQUFDaFosSUFBSSxPQUFLaVosV0FBVyxNQUFHLENBQUM7TUFDOUJGLElBQUksQ0FBQ2xYLElBQUksQ0FBQyxDQUFDO0lBQ2IsQ0FBQyxNQUFNO01BQ0xtWCxLQUFLLENBQUNoWixJQUFJLENBQUMsRUFBRSxDQUFDO01BQ2QrWSxJQUFJLENBQUMvWCxJQUFJLENBQUMsQ0FBQztJQUNiO0VBQ0YsQ0FBQztFQUFBN0QsTUFBQSxDQUVEeWEsdUJBQXVCLEdBQXZCLFNBQUFBLHVCQUF1QkEsQ0FBQzlaLElBQUksRUFBRTtJQUM1QixJQUFNaWMsa0JBQWtCLEdBQUcsSUFBSSxDQUFDaFYsTUFBTSxDQUFDekgsSUFBSSxDQUFDLHNDQUFzQyxDQUFDO0lBRW5GLElBQUl5YyxrQkFBa0IsQ0FBQ3JiLEVBQUUsQ0FBQyxTQUFTLENBQUMsSUFBSVosSUFBSSxZQUFKQSxJQUFJLENBQUU2UyxXQUFXLEVBQUU7TUFDekRvSixrQkFBa0IsQ0FBQzFXLEdBQUcsQ0FBQyxPQUFPLEVBQUUsTUFBTSxDQUFDO0lBQ3pDLENBQUMsTUFBTSxJQUFJMFcsa0JBQWtCLENBQUNyYixFQUFFLENBQUMsVUFBVSxDQUFDLElBQUksRUFBQ1osSUFBSSxZQUFKQSxJQUFJLENBQUU2UyxXQUFXLEdBQUU7TUFDbEVvSixrQkFBa0IsQ0FBQy9ZLElBQUksQ0FBQyxDQUFDO0lBQzNCO0VBQ0YsQ0FBQztFQUFBN0QsTUFBQSxDQUVENmMsaUJBQWlCLEdBQWpCLFNBQUFBLGlCQUFpQkEsQ0FBQSxFQUFVO0lBQUEsSUFBQUMsc0JBQUE7SUFDekI7SUFDQSxJQUFJLElBQUksQ0FBQzlLLG9CQUFvQixFQUFFO01BQzdCLElBQUksQ0FBQytLLG1CQUFtQixDQUFDLENBQUM7TUFDMUIsSUFBSSxJQUFJLENBQUNDLFlBQVksRUFBRTtRQUNyQixJQUFJLENBQUNBLFlBQVksQ0FBQ3pILGtCQUFrQixHQUFHLElBQUksQ0FBQzNOLE1BQU0sQ0FBQ3pILElBQUksQ0FBQyxrQ0FBa0MsQ0FBQztNQUM3RjtJQUNGO0lBQUMsU0FBQThjLEtBQUEsR0FBQXBlLFNBQUEsQ0FBQTFCLE1BQUEsRUFQa0JxVCxJQUFJLE9BQUFDLEtBQUEsQ0FBQXdNLEtBQUEsR0FBQUMsS0FBQSxNQUFBQSxLQUFBLEdBQUFELEtBQUEsRUFBQUMsS0FBQTtNQUFKMU0sSUFBSSxDQUFBME0sS0FBQSxJQUFBcmUsU0FBQSxDQUFBcWUsS0FBQTtJQUFBO0lBU3ZCLENBQUFKLHNCQUFBLEdBQUF4TSxxQkFBQSxDQUFBalUsU0FBQSxDQUFNd2dCLGlCQUFpQixFQUFBdmYsSUFBQSxDQUFBd0IsS0FBQSxDQUFBZ2Usc0JBQUEsU0FBQW5NLE1BQUEsQ0FBSUgsSUFBSTtFQUNqQyxDQUFDO0VBQUF4USxNQUFBLENBRURtZCxnQkFBZ0IsR0FBaEIsU0FBQUEsZ0JBQWdCQSxDQUFDL1QsS0FBSyxFQUFXO0lBQUEsSUFBQWdVLHNCQUFBO0lBQUEsU0FBQUMsS0FBQSxHQUFBeGUsU0FBQSxDQUFBMUIsTUFBQSxFQUFOcVQsSUFBSSxPQUFBQyxLQUFBLENBQUE0TSxLQUFBLE9BQUFBLEtBQUEsV0FBQUMsS0FBQSxNQUFBQSxLQUFBLEdBQUFELEtBQUEsRUFBQUMsS0FBQTtNQUFKOU0sSUFBSSxDQUFBOE0sS0FBQSxRQUFBemUsU0FBQSxDQUFBeWUsS0FBQTtJQUFBO0lBQzdCLENBQUFGLHNCQUFBLEdBQUE5TSxxQkFBQSxDQUFBalUsU0FBQSxDQUFNOGdCLGdCQUFnQixFQUFBN2YsSUFBQSxDQUFBd0IsS0FBQSxDQUFBc2Usc0JBQUEsU0FBQ2hVLEtBQUssRUFBQXVILE1BQUEsQ0FBS0gsSUFBSTtJQUVyQyxJQUFNK00sa0JBQWtCLEdBQUcsSUFBSSxDQUFDM1YsTUFBTSxDQUFDekgsSUFBSSxDQUFDLGtDQUFrQyxDQUFDO0lBQy9FLElBQUFxZCxxQkFBQSxHQUF3RCxJQUFJLENBQUM5ZCxZQUFZLENBQUMrZCxZQUFZO01BQTlFdFksWUFBWSxHQUFBcVkscUJBQUEsQ0FBWnJZLFlBQVk7TUFBRXRFLFlBQVksR0FBQTJjLHFCQUFBLENBQVozYyxZQUFZO01BQUV1RSxlQUFlLEdBQUFvWSxxQkFBQSxDQUFmcFksZUFBZTtJQUVuRCxJQUFJRCxZQUFZLElBQUlBLFlBQVksS0FBS29ZLGtCQUFrQixDQUFDL2EsSUFBSSxDQUFDLEtBQUssQ0FBQyxFQUFFO01BQ25FK2Esa0JBQWtCLENBQUMvYSxJQUFJLENBQUMsS0FBSyxFQUFFMkMsWUFBWSxDQUFDLENBQUMzQyxJQUFJLENBQUMsUUFBUSxFQUFFNEMsZUFBZSxDQUFDLENBQUM1QyxJQUFJLENBQUMsYUFBYSxFQUFFNEMsZUFBZSxDQUFDLENBQUM1QyxJQUFJLENBQUMsaUJBQWlCLEVBQUUzQixZQUFZLENBQUM7O01BRXZKO01BQ0EsSUFBSSxDQUFDK0csTUFBTSxDQUNSekgsSUFBSSxDQUFDLG1CQUFtQixDQUFDLENBQ3pCdUQsTUFBTSxDQUFDLFVBQUMrQixFQUFFLEVBQUV5VSxFQUFFO1FBQUEsT0FBS3BhLENBQUMsQ0FBQ29hLEVBQUUsQ0FBQyxDQUFDbFosT0FBTyxDQUFDLHNCQUFzQixDQUFDLENBQUM3RCxNQUFNLEtBQUssQ0FBQztNQUFBLEVBQUMsQ0FDdEVxRixJQUFJLENBQUMsS0FBSyxFQUFFMkMsWUFBWSxDQUFDLENBQ3pCM0MsSUFBSSxDQUFDLFFBQVEsRUFBRTRDLGVBQWUsQ0FBQyxDQUMvQjVDLElBQUksQ0FBQyxhQUFhLEVBQUU0QyxlQUFlLENBQUM7SUFDekM7RUFDRjs7RUFFQTtBQUNGO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQU5FO0VBQUFwRixNQUFBLENBT0EwZCxXQUFXLEdBQVgsU0FBQUEsV0FBV0EsQ0FBQ2xnQixLQUFLLEVBQUVtZ0IsVUFBVSxFQUFVO0lBQUEsSUFBcEJBLFVBQVU7TUFBVkEsVUFBVSxHQUFHLEtBQUs7SUFBQTtJQUNuQyxJQUFNQyxPQUFPLEdBQUcvTyxjQUFjLEdBQzFCO01BQ0VnUCxjQUFjLEVBQUVoUCxjQUFjLENBQUNpUCxRQUFRLENBQUNGLE9BQU8sQ0FBQ0csTUFBTTtNQUN0REMsaUJBQWlCLEVBQUVuUCxjQUFjLENBQUNpUCxRQUFRLENBQUNGLE9BQU8sQ0FBQ0ssZUFBZTtNQUNsRUMsYUFBYSxFQUFFclAsY0FBYyxDQUFDaVAsUUFBUSxDQUFDRixPQUFPLENBQUNPLFlBQVk7TUFDM0RDLGNBQWMsRUFBRXZQLGNBQWMsQ0FBQ2lQLFFBQVEsQ0FBQ0YsT0FBTyxDQUFDUyxhQUFhO01BQzdEQyxlQUFlLEVBQUV6UCxjQUFjLENBQUNpUCxRQUFRLENBQUNGLE9BQU8sQ0FBQ1c7SUFDbkQsQ0FBQyxHQUNELENBQUMsQ0FBQztJQUVOLElBQUkvZ0IsS0FBSyxHQUFHLENBQUMsRUFBRTtNQUNiLElBQU1naEIsVUFBUyxHQUFHN1Esc0RBQWMsQ0FBQyxDQUFDblEsS0FBSyxFQUFFb2dCLE9BQU8sQ0FBQztNQUNqRCxPQUFPRCxVQUFVLFNBQU9hLFVBQVMsR0FBS0EsVUFBUztJQUNqRDtJQUVBLElBQU1BLFNBQVMsR0FBRzdRLHNEQUFjLENBQUNuUSxLQUFLLEVBQUVvZ0IsT0FBTyxDQUFDO0lBQ2hELE9BQU9ELFVBQVUsU0FBT2EsU0FBUyxHQUFLQSxTQUFTO0VBQ2pEOztFQUVBO0FBQ0Y7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBTkU7RUFBQXhlLE1BQUEsQ0FPQXllLGVBQWUsR0FBZixTQUFBQSxlQUFlQSxDQUFDQyxVQUFVLEVBQUVDLFNBQVMsRUFBRTtJQUFBLElBQUFDLG9CQUFBO0lBQ3JDLElBQU1DLFlBQVksR0FBRyxJQUFJLENBQUM5TCxjQUFjLENBQUM1UyxJQUFJLENBQzNDLFVBQUErSixLQUFBO01BQUEsSUFBRzRVLFlBQVksR0FBQTVVLEtBQUEsQ0FBWjRVLFlBQVk7TUFBQSxPQUNiQSxZQUFZLENBQ1Q5USxPQUFPLENBQUMsT0FBTyxFQUFFLEVBQUUsQ0FBQyxDQUNwQkEsT0FBTyxDQUFDLFNBQVMsRUFBRSxHQUFHLENBQUMsQ0FDdkJDLFdBQVcsQ0FBQyxDQUFDLEtBQUt5USxVQUFVLENBQUN6USxXQUFXLENBQUMsQ0FBQztJQUFBLENBQ2pELENBQUM7SUFDRCxJQUFNelEsS0FBSyxHQUFHcWhCLFlBQVksYUFBQUQsb0JBQUEsR0FBWkMsWUFBWSxDQUFFRSxNQUFNLHFCQUFwQkgsb0JBQUEsQ0FBc0J6ZSxJQUFJLENBQ3RDLFVBQUFpTCxLQUFBO01BQUEsSUFBRzRULEtBQUssR0FBQTVULEtBQUEsQ0FBTDRULEtBQUs7TUFBQSxPQUNOQSxLQUFLLENBQ0ZoUixPQUFPLENBQUMsT0FBTyxFQUFFLEVBQUUsQ0FBQyxDQUNwQkEsT0FBTyxDQUFDLFNBQVMsRUFBRSxHQUFHLENBQUMsQ0FDdkJDLFdBQVcsQ0FBQyxDQUFDLEtBQUswUSxTQUFTLENBQUMxUSxXQUFXLENBQUMsQ0FBQztJQUFBLENBQ2hELENBQUM7SUFDRCxJQUFNZ1IsUUFBUSxHQUFHSixZQUFZLG9CQUFaQSxZQUFZLENBQUUxRCxFQUFFO0lBQ2pDLElBQU0rRCxPQUFPLEdBQUcxaEIsS0FBSyxvQkFBTEEsS0FBSyxDQUFFMmQsRUFBRTtJQUN6QixPQUFPLENBQUM4RCxRQUFRLEVBQUVDLE9BQU8sQ0FBQztFQUM1QixDQUFDO0VBQUFsZixNQUFBLENBRURpUyxvQkFBb0IsR0FBcEIsU0FBQUEsb0JBQW9CQSxDQUFBLEVBQUc7SUFBQSxJQUFBdEYsTUFBQTtJQUNyQixJQUFNOUwsWUFBWSxHQUFHLElBQUksQ0FBQytHLE1BQU0sQ0FBQ3pILElBQUksQ0FBQywyQkFBMkIsQ0FBQyxDQUFDcUMsSUFBSSxDQUFDLGlCQUFpQixDQUFDO0lBQzFGLElBQU0yQyxZQUFZLEdBQUcsSUFBSSxDQUFDeUMsTUFBTSxDQUFDekgsSUFBSSxDQUFDLG1CQUFtQixDQUFDLENBQUNxQyxJQUFJLENBQUMsS0FBSyxDQUFDO0lBQ3RFLElBQU00QyxlQUFlLEdBQUcsSUFBSSxDQUFDd0MsTUFBTSxDQUFDekgsSUFBSSxDQUFDLG1CQUFtQixDQUFDLENBQUNxQyxJQUFJLENBQUMsYUFBYSxDQUFDO0lBQ2pGLElBQU1vUCxLQUFLLEdBQUcsSUFBSSxDQUFDaEssTUFBTSxDQUFDekgsSUFBSSxDQUFDLHNCQUFzQixDQUFDO0lBQ3RELElBQU1nZix3QkFBd0IsR0FBRyxJQUFJLENBQUN2WCxNQUFNLENBQUN6SCxJQUFJLENBQUMseUNBQXlDLENBQUM7SUFDNUYsSUFBTWlmLGlCQUFpQixHQUFHeE4sS0FBSyxDQUFDelIsSUFBSSxDQUFDLGtDQUFrQyxDQUFDO0lBQ3hFLElBQU0wUixpQkFBaUIsR0FBR0QsS0FBSyxDQUFDelIsSUFBSSxDQUFDLGtDQUFrQyxDQUFDO0lBQ3hFLElBQU1zWixpQkFBaUIsR0FBRzdILEtBQUssQ0FBQ3pSLElBQUksQ0FBQyw4QkFBOEIsQ0FBQztJQUNwRSxJQUFNa2YsZUFBZSxHQUFHdmYsQ0FBQyxDQUN2QlYsZ0RBQVEsQ0FBQ3dFLE1BQU0sQ0FDYixJQUFJLENBQUNpTixzQkFBc0IsRUFDM0I7TUFDRXlPLFdBQVcsRUFBRSxJQUFJLENBQUN0SyxPQUFPLENBQUNzSyxXQUFXO01BQ3JDQyxZQUFZLEVBQUUsSUFBSSxDQUFDM1gsTUFBTSxDQUFDekgsSUFBSSxDQUFDLDRCQUE0QixDQUFDLENBQUM0SixJQUFJLENBQUMsQ0FBQztNQUNuRTVFLFlBQVksRUFBRSxJQUFJLENBQUN6RixZQUFZLENBQUMrZCxZQUFZLENBQUN0WSxZQUFZLElBQUlBLFlBQVk7TUFDekV0RSxZQUFZLEVBQUUsSUFBSSxDQUFDbkIsWUFBWSxDQUFDK2QsWUFBWSxDQUFDNWMsWUFBWSxJQUFJQSxZQUFZO01BQ3pFdUUsZUFBZSxFQUFFLElBQUksQ0FBQzFGLFlBQVksQ0FBQytkLFlBQVksQ0FBQ3JZLGVBQWUsSUFBSUE7SUFDckUsQ0FBQyxFQUNELElBQUksRUFDSixDQUFDLElBQUksRUFBRSxJQUFJLENBQ2IsQ0FDRixDQUFDLENBQUN0QixRQUFRLENBQUMyVixpQkFBaUIsQ0FBQztJQUM3QixJQUFNbUIsc0JBQXNCLEdBQUd5RSxlQUFlLENBQUNsZixJQUFJLENBQUMsc0NBQXNDLENBQUM7SUFDM0YsSUFBTXFmLHVCQUF1QixHQUFHSCxlQUFlLENBQUNsZixJQUFJLENBQUMsdUNBQXVDLENBQUM7SUFDN0YsSUFBTXNmLG9CQUFvQixHQUFHSixlQUFlLENBQUNsZixJQUFJLENBQUMsb0NBQW9DLENBQUM7SUFDdkYsSUFBTXVmLHVCQUF1QixHQUFHTCxlQUFlLENBQUNsZixJQUFJLENBQUMsdUNBQXVDLENBQUM7SUFDN0YsSUFBTXdmLG1CQUFtQixHQUFHTixlQUFlLENBQUNsZixJQUFJLENBQUMsbUNBQW1DLENBQUM7O0lBRXJGO0lBQ0FzWixpQkFBaUIsQ0FBQ3RaLElBQUksQ0FBQywyQ0FBMkMsQ0FBQyxDQUFDMkQsUUFBUSxDQUFDOFcsc0JBQXNCLENBQUM7O0lBRXBHO0lBQ0E0RSx1QkFBdUIsQ0FBQ0ksTUFBTSxDQUFDUixpQkFBaUIsQ0FBQzs7SUFFakQ7SUFDQUEsaUJBQWlCLENBQUNqZixJQUFJLENBQUMsNEJBQTRCLENBQUMsQ0FBQ21DLEtBQUssQ0FBQyxDQUFDLENBQUN3QixRQUFRLENBQUNxYix3QkFBd0IsQ0FBQztJQUUvRk0sb0JBQW9CLENBQUNwZixFQUFFLENBQUMsT0FBTyxFQUFFLFVBQUNDLEtBQUssRUFBSztNQUMxQ0EsS0FBSyxDQUFDQyxjQUFjLENBQUMsQ0FBQztNQUN0Qm9NLE1BQUksQ0FBQ29RLG1CQUFtQixDQUFDLENBQUM7SUFDNUIsQ0FBQyxDQUFDO0lBRUY0QyxtQkFBbUIsQ0FBQ3RmLEVBQUUsQ0FBQyxPQUFPLEVBQUUsVUFBQ0MsS0FBSyxFQUFLO01BQ3pDQSxLQUFLLENBQUNDLGNBQWMsQ0FBQyxDQUFDO01BQ3RCb00sTUFBSSxDQUFDa1QsVUFBVSxDQUFDLENBQUM7SUFDbkIsQ0FBQyxDQUFDO0lBRUZILHVCQUF1QixDQUFDcmYsRUFBRSxDQUFDLE9BQU8sRUFBRSxVQUFDQyxLQUFLLEVBQUs7TUFDN0NBLEtBQUssQ0FBQ0MsY0FBYyxDQUFDLENBQUM7O01BRXRCO01BQ0EsSUFBTXVhLGFBQWEsR0FBR25PLE1BQUksQ0FBQ29PLG9CQUFvQixDQUFDdk0sS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUksRUFBRTtNQUNsRSxJQUFNc1IsYUFBYSxHQUFHaEYsYUFBYSxDQUFDaUYsTUFBTSxDQUN4QyxVQUFDQyxjQUFjLEVBQUVmLFFBQVE7UUFBQSxVQUFBdE8sTUFBQSxDQUNwQnFQLGNBQWMsRUFDZHBGLHNCQUFzQixDQUN0QnphLElBQUksd0JBQXFCOGUsUUFBUSxnQ0FBeUJBLFFBQVEscUNBQThCQSxRQUFRLHVDQUFnQ0EsUUFBUSxlQUFXLENBQUMsQ0FDNUp2YyxHQUFHLENBQUMsQ0FBQyxDQUNMZ0IsTUFBTSxDQUFDLFVBQUN3VyxFQUFFO1VBQUEsT0FBSyxDQUFDQSxFQUFFLENBQUM1QyxhQUFhLENBQUMsQ0FBQztRQUFBLEVBQUM7TUFBQSxDQUN2QyxFQUNELEVBQ0YsQ0FBQztNQUVELElBQUl3SSxhQUFhLENBQUMzaUIsTUFBTSxHQUFHLENBQUMsRUFBRTtRQUM1QixPQUFPMmlCLGFBQWEsQ0FBQyxDQUFDLENBQUMsQ0FBQ2pJLGNBQWMsQ0FBQyxDQUFDO01BQzFDOztNQUVBO01BQ0FpRCxhQUFhLENBQUNqQixPQUFPLENBQUMsVUFBQ29GLFFBQVEsRUFBSztRQUNsQyxJQUFNMUcsT0FBTyxHQUFHcUMsc0JBQXNCLENBQUN6YSxJQUFJLDZDQUF3QzhlLFFBQVEsU0FBSyxDQUFDO1FBQ2pHLElBQUkxRyxPQUFPLENBQUNwYixNQUFNLEdBQUcsQ0FBQyxJQUFJb2IsT0FBTyxDQUFDN1UsTUFBTSxDQUFDLFVBQVUsQ0FBQyxDQUFDdkcsTUFBTSxLQUFLLENBQUMsRUFBRTtVQUNqRW9iLE9BQU8sQ0FBQzdVLE1BQU0sQ0FBQyx5QkFBeUIsQ0FBQyxDQUFDZ1EsSUFBSSxDQUFDLFNBQVMsRUFBRSxJQUFJLENBQUM7UUFDakU7TUFDRixDQUFDLENBQUM7O01BRUY7TUFDQS9HLE1BQUksQ0FBQytOLHlCQUF5QixHQUFHLEtBQUs7TUFDdEMvTixNQUFJLENBQUNnTyxtQkFBbUIsQ0FBQyxDQUFDO0lBQzVCLENBQUMsQ0FBQztJQUVGOUksaUJBQWlCLENBQUN4UixFQUFFLENBQUMsT0FBTyxFQUFFLFVBQUNDLEtBQUssRUFBSztNQUN2Q0EsS0FBSyxDQUFDQyxjQUFjLENBQUMsQ0FBQzs7TUFFdEI7TUFDQSxJQUFJb00sTUFBSSxDQUFDc1Qsc0JBQXNCLENBQUMsQ0FBQyxFQUFFO1FBQ2pDdFQsTUFBSSxDQUFDdVQsaUJBQWlCLENBQUMsQ0FBQztRQUN4QnZULE1BQUksQ0FBQ3dULGtCQUFrQixDQUFDLENBQUM7TUFDM0I7SUFDRixDQUFDLENBQUM7RUFDSixDQUFDO0VBQUFuZ0IsTUFBQSxDQUVEbWdCLGtCQUFrQixHQUFsQixTQUFBQSxrQkFBa0JBLENBQUEsRUFBRztJQUNuQixJQUFJLENBQUN2WSxNQUFNLENBQUN6SCxJQUFJLENBQUMsOEJBQThCLENBQUMsQ0FBQ3FFLFFBQVEsQ0FBQyxTQUFTLENBQUMsQ0FBQzRiLE1BQU0sQ0FBQyxJQUFJLENBQUN4UCw2QkFBNkIsQ0FBQztFQUNqSCxDQUFDO0VBQUE1USxNQUFBLENBRUQrYyxtQkFBbUIsR0FBbkIsU0FBQUEsbUJBQW1CQSxDQUFBLEVBQUc7SUFDcEIsSUFBSSxDQUFDblYsTUFBTSxDQUFDekgsSUFBSSxDQUFDLDhCQUE4QixDQUFDLENBQUN3RSxXQUFXLENBQUMsU0FBUyxDQUFDO0lBQ3ZFLElBQUksQ0FBQ2lELE1BQU0sQ0FBQ3pILElBQUksQ0FBQyxzQ0FBc0MsQ0FBQyxDQUFDK0IsTUFBTSxDQUFDLENBQUM7RUFDbkUsQ0FBQztFQUFBbEMsTUFBQSxDQUVEa2dCLGlCQUFpQixHQUFqQixTQUFBQSxpQkFBaUJBLENBQUEsRUFBRztJQUNsQixJQUFNdE8sS0FBSyxHQUFHLElBQUksQ0FBQ2hLLE1BQU0sQ0FBQ3pILElBQUksQ0FBQyxzQkFBc0IsQ0FBQztJQUN0RCxJQUFNc1osaUJBQWlCLEdBQUc3SCxLQUFLLENBQUN6UixJQUFJLENBQUMsOEJBQThCLENBQUM7SUFDcEUsSUFBTXlhLHNCQUFzQixHQUFHbkIsaUJBQWlCLENBQUN0WixJQUFJLENBQUMsc0NBQXNDLENBQUM7SUFFN0Z5YSxzQkFBc0IsQ0FBQ3phLElBQUksQ0FBQyx5QkFBeUIsQ0FBQyxDQUFDMFksR0FBRyxDQUFDLGtEQUFrRCxDQUFDLENBQUNuVixNQUFNLENBQUMscUJBQXFCLENBQUMsQ0FBQ29PLEdBQUcsQ0FBQyxFQUFFLENBQUM7SUFFcEo4SSxzQkFBc0IsQ0FBQ3phLElBQUksQ0FBQyw2Q0FBNkMsQ0FBQyxDQUFDdUQsTUFBTSxDQUFDLHFCQUFxQixDQUFDLENBQUNnUSxJQUFJLENBQUMsU0FBUyxFQUFFLEtBQUssQ0FBQzs7SUFFL0g7SUFDQWtILHNCQUFzQixDQUFDemEsSUFBSSxDQUFDLHFCQUFxQixDQUFDLENBQUNvQyxVQUFVLENBQUMsa0JBQWtCLENBQUM7O0lBRWpGO0lBQ0EsSUFBSSxDQUFDbVkseUJBQXlCLEdBQUcsS0FBSzs7SUFFdEM7QUFDSjtBQUNBO0FBQ0E7SUFDSTtJQUNBLElBQUksQ0FBQ0ssb0JBQW9CLEdBQUcsRUFBRTs7SUFFOUI7QUFDSjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0lBQ0ksSUFBSSxDQUFDRSxvQkFBb0IsR0FBRyxDQUFDLENBQUM7O0lBRTlCO0lBQ0EsSUFBSSxDQUFDTixtQkFBbUIsQ0FBQztNQUFFMEYsYUFBYSxFQUFFO0lBQUssQ0FBQyxDQUFDO0lBRWpENUcsaUJBQWlCLENBQUMzVSxPQUFPLENBQUMsUUFBUSxDQUFDO0VBQ3JDLENBQUM7RUFBQTlFLE1BQUEsQ0FFSzJhLG1CQUFtQjtJQUFBLElBQUEyRixvQkFBQSxHQUFBMWhCLGlCQUFBLGNBQUFiLFlBQUEsR0FBQUUsQ0FBQSxDQUF6QixTQUFBK0ssU0FBQW5CLEtBQUE7TUFBQSxJQUFBMFksTUFBQTtNQUFBLElBQUFwVSxLQUFBLEVBQUFxVSxtQkFBQSxFQUFBSCxhQUFBLEVBQUF6TyxLQUFBLEVBQUE2SCxpQkFBQSxFQUFBa0csbUJBQUEsRUFBQS9FLHNCQUFBLEVBQUE2RixzQkFBQSxFQUFBQyxvQkFBQSxFQUFBQyxxQkFBQSxFQUFBakIsdUJBQUEsRUFBQTdFLHVCQUFBLEVBQUF1RSxpQkFBQSxFQUFBakwsUUFBQSxFQUFBeU0sZUFBQSxFQUFBQyxnQkFBQSxFQUFBQyxxQkFBQSxFQUFBQyxhQUFBLEVBQUFDLGdCQUFBLEVBQUE5RixRQUFBLEVBQUErRixlQUFBLEVBQUFqRyxTQUFBLEVBQUFrRyxhQUFBLEVBQUFwRyxhQUFBLEVBQUFxRyxxQkFBQSxFQUFBQyxLQUFBLEVBQUFDLFlBQUEsRUFBQUMsUUFBQTtNQUFBLE9BQUF2akIsWUFBQSxHQUFBQyxDQUFBLFdBQUFrTCxTQUFBO1FBQUEsa0JBQUFBLFNBQUEsQ0FBQW5OLENBQUE7VUFBQTtZQUFBb1EsS0FBQSxHQUFBdEUsS0FBQSxjQUFzRCxDQUFDLENBQUMsR0FBQUEsS0FBQSxFQUFBMlksbUJBQUEsR0FBQXJVLEtBQUEsQ0FBNUJrVSxhQUFhLEVBQWJBLGFBQWEsR0FBQUcsbUJBQUEsY0FBRyxLQUFLLEdBQUFBLG1CQUFBO1lBQ3pDNU8sS0FBSyxHQUFHLElBQUksQ0FBQ2hLLE1BQU0sQ0FBQ3pILElBQUksQ0FBQyxzQkFBc0IsQ0FBQztZQUNoRHNaLGlCQUFpQixHQUFHN0gsS0FBSyxDQUFDelIsSUFBSSxDQUFDLDhCQUE4QixDQUFDO1lBQzlEd2YsbUJBQW1CLEdBQUdsRyxpQkFBaUIsQ0FBQ3RaLElBQUksQ0FBQyxtQ0FBbUMsQ0FBQztZQUNqRnlhLHNCQUFzQixHQUFHbkIsaUJBQWlCLENBQUN0WixJQUFJLENBQUMsc0NBQXNDLENBQUM7WUFDdkZzZ0Isc0JBQXNCLEdBQUdoSCxpQkFBaUIsQ0FBQ3RaLElBQUksQ0FBQyxzQ0FBc0MsQ0FBQyxDQUFDb2hCLEtBQUssQ0FBQyxDQUFDO1lBQy9GYixvQkFBb0IsR0FBR2pILGlCQUFpQixDQUFDdFosSUFBSSxDQUFDLG9DQUFvQyxDQUFDLENBQUNvaEIsS0FBSyxDQUFDLENBQUM7WUFDM0ZaLHFCQUFxQixHQUFHbEgsaUJBQWlCLENBQUN0WixJQUFJLENBQUMscUNBQXFDLENBQUM7WUFDckZ1Zix1QkFBdUIsR0FBR2pHLGlCQUFpQixDQUFDdFosSUFBSSxDQUFDLHVDQUF1QyxDQUFDLENBQUMwRCxJQUFJLENBQUMsQ0FBQztZQUNoR2dYLHVCQUF1QixHQUFHcEIsaUJBQWlCLENBQUN0WixJQUFJLENBQUMsOENBQThDLENBQUM7WUFDaEdpZixpQkFBaUIsR0FBRzNGLGlCQUFpQixDQUFDdFosSUFBSSxDQUFDLGtDQUFrQyxDQUFDLENBQUMwRCxJQUFJLENBQUMsQ0FBQztZQUNyRnNRLFFBQVEsR0FBRyxJQUFJTyxRQUFRLENBQUM5QyxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUM7WUFFdkMsSUFBSSxDQUFDSCxPQUFPLENBQUNDLEdBQUcsQ0FBQyw2QkFBNkIsRUFBRWpCLEtBQUssQ0FBQytRLElBQUksQ0FBQ3JOLFFBQVEsQ0FBQ3NOLE9BQU8sQ0FBQyxDQUFDLENBQUMsQ0FBQzs7WUFFL0U7QUFDSjtBQUNBO0FBQ0E7O1lBR0k7QUFDSjtBQUNBO0FBQ0E7QUFDQTtZQUdJO0FBQ0o7QUFDQTtBQUNBO0FBQ0E7QUFDQTtZQUNRWCxxQkFBcUIsR0FBRyxFQUFFO1lBRTlCO0FBQ0o7QUFDQTtBQUNBO1lBQ1VDLGFBQWEsR0FBRyxFQUFFO1lBRXhCO0FBQ0o7QUFDQTtZQUNVQyxnQkFBZ0IsR0FBRyxFQUFFO1lBRTNCO0FBQ0o7QUFDQTtBQUNBO1lBQ1U5RixRQUFRLEdBQUcsQ0FBQyxDQUFDO1lBRW5CO0FBQ0o7QUFDQTtBQUNBO0FBQ0E7WUFDVStGLGVBQWUsR0FBRyxDQUFDLENBQUM7WUFFMUI7QUFDSjtBQUNBO0FBQ0E7QUFDQTtZQUNVakcsU0FBUyxHQUFHLENBQUMsQ0FBQztZQUVwQjtBQUNKO0FBQ0E7QUFDQTtBQUNBO1lBQ1VrRyxhQUFhLEdBQUcsQ0FBQyxDQUFDO1lBRXhCLElBQUksQ0FBQ25PLGNBQWMsQ0FDaEJyUCxNQUFNLENBQUMsVUFBQTJJLEtBQUE7Y0FBQSxJQUFHcVYsS0FBSyxHQUFBclYsS0FBQSxDQUFMcVYsS0FBSztjQUFBLE9BQU9BLEtBQUssS0FBSyxVQUFVO1lBQUEsRUFBQyxDQUMzQzdILE9BQU8sQ0FBQyxVQUFDdUIsTUFBTSxFQUFLO2NBQ25CbUYsTUFBSSxDQUFDOU8sT0FBTyxDQUFDQyxHQUFHLENBQUMsNkJBQTZCLEVBQUUsYUFBYSxFQUFFMEosTUFBTSxDQUFDMEQsWUFBWSxDQUFDO2NBRW5GLElBQUk2QyxVQUFVLEdBQUcsS0FBSzs7Y0FFdEI7QUFDUjtBQUNBO0FBQ0E7QUFDQTtjQUNRLElBQUlDLFNBQVM7O2NBRWI7QUFDUjtBQUNBO0FBQ0E7QUFDQTtBQUNBO2NBQ1EsSUFBSUMsY0FBYzs7Y0FFbEI7Y0FDQSxJQUFNQyxrQkFBa0IsR0FBR2xRLEtBQUssQ0FBQ3pSLElBQUksNkNBQXdDaWIsTUFBTSxDQUFDRCxFQUFFLHFCQUFlLENBQUMsQ0FBQ3pILElBQUksQ0FBQyxTQUFTLENBQUM7O2NBRXRIO2NBQ0EsSUFBTXFPLEtBQUssR0FBR25RLEtBQUssQ0FBQ3pSLElBQUksNENBQXVDaWIsTUFBTSxDQUFDRCxFQUFFLFNBQUssQ0FBQztjQUM5RSxJQUFNNkcsV0FBVyxHQUFHRCxLQUFLLENBQUM1a0IsTUFBTSxHQUFHLENBQUMsSUFBSTRrQixLQUFLLENBQUN2ZixJQUFJLENBQUMsa0JBQWtCLENBQUM7O2NBRXRFO2NBQ0EsSUFBTXlmLEtBQUssR0FBR3JRLEtBQUssQ0FBQ3pSLElBQUksOEJBQTJCaWIsTUFBTSxDQUFDRCxFQUFFLDJDQUFvQ0MsTUFBTSxDQUFDRCxFQUFFLDZDQUFzQ0MsTUFBTSxDQUFDRCxFQUFFLGVBQVcsQ0FBQztjQUNwSyxJQUFNK0csbUJBQW1CLEdBQUdELEtBQUssQ0FBQzlrQixNQUFNLEdBQUcsQ0FBQyxJQUFJLENBQUNpZSxNQUFNLENBQUMrRyxRQUFRLElBQUlGLEtBQUssQ0FBQ3pmLElBQUksQ0FBQyxrQkFBa0IsQ0FBQzs7Y0FFbEc7Y0FDQSxJQUFNNGYsT0FBTyxHQUFHeFEsS0FBSyxDQUFDelIsSUFBSSw4QkFBMkJpYixNQUFNLENBQUNELEVBQUUsU0FBSyxDQUFDO2NBQ3BFLElBQU1rSCxxQkFBcUIsR0FBR0QsT0FBTyxDQUFDamxCLE1BQU0sR0FBRyxDQUFDLElBQUksQ0FBQ2llLE1BQU0sQ0FBQytHLFFBQVEsSUFBSUMsT0FBTyxDQUFDNWYsSUFBSSxDQUFDLGtCQUFrQixDQUFDOztjQUV4RztjQUNBLElBQU04ZixLQUFLLEdBQUcxUSxLQUFLLENBQUN6UixJQUFJLENBQUMsb0RBQW9ELENBQUMsQ0FBQ3VELE1BQU0sd0JBQXFCMFgsTUFBTSxDQUFDRCxFQUFFLFNBQUssQ0FBQztjQUN6SCxJQUFNb0gsbUJBQW1CLEdBQUdELEtBQUssQ0FBQ25sQixNQUFNLEdBQUcsQ0FBQyxJQUFJLENBQUNpZSxNQUFNLENBQUMrRyxRQUFRLElBQUlHLEtBQUssQ0FBQzlmLElBQUksQ0FBQyxrQkFBa0IsQ0FBQztjQUVsRyxJQUFNZ2dCLFNBQVMsR0FBR3JPLFFBQVEsQ0FBQ3pSLEdBQUcsZ0JBQWMwWSxNQUFNLENBQUNELEVBQUUsTUFBRyxDQUFDO2NBRXpELElBQ0dxSCxTQUFTLElBQUksRUFBRUEsU0FBUyxZQUFZQyxJQUFJLENBQUMsSUFDMUNYLGtCQUFrQixJQUNsQkUsV0FBVyxJQUNYRSxtQkFBbUIsSUFDbkJHLHFCQUFxQixJQUNyQkUsbUJBQW1CLElBQ25CcE8sUUFBUSxDQUFDelIsR0FBRyxnQkFBYzBZLE1BQU0sQ0FBQ0QsRUFBRSxXQUFRLENBQUMsSUFDNUNoSCxRQUFRLENBQUN6UixHQUFHLGdCQUFjMFksTUFBTSxDQUFDRCxFQUFFLGFBQVUsQ0FBQyxJQUM5Q2hILFFBQVEsQ0FBQ3pSLEdBQUcsZ0JBQWMwWSxNQUFNLENBQUNELEVBQUUsWUFBUyxDQUFDLEVBQzdDO2dCQUNBO2dCQUNBd0csVUFBVSxHQUFHLElBQUk7Z0JBQ2pCcEIsTUFBSSxDQUFDOU8sT0FBTyxDQUFDQyxHQUFHLENBQUMsK0JBQStCLEVBQUVpUSxVQUFVLENBQUM7Y0FDL0Q7Y0FFQSxJQUFJLENBQUNBLFVBQVUsRUFBRTtnQkFDZnBCLE1BQUksQ0FBQ2pVLFlBQVksQ0FBQ3VOLE9BQU8sQ0FBQyxVQUFDNkksV0FBVyxFQUFLO2tCQUN6QztrQkFDQSxJQUFNQyxXQUFXLEdBQUdwQyxNQUFJLENBQUNxQyxzQkFBc0IsQ0FBQztvQkFBRUYsV0FBVyxFQUFYQSxXQUFXO29CQUFFdk8sUUFBUSxFQUFSQSxRQUFRO29CQUFFaUgsTUFBTSxFQUFOQTtrQkFBTyxDQUFDLENBQUM7a0JBQ2xGLElBQUl1SCxXQUFXLEVBQUU7b0JBQ2ZoQixVQUFVLEdBQUdnQixXQUFXLENBQUNoQixVQUFVO29CQUNuQ1gsZ0JBQWdCLENBQUNoUixJQUFJLENBQUFsUixLQUFBLENBQXJCa2lCLGdCQUFnQixFQUFTMkIsV0FBVyxDQUFDM0IsZ0JBQWdCLENBQUM7a0JBQ3hEO2tCQUVBLElBQUksQ0FBQ1ksU0FBUyxJQUFJLENBQUNELFVBQVUsRUFBRTtvQkFDN0I7b0JBQ0EsSUFBTWtCLFVBQVUsR0FBR3RDLE1BQUksQ0FBQ3VDLHFCQUFxQixDQUFDO3NCQUFFSixXQUFXLEVBQVhBLFdBQVc7c0JBQUV0SCxNQUFNLEVBQU5BO29CQUFPLENBQUMsQ0FBQztvQkFDdEUsSUFBSXlILFVBQVUsRUFBRTtzQkFDZGpCLFNBQVMsR0FBR2lCLFVBQVUsQ0FBQ2pCLFNBQVM7c0JBQ2hDQyxjQUFjLEdBQUdnQixVQUFVLENBQUNoQixjQUFjO29CQUM1QztrQkFDRjtrQkFFQSxJQUFJLENBQUNGLFVBQVUsRUFBRTtvQkFBQSxJQUFBb0IsY0FBQTtvQkFDZjtvQkFDQSxJQUFNQyxvQkFBb0IsR0FBR3pDLE1BQUksQ0FBQzBDLDhCQUE4QixDQUFDO3NCQUFFUCxXQUFXLEVBQVhBLFdBQVc7c0JBQUV0SCxNQUFNLEVBQU5BO29CQUFPLENBQUMsQ0FBQztvQkFDekYsSUFBSTZGLGVBQWUsRUFBRTtzQkFDbkJBLGVBQWUsQ0FBQzdGLE1BQU0sQ0FBQ0QsRUFBRSxDQUFDLEdBQUczZSxNQUFNLENBQUMwbUIsTUFBTSxDQUFDLENBQUMsQ0FBQyxFQUFFakMsZUFBZSxDQUFDN0YsTUFBTSxDQUFDRCxFQUFFLENBQUMsRUFBRTZILG9CQUFvQixDQUFDO29CQUNsRzs7b0JBRUE7b0JBQ0EsSUFBTUcsT0FBTyxHQUFHNUMsTUFBSSxDQUFDNkMsc0JBQXNCLENBQUM7c0JBQUVWLFdBQVcsRUFBWEEsV0FBVztzQkFBRXRILE1BQU0sRUFBTkE7b0JBQU8sQ0FBQyxDQUFDO29CQUNwRSxJQUFJK0gsT0FBTyxFQUFFO3NCQUNYakMsYUFBYSxDQUFDOUYsTUFBTSxDQUFDRCxFQUFFLENBQUMsR0FBR2dJLE9BQU87b0JBQ3BDOztvQkFFQTtvQkFDQSxJQUFNRSxhQUFhLEdBQUc5QyxNQUFJLENBQUMrQyx1QkFBdUIsQ0FBQztzQkFBRVosV0FBVyxFQUFYQSxXQUFXO3NCQUFFdEgsTUFBTSxFQUFOQTtvQkFBTyxDQUFDLENBQUM7b0JBQzNFNWUsTUFBTSxDQUFDMG1CLE1BQU0sQ0FBQ2xJLFNBQVMsR0FBQStILGNBQUEsT0FBQUEsY0FBQSxDQUNwQjNILE1BQU0sQ0FBQ0QsRUFBRSxJQUFBM2UsTUFBQSxDQUFBMG1CLE1BQUEsS0FDTGxJLFNBQVMsQ0FBQ0ksTUFBTSxDQUFDRCxFQUFFLENBQUMsRUFDcEJrSSxhQUFhLEdBQUFOLGNBQUEsQ0FFbkIsQ0FBQztrQkFDSjtnQkFDRixDQUFDLENBQUM7Y0FDSjtjQUVBLElBQUksQ0FBQ3BCLFVBQVUsRUFBRTtnQkFDZixJQUFNdEcsY0FBYyxHQUFHa0YsTUFBSSxDQUFDakYscUJBQXFCLENBQUNGLE1BQU0sQ0FBQztnQkFDekQsSUFBSUMsY0FBYyxFQUFFO2tCQUNsQkgsUUFBUSxDQUFDRSxNQUFNLENBQUNELEVBQUUsQ0FBQyxHQUFHRSxjQUFjO2dCQUN0QztnQkFFQSxJQUFJeUYscUJBQXFCLENBQUMzakIsTUFBTSxLQUFLLENBQUMsSUFBSSxDQUFDeWpCLGVBQWUsRUFBRTtrQkFDMUQ7a0JBQ0EsSUFBSWdCLFNBQVMsRUFBRTtvQkFDYjtvQkFDQWYsZ0JBQWdCLEdBQUdlLFNBQVM7b0JBQzVCZCxxQkFBcUIsR0FBR2UsY0FBYztvQkFDdEN0QixNQUFJLENBQUM5TyxPQUFPLENBQUNDLEdBQUcseUNBQXVDbVAsZ0JBQWdCLGlDQUE0QkMscUJBQXVCLENBQUM7a0JBQzdILENBQUMsTUFBTTtvQkFDTDtvQkFDQUYsZUFBZSxHQUFHeEYsTUFBTSxDQUFDRCxFQUFFO29CQUMzQm9GLE1BQUksQ0FBQzlPLE9BQU8sQ0FBQ0MsR0FBRyx3Q0FBc0NrUCxlQUFpQixDQUFDO2tCQUMxRTtnQkFDRjtjQUNGO2NBRUEsSUFBSWUsVUFBVSxFQUFFO2dCQUNkWixhQUFhLENBQUMvUSxJQUFJLENBQUNvTCxNQUFNLENBQUNELEVBQUUsQ0FBQztjQUMvQjtZQUNGLENBQUMsQ0FBQztZQUVKLElBQUkyRixxQkFBcUIsQ0FBQzNqQixNQUFNLEdBQUcsQ0FBQyxJQUFJNGpCLGFBQWEsQ0FBQzVqQixNQUFNLEdBQUcsQ0FBQyxFQUFFO2NBQ2hFO2NBQ0EyakIscUJBQXFCLEdBQUdBLHFCQUFxQixDQUFDcGQsTUFBTSxDQUFDLFVBQUN5WCxFQUFFO2dCQUFBLE9BQUssQ0FBQzRGLGFBQWEsQ0FBQy9hLFFBQVEsQ0FBQ21WLEVBQUUsQ0FBQztjQUFBLEVBQUM7Y0FDekYsSUFBSSxDQUFDMUosT0FBTyxDQUFDQyxHQUFHLDhDQUE0Q29QLHFCQUF1QixDQUFDO1lBQ3RGO1lBRUEsSUFBSSxDQUFDclAsT0FBTyxDQUFDQyxHQUFHLENBQUMsb0NBQW9DLEVBQUVrUCxlQUFlLENBQUM7WUFDdkUsSUFBSSxDQUFDblAsT0FBTyxDQUFDQyxHQUFHLENBQUMscUNBQXFDLEVBQUVtUCxnQkFBZ0IsQ0FBQztZQUN6RSxJQUFJLENBQUNwUCxPQUFPLENBQUNDLEdBQUcsQ0FBQywwQ0FBMEMsRUFBRW9QLHFCQUFxQixDQUFDO1lBQ25GLElBQUksQ0FBQ3JQLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLHFDQUFxQyxFQUFFc1AsZ0JBQWdCLENBQUM7O1lBRXpFO1lBQ0E7WUFDQXhrQixNQUFNLENBQUMwbUIsTUFBTSxDQUFDLElBQUksQ0FBQ2pJLG9CQUFvQixFQUFFRCxTQUFTLENBQUM7O1lBRW5EO0FBQ0o7QUFDQTtBQUNBO1lBQ0k7WUFDTUYsYUFBYSxHQUFHZ0cscUJBQXFCLENBQUMzakIsTUFBTSxHQUFHLENBQUMsR0FBRzJqQixxQkFBcUIsR0FBR0YsZUFBZSxHQUFHLENBQUNBLGVBQWUsQ0FBQyxHQUFHLEVBQUUsRUFFekg7WUFDQTtZQUNBO1lBQ0EsSUFBSSxJQUFJLENBQUM3RixvQkFBb0IsQ0FBQzVkLE1BQU0sS0FBSyxDQUFDLElBQUksQ0FBQ2lSLHVCQUF1QixDQUFDLElBQUksQ0FBQzJNLG9CQUFvQixDQUFDdk0sS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLEVBQUVzTSxhQUFhLENBQUMsRUFBRTtjQUM3SCxJQUFJLENBQUNDLG9CQUFvQixDQUFDL0ssSUFBSSxDQUFDOEssYUFBYSxDQUFDO2NBQzdDLElBQUksQ0FBQ3JKLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLHlDQUF5QyxFQUFFLElBQUksQ0FBQ3FKLG9CQUFvQixDQUFDO1lBQ3hGOztZQUVBO1lBQ0EsSUFBSSxJQUFJLENBQUNBLG9CQUFvQixDQUFDNWQsTUFBTSxHQUFHLENBQUMsRUFBRTtjQUN4Q3dpQixtQkFBbUIsQ0FBQ2piLElBQUksQ0FBQyxDQUFDO1lBQzVCLENBQUMsTUFBTTtjQUNMaWIsbUJBQW1CLENBQUM5YixJQUFJLENBQUMsQ0FBQztZQUM1Qjs7WUFFQTtZQUNBLElBQUlpWCxhQUFhLENBQUMzZCxNQUFNLEdBQUcsQ0FBQyxFQUFFO2NBQzVCd2pCLHFCQUFxQixDQUFDamMsSUFBSSxDQUFDLENBQUM7WUFDOUIsQ0FBQyxNQUFNO2NBQ0xpYyxxQkFBcUIsQ0FBQzljLElBQUksQ0FBQyxDQUFDO1lBQzlCOztZQUVBO1lBQ0EsSUFBSWdkLGdCQUFnQixFQUFFO2NBQ3BCSCxvQkFBb0IsQ0FBQzNXLElBQUksQ0FBQzhXLGdCQUFnQixDQUFDO1lBQzdDLENBQUMsTUFBTSxJQUFJL0YsYUFBYSxDQUFDM2QsTUFBTSxLQUFLLENBQUMsRUFBRTtjQUMvQmlrQixLQUFLLEdBQUdGLGFBQWEsQ0FBQ3BHLGFBQWEsQ0FBQyxDQUFDLENBQUMsQ0FBQyxNQUFBcUcscUJBQUEsR0FBSSxJQUFJLENBQUNwTyxjQUFjLENBQUM1UyxJQUFJLENBQUMsVUFBQW9NLEtBQUE7Z0JBQUEsSUFBRzRPLEVBQUUsR0FBQTVPLEtBQUEsQ0FBRjRPLEVBQUU7Z0JBQUEsT0FBT0EsRUFBRSxLQUFLTCxhQUFhLENBQUMsQ0FBQyxDQUFDO2NBQUEsRUFBQyxxQkFBN0RxRyxxQkFBQSxDQUErRHJDLFlBQVk7Y0FDNUg0QixvQkFBb0IsQ0FBQzdkLElBQUksQ0FBQ3VlLEtBQUssQ0FBQztZQUNsQzs7WUFFQTtZQUNBLElBQUl0RyxhQUFhLENBQUMzZCxNQUFNLEtBQUssQ0FBQyxFQUFFO2NBQzlCeWQsc0JBQXNCLENBQUN6YSxJQUFJLG1DQUFnQzJhLGFBQWEsQ0FBQyxDQUFDLENBQUMsb0JBQWdCLENBQUMsQ0FBQ3ZRLEtBQUssQ0FBQyxDQUFDLENBQUMxRyxJQUFJLENBQUMsQ0FBQztZQUM3RyxDQUFDLE1BQU07Y0FDTCtXLHNCQUFzQixDQUFDemEsSUFBSSxDQUFDLHlDQUF5QyxDQUFDLENBQUNvSyxLQUFLLENBQUMsQ0FBQyxDQUFDN0YsSUFBSSxDQUFDLENBQUM7WUFDdkY7O1lBRUE7WUFDQWtXLHNCQUFzQixDQUNuQnphLElBQUksQ0FBQyw2QkFBNkIsQ0FBQyxDQUNuQ3FFLFFBQVEsQ0FBQyxPQUFPLENBQUMsQ0FDakJkLE1BQU0sQ0FBQyxVQUFDNmYsQ0FBQyxFQUFFckosRUFBRTtjQUFBLE9BQUssQ0FBQ1ksYUFBYSxDQUFDOVUsUUFBUSxDQUFDL0UsTUFBTSxDQUFDbkIsQ0FBQyxDQUFDb2EsRUFBRSxDQUFDLENBQUN2WixJQUFJLENBQUMsc0JBQXNCLENBQUMsQ0FBQyxDQUFDO1lBQUEsRUFBQyxDQUN0RmdFLFdBQVcsQ0FBQyxPQUFPLENBQUM7O1lBRXZCO1lBQ0FtVyxhQUFhLENBQUNqQixPQUFPLENBQUMsVUFBQ29GLFFBQVEsRUFBSztjQUNsQyxJQUFNa0UsT0FBTyxHQUFHakMsYUFBYSxDQUFDakMsUUFBUSxDQUFDO2NBQ3ZDLElBQUlrRSxPQUFPLEVBQUU7Z0JBQ1h2SSxzQkFBc0IsQ0FBQ3phLElBQUksbUNBQWdDOGUsUUFBUSxvQkFBZ0IsQ0FBQyxDQUFDMVUsS0FBSyxDQUFDLENBQUMsQ0FBQ1IsSUFBSSxDQUFDb1osT0FBTyxDQUFDO2NBQzVHO1lBQ0YsQ0FBQyxDQUFDOztZQUVGO1lBQ0EsSUFBSXRDLGdCQUFnQixFQUFFO2NBQ2hCUSxZQUFZLEdBQUcsRUFBRTtjQUVyQixJQUFJLENBQUMvVSxZQUFZLENBQUN1TixPQUFPLENBQUMsVUFBQzZJLFdBQVcsRUFBSztnQkFDekMsSUFBSSxDQUFDckIsWUFBWSxFQUFFO2tCQUNqQkEsWUFBWSxHQUFHZCxNQUFJLENBQUNpRCw0QkFBNEIsQ0FBQztvQkFBRWQsV0FBVyxFQUFYQSxXQUFXO29CQUFFZCxTQUFTLEVBQUVmO2tCQUFpQixDQUFDLENBQUM7Z0JBQ2hHO2NBQ0YsQ0FBQyxDQUFDO2NBRUYsSUFBSVEsWUFBWSxFQUFFO2dCQUNWQyxRQUFRLEdBQUd4aEIsQ0FBQyxDQUFDLElBQUksQ0FBQ2dSLHFCQUFxQixDQUFDOUMsT0FBTyxDQUFDLGFBQWEsRUFBRXFULFlBQVksQ0FBQyxDQUFDO2dCQUNuRlgsb0JBQW9CLENBQUNkLE1BQU0sQ0FBQzBCLFFBQVEsQ0FBQztjQUN2QztZQUNGOztZQUVBO1lBQ0EsSUFBSXhHLGFBQWEsQ0FBQzNkLE1BQU0sR0FBRyxDQUFDLEVBQUU7Y0FDNUIsSUFBSSxDQUFDc21CLDJCQUEyQixDQUFDM0ksYUFBYSxFQUFFRixzQkFBc0IsRUFBRThFLHVCQUF1QixDQUFDO1lBQ2xHOztZQUVBO1lBQ0EsSUFBSTVFLGFBQWEsQ0FBQzNkLE1BQU0sR0FBRyxDQUFDLEVBQUU7Y0FDNUIsSUFBSSxDQUFDb2Usa0JBQWtCLENBQUNYLHNCQUFzQixFQUFFOEYsb0JBQW9CLEVBQUV4RixRQUFRLEVBQUUrRixlQUFlLEVBQUVuRyxhQUFhLENBQUM7WUFDakg7O1lBRUE7WUFBQSxJQUNLdUYsYUFBYTtjQUFBblgsU0FBQSxDQUFBbk4sQ0FBQTtjQUFBO1lBQUE7WUFDaEIsSUFBSStlLGFBQWEsQ0FBQzNkLE1BQU0sR0FBRyxDQUFDLEVBQUU7Y0FDNUIsSUFBSSxDQUFDdW1CLGdDQUFnQyxDQUFDOUksc0JBQXNCLEVBQUVDLHVCQUF1QixFQUFFQyxhQUFhLENBQUM7WUFDdkcsQ0FBQyxNQUFNO2NBQ0w7Y0FDQSxJQUFJLENBQUM2SSxXQUFXLENBQUMvSSxzQkFBc0IsRUFBRTZGLHNCQUFzQixFQUFFNUYsdUJBQXVCLEVBQUU2RixvQkFBb0IsRUFBRXRCLGlCQUFpQixFQUFFakwsUUFBUSxFQUFFLElBQUksQ0FBQztZQUNwSjtZQUFDakwsU0FBQSxDQUFBbk4sQ0FBQTtZQUFBLE9BRUssSUFBSSxDQUFDeWYsZ0JBQWdCLENBQUNaLHNCQUFzQixFQUFFQyx1QkFBdUIsRUFBRUMsYUFBYSxFQUFFM0csUUFBUSxFQUFFNkcsU0FBUyxDQUFDO1VBQUE7WUFHbEg7WUFDQSxJQUFJRixhQUFhLENBQUMzZCxNQUFNLEtBQUssQ0FBQyxFQUFFO2NBQzlCLElBQUksQ0FBQ3dtQixXQUFXLENBQUMvSSxzQkFBc0IsRUFBRTZGLHNCQUFzQixFQUFFNUYsdUJBQXVCLEVBQUU2RixvQkFBb0IsRUFBRXRCLGlCQUFpQixFQUFFakwsUUFBUSxDQUFDO1lBQzlJO1VBQUM7WUFBQSxPQUFBakwsU0FBQSxDQUFBbE0sQ0FBQTtRQUFBO01BQUEsR0FBQWdNLFFBQUE7SUFBQSxDQUNGO0lBQUEsU0E5VEsyUixtQkFBbUJBLENBQUFpSixHQUFBO01BQUEsT0FBQXRELG9CQUFBLENBQUF4aEIsS0FBQSxPQUFBRCxTQUFBO0lBQUE7SUFBQSxPQUFuQjhiLG1CQUFtQjtFQUFBO0VBZ1V6QjtBQUNGO0FBQ0E7QUFDQTtBQUNBO0VBSkU7RUFBQTNhLE1BQUEsQ0FLQWlnQixzQkFBc0IsR0FBdEIsU0FBQUEsc0JBQXNCQSxDQUFBLEVBQUc7SUFBQSxJQUFBNEQsTUFBQTtJQUN2QixJQUFNalMsS0FBSyxHQUFHLElBQUksQ0FBQ2hLLE1BQU0sQ0FBQ3pILElBQUksQ0FBQyxzQkFBc0IsQ0FBQztJQUN0RCxJQUFNZ1UsUUFBUSxHQUFHLElBQUlPLFFBQVEsQ0FBQzlDLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUV2QyxJQUFNa1MsT0FBTyxHQUFHLElBQUksQ0FBQy9RLGNBQWMsQ0FDaENyUCxNQUFNLENBQUMsVUFBQThJLEtBQUE7TUFBQSxJQUFHa1YsS0FBSyxHQUFBbFYsS0FBQSxDQUFMa1YsS0FBSztNQUFBLE9BQU9BLEtBQUssS0FBSyxnQkFBZ0I7SUFBQSxFQUFDLENBQ2pEdmhCLElBQUksQ0FBQyxVQUFDaWIsTUFBTSxFQUFLO01BQ2hCLElBQUlBLE1BQU0sQ0FBQytHLFFBQVEsRUFBRTtRQUNuQixJQUFNM2tCLEtBQUssR0FBRzJXLFFBQVEsQ0FBQ3pSLEdBQUcsZ0JBQWMwWSxNQUFNLENBQUNELEVBQUUsTUFBRyxDQUFDO1FBQ3JELElBQUksQ0FBQzNkLEtBQUssRUFBRTtVQUNWcW1CLE1BQUksQ0FBQ3BTLE9BQU8sQ0FBQ0MsR0FBRyx5Q0FBc0MwSixNQUFNLENBQUMwRCxZQUFZLHVCQUFtQixDQUFDO1VBQzdGLE9BQU8sSUFBSTtRQUNiO01BQ0Y7TUFDQSxPQUFPLEtBQUs7SUFDZCxDQUFDLENBQUM7SUFFSixJQUFJZ0YsT0FBTyxFQUFFO01BQ1gsSUFBTTVKLEVBQUUsR0FBR3RJLEtBQUssQ0FBQ3pSLElBQUksd0JBQXFCMmpCLE9BQU8sQ0FBQzNJLEVBQUUsU0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDO01BQzdEakIsRUFBRSxDQUFDckMsY0FBYyxDQUFDLENBQUM7TUFDbkIsT0FBTyxLQUFLO0lBQ2Q7SUFFQSxPQUFPLElBQUk7RUFDYixDQUFDO0VBQUE3WCxNQUFBLENBRUQ2ZixVQUFVLEdBQVYsU0FBQUEsVUFBVUEsQ0FBQSxFQUFHO0lBQ1gsSUFBTWpPLEtBQUssR0FBRyxJQUFJLENBQUNoSyxNQUFNLENBQUN6SCxJQUFJLENBQUMsc0JBQXNCLENBQUM7SUFDdEQsSUFBTXNaLGlCQUFpQixHQUFHN0gsS0FBSyxDQUFDelIsSUFBSSxDQUFDLDhCQUE4QixDQUFDO0lBQ3BFLElBQU15YSxzQkFBc0IsR0FBR25CLGlCQUFpQixDQUFDdFosSUFBSSxDQUFDLHNDQUFzQyxDQUFDO0lBRTdGLElBQU0yYSxhQUFhLE1BQUFuSyxNQUFBLENBQ2QsSUFBSSxDQUFDb0ssb0JBQW9CLENBQUNnSixHQUFHLENBQUMsQ0FBQyxFQUMvQixJQUFJLENBQUNoSixvQkFBb0IsQ0FBQ2dKLEdBQUcsQ0FBQyxDQUFDLENBQ25DOztJQUVEO0lBQ0E7SUFDQSxJQUFJakosYUFBYSxFQUFFO01BQ2pCLElBQU1rSixPQUFPLEdBQUdwSixzQkFBc0IsQ0FBQ3phLElBQUksQ0FBQyw2QkFBNkIsQ0FBQyxDQUFDdUQsTUFBTSxDQUFDLFVBQUMrQixFQUFFLEVBQUV5VSxFQUFFO1FBQUEsT0FBS1ksYUFBYSxDQUFDOVUsUUFBUSxDQUFDL0UsTUFBTSxDQUFDbkIsQ0FBQyxDQUFDb2EsRUFBRSxDQUFDLENBQUMxWCxJQUFJLENBQUMsMkJBQTJCLENBQUMsQ0FBQyxDQUFDO01BQUEsRUFBQztNQUV0S3doQixPQUFPLENBQUM3akIsSUFBSSxDQUFDLHlCQUF5QixDQUFDLENBQUMwWSxHQUFHLENBQUMsa0RBQWtELENBQUMsQ0FBQ25WLE1BQU0sQ0FBQyxxQkFBcUIsQ0FBQyxDQUFDb08sR0FBRyxDQUFDLEVBQUUsQ0FBQztNQUVySWtTLE9BQU8sQ0FBQzdqQixJQUFJLENBQUMsNkNBQTZDLENBQUMsQ0FBQ3VELE1BQU0sQ0FBQyxxQkFBcUIsQ0FBQyxDQUFDZ1EsSUFBSSxDQUFDLFNBQVMsRUFBRSxLQUFLLENBQUM7TUFFaEhzUSxPQUFPLENBQUM3akIsSUFBSSxDQUFDLHFCQUFxQixDQUFDLENBQUNvQyxVQUFVLENBQUMsa0JBQWtCLENBQUM7TUFFbEUsSUFBSSxDQUFDbVkseUJBQXlCLEdBQUcsS0FBSzs7TUFFdEM7TUFDQSxJQUFJLENBQUNDLG1CQUFtQixDQUFDO1FBQUUwRixhQUFhLEVBQUU7TUFBSyxDQUFDLENBQUM7O01BRWpEO01BQ0E1RyxpQkFBaUIsQ0FBQzNVLE9BQU8sQ0FBQyxRQUFRLENBQUM7SUFDckM7RUFDRjs7RUFFQTtBQUNGO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBbkJFO0VBQUE5RSxNQUFBLENBb0JBNGlCLHNCQUFzQixHQUF0QixTQUFBQSxzQkFBc0JBLENBQUFxQixLQUFBLEVBQW9DO0lBQUEsSUFBQUMsTUFBQTtJQUFBLElBQWpDeEIsV0FBVyxHQUFBdUIsS0FBQSxDQUFYdkIsV0FBVztNQUFFdk8sUUFBUSxHQUFBOFAsS0FBQSxDQUFSOVAsUUFBUTtNQUFFaUgsTUFBTSxHQUFBNkksS0FBQSxDQUFON0ksTUFBTTtJQUNwRCxJQUFJLENBQUMzSixPQUFPLENBQUNDLEdBQUcseURBQXVEZ1IsV0FBVyxDQUFDOWYsSUFBSSxxQkFBZ0J3WSxNQUFNLENBQUMwRCxZQUFjLENBQUM7SUFDN0gsSUFBSTZDLFVBQVUsR0FBRyxLQUFLO0lBQ3RCLElBQU1YLGdCQUFnQixHQUFHLEVBQUU7SUFFM0IsSUFBTS9pQixDQUFDLEdBQUd5a0IsV0FBVyxDQUFDOWYsSUFBSSxDQUFDdWhCLEtBQUssQ0FBQyxzQkFBc0IsQ0FBQztJQUN4RCxJQUFJLENBQUNsbUIsQ0FBQyxFQUFFOztJQUVSO0FBQ0o7QUFDQTtJQUNJLElBQU1tbUIsYUFBYSxHQUFHbm1CLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FDdkJpRCxLQUFLLENBQUMsR0FBRyxDQUFDLENBQ1ZnQyxHQUFHLENBQUMsVUFBQ21oQixFQUFFO01BQUEsT0FBS0EsRUFBRSxDQUFDbmpCLEtBQUssQ0FBQyxHQUFHLEVBQUUsQ0FBQyxDQUFDO0lBQUEsRUFBQyxDQUM3QmdDLEdBQUcsQ0FBQyxVQUFBb2hCLEtBQUE7TUFBQSxJQUFFaGpCLEdBQUcsR0FBQWdqQixLQUFBO1FBQUU5bUIsS0FBSyxHQUFBOG1CLEtBQUE7TUFBQSxPQUFPO1FBQ3RCMWhCLElBQUksRUFBRXRCLEdBQUcsQ0FBQ2lqQixJQUFJLENBQUMsQ0FBQztRQUNoQi9tQixLQUFLLEVBQUVBLEtBQUssR0FBR0EsS0FBSyxDQUFDK21CLElBQUksQ0FBQyxDQUFDLEdBQUc1UDtNQUNoQyxDQUFDO0lBQUEsQ0FBQyxDQUFDO0lBQ0wsSUFBSSxDQUFDbEQsT0FBTyxDQUFDQyxHQUFHLHNDQUFvQzBTLGFBQWEsQ0FBQ2xoQixHQUFHLENBQUMsVUFBQXNoQixLQUFBO01BQUEsSUFBRzVoQixJQUFJLEdBQUE0aEIsS0FBQSxDQUFKNWhCLElBQUk7UUFBRXBGLEtBQUssR0FBQWduQixLQUFBLENBQUxobkIsS0FBSztNQUFBLE9BQVFBLEtBQUssR0FBTW9GLElBQUksVUFBS3BGLEtBQUssR0FBS29GLElBQUk7SUFBQSxDQUFDLENBQUMsQ0FBQ2tVLElBQUksQ0FBQyxJQUFJLENBQUcsQ0FBQzs7SUFFOUk7QUFDSjtBQUNBO0lBQ0ksSUFBTTJOLFdBQVcsR0FBRy9CLFdBQVcsQ0FBQ2xsQixLQUFLLENBQ2xDMEQsS0FBSyxDQUFDLEdBQUcsQ0FBQyxDQUNWZ0MsR0FBRyxDQUFDLFVBQUNtaEIsRUFBRTtNQUFBLE9BQUtBLEVBQUUsQ0FBQ25qQixLQUFLLENBQUMsR0FBRyxFQUFFLENBQUMsQ0FBQztJQUFBLEVBQUMsQ0FDN0JnQyxHQUFHLENBQUMsVUFBQXdoQixLQUFBO01BQUEsSUFBRXBqQixHQUFHLEdBQUFvakIsS0FBQTtRQUFFbG5CLEtBQUssR0FBQWtuQixLQUFBO01BQUEsT0FBTztRQUN0QjloQixJQUFJLEVBQUV0QixHQUFHLENBQUNpakIsSUFBSSxDQUFDLENBQUM7UUFDaEIvbUIsS0FBSyxFQUFFQSxLQUFLLEdBQUdBLEtBQUssQ0FBQyttQixJQUFJLENBQUMsQ0FBQyxHQUFHNVA7TUFDaEMsQ0FBQztJQUFBLENBQUMsQ0FBQztJQUNMLElBQUksQ0FBQ2xELE9BQU8sQ0FBQ0MsR0FBRyxvQ0FBa0MrUyxXQUFXLENBQUN2aEIsR0FBRyxDQUFDLFVBQUF5aEIsTUFBQTtNQUFBLElBQUcvaEIsSUFBSSxHQUFBK2hCLE1BQUEsQ0FBSi9oQixJQUFJO1FBQUVwRixLQUFLLEdBQUFtbkIsTUFBQSxDQUFMbm5CLEtBQUs7TUFBQSxPQUFRQSxLQUFLLEdBQU1vRixJQUFJLFVBQUtwRixLQUFLLEdBQUtvRixJQUFJO0lBQUEsQ0FBQyxDQUFDLENBQUNrVSxJQUFJLENBQUMsSUFBSSxDQUFHLENBQUM7O0lBRTFJO0FBQ0o7QUFDQTtBQUNBO0lBQ0ksSUFBSTZMLFdBQVcsR0FBRyxLQUFLOztJQUV2QjtJQUNBeUIsYUFBYSxDQUFDdkssT0FBTyxDQUFDLFVBQUErSyxNQUFBLEVBQXFCO01BQUEsSUFBbEJoaUIsSUFBSSxHQUFBZ2lCLE1BQUEsQ0FBSmhpQixJQUFJO1FBQUVwRixLQUFLLEdBQUFvbkIsTUFBQSxDQUFMcG5CLEtBQUs7TUFDbEMsSUFBQXFuQixxQkFBQSxHQUE0QlgsTUFBSSxDQUFDekYsZUFBZSxDQUFDN2IsSUFBSSxFQUFFcEYsS0FBSyxDQUFDO1FBQXREeWhCLFFBQVEsR0FBQTRGLHFCQUFBO1FBQUUzRixPQUFPLEdBQUEyRixxQkFBQTtNQUN4QixJQUFNckMsU0FBUyxHQUFHdmhCLE1BQU0sQ0FBQ2tULFFBQVEsQ0FBQzJRLE1BQU0sZ0JBQWM3RixRQUFRLE1BQUcsQ0FBQyxDQUFDelEsS0FBSyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7TUFFaEYsSUFBSWdVLFNBQVMsS0FBS3RELE9BQU8sRUFBRTtRQUN6QnlELFdBQVcsR0FBRyxJQUFJO01BQ3BCO0lBQ0YsQ0FBQyxDQUFDO0lBQ0YsSUFBSSxDQUFDbFIsT0FBTyxDQUFDQyxHQUFHLENBQUMsZ0NBQWdDLEVBQUVpUixXQUFXLENBQUM7SUFFL0QsSUFBSUEsV0FBVyxFQUFFO01BQ2Y7TUFDQThCLFdBQVcsQ0FBQzVLLE9BQU8sQ0FBQyxVQUFBa0wsTUFBQSxFQUFxQjtRQUFBLElBQWxCbmlCLElBQUksR0FBQW1pQixNQUFBLENBQUpuaUIsSUFBSTtVQUFFcEYsS0FBSyxHQUFBdW5CLE1BQUEsQ0FBTHZuQixLQUFLO1FBQ2hDLElBQUkwUSxpQkFBaUIsQ0FBQ2tOLE1BQU0sQ0FBQzBELFlBQVksRUFBRWxjLElBQUksQ0FBQyxFQUFFO1VBQ2hELElBQUksQ0FBQ3BGLEtBQUssRUFBRTtZQUNWO1lBQ0Fta0IsVUFBVSxHQUFHLElBQUk7WUFDakJ1QyxNQUFJLENBQUN6UyxPQUFPLENBQUNDLEdBQUcsQ0FBQywrQkFBK0IsRUFBRWlRLFVBQVUsQ0FBQztVQUMvRCxDQUFDLE1BQU0sSUFBSXZHLE1BQU0sQ0FBQzJELE1BQU0sRUFBRTtZQUN4QjtZQUNBM0QsTUFBTSxDQUFDMkQsTUFBTSxDQUFDbEYsT0FBTyxDQUFDLFVBQUFtTCxNQUFBLEVBQW1CO2NBQUEsSUFBaEJoRyxLQUFLLEdBQUFnRyxNQUFBLENBQUxoRyxLQUFLO2dCQUFFN0QsRUFBRSxHQUFBNkosTUFBQSxDQUFGN0osRUFBRTtjQUNoQyxJQUFJak4saUJBQWlCLENBQUM4USxLQUFLLEVBQUV4aEIsS0FBSyxDQUFDLEVBQUU7Z0JBQ25DLElBQU15bkIsZ0JBQWdCLEdBQUc7a0JBQ3ZCaEcsUUFBUSxFQUFFN0QsTUFBTSxDQUFDRCxFQUFFO2tCQUNuQitELE9BQU8sRUFBRS9EO2dCQUNYLENBQUM7Z0JBQ0Q2RixnQkFBZ0IsQ0FBQ2hSLElBQUksQ0FBQ2lWLGdCQUFnQixDQUFDO2dCQUN2Q2YsTUFBSSxDQUFDelMsT0FBTyxDQUFDQyxHQUFHLENBQUMsb0NBQW9DLEVBQUV1VCxnQkFBZ0IsQ0FBQztjQUMxRTtZQUNGLENBQUMsQ0FBQztVQUNKO1FBQ0Y7TUFDRixDQUFDLENBQUM7SUFDSjtJQUVBLElBQUl0RCxVQUFVLElBQUlYLGdCQUFnQixDQUFDN2pCLE1BQU0sR0FBRyxDQUFDLEVBQUU7TUFDN0MsT0FBTztRQUFFd2tCLFVBQVUsRUFBVkEsVUFBVTtRQUFFWCxnQkFBZ0IsRUFBaEJBO01BQWlCLENBQUM7SUFDekM7RUFDRjs7RUFFQTtBQUNGO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQVpFO0VBQUFoaEIsTUFBQSxDQWFBOGlCLHFCQUFxQixHQUFyQixTQUFBQSxxQkFBcUJBLENBQUFvQyxNQUFBLEVBQTBCO0lBQUEsSUFBQUMsT0FBQTtJQUFBLElBQXZCekMsV0FBVyxHQUFBd0MsTUFBQSxDQUFYeEMsV0FBVztNQUFFdEgsTUFBTSxHQUFBOEosTUFBQSxDQUFOOUosTUFBTTtJQUN6QyxJQUFNbmQsQ0FBQyxHQUFHeWtCLFdBQVcsQ0FBQzlmLElBQUksQ0FBQ3VoQixLQUFLLENBQUMsb0JBQW9CLENBQUM7SUFDdEQsSUFBSWxtQixDQUFDLEVBQUU7TUFDTCxJQUFNMmpCLFNBQVMsR0FBRzNqQixDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUNzbUIsSUFBSSxDQUFDLENBQUM7TUFDN0IsSUFBTTFDLGNBQWMsR0FBR2EsV0FBVyxDQUFDbGxCLEtBQUssQ0FDckMwRCxLQUFLLENBQUMsR0FBRyxDQUFDLENBQ1ZnQyxHQUFHLENBQUMsVUFBQzZLLENBQUM7UUFBQSxPQUFLQSxDQUFDLENBQUN3VyxJQUFJLENBQUMsQ0FBQztNQUFBLEVBQUMsQ0FBQztNQUFBLENBQ3JCcmhCLEdBQUcsQ0FBQyxVQUFDd2IsVUFBVTtRQUFBLElBQUEwRyxxQkFBQTtRQUFBLFFBQUFBLHFCQUFBLEdBQUtELE9BQUksQ0FBQ3BTLGNBQWMsQ0FBQzVTLElBQUksQ0FBQyxVQUFBa2xCLE1BQUE7VUFBQSxJQUFHdkcsWUFBWSxHQUFBdUcsTUFBQSxDQUFadkcsWUFBWTtVQUFBLE9BQU81USxpQkFBaUIsQ0FBQzRRLFlBQVksRUFBRUosVUFBVSxDQUFDO1FBQUEsRUFBQyxxQkFBM0YwRyxxQkFBQSxDQUE2RmpLLEVBQUU7TUFBQSxFQUFDLENBQ3BIelgsTUFBTSxDQUFDLFVBQUN5WCxFQUFFO1FBQUEsT0FBS0EsRUFBRTtNQUFBLEVBQUM7TUFFckIsSUFBSTBHLGNBQWMsQ0FBQzdiLFFBQVEsQ0FBQ29WLE1BQU0sQ0FBQ0QsRUFBRSxDQUFDLEVBQUU7UUFDdEM7UUFDQSxJQUFJLENBQUMxSixPQUFPLENBQUNDLEdBQUcsa0NBQWdDa1EsU0FBUywwQkFBcUJDLGNBQWdCLENBQUM7UUFDL0YsT0FBTztVQUFFRCxTQUFTLEVBQVRBLFNBQVM7VUFBRUMsY0FBYyxFQUFkQTtRQUFlLENBQUM7TUFDdEM7SUFDRjtFQUNGOztFQUVBO0FBQ0Y7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FoQkU7RUFBQTdoQixNQUFBLENBaUJBc2xCLHVCQUF1QixHQUF2QixTQUFBQSx1QkFBdUJBLENBQUFDLE1BQUEsRUFBMEI7SUFBQSxJQUFBQyxPQUFBO0lBQUEsSUFBdkI5QyxXQUFXLEdBQUE2QyxNQUFBLENBQVg3QyxXQUFXO01BQUV0SCxNQUFNLEdBQUFtSyxNQUFBLENBQU5uSyxNQUFNO0lBQzNDLElBQU1uZCxDQUFDLEdBQUd5a0IsV0FBVyxDQUFDOWYsSUFBSSxDQUFDdWhCLEtBQUssQ0FBQyxzQkFBc0IsQ0FBQztJQUN4RCxJQUFJbG1CLENBQUMsRUFBRTtNQUNMLElBQUF3bkIsY0FBQSxHQUFzQnhuQixDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUNpRCxLQUFLLENBQUMsR0FBRyxFQUFFLENBQUMsQ0FBQyxDQUFDZ0MsR0FBRyxDQUFDLFVBQUM2SyxDQUFDO1VBQUEsT0FBS0EsQ0FBQyxDQUFDd1csSUFBSSxDQUFDLENBQUM7UUFBQSxFQUFDO1FBQXREM2hCLElBQUksR0FBQTZpQixjQUFBO1FBQUVqb0IsS0FBSyxHQUFBaW9CLGNBQUE7TUFDbEIsSUFBTUMsT0FBTyxHQUFHaEQsV0FBVyxDQUFDbGxCLEtBQUs7O01BRWpDO01BQ0EsSUFBSSxDQUFDb0YsSUFBSSxJQUFJLENBQUNzTCxpQkFBaUIsQ0FBQ2tOLE1BQU0sQ0FBQzBELFlBQVksRUFBRWxjLElBQUksQ0FBQyxFQUFFO01BRTVELElBQUksQ0FBQ3BGLEtBQUssRUFBRTtRQUNWO1FBQ0EsSUFBSSxDQUFDaVUsT0FBTyxDQUFDQyxHQUFHLDRDQUF5QzlPLElBQUksbUJBQVU4aUIsT0FBTyxXQUFLLENBQUM7UUFDcEYsT0FBTztVQUFFQSxPQUFPLEVBQVBBO1FBQVEsQ0FBQztNQUNwQjtNQUVBLElBQU1DLGFBQWEsR0FBRyxDQUFDLENBQUM7O01BRXhCO01BQ0F2SyxNQUFNLENBQUMyRCxNQUFNLENBQUNsRixPQUFPLENBQUMsVUFBQStMLE1BQUEsRUFBbUI7UUFBQSxJQUFoQnpLLEVBQUUsR0FBQXlLLE1BQUEsQ0FBRnpLLEVBQUU7VUFBRTZELEtBQUssR0FBQTRHLE1BQUEsQ0FBTDVHLEtBQUs7UUFDaEMsSUFBSTlRLGlCQUFpQixDQUFDOFEsS0FBSyxFQUFFeGhCLEtBQUssQ0FBQyxFQUFFO1VBQ25DZ29CLE9BQUksQ0FBQy9ULE9BQU8sQ0FBQ0MsR0FBRyw0Q0FBeUM5TyxJQUFJLFdBQU1wRixLQUFLLG1CQUFVa29CLE9BQU8sV0FBSyxDQUFDO1VBQy9GQyxhQUFhLENBQUN4SyxFQUFFLENBQUMsR0FBR3VLLE9BQU87UUFDN0I7TUFDRixDQUFDLENBQUM7TUFFRixPQUFPO1FBQUVDLGFBQWEsRUFBYkE7TUFBYyxDQUFDO0lBQzFCO0VBQ0Y7O0VBRUE7QUFDRjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQVZFO0VBQUEzbEIsTUFBQSxDQVdBd2pCLDRCQUE0QixHQUE1QixTQUFBQSw0QkFBNEJBLENBQUFxQyxNQUFBLEVBQTZCO0lBQUEsSUFBMUJuRCxXQUFXLEdBQUFtRCxNQUFBLENBQVhuRCxXQUFXO01BQUVkLFNBQVMsR0FBQWlFLE1BQUEsQ0FBVGpFLFNBQVM7SUFDbkQsSUFBTTNqQixDQUFDLEdBQUd5a0IsV0FBVyxDQUFDOWYsSUFBSSxDQUFDdWhCLEtBQUssQ0FBQyxzQkFBc0IsQ0FBQztJQUN4RCxJQUFJbG1CLENBQUMsRUFBRTtNQUNMLElBQU0yRSxJQUFJLEdBQUczRSxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUNzbUIsSUFBSSxDQUFDLENBQUM7TUFDeEIsSUFBTW1CLE9BQU8sR0FBR2hELFdBQVcsQ0FBQ2xsQixLQUFLOztNQUVqQztNQUNBLElBQUksQ0FBQ29GLElBQUksSUFBSSxDQUFDc0wsaUJBQWlCLENBQUMwVCxTQUFTLEVBQUVoZixJQUFJLENBQUMsRUFBRTtNQUVsRCxJQUFJLENBQUM2TyxPQUFPLENBQUNDLEdBQUcsMkNBQXdDOU8sSUFBSSxtQkFBVThpQixPQUFPLFdBQUssQ0FBQztNQUNuRixPQUFPQSxPQUFPO0lBQ2hCO0VBQ0Y7O0VBRUE7QUFDRjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBakJFO0VBQUExbEIsTUFBQSxDQWtCQWlqQiw4QkFBOEIsR0FBOUIsU0FBQUEsOEJBQThCQSxDQUFBNkMsTUFBQSxFQUEwQjtJQUFBLElBQUFDLE9BQUE7SUFBQSxJQUF2QnJELFdBQVcsR0FBQW9ELE1BQUEsQ0FBWHBELFdBQVc7TUFBRXRILE1BQU0sR0FBQTBLLE1BQUEsQ0FBTjFLLE1BQU07SUFDbEQsSUFBTW5kLENBQUMsR0FBR3lrQixXQUFXLENBQUM5ZixJQUFJLENBQUN1aEIsS0FBSyxDQUFDLDhCQUE4QixDQUFDO0lBQ2hFLElBQUlsbUIsQ0FBQyxFQUFFO01BQ0wsSUFBQStuQixlQUFBLEdBQXNCL25CLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQ2lELEtBQUssQ0FBQyxHQUFHLEVBQUUsQ0FBQyxDQUFDLENBQUNnQyxHQUFHLENBQUMsVUFBQzZLLENBQUM7VUFBQSxPQUFLQSxDQUFDLENBQUN3VyxJQUFJLENBQUMsQ0FBQztRQUFBLEVBQUM7UUFBdEQzaEIsSUFBSSxHQUFBb2pCLGVBQUE7UUFBRXhvQixLQUFLLEdBQUF3b0IsZUFBQTtNQUNsQixJQUFNQyxPQUFPLEdBQUd2RCxXQUFXLENBQUNsbEIsS0FBSzs7TUFFakM7TUFDQSxJQUFJLENBQUNvRixJQUFJLElBQUksQ0FBQ3BGLEtBQUssSUFBSSxDQUFDMFEsaUJBQWlCLENBQUNrTixNQUFNLENBQUMwRCxZQUFZLEVBQUVsYyxJQUFJLENBQUMsRUFBRTtNQUV0RSxJQUFNb2dCLG9CQUFvQixHQUFHLENBQUMsQ0FBQztNQUUvQjVILE1BQU0sQ0FBQzJELE1BQU0sQ0FBQ2xGLE9BQU8sQ0FBQyxVQUFBcU0sTUFBQSxFQUFtQjtRQUFBLElBQWhCL0ssRUFBRSxHQUFBK0ssTUFBQSxDQUFGL0ssRUFBRTtVQUFFNkQsS0FBSyxHQUFBa0gsTUFBQSxDQUFMbEgsS0FBSztRQUNoQyxJQUFJOVEsaUJBQWlCLENBQUM4USxLQUFLLEVBQUV4aEIsS0FBSyxDQUFDLEVBQUU7VUFDbkN1b0IsT0FBSSxDQUFDdFUsT0FBTyxDQUFDQyxHQUFHLG9EQUFpRDlPLElBQUksV0FBTXBGLEtBQUssbUJBQVV5b0IsT0FBTyxXQUFLLENBQUM7VUFDdkdqRCxvQkFBb0IsQ0FBQzdILEVBQUUsQ0FBQyxHQUFHOEssT0FBTztRQUNwQztNQUNGLENBQUMsQ0FBQztNQUVGLE9BQU9qRCxvQkFBb0I7SUFDN0I7RUFDRjs7RUFFQTtBQUNGO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FYRTtFQUFBaGpCLE1BQUEsQ0FZQW9qQixzQkFBc0IsR0FBdEIsU0FBQUEsc0JBQXNCQSxDQUFBK0MsTUFBQSxFQUEwQjtJQUFBLElBQXZCekQsV0FBVyxHQUFBeUQsTUFBQSxDQUFYekQsV0FBVztNQUFFdEgsTUFBTSxHQUFBK0ssTUFBQSxDQUFOL0ssTUFBTTtJQUMxQyxJQUFNbmQsQ0FBQyxHQUFHeWtCLFdBQVcsQ0FBQzlmLElBQUksQ0FBQ3VoQixLQUFLLENBQUMscUJBQXFCLENBQUM7SUFDdkQsSUFBSWxtQixDQUFDLEVBQUU7TUFDTCxJQUFNMkUsSUFBSSxHQUFHM0UsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDc21CLElBQUksQ0FBQyxDQUFDO01BQ3hCLElBQU1wQixPQUFPLEdBQUcvVixNQUFNLENBQUNzVixXQUFXLENBQUNsbEIsS0FBSyxDQUFDLENBQUMrbUIsSUFBSSxDQUFDLENBQUM7O01BRWhEO01BQ0EsSUFBSSxDQUFDM2hCLElBQUksSUFBSSxDQUFDc0wsaUJBQWlCLENBQUNrTixNQUFNLENBQUMwRCxZQUFZLEVBQUVsYyxJQUFJLENBQUMsRUFBRTtNQUU1RCxJQUFJLENBQUM2TyxPQUFPLENBQUNDLEdBQUcsdUNBQW9DOU8sSUFBSSxnQkFBU3VnQixPQUFPLE9BQUcsQ0FBQztNQUM1RSxPQUFPQSxPQUFPO0lBQ2hCO0VBQ0Y7O0VBRUE7QUFDRjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FsQkU7RUFBQW5qQixNQUFBLENBbUJBc2pCLHVCQUF1QixHQUF2QixTQUFBQSx1QkFBdUJBLENBQUE4QyxNQUFBLEVBQTBCO0lBQUEsSUFBdkIxRCxXQUFXLEdBQUEwRCxNQUFBLENBQVgxRCxXQUFXO01BQUV0SCxNQUFNLEdBQUFnTCxNQUFBLENBQU5oTCxNQUFNO0lBQzNDLElBQU1pSSxhQUFhLEdBQUcsQ0FBQyxDQUFDO0lBQ3hCLElBQU1wbEIsQ0FBQyxHQUFHeWtCLFdBQVcsQ0FBQzlmLElBQUksQ0FBQ3VoQixLQUFLLENBQUMsc0JBQXNCLENBQUM7SUFDeEQsSUFBSWxtQixDQUFDLEVBQUU7TUFDTCxJQUFNOGQsS0FBSyxHQUFHOWEsTUFBTSxDQUFDaEQsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDc21CLElBQUksQ0FBQyxDQUFDLENBQUM7O01BRWpDO01BQ0E3QixXQUFXLENBQUNsbEIsS0FBSyxDQUFDMEQsS0FBSyxDQUFDLEdBQUcsQ0FBQyxDQUFDMlksT0FBTyxDQUFDLFVBQUN3SyxFQUFFLEVBQUs7UUFDM0M7UUFDQSxJQUFBZ0MsYUFBQSxHQUFpQ2hDLEVBQUUsQ0FBQ25qQixLQUFLLENBQUMsR0FBRyxFQUFFLENBQUMsQ0FBQyxDQUFDZ0MsR0FBRyxDQUFDLFVBQUM2SyxDQUFDO1lBQUEsT0FBS0EsQ0FBQyxDQUFDd1csSUFBSSxDQUFDLENBQUM7VUFBQSxFQUFDO1VBQS9EN0YsVUFBVSxHQUFBMkgsYUFBQTtVQUFFQyxVQUFVLEdBQUFELGFBQUE7UUFFN0IsSUFBSW5ZLGlCQUFpQixDQUFDa04sTUFBTSxDQUFDMEQsWUFBWSxFQUFFSixVQUFVLENBQUMsRUFBRTtVQUFBLElBQUE2SCxtQkFBQTtVQUN0RDs7VUFFQTtVQUNBLElBQU1ySCxPQUFPLElBQUFxSCxtQkFBQSxHQUFHbkwsTUFBTSxDQUFDMkQsTUFBTSxDQUFDNWUsSUFBSSxDQUFDLFVBQUFxbUIsTUFBQTtZQUFBLElBQUd4SCxLQUFLLEdBQUF3SCxNQUFBLENBQUx4SCxLQUFLO1lBQUEsT0FBTzlRLGlCQUFpQixDQUFDOFEsS0FBSyxFQUFFc0gsVUFBVSxDQUFDO1VBQUEsRUFBQyxxQkFBdkVDLG1CQUFBLENBQXlFcEwsRUFBRTtVQUMzRixJQUFJK0QsT0FBTyxFQUFFO1lBQ1g7WUFDQW1FLGFBQWEsQ0FBQ25FLE9BQU8sQ0FBQyxHQUFHbkQsS0FBSztVQUNoQztRQUNGO01BQ0YsQ0FBQyxDQUFDO0lBQ0o7SUFDQSxPQUFPc0gsYUFBYTtFQUN0Qjs7RUFFQTtBQUNGO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBaEJFO0VBQUFyakIsTUFBQSxDQWlCTXltQixhQUFhO0VBQUE7RUFBQTtJQUFBLElBQUFDLGNBQUEsR0FBQTluQixpQkFBQSxjQUFBYixZQUFBLEdBQUFFLENBQUEsQ0FBbkIsU0FBQXdNLFNBQUE7TUFBQSxJQUFBVSxJQUFBO01BQUEsT0FBQXBOLFlBQUEsR0FBQUMsQ0FBQSxXQUFBcU4sU0FBQTtRQUFBLGtCQUFBQSxTQUFBLENBQUF0UCxDQUFBO1VBQUE7WUFBQSxLQUNNOFMsY0FBYztjQUFBeEQsU0FBQSxDQUFBdFAsQ0FBQTtjQUFBO1lBQUE7WUFBQSxPQUFBc1AsU0FBQSxDQUFBck8sQ0FBQSxJQUFTNlIsY0FBYztVQUFBO1lBQUF4RCxTQUFBLENBQUF0UCxDQUFBO1lBQUEsT0FFdEIrRCxDQUFDLENBQUN3TCxJQUFJLENBQUM7Y0FDeEI3QixHQUFHLEVBQUUsVUFBVTtjQUNmOEIsTUFBTSxFQUFFLE1BQU07Y0FDZHdLLFdBQVcsRUFBRSxrQkFBa0I7Y0FDL0JuSyxPQUFPLEVBQUU7Z0JBQ1AsY0FBYyxFQUFFLGtCQUFrQjtnQkFDbENDLGFBQWEsY0FBWSxJQUFJLENBQUNtSixPQUFPLENBQUMvTTtjQUN4QyxDQUFDO2NBQ0Q2RCxTQUFTLEVBQUU7Z0JBQ1RDLGVBQWUsRUFBRTtjQUNuQixDQUFDO2NBQ0RwTCxJQUFJLEVBQUU2SyxJQUFJLENBQUNDLFNBQVMsQ0FBQztnQkFDbkJDLEtBQUsscXRDQStCSTtnQkFDVEMsU0FBUyxFQUFFO2tCQUNUZ2IsWUFBWSxFQUFFLElBQUksQ0FBQzNSLE9BQU8sQ0FBQzRSLG9CQUFvQjtrQkFDL0NDLG1CQUFtQixFQUFFLElBQUksQ0FBQzdSLE9BQU8sQ0FBQzhSO2dCQUNwQztjQUNGLENBQUM7WUFDSCxDQUFDLENBQUM7VUFBQTtZQWpESTNiLElBQUksR0FBQUUsU0FBQSxDQUFBdE8sQ0FBQTtZQW1EVjhSLGNBQWMsR0FBQXJTLE1BQUEsQ0FBQTBtQixNQUFBLEtBQ1QvWCxJQUFJLENBQUN4SyxJQUFJLENBQUNxTCxJQUFJLENBQUMrYSxRQUFRO2NBQzFCakosUUFBUSxFQUFFM1MsSUFBSSxDQUFDeEssSUFBSSxDQUFDcUwsSUFBSSxDQUFDOFI7WUFBUSxFQUNsQztZQUFDLE9BQUF6UyxTQUFBLENBQUFyTyxDQUFBLElBRUs2UixjQUFjO1FBQUE7TUFBQSxHQUFBcEUsUUFBQTtJQUFBLENBQ3RCO0lBQUEsU0E1REtnYyxhQUFhQSxDQUFBO01BQUEsT0FBQUMsY0FBQSxDQUFBNW5CLEtBQUEsT0FBQUQsU0FBQTtJQUFBO0lBQUEsT0FBYjRuQixhQUFhO0VBQUE7RUE4RG5CO0FBQ0Y7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtFQTdCRTtFQUFBem1CLE1BQUEsQ0E4Qk1nbkIsaUJBQWlCO0VBQUE7RUFBQTtJQUFBLElBQUFDLGtCQUFBLEdBQUFyb0IsaUJBQUEsY0FBQWIsWUFBQSxHQUFBRSxDQUFBLENBQXZCLFNBQUFpcEIsU0FBd0JDLFdBQVcsRUFBRWhULFFBQVE7TUFBQSxJQUFBaVQsc0JBQUEsRUFBQUMsTUFBQSxFQUFBQyxVQUFBLEVBQUFDLFVBQUEsRUFBQUMsdUJBQUEsRUFBQUMsc0JBQUEsRUFBQUMsVUFBQSxFQUFBQyxRQUFBLEVBQUFDLElBQUEsRUFBQUMsZ0JBQUEsRUFBQUMsVUFBQTtNQUFBLE9BQUEvcEIsWUFBQSxHQUFBQyxDQUFBLFdBQUErcEIsU0FBQTtRQUFBLGtCQUFBQSxTQUFBLENBQUFoc0IsQ0FBQTtVQUFBO1lBQ3JDcXJCLHNCQUFzQixHQUFHLEVBQUU7WUFFakNqVCxRQUFRLENBQUNzTixPQUFPLENBQUMsQ0FBQyxDQUFDNUgsT0FBTyxDQUFDLFVBQUFtTyxNQUFBLEVBQWtCO2NBQUEsSUFBaEIxbUIsR0FBRyxHQUFBMG1CLE1BQUE7Z0JBQUV4cUIsS0FBSyxHQUFBd3FCLE1BQUE7Y0FDckMsSUFBTS9wQixDQUFDLEdBQUdxRCxHQUFHLENBQUM2aUIsS0FBSyxDQUFDLHNCQUFzQixDQUFDO2NBQzNDLElBQUlsbUIsQ0FBQyxFQUFFO2dCQUNMLElBQU1ncUIsY0FBYyxHQUFHaG5CLE1BQU0sQ0FBQ2hELENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQztnQkFDbkMsSUFBTWlxQixhQUFhLEdBQUdqbkIsTUFBTSxDQUFDekQsS0FBSyxDQUFDO2dCQUVuQyxJQUFJMHFCLGFBQWEsRUFBRTtrQkFDakIsSUFBSSxDQUFDZixXQUFXLENBQUNobkIsSUFBSSxDQUFDLFVBQUFnb0IsTUFBQTtvQkFBQSxJQUFHaE4sRUFBRSxHQUFBZ04sTUFBQSxDQUFGaE4sRUFBRTtvQkFBQSxPQUFPQSxFQUFFLEtBQUs4TSxjQUFjO2tCQUFBLEVBQUMsRUFBRTtvQkFDeERiLHNCQUFzQixDQUFDcFgsSUFBSSxDQUFDO3NCQUFFaVksY0FBYyxFQUFkQSxjQUFjO3NCQUFFQyxhQUFhLEVBQWJBO29CQUFjLENBQUMsQ0FBQztrQkFDaEU7Z0JBQ0Y7Y0FDRjtZQUNGLENBQUMsQ0FBQzs7WUFFRjtZQUNNYixNQUFNLEdBQUcsQ0FBQ0Qsc0JBQXNCLENBQUM7WUFDakNFLFVBQVUsR0FBRyxDQUFDLElBQUksQ0FBQyxFQUV6QjtZQUNNQyxVQUFVLEdBQUcsSUFBSWEsR0FBRyxDQUN4QixJQUFJLENBQUN4Z0IsTUFBTSxDQUNSekgsSUFBSSxDQUFDLGlEQUFpRCxDQUFDLENBQ3ZEK0MsR0FBRyxDQUFDLFVBQUN1QyxFQUFFLEVBQUV5VSxFQUFFO2NBQUEsT0FBS2paLE1BQU0sQ0FBQ25CLENBQUMsQ0FBQ29hLEVBQUUsQ0FBQyxDQUFDMVgsSUFBSSxDQUFDLDJCQUEyQixDQUFDLENBQUM7WUFBQSxFQUFDLENBQ2hFRSxHQUFHLENBQUMsQ0FDVCxDQUFDO1lBQ0s4a0IsdUJBQXVCLEdBQUcsRUFBRTtZQUVsQ3JULFFBQVEsQ0FBQ3NOLE9BQU8sQ0FBQyxDQUFDLENBQUM1SCxPQUFPLENBQUMsVUFBQXdPLE1BQUEsRUFBa0I7Y0FBQSxJQUFoQi9tQixHQUFHLEdBQUErbUIsTUFBQTtnQkFBRTdxQixLQUFLLEdBQUE2cUIsTUFBQTtjQUNyQyxJQUFNcHFCLENBQUMsR0FBR3FELEdBQUcsQ0FBQzZpQixLQUFLLENBQUMsc0JBQXNCLENBQUM7Y0FDM0MsSUFBSWxtQixDQUFDLElBQUlzcEIsVUFBVSxDQUFDZSxHQUFHLENBQUNybkIsTUFBTSxDQUFDaEQsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUMsSUFBSWdELE1BQU0sQ0FBQ3pELEtBQUssQ0FBQyxFQUFFO2dCQUN0RGdxQix1QkFBdUIsQ0FBQ3hYLElBQUksQ0FBQztrQkFBRWlZLGNBQWMsRUFBRWhuQixNQUFNLENBQUNoRCxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7a0JBQUVpcUIsYUFBYSxFQUFFam5CLE1BQU0sQ0FBQ3pELEtBQUs7Z0JBQUUsQ0FBQyxDQUFDO2NBQzlGO1lBQ0YsQ0FBQyxDQUFDOztZQUVGO1lBQ01pcUIsc0JBQXNCLEdBQUcsQ0FBQyxDQUFDO1lBQzNCQyxVQUFVLEdBQUcsRUFBRTtZQUVyQlAsV0FBVyxDQUFDdE4sT0FBTyxDQUFDLFVBQUN1QixNQUFNLEVBQUs7Y0FDOUIsSUFBTTJELE1BQU0sR0FBRzNELE1BQU0sQ0FBQzJELE1BQU0sS0FBSzNELE1BQU0sQ0FBQzVkLEtBQUssR0FBRyxDQUFDO2dCQUFFMmQsRUFBRSxFQUFFQyxNQUFNLENBQUM1ZDtjQUFNLENBQUMsQ0FBQyxHQUFHLEVBQUUsQ0FBQztjQUM1RSxJQUFNK3FCLFNBQVMsR0FBR2hCLFVBQVUsQ0FBQ2UsR0FBRyxDQUFDbE4sTUFBTSxDQUFDRCxFQUFFLENBQUM7Y0FDM0MsSUFBTXFOLGFBQWEsR0FBR0QsU0FBUyxHQUFHZix1QkFBdUIsQ0FBQzlqQixNQUFNLENBQUMsVUFBQStrQixNQUFBO2dCQUFBLElBQUdSLGNBQWMsR0FBQVEsTUFBQSxDQUFkUixjQUFjO2dCQUFBLE9BQU9BLGNBQWMsS0FBSzdNLE1BQU0sQ0FBQ0QsRUFBRTtjQUFBLEVBQUMsR0FBRyxFQUFFO2NBRTNILElBQUlvTixTQUFTLElBQUl4SixNQUFNLENBQUM1aEIsTUFBTSxHQUFHLENBQUMsRUFBRTtnQkFDbENzcUIsc0JBQXNCLENBQUNyTSxNQUFNLENBQUNELEVBQUUsQ0FBQyxHQUFHa00sTUFBTSxDQUFDbHFCLE1BQU07Z0JBQ2pEa3FCLE1BQU0sQ0FBQ3JYLElBQUksSUFBQVcsTUFBQSxDQUFLNlgsYUFBYSxHQUFFO2tCQUFFUCxjQUFjLEVBQUU3TSxNQUFNLENBQUNELEVBQUU7a0JBQUUrTSxhQUFhLEVBQUVuSixNQUFNLENBQUMsQ0FBQyxDQUFDLENBQUM1RDtnQkFBRyxDQUFDLEVBQUMsQ0FBQztnQkFDM0ZtTSxVQUFVLENBQUN0WCxJQUFJLENBQUMsSUFBSSxDQUFDO2NBQ3ZCO2NBRUErTyxNQUFNLENBQUNsRixPQUFPLENBQUMsVUFBQ3JjLEtBQUssRUFBSztnQkFDeEJrcUIsVUFBVSxDQUFDMVgsSUFBSSxDQUFDO2tCQUNkMFksS0FBSyxLQUFBL1gsTUFBQSxDQUFNeVcsc0JBQXNCLEVBQUtvQixhQUFhLEdBQUU7b0JBQUVQLGNBQWMsRUFBRTdNLE1BQU0sQ0FBQ0QsRUFBRTtvQkFBRStNLGFBQWEsRUFBRTFxQixLQUFLLENBQUMyZDtrQkFBRyxDQUFDLEVBQUM7a0JBQzVHd04sSUFBSSxFQUFFO29CQUFFMUosUUFBUSxFQUFFN0QsTUFBTSxDQUFDRCxFQUFFO29CQUFFK0QsT0FBTyxFQUFFMWhCLEtBQUssQ0FBQzJkO2tCQUFHO2dCQUNqRCxDQUFDLENBQUM7Y0FDSixDQUFDLENBQUM7WUFDSixDQUFDLENBQUM7WUFFRnVNLFVBQVUsQ0FBQzdOLE9BQU8sQ0FBQyxVQUFBK08sTUFBQSxFQUFxQjtjQUFBLElBQWxCRixLQUFLLEdBQUFFLE1BQUEsQ0FBTEYsS0FBSztnQkFBRUMsSUFBSSxHQUFBQyxNQUFBLENBQUpELElBQUk7Y0FDL0J0QixNQUFNLENBQUNyWCxJQUFJLENBQUMwWSxLQUFLLENBQUM7Y0FDbEJwQixVQUFVLENBQUN0WCxJQUFJLENBQUMyWSxJQUFJLENBQUM7WUFDdkIsQ0FBQyxDQUFDO1lBQUNaLFNBQUEsQ0FBQWhzQixDQUFBO1lBQUEsT0FFb0IsSUFBSSxDQUFDOHNCLHNCQUFzQixDQUFDeEIsTUFBTSxDQUFDO1VBQUE7WUFBcERNLFFBQVEsR0FBQUksU0FBQSxDQUFBaHJCLENBQUE7WUFDUjZxQixJQUFJLEdBQUdELFFBQVEsQ0FBQyxDQUFDLENBQUM7WUFDbEJFLGdCQUFnQixHQUFHLENBQUMsQ0FBQztZQUMzQnJyQixNQUFNLENBQUNpbEIsT0FBTyxDQUFDZ0csc0JBQXNCLENBQUMsQ0FBQzVOLE9BQU8sQ0FBQyxVQUFBaVAsTUFBQSxFQUF1QjtjQUFBLElBQXJCN0osUUFBUSxHQUFBNkosTUFBQTtnQkFBRWxhLEtBQUssR0FBQWthLE1BQUE7Y0FDOURqQixnQkFBZ0IsQ0FBQzVJLFFBQVEsQ0FBQyxHQUFHMEksUUFBUSxDQUFDL1ksS0FBSyxDQUFDO1lBQzlDLENBQUMsQ0FBQztZQUNJa1osVUFBVSxHQUFHSCxRQUFRLENBQUN6a0IsR0FBRyxDQUFDLFVBQUMrSSxPQUFPLEVBQUU5UCxDQUFDO2NBQUEsT0FBTW1yQixVQUFVLENBQUNuckIsQ0FBQyxDQUFDLEdBQUFLLE1BQUEsQ0FBQTBtQixNQUFBLEtBQVFvRSxVQUFVLENBQUNuckIsQ0FBQyxDQUFDLEVBQUs4UCxPQUFPLElBQUssSUFBSTtZQUFBLENBQUMsQ0FBQyxDQUFDdkksTUFBTSxDQUFDcWxCLE9BQU8sQ0FBQztZQUUxSGpCLFVBQVUsQ0FBQ2pPLE9BQU8sQ0FBQyxVQUFDbVAsU0FBUyxFQUFLO2NBQ2hDO2NBQ0EsSUFBTUMsSUFBSSxHQUFHcEIsZ0JBQWdCLENBQUNtQixTQUFTLENBQUMvSixRQUFRLENBQUMsSUFBSTJJLElBQUk7Y0FFekQsSUFBSW9CLFNBQVMsQ0FBQ0UsYUFBYSxFQUFFO2dCQUFBLElBQUFDLHFCQUFBLEVBQUFDLG1CQUFBLEVBQUFDLHNCQUFBLEVBQUFDLG9CQUFBO2dCQUMzQjtnQkFDQTtnQkFDQSxJQUFJQyxtQkFBbUIsR0FDckIsRUFBQUoscUJBQUEsR0FBQUgsU0FBUyxDQUFDRSxhQUFhLHFCQUF2QkMscUJBQUEsQ0FBeUJwTixLQUFLLENBQUN2ZSxLQUFLLE1BQUE0ckIsbUJBQUEsR0FBR0gsSUFBSSxDQUFDQyxhQUFhLHFCQUFsQkUsbUJBQUEsQ0FBb0JyTixLQUFLLENBQUN2ZSxLQUFLLEtBQ3RFLEVBQUE2ckIsc0JBQUEsR0FBQUwsU0FBUyxDQUFDRSxhQUFhLHFCQUF2Qkcsc0JBQUEsQ0FBeUJHLFNBQVMsQ0FBQ2hzQixLQUFLLE1BQUE4ckIsb0JBQUEsR0FBR0wsSUFBSSxDQUFDQyxhQUFhLHFCQUFsQkksb0JBQUEsQ0FBb0JFLFNBQVMsQ0FBQ2hzQixLQUFLO2dCQUM5RTtnQkFDQSxJQUFJOztnQkFFTjtnQkFDQSxJQUFJK3JCLG1CQUFtQixJQUFJUCxTQUFTLENBQUNFLGFBQWEsQ0FBQ25OLEtBQUssQ0FBQ3ZlLEtBQUssR0FBR3lyQixJQUFJLENBQUNDLGFBQWEsQ0FBQ25OLEtBQUssQ0FBQ3ZlLEtBQUssRUFBRTtrQkFDL0YrckIsbUJBQW1CLEdBQUcsSUFBSTtnQkFDNUI7O2dCQUVBO2dCQUNBUCxTQUFTLENBQUNTLHFCQUFxQixHQUFHO2tCQUNoQ0QsU0FBUyxFQUFBaHRCLE1BQUEsQ0FBQTBtQixNQUFBLEtBQ0o4RixTQUFTLENBQUNFLGFBQWEsQ0FBQ00sU0FBUztvQkFDcENoc0IsS0FBSyxFQUFFd3JCLFNBQVMsQ0FBQ0UsYUFBYSxDQUFDTSxTQUFTLENBQUNoc0IsS0FBSyxHQUFHeXJCLElBQUksQ0FBQ0MsYUFBYSxDQUFDTSxTQUFTLENBQUNoc0I7a0JBQUssRUFDcEY7a0JBQ0R1ZSxLQUFLLEVBQUF2ZixNQUFBLENBQUEwbUIsTUFBQSxLQUNBOEYsU0FBUyxDQUFDRSxhQUFhLENBQUNuTixLQUFLO29CQUNoQ3ZlLEtBQUssRUFBRXdyQixTQUFTLENBQUNFLGFBQWEsQ0FBQ25OLEtBQUssQ0FBQ3ZlLEtBQUssR0FBR3lyQixJQUFJLENBQUNDLGFBQWEsQ0FBQ25OLEtBQUssQ0FBQ3ZlO2tCQUFLLEVBQzVFO2tCQUNEa3NCLGlCQUFpQixFQUFFSDtnQkFDckIsQ0FBQztjQUNIO2NBRUEsSUFBSVAsU0FBUyxDQUFDVyxnQkFBZ0IsRUFBRTtnQkFBQSxJQUFBQyxzQkFBQSxFQUFBQyxxQkFBQSxFQUFBQyxzQkFBQSxFQUFBQyxzQkFBQTtnQkFDOUI7Z0JBQ0E7Z0JBQ0EsSUFBSUMsc0JBQXNCLEdBQ3hCLEVBQUFKLHNCQUFBLEdBQUFaLFNBQVMsQ0FBQ1csZ0JBQWdCLHFCQUExQkMsc0JBQUEsQ0FBNEI3TixLQUFLLENBQUN2ZSxLQUFLLE1BQUFxc0IscUJBQUEsR0FBR1osSUFBSSxDQUFDVSxnQkFBZ0IscUJBQXJCRSxxQkFBQSxDQUF1QjlOLEtBQUssQ0FBQ3ZlLEtBQUssS0FDNUUsRUFBQXNzQixzQkFBQSxHQUFBZCxTQUFTLENBQUNXLGdCQUFnQixxQkFBMUJHLHNCQUFBLENBQTRCTixTQUFTLENBQUNoc0IsS0FBSyxNQUFBdXNCLHNCQUFBLEdBQUdkLElBQUksQ0FBQ1UsZ0JBQWdCLHFCQUFyQkksc0JBQUEsQ0FBdUJQLFNBQVMsQ0FBQ2hzQixLQUFLO2dCQUNwRjtnQkFDQSxJQUFJOztnQkFFTjtnQkFDQSxJQUFJd3NCLHNCQUFzQixJQUFJaEIsU0FBUyxDQUFDVyxnQkFBZ0IsQ0FBQzVOLEtBQUssQ0FBQ3ZlLEtBQUssR0FBR3lyQixJQUFJLENBQUNVLGdCQUFnQixDQUFDNU4sS0FBSyxDQUFDdmUsS0FBSyxFQUFFO2tCQUN4R3dzQixzQkFBc0IsR0FBRyxJQUFJO2dCQUMvQjs7Z0JBRUE7Z0JBQ0FoQixTQUFTLENBQUNpQix3QkFBd0IsR0FBRztrQkFDbkNULFNBQVMsRUFBQWh0QixNQUFBLENBQUEwbUIsTUFBQSxLQUNKOEYsU0FBUyxDQUFDVyxnQkFBZ0IsQ0FBQ0gsU0FBUztvQkFDdkNoc0IsS0FBSyxFQUFFd3JCLFNBQVMsQ0FBQ1csZ0JBQWdCLENBQUNILFNBQVMsQ0FBQ2hzQixLQUFLLEdBQUd5ckIsSUFBSSxDQUFDVSxnQkFBZ0IsQ0FBQ0gsU0FBUyxDQUFDaHNCO2tCQUFLLEVBQzFGO2tCQUNEdWUsS0FBSyxFQUFBdmYsTUFBQSxDQUFBMG1CLE1BQUEsS0FDQThGLFNBQVMsQ0FBQ1csZ0JBQWdCLENBQUM1TixLQUFLO29CQUNuQ3ZlLEtBQUssRUFBRXdyQixTQUFTLENBQUNXLGdCQUFnQixDQUFDNU4sS0FBSyxDQUFDdmUsS0FBSyxHQUFHeXJCLElBQUksQ0FBQ1UsZ0JBQWdCLENBQUM1TixLQUFLLENBQUN2ZTtrQkFBSyxFQUNsRjtrQkFDRGtzQixpQkFBaUIsRUFBRU07Z0JBQ3JCLENBQUM7Y0FDSDtZQUNGLENBQUMsQ0FBQztZQUVGLElBQUksQ0FBQ3ZZLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLDhDQUE4QyxFQUFFb1csVUFBVSxDQUFDO1lBQUMsT0FBQUMsU0FBQSxDQUFBL3FCLENBQUEsS0FDckU0cUIsSUFBSSxFQUFBalgsTUFBQSxDQUFLbVgsVUFBVTtRQUFBO01BQUEsR0FBQVosUUFBQTtJQUFBLENBQzVCO0lBQUEsU0F4SUtGLGlCQUFpQkEsQ0FBQWtELEdBQUEsRUFBQUMsR0FBQTtNQUFBLE9BQUFsRCxrQkFBQSxDQUFBbm9CLEtBQUEsT0FBQUQsU0FBQTtJQUFBO0lBQUEsT0FBakJtb0IsaUJBQWlCO0VBQUE7RUEwSXZCO0FBQ0Y7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0VBTkU7RUFBQWhuQixNQUFBLENBT01vcUIsZ0JBQWdCO0VBQUE7RUFBQTtJQUFBLElBQUFDLGlCQUFBLEdBQUF6ckIsaUJBQUEsY0FBQWIsWUFBQSxHQUFBRSxDQUFBLENBQXRCLFNBQUFxc0IsU0FBdUJDLGNBQWM7TUFBQSxJQUFBQyxxQkFBQSxFQUFBdmUsT0FBQTtNQUFBLE9BQUFsTyxZQUFBLEdBQUFDLENBQUEsV0FBQXlzQixTQUFBO1FBQUEsa0JBQUFBLFNBQUEsQ0FBQTF1QixDQUFBO1VBQUE7WUFBQTB1QixTQUFBLENBQUExdUIsQ0FBQTtZQUFBLE9BQ1gsSUFBSSxDQUFDOHNCLHNCQUFzQixDQUFDLENBQUMwQixjQUFjLENBQUMsQ0FBQztVQUFBO1lBQUFDLHFCQUFBLEdBQUFDLFNBQUEsQ0FBQTF0QixDQUFBO1lBQTlEa1AsT0FBTyxHQUFBdWUscUJBQUE7WUFBQSxPQUFBQyxTQUFBLENBQUF6dEIsQ0FBQSxJQUNQaVAsT0FBTztRQUFBO01BQUEsR0FBQXFlLFFBQUE7SUFBQSxDQUNmO0lBQUEsU0FIS0YsZ0JBQWdCQSxDQUFBTSxHQUFBO01BQUEsT0FBQUwsaUJBQUEsQ0FBQXZyQixLQUFBLE9BQUFELFNBQUE7SUFBQTtJQUFBLE9BQWhCdXJCLGdCQUFnQjtFQUFBO0VBS3RCO0FBQ0Y7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7RUFWRTtFQUFBcHFCLE1BQUEsQ0FXTTZvQixzQkFBc0I7RUFBQTtFQUFBO0lBQUEsSUFBQThCLHVCQUFBLEdBQUEvckIsaUJBQUEsY0FBQWIsWUFBQSxHQUFBRSxDQUFBLENBQTVCLFNBQUEyc0IsU0FBNkJ2RCxNQUFNO01BQUEsSUFBQXdELE9BQUE7TUFBQSxJQUFBQyxnQkFBQSxFQUFBQyxTQUFBLEVBQUFDLGVBQUEsRUFBQUMsTUFBQSxFQUFBOXVCLENBQUE7TUFBQSxPQUFBNEIsWUFBQSxHQUFBQyxDQUFBLFdBQUFrdEIsU0FBQTtRQUFBLGtCQUFBQSxTQUFBLENBQUFudkIsQ0FBQTtVQUFBO1lBQzNCK3VCLGdCQUFnQixHQUFHLENBQUM7WUFDcEJDLFNBQVMsR0FBRzFELE1BQU0sQ0FBQ25rQixHQUFHLENBQUMsVUFBQ3dsQixLQUFLO2NBQUEsb0JBQWdCbGQsSUFBSSxDQUFDQyxTQUFTLENBQUNpZCxLQUFLLENBQUM7WUFBQSxDQUFFLENBQUM7WUFDckVzQyxlQUFlLEdBQUdELFNBQVMsQ0FBQzduQixHQUFHLENBQUMsVUFBQzVCLEdBQUcsRUFBRXNOLEtBQUs7Y0FBQSxPQUFNaWMsT0FBSSxDQUFDcloscUJBQXFCLENBQUNsUSxHQUFHLENBQUMsR0FBRyxJQUFJLEdBQUdzTixLQUFLO1lBQUEsQ0FBQyxDQUFDLENBQUNsTCxNQUFNLENBQUMsVUFBQ2tMLEtBQUs7Y0FBQSxPQUFLQSxLQUFLLEtBQUssSUFBSTtZQUFBLEVBQUM7WUFFbklxYyxNQUFNLEdBQUcsRUFBRTtZQUNqQixLQUFTOXVCLENBQUMsR0FBRyxDQUFDLEVBQUVBLENBQUMsR0FBRzZ1QixlQUFlLENBQUM3dEIsTUFBTSxFQUFFaEIsQ0FBQyxJQUFJMnVCLGdCQUFnQixFQUFFO2NBQ2pFRyxNQUFNLENBQUNqYixJQUFJLENBQUNnYixlQUFlLENBQUN4YyxLQUFLLENBQUNyUyxDQUFDLEVBQUVBLENBQUMsR0FBRzJ1QixnQkFBZ0IsQ0FBQyxDQUFDO1lBQzdEO1lBQUNJLFNBQUEsQ0FBQW52QixDQUFBO1lBQUEsT0FFSytTLHVCQUF1QixDQUMzQm1jLE1BQU0sQ0FBQy9uQixHQUFHLENBQUMsVUFBQ2lvQixZQUFZO2NBQUEsb0JBQUF2c0IsaUJBQUEsY0FBQWIsWUFBQSxHQUFBRSxDQUFBLENBQUssU0FBQW10QixTQUFBO2dCQUFBLElBQUFDLFlBQUEsRUFBQUMsV0FBQSxFQUFBM2YsU0FBQSxFQUFBUixJQUFBLEVBQUFvZ0IsR0FBQTtnQkFBQSxPQUFBeHRCLFlBQUEsR0FBQUMsQ0FBQSxXQUFBd3RCLFNBQUE7a0JBQUEsa0JBQUFBLFNBQUEsQ0FBQTV1QixDQUFBLEdBQUE0dUIsU0FBQSxDQUFBenZCLENBQUE7b0JBQUE7c0JBQ3JCc3ZCLFlBQVksR0FBR0YsWUFBWSxDQUFDam9CLEdBQUcsQ0FBQyxVQUFDL0csQ0FBQzt3QkFBQSwyQkFBdUJBLENBQUM7c0JBQUEsQ0FBb0IsQ0FBQyxDQUFDMmEsSUFBSSxDQUFDLElBQUksQ0FBQztzQkFDMUZ3VSxXQUFXLEdBQUdILFlBQVksQ0FDN0Jqb0IsR0FBRyxDQUNGLFVBQUMvRyxDQUFDO3dCQUFBLCtCQUNLQSxDQUFDLHVFQUFrRUEsQ0FBQztzQkFBQSxDQVM3RSxDQUFDLENBQ0EyYSxJQUFJLENBQUMsSUFBSSxDQUFDO3NCQUVQbkwsU0FBUyxHQUFHO3dCQUNoQjNELFNBQVMsRUFBRTZpQixPQUFJLENBQUM3aUIsU0FBUzt3QkFDekIyZSxZQUFZLEVBQUVrRSxPQUFJLENBQUM3VixPQUFPLENBQUM0UjtzQkFDN0IsQ0FBQztzQkFDRHVFLFlBQVksQ0FBQ3RSLE9BQU8sQ0FBQyxVQUFDMWQsQ0FBQyxFQUFLO3dCQUMxQndQLFNBQVMsb0JBQWtCeFAsQ0FBQyxDQUFHLEdBQUdrckIsTUFBTSxDQUFDbHJCLENBQUMsQ0FBQztzQkFDN0MsQ0FBQyxDQUFDO3NCQUFDcXZCLFNBQUEsQ0FBQTV1QixDQUFBO3NCQUFBNHVCLFNBQUEsQ0FBQXp2QixDQUFBO3NCQUFBLE9BR2tCK0QsQ0FBQyxDQUFDd0wsSUFBSSxDQUFDO3dCQUN4QjdCLEdBQUcsRUFBRSxVQUFVO3dCQUNmOEIsTUFBTSxFQUFFLE1BQU07d0JBQ2R3SyxXQUFXLEVBQUUsa0JBQWtCO3dCQUMvQm5LLE9BQU8sRUFBRTswQkFDUCxjQUFjLEVBQUUsa0JBQWtCOzBCQUNsQ0MsYUFBYSxjQUFZZ2YsT0FBSSxDQUFDN1YsT0FBTyxDQUFDL007d0JBQ3hDLENBQUM7d0JBQ0Q2RCxTQUFTLEVBQUU7MEJBQ1RDLGVBQWUsRUFBRTt3QkFDbkIsQ0FBQzt3QkFDRHBMLElBQUksRUFBRTZLLElBQUksQ0FBQ0MsU0FBUyxDQUFDOzBCQUNuQkMsS0FBSyw0RkFDa0UyZixZQUFZLHlGQUUzREMsV0FBVyx1dkJBa0J4QjswQkFDWDNmLFNBQVMsRUFBVEE7d0JBQ0YsQ0FBQztzQkFDSCxDQUFDLENBQUM7b0JBQUE7c0JBcENJUixJQUFJLEdBQUFxZ0IsU0FBQSxDQUFBenVCLENBQUE7c0JBc0NWb3VCLFlBQVksQ0FBQ3RSLE9BQU8sQ0FBQyxVQUFDMWQsQ0FBQyxFQUFLO3dCQUFBLElBQUFzdkIsVUFBQTt3QkFDMUIsSUFBTTViLE1BQU0sSUFBQTRiLFVBQUEsR0FBR3RnQixJQUFJLENBQUN4SyxJQUFJLGNBQUE4cUIsVUFBQSxHQUFUQSxVQUFBLENBQVd6ZixJQUFJLHFCQUFmeWYsVUFBQSxPQUFzQnR2QixDQUFDLENBQUc7d0JBQ3pDMHVCLE9BQUksQ0FBQ3JaLHFCQUFxQixDQUFDdVosU0FBUyxDQUFDNXVCLENBQUMsQ0FBQyxDQUFDLEdBQUcwVCxNQUFNO3NCQUNuRCxDQUFDLENBQUM7c0JBQUMyYixTQUFBLENBQUF6dkIsQ0FBQTtzQkFBQTtvQkFBQTtzQkFBQXl2QixTQUFBLENBQUE1dUIsQ0FBQTtzQkFBQTJ1QixHQUFBLEdBQUFDLFNBQUEsQ0FBQXp1QixDQUFBO3NCQUVIO3NCQUNBO3NCQUNBOHRCLE9BQUksQ0FBQ3BaLE9BQU8sQ0FBQ0MsR0FBRyxDQUFDLHdEQUF3RCxFQUFBNlosR0FBSyxDQUFDO29CQUFDO3NCQUFBLE9BQUFDLFNBQUEsQ0FBQXh1QixDQUFBO2tCQUFBO2dCQUFBLEdBQUFvdUIsUUFBQTtjQUFBLENBRW5GO1lBQUEsRUFBQyxFQUNGLENBQ0YsQ0FBQztVQUFBO1lBQUEsT0FBQUYsU0FBQSxDQUFBbHVCLENBQUEsSUFFTSt0QixTQUFTLENBQUM3bkIsR0FBRyxDQUFDLFVBQUM1QixHQUFHO2NBQUEsT0FBS3VwQixPQUFJLENBQUNyWixxQkFBcUIsQ0FBQ2xRLEdBQUcsQ0FBQztZQUFBLEVBQUM7UUFBQTtNQUFBLEdBQUFzcEIsUUFBQTtJQUFBLENBQy9EO0lBQUEsU0F6RksvQixzQkFBc0JBLENBQUE2QyxHQUFBO01BQUEsT0FBQWYsdUJBQUEsQ0FBQTdyQixLQUFBLE9BQUFELFNBQUE7SUFBQTtJQUFBLE9BQXRCZ3FCLHNCQUFzQjtFQUFBO0VBMkY1QjtBQUNGO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7RUFSRTtFQUFBN29CLE1BQUEsQ0FTQXViLGtCQUFrQixHQUFsQixTQUFBQSxrQkFBa0JBLENBQUNYLHNCQUFzQixFQUFFOEYsb0JBQW9CLEVBQUV4RixRQUFRLEVBQUUrRixlQUFlLEVBQUVuRyxhQUFhLEVBQUU7SUFBQSxJQUFBNlEsT0FBQTtJQUN6RztJQUNBbnZCLE1BQU0sQ0FBQ2lsQixPQUFPLENBQUN2RyxRQUFRLENBQUMsQ0FBQ3JCLE9BQU8sQ0FBQyxVQUFBK1IsTUFBQSxFQUE0QztNQUFBLElBQTFDM00sUUFBUSxHQUFBMk0sTUFBQTtRQUFBQyxPQUFBLEdBQUFELE1BQUE7UUFBSWxHLE9BQU8sR0FBQW1HLE9BQUEsQ0FBUG5HLE9BQU87UUFBRUMsYUFBYSxHQUFBa0csT0FBQSxDQUFibEcsYUFBYTtNQUNuRSxJQUFJLENBQUM3SyxhQUFhLENBQUM5VSxRQUFRLENBQUMvRSxNQUFNLENBQUNnZSxRQUFRLENBQUMsQ0FBQyxFQUFFO01BRS9DLElBQU0rRSxPQUFPLEdBQUdwSixzQkFBc0IsQ0FBQ3phLElBQUksbUNBQWdDOGUsUUFBUSxRQUFJLENBQUM7TUFFeEYsSUFBSXlHLE9BQU8sRUFBRTtRQUNYLElBQU1wRSxRQUFRLEdBQUd4aEIsQ0FBQyxDQUFDNnJCLE9BQUksQ0FBQzdhLHFCQUFxQixDQUFDOUMsT0FBTyxDQUFDLGFBQWEsRUFBRTBYLE9BQU8sQ0FBQyxDQUFDLENBQUNsakIsSUFBSSxDQUFDLHNDQUFzQyxFQUFFeWMsUUFBUSxDQUFDO1FBRXJJK0UsT0FBTyxDQUFDN2pCLElBQUksOENBQTJDOGUsUUFBUSxRQUFJLENBQUMsQ0FBQy9jLE1BQU0sQ0FBQyxDQUFDO1FBQzdFd2Usb0JBQW9CLENBQUN2Z0IsSUFBSSw4Q0FBMkM4ZSxRQUFRLFFBQUksQ0FBQyxDQUFDL2MsTUFBTSxDQUFDLENBQUM7UUFFMUYsSUFBTTRwQixNQUFNLEdBQUc5SCxPQUFPLENBQUM3akIsSUFBSSxDQUFDLE9BQU8sQ0FBQyxDQUFDb0ssS0FBSyxDQUFDLENBQUM7UUFFNUMsSUFBSXVoQixNQUFNLENBQUMzdUIsTUFBTSxHQUFHLENBQUMsRUFBRTtVQUNyQjJ1QixNQUFNLENBQUNDLEtBQUssQ0FBQ3pLLFFBQVEsQ0FBQztRQUN4QixDQUFDLE1BQU07VUFDTDBDLE9BQU8sQ0FBQ2dJLE9BQU8sQ0FBQzFLLFFBQVEsQ0FBQztRQUMzQjtNQUNGO01BRUE5a0IsTUFBTSxDQUFDaWxCLE9BQU8sQ0FBQ2tFLGFBQWEsQ0FBQyxDQUFDOUwsT0FBTyxDQUFDLFVBQUFvUyxNQUFBLEVBQTZCO1FBQUEsSUFBM0IvTSxPQUFPLEdBQUErTSxNQUFBO1VBQUVDLFlBQVksR0FBQUQsTUFBQTtRQUMzRCxJQUFNRSxNQUFNLEdBQUduSSxPQUFPLENBQUM3akIsSUFBSSxzQ0FBbUMrZSxPQUFPLFFBQUksQ0FBQyxDQUFDM1UsS0FBSyxDQUFDLENBQUM7UUFDbEYsSUFBTStXLFFBQVEsR0FBR3hoQixDQUFDLENBQUM2ckIsT0FBSSxDQUFDNWEsMEJBQTBCLENBQUMvQyxPQUFPLENBQUMsYUFBYSxFQUFFa2UsWUFBWSxDQUFDLENBQUMsQ0FBQzFwQixJQUFJLENBQUMsc0NBQXNDLEVBQUt5YyxRQUFRLFNBQUlDLE9BQVMsQ0FBQztRQUUvSjhFLE9BQU8sQ0FBQzdqQixJQUFJLDhDQUEyQzhlLFFBQVEsU0FBSUMsT0FBTyxRQUFJLENBQUMsQ0FBQ2hkLE1BQU0sQ0FBQyxDQUFDO1FBQ3hGLElBQUlpcUIsTUFBTSxDQUFDNXFCLEVBQUUsQ0FBQyxRQUFRLENBQUMsRUFBRTtVQUN2QixJQUFJNHFCLE1BQU0sQ0FBQzVxQixFQUFFLENBQUMsV0FBVyxDQUFDLEVBQUU7WUFDMUJ5aUIsT0FBTyxDQUFDN2pCLElBQUksQ0FBQyxRQUFRLENBQUMsQ0FBQ29LLEtBQUssQ0FBQyxDQUFDLENBQUN3aEIsS0FBSyxDQUFDekssUUFBUSxDQUFDO1VBQ2hEO1FBQ0YsQ0FBQyxNQUFNO1VBQ0w2SyxNQUFNLENBQUNKLEtBQUssQ0FBQ3pLLFFBQVEsQ0FBQztRQUN4QjtNQUNGLENBQUMsQ0FBQztJQUNKLENBQUMsQ0FBQzs7SUFFRjtJQUNBO0lBQ0EsSUFBSXhHLGFBQWEsQ0FBQzNkLE1BQU0sS0FBSyxDQUFDLEVBQUU7TUFDOUIsSUFBTW1rQixRQUFRLEdBQUcxRyxzQkFBc0IsQ0FBQ3phLElBQUksOENBQTJDMmEsYUFBYSxDQUFDLENBQUMsQ0FBQyxRQUFJLENBQUM7TUFDNUc0RixvQkFBb0IsQ0FBQ2QsTUFBTSxDQUFDMEIsUUFBUSxDQUFDO0lBQ3ZDOztJQUVBO0lBQ0E5a0IsTUFBTSxDQUFDaWxCLE9BQU8sQ0FBQ1IsZUFBZSxDQUFDLENBQzVCdmQsTUFBTSxDQUFDLFVBQUEwb0IsTUFBQTtNQUFBLElBQUVuTixRQUFRLEdBQUFtTixNQUFBO01BQUEsT0FBTXRSLGFBQWEsQ0FBQzlVLFFBQVEsQ0FBQy9FLE1BQU0sQ0FBQ2dlLFFBQVEsQ0FBQyxDQUFDO0lBQUEsRUFBQyxDQUNoRXBGLE9BQU8sQ0FBQyxVQUFBd1MsTUFBQSxFQUFzQztNQUFBLElBQXBDcE4sUUFBUSxHQUFBb04sTUFBQTtRQUFFckosb0JBQW9CLEdBQUFxSixNQUFBO01BQ3ZDLElBQU1ySSxPQUFPLEdBQUdwSixzQkFBc0IsQ0FBQ3phLElBQUksbUNBQWdDOGUsUUFBUSxRQUFJLENBQUM7TUFFeEZ6aUIsTUFBTSxDQUFDaWxCLE9BQU8sQ0FBQ3VCLG9CQUFvQixDQUFDLENBQUNuSixPQUFPLENBQUMsVUFBQXlTLE1BQUEsRUFBb0M7UUFBQSxJQUFsQ3BOLE9BQU8sR0FBQW9OLE1BQUE7VUFBRUMsbUJBQW1CLEdBQUFELE1BQUE7UUFDekUsSUFBTUgsTUFBTSxHQUFHbkksT0FBTyxDQUFDN2pCLElBQUksc0NBQW1DK2UsT0FBTyxRQUFJLENBQUM7UUFDMUUsSUFBTXNOLGVBQWUsR0FBRzFzQixDQUFDLENBQUM2ckIsT0FBSSxDQUFDM2EsaUNBQWlDLENBQUNoRCxPQUFPLENBQUMsYUFBYSxFQUFFdWUsbUJBQW1CLENBQUMsQ0FBQyxDQUFDL3BCLElBQUksQ0FBQyw4Q0FBOEMsRUFBS3ljLFFBQVEsU0FBSUMsT0FBUyxDQUFDO1FBRTVMaU4sTUFBTSxDQUFDaHNCLElBQUksc0RBQW1EOGUsUUFBUSxTQUFJQyxPQUFPLFFBQUksQ0FBQyxDQUFDaGQsTUFBTSxDQUFDLENBQUM7UUFDL0ZpcUIsTUFBTSxDQUFDdk0sTUFBTSxDQUFDNE0sZUFBZSxDQUFDO01BQ2hDLENBQUMsQ0FBQztJQUNKLENBQUMsQ0FBQztFQUNOLENBQUM7RUFBQXhzQixNQUFBLENBRURzYixxQkFBcUIsR0FBckIsU0FBQUEscUJBQXFCQSxDQUFDRixNQUFNLEVBQUU7SUFBQSxJQUFBcVIsT0FBQTtJQUM1QjtJQUNBLElBQU1DLGNBQWMsR0FBRyxzSUFBc0k7SUFDN0osSUFBTUMsb0JBQW9CLEdBQUc7TUFDM0IsOEJBQThCLEVBQUU7UUFDOUJqSCxPQUFPLEVBQ0w7TUFDSixDQUFDO01BQ0Qsd0NBQXdDLEVBQUU7UUFBRUEsT0FBTyxFQUFFO01BQXNGLENBQUM7TUFDNUksbUJBQW1CLEVBQUU7UUFDbkJBLE9BQU8sRUFBRSxxRkFBcUY7UUFDOUZDLGFBQWEsRUFBRTtVQUNiLHlCQUF5QixFQUFFLG1EQUFtRDtVQUM5RSwwQkFBMEIsRUFBRTtRQUM5QjtNQUNGLENBQUM7TUFDRGlILE9BQU8sRUFBRTtRQUFFbEgsT0FBTyxFQUFFZ0g7TUFBZSxDQUFDO01BQ3BDRyxTQUFTLEVBQUU7UUFBRW5ILE9BQU8sRUFBRWdIO01BQWUsQ0FBQztNQUN0QyxlQUFlLEVBQUU7UUFBRWhILE9BQU8sRUFBRWdIO01BQWUsQ0FBQztNQUM1Qyw0QkFBNEIsRUFBRTtRQUM1QmhILE9BQU8sRUFDTDtNQUNKLENBQUM7TUFDRG9ILGNBQWMsRUFBRTtRQUFFcEgsT0FBTyxFQUFFO01BQW1HO0lBQ2hJLENBQUM7SUFFRCxJQUFNcUgsVUFBVSxHQUFHdndCLE1BQU0sQ0FBQ3d3QixJQUFJLENBQUNMLG9CQUFvQixDQUFDLENBQUN4c0IsSUFBSSxDQUFDLFVBQUN5QyxJQUFJO01BQUEsT0FBS3NMLGlCQUFpQixDQUFDa04sTUFBTSxDQUFDMEQsWUFBWSxFQUFFbGMsSUFBSSxDQUFDO0lBQUEsRUFBQztJQUNqSCxJQUFNcXFCLE1BQU0sR0FBR04sb0JBQW9CLENBQUNJLFVBQVUsQ0FBQztJQUMvQyxJQUFNRyxRQUFRLEdBQUc7TUFBRXhILE9BQU8sRUFBRXVILE1BQU0sb0JBQU5BLE1BQU0sQ0FBRXZILE9BQU87TUFBRUMsYUFBYSxFQUFFLENBQUM7SUFBRSxDQUFDO0lBRWhFLElBQUlzSCxNQUFNLEVBQUU7TUFDVixDQUFDN1IsTUFBTSxDQUFDMkQsTUFBTSxJQUFJLEVBQUUsRUFBRWxGLE9BQU8sQ0FBQyxVQUFBc1QsTUFBQSxFQUFtQjtRQUFBLElBQWhCaFMsRUFBRSxHQUFBZ1MsTUFBQSxDQUFGaFMsRUFBRTtVQUFFNkQsS0FBSyxHQUFBbU8sTUFBQSxDQUFMbk8sS0FBSztRQUN4QyxJQUFNTCxTQUFTLEdBQUduaUIsTUFBTSxDQUFDd3dCLElBQUksQ0FBQ0MsTUFBTSxDQUFDdEgsYUFBYSxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUN4bEIsSUFBSSxDQUFDLFVBQUN5QyxJQUFJO1VBQUEsT0FBS3NMLGlCQUFpQixDQUFDOFEsS0FBSyxFQUFFcGMsSUFBSSxDQUFDO1FBQUEsRUFBQztRQUN4RyxJQUFJK2IsU0FBUyxFQUFFO1VBQ2J1TyxRQUFRLENBQUN2SCxhQUFhLENBQUN4SyxFQUFFLENBQUMsR0FBRzhSLE1BQU0sQ0FBQ3RILGFBQWEsQ0FBQ2hILFNBQVMsQ0FBQztRQUM5RDtNQUNGLENBQUMsQ0FBQztJQUNKO0lBRUEsSUFBSSxDQUFDclMsWUFBWSxDQUFDdU4sT0FBTyxDQUFDLFVBQUM2SSxXQUFXLEVBQUs7TUFDekMsSUFBTXlCLEtBQUssR0FBR3NJLE9BQUksQ0FBQ25ILHVCQUF1QixDQUFDO1FBQUU1QyxXQUFXLEVBQVhBLFdBQVc7UUFBRXRILE1BQU0sRUFBTkE7TUFBTyxDQUFDLENBQUM7TUFDbkUsSUFBSStJLEtBQUssRUFBRTtRQUNUK0ksUUFBUSxDQUFDeEgsT0FBTyxHQUFHdkIsS0FBSyxDQUFDdUIsT0FBTyxJQUFJd0gsUUFBUSxDQUFDeEgsT0FBTztRQUNwRGxwQixNQUFNLENBQUMwbUIsTUFBTSxDQUFDZ0ssUUFBUSxDQUFDdkgsYUFBYSxFQUFFeEIsS0FBSyxDQUFDd0IsYUFBYSxDQUFDO01BQzVEO0lBQ0YsQ0FBQyxDQUFDO0lBRUYsSUFBSXVILFFBQVEsQ0FBQ3hILE9BQU8sSUFBSWxwQixNQUFNLENBQUN3d0IsSUFBSSxDQUFDRSxRQUFRLENBQUN2SCxhQUFhLENBQUMsQ0FBQ3hvQixNQUFNLEVBQUU7TUFDbEUsT0FBTyt2QixRQUFRO0lBQ2pCO0VBQ0YsQ0FBQztFQUFBbHRCLE1BQUEsQ0FFRHlTLDBCQUEwQixHQUExQixTQUFBQSwwQkFBMEJBLENBQUEsRUFBRztJQUFBLElBQUEyYSxPQUFBO0lBQzNCLElBQU0zVCxpQkFBaUIsR0FBRyxJQUFJLENBQUM3UixNQUFNLENBQUN6SCxJQUFJLENBQUMsOEJBQThCLENBQUMsQ0FBQ29LLEtBQUssQ0FBQyxDQUFDO0lBRWxGLElBQUksQ0FBQ2tQLGlCQUFpQixDQUFDdGMsTUFBTSxFQUFFO01BQzdCO0lBQ0Y7SUFFQXNjLGlCQUFpQixDQUNkdFosSUFBSSxDQUFDLHdGQUF3RixDQUFDLENBQzlGdUQsTUFBTSxDQUFDLFVBQUMycEIsTUFBTSxFQUFFblQsRUFBRTtNQUFBLE9BQUssQ0FBQ3BhLENBQUMsQ0FBQ29hLEVBQUUsQ0FBQyxDQUFDbFosT0FBTyxDQUFDLDhCQUE4QixDQUFDLENBQUM3RCxNQUFNO0lBQUEsRUFBQyxDQUM3RStFLE1BQU0sQ0FBQyxDQUFDO0lBRVgsSUFBSSxDQUFDLElBQUksQ0FBQzZRLGNBQWMsQ0FBQzVWLE1BQU0sRUFBRTtNQUMvQjtJQUNGO0lBRUEsSUFBTW13QixTQUFTLEdBQUc3VCxpQkFBaUIsQ0FDaEN0WixJQUFJLENBQUMsNkJBQTZCLENBQUMsQ0FDbkN1RCxNQUFNLENBQUMsVUFBQzJwQixNQUFNLEVBQUVuVCxFQUFFO01BQUEsT0FBSyxDQUFDcGEsQ0FBQyxDQUFDb2EsRUFBRSxDQUFDLENBQUNsWixPQUFPLENBQUMsOEJBQThCLENBQUMsQ0FBQzdELE1BQU07SUFBQSxFQUFDLENBQzdFK0YsR0FBRyxDQUFDLFVBQUNtcUIsTUFBTSxFQUFFblQsRUFBRTtNQUFBLE9BQUtqWixNQUFNLENBQUNuQixDQUFDLENBQUNvYSxFQUFFLENBQUMsQ0FBQ3ZaLElBQUksQ0FBQyxzQkFBc0IsQ0FBQyxDQUFDO0lBQUEsRUFBQyxDQUMvRCtCLEdBQUcsQ0FBQyxDQUFDO0lBQ1IsSUFBTXdZLFFBQVEsR0FBRyxDQUFDLENBQUM7SUFDbkIsSUFBTStGLGVBQWUsR0FBRyxDQUFDLENBQUM7SUFFMUIsSUFBSSxDQUFDbE8sY0FBYyxDQUNoQnJQLE1BQU0sQ0FBQyxVQUFBNnBCLE1BQUE7TUFBQSxJQUFHcFMsRUFBRSxHQUFBb1MsTUFBQSxDQUFGcFMsRUFBRTtNQUFBLE9BQU9tUyxTQUFTLENBQUN0bkIsUUFBUSxDQUFDbVYsRUFBRSxDQUFDO0lBQUEsRUFBQyxDQUMxQ3RCLE9BQU8sQ0FBQyxVQUFDdUIsTUFBTSxFQUFLO01BQ25CLElBQU1DLGNBQWMsR0FBRytSLE9BQUksQ0FBQzlSLHFCQUFxQixDQUFDRixNQUFNLENBQUM7TUFDekQsSUFBSUMsY0FBYyxFQUFFO1FBQ2xCSCxRQUFRLENBQUNFLE1BQU0sQ0FBQ0QsRUFBRSxDQUFDLEdBQUdFLGNBQWM7TUFDdEM7TUFFQStSLE9BQUksQ0FBQzlnQixZQUFZLENBQUN1TixPQUFPLENBQUMsVUFBQzZJLFdBQVcsRUFBSztRQUN6QyxJQUFNTSxvQkFBb0IsR0FBR29LLE9BQUksQ0FBQ25LLDhCQUE4QixDQUFDO1VBQUVQLFdBQVcsRUFBWEEsV0FBVztVQUFFdEgsTUFBTSxFQUFOQTtRQUFPLENBQUMsQ0FBQztRQUN6RixJQUFJNEgsb0JBQW9CLEVBQUU7VUFDeEIvQixlQUFlLENBQUM3RixNQUFNLENBQUNELEVBQUUsQ0FBQyxHQUFHM2UsTUFBTSxDQUFDMG1CLE1BQU0sQ0FBQyxDQUFDLENBQUMsRUFBRWpDLGVBQWUsQ0FBQzdGLE1BQU0sQ0FBQ0QsRUFBRSxDQUFDLEVBQUU2SCxvQkFBb0IsQ0FBQztRQUNsRztNQUNGLENBQUMsQ0FBQztJQUNKLENBQUMsQ0FBQztJQUVKLElBQUksQ0FBQ3dLLHdCQUF3QixDQUFDL1QsaUJBQWlCLEVBQUV5QixRQUFRLEVBQUUrRixlQUFlLENBQUM7RUFDN0UsQ0FBQztFQUFBamhCLE1BQUEsQ0FFRDBTLGtCQUFrQixHQUFsQixTQUFBQSxrQkFBa0JBLENBQUEsRUFBRztJQUFBLElBQUErYSxPQUFBO0lBQ25CLElBQU1DLE1BQU0sR0FBRyxrQkFBa0I7O0lBRWpDO0lBQ0E7SUFDQTtJQUNBO0lBQ0E7SUFDQTtJQUNBO0lBQ0EsSUFBTUMsY0FBYyxHQUFHO01BQ3JCQyxNQUFNLEVBQ0o7TUFDRjtNQUNBO0lBQ0YsQ0FBQzs7SUFFRDtJQUNBLElBQUksQ0FBQ2htQixNQUFNLENBQUN6SCxJQUFJLENBQUMsMkJBQTJCLENBQUMsQ0FBQytCLE1BQU0sQ0FBQyxDQUFDOztJQUV0RDtJQUNBLElBQU0yckIsZ0JBQWdCLEdBQUFyeEIsTUFBQSxDQUFBMG1CLE1BQUEsS0FBUXlLLGNBQWMsQ0FBRTtJQUU5QyxJQUFJLENBQUNyaEIsWUFBWSxDQUFDdU4sT0FBTyxDQUFDLFVBQUFpVSxNQUFBLEVBQXFCO01BQUEsSUFBbEJsckIsSUFBSSxHQUFBa3JCLE1BQUEsQ0FBSmxyQixJQUFJO1FBQUVwRixLQUFLLEdBQUFzd0IsTUFBQSxDQUFMdHdCLEtBQUs7TUFDdEMsSUFBSSxDQUFDb0YsSUFBSSxDQUFDbXJCLFVBQVUsQ0FBQ0wsTUFBTSxDQUFDLEVBQUU7UUFDNUI7TUFDRjtNQUVBLElBQU1NLFFBQVEsR0FBR3ByQixJQUFJLENBQUM0TCxLQUFLLENBQUNrZixNQUFNLENBQUN2d0IsTUFBTSxDQUFDLENBQUNvbkIsSUFBSSxDQUFDLENBQUM7TUFFakQsSUFBSXlKLFFBQVEsSUFBSXh3QixLQUFLLEVBQUU7UUFDckJxd0IsZ0JBQWdCLENBQUNHLFFBQVEsQ0FBQyxHQUFHeHdCLEtBQUs7TUFDcEM7SUFDRixDQUFDLENBQUM7SUFFRmhCLE1BQU0sQ0FBQ2lsQixPQUFPLENBQUNvTSxnQkFBZ0IsQ0FBQyxDQUFDaFUsT0FBTyxDQUFDLFVBQUFvVSxNQUFBLEVBQTZCO01BQUEsSUFBM0JELFFBQVEsR0FBQUMsTUFBQTtRQUFFQyxXQUFXLEdBQUFELE1BQUE7TUFDOUQsSUFBTUUsR0FBRyxHQUFHVixPQUFJLENBQUM3bEIsTUFBTSxDQUFDekgsSUFBSSx3QkFBcUI2dEIsUUFBUSxRQUFJLENBQUMsQ0FBQ3pqQixLQUFLLENBQUMsQ0FBQztNQUV0RSxJQUFJLENBQUM0akIsR0FBRyxDQUFDaHhCLE1BQU0sRUFBRTtRQUNmO01BQ0Y7TUFFQSxJQUFNbWtCLFFBQVEsR0FBR3hoQixDQUFDLENBQUMydEIsT0FBSSxDQUFDM2MscUJBQXFCLENBQUM5QyxPQUFPLENBQUMsYUFBYSxFQUFFa2dCLFdBQVcsQ0FBQyxDQUFDLENBQUMxckIsSUFBSSxDQUFDLHlCQUF5QixFQUFFd3JCLFFBQVEsQ0FBQztNQUU1SEcsR0FBRyxDQUFDdk8sTUFBTSxDQUFDMEIsUUFBUSxDQUFDO0lBQ3RCLENBQUMsQ0FBQztFQUNKLENBQUM7RUFBQXRoQixNQUFBLENBRUR3dEIsd0JBQXdCLEdBQXhCLFNBQUFBLHdCQUF3QkEsQ0FBQy9ULGlCQUFpQixFQUFFeUIsUUFBUSxFQUFFK0YsZUFBZSxFQUFFO0lBQUEsSUFBQW1OLE9BQUE7SUFDckU1eEIsTUFBTSxDQUFDaWxCLE9BQU8sQ0FBQ3ZHLFFBQVEsQ0FBQyxDQUFDckIsT0FBTyxDQUFDLFVBQUF3VSxNQUFBLEVBQWlEO01BQUEsSUFBL0NwUCxRQUFRLEdBQUFvUCxNQUFBO1FBQUFDLE9BQUEsR0FBQUQsTUFBQTtRQUFJM0ksT0FBTyxHQUFBNEksT0FBQSxDQUFQNUksT0FBTztRQUFBNkkscUJBQUEsR0FBQUQsT0FBQSxDQUFFM0ksYUFBYTtRQUFiQSxhQUFhLEdBQUE0SSxxQkFBQSxjQUFHLENBQUMsQ0FBQyxHQUFBQSxxQkFBQTtNQUN4RSxJQUFNdkssT0FBTyxHQUFHdkssaUJBQWlCLENBQUN0WixJQUFJLG1DQUFnQzhlLFFBQVEsUUFBSSxDQUFDLENBQUN2YixNQUFNLENBQUMsVUFBQzJwQixNQUFNLEVBQUVuVCxFQUFFO1FBQUEsT0FBSyxDQUFDcGEsQ0FBQyxDQUFDb2EsRUFBRSxDQUFDLENBQUNsWixPQUFPLENBQUMsOEJBQThCLENBQUMsQ0FBQzdELE1BQU07TUFBQSxFQUFDO01BRWpLLElBQUksQ0FBQzZtQixPQUFPLENBQUM3bUIsTUFBTSxFQUFFO1FBQ25CO01BQ0Y7TUFFQSxJQUFJdW9CLE9BQU8sRUFBRTtRQUNYLElBQU1wRSxRQUFRLEdBQUd4aEIsQ0FBQyxDQUFDc3VCLE9BQUksQ0FBQ3RkLHFCQUFxQixDQUFDOUMsT0FBTyxDQUFDLGFBQWEsRUFBRTBYLE9BQU8sQ0FBQyxDQUFDLENBQUNsakIsSUFBSSxDQUFDLHNDQUFzQyxFQUFFeWMsUUFBUSxDQUFDO1FBQ3JJLElBQU02TSxNQUFNLEdBQUc5SCxPQUFPLENBQUM3akIsSUFBSSxDQUFDLE9BQU8sQ0FBQyxDQUFDb0ssS0FBSyxDQUFDLENBQUM7UUFFNUMsSUFBSXVoQixNQUFNLENBQUMzdUIsTUFBTSxHQUFHLENBQUMsRUFBRTtVQUNyQjJ1QixNQUFNLENBQUNsTSxNQUFNLENBQUMwQixRQUFRLENBQUM7UUFDekIsQ0FBQyxNQUFNO1VBQ0wwQyxPQUFPLENBQUNnSSxPQUFPLENBQUMxSyxRQUFRLENBQUM7UUFDM0I7TUFDRjtNQUVBOWtCLE1BQU0sQ0FBQ2lsQixPQUFPLENBQUNrRSxhQUFhLENBQUMsQ0FBQzlMLE9BQU8sQ0FBQyxVQUFBMlUsTUFBQSxFQUE2QjtRQUFBLElBQTNCdFAsT0FBTyxHQUFBc1AsTUFBQTtVQUFFdEMsWUFBWSxHQUFBc0MsTUFBQTtRQUMzRCxJQUFNckMsTUFBTSxHQUFHbkksT0FBTyxDQUFDN2pCLElBQUksc0NBQW1DK2UsT0FBTyxRQUFJLENBQUMsQ0FBQzNVLEtBQUssQ0FBQyxDQUFDO1FBRWxGLElBQUksQ0FBQzRoQixNQUFNLENBQUNodkIsTUFBTSxFQUFFO1VBQ2xCO1FBQ0Y7UUFFQSxJQUFNbWtCLFFBQVEsR0FBR3hoQixDQUFDLENBQUNzdUIsT0FBSSxDQUFDcmQsMEJBQTBCLENBQUMvQyxPQUFPLENBQUMsYUFBYSxFQUFFa2UsWUFBWSxDQUFDLENBQUMsQ0FBQzFwQixJQUFJLENBQUMsc0NBQXNDLEVBQUt5YyxRQUFRLFNBQUlDLE9BQVMsQ0FBQztRQUUvSixJQUFJaU4sTUFBTSxDQUFDNXFCLEVBQUUsQ0FBQyxRQUFRLENBQUMsRUFBRTtVQUN2QixJQUFJNHFCLE1BQU0sQ0FBQzVxQixFQUFFLENBQUMsV0FBVyxDQUFDLEVBQUU7WUFDMUIsSUFBTTZnQixPQUFPLEdBQUc0QixPQUFPLENBQUM3akIsSUFBSSxDQUFDLFFBQVEsQ0FBQyxDQUFDb0ssS0FBSyxDQUFDLENBQUM7WUFFOUMsSUFBSTZYLE9BQU8sQ0FBQ2psQixNQUFNLEdBQUcsQ0FBQyxFQUFFO2NBQ3RCaWxCLE9BQU8sQ0FBQzJKLEtBQUssQ0FBQ3pLLFFBQVEsQ0FBQztZQUN6QixDQUFDLE1BQU07Y0FDTDBDLE9BQU8sQ0FBQ3BFLE1BQU0sQ0FBQzBCLFFBQVEsQ0FBQztZQUMxQjtVQUNGO1FBQ0YsQ0FBQyxNQUFNLElBQUk2SyxNQUFNLENBQUM1cUIsRUFBRSxDQUFDLGtCQUFrQixDQUFDLElBQUl5aUIsT0FBTyxDQUFDemlCLEVBQUUsQ0FBQywrRUFBK0UsQ0FBQyxFQUFFO1VBQ3ZJK2YsUUFBUSxDQUFDamhCLEVBQUUsQ0FBQyxPQUFPLEVBQUUscUNBQXFDLEVBQUUsVUFBQ0MsS0FBSztZQUFBLE9BQUtBLEtBQUssQ0FBQ0MsY0FBYyxDQUFDLENBQUM7VUFBQSxFQUFDO1VBQzlGLElBQU1rdUIsVUFBVSxHQUFHdEMsTUFBTSxDQUFDaHNCLElBQUksQ0FBQyxTQUFTLENBQUMsQ0FBQ29LLEtBQUssQ0FBQyxDQUFDO1VBQ2pELElBQUlra0IsVUFBVSxDQUFDdHhCLE1BQU0sRUFBRTtZQUNyQnN4QixVQUFVLENBQUMxQyxLQUFLLENBQUN6SyxRQUFRLENBQUM7VUFDNUIsQ0FBQyxNQUFNO1lBQ0w2SyxNQUFNLENBQUN2TSxNQUFNLENBQUMwQixRQUFRLENBQUM7VUFDekI7UUFDRixDQUFDLE1BQU07VUFDTDZLLE1BQU0sQ0FBQ0osS0FBSyxDQUFDekssUUFBUSxDQUFDO1FBQ3hCO01BQ0YsQ0FBQyxDQUFDO0lBQ0osQ0FBQyxDQUFDO0lBRUY5a0IsTUFBTSxDQUFDaWxCLE9BQU8sQ0FBQ1IsZUFBZSxDQUFDLENBQUNwSCxPQUFPLENBQUMsVUFBQTZVLE1BQUEsRUFBc0M7TUFBQSxJQUFwQ3pQLFFBQVEsR0FBQXlQLE1BQUE7UUFBRTFMLG9CQUFvQixHQUFBMEwsTUFBQTtNQUN0RSxJQUFNMUssT0FBTyxHQUFHdkssaUJBQWlCLENBQUN0WixJQUFJLG1DQUFnQzhlLFFBQVEsUUFBSSxDQUFDLENBQUN2YixNQUFNLENBQUMsVUFBQzJwQixNQUFNLEVBQUVuVCxFQUFFO1FBQUEsT0FBSyxDQUFDcGEsQ0FBQyxDQUFDb2EsRUFBRSxDQUFDLENBQUNsWixPQUFPLENBQUMsOEJBQThCLENBQUMsQ0FBQzdELE1BQU07TUFBQSxFQUFDO01BRWpLLElBQUksQ0FBQzZtQixPQUFPLENBQUM3bUIsTUFBTSxFQUFFO1FBQ25CO01BQ0Y7TUFFQVgsTUFBTSxDQUFDaWxCLE9BQU8sQ0FBQ3VCLG9CQUFvQixDQUFDLENBQUNuSixPQUFPLENBQUMsVUFBQThVLE1BQUEsRUFBb0M7UUFBQSxJQUFsQ3pQLE9BQU8sR0FBQXlQLE1BQUE7VUFBRXBDLG1CQUFtQixHQUFBb0MsTUFBQTtRQUN6RSxJQUFNeEMsTUFBTSxHQUFHbkksT0FBTyxDQUFDN2pCLElBQUksc0NBQW1DK2UsT0FBTyxRQUFJLENBQUMsQ0FBQzNVLEtBQUssQ0FBQyxDQUFDO1FBRWxGLElBQUksQ0FBQzRoQixNQUFNLENBQUNodkIsTUFBTSxFQUFFO1VBQ2xCO1FBQ0Y7UUFFQSxJQUFNcXZCLGVBQWUsR0FBRzFzQixDQUFDLENBQUNzdUIsT0FBSSxDQUFDcGQsaUNBQWlDLENBQUNoRCxPQUFPLENBQUMsYUFBYSxFQUFFdWUsbUJBQW1CLENBQUMsQ0FBQyxDQUFDL3BCLElBQUksQ0FBQyw4Q0FBOEMsRUFBS3ljLFFBQVEsU0FBSUMsT0FBUyxDQUFDO1FBRTVMLElBQUlpTixNQUFNLENBQUM1cUIsRUFBRSxDQUFDLFFBQVEsQ0FBQyxFQUFFO1VBQ3ZCLElBQUk0cUIsTUFBTSxDQUFDNXFCLEVBQUUsQ0FBQyxXQUFXLENBQUMsRUFBRTtZQUMxQixJQUFNNmdCLE9BQU8sR0FBRzRCLE9BQU8sQ0FBQzdqQixJQUFJLENBQUMsUUFBUSxDQUFDLENBQUNvSyxLQUFLLENBQUMsQ0FBQztZQUU5QyxJQUFJNlgsT0FBTyxDQUFDamxCLE1BQU0sR0FBRyxDQUFDLEVBQUU7Y0FDdEJpbEIsT0FBTyxDQUFDMkosS0FBSyxDQUFDUyxlQUFlLENBQUM7WUFDaEMsQ0FBQyxNQUFNO2NBQ0x4SSxPQUFPLENBQUNwRSxNQUFNLENBQUM0TSxlQUFlLENBQUM7WUFDakM7VUFDRjtRQUNGLENBQUMsTUFBTTtVQUNMTCxNQUFNLENBQUN2TSxNQUFNLENBQUM0TSxlQUFlLENBQUM7UUFDaEM7TUFDRixDQUFDLENBQUM7SUFDSixDQUFDLENBQUM7RUFDSjs7RUFFQTtBQUNGO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQWZFO0VBQUF4c0IsTUFBQSxDQWdCQXlqQiwyQkFBMkIsR0FBM0IsU0FBQUEsMkJBQTJCQSxDQUFDM0ksYUFBYSxFQUFFRixzQkFBc0IsRUFBRThFLHVCQUF1QixFQUFFO0lBQzFGLElBQU1rUCxZQUFZLEdBQUcsSUFBSSxDQUFDN2IsY0FBYyxDQUFDclAsTUFBTSxDQUFDLFVBQUFtckIsTUFBQTtNQUFBLElBQUcxVCxFQUFFLEdBQUEwVCxNQUFBLENBQUYxVCxFQUFFO01BQUEsT0FBT0wsYUFBYSxDQUFDOVUsUUFBUSxDQUFDbVYsRUFBRSxDQUFDO0lBQUEsRUFBQzs7SUFFdkY7QUFDSjtBQUNBO0lBQ0ksSUFBTTJULGNBQWMsR0FBR0YsWUFBWSxDQUFDbHJCLE1BQU0sQ0FDeEMsVUFBQXFyQixNQUFBO01BQUEsSUFBR0MsT0FBTyxHQUFBRCxNQUFBLENBQVBDLE9BQU87UUFBRUMsYUFBYSxHQUFBRixNQUFBLENBQWJFLGFBQWE7UUFBRWxRLE1BQU0sR0FBQWdRLE1BQUEsQ0FBTmhRLE1BQU07TUFBQSxPQUFPaVEsT0FBTyxJQUFLQyxhQUFhLEtBQUtBLGFBQWEsQ0FBQ0MsR0FBRyxJQUFJRCxhQUFhLENBQUNFLEtBQUssSUFBSUYsYUFBYSxDQUFDRyxJQUFJLENBQUUsS0FBSXJRLE1BQU0sb0JBQU5BLE1BQU0sQ0FBRTVlLElBQUksQ0FBQyxVQUFBa3ZCLE1BQUE7UUFBQSxJQUFHQyxRQUFRLEdBQUFELE1BQUEsQ0FBUkMsUUFBUTtRQUFBLE9BQU9BLFFBQVE7TUFBQSxFQUFDO0lBQUEsQ0FDcEwsQ0FBQzs7SUFFRDtBQUNKO0FBQ0E7SUFDSSxJQUFNQyxlQUFlLEdBQUdYLFlBQVksQ0FBQ2xyQixNQUFNLENBQUMsVUFBQThyQixNQUFBO01BQUEsSUFBR0MsT0FBTyxHQUFBRCxNQUFBLENBQVBDLE9BQU87UUFBRWp5QixLQUFLLEdBQUFneUIsTUFBQSxDQUFMaHlCLEtBQUs7TUFBQSxPQUFPaXlCLE9BQU8sSUFBSWp5QixLQUFLO0lBQUEsRUFBQzs7SUFFckY7QUFDSjtBQUNBO0lBQ0ksSUFBTWt5QixXQUFXLEdBQUdkLFlBQVksQ0FBQ2xyQixNQUFNLENBQUMsVUFBQWlzQixNQUFBO01BQUEsSUFBR0MsT0FBTyxHQUFBRCxNQUFBLENBQVBDLE9BQU87TUFBQSxPQUFPQSxPQUFPLEtBQUssWUFBWTtJQUFBLEVBQUM7O0lBRWxGO0FBQ0o7QUFDQTtJQUNJLElBQU1DLFdBQVcsR0FBR2pCLFlBQVksQ0FBQ2xyQixNQUFNLENBQUMsVUFBQW9zQixNQUFBO01BQUEsSUFBR0YsT0FBTyxHQUFBRSxNQUFBLENBQVBGLE9BQU87TUFBQSxPQUFPQSxPQUFPLEtBQUssTUFBTTtJQUFBLEVBQUM7O0lBRTVFO0FBQ0o7QUFDQTtJQUNJLElBQU1HLGVBQWUsR0FBR25CLFlBQVksQ0FBQ2xyQixNQUFNLENBQUMsVUFBQXNzQixNQUFBO01BQUEsSUFBRzdOLFFBQVEsR0FBQTZOLE1BQUEsQ0FBUjdOLFFBQVE7UUFBRXlOLE9BQU8sR0FBQUksTUFBQSxDQUFQSixPQUFPO01BQUEsT0FBTyxDQUFDek4sUUFBUSxJQUFJeU4sT0FBTyxLQUFLLFlBQVk7SUFBQSxFQUFDOztJQUU3RztBQUNKO0FBQ0E7SUFDSSxJQUFNSyxXQUFXLEdBQUdyQixZQUFZLENBQUNsckIsTUFBTSxDQUFDLFVBQUF3c0IsTUFBQTtNQUFBLElBQUdOLE9BQU8sR0FBQU0sTUFBQSxDQUFQTixPQUFPO01BQUEsT0FBT0EsT0FBTyxLQUFLLFlBQVksSUFBSUEsT0FBTyxLQUFLLFVBQVUsSUFBSUEsT0FBTyxLQUFLLGVBQWU7SUFBQSxFQUFDO0lBRTNJLElBQ0U5VSxhQUFhLENBQUMzZCxNQUFNLEdBQUcsQ0FBQyxJQUN4QjJ4QixjQUFjLENBQUMzeEIsTUFBTSxHQUFHLENBQUMsSUFDekJveUIsZUFBZSxDQUFDcHlCLE1BQU0sR0FBRyxDQUFDLElBQzFCdXlCLFdBQVcsQ0FBQ3Z5QixNQUFNLEdBQUcsQ0FBQyxJQUN0QjB5QixXQUFXLENBQUMxeUIsTUFBTSxHQUFHLENBQUMsSUFDdEI0eUIsZUFBZSxDQUFDNXlCLE1BQU0sR0FBRyxDQUFDLElBQzFCOHlCLFdBQVcsQ0FBQzl5QixNQUFNLEdBQUcsQ0FBQyxFQUN0QjtNQUNBO01BQ0F1aUIsdUJBQXVCLENBQUNoYixJQUFJLENBQUMsQ0FBQzs7TUFFOUI7TUFDQSxJQUFJLENBQUNnVyx5QkFBeUIsR0FBRyxJQUFJOztNQUVyQztNQUNBb1UsY0FBYyxDQUFDalYsT0FBTyxDQUFDLFVBQUFzVyxNQUFBLEVBQTRDO1FBQUEsSUFBQUMsWUFBQTtRQUFBLElBQXpDalYsRUFBRSxHQUFBZ1YsTUFBQSxDQUFGaFYsRUFBRTtVQUFFNlQsT0FBTyxHQUFBbUIsTUFBQSxDQUFQbkIsT0FBTztVQUFFQyxhQUFhLEdBQUFrQixNQUFBLENBQWJsQixhQUFhO1VBQUVsUSxNQUFNLEdBQUFvUixNQUFBLENBQU5wUixNQUFNO1FBQzFELElBQU1HLE9BQU8sR0FBR0gsTUFBTSxhQUFBcVIsWUFBQSxHQUFOclIsTUFBTSxDQUFFNWUsSUFBSSxDQUFDLFVBQUFrd0IsTUFBQTtVQUFBLElBQUdmLFFBQVEsR0FBQWUsTUFBQSxDQUFSZixRQUFRO1VBQUEsT0FBT0EsUUFBUTtRQUFBLEVBQUMscUJBQXhDYyxZQUFBLENBQTBDalYsRUFBRTtRQUM1RCxJQUFJK0QsT0FBTyxFQUFFO1VBQ1h0RSxzQkFBc0IsQ0FBQ3phLElBQUksQ0FBQyxRQUFRLENBQUMsQ0FBQ3VELE1BQU0sd0JBQXFCeVgsRUFBRSxTQUFLLENBQUMsQ0FBQ3JKLEdBQUcsQ0FBQ29OLE9BQU8sQ0FBQztVQUN0RnRFLHNCQUFzQixDQUFDemEsSUFBSSxDQUFDLHFCQUFxQixDQUFDLENBQUN1RCxNQUFNLHdCQUFxQnlYLEVBQUUscUJBQWMrRCxPQUFPLFFBQUksQ0FBQyxDQUFDeEwsSUFBSSxDQUFDLFNBQVMsRUFBRSxJQUFJLENBQUM7UUFDbEksQ0FBQyxNQUFNLElBQUlzYixPQUFPLEVBQUU7VUFDbEJwVSxzQkFBc0IsQ0FBQ3phLElBQUksQ0FBQyxpQkFBaUIsQ0FBQyxDQUFDdUQsTUFBTSx3QkFBcUJ5WCxFQUFFLFNBQUssQ0FBQyxDQUFDckosR0FBRyxDQUFDa2QsT0FBTyxDQUFDO1FBQ2pHLENBQUMsTUFBTSxJQUFJQyxhQUFhLEVBQUU7VUFDeEIsSUFBSUEsYUFBYSxDQUFDQyxHQUFHLEVBQUU7WUFDckJ0VSxzQkFBc0IsQ0FBQ3phLElBQUksOEJBQTJCZ2IsRUFBRSxjQUFVLENBQUMsQ0FBQ3JKLEdBQUcsQ0FBQ21kLGFBQWEsQ0FBQ0MsR0FBRyxDQUFDO1VBQzVGO1VBQ0EsSUFBSUQsYUFBYSxDQUFDRSxLQUFLLEVBQUU7WUFDdkJ2VSxzQkFBc0IsQ0FBQ3phLElBQUksOEJBQTJCZ2IsRUFBRSxnQkFBWSxDQUFDLENBQUNySixHQUFHLENBQUNtZCxhQUFhLENBQUNFLEtBQUssQ0FBQztVQUNoRztVQUNBLElBQUlGLGFBQWEsQ0FBQ0csSUFBSSxFQUFFO1lBQ3RCeFUsc0JBQXNCLENBQUN6YSxJQUFJLDhCQUEyQmdiLEVBQUUsZUFBVyxDQUFDLENBQUNySixHQUFHLENBQUNtZCxhQUFhLENBQUNHLElBQUksQ0FBQztVQUM5RjtRQUNGO01BQ0YsQ0FBQyxDQUFDOztNQUVGO01BQ0FHLGVBQWUsQ0FBQzFWLE9BQU8sQ0FBQyxVQUFBeVcsTUFBQSxFQUFxQztRQUFBLElBQWxDblYsRUFBRSxHQUFBbVYsTUFBQSxDQUFGblYsRUFBRTtVQUFFb1YsT0FBTyxHQUFBRCxNQUFBLENBQVBDLE9BQU87VUFBRS95QixLQUFLLEdBQUE4eUIsTUFBQSxDQUFMOXlCLEtBQUs7VUFBRWl5QixPQUFPLEdBQUFhLE1BQUEsQ0FBUGIsT0FBTztRQUNwRCxJQUFJYyxPQUFPLEVBQUU7VUFDWDNWLHNCQUFzQixDQUFDemEsSUFBSSw2QkFBMEJnYixFQUFFLDBCQUFvQixDQUFDLENBQUNySixHQUFHLENBQUN0VSxLQUFLLENBQUM7VUFDdkZvZCxzQkFBc0IsQ0FBQ3phLElBQUksNkJBQTBCZ2IsRUFBRSw0QkFBc0IsQ0FBQyxDQUFDekgsSUFBSSxDQUFDLFNBQVMsRUFBRSxJQUFJLENBQUM7UUFDdEcsQ0FBQyxNQUFNO1VBQ0xrSCxzQkFBc0IsQ0FBQ3phLElBQUksNkJBQTBCZ2IsRUFBRSwwQkFBb0IsQ0FBQyxDQUFDckosR0FBRyxDQUFDMmQsT0FBTyxDQUFDO1VBQ3pGN1Usc0JBQXNCLENBQUN6YSxJQUFJLDZCQUEwQmdiLEVBQUUsNEJBQXNCLENBQUMsQ0FBQ3pILElBQUksQ0FBQyxTQUFTLEVBQUUsS0FBSyxDQUFDO1FBQ3ZHO01BQ0YsQ0FBQyxDQUFDOztNQUVGO01BQ0EsR0FBQS9DLE1BQUEsQ0FBSStlLFdBQVcsRUFBS0csV0FBVyxFQUFLRSxlQUFlLEVBQUtFLFdBQVcsRUFBRXBXLE9BQU8sQ0FBQyxVQUFBMlcsTUFBQSxFQUFZO1FBQUEsSUFBVHJWLEVBQUUsR0FBQXFWLE1BQUEsQ0FBRnJWLEVBQUU7UUFDaEZQLHNCQUFzQixDQUFDemEsSUFBSSx3QkFBcUJnYixFQUFFLGdDQUF5QkEsRUFBRSxxQ0FBOEJBLEVBQUUsdUNBQWdDQSxFQUFFLGVBQVcsQ0FBQyxDQUFDM1ksSUFBSSxDQUFDLGtCQUFrQixFQUFFLE1BQU0sQ0FBQztNQUM5TCxDQUFDLENBQUM7SUFDSjtFQUNGLENBQUM7RUFBQXhDLE1BQUEsQ0FFRDBqQixnQ0FBZ0MsR0FBaEMsU0FBQUEsZ0NBQWdDQSxDQUFDOUksc0JBQXNCLEVBQUVDLHVCQUF1QixFQUFFQyxhQUFhLEVBQUU7SUFDL0YsSUFBTTJWLE1BQU0sR0FBRztNQUFFQyxTQUFTLEVBQUU7SUFBSyxDQUFDO0lBQ2xDLElBQU1DLFNBQVMsR0FBR3Z4QixnREFBUSxDQUFDd0UsTUFBTSxDQUFDLElBQUksQ0FBQ3FOLG1CQUFtQixFQUFFd2YsTUFBTSxFQUFFLElBQUksRUFBRSxDQUFDLElBQUksRUFBRSxJQUFJLENBQUMsQ0FBQztJQUN2RixJQUFNRyxTQUFTLEdBQUd4eEIsZ0RBQVEsQ0FBQ3dFLE1BQU0sQ0FBQyxJQUFJLENBQUNzTix3QkFBd0IsRUFBRXVmLE1BQU0sRUFBRSxJQUFJLEVBQUUsQ0FBQyxJQUFJLEVBQUUsSUFBSSxDQUFDLENBQUM7SUFDNUYsSUFBTUksWUFBWSxHQUFHenhCLGdEQUFRLENBQUN3RSxNQUFNLENBQUMsSUFBSSxDQUFDdU4sZ0JBQWdCLEVBQUVzZixNQUFNLEVBQUUsSUFBSSxFQUFFLENBQUMsSUFBSSxFQUFFLElBQUksQ0FBQyxDQUFDO0lBRXZGM1YsYUFBYSxDQUFDakIsT0FBTyxDQUFDLFVBQUNvRixRQUFRLEVBQUs7TUFDbENyRSxzQkFBc0IsQ0FBQ3phLElBQUksbUNBQWdDOGUsUUFBUSx1Q0FBbUMsQ0FBQyxDQUFDakgsSUFBSSxDQUFDLFVBQUN2UyxFQUFFLEVBQUV5VSxFQUFFLEVBQUs7UUFDdkgsSUFBTWlTLE1BQU0sR0FBR3JzQixDQUFDLENBQUNvYSxFQUFFLENBQUM7UUFDcEIsSUFBTWdGLE9BQU8sR0FBR2plLE1BQU0sQ0FBQ2tyQixNQUFNLENBQUMzcEIsSUFBSSxDQUFDLDhCQUE4QixDQUFDLENBQUM7UUFDbkUsSUFBSSxDQUFDMGMsT0FBTyxFQUFFO1FBQ2QsSUFBTTRSLE1BQU0sR0FBR2h4QixDQUFDLENBQUM2d0IsU0FBUyxDQUFDLENBQUNudUIsSUFBSSxDQUFDLG9DQUFvQyxFQUFLeWMsUUFBUSxTQUFJQyxPQUFTLENBQUM7UUFFaEcsSUFBSWlOLE1BQU0sQ0FBQzVxQixFQUFFLENBQUMsUUFBUSxDQUFDLEVBQUU7VUFDdkI7VUFDQSxJQUFJNHFCLE1BQU0sQ0FBQ3hyQixJQUFJLENBQUMsV0FBVyxDQUFDLEVBQUU7WUFDNUIsSUFBSSxDQUFDd3JCLE1BQU0sQ0FBQ3hyQixJQUFJLENBQUMsY0FBYyxDQUFDLEVBQUU7Y0FDaEN3ckIsTUFBTSxDQUFDeHJCLElBQUksQ0FBQyxjQUFjLEVBQUV3ckIsTUFBTSxDQUFDdHBCLElBQUksQ0FBQyxDQUFDLENBQUM7WUFDNUM7WUFDQXNwQixNQUFNLENBQUN0cEIsSUFBSSxDQUFJc3BCLE1BQU0sQ0FBQ3hyQixJQUFJLENBQUMsY0FBYyxDQUFDLFNBQUlpd0IsU0FBVyxDQUFDO1VBQzVEO1FBQ0YsQ0FBQyxNQUFNO1VBQ0wsSUFBTUcsSUFBSSxHQUFHNUUsTUFBTSxDQUFDaHNCLElBQUksNENBQXlDOGUsUUFBUSxTQUFJQyxPQUFPLFFBQUksQ0FBQztVQUN6RixJQUFJNlIsSUFBSSxDQUFDNXpCLE1BQU0sR0FBRyxDQUFDLEVBQUU7WUFDbkI0ekIsSUFBSSxDQUFDN3VCLE1BQU0sQ0FBQyxDQUFDO1lBQ2IsSUFBTTh1QixZQUFZLEdBQUc3RSxNQUFNLENBQUNoc0IsSUFBSSxDQUFDLCtDQUErQyxDQUFDO1lBQ2pGLElBQUk2d0IsWUFBWSxDQUFDN3pCLE1BQU0sR0FBRyxDQUFDLEVBQUU7Y0FDM0I2ekIsWUFBWSxDQUFDam5CLElBQUksQ0FBQyttQixNQUFNLENBQUM7WUFDM0IsQ0FBQyxNQUFNO2NBQ0wzRSxNQUFNLENBQUN2TSxNQUFNLENBQUNrUixNQUFNLENBQUM7WUFDdkI7VUFDRjtRQUNGO01BQ0YsQ0FBQyxDQUFDO0lBQ0osQ0FBQyxDQUFDO0lBRUZqVyx1QkFBdUIsQ0FBQzlRLElBQUksQ0FBQzhtQixZQUFZLENBQUM7RUFDNUM7O0VBRUE7QUFDRjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7RUFDRTtBQUNGO0FBQ0E7QUFDQTtBQUNBLEtBSkU7RUFBQTd3QixNQUFBLENBS0EyUywwQkFBMEIsR0FBMUIsU0FBQUEsMEJBQTBCQSxDQUFBLEVBQUc7SUFBQSxJQUFBc2Usb0JBQUE7TUFBQUMsT0FBQTtJQUMzQixJQUFJLElBQUksQ0FBQ2xmLG9CQUFvQixFQUFFO0lBRS9CLElBQU1KLEtBQUssR0FBRyxJQUFJLENBQUNoSyxNQUFNLENBQUN6SCxJQUFJLENBQUMsc0JBQXNCLENBQUMsQ0FBQ29LLEtBQUssQ0FBQyxDQUFDO0lBQzlELElBQU1rUCxpQkFBaUIsR0FBRzdILEtBQUssQ0FBQ3pSLElBQUksQ0FBQyw4QkFBOEIsQ0FBQyxDQUFDb0ssS0FBSyxDQUFDLENBQUM7SUFFNUUsSUFBSWtQLGlCQUFpQixDQUFDdGMsTUFBTSxLQUFLLENBQUMsSUFBSSxHQUFBOHpCLG9CQUFBLEdBQUMsSUFBSSxDQUFDbGUsY0FBYyxhQUFuQmtlLG9CQUFBLENBQXFCOXpCLE1BQU0sR0FBRTtJQUVwRSxJQUFNZ1gsUUFBUSxHQUFHLElBQUlPLFFBQVEsQ0FBQzlDLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUN2QyxJQUFNa0osYUFBYSxHQUFHLElBQUksQ0FBQy9ILGNBQWMsQ0FBQzdQLEdBQUcsQ0FBQyxVQUFBaXVCLE1BQUE7TUFBQSxJQUFHaFcsRUFBRSxHQUFBZ1csTUFBQSxDQUFGaFcsRUFBRTtNQUFBLE9BQU9BLEVBQUU7SUFBQSxFQUFDO0lBRTdELElBQUksQ0FBQ0ssZ0JBQWdCLENBQUMvQixpQkFBaUIsRUFBRTNaLENBQUMsQ0FBQyxDQUFDLEVBQUVnYixhQUFhLEVBQUUzRyxRQUFRLEVBQUUsQ0FBQyxDQUFDLEVBQUUsSUFBSSxDQUFDLFNBQU0sQ0FBQyxVQUFDdUMsR0FBRztNQUFBLE9BQUt3YSxPQUFJLENBQUN6ZixPQUFPLENBQUNDLEdBQUcsQ0FBQyxzREFBc0QsRUFBRWdGLEdBQUcsQ0FBQztJQUFBLEVBQUM7RUFDaEwsQ0FBQztFQUFBMVcsTUFBQSxDQUVLd2IsZ0JBQWdCO0lBQUEsSUFBQTRWLGlCQUFBLEdBQUF4eUIsaUJBQUEsY0FBQWIsWUFBQSxHQUFBRSxDQUFBLENBQXRCLFNBQUFvekIsU0FBdUJ6VyxzQkFBc0IsRUFBRUMsdUJBQXVCLEVBQUVDLGFBQWEsRUFBRTNHLFFBQVEsRUFBRTZHLFNBQVMsRUFBRXNXLG9CQUFvQjtNQUFBLElBQUFDLE9BQUE7TUFBQSxJQUFBQyxrQkFBQSxFQUFBekssUUFBQSxFQUFBMEssbUJBQUEsRUFBQTdKLElBQUEsRUFBQUUsVUFBQSxFQUFBNEosU0FBQTtNQUFBLE9BQUEzekIsWUFBQSxHQUFBQyxDQUFBLFdBQUEyekIsU0FBQTtRQUFBLGtCQUFBQSxTQUFBLENBQUE1MUIsQ0FBQTtVQUFBO1lBQUEsSUFBcEJ1MUIsb0JBQW9CO2NBQXBCQSxvQkFBb0IsR0FBRyxLQUFLO1lBQUE7WUFBQUssU0FBQSxDQUFBNTFCLENBQUE7WUFBQSxPQUN0RjBDLE9BQU8sQ0FBQzJSLEdBQUcsQ0FBQyxDQUMxRCxJQUFJLENBQUNxVyxhQUFhLENBQUMsQ0FBQyxFQUNwQixJQUFJLENBQUNPLGlCQUFpQixDQUNwQmxNLGFBQWEsQ0FBQzVYLEdBQUcsQ0FBQyxVQUFDMHVCLEdBQUc7Y0FBQSxPQUFLTCxPQUFJLENBQUN4ZSxjQUFjLENBQUM1UyxJQUFJLENBQUMsVUFBQTB4QixNQUFBO2dCQUFBLElBQUcxVyxFQUFFLEdBQUEwVyxNQUFBLENBQUYxVyxFQUFFO2dCQUFBLE9BQU9BLEVBQUUsS0FBS3lXLEdBQUc7Y0FBQSxFQUFDO1lBQUEsRUFBQyxFQUM1RXpkLFFBQ0YsQ0FBQyxDQUNGLENBQUM7VUFBQTtZQUFBcWQsa0JBQUEsR0FBQUcsU0FBQSxDQUFBNTBCLENBQUE7WUFOS2dxQixRQUFRLEdBQUF5SyxrQkFBQTtZQUFBQyxtQkFBQSxHQUFBRCxrQkFBQTtZQUFHNUosSUFBSSxHQUFBNkosbUJBQUE7WUFBSzNKLFVBQVUsR0FBQWdLLGlCQUFBLENBQUFMLG1CQUFBLEVBQUFqakIsS0FBQTtZQVEvQmtqQixTQUFTLEdBQUcsU0FBWkEsU0FBU0EsQ0FBSWwwQixLQUFLLEVBQUs7Y0FDM0IsSUFBSUEsS0FBSyxJQUFJLElBQUksSUFBSTRlLElBQUksQ0FBQzJWLEdBQUcsQ0FBQzl3QixNQUFNLENBQUN6RCxLQUFLLENBQUMsQ0FBQyxHQUFHLEtBQUssRUFBRTtnQkFDcEQsT0FBTyxFQUFFO2NBQ1g7Y0FDQSxPQUFPK3pCLE9BQUksQ0FBQzdULFdBQVcsQ0FBQ2xnQixLQUFLLEVBQUUsSUFBSSxDQUFDO1lBQ3RDLENBQUM7WUFFRHNxQixVQUFVLENBQUNqTyxPQUFPLENBQUMsVUFBQW1ZLE1BQUEsRUFBNEU7Y0FBQSxJQUFBQyxxQkFBQSxFQUFBQyxzQkFBQSxFQUFBQyxxQkFBQSxFQUFBQyxzQkFBQTtjQUFBLElBQXpFblQsUUFBUSxHQUFBK1MsTUFBQSxDQUFSL1MsUUFBUTtnQkFBRUMsT0FBTyxHQUFBOFMsTUFBQSxDQUFQOVMsT0FBTztnQkFBRXVLLHFCQUFxQixHQUFBdUksTUFBQSxDQUFyQnZJLHFCQUFxQjtnQkFBRVEsd0JBQXdCLEdBQUErSCxNQUFBLENBQXhCL0gsd0JBQXdCO2NBQ3RGLElBQUl3RyxNQUFNLEdBQUFqMEIsTUFBQSxDQUFBMG1CLE1BQUEsS0FDSjZELFFBQVEsQ0FBQ3NMLEdBQUcsQ0FBQ0MsR0FBRyxLQUFLLElBQUksR0FDekI7Z0JBQ0VDLGlCQUFpQixFQUFFOUkscUJBQXFCLGFBQUF3SSxxQkFBQSxHQUFyQnhJLHFCQUFxQixDQUFFMU4sS0FBSyxxQkFBNUJrVyxxQkFBQSxDQUE4QnowQixLQUFLO2dCQUN0RGcxQixZQUFZLEVBQUVkLFNBQVMsQ0FBQ2pJLHFCQUFxQixhQUFBeUksc0JBQUEsR0FBckJ6SSxxQkFBcUIsQ0FBRTFOLEtBQUsscUJBQTVCbVcsc0JBQUEsQ0FBOEIxMEIsS0FBSyxDQUFDO2dCQUM1RGkxQix3QkFBd0IsRUFBRWhKLHFCQUFxQixZQUFyQkEscUJBQXFCLENBQUVDLGlCQUFpQixHQUFHRCxxQkFBcUIsb0JBQXJCQSxxQkFBcUIsQ0FBRUMsaUJBQWlCLEdBQUcsRUFBRTtnQkFDbEhILG1CQUFtQixFQUFFRSxxQkFBcUIsWUFBckJBLHFCQUFxQixDQUFFQyxpQkFBaUIsR0FBRzZILE9BQUksQ0FBQzdULFdBQVcsQ0FBQytMLHFCQUFxQixvQkFBckJBLHFCQUFxQixDQUFFQyxpQkFBaUIsRUFBRSxJQUFJLENBQUMsR0FBRztjQUNySSxDQUFDLEdBQ0QsQ0FBQyxDQUFDLEVBQ0YzQyxRQUFRLENBQUNzTCxHQUFHLENBQUNDLEdBQUcsS0FBSyxLQUFLLEdBQzFCO2dCQUNFSSxvQkFBb0IsRUFBRXpJLHdCQUF3QixhQUFBa0kscUJBQUEsR0FBeEJsSSx3QkFBd0IsQ0FBRWxPLEtBQUsscUJBQS9Cb1cscUJBQUEsQ0FBaUMzMEIsS0FBSztnQkFDNURtMUIsZUFBZSxFQUFFakIsU0FBUyxDQUFDekgsd0JBQXdCLGFBQUFtSSxzQkFBQSxHQUF4Qm5JLHdCQUF3QixDQUFFbE8sS0FBSyxxQkFBL0JxVyxzQkFBQSxDQUFpQzUwQixLQUFLLENBQUM7Z0JBQ2xFbzFCLDJCQUEyQixFQUFFM0ksd0JBQXdCLFlBQXhCQSx3QkFBd0IsQ0FBRVAsaUJBQWlCLEdBQUdPLHdCQUF3QixvQkFBeEJBLHdCQUF3QixDQUFFUCxpQkFBaUIsR0FBRyxFQUFFO2dCQUMzSE0sc0JBQXNCLEVBQUVDLHdCQUF3QixZQUF4QkEsd0JBQXdCLENBQUVQLGlCQUFpQixHQUFHNkgsT0FBSSxDQUFDN1QsV0FBVyxDQUFDdU0sd0JBQXdCLG9CQUF4QkEsd0JBQXdCLENBQUVQLGlCQUFpQixFQUFFLElBQUksQ0FBQyxHQUFHO2NBQzlJLENBQUMsR0FDRCxDQUFDLENBQUMsQ0FDUDtjQUVELElBQUkrRyxNQUFNLENBQUMrQixZQUFZLElBQUkvQixNQUFNLENBQUNrQyxlQUFlLEVBQUU7Z0JBQUEsSUFBQUUsbUJBQUE7Z0JBQ2pEO2dCQUNBO2dCQUNBLElBQU1DLE9BQU8sSUFBQUQsbUJBQUEsR0FBRzdYLFNBQVMsQ0FBQ2lFLFFBQVEsQ0FBQyxxQkFBbkI0VCxtQkFBQSxDQUFzQjNULE9BQU8sQ0FBQztnQkFDOUMsSUFBSTRULE9BQU8sRUFBRTtrQkFBQSxJQUFBQyxzQkFBQSxFQUFBQyxzQkFBQTtrQkFDWCxJQUFNQyxnQkFBZ0IsR0FBR0gsT0FBTyxHQUFHL0wsUUFBUSxDQUFDakosUUFBUSxDQUFDb1YsWUFBWTtrQkFDakUsSUFBTUMsVUFBVSxHQUFHcE0sUUFBUSxDQUFDc0wsR0FBRyxDQUFDQyxHQUFHLEtBQUssS0FBSyxHQUFHckksd0JBQXdCLGFBQUE4SSxzQkFBQSxHQUF4QjlJLHdCQUF3QixDQUFFbE8sS0FBSyxxQkFBL0JnWCxzQkFBQSxDQUFpQ3YxQixLQUFLLEdBQUdpc0IscUJBQXFCLGFBQUF1SixzQkFBQSxHQUFyQnZKLHFCQUFxQixDQUFFMU4sS0FBSyxxQkFBNUJpWCxzQkFBQSxDQUE4QngxQixLQUFLO2tCQUM1SCxJQUFJeTFCLGdCQUFnQixHQUFHRSxVQUFVLEVBQUU7b0JBQ2pDMUMsTUFBTSxHQUFBajBCLE1BQUEsQ0FBQTBtQixNQUFBLEtBQ0R1TixNQUFNLEVBQ0wxSixRQUFRLENBQUNzTCxHQUFHLENBQUNDLEdBQUcsS0FBSyxJQUFJLEdBQ3pCO3NCQUNFRyx3QkFBd0IsRUFBRVEsZ0JBQWdCO3NCQUMxQzFKLG1CQUFtQixFQUFFZ0ksT0FBSSxDQUFDN1QsV0FBVyxDQUFDdVYsZ0JBQWdCLEVBQUUsSUFBSTtvQkFDOUQsQ0FBQyxHQUNELENBQUMsQ0FBQyxFQUNGbE0sUUFBUSxDQUFDc0wsR0FBRyxDQUFDQyxHQUFHLEtBQUssS0FBSyxHQUMxQjtzQkFDRU0sMkJBQTJCLEVBQUVLLGdCQUFnQjtzQkFDN0NqSixzQkFBc0IsRUFBRXVILE9BQUksQ0FBQzdULFdBQVcsQ0FBQ3VWLGdCQUFnQixFQUFFLElBQUk7b0JBQ2pFLENBQUMsR0FDRCxDQUFDLENBQUMsQ0FDUDtrQkFDSDtnQkFDRjtnQkFFQSxJQUFNdEMsU0FBUyxHQUFHdnhCLGdEQUFRLENBQUN3RSxNQUFNLENBQUMydEIsT0FBSSxDQUFDdGdCLG1CQUFtQixFQUFFd2YsTUFBTSxFQUFFLElBQUksRUFBRSxDQUFDLElBQUksRUFBRSxJQUFJLENBQUMsQ0FBQztnQkFDdkYsSUFBTUcsU0FBUyxHQUFHeHhCLGdEQUFRLENBQUN3RSxNQUFNLENBQUMydEIsT0FBSSxDQUFDcmdCLHdCQUF3QixFQUFFdWYsTUFBTSxFQUFFLElBQUksRUFBRSxDQUFDLElBQUksRUFBRSxJQUFJLENBQUMsQ0FBQztnQkFDNUYsSUFBTUssTUFBTSxHQUFHaHhCLENBQUMsQ0FBQzZ3QixTQUFTLENBQUMsQ0FBQ251QixJQUFJLENBQUMsb0NBQW9DLEVBQUt5YyxRQUFRLFNBQUlDLE9BQVMsQ0FBQztnQkFDaEcsSUFBTThFLE9BQU8sR0FBR3BKLHNCQUFzQixDQUFDemEsSUFBSSxtQ0FBZ0M4ZSxRQUFRLFFBQUksQ0FBQztnQkFDeEY7Z0JBQ0E7Z0JBQ0E7Z0JBQ0EsSUFBTWtOLE1BQU0sR0FBR25JLE9BQU8sQ0FBQzdqQixJQUFJLDJDQUF3QytlLE9BQU8sbURBQTRDQSxPQUFPLFFBQUksQ0FBQztnQkFFbEksSUFBTWtVLGFBQWEsOENBQTJDblUsUUFBUSxTQUFJQyxPQUFPLFFBQUk7Z0JBRXJGLElBQUksQ0FBQ3VSLE1BQU0sQ0FBQytCLFlBQVksSUFBSSxDQUFDL0IsTUFBTSxDQUFDa0MsZUFBZSxFQUFFO2tCQUNuRHhHLE1BQU0sQ0FBQ2hzQixJQUFJLENBQUNpekIsYUFBYSxDQUFDLENBQUNseEIsTUFBTSxDQUFDLENBQUM7a0JBQ25DO2dCQUNGO2dCQUVBLElBQUlpcUIsTUFBTSxDQUFDNXFCLEVBQUUsQ0FBQyxRQUFRLENBQUMsRUFBRTtrQkFDdkIsSUFBSSxDQUFDNHFCLE1BQU0sQ0FBQ3hyQixJQUFJLENBQUMsY0FBYyxDQUFDLEVBQUU7b0JBQ2hDd3JCLE1BQU0sQ0FBQ3hyQixJQUFJLENBQUMsY0FBYyxFQUFFd3JCLE1BQU0sQ0FBQ3RwQixJQUFJLENBQUMsQ0FBQyxDQUFDO2tCQUM1QztrQkFDQXNwQixNQUFNLENBQUN0cEIsSUFBSSxDQUFJc3BCLE1BQU0sQ0FBQ3hyQixJQUFJLENBQUMsY0FBYyxDQUFDLFNBQUlpd0IsU0FBVyxDQUFDO2tCQUMxRHpFLE1BQU0sQ0FBQ3hyQixJQUFJLENBQUMsV0FBVyxFQUFFZ3dCLFNBQVMsQ0FBQztnQkFDckMsQ0FBQyxNQUFNO2tCQUNMeEUsTUFBTSxDQUFDaHNCLElBQUksQ0FBQ2l6QixhQUFhLENBQUMsQ0FBQ2x4QixNQUFNLENBQUMsQ0FBQztrQkFDbkMsSUFBTTh1QixZQUFZLEdBQUc3RSxNQUFNLENBQUNoc0IsSUFBSSxDQUFDLCtDQUErQyxDQUFDO2tCQUNqRixJQUFJNndCLFlBQVksQ0FBQzd6QixNQUFNLEdBQUcsQ0FBQyxFQUFFO29CQUMzQjZ6QixZQUFZLENBQUNqbkIsSUFBSSxDQUFDK21CLE1BQU0sQ0FBQztrQkFDM0IsQ0FBQyxNQUFNO29CQUNMM0UsTUFBTSxDQUFDdk0sTUFBTSxDQUFDa1IsTUFBTSxDQUFDO2tCQUN2QjtnQkFDRjtjQUNGO1lBQ0YsQ0FBQyxDQUFDOztZQUVGO1lBQ0EsSUFBSSxDQUFDUSxvQkFBb0IsRUFBRTtjQUN6QixJQUFJLENBQUMrQixrQkFBa0IsQ0FBQ3hZLHVCQUF1QixFQUFFK00sSUFBSSxFQUFFYixRQUFRLENBQUM7WUFDbEU7VUFBQztZQUFBLE9BQUE0SyxTQUFBLENBQUEzMEIsQ0FBQTtRQUFBO01BQUEsR0FBQXEwQixRQUFBO0lBQUEsQ0FDRjtJQUFBLFNBcEdLN1YsZ0JBQWdCQSxDQUFBOFgsR0FBQSxFQUFBQyxHQUFBLEVBQUFDLElBQUEsRUFBQUMsSUFBQSxFQUFBQyxJQUFBLEVBQUFDLElBQUE7TUFBQSxPQUFBdkMsaUJBQUEsQ0FBQXR5QixLQUFBLE9BQUFELFNBQUE7SUFBQTtJQUFBLE9BQWhCMmMsZ0JBQWdCO0VBQUE7RUFzR3RCO0FBQ0Y7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtFQWpCRTtFQUFBeGIsTUFBQSxDQWtCQXF6QixrQkFBa0IsR0FBbEIsU0FBQUEsa0JBQWtCQSxDQUFDeFksdUJBQXVCLEVBQUU1TyxPQUFPLEVBQUU4YSxRQUFRLEVBQUU7SUFBQSxJQUFBNk0scUJBQUEsRUFBQUMscUJBQUE7SUFDN0QsSUFBSXBELE1BQU0sR0FBRztNQUNYcUQsV0FBVyxFQUFFLElBQUksQ0FBQzllLE9BQU8sQ0FBQzhlLFdBQVc7TUFDckN2QixpQkFBaUIsRUFBRSxFQUFFO01BQ3JCQyxZQUFZLEVBQUUsRUFBRTtNQUNoQkUsb0JBQW9CLEVBQUUsRUFBRTtNQUN4QkMsZUFBZSxFQUFFO0lBQ25CLENBQUM7SUFFRCxJQUFJLENBQUFpQixxQkFBQSxHQUFBM25CLE9BQU8sQ0FBQ2lkLGFBQWEsYUFBckIwSyxxQkFBQSxDQUF1QjdYLEtBQUssS0FBQThYLHFCQUFBLEdBQUk1bkIsT0FBTyxDQUFDMGQsZ0JBQWdCLGFBQXhCa0sscUJBQUEsQ0FBMEI5WCxLQUFLLEVBQUU7TUFDbkUwVSxNQUFNLEdBQUFqMEIsTUFBQSxDQUFBMG1CLE1BQUEsS0FDRHVOLE1BQU0sRUFDTDFKLFFBQVEsQ0FBQ3NMLEdBQUcsQ0FBQ0MsR0FBRyxLQUFLLElBQUksR0FDekI7UUFDRUMsaUJBQWlCLEVBQUV0bUIsT0FBTyxDQUFDaWQsYUFBYSxDQUFDbk4sS0FBSyxDQUFDdmUsS0FBSztRQUNwRGcxQixZQUFZLEVBQUUsSUFBSSxDQUFDOVUsV0FBVyxDQUFDelIsT0FBTyxDQUFDaWQsYUFBYSxDQUFDbk4sS0FBSyxDQUFDdmUsS0FBSyxDQUFDO1FBQ2pFaTFCLHdCQUF3QixFQUFFeG1CLE9BQU8sQ0FBQ2lkLGFBQWEsQ0FBQ00sU0FBUyxDQUFDaHNCLEtBQUssR0FBR3lPLE9BQU8sQ0FBQ2lkLGFBQWEsQ0FBQ25OLEtBQUssQ0FBQ3ZlLEtBQUssR0FBR3lPLE9BQU8sQ0FBQ2lkLGFBQWEsQ0FBQ00sU0FBUyxDQUFDaHNCLEtBQUssR0FBRyxFQUFFO1FBQ2hKK3JCLG1CQUFtQixFQUFFdGQsT0FBTyxDQUFDaWQsYUFBYSxDQUFDTSxTQUFTLENBQUNoc0IsS0FBSyxHQUFHeU8sT0FBTyxDQUFDaWQsYUFBYSxDQUFDbk4sS0FBSyxDQUFDdmUsS0FBSyxHQUFHLElBQUksQ0FBQ2tnQixXQUFXLENBQUN6UixPQUFPLENBQUNpZCxhQUFhLENBQUNNLFNBQVMsQ0FBQ2hzQixLQUFLLENBQUMsR0FBRztNQUM3SixDQUFDLEdBQ0QsQ0FBQyxDQUFDLEVBQ0Z1cEIsUUFBUSxDQUFDc0wsR0FBRyxDQUFDQyxHQUFHLEtBQUssS0FBSyxHQUMxQjtRQUNFSSxvQkFBb0IsRUFBRXptQixPQUFPLENBQUMwZCxnQkFBZ0IsQ0FBQzVOLEtBQUssQ0FBQ3ZlLEtBQUs7UUFDMURtMUIsZUFBZSxFQUFFLElBQUksQ0FBQ2pWLFdBQVcsQ0FBQ3pSLE9BQU8sQ0FBQzBkLGdCQUFnQixDQUFDNU4sS0FBSyxDQUFDdmUsS0FBSyxDQUFDO1FBQ3ZFbzFCLDJCQUEyQixFQUFFM21CLE9BQU8sQ0FBQzBkLGdCQUFnQixDQUFDSCxTQUFTLENBQUNoc0IsS0FBSyxHQUFHeU8sT0FBTyxDQUFDMGQsZ0JBQWdCLENBQUM1TixLQUFLLENBQUN2ZSxLQUFLLEdBQUd5TyxPQUFPLENBQUMwZCxnQkFBZ0IsQ0FBQ0gsU0FBUyxDQUFDaHNCLEtBQUssR0FBRyxFQUFFO1FBQzVKd3NCLHNCQUFzQixFQUFFL2QsT0FBTyxDQUFDMGQsZ0JBQWdCLENBQUNILFNBQVMsQ0FBQ2hzQixLQUFLLEdBQUd5TyxPQUFPLENBQUMwZCxnQkFBZ0IsQ0FBQzVOLEtBQUssQ0FBQ3ZlLEtBQUssR0FBRyxJQUFJLENBQUNrZ0IsV0FBVyxDQUFDelIsT0FBTyxDQUFDMGQsZ0JBQWdCLENBQUNILFNBQVMsQ0FBQ2hzQixLQUFLLENBQUMsR0FBRztNQUN6SyxDQUFDLEdBQ0QsQ0FBQyxDQUFDLENBQ1A7SUFDSDtJQUVBLElBQU1xekIsWUFBWSxHQUFHenhCLGdEQUFRLENBQUN3RSxNQUFNLENBQUMsSUFBSSxDQUFDdU4sZ0JBQWdCLEVBQUVzZixNQUFNLEVBQUUsSUFBSSxFQUFFLENBQUMsSUFBSSxFQUFFLElBQUksQ0FBQyxDQUFDO0lBQ3ZGNVYsdUJBQXVCLENBQUM5USxJQUFJLENBQUM4bUIsWUFBWSxDQUFDO0VBQzVDOztFQUVBO0FBQ0Y7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FWRTtFQUFBN3dCLE1BQUEsQ0FXQTJqQixXQUFXLEdBQVgsU0FBQUEsV0FBV0EsQ0FBQy9JLHNCQUFzQixFQUFFNkYsc0JBQXNCLEVBQUU1Rix1QkFBdUIsRUFBRTZGLG9CQUFvQixFQUFFdEIsaUJBQWlCLEVBQUVqTCxRQUFRLEVBQUV1YyxTQUFTLEVBQVU7SUFBQSxJQUFuQkEsU0FBUztNQUFUQSxTQUFTLEdBQUcsS0FBSztJQUFBO0lBQ3ZKaFEsb0JBQW9CLENBQUMzVyxJQUFJLENBQUMsSUFBSSxDQUFDaUwsT0FBTyxDQUFDK2UsbUJBQW1CLENBQUM7SUFFM0QsSUFBTUMsT0FBTyxHQUFHLEVBQUU7SUFDbEIsSUFBTW5ELFlBQVksR0FBRyxDQUFDSCxTQUFTLEdBQUc3Vix1QkFBdUIsQ0FBQzlRLElBQUksQ0FBQyxDQUFDLEdBQUczSyxnREFBUSxDQUFDd0UsTUFBTSxDQUFDLElBQUksQ0FBQ3VOLGdCQUFnQixFQUFFO01BQUV1ZixTQUFTLEVBQVRBO0lBQVUsQ0FBQyxFQUFFLElBQUksRUFBRSxDQUFDLElBQUksRUFBRSxJQUFJLENBQUMsQ0FBQztJQUM1SSxJQUFNdUQsU0FBUyxHQUFHbjBCLENBQUMsQ0FBQyt3QixZQUFZLENBQUMsQ0FBQ3J1QixJQUFJLENBQUMsOENBQThDLEVBQUUsRUFBRSxDQUFDO0lBRTFGLElBQUksQ0FBQ3VRLGNBQWMsQ0FBQzhHLE9BQU8sQ0FBQyxVQUFDdUIsTUFBTSxFQUFLO01BQUEsSUFBQThZLGNBQUEsRUFBQUMscUJBQUE7TUFDdEMsSUFBTUMsTUFBTSxHQUFHamdCLFFBQVEsQ0FBQ3pSLEdBQUcsZ0JBQWMwWSxNQUFNLENBQUNELEVBQUUsV0FBUSxDQUFDO01BQzNELElBQU1rWixRQUFRLEdBQUdsZ0IsUUFBUSxDQUFDelIsR0FBRyxnQkFBYzBZLE1BQU0sQ0FBQ0QsRUFBRSxhQUFVLENBQUM7TUFDL0QsSUFBTW1aLE9BQU8sR0FBR25nQixRQUFRLENBQUN6UixHQUFHLGdCQUFjMFksTUFBTSxDQUFDRCxFQUFFLFlBQVMsQ0FBQztNQUU3RCxJQUFJaVosTUFBTSxJQUFJQyxRQUFRLElBQUlDLE9BQU8sRUFBRTtRQUNqQ04sT0FBTyxDQUFDaGtCLElBQUksQ0FBQztVQUNYcE4sSUFBSSxFQUFFd1ksTUFBTSxDQUFDMEQsWUFBWTtVQUN6QnRoQixLQUFLLEVBQUUsSUFBSSsyQixJQUFJLENBQUlELE9BQU8sU0FBSUQsUUFBUSxTQUFJRCxNQUFRLENBQUMsQ0FBQ0ksa0JBQWtCLENBQUM7VUFDdkU7UUFDRixDQUFDLENBQUM7UUFDRjtNQUNGO01BRUEsSUFBTUMsUUFBUSxHQUFHdGdCLFFBQVEsQ0FBQzJRLE1BQU0sZ0JBQWMxSixNQUFNLENBQUNELEVBQUUsTUFBRyxDQUFDLENBQUMzTSxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUM7TUFDeEUsSUFBSSxDQUFDaW1CLFFBQVEsSUFBSUEsUUFBUSxLQUFLLEdBQUcsRUFBRTtNQUVuQyxJQUFJQSxRQUFRLFlBQVloUyxJQUFJLEVBQUU7UUFDNUIsSUFBSWdTLFFBQVEsQ0FBQzd4QixJQUFJLEVBQUU7VUFDakJveEIsT0FBTyxDQUFDaGtCLElBQUksQ0FBQztZQUNYcE4sSUFBSSxFQUFFd1ksTUFBTSxDQUFDMEQsWUFBWTtZQUN6QnRoQixLQUFLLEVBQUVpM0IsUUFBUSxDQUFDN3hCO1VBQ2xCLENBQUMsQ0FBQztRQUNKO1FBQ0E7TUFDRjtNQUVBLElBQU1zYyxPQUFPLEdBQUd1VixRQUFRLEdBQUd4ekIsTUFBTSxDQUFDd3pCLFFBQVEsQ0FBQyxHQUFHLElBQUk7O01BRWxEO01BQ0EsSUFBSXJaLE1BQU0sQ0FBQ3FVLE9BQU8sSUFBSXJVLE1BQU0sQ0FBQ3FVLE9BQU8sS0FBS3ZRLE9BQU8sRUFBRTtNQUVsRCxJQUFNb0gsVUFBVSxHQUFHLEVBQUE0TixjQUFBLEdBQUE5WSxNQUFNLENBQUMyRCxNQUFNLGNBQUFtVixjQUFBLEdBQWJBLGNBQUEsQ0FBZS96QixJQUFJLENBQUMsVUFBQXUwQixNQUFBO1FBQUEsSUFBR3ZaLEVBQUUsR0FBQXVaLE1BQUEsQ0FBRnZaLEVBQUU7UUFBQSxPQUFPQSxFQUFFLEtBQUsrRCxPQUFPO01BQUEsRUFBQyxxQkFBL0NnVixjQUFBLENBQWlEbFYsS0FBSyxNQUFLNUQsTUFBTSxDQUFDNWQsS0FBSyxLQUFLMGhCLE9BQU8sR0FBRzlELE1BQU0sQ0FBQzRELEtBQUssR0FBR3JLLFNBQVMsQ0FBQztNQUVsSSxJQUFNZ2MsU0FBUyxJQUFBd0QscUJBQUEsR0FBR3ZaLHNCQUFzQixDQUFDemEsSUFBSSw0Q0FBeUNpYixNQUFNLENBQUNELEVBQUUsU0FBSStELE9BQU8sUUFBSSxDQUFDLENBQUMzVSxLQUFLLENBQUMsQ0FBQyxDQUFDakksS0FBSyxDQUFDLENBQUMsQ0FBQ0MsVUFBVSxDQUFDLG9DQUFvQyxDQUFDLENBQUMsQ0FBQyxDQUFDLHFCQUFqSzR4QixxQkFBQSxDQUFtS3h4QixTQUFTO01BRTlMLElBQU1neUIsaUJBQWlCLEdBQUcvWixzQkFBc0IsQ0FBQ3phLElBQUksOEJBQTJCaWIsTUFBTSxDQUFDRCxFQUFFLDRCQUFxQitELE9BQU8sUUFBSSxDQUFDLENBQUN2ZSxJQUFJLENBQUMsV0FBVyxDQUFDO01BRTVJcXpCLE9BQU8sQ0FBQ2hrQixJQUFJLENBQUM7UUFDWHBOLElBQUksRUFBRXdZLE1BQU0sQ0FBQzBELFlBQVk7UUFDekJ0aEIsS0FBSyxFQUFFOG9CLFVBQVUsSUFBSW1PLFFBQVE7UUFDN0I5RCxTQUFTLEVBQUVBLFNBQVMsSUFBSWdFO01BQzFCLENBQUMsQ0FBQztJQUNKLENBQUMsQ0FBQztJQUVGLElBQU1DLFdBQVcsR0FBR3gxQixnREFBUSxDQUFDd0UsTUFBTSxDQUFDLElBQUksQ0FBQ3dOLGVBQWUsRUFBRTtNQUFFNGlCLE9BQU8sRUFBUEE7SUFBUSxDQUFDLEVBQUUsSUFBSSxFQUFFLENBQUMsSUFBSSxFQUFFLElBQUksQ0FBQyxDQUFDO0lBQzFGdlQsc0JBQXNCLENBQUMxVyxJQUFJLENBQUM2cUIsV0FBVyxDQUFDOztJQUV4QztJQUNBeFYsaUJBQWlCLENBQUNqZixJQUFJLENBQUMsZ0RBQWdELENBQUMsQ0FBQytCLE1BQU0sQ0FBQyxDQUFDO0lBQ2pGa2QsaUJBQWlCLENBQUNqZixJQUFJLENBQUMsSUFBSSxDQUFDb1Isd0JBQXdCLENBQUMsQ0FBQ3lhLE9BQU8sQ0FBQ2lJLFNBQVMsQ0FBQztJQUN4RTdVLGlCQUFpQixDQUFDMWEsSUFBSSxDQUFDLENBQUM7RUFDMUI7O0VBRUE7QUFDRjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FyQkU7RUFBQTFFLE1BQUEsQ0FzQkF5Yix1QkFBdUIsR0FBdkIsU0FBQUEsdUJBQXVCQSxDQUFDOWEsSUFBSSxFQUFFO0lBQzVCLElBQU1pUixLQUFLLEdBQUcsSUFBSSxDQUFDaEssTUFBTSxDQUFDekgsSUFBSSxDQUFDLHNCQUFzQixDQUFDO0lBQ3RELElBQU1zWixpQkFBaUIsR0FBRzdILEtBQUssQ0FBQ3pSLElBQUksQ0FBQyw4QkFBOEIsQ0FBQztJQUNwRSxJQUFNMGEsdUJBQXVCLEdBQUdwQixpQkFBaUIsQ0FBQ3RaLElBQUksQ0FBQyw4Q0FBOEMsQ0FBQztJQUV0RyxJQUFJc3dCLE1BQU0sR0FBRztNQUNYcUQsV0FBVyxFQUFFLElBQUksQ0FBQzllLE9BQU8sQ0FBQzhlLFdBQVc7TUFDckN2QixpQkFBaUIsRUFBRSxFQUFFO01BQ3JCQyxZQUFZLEVBQUUsRUFBRTtNQUNoQkUsb0JBQW9CLEVBQUUsRUFBRTtNQUN4QkMsZUFBZSxFQUFFO0lBQ25CLENBQUM7SUFFRCxJQUFJaHlCLElBQUksQ0FBQ29iLEtBQUssRUFBRTtNQUNkMFUsTUFBTSxHQUFBajBCLE1BQUEsQ0FBQTBtQixNQUFBLEtBQ0R1TixNQUFNLEVBQ0w5dkIsSUFBSSxDQUFDb2IsS0FBSyxDQUFDUSxRQUFRLEdBQ25CO1FBQ0VnVyxpQkFBaUIsRUFBRTV4QixJQUFJLENBQUNvYixLQUFLLENBQUNRLFFBQVEsQ0FBQy9lLEtBQUs7UUFDNUNnMUIsWUFBWSxFQUFFN3hCLElBQUksQ0FBQ29iLEtBQUssQ0FBQ1EsUUFBUSxDQUFDaUM7TUFDcEMsQ0FBQyxHQUNELENBQUMsQ0FBQyxFQUNGN2QsSUFBSSxDQUFDb2IsS0FBSyxDQUFDQyxXQUFXLEdBQ3RCO1FBQ0UwVyxvQkFBb0IsRUFBRS94QixJQUFJLENBQUNvYixLQUFLLENBQUNDLFdBQVcsQ0FBQ3hlLEtBQUs7UUFDbERtMUIsZUFBZSxFQUFFaHlCLElBQUksQ0FBQ29iLEtBQUssQ0FBQ0MsV0FBVyxDQUFDd0M7TUFDMUMsQ0FBQyxHQUNELENBQUMsQ0FBQyxDQUNQO0lBQ0g7SUFFQSxJQUFNcVMsWUFBWSxHQUFHenhCLGdEQUFRLENBQUN3RSxNQUFNLENBQUMsSUFBSSxDQUFDdU4sZ0JBQWdCLEVBQUVzZixNQUFNLEVBQUUsSUFBSSxFQUFFLENBQUMsSUFBSSxFQUFFLElBQUksQ0FBQyxDQUFDO0lBQ3ZGNVYsdUJBQXVCLENBQUM5USxJQUFJLENBQUM4bUIsWUFBWSxDQUFDO0VBQzVDLENBQUM7RUFBQSxPQUFBNWpCLFlBQUEsQ0FBQW9ELGNBQUE7SUFBQS9PLEdBQUE7SUFBQW9CLEdBQUEsRUFoOUVELFNBQUFBLElBQUEsRUFBNEI7TUFDMUIsT0FBTyxJQUFJLENBQUNrRixNQUFNLENBQUN6SCxJQUFJLENBQUMsK0JBQStCLENBQUM7SUFDMUQ7RUFBQztBQUFBLEVBdlF5Q21OLHFFQUF5Qjs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FDckVyRTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDTyxTQUFTdW5CLG1CQUFtQkEsQ0FBQ0MsR0FBRyxFQUFFO0VBQ3JDLElBQU1DLEtBQUssR0FBRyw2S0FBNks7RUFFM0wsSUFBTTVRLEtBQUssR0FBRzJRLEdBQUcsQ0FBQ3ZRLElBQUksQ0FBQyxDQUFDLENBQUNKLEtBQUssQ0FBQzRRLEtBQUssQ0FBQztFQUNyQyxJQUFJLENBQUM1USxLQUFLLEVBQUU7SUFDUixPQUFPLElBQUksQ0FBQyxDQUFDO0VBQ2pCO0VBRUEsSUFFSWlMLElBQUksR0FNSmpMLEtBQUs7SUFOQ2dMLEtBQUssR0FNWGhMLEtBQUs7SUFOUStLLEdBQUcsR0FNaEIvSyxLQUFLO0lBTmE7SUFDbEI2USxVQUFVLEdBS1Y3USxLQUFLO0lBTE84USxRQUFRLEdBS3BCOVEsS0FBSztJQUxpQjtJQUN0QitRLElBQUksR0FJSi9RLEtBQUs7SUFKQ2dSLE1BQU0sR0FJWmhSLEtBQUs7SUFKU2lSLE1BQU0sR0FJcEJqUixLQUFLO0lBSmlCO0lBQ3RCa1IsU0FBUyxHQUdUbFIsS0FBSztJQUhNbVIsV0FBVyxHQUd0Qm5SLEtBQUs7SUFIbUI7SUFDeEJvUixtQkFBbUIsR0FFbkJwUixLQUFLO0lBRmdCO0lBQ3JCcVIsTUFBTSxHQUNOclIsS0FBSztJQURHc1IsWUFBWSxHQUNwQnRSLEtBQUs7SUFEaUJ1UixjQUFjLENBQUU7SUFBQSxFQUN0Q3ZSLEtBQUs7RUFFVCxJQUFNdFUsTUFBTSxHQUFHLENBQUMsQ0FBQzs7RUFFakI7RUFDQSxJQUFJdWYsSUFBSSxJQUFJRCxLQUFLLElBQUlELEdBQUcsRUFBRTtJQUN0QnJmLE1BQU0sQ0FBQ3VmLElBQUksR0FBR3VHLFFBQVEsQ0FBQ3ZHLElBQUksRUFBRSxFQUFFLENBQUM7SUFDaEN2ZixNQUFNLENBQUNzZixLQUFLLEdBQUd3RyxRQUFRLENBQUN4RyxLQUFLLEVBQUUsRUFBRSxDQUFDO0lBQ2xDdGYsTUFBTSxDQUFDcWYsR0FBRyxHQUFHeUcsUUFBUSxDQUFDekcsR0FBRyxFQUFFLEVBQUUsQ0FBQztFQUNsQyxDQUFDLE1BQU0sSUFBSThGLFVBQVUsSUFBSUMsUUFBUSxFQUFFO0lBQy9CcGxCLE1BQU0sQ0FBQ3NmLEtBQUssR0FBR3dHLFFBQVEsQ0FBQ1gsVUFBVSxFQUFFLEVBQUUsQ0FBQztJQUN2Q25sQixNQUFNLENBQUNxZixHQUFHLEdBQUd5RyxRQUFRLENBQUNWLFFBQVEsRUFBRSxFQUFFLENBQUM7RUFDdkM7O0VBRUE7RUFDQSxJQUFJQyxJQUFJLEtBQUt2Z0IsU0FBUyxJQUFJd2dCLE1BQU0sS0FBS3hnQixTQUFTLEVBQUU7SUFDNUM5RSxNQUFNLENBQUNxbEIsSUFBSSxHQUFHUyxRQUFRLENBQUNULElBQUksRUFBRSxFQUFFLENBQUM7SUFDaENybEIsTUFBTSxDQUFDc2xCLE1BQU0sR0FBR1EsUUFBUSxDQUFDUixNQUFNLEVBQUUsRUFBRSxDQUFDO0lBQ3BDLElBQUlDLE1BQU0sS0FBS3pnQixTQUFTLEVBQUU7TUFDdEI5RSxNQUFNLENBQUN1bEIsTUFBTSxHQUFHTyxRQUFRLENBQUNQLE1BQU0sRUFBRSxFQUFFLENBQUM7SUFDeEM7RUFDSixDQUFDLE1BQU0sSUFBSUMsU0FBUyxLQUFLMWdCLFNBQVMsSUFBSTJnQixXQUFXLEtBQUszZ0IsU0FBUyxFQUFFO0lBQzdEOUUsTUFBTSxDQUFDcWxCLElBQUksR0FBR1MsUUFBUSxDQUFDTixTQUFTLEVBQUUsRUFBRSxDQUFDO0lBQ3JDeGxCLE1BQU0sQ0FBQ3NsQixNQUFNLEdBQUdRLFFBQVEsQ0FBQ0wsV0FBVyxFQUFFLEVBQUUsQ0FBQztFQUM3QyxDQUFDLE1BQU0sSUFBSUMsbUJBQW1CLEtBQUs1Z0IsU0FBUyxFQUFFO0lBQzFDOUUsTUFBTSxDQUFDcWxCLElBQUksR0FBR1MsUUFBUSxDQUFDSixtQkFBbUIsRUFBRSxFQUFFLENBQUM7RUFDbkQ7O0VBRUE7RUFDQSxJQUFJQyxNQUFNLElBQUlDLFlBQVksRUFBRTtJQUN4QixJQUFNRyxJQUFJLEdBQUdKLE1BQU0sS0FBSyxHQUFHLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBQztJQUNwQyxJQUFNSyxNQUFNLEdBQUdGLFFBQVEsQ0FBQ0YsWUFBWSxFQUFFLEVBQUUsQ0FBQztJQUN6QyxJQUFNSyxRQUFRLEdBQUdKLGNBQWMsR0FBR0MsUUFBUSxDQUFDRCxjQUFjLEVBQUUsRUFBRSxDQUFDLEdBQUcsQ0FBQztJQUNsRTdsQixNQUFNLENBQUNrbUIsUUFBUSxHQUFHSCxJQUFJLElBQUlDLE1BQU0sR0FBR0MsUUFBUSxHQUFHLEVBQUUsQ0FBQztFQUNyRCxDQUFDLE1BQU0sSUFBSWhCLEdBQUcsQ0FBQzl1QixRQUFRLENBQUMsR0FBRyxDQUFDLEVBQUU7SUFDMUI2SixNQUFNLENBQUNrbUIsUUFBUSxHQUFHLENBQUM7RUFDdkI7RUFFQSxPQUFPbG1CLE1BQU07QUFDakI7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNPLFNBQVNtbUIsa0JBQWtCQSxDQUFDbEIsR0FBRyxFQUFFO0VBQ3BDLElBQU1tQixVQUFVLEdBQUdwQixtQkFBbUIsQ0FBQ0MsR0FBRyxDQUFDO0VBQzNDLElBQUksQ0FBQ21CLFVBQVUsRUFBRTs7RUFFakI7RUFDQSxJQUFRN0csSUFBSSxHQUFpRDZHLFVBQVUsQ0FBL0Q3RyxJQUFJO0lBQUVELEtBQUssR0FBMEM4RyxVQUFVLENBQXpEOUcsS0FBSztJQUFFRCxHQUFHLEdBQXFDK0csVUFBVSxDQUFsRC9HLEdBQUc7SUFBRWdHLElBQUksR0FBK0JlLFVBQVUsQ0FBN0NmLElBQUk7SUFBRUMsTUFBTSxHQUF1QmMsVUFBVSxDQUF2Q2QsTUFBTTtJQUFFQyxNQUFNLEdBQWVhLFVBQVUsQ0FBL0JiLE1BQU07SUFBRVcsUUFBUSxHQUFLRSxVQUFVLENBQXZCRixRQUFRO0VBRXhELElBQU1HLEdBQUcsR0FBRyxJQUFJM0IsSUFBSSxDQUFDLENBQUM7RUFDdEIsSUFBTTEzQixDQUFDLEdBQUd1eUIsSUFBSSxXQUFKQSxJQUFJLEdBQUk4RyxHQUFHLENBQUNDLFdBQVcsQ0FBQyxDQUFDO0VBQ25DLElBQU1sNEIsQ0FBQyxHQUFHa3hCLEtBQUssV0FBTEEsS0FBSyxHQUFLK0csR0FBRyxDQUFDRSxRQUFRLENBQUMsQ0FBQyxHQUFHLENBQUU7RUFDdkMsSUFBTW41QixDQUFDLEdBQUdpeUIsR0FBRyxXQUFIQSxHQUFHLEdBQUlnSCxHQUFHLENBQUNHLE9BQU8sQ0FBQyxDQUFDO0VBQzlCLElBQU1DLENBQUMsR0FBR3BCLElBQUksSUFBSSxDQUFDO0VBQ25CLElBQU1xQixHQUFHLEdBQUdwQixNQUFNLElBQUksQ0FBQztFQUN2QixJQUFNcUIsR0FBRyxHQUFHcEIsTUFBTSxJQUFJLENBQUM7RUFFdkIsSUFBSXFCLElBQUk7RUFFUixJQUFJVixRQUFRLEtBQUtwaEIsU0FBUyxFQUFFO0lBQ3hCLElBQU0raEIsU0FBUyxHQUFHbkMsSUFBSSxDQUFDb0MsR0FBRyxDQUFDOTVCLENBQUMsRUFBRW9CLENBQUMsR0FBRyxDQUFDLEVBQUVoQixDQUFDLEVBQUVxNUIsQ0FBQyxFQUFFQyxHQUFHLEVBQUVDLEdBQUcsQ0FBQyxHQUFJVCxRQUFRLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxJQUFLO0lBQ2xGVSxJQUFJLEdBQUcsSUFBSWxDLElBQUksQ0FBQ21DLFNBQVMsQ0FBQztFQUM5QixDQUFDLE1BQU07SUFDSEQsSUFBSSxHQUFHLElBQUlsQyxJQUFJLENBQUMsQ0FBQztJQUNqQixJQUFJbkYsSUFBSSxFQUFFcUgsSUFBSSxDQUFDRyxXQUFXLENBQUN4SCxJQUFJLENBQUM7SUFDaEMsSUFBSUQsS0FBSyxFQUFFc0gsSUFBSSxDQUFDSSxRQUFRLENBQUMxSCxLQUFLLEdBQUcsQ0FBQyxDQUFDO0lBQ25DLElBQUlELEdBQUcsRUFBRXVILElBQUksQ0FBQ0ssT0FBTyxDQUFDNUgsR0FBRyxDQUFDO0lBQzFCdUgsSUFBSSxDQUFDTSxRQUFRLENBQUNULENBQUMsQ0FBQztJQUNoQkcsSUFBSSxDQUFDTyxVQUFVLENBQUNULEdBQUcsQ0FBQztJQUNwQkUsSUFBSSxDQUFDUSxVQUFVLENBQUNULEdBQUcsQ0FBQztFQUN4QjtFQUVBLElBQUksQ0FBQ3BILElBQUksSUFBSSxDQUFDRCxLQUFLLElBQUksQ0FBQ0QsR0FBRyxFQUFFO0lBQ3pCO0lBQ0EsSUFBSXVILElBQUksR0FBR1AsR0FBRyxFQUFFO01BQ1pPLElBQUksQ0FBQ0ssT0FBTyxDQUFDTCxJQUFJLENBQUNKLE9BQU8sQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDO0lBQ3BDO0VBQ0o7RUFFQSxPQUFPSSxJQUFJO0FBQ2Y7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQSxJQUFNN29CLGFBQWEsR0FBRztFQUNsQjtBQUNKO0FBQ0E7QUFDQTtBQUNBO0VBQ0lzcEIsUUFBUSxFQUFFLElBQUk5TyxHQUFHLENBQUMsQ0FBQztFQUVuQjtBQUNKO0FBQ0E7QUFDQTtBQUNBO0VBQ0krTyxLQUFLLEVBQUUsSUFBSTtFQUVYO0FBQ0o7QUFDQTtBQUNBO0FBQ0E7RUFDSUMsUUFBUSxFQUFFLElBQUk7RUFFZDtBQUNKO0FBQ0E7QUFDQTtBQUNBO0VBQ0lDLFlBQVksRUFBRSxtQkFBbUI7RUFFakM7QUFDSjtBQUNBO0FBQ0E7QUFDQTtFQUNJQyxrQkFBa0IsRUFBRSx5QkFBeUI7RUFFN0M7QUFDSjtBQUNBO0FBQ0E7QUFDQTtFQUNJQyxvQkFBb0IsRUFBRSwyQkFBMkI7RUFFakQ7QUFDSjtBQUNBO0FBQ0E7RUFDSUMsU0FBUyxFQUFFO0lBQ1BDLFFBQVEsRUFBRSxpQ0FBaUM7SUFDM0N2SSxHQUFHLEVBQUUsMkJBQTJCO0lBQ2hDd0ksUUFBUSxFQUFFLGlDQUFpQztJQUMzQ0MsUUFBUSxFQUFFLGlDQUFpQztJQUMzQ3pDLElBQUksRUFBRSw0QkFBNEI7SUFDbEMwQyxTQUFTLEVBQUUsa0NBQWtDO0lBQzdDQyxTQUFTLEVBQUUsa0NBQWtDO0lBQzdDMUMsTUFBTSxFQUFFLDhCQUE4QjtJQUN0QzJDLFdBQVcsRUFBRSxvQ0FBb0M7SUFDakRDLFdBQVcsRUFBRSxvQ0FBb0M7SUFDakQzQyxNQUFNLEVBQUUsOEJBQThCO0lBQ3RDNEMsV0FBVyxFQUFFLG9DQUFvQztJQUNqREMsV0FBVyxFQUFFO0VBQ2pCLENBQUM7RUFFRDtBQUNKO0FBQ0E7QUFDQTtBQUNBO0VBQ0lDLFFBQVEsMDZCQU9QO0VBRUQ7QUFDSjtBQUNBO0FBQ0E7QUFDQTtFQUNJQyxTQUFTLEVBQUUsT0FBTztFQUVsQjtBQUNKO0FBQ0E7QUFDQTtBQUNBO0VBQ0lDLFlBQVksRUFBRSxZQUFZO0VBRTFCO0FBQ0o7QUFDQTtBQUNBO0FBQ0E7RUFDSUMsV0FBVyxFQUFFLFNBQVM7RUFFdEI7QUFDSjtBQUNBO0FBQ0E7QUFDQTtFQUNJQyxZQUFZLEVBQUU7SUFDVmpmLE1BQU0sRUFBRSxRQUFRO0lBQ2hCNlYsR0FBRyxFQUFFLEtBQUs7SUFDVnFKLElBQUksRUFBRSxNQUFNO0lBQ1pyRCxJQUFJLEVBQUUsTUFBTTtJQUNac0QsS0FBSyxFQUFFLE9BQU87SUFDZHJELE1BQU0sRUFBRSxRQUFRO0lBQ2hCc0QsT0FBTyxFQUFFLFNBQVM7SUFDbEJyRCxNQUFNLEVBQUUsUUFBUTtJQUNoQnNELE9BQU8sRUFBRTtFQUNiLENBQUM7RUFFRDtBQUNKO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7RUFDSXBmLFNBQVMsV0FBVEEsU0FBU0EsQ0FBQXpSLEtBQUEsRUFVRDtJQUFBLElBQUFFLElBQUEsR0FBQUYsS0FBQSxjQUFKLENBQUMsQ0FBQyxHQUFBQSxLQUFBO01BVEZ3dkIsWUFBWSxHQUFBdHZCLElBQUEsQ0FBWnN2QixZQUFZO01BQ1pDLGtCQUFrQixHQUFBdnZCLElBQUEsQ0FBbEJ1dkIsa0JBQWtCO01BQ2xCRSxTQUFTLEdBQUF6dkIsSUFBQSxDQUFUeXZCLFNBQVM7TUFDVFUsUUFBUSxHQUFBbndCLElBQUEsQ0FBUm13QixRQUFRO01BQ1JDLFNBQVMsR0FBQXB3QixJQUFBLENBQVRvd0IsU0FBUztNQUNUQyxZQUFZLEdBQUFyd0IsSUFBQSxDQUFacXdCLFlBQVk7TUFDWkMsV0FBVyxHQUFBdHdCLElBQUEsQ0FBWHN3QixXQUFXO01BQ1hDLFlBQVksR0FBQXZ3QixJQUFBLENBQVp1d0IsWUFBWTtNQUNabGYsb0JBQW9CLEdBQUFyUixJQUFBLENBQXBCcVIsb0JBQW9CO0lBRXBCLElBQUlpZSxZQUFZLEVBQUU7TUFDZCxJQUFJLENBQUNBLFlBQVksR0FBR0EsWUFBWTtJQUNwQztJQUVBLElBQUlDLGtCQUFrQixFQUFFO01BQ3BCLElBQUksQ0FBQ0Esa0JBQWtCLEdBQUdBLGtCQUFrQjtJQUNoRDtJQUVBLElBQUlFLFNBQVMsRUFBRTtNQUNYLElBQUksQ0FBQ0EsU0FBUyxHQUFBaDdCLE1BQUEsQ0FBQTBtQixNQUFBLEtBQVEsSUFBSSxDQUFDc1UsU0FBUyxFQUFLQSxTQUFTLENBQUU7SUFDeEQ7SUFFQSxJQUFJVSxRQUFRLEVBQUU7TUFDVixJQUFJLENBQUNBLFFBQVEsR0FBR0EsUUFBUTtJQUM1QjtJQUVBLElBQUlDLFNBQVMsRUFBRTtNQUNYLElBQUksQ0FBQ0EsU0FBUyxHQUFHQSxTQUFTO0lBQzlCO0lBRUEsSUFBSUMsWUFBWSxFQUFFO01BQ2QsSUFBSSxDQUFDQSxZQUFZLEdBQUdBLFlBQVk7SUFDcEM7SUFFQSxJQUFJQyxXQUFXLEVBQUU7TUFDYixJQUFJLENBQUNBLFdBQVcsR0FBR0EsV0FBVztJQUNsQztJQUVBLElBQUlDLFlBQVksRUFBRTtNQUNkLElBQUksQ0FBQ0EsWUFBWSxHQUFBOTdCLE1BQUEsQ0FBQTBtQixNQUFBLEtBQVEsSUFBSSxDQUFDb1YsWUFBWSxFQUFLQSxZQUFZLENBQUU7SUFDakU7SUFFQSxJQUFJbGYsb0JBQW9CLEVBQUU7TUFDdEIsSUFBSTtRQUNBLElBQU11ZixJQUFJLEdBQUdudEIsSUFBSSxDQUFDc0gsS0FBSyxDQUFDc0csb0JBQW9CLENBQUM7UUFDN0MsSUFBTXdmLEtBQUssR0FBR3A4QixNQUFNLENBQUN3d0IsSUFBSSxDQUFDMkwsSUFBSSxDQUFDTCxZQUFZLENBQUMsQ0FBQ3ZZLE1BQU0sQ0FBQyxVQUFDOFksTUFBTSxFQUFFdjNCLEdBQUcsRUFBSztVQUNqRSxJQUFNdzNCLFFBQVEsR0FBR3gzQixHQUFHLENBQUNKLEtBQUssQ0FBQyxHQUFHLENBQUMsQ0FBQzZpQixHQUFHLENBQUMsQ0FBQztVQUNyQztVQUNBOFUsTUFBTSxDQUFDQyxRQUFRLENBQUMsR0FBR0gsSUFBSSxDQUFDTCxZQUFZLENBQUNoM0IsR0FBRyxDQUFDO1VBQ3pDLE9BQU91M0IsTUFBTTtRQUNqQixDQUFDLEVBQUUsQ0FBQyxDQUFDLENBQUM7UUFFTixJQUFJLENBQUNQLFlBQVksR0FBQTk3QixNQUFBLENBQUEwbUIsTUFBQSxLQUFRLElBQUksQ0FBQ29WLFlBQVksRUFBS00sS0FBSyxDQUFFO01BQzFELENBQUMsQ0FBQyxPQUFPemlCLEtBQUssRUFBRTtRQUNaO01BQUE7SUFFUjtFQUNKLENBQUM7RUFFRDtBQUNKO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7RUFDSW9ELEdBQUcsV0FBSEEsR0FBR0EsQ0FBQy9WLEdBQUcsRUFBRWl6QixJQUFJLEVBQVM7SUFBQSxJQUFBdjJCLEtBQUE7SUFBQSxJQUFidTJCLElBQUk7TUFBSkEsSUFBSSxHQUFHLElBQUk7SUFBQTtJQUNoQixJQUFJc0MsU0FBUyxHQUFHdEMsSUFBSSxJQUFJanpCLEdBQUcsQ0FBQzdDLElBQUksQ0FBQyxJQUFJLENBQUMwMkIsWUFBWSxDQUFDO0lBQ25ELElBQUkwQixTQUFTLElBQUksT0FBT0EsU0FBUyxLQUFLLFFBQVEsRUFBRUEsU0FBUyxHQUFHL0Msa0JBQWtCLENBQUMrQyxTQUFTLENBQUM7SUFDekYsSUFBSSxDQUFDQSxTQUFTLEVBQUU7SUFDaEJ2MUIsR0FBRyxDQUFDN0MsSUFBSSxDQUFDLElBQUksQ0FBQzAyQixZQUFZLEVBQUUwQixTQUFTLENBQUMsQ0FBQ2h2QixJQUFJLENBQUMsSUFBSSxDQUFDbXVCLFFBQVEsQ0FBQyxDQUNyRHgxQixHQUFHLENBQUMsQ0FBQyxDQUFDbVgsT0FBTyxDQUFDLFVBQUFLLEVBQUU7TUFBQSxPQUFJaGEsS0FBSSxDQUFDZzNCLFFBQVEsQ0FBQzNkLEdBQUcsQ0FBQ1csRUFBRSxDQUFDO0lBQUEsRUFBQztJQUMvQyxJQUFJLENBQUM4ZSxPQUFPLENBQUN4MUIsR0FBRyxDQUFDO0lBQ2pCLElBQUksQ0FBQ3kxQixLQUFLLENBQUMsQ0FBQztFQUNoQixDQUFDO0VBRUQ7QUFDSjtBQUNBO0FBQ0E7QUFDQTtFQUNJRCxPQUFPLFdBQVBBLE9BQU9BLENBQUN4MUIsR0FBRyxFQUFFO0lBQUEsSUFBQVksTUFBQTtJQUNULElBQUksQ0FBQ3FRLE1BQU0sQ0FBQ3lrQixvQkFBb0IsRUFBRTtNQUM5QjtNQUNBMTFCLEdBQUcsQ0FBQzdDLElBQUksQ0FBQyxJQUFJLENBQUMyMkIsa0JBQWtCLEVBQUUsSUFBSSxDQUFDO01BQ3ZDO0lBQ0osQ0FBQyxNQUFNLElBQUksQ0FBQyxJQUFJLENBQUNGLFFBQVEsRUFBRTtNQUN2QjtNQUNBLElBQUksQ0FBQ0EsUUFBUSxHQUFHLElBQUk4QixvQkFBb0IsQ0FBQyxVQUFBelgsT0FBTyxFQUFJO1FBQ2hEQSxPQUFPLENBQUM1SCxPQUFPLENBQUMsVUFBQXNmLEtBQUssRUFBSTtVQUNyQnI1QixDQUFDLENBQUNxNUIsS0FBSyxDQUFDMzNCLE1BQU0sQ0FBQyxDQUFDYixJQUFJLENBQUN5RCxNQUFJLENBQUNrekIsa0JBQWtCLEVBQUU2QixLQUFLLENBQUNDLGNBQWMsQ0FBQztVQUNuRTtRQUNKLENBQUMsQ0FBQztNQUNOLENBQUMsRUFBRTtRQUNDQyxJQUFJLEVBQUUsSUFBSTtRQUFFO1FBQ1pDLFNBQVMsRUFBRSxDQUFDLENBQUU7TUFDbEIsQ0FBQyxDQUFDO0lBQ047SUFFQTkxQixHQUFHLENBQUNkLEdBQUcsQ0FBQyxDQUFDLENBQUNtWCxPQUFPLENBQUMsVUFBQUssRUFBRTtNQUFBLE9BQUk5VixNQUFJLENBQUNnekIsUUFBUSxDQUFDNEIsT0FBTyxDQUFDOWUsRUFBRSxDQUFDO0lBQUEsRUFBQztFQUN0RCxDQUFDO0VBRUQ7QUFDSjtBQUNBO0FBQ0E7QUFDQTtFQUNJcWYsU0FBUyxXQUFUQSxTQUFTQSxDQUFDcmYsRUFBRSxFQUFFO0lBQ1YsSUFBSSxJQUFJLENBQUNrZCxRQUFRLEVBQUU7TUFDZixJQUFJLENBQUNBLFFBQVEsQ0FBQ21DLFNBQVMsQ0FBQ3JmLEVBQUUsQ0FBQztNQUMzQjtJQUNKO0VBQ0osQ0FBQztFQUVEO0FBQ0o7QUFDQTtBQUNBO0FBQ0E7QUFDQTtFQUNJc2YsbUJBQW1CLFdBQW5CQSxtQkFBbUJBLENBQUNoMkIsR0FBRyxFQUFFO0lBQ3JCLE9BQU9BLEdBQUcsQ0FBQzdDLElBQUksQ0FBQyxJQUFJLENBQUMyMkIsa0JBQWtCLENBQUMsSUFBSTl6QixHQUFHLENBQUNqQyxFQUFFLENBQUMsVUFBVSxDQUFDO0VBQ2xFLENBQUM7RUFFRDtBQUNKO0FBQ0E7QUFDQTtFQUNJMDNCLEtBQUssV0FBTEEsS0FBS0EsQ0FBQSxFQUFHO0lBQUEsSUFBQWwwQixNQUFBO0lBQ0osSUFBSSxDQUFDLElBQUksQ0FBQ295QixLQUFLLElBQUksSUFBSSxDQUFDRCxRQUFRLENBQUN1QyxJQUFJLEdBQUcsQ0FBQyxFQUFFO01BQ3ZDLElBQUksQ0FBQ0MsR0FBRyxDQUFDLENBQUM7TUFDVixJQUFJLENBQUN2QyxLQUFLLEdBQUcxdkIsV0FBVyxDQUFDO1FBQUEsT0FBTTFDLE1BQUksQ0FBQzIwQixHQUFHLENBQUMsQ0FBQztNQUFBLEdBQUUsSUFBSSxDQUFDO0lBQ3BEO0VBQ0osQ0FBQztFQUVEO0FBQ0o7QUFDQTtBQUNBO0VBQ0lDLElBQUksV0FBSkEsSUFBSUEsQ0FBQSxFQUFHO0lBQ0hweUIsYUFBYSxDQUFDLElBQUksQ0FBQzR2QixLQUFLLENBQUM7SUFDekIsSUFBSSxDQUFDQSxLQUFLLEdBQUcsSUFBSTtJQUNqQixJQUFJLENBQUNDLFFBQVEsQ0FBQ3dDLFVBQVUsQ0FBQyxDQUFDO0lBQzFCLElBQUksQ0FBQ3hDLFFBQVEsR0FBRyxJQUFJO0lBQ3BCO0VBQ0osQ0FBQztFQUVEO0FBQ0o7QUFDQTtBQUNBO0VBQ0lzQyxHQUFHLFdBQUhBLEdBQUdBLENBQUEsRUFBRztJQUFBLElBQUFoekIsTUFBQTtJQUNGLElBQUksQ0FBQ3d3QixRQUFRLENBQUNyZCxPQUFPLENBQUMsVUFBQUssRUFBRSxFQUFJO01BQ3hCO01BQ0EsSUFBSSxDQUFDNVYsUUFBUSxDQUFDdTFCLElBQUksQ0FBQ0MsUUFBUSxDQUFDNWYsRUFBRSxDQUFDLEVBQUU7UUFDN0J4VCxNQUFJLENBQUN3d0IsUUFBUSxVQUFPLENBQUNoZCxFQUFFLENBQUM7UUFDeEJ4VCxNQUFJLENBQUM2eUIsU0FBUyxDQUFDcmYsRUFBRSxDQUFDO1FBQ2xCO01BQ0o7TUFFQSxJQUFNMVcsR0FBRyxHQUFHMUQsQ0FBQyxDQUFDb2EsRUFBRSxDQUFDO01BQ2pCLElBQU11YyxJQUFJLEdBQUdqekIsR0FBRyxDQUFDN0MsSUFBSSxDQUFDK0YsTUFBSSxDQUFDMndCLFlBQVksQ0FBQzs7TUFFeEM7TUFDQSxJQUFJLENBQUNaLElBQUksSUFBSSxDQUFDL3ZCLE1BQUksQ0FBQzh5QixtQkFBbUIsQ0FBQ2gyQixHQUFHLENBQUMsRUFBRTtRQUN6QztNQUNKO01BRUEsSUFBTTB5QixHQUFHLEdBQUcsSUFBSTNCLElBQUksQ0FBQyxDQUFDO01BRXRCLElBQUlrQyxJQUFJLElBQUlQLEdBQUcsRUFBRTtRQUNiO1FBQ0ExeUIsR0FBRyxDQUFDZ0IsUUFBUSxDQUFDa0MsTUFBSSxDQUFDMHhCLFlBQVksQ0FBQztRQUMvQjF4QixNQUFJLENBQUN3d0IsUUFBUSxVQUFPLENBQUNoZCxFQUFFLENBQUM7UUFDeEJ4VCxNQUFJLENBQUM2eUIsU0FBUyxDQUFDcmYsRUFBRSxDQUFDO1FBQ2xCO01BQ0o7O01BRUE7TUFDQSxJQUFNNmYsSUFBSSxHQUFHdEQsSUFBSSxHQUFHUCxHQUFHO01BQ3ZCLElBQU1xQyxJQUFJLEdBQUduYyxJQUFJLENBQUM0ZCxLQUFLLENBQUNELElBQUksSUFBSSxJQUFJLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLENBQUMsQ0FBQztNQUNyRCxJQUFNdkIsS0FBSyxHQUFHcGMsSUFBSSxDQUFDNGQsS0FBSyxDQUFFRCxJQUFJLElBQUksSUFBSSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxDQUFDLElBQUssSUFBSSxHQUFHLEVBQUUsR0FBRyxFQUFFLENBQUMsQ0FBQztNQUMzRSxJQUFNdEIsT0FBTyxHQUFHcmMsSUFBSSxDQUFDNGQsS0FBSyxDQUFFRCxJQUFJLElBQUksSUFBSSxHQUFHLEVBQUUsR0FBRyxFQUFFLENBQUMsSUFBSyxJQUFJLEdBQUcsRUFBRSxDQUFDLENBQUM7TUFDbkUsSUFBTXJCLE9BQU8sR0FBR3RjLElBQUksQ0FBQzRkLEtBQUssQ0FBRUQsSUFBSSxJQUFJLElBQUksR0FBRyxFQUFFLENBQUMsR0FBSSxJQUFJLENBQUM7TUFFdkQsSUFBTUUsU0FBUyxHQUFHejJCLEdBQUcsQ0FBQ3JELElBQUksQ0FBQ3VHLE1BQUksQ0FBQzh3QixTQUFTLENBQUNDLFFBQVEsQ0FBQztNQUNuRCxJQUFNeUMsSUFBSSxHQUFHMTJCLEdBQUcsQ0FBQ3JELElBQUksQ0FBQ3VHLE1BQUksQ0FBQzh3QixTQUFTLENBQUN0SSxHQUFHLENBQUM7TUFDekMsSUFBTWlMLFNBQVMsR0FBRzMyQixHQUFHLENBQUNyRCxJQUFJLENBQUN1RyxNQUFJLENBQUM4d0IsU0FBUyxDQUFDRSxRQUFRLENBQUM7TUFDbkQsSUFBTTBDLFNBQVMsR0FBRzUyQixHQUFHLENBQUNyRCxJQUFJLENBQUN1RyxNQUFJLENBQUM4d0IsU0FBUyxDQUFDRyxRQUFRLENBQUM7TUFDbkQsSUFBTTBDLEtBQUssR0FBRzcyQixHQUFHLENBQUNyRCxJQUFJLENBQUN1RyxNQUFJLENBQUM4d0IsU0FBUyxDQUFDdEMsSUFBSSxDQUFDO01BQzNDLElBQU1vRixVQUFVLEdBQUc5MkIsR0FBRyxDQUFDckQsSUFBSSxDQUFDdUcsTUFBSSxDQUFDOHdCLFNBQVMsQ0FBQ0ksU0FBUyxDQUFDO01BQ3JELElBQU0yQyxVQUFVLEdBQUcvMkIsR0FBRyxDQUFDckQsSUFBSSxDQUFDdUcsTUFBSSxDQUFDOHdCLFNBQVMsQ0FBQ0ssU0FBUyxDQUFDO01BQ3JELElBQU0yQyxPQUFPLEdBQUdoM0IsR0FBRyxDQUFDckQsSUFBSSxDQUFDdUcsTUFBSSxDQUFDOHdCLFNBQVMsQ0FBQ3JDLE1BQU0sQ0FBQztNQUMvQyxJQUFNc0YsWUFBWSxHQUFHajNCLEdBQUcsQ0FBQ3JELElBQUksQ0FBQ3VHLE1BQUksQ0FBQzh3QixTQUFTLENBQUNNLFdBQVcsQ0FBQztNQUN6RCxJQUFNNEMsWUFBWSxHQUFHbDNCLEdBQUcsQ0FBQ3JELElBQUksQ0FBQ3VHLE1BQUksQ0FBQzh3QixTQUFTLENBQUNPLFdBQVcsQ0FBQztNQUN6RCxJQUFNNEMsT0FBTyxHQUFHbjNCLEdBQUcsQ0FBQ3JELElBQUksQ0FBQ3VHLE1BQUksQ0FBQzh3QixTQUFTLENBQUNwQyxNQUFNLENBQUM7TUFDL0MsSUFBTXdGLFlBQVksR0FBR3AzQixHQUFHLENBQUNyRCxJQUFJLENBQUN1RyxNQUFJLENBQUM4d0IsU0FBUyxDQUFDUSxXQUFXLENBQUM7TUFDekQsSUFBTTZDLFlBQVksR0FBR3IzQixHQUFHLENBQUNyRCxJQUFJLENBQUN1RyxNQUFJLENBQUM4d0IsU0FBUyxDQUFDUyxXQUFXLENBQUM7TUFFekQsSUFBTUssWUFBWSxHQUFBOTdCLE1BQUEsQ0FBQTBtQixNQUFBLEtBQVF4YyxNQUFJLENBQUM0eEIsWUFBWSxFQUFLOTBCLEdBQUcsQ0FBQzdDLElBQUksQ0FBQytGLE1BQUksQ0FBQzZ3QixvQkFBb0IsQ0FBQyxDQUFFO01BRXJGL3pCLEdBQUcsQ0FBQ2dCLFFBQVEsQ0FBQ2tDLE1BQUksQ0FBQzJ4QixXQUFXLENBQUM7TUFDOUI0QixTQUFTLENBQUNsd0IsSUFBSSxDQUFDdXVCLFlBQVksQ0FBQ2pmLE1BQU0sQ0FBQztNQUNuQzhnQixTQUFTLENBQUN0M0IsSUFBSSxDQUFDMDFCLElBQUksQ0FBQztNQUNwQjZCLFNBQVMsQ0FBQ3J3QixJQUFJLENBQUN3dUIsSUFBSSxLQUFLLENBQUMsR0FBR0QsWUFBWSxDQUFDcEosR0FBRyxHQUFHb0osWUFBWSxDQUFDQyxJQUFJLENBQUM7TUFDakUyQixJQUFJLENBQUNZLFdBQVcsQ0FBQ3AwQixNQUFJLENBQUN5eEIsU0FBUyxFQUFFSSxJQUFJLEtBQUssQ0FBQyxDQUFDO01BQzVDK0IsVUFBVSxDQUFDejNCLElBQUksQ0FBQzIxQixLQUFLLENBQUM7TUFDdEIrQixVQUFVLENBQUN4d0IsSUFBSSxDQUFDeXVCLEtBQUssS0FBSyxDQUFDLEdBQUdGLFlBQVksQ0FBQ3BELElBQUksR0FBR29ELFlBQVksQ0FBQ0UsS0FBSyxDQUFDO01BQ3JFNkIsS0FBSyxDQUFDUyxXQUFXLENBQUNwMEIsTUFBSSxDQUFDeXhCLFNBQVMsRUFBRUksSUFBSSxLQUFLLENBQUMsSUFBSUMsS0FBSyxLQUFLLENBQUMsQ0FBQztNQUM1RGlDLFlBQVksQ0FBQzUzQixJQUFJLENBQUM0MUIsT0FBTyxDQUFDO01BQzFCaUMsWUFBWSxDQUFDM3dCLElBQUksQ0FBQzB1QixPQUFPLEtBQUssQ0FBQyxHQUFHSCxZQUFZLENBQUNuRCxNQUFNLEdBQUdtRCxZQUFZLENBQUNHLE9BQU8sQ0FBQztNQUM3RStCLE9BQU8sQ0FBQ00sV0FBVyxDQUFDcDBCLE1BQUksQ0FBQ3l4QixTQUFTLEVBQUVJLElBQUksS0FBSyxDQUFDLElBQUlDLEtBQUssS0FBSyxDQUFDLElBQUlDLE9BQU8sS0FBSyxDQUFDLENBQUM7TUFDL0VtQyxZQUFZLENBQUMvM0IsSUFBSSxDQUFDNjFCLE9BQU8sQ0FBQztNQUMxQm1DLFlBQVksQ0FBQzl3QixJQUFJLENBQUMydUIsT0FBTyxLQUFLLENBQUMsR0FBR0osWUFBWSxDQUFDbEQsTUFBTSxHQUFHa0QsWUFBWSxDQUFDSSxPQUFPLENBQUM7TUFDN0VpQyxPQUFPLENBQUNHLFdBQVcsQ0FBQ3AwQixNQUFJLENBQUN5eEIsU0FBUyxFQUFFSSxJQUFJLEtBQUssQ0FBQyxJQUFJQyxLQUFLLEtBQUssQ0FBQyxJQUFJQyxPQUFPLEtBQUssQ0FBQyxJQUFJQyxPQUFPLEtBQUssQ0FBQyxDQUFDO0lBQ3BHLENBQUMsQ0FBQztJQUVGLElBQUksSUFBSSxDQUFDeEIsUUFBUSxDQUFDdUMsSUFBSSxLQUFLLENBQUMsRUFBRTtNQUMxQixJQUFJLENBQUNFLElBQUksQ0FBQyxDQUFDO0lBQ2Y7RUFDSjtBQUNKLENBQUM7QUFFRCxpRUFBZS9yQixhQUFhLEU7Ozs7Ozs7Ozs7Ozs7O0FDNWpCckIsSUFBTW10QixZQUFZLEdBQUc7RUFDeEJDLE1BQU0sRUFBRSxFQUFFO0VBQ1ZDLEtBQUssRUFBRSxFQUFFO0VBQ1RDLElBQUksRUFBRSxFQUFFO0VBQ1JDLEVBQUUsRUFBRSxFQUFFO0VBQ05DLEtBQUssRUFBRSxFQUFFO0VBQ1RDLElBQUksRUFBRTtBQUNWLENBQUMsQzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBRVAwQztBQUUzQyxJQUFNRSxtQkFBbUIsR0FBRyxTQUF0QkEsbUJBQW1CQSxDQUFJQyxjQUFjLEVBQUVDLE9BQU8sRUFBSztFQUNyREQsY0FBYyxDQUFDeGpCLElBQUksQ0FBQyxVQUFDMGpCLEdBQUcsRUFBRUMsSUFBSSxFQUFLO0lBQy9CLElBQU1DLEtBQUssR0FBRzk3QixDQUFDLENBQUM2N0IsSUFBSSxDQUFDO0lBQ3JCLElBQUlELEdBQUcsS0FBS0QsT0FBTyxFQUFFO01BQ2pCRyxLQUFLLENBQUNwNUIsSUFBSSxDQUFDLGNBQWMsRUFBRSxLQUFLLENBQUMsQ0FBQ2tSLElBQUksQ0FBQyxTQUFTLEVBQUUsS0FBSyxDQUFDO01BQ3hEO0lBQ0o7SUFFQWtvQixLQUFLLENBQUNwNUIsSUFBSSxDQUFDLGNBQWMsRUFBRSxJQUFJLENBQUMsQ0FBQ2tSLElBQUksQ0FBQyxTQUFTLEVBQUUsSUFBSSxDQUFDLENBQUM1TyxPQUFPLENBQUMsT0FBTyxDQUFDO0lBQ3ZFODJCLEtBQUssQ0FBQzkyQixPQUFPLENBQUMsUUFBUSxDQUFDO0VBQzNCLENBQUMsQ0FBQztBQUNOLENBQUM7QUFFRCxJQUFNKzJCLDJCQUEyQixHQUFHLFNBQTlCQSwyQkFBMkJBLENBQUlDLFdBQVcsRUFBRUMsVUFBVSxFQUFLO0VBQzdELFFBQVEsSUFBSTtJQUNaLEtBQUtBLFVBQVUsR0FBR0QsV0FBVztNQUFFLE9BQU8sQ0FBQztJQUN2QyxLQUFLQyxVQUFVLEdBQUcsQ0FBQztNQUFFLE9BQU9ELFdBQVc7SUFDdkM7TUFBUyxPQUFPQyxVQUFVO0VBQzFCO0FBQ0osQ0FBQztBQUVELElBQU1DLGlCQUFpQixHQUFHLFNBQXBCQSxpQkFBaUJBLENBQUdSLGNBQWM7RUFBQSxPQUFJLFVBQUE3L0IsQ0FBQyxFQUFJO0lBQzdDLElBQVFzZ0MsT0FBTyxHQUFLdGdDLENBQUMsQ0FBYnNnQyxPQUFPO0lBQ2YsSUFBTVIsT0FBTyxHQUFHRCxjQUFjLENBQUM1c0IsS0FBSyxDQUFDalQsQ0FBQyxDQUFDOEUsYUFBYSxDQUFDO0lBQ3JELElBQU15N0IscUJBQXFCLEdBQUdWLGNBQWMsQ0FBQ3IrQixNQUFNLEdBQUcsQ0FBQztJQUV2RCxJQUFJWCxNQUFNLENBQUN1aUIsTUFBTSxDQUFDZ2Msb0RBQVksQ0FBQyxDQUFDLzBCLFFBQVEsQ0FBQ2kyQixPQUFPLENBQUMsRUFBRTtNQUMvQ3RnQyxDQUFDLENBQUM0RSxjQUFjLENBQUMsQ0FBQztNQUNsQjVFLENBQUMsQ0FBQ3dnQyxlQUFlLENBQUMsQ0FBQztJQUN2QjtJQUVBLFFBQVFGLE9BQU87TUFDZixLQUFLbEIsb0RBQVksQ0FBQ0csSUFBSTtNQUN0QixLQUFLSCxvREFBWSxDQUFDSSxFQUFFO1FBQUU7VUFDbEIsSUFBTWlCLFdBQVcsR0FBR1AsMkJBQTJCLENBQUNLLHFCQUFxQixFQUFFVCxPQUFPLEdBQUcsQ0FBQyxDQUFDO1VBQ25GRCxjQUFjLENBQUM5NEIsR0FBRyxDQUFDMDVCLFdBQVcsQ0FBQyxDQUFDdDNCLE9BQU8sQ0FBQyxPQUFPLENBQUM7VUFDaER5MkIsbUJBQW1CLENBQUNDLGNBQWMsRUFBRUMsT0FBTyxHQUFHLENBQUMsQ0FBQztVQUNoRDtRQUNKO01BQ0EsS0FBS1Ysb0RBQVksQ0FBQ0ssS0FBSztNQUN2QixLQUFLTCxvREFBWSxDQUFDTSxJQUFJO1FBQUU7VUFDcEIsSUFBTWdCLFdBQVcsR0FBR1IsMkJBQTJCLENBQUNLLHFCQUFxQixFQUFFVCxPQUFPLEdBQUcsQ0FBQyxDQUFDO1VBQ25GRCxjQUFjLENBQUM5NEIsR0FBRyxDQUFDMjVCLFdBQVcsQ0FBQyxDQUFDdjNCLE9BQU8sQ0FBQyxPQUFPLENBQUM7VUFDaER5MkIsbUJBQW1CLENBQUNDLGNBQWMsRUFBRUMsT0FBTyxHQUFHLENBQUMsQ0FBQztVQUNoRDtRQUNKO01BRUE7UUFBUztJQUNUO0VBQ0osQ0FBQztBQUFBO0FBRUQsaUVBQWUsVUFBQ2EsVUFBVSxFQUFFQyxZQUFZLEVBQUs7RUFDekMsSUFBTUMsZUFBZSxHQUFHRixVQUFVLENBQUNuOEIsSUFBSSxDQUFDbzhCLFlBQVksQ0FBQztFQUVyREQsVUFBVSxDQUFDajhCLEVBQUUsQ0FBQyxTQUFTLEVBQUVrOEIsWUFBWSxFQUFFUCxpQkFBaUIsQ0FBQ1EsZUFBZSxDQUFDLENBQUM7QUFDOUUsQ0FBQyxFOzs7Ozs7Ozs7Ozs7Ozs7OztBQ3pERDtBQUMwQztBQUUxQyxJQUFNQyxlQUFlLEdBQUc7RUFDcEJDLFVBQVUsRUFBRSxZQUFZO0VBQ3hCQyxVQUFVLEVBQUUsWUFBWTtFQUN4QkMsWUFBWSxFQUFFLGNBQWM7RUFDNUJDLGNBQWMsRUFBRSxnQkFBZ0I7RUFDaENDLFFBQVEsRUFBRSxVQUFVO0VBQ3BCQyxJQUFJLEVBQUUsTUFBTTtFQUNaQyxVQUFVLEVBQUUsWUFBWTtFQUN4QkMsYUFBYSxFQUFFLGVBQWU7RUFDOUJDLFNBQVMsRUFBRSxXQUFXO0VBQ3RCQyxNQUFNLEVBQUUsUUFBUTtFQUNoQkMsWUFBWSxFQUFFO0FBQ2xCLENBQUM7QUFFTSxTQUFTQyxxQkFBcUJBLENBQUNDLG9CQUFvQixFQUFFO0VBQUEsSUFBQXA5QixLQUFBO0VBQ3hELE9BQU8sVUFBQ3dXLEdBQUcsRUFBRTNCLFFBQVEsRUFBSztJQUN0QixJQUFNd29CLGNBQWMsR0FBR3hvQixRQUFRLENBQUNwVSxJQUFJLElBQUksQ0FBQyxDQUFDO0lBQzFDLElBQU02OEIsaUJBQWlCLEdBQUd6b0IsUUFBUSxDQUFDMG9CLE9BQU8sSUFBSSxDQUFDLENBQUM7SUFFaER2OUIsS0FBSSxDQUFDdzlCLHVCQUF1QixDQUFDSCxjQUFjLENBQUM7SUFDNUMsSUFBSUQsb0JBQW9CLEVBQUU7TUFDdEJwOUIsS0FBSSxDQUFDa2EsVUFBVSxDQUFDbWpCLGNBQWMsRUFBRUMsaUJBQWlCLENBQUM7SUFDdEQsQ0FBQyxNQUFNO01BQ0h0OUIsS0FBSSxDQUFDb1QsNkJBQTZCLENBQUNpcUIsY0FBYyxDQUFDO0lBQ3REO0VBQ0osQ0FBQztBQUNMO0FBQUMsSUFFb0JJLGtCQUFrQjtFQUNuQyxTQUFBQSxtQkFBWS8xQixNQUFNLEVBQUVvTixPQUFPLEVBQUU7SUFBQSxJQUFBNVEsTUFBQTtJQUN6QixJQUFJLENBQUN3RCxNQUFNLEdBQUdBLE1BQU07SUFDcEIsSUFBSSxDQUFDb04sT0FBTyxHQUFHQSxPQUFPO0lBQ3RCLElBQUksQ0FBQzRvQixtQkFBbUIsQ0FBQyxDQUFDO0lBQzFCO0lBQ0EsSUFBSSxDQUFDQyxjQUFjLENBQUMsQ0FBQztJQUVyQi85QixDQUFDLENBQUMsMEJBQTBCLENBQUMsQ0FBQ2tZLElBQUksQ0FBQyxVQUFDOGxCLEVBQUUsRUFBRXRnQyxLQUFLLEVBQUs7TUFDOUMsSUFBTW9ZLElBQUksR0FBR3BZLEtBQUssQ0FBQ3FZLFlBQVksQ0FBQyx3QkFBd0IsQ0FBQztNQUV6RHpSLE1BQUksQ0FBQzI1Qiw2QkFBNkIsQ0FBQ3ZnQyxLQUFLLEVBQUVvWSxJQUFJLENBQUM7SUFDbkQsQ0FBQyxDQUFDO0VBQ047RUFBQyxJQUFBNVYsTUFBQSxHQUFBMjlCLGtCQUFBLENBQUF0aEMsU0FBQTtFQUFBMkQsTUFBQSxDQUVEKzlCLDZCQUE2QixHQUE3QixTQUFBQSw2QkFBNkJBLENBQUNDLGNBQWMsRUFBRUMsV0FBVyxFQUFFO0lBQ3ZELFFBQVFBLFdBQVc7TUFDbkIsS0FBS3hCLGVBQWUsQ0FBQ1MsU0FBUztNQUM5QixLQUFLVCxlQUFlLENBQUNVLE1BQU07UUFBRTtVQUN6QjdCLHVEQUFnQixDQUFDeDdCLENBQUMsQ0FBQ2srQixjQUFjLENBQUMsRUFBRSxjQUFjLENBQUM7VUFDbkQ7UUFDSjtNQUVBO1FBQVM7SUFDVDtFQUNKOztFQUVBO0FBQ0o7QUFDQSxLQUZJO0VBQUFoK0IsTUFBQSxDQUdBNDlCLG1CQUFtQixHQUFuQixTQUFBQSxtQkFBbUJBLENBQUEsRUFBRztJQUFBLElBQUE3NEIsTUFBQTtJQUNsQmpGLENBQUMsQ0FBQyw4Q0FBOEMsRUFBRSxJQUFJLENBQUM4SCxNQUFNLENBQUMsQ0FBQ29RLElBQUksQ0FBQyxVQUFDN2IsQ0FBQyxFQUFFK2hDLEtBQUssRUFBSztNQUM5RSxJQUFNQyxNQUFNLEdBQUdyK0IsQ0FBQyxDQUFDbytCLEtBQUssQ0FBQzs7TUFFdkI7TUFDQSxJQUFJQyxNQUFNLENBQUMzN0IsSUFBSSxDQUFDLFlBQVksQ0FBQyxLQUFLbVMsU0FBUyxFQUFFO1FBQ3pDd3BCLE1BQU0sQ0FBQzk5QixFQUFFLENBQUMsT0FBTyxFQUFFLFlBQU07VUFDckIsSUFBSTg5QixNQUFNLENBQUN4OUIsSUFBSSxDQUFDLE9BQU8sQ0FBQyxLQUFLLElBQUksRUFBRTtZQUMvQnc5QixNQUFNLENBQUN6cUIsSUFBSSxDQUFDLFNBQVMsRUFBRSxLQUFLLENBQUM7WUFDN0J5cUIsTUFBTSxDQUFDeDlCLElBQUksQ0FBQyxPQUFPLEVBQUUsS0FBSyxDQUFDO1lBRTNCdzlCLE1BQU0sQ0FBQ3I1QixPQUFPLENBQUMsUUFBUSxDQUFDO1VBQzVCLENBQUMsTUFBTTtZQUNIcTVCLE1BQU0sQ0FBQ3g5QixJQUFJLENBQUMsT0FBTyxFQUFFLElBQUksQ0FBQztVQUM5QjtVQUVBb0UsTUFBSSxDQUFDNjRCLG1CQUFtQixDQUFDLENBQUM7UUFDOUIsQ0FBQyxDQUFDO01BQ047TUFFQU8sTUFBTSxDQUFDMzdCLElBQUksQ0FBQyxZQUFZLEVBQUUyN0IsTUFBTSxDQUFDenFCLElBQUksQ0FBQyxTQUFTLENBQUMsQ0FBQztJQUNyRCxDQUFDLENBQUM7RUFDTjs7RUFFQTtBQUNKO0FBQ0E7QUFDQSxLQUhJO0VBQUExVCxNQUFBLENBSUEwOUIsdUJBQXVCLEdBQXZCLFNBQUFBLHVCQUF1QkEsQ0FBQy84QixJQUFJLEVBQUU7SUFBQSxJQUFBK0YsTUFBQTtJQUMxQixJQUFNZ1IsUUFBUSxHQUFHL1csSUFBSSxDQUFDeTlCLHFCQUFxQjtJQUMzQyxJQUFNQyxVQUFVLEdBQUcxOUIsSUFBSSxDQUFDMjlCLG1CQUFtQjtJQUMzQyxJQUFNQyx3QkFBd0IsR0FBRyxJQUFJLENBQUN2cEIsT0FBTyxDQUFDdXBCLHdCQUF3QjtJQUN0RSxJQUFJQyxpQkFBaUIsR0FBRzc5QixJQUFJLENBQUM4OUIsb0JBQW9CO0lBRWpELElBQUkvbUIsUUFBUSxLQUFLLGFBQWEsSUFBSUEsUUFBUSxLQUFLLGNBQWMsRUFBRTtNQUMzRDtJQUNKO0lBRUEsSUFBSThtQixpQkFBaUIsRUFBRTtNQUNuQkEsaUJBQWlCLFVBQVFBLGlCQUFpQixNQUFHO0lBQ2pELENBQUMsTUFBTTtNQUNIQSxpQkFBaUIsVUFBUUQsd0JBQXdCLE1BQUc7SUFDeEQ7SUFFQXorQixDQUFDLENBQUMsZ0NBQWdDLEVBQUUsSUFBSSxDQUFDOEgsTUFBTSxDQUFDLENBQUNvUSxJQUFJLENBQUMsVUFBQzdiLENBQUMsRUFBRXVpQyxTQUFTLEVBQUs7TUFDcEUsSUFBTUMsVUFBVSxHQUFHNytCLENBQUMsQ0FBQzQrQixTQUFTLENBQUM7TUFDL0IsSUFBTUUsTUFBTSxHQUFHakosUUFBUSxDQUFDZ0osVUFBVSxDQUFDaCtCLElBQUksQ0FBQyx1QkFBdUIsQ0FBQyxFQUFFLEVBQUUsQ0FBQztNQUdyRSxJQUFJMDlCLFVBQVUsQ0FBQ3R1QixPQUFPLENBQUM2dUIsTUFBTSxDQUFDLEtBQUssQ0FBQyxDQUFDLEVBQUU7UUFDbkNsNEIsTUFBSSxDQUFDbTRCLGVBQWUsQ0FBQ0YsVUFBVSxFQUFFam5CLFFBQVEsRUFBRThtQixpQkFBaUIsQ0FBQztNQUNqRSxDQUFDLE1BQU07UUFDSDkzQixNQUFJLENBQUNvNEIsZ0JBQWdCLENBQUNILFVBQVUsRUFBRWpuQixRQUFRLEVBQUU4bUIsaUJBQWlCLENBQUM7TUFDbEU7SUFDSixDQUFDLENBQUM7RUFDTjs7RUFFQTtBQUNKO0FBQ0EsS0FGSTtFQUFBeCtCLE1BQUEsQ0FHQTY5QixjQUFjLEdBQWQsU0FBQUEsY0FBY0EsQ0FBQSxFQUFHO0lBQ2IsSUFBSXBwQixNQUFNLENBQUNzcUIsUUFBUSxDQUFDQyxJQUFJLElBQUl2cUIsTUFBTSxDQUFDc3FCLFFBQVEsQ0FBQ0MsSUFBSSxDQUFDanZCLE9BQU8sQ0FBQyxPQUFPLENBQUMsS0FBSyxDQUFDLEVBQUU7TUFDckUsSUFBTWt2QixVQUFVLEdBQUduL0IsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxDQUFDd29CLEdBQUcsYUFBVzdULE1BQU0sQ0FBQ3NxQixRQUFRLENBQUNDLElBQUksT0FBSSxDQUFDO01BQ3JFLElBQU1FLFdBQVcsR0FBR3AvQixDQUFDLE1BQUkyVSxNQUFNLENBQUNzcUIsUUFBUSxDQUFDQyxJQUFNLENBQUM7TUFFaEQsSUFBSUMsVUFBVSxDQUFDOWhDLE1BQU0sR0FBRyxDQUFDLEVBQUU7UUFDdkI4aEMsVUFBVSxDQUFDOStCLElBQUksQ0FBQyxNQUFNLENBQUMsQ0FDbEJ3RSxXQUFXLENBQUMsV0FBVyxDQUFDLENBQ3hCMmpCLEdBQUcsYUFBVzdULE1BQU0sQ0FBQ3NxQixRQUFRLENBQUNDLElBQUksT0FBSSxDQUFDLENBQ3ZDeDZCLFFBQVEsQ0FBQyxXQUFXLENBQUM7UUFFMUIwNkIsV0FBVyxDQUFDMTZCLFFBQVEsQ0FBQyxXQUFXLENBQUMsQ0FDNUI0UyxRQUFRLENBQUMsQ0FBQyxDQUNWelMsV0FBVyxDQUFDLFdBQVcsQ0FBQztNQUNqQztJQUNKO0VBQ0o7O0VBRUE7QUFDSjtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBTEk7RUFBQTNFLE1BQUEsQ0FNQWdULFlBQVksR0FBWixTQUFBQSxZQUFZQSxDQUFDcEwsTUFBTSxFQUFFO0lBQ2pCLE9BQU87TUFDSDRxQixZQUFZLEVBQUU7UUFDVjVXLElBQUksRUFBRTliLENBQUMsQ0FBQyxpQkFBaUIsRUFBRThILE1BQU0sQ0FBQztRQUNsQ2lVLEtBQUssRUFBRS9iLENBQUMsQ0FBQywrQkFBK0IsRUFBRThILE1BQU07TUFDcEQsQ0FBQztNQUNEK3FCLGVBQWUsRUFBRTtRQUNiL1csSUFBSSxFQUFFOWIsQ0FBQyxDQUFDLG9CQUFvQixFQUFFOEgsTUFBTSxDQUFDO1FBQ3JDaVUsS0FBSyxFQUFFL2IsQ0FBQyxDQUFDLGtDQUFrQyxFQUFFOEgsTUFBTTtNQUN2RCxDQUFDO01BQ0R1M0IsVUFBVSxFQUFFO1FBQ1J2akIsSUFBSSxFQUFFOWIsQ0FBQyxDQUFDLHFCQUFxQixFQUFFOEgsTUFBTSxDQUFDO1FBQ3RDaVUsS0FBSyxFQUFFL2IsQ0FBQyxDQUFDLDZCQUE2QixFQUFFOEgsTUFBTTtNQUNsRCxDQUFDO01BQ0R3M0IsYUFBYSxFQUFFO1FBQ1h4akIsSUFBSSxFQUFFOWIsQ0FBQyxDQUFDLHdCQUF3QixFQUFFOEgsTUFBTSxDQUFDO1FBQ3pDaVUsS0FBSyxFQUFFL2IsQ0FBQyxDQUFDLHNDQUFzQyxFQUFFOEgsTUFBTTtNQUMzRCxDQUFDO01BQ0R5M0IsY0FBYyxFQUFFO1FBQ1p6akIsSUFBSSxFQUFFOWIsQ0FBQyxDQUFDLDBCQUEwQixFQUFFOEgsTUFBTSxDQUFDO1FBQzNDaVUsS0FBSyxFQUFFL2IsQ0FBQyxDQUFDLHdDQUF3QyxFQUFFOEgsTUFBTTtNQUM3RCxDQUFDO01BQ0QwM0IsaUJBQWlCLEVBQUU7UUFDZjFqQixJQUFJLEVBQUU5YixDQUFDLENBQUMsNkJBQTZCLEVBQUU4SCxNQUFNLENBQUM7UUFDOUNpVSxLQUFLLEVBQUUvYixDQUFDLENBQUMsMkNBQTJDLEVBQUU4SCxNQUFNO01BQ2hFLENBQUM7TUFDRDIzQixVQUFVLEVBQUU7UUFDUjNqQixJQUFJLEVBQUU5YixDQUFDLENBQUMsd0JBQXdCLEVBQUU4SCxNQUFNLENBQUM7UUFDekNpVSxLQUFLLEVBQUUvYixDQUFDLENBQUMsNEJBQTRCLEVBQUU4SCxNQUFNO01BQ2pELENBQUM7TUFDRDQzQixhQUFhLEVBQUU7UUFDWDNqQixLQUFLLEVBQUUvYixDQUFDLENBQUMsa0JBQWtCLEVBQUU4SCxNQUFNO01BQ3ZDLENBQUM7TUFDRDYzQixVQUFVLEVBQUU7UUFDUjVqQixLQUFLLEVBQUUvYixDQUFDLENBQUMsY0FBYyxFQUFFOEgsTUFBTTtNQUNuQyxDQUFDO01BQ0Q4M0IsT0FBTyxFQUFFNS9CLENBQUMsQ0FBQyx5Q0FBeUMsRUFBRThILE1BQU0sQ0FBQztNQUM3RCszQixXQUFXLEVBQUU3L0IsQ0FBQyxDQUFDLGdDQUFnQyxFQUFFOEgsTUFBTSxDQUFDO01BQ3hEZzRCLFVBQVUsRUFBRTkvQixDQUFDLENBQUMsd0JBQXdCLEVBQUU4SCxNQUFNLENBQUM7TUFDL0NpNEIsY0FBYyxFQUFFLy9CLENBQUMsQ0FBQywwQkFBMEIsRUFBRThILE1BQU0sQ0FBQztNQUNyRGs0QixrQkFBa0IsRUFBRWhnQyxDQUFDLENBQUMsMkNBQTJDLEVBQUU4SCxNQUFNLENBQUM7TUFDMUVtNEIsS0FBSyxFQUFFO1FBQ0h6RCxVQUFVLEVBQUV4OEIsQ0FBQyxDQUFDLG9CQUFvQixFQUFFOEgsTUFBTSxDQUFDO1FBQzNDbzRCLE1BQU0sRUFBRWxnQyxDQUFDLENBQUMsc0JBQXNCLEVBQUU4SCxNQUFNO01BQzVDLENBQUM7TUFDRHE0QixHQUFHLEVBQUU7UUFDRG5VLE1BQU0sRUFBRWhzQixDQUFDLENBQUMsY0FBYyxFQUFFOEgsTUFBTSxDQUFDO1FBQ2pDdWtCLE1BQU0sRUFBRXJzQixDQUFDLENBQUMsb0JBQW9CLEVBQUU4SCxNQUFNO01BQzFDLENBQUM7TUFDRHM0QixHQUFHLEVBQUU7UUFDRHBVLE1BQU0sRUFBRWhzQixDQUFDLENBQUMsY0FBYyxFQUFFOEgsTUFBTSxDQUFDO1FBQ2pDdWtCLE1BQU0sRUFBRXJzQixDQUFDLENBQUMsb0JBQW9CLEVBQUU4SCxNQUFNO01BQzFDLENBQUM7TUFDRHU0QixRQUFRLEVBQUU7UUFDTjdkLEtBQUssRUFBRXhpQixDQUFDLENBQUMsaUJBQWlCLEVBQUU4SCxNQUFNLENBQUM7UUFDbkNvNEIsTUFBTSxFQUFFbGdDLENBQUMsQ0FBQyxrQkFBa0IsRUFBRThILE1BQU07TUFDeEMsQ0FBQztNQUNEdzRCLFlBQVksRUFBRXRnQyxDQUFDLENBQUMsK0JBQStCLEVBQUU4SCxNQUFNLENBQUM7TUFDeER5NEIsY0FBYyxFQUFFdmdDLENBQUMsQ0FBQyxtQ0FBbUMsRUFBRThILE1BQU07SUFDakUsQ0FBQztFQUNMOztFQUVBO0FBQ0o7QUFDQTtBQUNBLEtBSEk7RUFBQTVILE1BQUEsQ0FJQXNnQyxvQkFBb0IsR0FBcEIsU0FBQUEsb0JBQW9CQSxDQUFDQyxTQUFTLEVBQUU7SUFDNUJBLFNBQVMsQ0FBQ3BCLFVBQVUsQ0FBQ3ZqQixJQUFJLENBQUMvWCxJQUFJLENBQUMsQ0FBQztJQUNoQzA4QixTQUFTLENBQUNuQixhQUFhLENBQUN4akIsSUFBSSxDQUFDL1gsSUFBSSxDQUFDLENBQUM7SUFDbkMwOEIsU0FBUyxDQUFDbEIsY0FBYyxDQUFDempCLElBQUksQ0FBQy9YLElBQUksQ0FBQyxDQUFDO0lBQ3BDMDhCLFNBQVMsQ0FBQ2pCLGlCQUFpQixDQUFDMWpCLElBQUksQ0FBQy9YLElBQUksQ0FBQyxDQUFDO0lBQ3ZDMDhCLFNBQVMsQ0FBQ2hCLFVBQVUsQ0FBQzNqQixJQUFJLENBQUMvWCxJQUFJLENBQUMsQ0FBQztJQUNoQzA4QixTQUFTLENBQUNmLGFBQWEsQ0FBQzNqQixLQUFLLENBQUNoWSxJQUFJLENBQUMsQ0FBQztJQUNwQzA4QixTQUFTLENBQUNkLFVBQVUsQ0FBQzVqQixLQUFLLENBQUNoWSxJQUFJLENBQUMsQ0FBQztJQUNqQzA4QixTQUFTLENBQUMvTixZQUFZLENBQUM1VyxJQUFJLENBQUMvWCxJQUFJLENBQUMsQ0FBQztJQUNsQzA4QixTQUFTLENBQUM1TixlQUFlLENBQUMvVyxJQUFJLENBQUMvWCxJQUFJLENBQUMsQ0FBQztFQUN6Qzs7RUFFQTtBQUNKO0FBQ0E7QUFDQSxLQUhJO0VBQUE3RCxNQUFBLENBSUFvYSxVQUFVLEdBQVYsU0FBQUEsVUFBVUEsQ0FBQ3paLElBQUksRUFBRTg4QixPQUFPLEVBQVM7SUFBQSxJQUFoQkEsT0FBTztNQUFQQSxPQUFPLEdBQUcsSUFBSTtJQUFBO0lBQzNCLElBQU04QyxTQUFTLEdBQUcsSUFBSSxDQUFDdnRCLFlBQVksQ0FBQyxJQUFJLENBQUNwTCxNQUFNLENBQUM7SUFFaEQsSUFBTTQ0QixPQUFPLEdBQUcsQ0FBQzcvQixJQUFJLENBQUM4UyxPQUFPLEdBQ3RCOVMsSUFBSSxDQUFDOC9CLGFBQWEsSUFBSTkvQixJQUFJLENBQUM4OUIsb0JBQW9CLElBQUksSUFBSSxDQUFDenBCLE9BQU8sQ0FBQ3VwQix3QkFBd0IsR0FDeEY1OUIsSUFBSSxDQUFDOC9CLGFBQWEsSUFBSTkvQixJQUFJLENBQUMrL0Isa0JBQW1CO0lBRXJELElBQUksQ0FBQ0MsY0FBYyxDQUFDSCxPQUFPLENBQUM7SUFFNUIsSUFBSTcvQixJQUFJLENBQUNvYixLQUFLLFlBQVl2ZixNQUFNLEVBQUU7TUFDOUIsSUFBSSxDQUFDb2tDLGVBQWUsQ0FBQ0wsU0FBUyxFQUFFNS9CLElBQUksQ0FBQ29iLEtBQUssQ0FBQztJQUMvQyxDQUFDLE1BQU07TUFDSCxJQUFJLENBQUN1a0Isb0JBQW9CLENBQUNDLFNBQVMsQ0FBQztJQUN4QztJQUVBLElBQUk1L0IsSUFBSSxDQUFDa2dDLE1BQU0sWUFBWXJrQyxNQUFNLEVBQUU7TUFDL0IrakMsU0FBUyxDQUFDYixPQUFPLENBQUMzMUIsSUFBSSxDQUFDcEosSUFBSSxDQUFDa2dDLE1BQU0sQ0FBQ3JpQixTQUFTLENBQUM7SUFDakQ7O0lBRUE7SUFDQSxJQUFJN2QsSUFBSSxDQUFDbWdDLFNBQVMsRUFBRTtNQUNoQlAsU0FBUyxDQUFDVCxrQkFBa0IsQ0FBQ2h1QixHQUFHLENBQUNuUixJQUFJLENBQUNtZ0MsU0FBUyxDQUFDO0lBQ3BEOztJQUVBO0lBQ0EsSUFBSW5nQyxJQUFJLENBQUNzL0IsR0FBRyxFQUFFO01BQ1ZNLFNBQVMsQ0FBQ04sR0FBRyxDQUFDOVQsTUFBTSxDQUFDdHBCLElBQUksQ0FBQ2xDLElBQUksQ0FBQ3MvQixHQUFHLENBQUM7TUFDbkNNLFNBQVMsQ0FBQ04sR0FBRyxDQUFDblUsTUFBTSxDQUFDcG5CLElBQUksQ0FBQyxDQUFDO0lBQy9CLENBQUMsTUFBTTtNQUNINjdCLFNBQVMsQ0FBQ04sR0FBRyxDQUFDblUsTUFBTSxDQUFDam9CLElBQUksQ0FBQyxDQUFDO01BQzNCMDhCLFNBQVMsQ0FBQ04sR0FBRyxDQUFDOVQsTUFBTSxDQUFDdHBCLElBQUksQ0FBQyxFQUFFLENBQUM7SUFDakM7O0lBRUE7SUFDQSxJQUFJbEMsSUFBSSxDQUFDdS9CLEdBQUcsRUFBRTtNQUNWSyxTQUFTLENBQUNMLEdBQUcsQ0FBQy9ULE1BQU0sQ0FBQ3RwQixJQUFJLENBQUNsQyxJQUFJLENBQUN1L0IsR0FBRyxDQUFDO01BQ25DSyxTQUFTLENBQUNMLEdBQUcsQ0FBQ3BVLE1BQU0sQ0FBQ3BuQixJQUFJLENBQUMsQ0FBQztJQUMvQixDQUFDLE1BQU07TUFDSDY3QixTQUFTLENBQUNMLEdBQUcsQ0FBQ3BVLE1BQU0sQ0FBQ2pvQixJQUFJLENBQUMsQ0FBQztNQUMzQjA4QixTQUFTLENBQUNMLEdBQUcsQ0FBQy9ULE1BQU0sQ0FBQ3RwQixJQUFJLENBQUMsRUFBRSxDQUFDO0lBQ2pDOztJQUVBO0lBQ0EsSUFBSTA5QixTQUFTLENBQUNSLEtBQUssQ0FBQ3pELFVBQVUsQ0FBQ24vQixNQUFNLElBQUksT0FBT3dELElBQUksQ0FBQ28vQixLQUFLLEtBQUssUUFBUSxFQUFFO01BQ3JFO01BQ0FRLFNBQVMsQ0FBQ1IsS0FBSyxDQUFDekQsVUFBVSxDQUFDMzNCLFdBQVcsQ0FBQyxrQkFBa0IsQ0FBQztNQUUxRDQ3QixTQUFTLENBQUNSLEtBQUssQ0FBQ0MsTUFBTSxDQUFDbjlCLElBQUksQ0FBQ2xDLElBQUksQ0FBQ28vQixLQUFLLENBQUM7SUFDM0MsQ0FBQyxNQUFNO01BQ0hRLFNBQVMsQ0FBQ1IsS0FBSyxDQUFDekQsVUFBVSxDQUFDOTNCLFFBQVEsQ0FBQyxrQkFBa0IsQ0FBQztNQUN2RCs3QixTQUFTLENBQUNSLEtBQUssQ0FBQ0MsTUFBTSxDQUFDbjlCLElBQUksQ0FBQ2xDLElBQUksQ0FBQ28vQixLQUFLLENBQUM7SUFDM0M7SUFFQSxJQUFJLENBQUN6c0IsNkJBQTZCLENBQUMzUyxJQUFJLENBQUM7SUFDeEMsSUFBSSxDQUFDb2dDLHVCQUF1QixDQUFDcGdDLElBQUksQ0FBQzs7SUFFbEM7SUFDQSxJQUFJQSxJQUFJLENBQUNxZ0MsbUJBQW1CLElBQUl2RCxPQUFPLEVBQUU7TUFDckM4QyxTQUFTLENBQUNILFlBQVksQ0FBQ3IyQixJQUFJLENBQUMwekIsT0FBTyxDQUFDO0lBQ3hDLENBQUMsTUFBTSxJQUFJLE9BQVE5OEIsSUFBSSxDQUFDcWdDLG1CQUFvQixLQUFLLFdBQVcsRUFBRTtNQUMxRFQsU0FBUyxDQUFDSCxZQUFZLENBQUNyMkIsSUFBSSxDQUFDLEVBQUUsQ0FBQztJQUNuQztJQUVBLElBQU1rM0IsZ0JBQWdCLEdBQUduaEMsQ0FBQyxDQUFDLHNCQUFzQixDQUFDO0lBRWxELElBQUltaEMsZ0JBQWdCLENBQUMxL0IsRUFBRSxDQUFDLFNBQVMsQ0FBQyxJQUFJWixJQUFJLENBQUM2UyxXQUFXLEVBQUU7TUFDcER5dEIsZ0JBQWdCLENBQUN2OEIsSUFBSSxDQUFDLENBQUM7SUFDM0I7RUFDSjs7RUFFQTtBQUNKO0FBQ0E7QUFDQSxLQUhJO0VBQUExRSxNQUFBLENBSUE0Z0MsZUFBZSxHQUFmLFNBQUFBLGVBQWVBLENBQUNMLFNBQVMsRUFBRXhrQixLQUFLLEVBQUU7SUFDOUIsSUFBSSxDQUFDdWtCLG9CQUFvQixDQUFDQyxTQUFTLENBQUM7SUFFcEMsSUFBSXhrQixLQUFLLENBQUNRLFFBQVEsRUFBRTtNQUNoQixJQUFNMmtCLFlBQVksR0FBR25sQixLQUFLLENBQUNvbEIsV0FBVyxHQUMvQnBsQixLQUFLLENBQUNvbEIsV0FBVyxDQUFDNUssR0FBRyxDQUFDaGEsUUFBUSxDQUFDaUMsU0FBUyxXQUFNekMsS0FBSyxDQUFDb2xCLFdBQVcsQ0FBQ0MsR0FBRyxDQUFDN2tCLFFBQVEsQ0FBQ2lDLFNBQVMsR0FDdkZ6QyxLQUFLLENBQUNRLFFBQVEsQ0FBQ2lDLFNBQVM7TUFDOUIraEIsU0FBUyxDQUFDZCxVQUFVLENBQUM1akIsS0FBSyxDQUFDblgsSUFBSSxDQUFDLENBQUM7TUFDakM2N0IsU0FBUyxDQUFDL04sWUFBWSxDQUFDNVcsSUFBSSxDQUFDbFgsSUFBSSxDQUFDLENBQUM7TUFDbEM2N0IsU0FBUyxDQUFDL04sWUFBWSxDQUFDM1csS0FBSyxDQUFDOVIsSUFBSSxDQUFDbTNCLFlBQVksQ0FBQztJQUNuRDtJQUVBLElBQUlubEIsS0FBSyxDQUFDQyxXQUFXLEVBQUU7TUFDbkIsSUFBTWtsQixhQUFZLEdBQUdubEIsS0FBSyxDQUFDb2xCLFdBQVcsR0FDL0JwbEIsS0FBSyxDQUFDb2xCLFdBQVcsQ0FBQzVLLEdBQUcsQ0FBQ3ZhLFdBQVcsQ0FBQ3dDLFNBQVMsV0FBTXpDLEtBQUssQ0FBQ29sQixXQUFXLENBQUNDLEdBQUcsQ0FBQ3BsQixXQUFXLENBQUN3QyxTQUFTLEdBQzdGekMsS0FBSyxDQUFDQyxXQUFXLENBQUN3QyxTQUFTO01BQ2pDK2hCLFNBQVMsQ0FBQ2QsVUFBVSxDQUFDNWpCLEtBQUssQ0FBQ25YLElBQUksQ0FBQyxDQUFDO01BQ2pDNjdCLFNBQVMsQ0FBQzVOLGVBQWUsQ0FBQy9XLElBQUksQ0FBQ2xYLElBQUksQ0FBQyxDQUFDO01BQ3JDNjdCLFNBQVMsQ0FBQzVOLGVBQWUsQ0FBQzlXLEtBQUssQ0FBQzlSLElBQUksQ0FBQ20zQixhQUFZLENBQUM7SUFDdEQ7SUFFQSxJQUFJbmxCLEtBQUssQ0FBQ1csWUFBWSxFQUFFO01BQ3BCNmpCLFNBQVMsQ0FBQ3BCLFVBQVUsQ0FBQ3ZqQixJQUFJLENBQUNsWCxJQUFJLENBQUMsQ0FBQztNQUNoQzY3QixTQUFTLENBQUNwQixVQUFVLENBQUN0akIsS0FBSyxDQUFDOVIsSUFBSSxDQUFDZ1MsS0FBSyxDQUFDVyxZQUFZLENBQUM4QixTQUFTLENBQUM7SUFDakU7SUFFQSxJQUFJekMsS0FBSyxDQUFDSSxlQUFlLEVBQUU7TUFDdkJva0IsU0FBUyxDQUFDbkIsYUFBYSxDQUFDeGpCLElBQUksQ0FBQ2xYLElBQUksQ0FBQyxDQUFDO01BQ25DNjdCLFNBQVMsQ0FBQ25CLGFBQWEsQ0FBQ3ZqQixLQUFLLENBQUM5UixJQUFJLENBQUNnUyxLQUFLLENBQUNJLGVBQWUsQ0FBQ3FDLFNBQVMsQ0FBQztJQUN2RTtJQUVBLElBQUl6QyxLQUFLLENBQUNzbEIsS0FBSyxFQUFFO01BQ2JkLFNBQVMsQ0FBQ2hCLFVBQVUsQ0FBQzNqQixJQUFJLENBQUNsWCxJQUFJLENBQUMsQ0FBQztNQUNoQzY3QixTQUFTLENBQUNoQixVQUFVLENBQUMxakIsS0FBSyxDQUFDOVIsSUFBSSxDQUFDZ1MsS0FBSyxDQUFDc2xCLEtBQUssQ0FBQzdpQixTQUFTLENBQUM7SUFDMUQ7SUFFQSxJQUFJekMsS0FBSyxDQUFDWSx1QkFBdUIsRUFBRTtNQUMvQjRqQixTQUFTLENBQUNkLFVBQVUsQ0FBQzVqQixLQUFLLENBQUNoWSxJQUFJLENBQUMsQ0FBQztNQUNqQzA4QixTQUFTLENBQUNsQixjQUFjLENBQUN6akIsSUFBSSxDQUFDbFgsSUFBSSxDQUFDLENBQUM7TUFDcEM2N0IsU0FBUyxDQUFDZixhQUFhLENBQUMzakIsS0FBSyxDQUFDblgsSUFBSSxDQUFDLENBQUM7TUFDcEM2N0IsU0FBUyxDQUFDbEIsY0FBYyxDQUFDeGpCLEtBQUssQ0FBQzlSLElBQUksQ0FBQ2dTLEtBQUssQ0FBQ1ksdUJBQXVCLENBQUM2QixTQUFTLENBQUM7SUFDaEY7SUFFQSxJQUFJekMsS0FBSyxDQUFDTywwQkFBMEIsRUFBRTtNQUNsQ2lrQixTQUFTLENBQUNkLFVBQVUsQ0FBQzVqQixLQUFLLENBQUNoWSxJQUFJLENBQUMsQ0FBQztNQUNqQzA4QixTQUFTLENBQUNqQixpQkFBaUIsQ0FBQzFqQixJQUFJLENBQUNsWCxJQUFJLENBQUMsQ0FBQztNQUN2QzY3QixTQUFTLENBQUNmLGFBQWEsQ0FBQzNqQixLQUFLLENBQUNuWCxJQUFJLENBQUMsQ0FBQztNQUNwQzY3QixTQUFTLENBQUNqQixpQkFBaUIsQ0FBQ3pqQixLQUFLLENBQUM5UixJQUFJLENBQUNnUyxLQUFLLENBQUNPLDBCQUEwQixDQUFDa0MsU0FBUyxDQUFDO0lBQ3RGO0VBQ0o7O0VBRUE7QUFDSjtBQUNBO0FBQ0E7QUFDQSxLQUpJO0VBQUF4ZSxNQUFBLENBS0EyZ0MsY0FBYyxHQUFkLFNBQUFBLGNBQWNBLENBQUNILE9BQU8sRUFBRTtJQUNwQixJQUFNYyxXQUFXLEdBQUd4aEMsQ0FBQyxDQUFDLDRCQUE0QixDQUFDO0lBRW5ELElBQUkwZ0MsT0FBTyxFQUFFO01BQ1QxZ0MsQ0FBQyxDQUFDLG1CQUFtQixFQUFFd2hDLFdBQVcsQ0FBQyxDQUFDeitCLElBQUksQ0FBQzI5QixPQUFPLENBQUM7TUFDakRjLFdBQVcsQ0FBQzU4QixJQUFJLENBQUMsQ0FBQztJQUN0QixDQUFDLE1BQU07TUFDSDQ4QixXQUFXLENBQUN6OUIsSUFBSSxDQUFDLENBQUM7SUFDdEI7RUFDSixDQUFDO0VBQUE3RCxNQUFBLENBRURzVCw2QkFBNkIsR0FBN0IsU0FBQUEsNkJBQTZCQSxDQUFDM1MsSUFBSSxFQUFFO0lBQ2hDLElBQU00L0IsU0FBUyxHQUFHLElBQUksQ0FBQ3Z0QixZQUFZLENBQUMsSUFBSSxDQUFDcEwsTUFBTSxDQUFDO0lBQ2hELElBQUksQ0FBQ2pILElBQUksQ0FBQzZTLFdBQVcsSUFBSSxDQUFDN1MsSUFBSSxDQUFDOFMsT0FBTyxFQUFFO01BQ3BDOHNCLFNBQVMsQ0FBQ1gsVUFBVSxDQUFDbHNCLElBQUksQ0FBQyxVQUFVLEVBQUUsSUFBSSxDQUFDO01BQzNDNnNCLFNBQVMsQ0FBQ1osV0FBVyxDQUFDanNCLElBQUksQ0FBQyxVQUFVLEVBQUUsSUFBSSxDQUFDO0lBQ2hELENBQUMsTUFBTTtNQUNINnNCLFNBQVMsQ0FBQ1gsVUFBVSxDQUFDbHNCLElBQUksQ0FBQyxVQUFVLEVBQUUsS0FBSyxDQUFDO01BQzVDNnNCLFNBQVMsQ0FBQ1osV0FBVyxDQUFDanNCLElBQUksQ0FBQyxVQUFVLEVBQUUsS0FBSyxDQUFDO0lBQ2pEO0VBQ0osQ0FBQztFQUFBMVQsTUFBQSxDQUVEK2dDLHVCQUF1QixHQUF2QixTQUFBQSx1QkFBdUJBLENBQUNwZ0MsSUFBSSxFQUFFO0lBQzFCLElBQU00L0IsU0FBUyxHQUFHLElBQUksQ0FBQ3Z0QixZQUFZLENBQUMsSUFBSSxDQUFDcEwsTUFBTSxDQUFDO0lBQ2hELElBQU0yNUIsV0FBVyxHQUFHaEIsU0FBUyxDQUFDVixjQUFjLENBQUMsQ0FBQyxDQUFDLENBQUN2b0IsYUFBYSxDQUFDLENBQUM7SUFDL0QsSUFBSSxDQUFDa3FCLDZCQUE2QixDQUFDRCxXQUFXLElBQUk1Z0MsSUFBSSxDQUFDNlMsV0FBVyxJQUFJN1MsSUFBSSxDQUFDOFMsT0FBTyxDQUFDO0VBQ3ZGLENBQUM7RUFBQXpULE1BQUEsQ0FFRHdoQyw2QkFBNkIsR0FBN0IsU0FBQUEsNkJBQTZCQSxDQUFDQyxVQUFVLEVBQUU7SUFDdEMsSUFBTWxCLFNBQVMsR0FBRyxJQUFJLENBQUN2dEIsWUFBWSxDQUFDLElBQUksQ0FBQ3BMLE1BQU0sQ0FBQztJQUVoRCxJQUFJNjVCLFVBQVUsRUFBRTtNQUNabEIsU0FBUyxDQUFDRixjQUFjLENBQUMzN0IsSUFBSSxDQUFDLENBQUM7SUFDbkMsQ0FBQyxNQUFNO01BQ0g2N0IsU0FBUyxDQUFDRixjQUFjLENBQUN4OEIsSUFBSSxDQUFDLENBQUM7SUFDbkM7RUFDSixDQUFDO0VBQUE3RCxNQUFBLENBRUQ2K0IsZUFBZSxHQUFmLFNBQUFBLGVBQWVBLENBQUNGLFVBQVUsRUFBRWpuQixRQUFRLEVBQUU4bUIsaUJBQWlCLEVBQUU7SUFDckQsSUFBSSxJQUFJLENBQUNrRCxnQkFBZ0IsQ0FBQy9DLFVBQVUsQ0FBQyxLQUFLLFlBQVksRUFBRTtNQUNwRCxPQUFPLElBQUksQ0FBQ2dELDJCQUEyQixDQUFDaEQsVUFBVSxFQUFFam5CLFFBQVEsRUFBRThtQixpQkFBaUIsQ0FBQztJQUNwRjtJQUVBLElBQUk5bUIsUUFBUSxLQUFLLGFBQWEsRUFBRTtNQUM1QmluQixVQUFVLENBQUNqNkIsSUFBSSxDQUFDLENBQUM7SUFDckIsQ0FBQyxNQUFNO01BQ0hpNkIsVUFBVSxDQUFDaDZCLFdBQVcsQ0FBQyxhQUFhLENBQUM7SUFDekM7RUFDSixDQUFDO0VBQUEzRSxNQUFBLENBRUQ4K0IsZ0JBQWdCLEdBQWhCLFNBQUFBLGdCQUFnQkEsQ0FBQ0gsVUFBVSxFQUFFam5CLFFBQVEsRUFBRThtQixpQkFBaUIsRUFBRTtJQUN0RCxJQUFJLElBQUksQ0FBQ2tELGdCQUFnQixDQUFDL0MsVUFBVSxDQUFDLEtBQUssWUFBWSxFQUFFO01BQ3BELE9BQU8sSUFBSSxDQUFDaUQsNEJBQTRCLENBQUNqRCxVQUFVLEVBQUVqbkIsUUFBUSxFQUFFOG1CLGlCQUFpQixDQUFDO0lBQ3JGO0lBRUEsSUFBSTltQixRQUFRLEtBQUssYUFBYSxFQUFFO01BQzVCaW5CLFVBQVUsQ0FBQzk2QixJQUFJLENBQUMsQ0FBQyxDQUFDO0lBQ3RCLENBQUMsTUFBTTtNQUNIODZCLFVBQVUsQ0FBQ242QixRQUFRLENBQUMsYUFBYSxDQUFDO0lBQ3RDO0VBQ0osQ0FBQztFQUFBeEUsTUFBQSxDQUVEMGhDLGdCQUFnQixHQUFoQixTQUFBQSxnQkFBZ0JBLENBQUMvQyxVQUFVLEVBQUU7SUFDekIsSUFBTWtELE9BQU8sR0FBR2xELFVBQVUsQ0FBQzM5QixPQUFPLENBQUMsMEJBQTBCLENBQUM7SUFFOUQsT0FBTzZnQyxPQUFPLEdBQUdBLE9BQU8sQ0FBQ2xoQyxJQUFJLENBQUMsa0JBQWtCLENBQUMsR0FBRyxJQUFJO0VBQzVELENBQUM7RUFBQVgsTUFBQSxDQUVENGhDLDRCQUE0QixHQUE1QixTQUFBQSw0QkFBNEJBLENBQUNqRCxVQUFVLEVBQUVqbkIsUUFBUSxFQUFFOG1CLGlCQUFpQixFQUFFO0lBQ2xFLElBQU1wYyxPQUFPLEdBQUd1YyxVQUFVLENBQUNtRCxNQUFNLENBQUMsQ0FBQztJQUVuQyxJQUFJcHFCLFFBQVEsS0FBSyxhQUFhLEVBQUU7TUFDNUJpbkIsVUFBVSxDQUFDb0QsWUFBWSxDQUFDLEtBQUssQ0FBQztNQUM5QjtNQUNBLElBQUkzZixPQUFPLENBQUN0USxHQUFHLENBQUMsQ0FBQyxLQUFLNnNCLFVBQVUsQ0FBQ244QixJQUFJLENBQUMsT0FBTyxDQUFDLEVBQUU7UUFDNUM0ZixPQUFPLENBQUMsQ0FBQyxDQUFDLENBQUM0ZixhQUFhLEdBQUcsQ0FBQztNQUNoQztJQUNKLENBQUMsTUFBTTtNQUNIckQsVUFBVSxDQUFDNTBCLElBQUksQ0FBQzQwQixVQUFVLENBQUM1MEIsSUFBSSxDQUFDLENBQUMsQ0FBQ2lFLE9BQU8sQ0FBQ3d3QixpQkFBaUIsRUFBRSxFQUFFLENBQUMsR0FBR0EsaUJBQWlCLENBQUM7SUFDekY7RUFDSixDQUFDO0VBQUF4K0IsTUFBQSxDQUVEMmhDLDJCQUEyQixHQUEzQixTQUFBQSwyQkFBMkJBLENBQUNoRCxVQUFVLEVBQUVqbkIsUUFBUSxFQUFFOG1CLGlCQUFpQixFQUFFO0lBQ2pFLElBQUk5bUIsUUFBUSxLQUFLLGFBQWEsRUFBRTtNQUM1QmluQixVQUFVLENBQUNvRCxZQUFZLENBQUMsSUFBSSxDQUFDO0lBQ2pDLENBQUMsTUFBTTtNQUNIcEQsVUFBVSxDQUFDNTBCLElBQUksQ0FBQzQwQixVQUFVLENBQUM1MEIsSUFBSSxDQUFDLENBQUMsQ0FBQ2lFLE9BQU8sQ0FBQ3d3QixpQkFBaUIsRUFBRSxFQUFFLENBQUMsQ0FBQztJQUNyRTtFQUNKLENBQUM7RUFBQSxPQUFBYixrQkFBQTtBQUFBOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUM3YjBDO0FBQ29DO0FBQ2hDO0FBQ087QUFDTSxDQUFDO0FBQ1U7QUFFM0M7QUFDdUM7QUFDNUI7QUFDSztBQUNtQjtBQUNwQjtBQUNZO0FBQUEsSUFFdEN0dEIsY0FBYywwQkFBQW95QixtQkFBQTtFQUMvQixTQUFBcHlCLGVBQVl6SSxNQUFNLEVBQUVvTixPQUFPLEVBQUUwdEIscUJBQXFCLEVBQU87SUFBQSxJQUFBeGlDLEtBQUE7SUFBQSxJQUE1QndpQyxxQkFBcUI7TUFBckJBLHFCQUFxQixHQUFHLENBQUMsQ0FBQztJQUFBO0lBQ25EeGlDLEtBQUEsR0FBQXVpQyxtQkFBQSxDQUFBbmxDLElBQUEsT0FBTXNLLE1BQU0sRUFBRW9OLE9BQU8sQ0FBQztJQUV0QjlVLEtBQUEsQ0FBSzBVLFFBQVEsR0FBRzlVLENBQUMsQ0FBQyxzQ0FBc0MsQ0FBQztJQUN6REksS0FBQSxDQUFLUixZQUFZLEdBQUcsSUFBSStNLHVFQUFZLENBQUMzTSxDQUFDLENBQUMsc0JBQXNCLEVBQUVJLEtBQUEsQ0FBSzBILE1BQU0sQ0FBQyxDQUFDO0lBQzVFMUgsS0FBQSxDQUFLUixZQUFZLENBQUM0WSxJQUFJLENBQUMsQ0FBQztJQUN4QnBZLEtBQUEsQ0FBS3lpQyxvQkFBb0IsQ0FBQyxDQUFDO0lBQzNCemlDLEtBQUEsQ0FBSzBpQyxvQkFBb0IsR0FBRzlpQyxDQUFDLENBQUMsd0JBQXdCLENBQUM7SUFDdkRJLEtBQUEsQ0FBSzJpQyx3QkFBd0IsR0FBRyxDQUFDLENBQUM7SUFDbEMzaUMsS0FBQSxDQUFLNGlDLGlCQUFpQixHQUFHaGpDLENBQUMsQ0FBQyxxQkFBcUIsQ0FBQyxDQUFDb0QsR0FBRyxDQUFDLFVBQUNxZ0IsQ0FBQyxFQUFFd2YsS0FBSztNQUFBLE9BQUtqakMsQ0FBQyxDQUFDaWpDLEtBQUssQ0FBQyxDQUFDdmdDLElBQUksQ0FBQyxJQUFJLENBQUM7SUFBQSxFQUFDO0lBQ3hGdEMsS0FBQSxDQUFLOGlDLDRCQUE0QixDQUFDLENBQUM7SUFDbkM5aUMsS0FBQSxDQUFLK2lDLGtCQUFrQixDQUFDLENBQUM7SUFFekIsSUFBTXJ4QixLQUFLLEdBQUc5UixDQUFDLENBQUMsMEJBQTBCLEVBQUU4SCxNQUFNLENBQUM7SUFFbkQsSUFBSWdLLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQzBGLGFBQWEsQ0FBQyxDQUFDLEVBQUU7TUFDMUJwWCxLQUFBLENBQUtnakMsd0JBQXdCLENBQUMsQ0FBQztJQUNuQyxDQUFDLE1BQU07TUFDSGhqQyxLQUFBLENBQUtzaEMsNkJBQTZCLENBQUMsS0FBSyxDQUFDO0lBQzdDO0lBRUF0aEMsS0FBQSxDQUFLaWpDLGtCQUFrQixHQUFHakIsdURBQUcsQ0FBQztNQUMxQmtCLE1BQU0sRUFBRXh4QixLQUFLLENBQUN6UixJQUFJLENBQUMsNkJBQTZCLENBQUM7TUFDakRrakMsR0FBRyxFQUFFbEIsK0VBQXlCQTtJQUNsQyxDQUFDLENBQUM7SUFFRixJQUFNbUIsc0JBQXNCLEdBQUd4akMsQ0FBQyxDQUFDLDhCQUE4QixFQUFFOFIsS0FBSyxDQUFDO0lBQ3ZFMVIsS0FBQSxDQUFLc1MsOEJBQThCLENBQUM4d0Isc0JBQXNCLENBQUM7SUFDM0QsSUFBTUMsVUFBVSxHQUFHRCxzQkFBc0IsQ0FBQ3Y1QixJQUFJLENBQUMsQ0FBQyxDQUFDd2EsSUFBSSxDQUFDLENBQUMsQ0FBQ3BuQixNQUFNO0lBQzlELElBQU1xbUMsaUJBQWlCLEdBQUdGLHNCQUFzQixDQUFDbmpDLElBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxDQUFDaEQsTUFBTTtJQUM5RSxJQUFNc21DLG1CQUFtQixHQUFHM2pDLENBQUMsQ0FBQywwQkFBMEIsRUFBRThSLEtBQUssQ0FBQztJQUNoRSxJQUFNOHhCLG9CQUFvQixHQUFHNWpDLENBQUMsQ0FBQyxxQkFBcUIsRUFBRThSLEtBQUssQ0FBQztJQUM1RCxJQUFNK3hCLHFCQUFxQixHQUFHLFNBQXhCQSxxQkFBcUJBLENBQUlwZ0IsQ0FBQyxFQUFFdkUsS0FBSyxFQUFLO01BQ3hDLElBQU00a0IsWUFBWSxHQUFHOWpDLENBQUMsQ0FBQyx1QkFBdUIsRUFBRUEsQ0FBQyxDQUFDa2YsS0FBSyxDQUFDLENBQUM7TUFDekQsSUFBTTZrQixnQkFBZ0IsR0FBR0QsWUFBWSxDQUFDRSxVQUFVLENBQUMsQ0FBQztNQUNsRCxJQUFNQyw2QkFBNkIsR0FBRyxFQUFFO01BQ3hDLElBQUFDLHFCQUFBLEdBQWtCaGxCLEtBQUssQ0FBQ2lsQixxQkFBcUIsQ0FBQyxDQUFDO1FBQXZDQyxLQUFLLEdBQUFGLHFCQUFBLENBQUxFLEtBQUs7TUFDYixJQUFNQyw2QkFBNkIsR0FBRzF2QixNQUFNLENBQUMydkIsTUFBTSxDQUFDNzlCLEtBQUssR0FBRzI5QixLQUFLO01BQ2pFLElBQU1HLFVBQVUsR0FBR1IsZ0JBQWdCLEdBQUdNLDZCQUE2QjtNQUVuRSxJQUFJQSw2QkFBNkIsR0FBSU4sZ0JBQWdCLEdBQUdFLDZCQUE4QixFQUFFO1FBQ3BGSCxZQUFZLENBQUMxOUIsR0FBRyxDQUFDLE1BQU0sR0FBS20rQixVQUFVLEdBQUcsQ0FBQyxHQUFHLENBQUNBLFVBQVUsR0FBR0EsVUFBVSxRQUFJLENBQUM7TUFDOUU7SUFDSixDQUFDO0lBRUR2a0MsQ0FBQyxDQUFDMlUsTUFBTSxDQUFDLENBQUNwVSxFQUFFLENBQUMsTUFBTSxFQUFFLFlBQU07TUFDdkJILEtBQUEsQ0FBS29rQywyQkFBMkIsQ0FBQyxDQUFDO01BQ2xDeGtDLENBQUMsQ0FBQ2tZLElBQUksQ0FBQzByQixvQkFBb0IsRUFBRUMscUJBQXFCLENBQUM7SUFDdkQsQ0FBQyxDQUFDO0lBRUYsSUFBSTN1QixPQUFPLENBQUN1dkIsZUFBZSxFQUFFO01BQ3pCcmtDLEtBQUEsQ0FBSzBpQyxvQkFBb0IsQ0FBQ2orQixXQUFXLENBQUMsVUFBVSxDQUFDO01BRWpEOCtCLG1CQUFtQixDQUFDcGpDLEVBQUUsQ0FBQyxRQUFRLEVBQUUsVUFBQTBILElBQUEsRUFBZ0I7UUFBQSxJQUFidkcsTUFBTSxHQUFBdUcsSUFBQSxDQUFOdkcsTUFBTTtRQUN0QyxJQUFNZ2pDLGtCQUFrQixHQUFHaGpDLE1BQU0sQ0FBQ2lqQyxVQUFVLENBQUNBLFVBQVU7UUFFdkR2a0MsS0FBQSxDQUFLd2tDLHNCQUFzQixDQUFDNWtDLENBQUMsQ0FBQzBCLE1BQU0sQ0FBQyxFQUFFMUIsQ0FBQyxDQUFDMGtDLGtCQUFrQixDQUFDLENBQUM7TUFDakUsQ0FBQyxDQUFDO01BRUYxa0MsQ0FBQyxDQUFDa1ksSUFBSSxDQUFDeXJCLG1CQUFtQixFQUFFLFVBQUNsZ0IsQ0FBQyxFQUFFb2hCLE9BQU8sRUFBSztRQUN4QyxJQUFNSCxrQkFBa0IsR0FBR0csT0FBTyxDQUFDRixVQUFVLENBQUNBLFVBQVU7UUFFeEQsSUFBSTNrQyxDQUFDLENBQUM2a0MsT0FBTyxDQUFDLENBQUNwakMsRUFBRSxDQUFDLFVBQVUsQ0FBQyxFQUFFckIsS0FBQSxDQUFLd2tDLHNCQUFzQixDQUFDNWtDLENBQUMsQ0FBQzZrQyxPQUFPLENBQUMsRUFBRTdrQyxDQUFDLENBQUMwa0Msa0JBQWtCLENBQUMsQ0FBQztNQUNqRyxDQUFDLENBQUM7SUFDTjtJQUVBbEIsc0JBQXNCLENBQUNqakMsRUFBRSxDQUFDLFFBQVEsRUFBRSxVQUFBQyxLQUFLLEVBQUk7TUFDekNKLEtBQUEsQ0FBSzBrQyxxQkFBcUIsQ0FBQ3RrQyxLQUFLLENBQUM7TUFDakNKLEtBQUEsQ0FBSzJrQyxpQkFBaUIsQ0FBQyxDQUFDO01BQ3hCM2tDLEtBQUEsQ0FBS3NaLDRCQUE0QixDQUFDOHBCLHNCQUFzQixDQUFDO0lBQzdELENBQUMsQ0FBQztJQUVGMXhCLEtBQUssQ0FBQ3ZSLEVBQUUsQ0FBQyxRQUFRLEVBQUUsVUFBQUMsS0FBSyxFQUFJO01BQ3hCSixLQUFBLENBQUtpakMsa0JBQWtCLENBQUMyQixZQUFZLENBQUMsQ0FBQztNQUV0QyxJQUFJNWtDLEtBQUEsQ0FBS2lqQyxrQkFBa0IsQ0FBQzRCLE1BQU0sQ0FBQyxPQUFPLENBQUMsRUFBRTtRQUN6QzdrQyxLQUFBLENBQUt5VCxnQkFBZ0IsQ0FBQ3JULEtBQUssRUFBRXNSLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQztNQUMxQztJQUNKLENBQUMsQ0FBQzs7SUFFRjtJQUNBO0lBQ0EsSUFBSSxDQUFDb3pCLHFEQUFBLENBQVF0QyxxQkFBcUIsQ0FBQyxJQUFJYyxpQkFBaUIsS0FBS0QsVUFBVSxFQUFFO01BQ3JFLElBQU0wQixVQUFVLEdBQUdubEMsQ0FBQyxDQUFDLHFCQUFxQixFQUFFOFIsS0FBSyxDQUFDLENBQUNFLEdBQUcsQ0FBQyxDQUFDO01BQ3hELElBQU1vekIsb0JBQW9CLEdBQUc3SCx3RUFBcUIsQ0FBQy8vQixJQUFJLENBQUE0QyxLQUFBLEVBQU9zakMsaUJBQWlCLENBQUM7TUFFaEZuMkIsc0VBQVMsQ0FBQzgzQixpQkFBaUIsQ0FBQ0MsWUFBWSxDQUFDSCxVQUFVLEVBQUVyekIsS0FBSyxDQUFDeXpCLFNBQVMsQ0FBQyxDQUFDLEVBQUUsOEJBQThCLEVBQUVILG9CQUFvQixDQUFDO0lBQ2pJLENBQUMsTUFBTTtNQUNIaGxDLEtBQUEsQ0FBS3c5Qix1QkFBdUIsQ0FBQ2dGLHFCQUFxQixDQUFDO01BQ25EeGlDLEtBQUEsQ0FBS2thLFVBQVUsQ0FBQ3NvQixxQkFBcUIsQ0FBQztNQUN0Q0gsNERBQVcsQ0FBQytDLDBCQUEwQixDQUFDNUMscUJBQXFCLENBQUM7SUFDakU7SUFFQVksc0JBQXNCLENBQUM1K0IsSUFBSSxDQUFDLENBQUM7SUFFN0J4RSxLQUFBLENBQUs4YyxZQUFZLEdBQUdpbEIseURBQVksQ0FBQyxlQUFlLENBQUMsQ0FBQyxDQUFDLENBQUM7SUFBQyxPQUFBL2hDLEtBQUE7RUFDekQ7RUFBQ2pCLGNBQUEsQ0FBQW9SLGNBQUEsRUFBQW95QixtQkFBQTtFQUFBLElBQUF6aUMsTUFBQSxHQUFBcVEsY0FBQSxDQUFBaFUsU0FBQTtFQUFBMkQsTUFBQSxDQUVEc2tDLDJCQUEyQixHQUEzQixTQUFBQSwyQkFBMkJBLENBQUEsRUFBRztJQUMxQixJQUFJLENBQUNuQixrQkFBa0IsQ0FBQzVwQixHQUFHLENBQUMsQ0FBQztNQUN6QjFHLFFBQVEsRUFBRSxzREFBc0Q7TUFDaEUweUIsUUFBUSxFQUFFLFNBQVZBLFFBQVFBLENBQUdDLEVBQUUsRUFBRTF6QixHQUFHLEVBQUs7UUFDbkIsSUFBTWpDLE1BQU0sR0FBR3V5Qiw2REFBSyxDQUFDcUQsV0FBVyxDQUFDM3pCLEdBQUcsQ0FBQztRQUNyQzB6QixFQUFFLENBQUMzMUIsTUFBTSxDQUFDO01BQ2QsQ0FBQztNQUNENjFCLFlBQVksRUFBRSxJQUFJLENBQUMxd0IsT0FBTyxDQUFDMndCO0lBQy9CLENBQUMsQ0FBQyxDQUFDO0lBRUgsT0FBTyxJQUFJLENBQUN4QyxrQkFBa0I7RUFDbEMsQ0FBQztFQUFBbmpDLE1BQUEsQ0FFRGdqQyw0QkFBNEIsR0FBNUIsU0FBQUEsNEJBQTRCQSxDQUFBLEVBQUc7SUFBQSxJQUFBNStCLE1BQUE7SUFDM0IsSUFBSSxJQUFJLENBQUMwK0IsaUJBQWlCLENBQUMzbEMsTUFBTSxJQUFJNm5DLHFEQUFBLENBQVEsSUFBSSxDQUFDbkMsd0JBQXdCLENBQUMsRUFBRTtNQUN6RSxJQUFJLENBQUNDLGlCQUFpQixDQUFDOXFCLElBQUksQ0FBQyxVQUFDdUwsQ0FBQyxFQUFFcWlCLGFBQWEsRUFBSztRQUM5QyxJQUFJLENBQUN4aEMsTUFBSSxDQUFDeStCLHdCQUF3QixDQUFDK0MsYUFBYSxDQUFDLEVBQUU7VUFDL0N4aEMsTUFBSSxDQUFDeStCLHdCQUF3QixDQUFDK0MsYUFBYSxDQUFDLEdBQUc5bEMsQ0FBQyxPQUFLOGxDLGFBQWEsOEJBQTJCLENBQUMsQ0FBQy9pQyxJQUFJLENBQUMsQ0FBQyxDQUFDMGhCLElBQUksQ0FBQyxDQUFDO1FBQ2hIO01BQ0osQ0FBQyxDQUFDO0lBQ047RUFDSixDQUFDO0VBQUF2a0IsTUFBQSxDQUVENmtDLGlCQUFpQixHQUFqQixTQUFBQSxpQkFBaUJBLENBQUEsRUFBRztJQUNoQixJQUFNZ0IseUJBQXlCLEdBQUcsRUFBRTtJQUNwQyxJQUFNN1IsT0FBTyxHQUFHLEVBQUU7SUFFbEJsMEIsQ0FBQyxDQUFDa1ksSUFBSSxDQUFDbFksQ0FBQyxDQUFDLDBCQUEwQixDQUFDLEVBQUUsVUFBQzhPLEtBQUssRUFBRXBSLEtBQUssRUFBSztNQUNwRCxJQUFJc0MsQ0FBQyxDQUFDdEMsS0FBSyxDQUFDLENBQUMrRCxFQUFFLENBQUMsU0FBUyxDQUFDLElBQUkvRCxLQUFLLENBQUNxWSxZQUFZLENBQUMsYUFBYSxDQUFDLEtBQUssTUFBTSxFQUFFO1FBQ3hFO01BQ0o7TUFFQSxJQUFNaXdCLFdBQVcsR0FBR3RvQyxLQUFLLENBQUN1b0MsUUFBUSxDQUFDLENBQUMsQ0FBQyxDQUFDdHdCLFNBQVM7TUFDL0MsSUFBTXV3QixXQUFXLEdBQUdGLFdBQVcsQ0FBQzVrQyxLQUFLLENBQUMsR0FBRyxDQUFDLENBQUMsQ0FBQyxDQUFDLENBQUNxakIsSUFBSSxDQUFDLENBQUM7TUFDcEQsSUFBTXBDLFFBQVEsR0FBRzJqQixXQUFXLENBQUM3M0IsV0FBVyxDQUFDLENBQUMsQ0FBQ2pJLFFBQVEsQ0FBQyxVQUFVLENBQUM7TUFDL0QsSUFBTTRQLElBQUksR0FBR3BZLEtBQUssQ0FBQ3FZLFlBQVksQ0FBQyx3QkFBd0IsQ0FBQztNQUV6RCxJQUFJLENBQUNELElBQUksS0FBSyxZQUFZLElBQUlBLElBQUksS0FBSyxZQUFZLElBQUlBLElBQUksS0FBSyxjQUFjLEtBQUtwWSxLQUFLLENBQUNnYSxhQUFhLENBQUMsT0FBTyxDQUFDLENBQUNoYSxLQUFLLEtBQUssRUFBRSxJQUFJMmtCLFFBQVEsRUFBRTtRQUN0STBqQix5QkFBeUIsQ0FBQzcxQixJQUFJLENBQUN4UyxLQUFLLENBQUM7TUFDekM7TUFFQSxJQUFJb1ksSUFBSSxLQUFLLFVBQVUsSUFBSXBZLEtBQUssQ0FBQ2dhLGFBQWEsQ0FBQyxVQUFVLENBQUMsQ0FBQ2hhLEtBQUssS0FBSyxFQUFFLElBQUkya0IsUUFBUSxFQUFFO1FBQ2pGMGpCLHlCQUF5QixDQUFDNzFCLElBQUksQ0FBQ3hTLEtBQUssQ0FBQztNQUN6QztNQUVBLElBQUlvWSxJQUFJLEtBQUssTUFBTSxFQUFFO1FBQ2pCLElBQU1xd0IsV0FBVyxHQUFHeDFCLEtBQUssQ0FBQytRLElBQUksQ0FBQ2hrQixLQUFLLENBQUMwb0MsZ0JBQWdCLENBQUMsUUFBUSxDQUFDLENBQUMsQ0FBQ3YzQixLQUFLLENBQUMsVUFBQytKLE1BQU07VUFBQSxPQUFLQSxNQUFNLENBQUNzcEIsYUFBYSxLQUFLLENBQUM7UUFBQSxFQUFDO1FBRTlHLElBQUlpRSxXQUFXLEVBQUU7VUFDYixJQUFNRSxVQUFVLEdBQUcxMUIsS0FBSyxDQUFDK1EsSUFBSSxDQUFDaGtCLEtBQUssQ0FBQzBvQyxnQkFBZ0IsQ0FBQyxRQUFRLENBQUMsQ0FBQyxDQUFDaGpDLEdBQUcsQ0FBQyxVQUFDa2pDLENBQUM7WUFBQSxPQUFLQSxDQUFDLENBQUM1b0MsS0FBSztVQUFBLEVBQUMsQ0FBQ3NaLElBQUksQ0FBQyxHQUFHLENBQUM7VUFDN0ZrZCxPQUFPLENBQUNoa0IsSUFBSSxDQUFJZzJCLFdBQVcsU0FBSUcsVUFBWSxDQUFDO1VBRTVDO1FBQ0o7UUFFQSxJQUFJaGtCLFFBQVEsRUFBRTtVQUNWMGpCLHlCQUF5QixDQUFDNzFCLElBQUksQ0FBQ3hTLEtBQUssQ0FBQztRQUN6QztNQUNKO01BRUEsSUFBSW9ZLElBQUksS0FBSyxZQUFZLEVBQUU7UUFDdkIsSUFBTThDLE1BQU0sR0FBR2xiLEtBQUssQ0FBQ2dhLGFBQWEsQ0FBQyxRQUFRLENBQUM7UUFDNUMsSUFBTXdxQixhQUFhLEdBQUd0cEIsTUFBTSxDQUFDc3BCLGFBQWE7UUFFMUMsSUFBSUEsYUFBYSxLQUFLLENBQUMsRUFBRTtVQUNyQmhPLE9BQU8sQ0FBQ2hrQixJQUFJLENBQUlnMkIsV0FBVyxTQUFJdHRCLE1BQU0sQ0FBQ3NiLE9BQU8sQ0FBQ2dPLGFBQWEsQ0FBQyxDQUFDdnNCLFNBQVcsQ0FBQztVQUV6RTtRQUNKO1FBRUEsSUFBSTBNLFFBQVEsRUFBRTtVQUNWMGpCLHlCQUF5QixDQUFDNzFCLElBQUksQ0FBQ3hTLEtBQUssQ0FBQztRQUN6QztNQUNKO01BRUEsSUFBSW9ZLElBQUksS0FBSyxlQUFlLElBQUlBLElBQUksS0FBSyxXQUFXLElBQUlBLElBQUksS0FBSyxRQUFRLElBQUlBLElBQUksS0FBSyxnQkFBZ0IsSUFBSUEsSUFBSSxLQUFLLGNBQWMsRUFBRTtRQUMvSCxJQUFNMmEsT0FBTyxHQUFHL3lCLEtBQUssQ0FBQ2dhLGFBQWEsQ0FBQyxVQUFVLENBQUM7UUFDL0MsSUFBSStZLE9BQU8sRUFBRTtVQUNULElBQU04VixzQkFBc0IsR0FBRyxTQUF6QkEsc0JBQXNCQSxDQUFBLEVBQVM7WUFDakMsSUFBTUMsbUJBQW1CLEdBQUdoRSxvRUFBZ0IsQ0FBQzlrQyxLQUFLLENBQUN1b0MsUUFBUSxDQUFDO1lBQzVELElBQU1RLHlCQUF5QixHQUFHLFNBQTVCQSx5QkFBeUJBLENBQUdDLElBQUk7Y0FBQSxPQUFJQSxJQUFJLENBQUNDLE9BQU8sQ0FBQ0MscUJBQXFCLEtBQUtuVyxPQUFPLENBQUMveUIsS0FBSztZQUFBO1lBQzlGLE9BQU84b0MsbUJBQW1CLENBQUM1aUMsTUFBTSxDQUFDNmlDLHlCQUF5QixDQUFDLENBQUMsQ0FBQyxDQUFDO1VBQ25FLENBQUM7VUFDRCxJQUFJM3dCLElBQUksS0FBSyxlQUFlLElBQUlBLElBQUksS0FBSyxXQUFXLElBQUlBLElBQUksS0FBSyxjQUFjLEVBQUU7WUFDN0UsSUFBTW9KLEtBQUssR0FBR25aLDJEQUFXLEdBQUd3Z0Msc0JBQXNCLENBQUMsQ0FBQyxDQUFDNXdCLFNBQVMsQ0FBQzhPLElBQUksQ0FBQyxDQUFDLEdBQUdnTSxPQUFPLENBQUNvVyxNQUFNLENBQUMsQ0FBQyxDQUFDLENBQUNseEIsU0FBUztZQUNuRyxJQUFJdUosS0FBSyxFQUFFO2NBQ1BnVixPQUFPLENBQUNoa0IsSUFBSSxDQUFJZzJCLFdBQVcsU0FBSWhuQixLQUFPLENBQUM7WUFDM0M7VUFDSjtVQUVBLElBQUlwSixJQUFJLEtBQUssUUFBUSxFQUFFO1lBQ25CLElBQU1vSixNQUFLLEdBQUduWiwyREFBVyxHQUFHd2dDLHNCQUFzQixDQUFDLENBQUMsQ0FBQ04sUUFBUSxDQUFDLENBQUMsQ0FBQyxHQUFHeFYsT0FBTyxDQUFDb1csTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFDWixRQUFRLENBQUMsQ0FBQyxDQUFDO1lBQ2hHLElBQUkvbUIsTUFBSyxFQUFFO2NBQ1BnVixPQUFPLENBQUNoa0IsSUFBSSxDQUFJZzJCLFdBQVcsU0FBSWhuQixNQUFLLENBQUNvQyxLQUFPLENBQUM7WUFDakQ7VUFDSjtVQUVBLElBQUl4TCxJQUFJLEtBQUssZ0JBQWdCLEVBQUU7WUFDM0JvZSxPQUFPLENBQUNoa0IsSUFBSSxDQUFJZzJCLFdBQVcsU0FBTSxDQUFDO1VBQ3RDO1VBRUE7UUFDSjtRQUVBLElBQUlwd0IsSUFBSSxLQUFLLGdCQUFnQixFQUFFO1VBQzNCb2UsT0FBTyxDQUFDaGtCLElBQUksQ0FBSWcyQixXQUFXLFFBQUssQ0FBQztRQUNyQztRQUVBLElBQUk3akIsUUFBUSxFQUFFO1VBQ1YwakIseUJBQXlCLENBQUM3MUIsSUFBSSxDQUFDeFMsS0FBSyxDQUFDO1FBQ3pDO01BQ0o7SUFDSixDQUFDLENBQUM7SUFFRixJQUFJb3BDLGNBQWMsR0FBR2YseUJBQXlCLENBQUMxb0MsTUFBTSxLQUFLLENBQUMsR0FBRzYyQixPQUFPLENBQUN2bEIsSUFBSSxDQUFDLENBQUMsQ0FBQ3FJLElBQUksQ0FBQyxJQUFJLENBQUMsR0FBRyxhQUFhO0lBQ3ZHLElBQU0rdkIsSUFBSSxHQUFHL21DLENBQUMsQ0FBQyxjQUFjLENBQUM7SUFFOUIsSUFBSThtQyxjQUFjLEVBQUU7TUFDaEJBLGNBQWMsR0FBR0EsY0FBYyxLQUFLLGFBQWEsR0FBRyxFQUFFLEdBQUdBLGNBQWM7TUFDdkUsSUFBSUMsSUFBSSxDQUFDcmtDLElBQUksQ0FBQyxpQkFBaUIsQ0FBQyxFQUFFO1FBQzlCcWtDLElBQUksQ0FBQ3JrQyxJQUFJLENBQUMsc0JBQXNCLEVBQUVva0MsY0FBYyxDQUFDO01BQ3JELENBQUMsTUFBTTtRQUNILElBQU1FLFdBQVcsR0FBR0QsSUFBSSxDQUFDMW1DLElBQUksQ0FBQyxvQkFBb0IsQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDc1YsU0FBUyxDQUFDekgsT0FBTyxDQUFDLElBQUksRUFBRSxNQUFNLENBQUM7UUFDdEYsSUFBTSs0QixJQUFJLEdBQUdqbkMsQ0FBQyxtQkFBZ0JnbkMsV0FBVyxRQUFJLENBQUM7UUFDOUNDLElBQUksQ0FBQ3ZrQyxJQUFJLENBQUMsc0JBQXNCLEVBQUVva0MsY0FBYyxDQUFDO01BQ3JEO0lBQ0o7RUFDSixDQUFDO0VBQUE1bUMsTUFBQSxDQUVEd1MsOEJBQThCLEdBQTlCLFNBQUFBLDhCQUE4QkEsQ0FBQzh3QixzQkFBc0IsRUFBRTtJQUFBLElBQUF2K0IsTUFBQTtJQUNuRHUrQixzQkFBc0IsQ0FBQ2xqQyxHQUFHLENBQUMseUJBQXlCLEVBQUUsMkJBQTJCLENBQUM7SUFDbEZrakMsc0JBQXNCLENBQUNqakMsRUFBRSxDQUFDLHlCQUF5QixFQUFFLDJCQUEyQixFQUFFLFlBQU07TUFDcEYwRSxNQUFJLENBQUN5VSw0QkFBNEIsQ0FBQzhwQixzQkFBc0IsQ0FBQztJQUM3RCxDQUFDLENBQUM7SUFFRixJQUFJLENBQUM5cEIsNEJBQTRCLENBQUM4cEIsc0JBQXNCLENBQUM7RUFDN0QsQ0FBQztFQUFBdGpDLE1BQUEsQ0FFRHdaLDRCQUE0QixHQUE1QixTQUFBQSw0QkFBNEJBLENBQUM4cEIsc0JBQXNCLEVBQUU7SUFBQSxJQUFBNThCLE1BQUE7SUFDakQsSUFBSSxDQUFDNDhCLHNCQUFzQixJQUFJQSxzQkFBc0IsQ0FBQ25tQyxNQUFNLEtBQUssQ0FBQyxFQUFFO01BQ2hFO0lBQ0o7SUFFQSxJQUFNdWMsY0FBYyxHQUFHNHBCLHNCQUFzQixDQUN4Q25qQyxJQUFJLENBQUMseUNBQXlDLENBQUMsQ0FDL0NvSyxLQUFLLENBQUMsQ0FBQztJQUVaLElBQUltUCxjQUFjLENBQUN2YyxNQUFNLEtBQUssQ0FBQyxFQUFFO01BQzdCO0lBQ0o7SUFFQSxJQUFNd2MsZ0JBQWdCLEdBQUdELGNBQWMsQ0FBQ25ZLEVBQUUsQ0FBQyxVQUFVLENBQUM7SUFDdEQsSUFBTXFZLFFBQVEsR0FBRyxDQUFDLEtBQUssRUFBRSxLQUFLLEVBQUUsS0FBSyxDQUFDO0lBRXRDQSxRQUFRLENBQUNDLE9BQU8sQ0FBQyxVQUFBQyxPQUFPLEVBQUk7TUFDeEIsSUFBTUMsTUFBTSxHQUFHdXBCLHNCQUFzQixDQUFDbmpDLElBQUksbUNBQWdDMlosT0FBTyxRQUFJLENBQUMsQ0FBQ3ZQLEtBQUssQ0FBQyxDQUFDO01BQzlGLElBQUl3UCxNQUFNLENBQUM1YyxNQUFNLEtBQUssQ0FBQyxFQUFFO1FBQ3JCO01BQ0o7TUFFQSxJQUFJd2MsZ0JBQWdCLEVBQUU7UUFDbEJqVCxNQUFJLENBQUNzVCwwQkFBMEIsQ0FBQ0QsTUFBTSxDQUFDO1FBQ3ZDQSxNQUFNLENBQUM3VCxHQUFHLENBQUMsU0FBUyxFQUFFLE1BQU0sQ0FBQyxDQUFDMUQsSUFBSSxDQUFDLGFBQWEsRUFBRSxNQUFNLENBQUMsQ0FBQ21DLFdBQVcsQ0FBQyxtQkFBbUIsQ0FBQztNQUM5RixDQUFDLE1BQU07UUFDSCtCLE1BQUksQ0FBQ3VULHdCQUF3QixDQUFDRixNQUFNLENBQUM7UUFDckNBLE1BQU0sQ0FBQzdULEdBQUcsQ0FBQyxTQUFTLEVBQUUsRUFBRSxDQUFDLENBQUMxRCxJQUFJLENBQUMsYUFBYSxFQUFFLE9BQU8sQ0FBQztNQUMxRDtJQUNKLENBQUMsQ0FBQztFQUNOLENBQUM7RUFBQXhDLE1BQUEsQ0FFRGdhLDBCQUEwQixHQUExQixTQUFBQSwwQkFBMEJBLENBQUNELE1BQU0sRUFBRTtJQUMvQkEsTUFBTSxDQUFDNVosSUFBSSxDQUFDLDhDQUE4QyxDQUFDLENBQUM2WCxJQUFJLENBQUMsVUFBQ3ZTLEVBQUUsRUFBRXlVLEVBQUUsRUFBSztNQUN6RSxJQUFNMVcsR0FBRyxHQUFHMUQsQ0FBQyxDQUFDb2EsRUFBRSxDQUFDO01BRWpCLElBQUksQ0FBQzFXLEdBQUcsQ0FBQ2pDLEVBQUUsQ0FBQywwQkFBMEIsQ0FBQyxFQUFFO1FBQ3JDaUMsR0FBRyxDQUFDaEIsSUFBSSxDQUFDLHdCQUF3QixFQUFFZ0IsR0FBRyxDQUFDa1EsSUFBSSxDQUFDLFVBQVUsQ0FBQyxHQUFHLE1BQU0sR0FBRyxPQUFPLENBQUM7TUFDL0U7TUFFQWxRLEdBQUcsQ0FBQ2tRLElBQUksQ0FBQyxVQUFVLEVBQUUsS0FBSyxDQUFDLENBQUNuUixVQUFVLENBQUMsVUFBVSxDQUFDO01BRWxELElBQUlpQixHQUFHLENBQUNqQyxFQUFFLENBQUMsbUJBQW1CLENBQUMsRUFBRTtRQUM3QmlDLEdBQUcsQ0FBQ2tRLElBQUksQ0FBQyxTQUFTLEVBQUUsS0FBSyxDQUFDO01BQzlCLENBQUMsTUFBTSxJQUFJbFEsR0FBRyxDQUFDakMsRUFBRSxDQUFDLFFBQVEsQ0FBQyxFQUFFO1FBQ3pCaUMsR0FBRyxDQUFDa1EsSUFBSSxDQUFDLGVBQWUsRUFBRSxDQUFDLENBQUM7TUFDaEMsQ0FBQyxNQUFNO1FBQ0hsUSxHQUFHLENBQUNzTyxHQUFHLENBQUMsRUFBRSxDQUFDO01BQ2Y7SUFDSixDQUFDLENBQUM7RUFDTixDQUFDO0VBQUE5UixNQUFBLENBRURpYSx3QkFBd0IsR0FBeEIsU0FBQUEsd0JBQXdCQSxDQUFDRixNQUFNLEVBQUU7SUFDN0JBLE1BQU0sQ0FBQzVaLElBQUksQ0FBQyw4Q0FBOEMsQ0FBQyxDQUFDNlgsSUFBSSxDQUFDLFVBQUN2UyxFQUFFLEVBQUV5VSxFQUFFLEVBQUs7TUFDekUsSUFBTTFXLEdBQUcsR0FBRzFELENBQUMsQ0FBQ29hLEVBQUUsQ0FBQztNQUNqQixJQUFNOHNCLFdBQVcsR0FBR3hqQyxHQUFHLENBQUNoQixJQUFJLENBQUMsd0JBQXdCLENBQUMsS0FBSyxNQUFNO01BRWpFZ0IsR0FBRyxDQUFDa1EsSUFBSSxDQUFDLFVBQVUsRUFBRXN6QixXQUFXLENBQUM7TUFDakMsSUFBSUEsV0FBVyxFQUFFO1FBQ2J4akMsR0FBRyxDQUFDaEIsSUFBSSxDQUFDLFVBQVUsRUFBRSxFQUFFLENBQUM7TUFDNUIsQ0FBQyxNQUFNO1FBQ0hnQixHQUFHLENBQUNqQixVQUFVLENBQUMsVUFBVSxDQUFDO01BQzlCO0lBQ0osQ0FBQyxDQUFDO0VBQ047O0VBRUE7QUFDSjtBQUNBO0FBQ0EsS0FISTtFQUFBdkMsTUFBQSxDQUlBaW5DLGlCQUFpQixHQUFqQixTQUFBQSxpQkFBaUJBLENBQUEsRUFBRztJQUNoQixJQUFJO01BQ0EsT0FBT3h5QixNQUFNLENBQUN5eUIsSUFBSSxLQUFLenlCLE1BQU0sQ0FBQzB5QixHQUFHO0lBQ3JDLENBQUMsQ0FBQyxPQUFPeHJDLENBQUMsRUFBRTtNQUNSLE9BQU8sSUFBSTtJQUNmO0VBQ0o7O0VBRUE7QUFDSjtBQUNBO0FBQ0E7QUFDQSxLQUpJO0VBQUFxRSxNQUFBLENBS0E0a0MscUJBQXFCLEdBQXJCLFNBQUFBLHFCQUFxQkEsQ0FBQ3RrQyxLQUFLLEVBQUU7SUFBQSxJQUFBZ0gsTUFBQTtJQUN6QixJQUFNOC9CLGNBQWMsR0FBR3RuQyxDQUFDLENBQUNRLEtBQUssQ0FBQ2tCLE1BQU0sQ0FBQztJQUN0QyxJQUFNb1EsS0FBSyxHQUFHdzFCLGNBQWMsQ0FBQ0MsT0FBTyxDQUFDLE1BQU0sQ0FBQztJQUM1QyxJQUFNci9CLFNBQVMsR0FBR2xJLENBQUMsQ0FBQyxxQkFBcUIsRUFBRThSLEtBQUssQ0FBQyxDQUFDRSxHQUFHLENBQUMsQ0FBQzs7SUFFdkQ7SUFDQSxJQUFJczFCLGNBQWMsQ0FBQzVrQyxJQUFJLENBQUMsTUFBTSxDQUFDLEtBQUssTUFBTSxJQUFJaVMsTUFBTSxDQUFDQyxRQUFRLEtBQUtDLFNBQVMsRUFBRTtNQUN6RTtJQUNKO0lBRUF0SCxzRUFBUyxDQUFDODNCLGlCQUFpQixDQUFDQyxZQUFZLENBQUNwOUIsU0FBUyxFQUFFNEosS0FBSyxDQUFDeXpCLFNBQVMsQ0FBQyxDQUFDLEVBQUUsOEJBQThCLEVBQUUsVUFBQzN1QixHQUFHLEVBQUUzQixRQUFRLEVBQUs7TUFDdEgsSUFBTTJ0QixxQkFBcUIsR0FBRzN0QixRQUFRLENBQUNwVSxJQUFJLElBQUksQ0FBQyxDQUFDO01BQ2pELElBQU0ybUMsd0JBQXdCLEdBQUd2eUIsUUFBUSxDQUFDMG9CLE9BQU8sSUFBSSxDQUFDLENBQUM7TUFDdkRuMkIsTUFBSSxDQUFDbzJCLHVCQUF1QixDQUFDZ0YscUJBQXFCLENBQUM7TUFDbkRwN0IsTUFBSSxDQUFDOFMsVUFBVSxDQUFDc29CLHFCQUFxQixFQUFFNEUsd0JBQXdCLENBQUM7TUFDaEVoZ0MsTUFBSSxDQUFDa1MsNEJBQTRCLENBQUM1SCxLQUFLLENBQUN6UixJQUFJLENBQUMsOEJBQThCLENBQUMsQ0FBQztNQUM3RW1ILE1BQUksQ0FBQzQ3Qix3QkFBd0IsQ0FBQyxDQUFDO01BQy9CWCw0REFBVyxDQUFDK0MsMEJBQTBCLENBQUM1QyxxQkFBcUIsQ0FBQztNQUU3RCxJQUFJLENBQUNwN0IsTUFBSSxDQUFDZ08scUJBQXFCLENBQUMxRCxLQUFLLENBQUMsRUFBRTtRQUNwQyxJQUFNMjFCLFFBQVEsR0FBRzMxQixLQUFLLENBQUN5MUIsT0FBTyxDQUFDLGNBQWMsQ0FBQyxDQUFDbG5DLElBQUksQ0FBQyxtQkFBbUIsQ0FBQztRQUN4RThoQyx5REFBWSxDQUFDLGVBQWUsRUFBRTtVQUFFc0YsUUFBUSxFQUFSQTtRQUFTLENBQUMsQ0FBQztNQUMvQztNQUVBampDLFFBQVEsQ0FBQ2tqQyxhQUFhLENBQUMsSUFBSUMsV0FBVyxDQUFDLHlCQUF5QixFQUFFO1FBQzlEQyxPQUFPLEVBQUUsSUFBSTtRQUNiQyxNQUFNLEVBQUU7VUFDSmxLLE9BQU8sRUFBRWlGLHFCQUFxQjtVQUM5Qi9oQyxJQUFJLEVBQUUybUM7UUFDVjtNQUNKLENBQUMsQ0FBQyxDQUFDO0lBQ1AsQ0FBQyxDQUFDO0VBQ047O0VBRUE7QUFDSjtBQUNBO0FBQ0EsS0FISTtFQUFBdG5DLE1BQUEsQ0FJQTBrQyxzQkFBc0IsR0FBdEIsU0FBQUEsc0JBQXNCQSxDQUFDa0QsT0FBTyxFQUFFQyxZQUFZLEVBQUU7SUFDMUMsSUFBTUMsVUFBVSxHQUFHRixPQUFPLENBQUNwbEMsSUFBSSxDQUFDLFlBQVksQ0FBQztJQUM3QyxJQUFNdWxDLG1CQUFtQixHQUFHRixZQUFZLENBQUNybEMsSUFBSSxDQUFDLGlCQUFpQixDQUFDO0lBQ2hFLElBQU1vZ0Msb0JBQW9CLEdBQUc5aUMsQ0FBQyxPQUFLaW9DLG1CQUFtQiw4QkFBMkIsQ0FBQztJQUVsRmpvQyxDQUFDLENBQUMscUJBQXFCLEVBQUUrbkMsWUFBWSxDQUFDLENBQUNobEMsSUFBSSxDQUFDaWxDLFVBQVUsQ0FBQztJQUN2RGxGLG9CQUFvQixDQUFDLy9CLElBQUksQ0FBSSxJQUFJLENBQUNnZ0Msd0JBQXdCLENBQUNrRixtQkFBbUIsQ0FBQyxTQUFJRCxVQUFZLENBQUM7SUFDaEcsSUFBSSxDQUFDanpCLHVCQUF1QixDQUFDK3RCLG9CQUFvQixFQUFFLFFBQVEsRUFBRSxXQUFXLENBQUM7RUFDN0UsQ0FBQztFQUFBNWlDLE1BQUEsQ0FFRDZVLHVCQUF1QixHQUF2QixTQUFBQSx1QkFBdUJBLENBQUNtekIsUUFBUSxFQUFFQyxRQUFRLEVBQUVDLGNBQWMsRUFBRTtJQUN4REYsUUFBUSxDQUFDeGxDLElBQUksQ0FBQztNQUNWMmxDLElBQUksRUFBRUYsUUFBUTtNQUNkLFdBQVcsRUFBRUM7SUFDakIsQ0FBQyxDQUFDO0VBQ04sQ0FBQztFQUFBbG9DLE1BQUEsQ0FFRHNWLHFCQUFxQixHQUFyQixTQUFBQSxxQkFBcUJBLENBQUMweUIsUUFBUSxFQUFFO0lBQzVCLE9BQU8sQ0FBQyxDQUFDQSxRQUFRLENBQUNYLE9BQU8sQ0FBQyxZQUFZLENBQUMsQ0FBQ2xxQyxNQUFNO0VBQ2xELENBQUM7RUFBQTZDLE1BQUEsQ0FFRG1kLGdCQUFnQixHQUFoQixTQUFBQSxnQkFBZ0JBLENBQUMvVCxLQUFLLEVBQUU7SUFDcEIsSUFBSWcvQiwyREFBQSxDQUFjaC9CLEtBQUssQ0FBQyxFQUFFO01BQ3RCLElBQU12SSxZQUFZLEdBQUd3TSx3RUFBVyxDQUFDek0sV0FBVyxDQUFDMEksU0FBUyxDQUNsREYsS0FBSyxDQUFDekksSUFBSSxFQUNWO1FBQUUsSUFBSSxFQUFFLElBQUksQ0FBQ3FVLE9BQU8sQ0FBQzlNO01BQVM7TUFDOUI7QUFDaEI7QUFDQTtBQUNBO0FBQ0E7QUFDQSxRQUdZLENBQUM7TUFFRCxJQUFNL0MsWUFBWSxHQUFHa0ksd0VBQVcsQ0FBQ3pNLFdBQVcsQ0FBQzBJLFNBQVMsQ0FDbERGLEtBQUssQ0FBQ3pJLElBQUksRUFDVjtRQUFFLElBQUksRUFBRSxJQUFJLENBQUNxVSxPQUFPLENBQUM3TTtNQUFZO01BQ2pDO0FBQ2hCO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsUUFHWSxDQUFDO01BRUQsSUFBTS9DLGVBQWUsR0FBR2lJLHdFQUFXLENBQUN6TSxXQUFXLENBQUMwSSxTQUFTLENBQUNGLEtBQUssQ0FBQ3pJLElBQUksQ0FBQztNQUVyRSxJQUFJLENBQUNqQixZQUFZLENBQUMyb0MsaUJBQWlCLENBQUM7UUFDaENsakMsWUFBWSxFQUFaQSxZQUFZO1FBQ1p0RSxZQUFZLEVBQVpBLFlBQVk7UUFDWnVFLGVBQWUsRUFBZkE7TUFDSixDQUFDLENBQUM7SUFDTixDQUFDLE1BQU07TUFDSCxJQUFJLENBQUMxRixZQUFZLENBQUM0b0MsWUFBWSxDQUFDLENBQUM7SUFDcEM7RUFDSjs7RUFFQTtBQUNKO0FBQ0E7QUFDQTtBQUNBLEtBSkk7RUFBQXRvQyxNQUFBLENBS0EyaUMsb0JBQW9CLEdBQXBCLFNBQUFBLG9CQUFvQkEsQ0FBQSxFQUFHO0lBQUEsSUFBQTc2QixNQUFBO0lBQ25CLElBQUksQ0FBQ0YsTUFBTSxDQUFDdkgsRUFBRSxDQUFDLE9BQU8sRUFBRSwrQkFBK0IsRUFBRSxVQUFBQyxLQUFLLEVBQUk7TUFDOURBLEtBQUssQ0FBQ0MsY0FBYyxDQUFDLENBQUM7TUFDdEIsSUFBTWdvQyxPQUFPLEdBQUd6b0MsQ0FBQyxDQUFDUSxLQUFLLENBQUNHLGFBQWEsQ0FBQztNQUN0QyxJQUFNOC9CLFNBQVMsR0FBR3o0QixNQUFJLENBQUNrTCxZQUFZLENBQUNsTCxNQUFJLENBQUNGLE1BQU0sQ0FBQztNQUNoRCxJQUFNbzRCLE1BQU0sR0FBR08sU0FBUyxDQUFDSixRQUFRLENBQUNILE1BQU07TUFDeEMsSUFBTXdJLFdBQVcsR0FBRzdTLFFBQVEsQ0FBQ3FLLE1BQU0sQ0FBQ3IvQixJQUFJLENBQUMsYUFBYSxDQUFDLEVBQUUsRUFBRSxDQUFDO01BQzVELElBQU04bkMsV0FBVyxHQUFHOVMsUUFBUSxDQUFDcUssTUFBTSxDQUFDci9CLElBQUksQ0FBQyxhQUFhLENBQUMsRUFBRSxFQUFFLENBQUM7TUFFNUQsSUFBSXdZLEdBQUcsR0FBR2lwQiw2REFBSyxDQUFDcUQsV0FBVyxDQUFDekYsTUFBTSxDQUFDbHVCLEdBQUcsQ0FBQyxDQUFDLENBQUMsR0FBRzZqQixRQUFRLENBQUNxSyxNQUFNLENBQUNsdUIsR0FBRyxDQUFDLENBQUMsRUFBRSxFQUFFLENBQUMsR0FBRzAyQixXQUFXO01BQ3BGO01BQ0EsSUFBSUQsT0FBTyxDQUFDNW5DLElBQUksQ0FBQyxRQUFRLENBQUMsS0FBSyxLQUFLLEVBQUU7UUFDbEN3WSxHQUFHLEdBQUdpcEIsNkRBQUssQ0FBQ3NHLGtDQUFrQyxDQUFDdnZCLEdBQUcsRUFBRXN2QixXQUFXLENBQUM7TUFDcEUsQ0FBQyxNQUFNLElBQUl0dkIsR0FBRyxHQUFHLENBQUMsRUFBRTtRQUNoQkEsR0FBRyxHQUFHaXBCLDZEQUFLLENBQUN1RyxrQ0FBa0MsQ0FBQ3h2QixHQUFHLEVBQUVxdkIsV0FBVyxDQUFDO01BQ3BFOztNQUVBO01BQ0FqSSxTQUFTLENBQUNKLFFBQVEsQ0FBQ0gsTUFBTSxDQUFDbHVCLEdBQUcsQ0FBQ3FILEdBQUcsQ0FBQztNQUNsQztNQUNBb25CLFNBQVMsQ0FBQ0osUUFBUSxDQUFDN2QsS0FBSyxDQUFDemYsSUFBSSxDQUFDc1csR0FBRyxDQUFDO01BQ2xDO01BQ0FyUixNQUFJLENBQUNxN0Isa0JBQWtCLENBQUMyQixZQUFZLENBQUMsQ0FBQztNQUV0Q2g5QixNQUFJLENBQUNvN0Isd0JBQXdCLENBQUMsQ0FBQztJQUNuQyxDQUFDLENBQUM7O0lBRUY7SUFDQSxJQUFJLENBQUN0N0IsTUFBTSxDQUFDdkgsRUFBRSxDQUFDLFVBQVUsRUFBRSw2QkFBNkIsRUFBRSxVQUFBQyxLQUFLLEVBQUk7TUFDL0Q7TUFDQSxJQUFNOGxDLENBQUMsR0FBRzlsQyxLQUFLLENBQUNzb0MsS0FBSyxJQUFJdG9DLEtBQUssQ0FBQzI3QixPQUFPO01BQ3RDLElBQUltSyxDQUFDLEtBQUssRUFBRSxFQUFFO1FBQ1Y7UUFDQTlsQyxLQUFLLENBQUNDLGNBQWMsQ0FBQyxDQUFDO01BQzFCO0lBQ0osQ0FBQyxDQUFDO0lBRUYsSUFBSSxDQUFDcUgsTUFBTSxDQUFDdkgsRUFBRSxDQUFDLE9BQU8sRUFBRSw2QkFBNkIsRUFBRSxZQUFNO01BQ3pEeUgsTUFBSSxDQUFDbzdCLHdCQUF3QixDQUFDLENBQUM7SUFDbkMsQ0FBQyxDQUFDO0VBQ047O0VBRUE7QUFDSjtBQUNBO0FBQ0E7QUFDQSxLQUpJO0VBQUFsakMsTUFBQSxDQUtBMlQsZ0JBQWdCLEdBQWhCLFNBQUFBLGdCQUFnQkEsQ0FBQ3JULEtBQUssRUFBRXNULElBQUksRUFBRTtJQUFBLElBQUEzSixNQUFBO0lBQzFCLElBQU00K0IsYUFBYSxHQUFHL29DLENBQUMsQ0FBQyx3QkFBd0IsRUFBRUEsQ0FBQyxDQUFDUSxLQUFLLENBQUNrQixNQUFNLENBQUMsQ0FBQztJQUNsRSxJQUFNeVMsY0FBYyxHQUFHNDBCLGFBQWEsQ0FBQy8yQixHQUFHLENBQUMsQ0FBQztJQUMxQyxJQUFNb0MsV0FBVyxHQUFHMjBCLGFBQWEsQ0FBQ2xvQyxJQUFJLENBQUMsYUFBYSxDQUFDOztJQUVyRDtJQUNBLElBQUk4VCxNQUFNLENBQUNDLFFBQVEsS0FBS0MsU0FBUyxFQUFFO01BQy9CO0lBQ0o7O0lBRUE7SUFDQXJVLEtBQUssQ0FBQ0MsY0FBYyxDQUFDLENBQUM7SUFFdEJzb0MsYUFBYSxDQUNSLzJCLEdBQUcsQ0FBQ29DLFdBQVcsQ0FBQyxDQUNoQlIsSUFBSSxDQUFDLFVBQVUsRUFBRSxJQUFJLENBQUM7SUFFM0IsSUFBSSxDQUFDa0IsUUFBUSxDQUFDbFEsSUFBSSxDQUFDLENBQUM7O0lBRXBCO0lBQ0EySSxzRUFBUyxDQUFDbUosSUFBSSxDQUFDc3lCLE9BQU8sQ0FBQ3pHLDhEQUFpQixDQUFDLElBQUkzdEIsUUFBUSxDQUFDZCxJQUFJLENBQUMsQ0FBQyxFQUFFLFVBQUM4QyxHQUFHLEVBQUUzQixRQUFRLEVBQUs7TUFDN0V5dEIsc0VBQWdCLENBQUN6dEIsUUFBUSxDQUFDcFUsSUFBSSxDQUFDb29DLE9BQU8sQ0FBQztNQUN2QyxJQUFNckQsWUFBWSxHQUFHaHZCLEdBQUcsSUFBSTNCLFFBQVEsQ0FBQ3BVLElBQUksQ0FBQ3dWLEtBQUs7TUFFL0MweUIsYUFBYSxDQUNSLzJCLEdBQUcsQ0FBQ21DLGNBQWMsQ0FBQyxDQUNuQlAsSUFBSSxDQUFDLFVBQVUsRUFBRSxLQUFLLENBQUM7TUFFNUJ6SixNQUFJLENBQUMySyxRQUFRLENBQUMvUSxJQUFJLENBQUMsQ0FBQzs7TUFFcEI7TUFDQSxJQUFJNmhDLFlBQVksRUFBRTtRQUNkO1FBQ0EsSUFBTXZ3QixHQUFHLEdBQUc3USxRQUFRLENBQUM4USxhQUFhLENBQUMsS0FBSyxDQUFDO1FBQ3pDRCxHQUFHLENBQUNFLFNBQVMsR0FBR3F3QixZQUFZO1FBRTVCLElBQUksQ0FBQ3o3QixNQUFJLENBQUNxTCxxQkFBcUIsQ0FBQ3V6QixhQUFhLENBQUMsRUFBRTtVQUM1Q3Q3Qix5REFBVSxDQUFDLENBQUMsQ0FBQ2dJLGtCQUFrQixHQUFHc3pCLGFBQWE7UUFDbkQ7UUFFQSxPQUFPcjdCLDZEQUFjLENBQUMySCxHQUFHLENBQUNLLFdBQVcsSUFBSUwsR0FBRyxDQUFDTSxTQUFTLENBQUM7TUFDM0Q7O01BRUE7TUFDQSxJQUFJeEwsTUFBSSxDQUFDK1MsWUFBWSxFQUFFO1FBQ25CL1MsTUFBSSxDQUFDK1MsWUFBWSxDQUFDZ3NCLElBQUksQ0FBQyxDQUFDO1FBRXhCLElBQUl2MEIsTUFBTSxDQUFDdzBCLGVBQWUsRUFBRTtVQUN4QmgvQixNQUFJLENBQUMrUyxZQUFZLENBQUNrc0IsTUFBTSxDQUFDMWtDLFFBQVEsQ0FBQyxxQkFBcUIsQ0FBQztRQUM1RDtRQUVBLElBQUksQ0FBQ3lGLE1BQUksQ0FBQ3FMLHFCQUFxQixDQUFDdXpCLGFBQWEsQ0FBQyxFQUFFO1VBQzVDNStCLE1BQUksQ0FBQytTLFlBQVksQ0FBQ3pILGtCQUFrQixHQUFHc3pCLGFBQWE7UUFDeEQ7UUFFQTUrQixNQUFJLENBQUM0UyxpQkFBaUIsQ0FBQzVTLE1BQUksQ0FBQytTLFlBQVksRUFBRWpJLFFBQVEsQ0FBQ3BVLElBQUksQ0FBQ3dvQyxTQUFTLENBQUNodUIsRUFBRSxDQUFDO01BQ3pFLENBQUMsTUFBTTtRQUNIbFIsTUFBSSxDQUFDMkssUUFBUSxDQUFDbFEsSUFBSSxDQUFDLENBQUM7UUFDcEI7UUFDQXVGLE1BQUksQ0FBQ20vQixVQUFVLENBQUNyMEIsUUFBUSxDQUFDcFUsSUFBSSxDQUFDd29DLFNBQVMsQ0FBQ0UsUUFBUSxJQUFJcC9CLE1BQUksQ0FBQytLLE9BQU8sQ0FBQ3MwQixJQUFJLENBQUM5eUIsSUFBSSxDQUFDO01BQy9FO0lBQ0osQ0FBQyxDQUFDO0lBRUYsSUFBSSxDQUFDM0IsdUJBQXVCLENBQUNnMEIsYUFBYSxDQUFDL3pCLElBQUksQ0FBQyxDQUFDLEVBQUUsUUFBUSxFQUFFLFFBQVEsQ0FBQztFQUMxRTs7RUFFQTtBQUNKO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FMSTtFQUFBOVUsTUFBQSxDQU1BdXBDLGNBQWMsR0FBZCxTQUFBQSxjQUFjQSxDQUFDQyxVQUFVLEVBQUVDLFVBQVUsRUFBRTtJQUNuQyxJQUFNelYsT0FBTyxHQUFHO01BQ1prRSxRQUFRLEVBQUUsY0FBYztNQUN4QnpILE1BQU0sRUFBRTtRQUNKaVosT0FBTyxFQUFFRjtNQUNiLENBQUM7TUFDREcsTUFBTSxFQUFFO1FBQ0puekIsSUFBSSxFQUFFO1VBQ0ZvekIsV0FBVyxFQUFFO1lBQ1R4NkIsS0FBSyxFQUFFO1VBQ1g7UUFDSjtNQUNKO0lBQ0osQ0FBQztJQUVEL0Isc0VBQVMsQ0FBQ21KLElBQUksQ0FBQ3F6QixVQUFVLENBQUM3VixPQUFPLEVBQUV5VixVQUFVLENBQUM7RUFDbEQ7O0VBRUE7QUFDSjtBQUNBO0FBQ0E7QUFDQSxLQUpJO0VBQUF6cEMsTUFBQSxDQUtBb3BDLFVBQVUsR0FBVixTQUFBQSxVQUFVQSxDQUFDMy9CLEdBQUcsRUFBRTtJQUNaLElBQUksSUFBSSxDQUFDdzlCLGlCQUFpQixDQUFDLENBQUMsSUFBSSxDQUFDeHlCLE1BQU0sQ0FBQ3ExQixTQUFTLEVBQUU7TUFDL0NyMUIsTUFBTSxDQUFDMHlCLEdBQUcsQ0FBQ3BJLFFBQVEsR0FBR3QxQixHQUFHO0lBQzdCLENBQUMsTUFBTTtNQUNIZ0wsTUFBTSxDQUFDc3FCLFFBQVEsR0FBR3QxQixHQUFHO0lBQ3pCO0VBQ0o7O0VBRUE7QUFDSjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FOSTtFQUFBekosTUFBQSxDQU9BNmMsaUJBQWlCLEdBQWpCLFNBQUFBLGlCQUFpQkEsQ0FBQ2t0QixLQUFLLEVBQUVQLFVBQVUsRUFBRUMsVUFBVSxFQUFFO0lBQzdDLElBQUksQ0FBQ0YsY0FBYyxDQUFDQyxVQUFVLEVBQUUsVUFBQzl5QixHQUFHLEVBQUUzQixRQUFRLEVBQUs7TUFDL0MsSUFBSTJCLEdBQUcsRUFBRTtRQUNMO01BQ0o7TUFFQXF6QixLQUFLLENBQUNDLGFBQWEsQ0FBQ2oxQixRQUFRLENBQUM7O01BRTdCO01BQ0EsSUFBTWxWLEtBQUssR0FBR0MsQ0FBQyxDQUFDLE1BQU0sQ0FBQztNQUN2QixJQUFNbXFDLGFBQWEsR0FBR25xQyxDQUFDLENBQUMsc0JBQXNCLEVBQUVpcUMsS0FBSyxDQUFDRyxRQUFRLENBQUM7TUFDL0QsSUFBTUMsWUFBWSxHQUFHcnFDLENBQUMsQ0FBQyw2QkFBNkIsQ0FBQztNQUNyRCxJQUFNcWdDLFFBQVEsR0FBRzhKLGFBQWEsQ0FBQ3RwQyxJQUFJLENBQUMsY0FBYyxDQUFDLElBQUksQ0FBQztNQUN4RCxJQUFNeXBDLGdCQUFnQixHQUFHdHFDLENBQUMsQ0FBQyx5QkFBeUIsQ0FBQztNQUNyRCxJQUFNdXFDLG1CQUFtQixHQUFHdnFDLENBQUMsQ0FBQyw0Q0FBNEMsQ0FBQztNQUMzRSxJQUFNd3FDLGNBQWMsR0FBR3hxQyxDQUFDLENBQUMsOEJBQThCLENBQUM7TUFDeEQsSUFBTXlxQyxtQkFBbUIsR0FBRyxTQUF0QkEsbUJBQW1CQSxDQUFBLEVBQVM7UUFDOUIsSUFBTUMsaUJBQWlCLEdBQUcxcUMsQ0FBQyxDQUFDLDRCQUE0QixDQUFDO1FBRXpEMHFDLGlCQUFpQixDQUFDNXFCLE1BQU0sQ0FBQywrQ0FBK0MsQ0FBQztRQUN6RTlmLENBQUMsQ0FBQyw0QkFBNEIsRUFBRTBxQyxpQkFBaUIsQ0FBQyxDQUFDOWxDLElBQUksQ0FBQyxDQUFDO1FBQ3pEK1AsTUFBTSxDQUFDc3FCLFFBQVEsQ0FBQzBMLE1BQU0sQ0FBQyxDQUFDO01BQzVCLENBQUM7TUFFRE4sWUFBWSxDQUFDM2xDLFFBQVEsQ0FBQyxzQkFBc0IsQ0FBQztNQUM3QzNFLEtBQUssQ0FBQ2lGLE9BQU8sQ0FBQyxzQkFBc0IsRUFBRXE3QixRQUFRLENBQUM7TUFFL0MsSUFBSXNKLFVBQVUsRUFBRTtRQUNaQSxVQUFVLENBQUMxMEIsUUFBUSxDQUFDO01BQ3hCO01BRUEsSUFBSXExQixnQkFBZ0IsQ0FBQ2p0QyxNQUFNLElBQUlrdEMsbUJBQW1CLENBQUNsdEMsTUFBTSxFQUFFO1FBQ3ZEa3RDLG1CQUFtQixDQUFDaHFDLEVBQUUsQ0FBQyxPQUFPLEVBQUVrcUMsbUJBQW1CLENBQUM7UUFDcERELGNBQWMsQ0FBQ2pxQyxFQUFFLENBQUMsT0FBTyxFQUFFa3FDLG1CQUFtQixDQUFDO01BQ25EO0lBQ0osQ0FBQyxDQUFDO0VBQ047O0VBRUE7QUFDSjtBQUNBO0FBQ0EsS0FISTtFQUFBdnFDLE1BQUEsQ0FJQTA5Qix1QkFBdUIsR0FBdkIsU0FBQUEsdUJBQXVCQSxDQUFDLzhCLElBQUksRUFBRTtJQUMxQjhoQyxtQkFBQSxDQUFBcG1DLFNBQUEsQ0FBTXFoQyx1QkFBdUIsQ0FBQXBnQyxJQUFBLE9BQUNxRCxJQUFJO0lBQ2xDLElBQUksQ0FBQ3djLGdCQUFnQixDQUFDeGMsSUFBSSxDQUFDeUksS0FBSyxDQUFDO0VBQ3JDLENBQUM7RUFBQXBKLE1BQUEsQ0FFRGtqQyx3QkFBd0IsR0FBeEIsU0FBQUEsd0JBQXdCQSxDQUFBLEVBQUc7SUFDdkIsSUFBTXR4QixLQUFLLEdBQUc5UixDQUFDLENBQUMsMEJBQTBCLENBQUM7SUFDM0MsSUFBTTRxQyxhQUFhLEdBQUc5NEIsS0FBSyxDQUFDKzRCLGNBQWMsQ0FBQyxDQUFDO0lBRTVDLElBQU1DLGNBQWMsR0FBRyxDQUFDLENBQUM7SUFFekIsU0FBQXA3QixTQUFBLEdBQUFVLCtCQUFBLENBQTJCdzZCLGFBQWEsR0FBQWo3QixLQUFBLElBQUFBLEtBQUEsR0FBQUQsU0FBQSxJQUFBalMsSUFBQSxHQUFFO01BQUEsSUFBL0JzdEMsWUFBWSxHQUFBcDdCLEtBQUEsQ0FBQWpTLEtBQUE7TUFDbkIsSUFBUW9GLElBQUksR0FBWWlvQyxZQUFZLENBQTVCam9DLElBQUk7UUFBRXBGLEtBQUssR0FBS3F0QyxZQUFZLENBQXRCcnRDLEtBQUs7TUFFbkIsSUFBSW9GLElBQUksS0FBSyxZQUFZLEVBQUU7UUFDdkJnb0MsY0FBYyxDQUFDNWlDLFNBQVMsR0FBRy9HLE1BQU0sQ0FBQ3pELEtBQUssQ0FBQztNQUM1QztNQUVBLElBQUlvRixJQUFJLEtBQUssT0FBTyxFQUFFO1FBQ2xCZ29DLGNBQWMsQ0FBQ3pLLFFBQVEsR0FBR2wvQixNQUFNLENBQUN6RCxLQUFLLENBQUM7TUFDM0M7TUFFQSxJQUFJb0YsSUFBSSxDQUFDdWhCLEtBQUssQ0FBQyxXQUFXLENBQUMsRUFBRTtRQUN6QixJQUFNMm1CLGFBQWEsR0FBRztVQUNsQjdyQixRQUFRLEVBQUVoZSxNQUFNLENBQUMyQixJQUFJLENBQUN1aEIsS0FBSyxDQUFDLE1BQU0sQ0FBQyxDQUFDLENBQUMsQ0FBQyxDQUFDO1VBQ3ZDNG1CLFdBQVcsRUFBRXZ0QztRQUNqQixDQUFDO1FBRURvdEMsY0FBYyxDQUFDSSxnQkFBZ0IsR0FBR0osY0FBYyxZQUFkQSxjQUFjLENBQUVJLGdCQUFnQixNQUFBcjZCLE1BQUEsQ0FDeERpNkIsY0FBYyxDQUFDSSxnQkFBZ0IsR0FBRUYsYUFBYSxLQUNsRCxDQUFDQSxhQUFhLENBQUM7TUFDekI7SUFDSjtJQUVBeG1DLFFBQVEsQ0FBQ2tqQyxhQUFhLENBQUMsSUFBSUMsV0FBVyxDQUFDLGlCQUFpQixFQUFFO01BQ3REQyxPQUFPLEVBQUUsSUFBSTtNQUNiQyxNQUFNLEVBQUU7UUFBRWlELGNBQWMsRUFBZEE7TUFBZTtJQUM3QixDQUFDLENBQUMsQ0FBQztFQUNQLENBQUM7RUFBQTVxQyxNQUFBLENBRURpakMsa0JBQWtCLEdBQWxCLFNBQUFBLGtCQUFrQkEsQ0FBQSxFQUFHO0lBQ2pCLElBQUksQ0FBQ3I3QixNQUFNLENBQUNvUSxJQUFJLENBQUMsVUFBQzdiLENBQUMsRUFBRTh1QyxLQUFLLEVBQUs7TUFDM0IsU0FBU0MsVUFBVUEsQ0FBQ0MsVUFBVSxFQUFFO1FBQzVCLElBQU1DLGFBQWEsR0FBR0QsVUFBVSxDQUFDM3pCLGFBQWEsQ0FBQyx5QkFBeUIsQ0FBQztRQUN6RSxJQUFNNnpCLFdBQVcsR0FBR0YsVUFBVSxDQUFDM3pCLGFBQWEsQ0FBQyx1QkFBdUIsQ0FBQztRQUNyRSxJQUFNOHpCLFlBQVksR0FBR0gsVUFBVSxDQUFDM3pCLGFBQWEsQ0FBQyx3QkFBd0IsQ0FBQztRQUN2RSxJQUFNMlgsS0FBSyxHQUFHd0csUUFBUSxDQUFDeVYsYUFBYSxDQUFDNXRDLEtBQUssRUFBRSxFQUFFLENBQUM7UUFDL0MsSUFBTTR4QixJQUFJLEdBQUd1RyxRQUFRLENBQUMyVixZQUFZLENBQUM5dEMsS0FBSyxFQUFFLEVBQUUsQ0FBQztRQUM3QyxJQUFJK3RDLFdBQVc7UUFFZixJQUFJLENBQUN0cUMsTUFBTSxDQUFDdXFDLEtBQUssQ0FBQ3JjLEtBQUssQ0FBQyxJQUFJLENBQUNsdUIsTUFBTSxDQUFDdXFDLEtBQUssQ0FBQ3BjLElBQUksQ0FBQyxFQUFFO1VBQzdDLFFBQVFELEtBQUs7WUFDYixLQUFLLENBQUM7Y0FDRm9jLFdBQVcsR0FBS25jLElBQUksR0FBRyxDQUFDLEtBQUssQ0FBQyxJQUFJQSxJQUFJLEdBQUcsR0FBRyxLQUFLLENBQUMsSUFBS0EsSUFBSSxHQUFHLEdBQUcsS0FBSyxDQUFDLEdBQUksRUFBRSxHQUFHLEVBQUU7Y0FDbEY7WUFDSixLQUFLLENBQUM7WUFBRSxLQUFLLENBQUM7WUFBRSxLQUFLLENBQUM7WUFBRSxLQUFLLEVBQUU7Y0FDM0JtYyxXQUFXLEdBQUcsRUFBRTtjQUNoQjtZQUNKO2NBQ0lBLFdBQVcsR0FBRyxFQUFFO1VBQ3BCO1FBQ0o7UUFFQSxLQUFLLElBQUlyYyxHQUFHLEdBQUcsRUFBRSxFQUFFQSxHQUFHLElBQUksRUFBRSxFQUFFQSxHQUFHLEVBQUUsRUFBRTtVQUNqQyxJQUFNOVQsTUFBTSxHQUFHaXdCLFdBQVcsQ0FBQzd6QixhQUFhLHFCQUFrQjBYLEdBQUcsUUFBSSxDQUFDO1VBQ2xFLElBQUlBLEdBQUcsSUFBSXFjLFdBQVcsSUFBSSxDQUFDbndCLE1BQU0sRUFBRTtZQUMvQml3QixXQUFXLENBQUNyWCxPQUFPLENBQUN6YSxHQUFHLENBQUMsSUFBSWt5QixNQUFNLENBQUN2YyxHQUFHLEVBQUVBLEdBQUcsQ0FBQyxDQUFDO1VBQ2pELENBQUMsTUFBTSxJQUFJQSxHQUFHLEdBQUdxYyxXQUFXLElBQUlud0IsTUFBTSxFQUFFO1lBQ3BDQSxNQUFNLENBQUNsWixNQUFNLENBQUMsQ0FBQztVQUNuQjtRQUNKO01BQ0o7TUFFQXBDLENBQUMsQ0FBQ21yQyxLQUFLLENBQUMsQ0FBQzVxQyxFQUFFLENBQUMsUUFBUSxFQUFFLFVBQUMxRSxDQUFDLEVBQUs7UUFDekIsSUFBTXd2QyxVQUFVLEdBQUd4dkMsQ0FBQyxDQUFDNkYsTUFBTSxJQUFJN0YsQ0FBQyxDQUFDNkYsTUFBTSxDQUFDUixPQUFPLElBQUlyRixDQUFDLENBQUM2RixNQUFNLENBQUNSLE9BQU8sQ0FBQywrQkFBK0IsQ0FBQztRQUNwRyxJQUFJbXFDLFVBQVUsRUFBRTtVQUNaRCxVQUFVLENBQUNDLFVBQVUsQ0FBQztRQUMxQjtNQUNKLENBQUMsQ0FBQztNQUVGRixLQUFLLENBQUMvRSxnQkFBZ0IsQ0FBQywrQkFBK0IsQ0FBQyxDQUFDcnNCLE9BQU8sQ0FBQyxVQUFDc3hCLFVBQVUsRUFBSztRQUM1RUQsVUFBVSxDQUFDQyxVQUFVLENBQUM7TUFDMUIsQ0FBQyxDQUFDO0lBQ04sQ0FBQyxDQUFDO0VBQ04sQ0FBQztFQUFBLE9BQUE5NkIsY0FBQTtBQUFBLEVBbnNCdUNzdEIsNkRBQWtCOzs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQ2Y5RDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ08sSUFBTStOLHlCQUF5QixHQUFHLFNBQTVCQSx5QkFBeUJBLENBQUd2M0IsUUFBUSxFQUFJO0VBQ2pELElBQU13M0IsR0FBRyxHQUFHLElBQUlqM0IsUUFBUSxDQUFDLENBQUM7RUFFMUIsSUFBSTtJQUNBLFNBQUFsRixTQUFBLEdBQUFVLCtCQUFBLENBQXlCaUUsUUFBUSxHQUFBMUUsS0FBQSxJQUFBQSxLQUFBLEdBQUFELFNBQUEsSUFBQWpTLElBQUEsR0FBRTtNQUFBLElBQUFxdUMsV0FBQSxHQUFBbjhCLEtBQUEsQ0FBQWpTLEtBQUE7UUFBdkI4RCxHQUFHLEdBQUFzcUMsV0FBQTtRQUFFOTVCLEdBQUcsR0FBQTg1QixXQUFBO01BQ2hCLElBQUk5NUIsR0FBRyxLQUFLLEVBQUUsRUFBRTtRQUNaNjVCLEdBQUcsQ0FBQy9yQixNQUFNLENBQUN0ZSxHQUFHLEVBQUV3USxHQUFHLENBQUM7TUFDeEI7SUFDSjtFQUNKLENBQUMsQ0FBQyxPQUFPblcsQ0FBQyxFQUFFO0lBQ1I4VixPQUFPLENBQUNDLEdBQUcsQ0FBQy9WLENBQUMsQ0FBQyxDQUFDLENBQUM7RUFDcEI7RUFFQSxPQUFPZ3dDLEdBQUc7QUFDZCxDQUFDOztBQUVEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNPLElBQU1FLHdCQUF3QixHQUFHLFNBQTNCQSx3QkFBd0JBLENBQUcxM0IsUUFBUSxFQUFJO0VBQ2hELElBQU13M0IsR0FBRyxHQUFHLElBQUlqM0IsUUFBUSxDQUFDLENBQUM7RUFFMUIsSUFBSTtJQUNBLFNBQUFvM0IsVUFBQSxHQUFBNTdCLCtCQUFBLENBQXlCaUUsUUFBUSxHQUFBNDNCLE1BQUEsSUFBQUEsTUFBQSxHQUFBRCxVQUFBLElBQUF2dUMsSUFBQSxHQUFFO01BQUEsSUFBQXl1QyxZQUFBLEdBQUFELE1BQUEsQ0FBQXZ1QyxLQUFBO1FBQXZCOEQsR0FBRyxHQUFBMHFDLFlBQUE7UUFBRWw2QixHQUFHLEdBQUFrNkIsWUFBQTtNQUNoQixJQUFJLEVBQUVsNkIsR0FBRyxZQUFZMlEsSUFBSSxDQUFDLElBQUkzUSxHQUFHLENBQUNsUCxJQUFJLElBQUlrUCxHQUFHLENBQUMybkIsSUFBSSxFQUFFO1FBQ2hEa1MsR0FBRyxDQUFDL3JCLE1BQU0sQ0FBQ3RlLEdBQUcsRUFBRXdRLEdBQUcsQ0FBQztNQUN4QjtJQUNKO0VBQ0osQ0FBQyxDQUFDLE9BQU9uVyxDQUFDLEVBQUU7SUFDUjhWLE9BQU8sQ0FBQzBFLEtBQUssQ0FBQ3hhLENBQUMsQ0FBQyxDQUFDLENBQUM7RUFDdEI7RUFFQSxPQUFPZ3dDLEdBQUc7QUFDZCxDQUFDOztBQUVEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDTyxJQUFNdEosaUJBQWlCLEdBQUcsU0FBcEJBLGlCQUFpQkEsQ0FBR2x1QixRQUFRO0VBQUEsT0FBSXUzQix5QkFBeUIsQ0FBQ0csd0JBQXdCLENBQUMxM0IsUUFBUSxDQUFDLENBQUM7QUFBQSxFOzs7Ozs7Ozs7Ozs7Ozs7QUNoRC9EO0FBRTNDLElBQU1vdUIsV0FBVyxHQUFHO0VBQ2hCK0MsMEJBQTBCLEVBQUUsU0FBNUJBLDBCQUEwQkEsQ0FBR0gsaUJBQWlCLEVBQUs7SUFDL0MsSUFBSSxDQUFDQSxpQkFBaUIsQ0FBQ3BwQixLQUFLLElBQUlsVyxvREFBVyxFQUFFO0lBRTdDLElBQUlrVyxLQUFLLEdBQUcsQ0FBQztJQUViLElBQUksQ0FBQ29wQixpQkFBaUIsQ0FBQ3BwQixLQUFLLENBQUNvbEIsV0FBVyxFQUFFO01BQ3RDLElBQUlnRSxpQkFBaUIsQ0FBQ3BwQixLQUFLLENBQUNDLFdBQVcsRUFBRTtRQUNyQ0QsS0FBSyxHQUFHb3BCLGlCQUFpQixDQUFDcHBCLEtBQUssQ0FBQ0MsV0FBVyxDQUFDeGUsS0FBSztNQUNyRDtNQUVBLElBQUkybkMsaUJBQWlCLENBQUNwcEIsS0FBSyxDQUFDUSxRQUFRLEVBQUU7UUFDbENSLEtBQUssR0FBR29wQixpQkFBaUIsQ0FBQ3BwQixLQUFLLENBQUNRLFFBQVEsQ0FBQy9lLEtBQUs7TUFDbEQ7SUFDSjtJQUVBLElBQU15dUMsR0FBRyxHQUFHLElBQUl4RSxXQUFXLENBQUMsZ0NBQWdDLEVBQUU7TUFDMURFLE1BQU0sRUFBRTtRQUNKdUUsTUFBTSxFQUFFbndCO01BQ1o7SUFDSixDQUFDLENBQUM7SUFFRnRILE1BQU0sQ0FBQyt5QixhQUFhLENBQUN5RSxHQUFHLENBQUM7RUFDN0I7QUFDSixDQUFDO0FBRUQsaUVBQWUxSixXQUFXLEU7Ozs7Ozs7Ozs7Ozs7OztBQzVCbkIsSUFBTTE4QixXQUFXLEdBQUcsQ0FBQyxDQUFDdkIsUUFBUSxDQUFDNm5DLFlBQVk7QUFFM0MsSUFBTTdKLGdCQUFnQixHQUFHLFNBQW5CQSxnQkFBZ0JBLENBQUc4SixVQUFVO0VBQUEsT0FBSTM3QixLQUFLLENBQUNwVSxTQUFTLENBQUNtUyxLQUFLLENBQUNsUixJQUFJLENBQUM4dUMsVUFBVSxDQUFDO0FBQUEsRTs7Ozs7Ozs7Ozs7Ozs7Ozs7QUNGbEU7QUFBQSxJQUVHMy9CLFlBQVk7RUFDN0IsU0FBQUEsYUFBWTlNLFFBQVEsRUFBRTtJQUNsQixJQUFJLENBQUMwQyxVQUFVLEdBQUcxQyxRQUFRLENBQUNRLElBQUksQ0FBQywyQkFBMkIsQ0FBQztJQUM1RCxJQUFJLENBQUNrc0MsZ0JBQWdCLEdBQUcxc0MsUUFBUSxDQUFDUSxJQUFJLENBQUMsbUJBQW1CLENBQUM7SUFDMUQsSUFBSSxDQUFDbXNDLGlCQUFpQixHQUFHM3NDLFFBQVEsQ0FBQ1EsSUFBSSxDQUFDLDJCQUEyQixDQUFDO0lBQ25FLElBQUksQ0FBQ3NkLFlBQVksR0FBRyxDQUFDLENBQUM7RUFDMUI7RUFBQyxJQUFBemQsTUFBQSxHQUFBeU0sWUFBQSxDQUFBcFEsU0FBQTtFQUFBMkQsTUFBQSxDQUVEc1ksSUFBSSxHQUFKLFNBQUFBLElBQUlBLENBQUEsRUFBRztJQUNILElBQUksQ0FBQ3JZLFVBQVUsQ0FBQyxDQUFDO0lBQ2pCLElBQUksQ0FBQ3NzQyxZQUFZLENBQUMsQ0FBQztFQUN2QixDQUFDO0VBQUF2c0MsTUFBQSxDQUVEeUIsWUFBWSxHQUFaLFNBQUFBLFlBQVlBLENBQUMrcUMsTUFBTSxFQUFFO0lBQ2pCLElBQUksQ0FBQy91QixZQUFZLEdBQUFqaEIsTUFBQSxDQUFBMG1CLE1BQUEsS0FBUXNwQixNQUFNLENBQUU7SUFFakMsSUFBSSxDQUFDbG5DLGNBQWMsQ0FBQyxDQUFDO0lBQ3JCLElBQUksQ0FBQ0MsYUFBYSxDQUFDLENBQUM7RUFDeEIsQ0FBQztFQUFBdkYsTUFBQSxDQUVEcW9DLGlCQUFpQixHQUFqQixTQUFBQSxpQkFBaUJBLENBQUNtRSxNQUFNLEVBQUU7SUFDdEIsSUFBSSxDQUFDLElBQUksQ0FBQ0MsVUFBVSxFQUFFO01BQ2xCLElBQUksQ0FBQ0EsVUFBVSxHQUFHO1FBQ2R0bkMsWUFBWSxFQUFFLElBQUksQ0FBQzlDLFVBQVUsQ0FBQ2xDLElBQUksQ0FBQyxLQUFLLENBQUMsQ0FBQ3FDLElBQUksQ0FBQyxLQUFLLENBQUM7UUFDckQzQixZQUFZLEVBQUUsSUFBSSxDQUFDd0IsVUFBVSxDQUFDRyxJQUFJLENBQUMsaUJBQWlCLENBQUM7UUFDckQ0QyxlQUFlLEVBQUUsSUFBSSxDQUFDL0MsVUFBVSxDQUFDbEMsSUFBSSxDQUFDLEtBQUssQ0FBQyxDQUFDcUMsSUFBSSxDQUFDLFFBQVEsQ0FBQztRQUMzRGtxQyxjQUFjLEVBQUUsSUFBSSxDQUFDanZCLFlBQVksQ0FBQ2l2QjtNQUN0QyxDQUFDO0lBQ0w7SUFDQSxJQUFJLENBQUNqckMsWUFBWSxDQUFDK3FDLE1BQU0sQ0FBQztFQUM3QixDQUFDO0VBQUF4c0MsTUFBQSxDQUVEc29DLFlBQVksR0FBWixTQUFBQSxZQUFZQSxDQUFBLEVBQUc7SUFDWCxJQUFJLElBQUksQ0FBQ21FLFVBQVUsRUFBRTtNQUNqQixJQUFJLENBQUNockMsWUFBWSxDQUFDLElBQUksQ0FBQ2dyQyxVQUFVLENBQUM7TUFDbEMsT0FBTyxJQUFJLENBQUNBLFVBQVU7SUFDMUI7RUFDSixDQUFDO0VBQUF6c0MsTUFBQSxDQUVEMnNDLGNBQWMsR0FBZCxTQUFBQSxjQUFjQSxDQUFDaHhDLENBQUMsRUFBRTtJQUNkQSxDQUFDLENBQUM0RSxjQUFjLENBQUMsQ0FBQztJQUNsQixJQUFNZ29DLE9BQU8sR0FBR3pvQyxDQUFDLENBQUNuRSxDQUFDLENBQUM4RSxhQUFhLENBQUM7SUFDbEMsSUFBTStyQyxNQUFNLEdBQUc7TUFDWHJuQyxZQUFZLEVBQUVvakMsT0FBTyxDQUFDL2xDLElBQUksQ0FBQyxrQ0FBa0MsQ0FBQztNQUM5RDNCLFlBQVksRUFBRTBuQyxPQUFPLENBQUMvbEMsSUFBSSxDQUFDLG1DQUFtQyxDQUFDO01BQy9ENEMsZUFBZSxFQUFFbWpDLE9BQU8sQ0FBQy9sQyxJQUFJLENBQUMscUNBQXFDLENBQUM7TUFDcEVrcUMsY0FBYyxFQUFFbkUsT0FBTztNQUN2QnFFLFlBQVksRUFBRXJFLE9BQU8sQ0FBQ3hDLFFBQVEsQ0FBQyxDQUFDLENBQUN4N0IsS0FBSyxDQUFDLENBQUMsQ0FBQy9ILElBQUksQ0FBQyxLQUFLO0lBQ3ZELENBQUM7SUFDRCxJQUFJLENBQUNmLFlBQVksQ0FBQytxQyxNQUFNLENBQUM7RUFDN0IsQ0FBQztFQUFBeHNDLE1BQUEsQ0FFRHNGLGNBQWMsR0FBZCxTQUFBQSxjQUFjQSxDQUFBLEVBQUc7SUFDYixJQUFJLENBQUNnbkMsaUJBQWlCLENBQUMzbkMsV0FBVyxDQUFDLFdBQVcsQ0FBQztJQUMvQyxJQUFJLElBQUksQ0FBQzhZLFlBQVksQ0FBQ2l2QixjQUFjLEVBQUU7TUFDbEMsSUFBSSxDQUFDanZCLFlBQVksQ0FBQ2l2QixjQUFjLENBQUNsb0MsUUFBUSxDQUFDLFdBQVcsQ0FBQztJQUMxRDtFQUNKLENBQUM7RUFBQXhFLE1BQUEsQ0FFRHVGLGFBQWEsR0FBYixTQUFBQSxhQUFhQSxDQUFBLEVBQUc7SUFDWixJQUFNTSxXQUFXLEdBQUdDLFNBQVMsQ0FBQ0MsU0FBUyxDQUFDQyxRQUFRLENBQUMsU0FBUyxDQUFDO0lBRTNELElBQUksQ0FBQ0wsUUFBUSxDQUFDaEYsSUFBSSxDQUFDLFVBQVUsQ0FBQyxDQUFDaUYsSUFBSSxDQUMvQixJQUFJLENBQUM2WCxZQUFZLENBQUN0WSxZQUFZLEVBQzlCLElBQUksQ0FBQ3NZLFlBQVksQ0FBQzVjLFlBQVksRUFDOUIsSUFBSSxDQUFDNGMsWUFBWSxDQUFDclksZUFDdEIsQ0FBQztJQUVELElBQUksQ0FBQy9DLFVBQVUsQ0FBQ0csSUFBSSxDQUFDO01BQ2pCLGlCQUFpQixFQUFFLElBQUksQ0FBQ2liLFlBQVksQ0FBQzVjO0lBQ3pDLENBQUMsQ0FBQztJQUNGLElBQUksQ0FBQ3dyQyxnQkFBZ0IsQ0FBQzdwQyxJQUFJLENBQUM7TUFDdkJxcUMsR0FBRyxFQUFFLElBQUksQ0FBQ3B2QixZQUFZLENBQUNtdkIsWUFBWTtNQUNuQ3hyQixLQUFLLEVBQUUsSUFBSSxDQUFDM0QsWUFBWSxDQUFDbXZCO0lBQzdCLENBQUMsQ0FBQztJQUVGLElBQUkvbUMsV0FBVyxFQUFFO01BQ2IsSUFBTUksZ0JBQWdCLEdBQUc7UUFDckIsa0JBQWtCLFdBQVMsSUFBSSxDQUFDd1gsWUFBWSxDQUFDdFksWUFBWSxNQUFHO1FBQzVELHFCQUFxQixFQUFFLFFBQVE7UUFDL0IsbUJBQW1CLEVBQUUsV0FBVztRQUNoQyxtQkFBbUIsRUFBRSxhQUFhO1FBQ2xDLGlCQUFpQixFQUFFO01BQ3ZCLENBQUM7TUFFRCxJQUFJLENBQUNrbkMsZ0JBQWdCLENBQUNubUMsR0FBRyxDQUFDRCxnQkFBZ0IsQ0FBQztJQUMvQztFQUNKLENBQUM7RUFBQWpHLE1BQUEsQ0FFRG1HLFVBQVUsR0FBVixTQUFBQSxVQUFVQSxDQUFBLEVBQUc7SUFDVCxJQUFNVCxlQUFlLEdBQUc1RixDQUFDLENBQUMsb0JBQW9CLENBQUM7SUFDL0MsSUFBTXNHLGVBQWUsR0FBR1YsZUFBZSxDQUFDVyxNQUFNLENBQUMsQ0FBQztJQUNoRCxJQUFNQyxjQUFjLEdBQUdaLGVBQWUsQ0FBQ2EsS0FBSyxDQUFDLENBQUM7SUFFOUMsSUFBTUMsTUFBTSxHQUFHLElBQUksQ0FBQ2IsUUFBUSxDQUFDaEYsSUFBSSxDQUFDLFVBQVUsQ0FBQyxDQUFDOEYsS0FBSztJQUNuRCxJQUFNSixNQUFNLEdBQUdHLE1BQU0sQ0FBQ0gsTUFBTSxDQUFDLENBQUM7SUFDOUIsSUFBTUUsS0FBSyxHQUFHQyxNQUFNLENBQUNELEtBQUssQ0FBQyxDQUFDO0lBRTVCLElBQUlGLE1BQU0sR0FBR0QsZUFBZSxJQUFJRyxLQUFLLEdBQUdELGNBQWMsRUFBRTtNQUNwRCxJQUFJLENBQUNYLFFBQVEsQ0FBQ2hGLElBQUksQ0FBQyxVQUFVLENBQUMsQ0FBQ2tELElBQUksQ0FBQyxDQUFDO0lBQ3pDO0VBQ0osQ0FBQztFQUFBN0QsTUFBQSxDQUVEdXNDLFlBQVksR0FBWixTQUFBQSxZQUFZQSxDQUFBLEVBQUc7SUFBQSxJQUFBcnNDLEtBQUE7SUFDWCxJQUFJLENBQUN5RixRQUFRLEdBQUcsSUFBSSxDQUFDdEQsVUFBVSxDQUFDc0UsUUFBUSxDQUFDO01BQ3JDQyxNQUFNLEVBQUUsU0FBUkEsTUFBTUEsQ0FBQTtRQUFBLE9BQVExRyxLQUFJLENBQUNpRyxVQUFVLENBQUMsQ0FBQztNQUFBO01BQy9CVSxXQUFXLEVBQUUsRUFBRTtNQUNmQyxhQUFhLEVBQUU7SUFDbkIsQ0FBQyxDQUFDO0VBQ04sQ0FBQztFQUFBOUcsTUFBQSxDQUVEQyxVQUFVLEdBQVYsU0FBQUEsVUFBVUEsQ0FBQSxFQUFHO0lBQ1QsSUFBSSxDQUFDcXNDLGlCQUFpQixDQUFDanNDLEVBQUUsQ0FBQyxPQUFPLEVBQUUsSUFBSSxDQUFDc3NDLGNBQWMsQ0FBQ3p2QyxJQUFJLENBQUMsSUFBSSxDQUFDLENBQUM7RUFDdEUsQ0FBQztFQUFBLE9BQUF1UCxZQUFBO0FBQUEiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9FeWV2YS8uL2Fzc2V0cy9qcy9wYXBhdGhlbWVzL2V5ZXZhL2ltYWdlLWdhbGxlcnkuanMiLCJ3ZWJwYWNrOi8vRXlldmEvLi9hc3NldHMvanMvcGFwYXRoZW1lcy9leWV2YS9wcm9kdWN0LWRldGFpbHMuanMiLCJ3ZWJwYWNrOi8vRXlldmEvLi9hc3NldHMvanMvcGFwYXRoZW1lcy9zYWxlLWNvdW50ZG93bi5qcyIsIndlYnBhY2s6Ly9FeWV2YS8uL2Fzc2V0cy9qcy90aGVtZS9jb21tb24vYXJpYS9jb25zdGFudHMuanMiLCJ3ZWJwYWNrOi8vRXlldmEvLi9hc3NldHMvanMvdGhlbWUvY29tbW9uL2FyaWEvaW5kZXguanMiLCJ3ZWJwYWNrOi8vRXlldmEvLi9hc3NldHMvanMvdGhlbWUvY29tbW9uL2FyaWEvcmFkaW9PcHRpb25zLmpzIiwid2VicGFjazovL0V5ZXZhLy4vYXNzZXRzL2pzL3RoZW1lL2NvbW1vbi9wcm9kdWN0LWRldGFpbHMtYmFzZS5qcyIsIndlYnBhY2s6Ly9FeWV2YS8uL2Fzc2V0cy9qcy90aGVtZS9jb21tb24vcHJvZHVjdC1kZXRhaWxzLmpzIiwid2VicGFjazovL0V5ZXZhLy4vYXNzZXRzL2pzL3RoZW1lL2NvbW1vbi91dGlscy9hcGkuanMiLCJ3ZWJwYWNrOi8vRXlldmEvLi9hc3NldHMvanMvdGhlbWUvY29tbW9uL3V0aWxzL2Jhbm5lci11dGlscy5qcyIsIndlYnBhY2s6Ly9FeWV2YS8uL2Fzc2V0cy9qcy90aGVtZS9jb21tb24vdXRpbHMvaWUtaGVscGVycy5qcyIsIndlYnBhY2s6Ly9FeWV2YS8uL2Fzc2V0cy9qcy90aGVtZS9wcm9kdWN0L2ltYWdlLWdhbGxlcnkuanMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0ICdlYXN5em9vbSc7XG5pbXBvcnQgbXVzdGFjaGUgZnJvbSAnbXVzdGFjaGUnO1xuaW1wb3J0IHsgY3JlYXRlRm9jdXNUcmFwIH0gZnJvbSAnZm9jdXMtdHJhcCc7XG5pbXBvcnQgeyB0b29scyB9IGZyb20gJ0BiaWdjb21tZXJjZS9zdGVuY2lsLXV0aWxzJztcbmltcG9ydCBDb3JuZXJzdG9uZUltYWdlR2FsbGVyeSBmcm9tICcuLi8uLi90aGVtZS9wcm9kdWN0L2ltYWdlLWdhbGxlcnknO1xuXG5jb25zdCBERUZBVUxUX1NURVAgPSAzNjA7XG5jbGFzcyBJbWFnZUdhbGxlcnlNb2RhbCB7XG4gICAgbW9kYWxUZW1wbGF0ZSA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19pbWFnZUdhbGxlcnlNb2RhbC1vdmVybGF5XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX2ltYWdlR2FsbGVyeU1vZGFsXCI+XG4gICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImV5ZXZhX19pbWFnZUdhbGxlcnlNb2RhbC1jbG9zZVwiIHR5cGU9XCJidXR0b25cIiB0aXRsZT1cIkNsb3NlXCIgZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLWNsb3NlPlxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImFyaWEtZGVzY3JpcHRpb24tLWhpZGRlblwiPkNsb3NlPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImljb25cIiBhcmlhLWhpZGRlbj1cInRydWVcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxzdmc+PHVzZSBocmVmPVwiI2ljb24teG1hcmstbGFyZ2VcIj48L3VzZT48L3N2Zz5cbiAgICAgICAgICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9faW1hZ2VHYWxsZXJ5TW9kYWwtYm9keVwiPlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX2ltYWdlR2FsbGVyeU1vZGFsLW1haW5cIj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9faW1hZ2VHYWxsZXJ5TW9kYWwtbWFpbi1lYXN5em9vbVwiIGRhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC1lYXN5em9vbT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX2ltYWdlR2FsbGVyeU1vZGFsLW1haW4taW1nLWNvbnRhaW5lclwiIGRhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC1tYWluLWltZy1jb250YWluZXI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHt7Jm1haW5JbWFnZUxpbmtFbGVtZW50fX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19pbWFnZUdhbGxlcnlNb2RhbC1tYWluLTM2MFwiIGRhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC0zNjAgc3R5bGU9XCJkaXNwbGF5Om5vbmVcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX2ltYWdlR2FsbGVyeU1vZGFsLTM2MC1pbWctY29udGFpbmVyXCIgZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLTM2MC1pbWctY29udGFpbmVyPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8aW1nIGNsYXNzPVwibGF6eWxvYWRcIiBkYXRhLXNpemVzPVwiYXV0b1wiIC8+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19pbWFnZUdhbGxlcnlNb2RhbC0zNjAtY29udHJvbHNcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJfYnRuIF9idG4tcHJldmlvdXNcIiBkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtMzYwLXByZXZpb3VzPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJpY29uXCIgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHN2Zz48dXNlIGhyZWY9XCIjaWNvbi1hcnJvdy1sZWZ0LWxvbmdcIj48L3VzZT48L3N2Zz48L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImlzLXNyT25seVwiPlByZXZpb3VzPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJfYnRuIF9idG4tcGxheVwiIGRhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC0zNjAtcGxheT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaWNvblwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxzdmc+PHVzZSBocmVmPVwiI2ljb24tcGxheVwiPjwvdXNlPjwvc3ZnPjwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaXMtc3JPbmx5XCI+UGxheTwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxidXR0b24gdHlwZT1cImJ1dHRvblwiIGNsYXNzPVwiX2J0biBfYnRuLXBhdXNlXCIgZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLTM2MC1wYXVzZT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaWNvblwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxzdmc+PHVzZSBocmVmPVwiI2ljb24tcGF1c2VcIj48L3VzZT48L3N2Zz48L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImlzLXNyT25seVwiPlBhdXNlPC9zcGFuPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiB0eXBlPVwiYnV0dG9uXCIgY2xhc3M9XCJfYnRuIF9idG4tbmV4dFwiIGRhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC0zNjAtbmV4dD5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaWNvblwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxzdmc+PHVzZSBocmVmPVwiI2ljb24tYXJyb3ctcmlnaHQtbG9uZ1wiPjwvdXNlPjwvc3ZnPjwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaXMtc3JPbmx5XCI+TmV4dDwvc3Bhbj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9faW1hZ2VHYWxsZXJ5TW9kYWwtbWFpbi12aWRlb1wiIGRhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC12aWRlby1wbGF5ZXIgc3R5bGU9XCJkaXNwbGF5Om5vbmVcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8aWZyYW1lXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzPVwibGF6eWxvYWRcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0eXBlPVwidGV4dC9odG1sXCJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgd2lkdGg9XCI2NDBcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBoZWlnaHQ9XCIzOTBcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBmcmFtZWJvcmRlcj1cIjBcIlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB3ZWJraXRBbGxvd0Z1bGxTY3JlZW5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbW96YWxsb3dmdWxsc2NyZWVuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFsbG93RnVsbFNjcmVlblxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBhbGxvdz1cImFjY2VsZXJvbWV0ZXI7IGF1dG9wbGF5OyBlbmNyeXB0ZWQtbWVkaWE7IGd5cm9zY29wZTsgcGljdHVyZS1pbi1waWN0dXJlXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9pZnJhbWU+XG4gICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9faW1hZ2VHYWxsZXJ5TW9kYWwtY29udGVudFwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgPGgyIGNsYXNzPVwiZXlldmFfX2ltYWdlR2FsbGVyeU1vZGFsLXRpdGxlXCI+e3tuYW1lfX08L2gyPlxuXG4gICAgICAgICAgICAgICAgICAgICAgICB7eyN2aWRlb3MubGVuZ3RofX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX2ltYWdlR2FsbGVyeU1vZGFsLXZpZGVvc1wiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8cCBjbGFzcz1cImV5ZXZhX19pbWFnZUdhbGxlcnlNb2RhbC1sYWJlbFwiPnt7dmlkZW9zTGFiZWx9fTwvcD5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPHVsIGNsYXNzPVwiZXlldmFfX2ltYWdlR2FsbGVyeU1vZGFsLXRodW1ibmFpbHNcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHt7I3ZpZGVvc319XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGxpIGNsYXNzPVwiZXlldmFfX2ltYWdlR2FsbGVyeU1vZGFsLXRodW1ibmFpbFwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7eyZsaW5rRWxlbWVudH19XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7ey92aWRlb3N9fVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L3VsPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICAgICAge3svdmlkZW9zLmxlbmd0aH19XG5cbiAgICAgICAgICAgICAgICAgICAgICAgIHt7I2ltYWdlczM2MC5sZW5ndGh9fVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9faW1hZ2VHYWxsZXJ5TW9kYWwtMzYwXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDxwIGNsYXNzPVwiZXlldmFfX2ltYWdlR2FsbGVyeU1vZGFsLWxhYmVsXCI+e3tpbWFnZXMzNjBMYWJlbH19PC9wPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8dWwgY2xhc3M9XCJleWV2YV9faW1hZ2VHYWxsZXJ5TW9kYWwtdGh1bWJuYWlsc1wiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge3sjaW1hZ2VzMzYwfX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8bGkgY2xhc3M9XCJleWV2YV9faW1hZ2VHYWxsZXJ5TW9kYWwtdGh1bWJuYWlsXCI+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHt7JmxpbmtFbGVtZW50fX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2xpPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAge3svaW1hZ2VzMzYwfX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC91bD5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgICAgICAgICAgICAgIHt7L2ltYWdlczM2MC5sZW5ndGh9fVxuXG4gICAgICAgICAgICAgICAgICAgICAgICB7eyNpbWFnZXMubGVuZ3RofX1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX2ltYWdlR2FsbGVyeU1vZGFsLWltYWdlc1wiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA8cCBjbGFzcz1cImV5ZXZhX19pbWFnZUdhbGxlcnlNb2RhbC1sYWJlbFwiPnt7aW1hZ2VzTGFiZWx9fTwvcD5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPHVsIGNsYXNzPVwiZXlldmFfX2ltYWdlR2FsbGVyeU1vZGFsLXRodW1ibmFpbHNcIj5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHt7I2ltYWdlc319XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPGxpIGNsYXNzPVwiZXlldmFfX2ltYWdlR2FsbGVyeU1vZGFsLXRodW1ibmFpbFwiPlxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB7eyZsaW5rRWxlbWVudH19XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9saT5cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHt7L2ltYWdlc319XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwvdWw+XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgICAgICAgICB7ey9pbWFnZXMubGVuZ3RofX1cbiAgICAgICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIC8qKlxuICAgICAqXG4gICAgICogQHBhcmFtIHtJbWFnZUdhbGxlcnk/fSBpbWFnZUdhbGxlcnlcbiAgICAgKiBAcGFyYW0ge2pRdWVyeT99ICRnYWxsZXJ5XG4gICAgICovXG4gICAgY29uc3RydWN0b3IoaW1hZ2VHYWxsZXJ5ID0gbnVsbCwgJGdhbGxlcnkgPSBudWxsKSB7XG4gICAgICAgIHRoaXMuaW1hZ2VHYWxsZXJ5ID0gaW1hZ2VHYWxsZXJ5O1xuICAgICAgICB0aGlzLiRnYWxsZXJ5ID0gJGdhbGxlcnk7XG4gICAgICAgIHRoaXMuJGJvZHkgPSAkKCdib2R5Jyk7XG5cbiAgICAgICAgaWYgKGltYWdlR2FsbGVyeSAmJiAkZ2FsbGVyeSkge1xuICAgICAgICAgICAgdGhpcy5jcmVhdGVNb2RhbCgpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgYmluZEV2ZW50cygpIHtcbiAgICAgICAgaWYgKHRoaXMuJGdhbGxlcnkpIHtcbiAgICAgICAgICAgIC8vIG9wZW4gbW9kYWwgd2hlbiBjbGljayBvbiB2aWRlbywgMzYwIHZpZXcsIG9yIG1vcmUgaW1hZ2UgdGh1bWJuYWlsc1xuICAgICAgICAgICAgdGhpcy4kZ2FsbGVyeVxuICAgICAgICAgICAgICAgIC5maW5kKCdbZGF0YS1pbWFnZS1nYWxsZXJ5LWl0ZW0tdmlkZW9dLCBbZGF0YS1pbWFnZS1nYWxsZXJ5LWl0ZW0tMzYwXSwgW2RhdGEtaW1hZ2UtZ2FsbGVyeS1pdGVtLW1vcmVdJylcbiAgICAgICAgICAgICAgICAuZmluZCgnW2RhdGEtaW1hZ2UtZ2FsbGVyeS1pdGVtLXZpZGVvLWlkXSwgW2RhdGEtaW1hZ2UtZ2FsbGVyeS1pdGVtXScpXG4gICAgICAgICAgICAgICAgLm9mZignY2xpY2snKVxuICAgICAgICAgICAgICAgIC5vbignY2xpY2snLCAoZXZlbnQpID0+IHtcbiAgICAgICAgICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgJGEgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpO1xuXG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGltYWdlVXJsID0gJGEuZGF0YSgnaW1hZ2VHYWxsZXJ5TmV3SW1hZ2VVcmwnKTtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgaW1hZ2VTcmNzZXQgPSAkYS5kYXRhKCdpbWFnZUdhbGxlcnlOZXdJbWFnZVNyY3NldCcpO1xuICAgICAgICAgICAgICAgICAgICBjb25zdCB6b29tSW1hZ2VVcmwgPSAkYS5kYXRhKCdpbWFnZUdhbGxlcnlab29tSW1hZ2VVcmwnKTtcbiAgICAgICAgICAgICAgICAgICAgY29uc3QgdmlkZW9JZCA9ICRhLmRhdGEoJ2ltYWdlR2FsbGVyeUl0ZW1WaWRlb0lkJyk7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHN0ZXAgPSAkYS5jbG9zZXN0KCdbZGF0YS1pbWFnZS1nYWxsZXJ5LWl0ZW0tMzYwXScpLmxlbmd0aCA+IDBcbiAgICAgICAgICAgICAgICAgICAgICAgID8gTnVtYmVyKGltYWdlVXJsLnNwbGl0KCcjJylbMV0pIHx8IERFRkFVTFRfU1RFUFxuICAgICAgICAgICAgICAgICAgICAgICAgOiBudWxsO1xuXG4gICAgICAgICAgICAgICAgICAgIHRoaXMub3Blbk1vZGFsKGltYWdlVXJsLCBpbWFnZVNyY3NldCwgem9vbUltYWdlVXJsLCB2aWRlb0lkLCBzdGVwKTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIGNsb3NlIG1vZGFsIHdoZW4gY2xpY2sgY2xvc2UgYnV0dG9uXG4gICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLWNsb3NlXScpLm9uKCdjbGljaycsIChldmVudCkgPT4ge1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgICAgICB9KTtcblxuICAgICAgICAvLyBjbG9zZSBtb2RhbCB3aGVuIHByZXNzIEVzY2FwZSBrZXlcbiAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsLm9uKCdrZXlkb3duJywgKGV2ZW50KSA9PiB7XG4gICAgICAgICAgICBpZiAoZXZlbnQua2V5ID09PSAnRXNjYXBlJykge1xuICAgICAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICAgICAgdGhpcy5jbG9zZU1vZGFsKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIC8vIGNsb3NlIG1vZGFsIHdoZW4gY2xpY2sgb3V0c2lkZSAob3ZlcmxheSlcbiAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsLm9uKCdjbGljaycsIChldmVudCkgPT4ge1xuICAgICAgICAgICAgaWYgKHRoaXMuJGdhbGxlcnlNb2RhbC5pcyhldmVudC50YXJnZXQpKSB7XG4gICAgICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgICAgICB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG5cbiAgICAgICAgLy8gaW1hZ2UgdGh1bWJuYWlsc1xuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwuZmluZCgnW2RhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC1pdGVtXScpLm9uKCdjbGljaycsIChldmVudCkgPT4ge1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgIGNvbnN0ICRhID0gJChldmVudC5jdXJyZW50VGFyZ2V0KTtcbiAgICAgICAgICAgIHRoaXMuc2V0TWFpbkltYWdlKFxuICAgICAgICAgICAgICAgICRhLmRhdGEoJ2ltYWdlR2FsbGVyeU5ld0ltYWdlVXJsJyksXG4gICAgICAgICAgICAgICAgJGEuZGF0YSgnaW1hZ2VHYWxsZXJ5TmV3SW1hZ2VTcmNzZXQnKSxcbiAgICAgICAgICAgICAgICAkYS5kYXRhKCdpbWFnZUdhbGxlcnlab29tSW1hZ2VVcmwnKSxcbiAgICAgICAgICAgICk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIC8vIHZpZGVvIHRodW1ibmFpbHNcbiAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsLmZpbmQoJ1tkYXRhLWltYWdlLWdhbGxlcnktaXRlbS12aWRlby1pZF0nKS5vbignY2xpY2snLCAoZXZlbnQpID0+IHtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICBjb25zdCAkYSA9ICQoZXZlbnQuY3VycmVudFRhcmdldCk7XG4gICAgICAgICAgICBjb25zdCB2aWRlb0lkID0gJGEuZGF0YSgnaW1hZ2VHYWxsZXJ5SXRlbVZpZGVvSWQnKTtcbiAgICAgICAgICAgIHRoaXMuc2V0TWFpblZpZGVvKHZpZGVvSWQpO1xuICAgICAgICB9KTtcblxuICAgICAgICAvLyAzNjAgaW1hZ2UgdGh1bWJuYWlsc1xuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwuZmluZCgnW2RhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC1pdGVtLXJvdGF0b3JdJykub24oJ2NsaWNrJywgKGV2ZW50KSA9PiB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgY29uc3QgJGEgPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpO1xuICAgICAgICAgICAgY29uc3QgdG90YWxTdGVwID0gJGEuZGF0YSgnZXlldmFJbWFnZUdhbGxlcnlNb2RhbEl0ZW1Sb3RhdG9yJyk7XG4gICAgICAgICAgICB0aGlzLnNldE1haW4zNjAoXG4gICAgICAgICAgICAgICAgJGEuZGF0YSgnaW1hZ2VHYWxsZXJ5TmV3SW1hZ2VVcmwnKSxcbiAgICAgICAgICAgICAgICAkYS5kYXRhKCdpbWFnZUdhbGxlcnlOZXdJbWFnZVNyY3NldCcpLFxuICAgICAgICAgICAgICAgICRhLmRhdGEoJ2ltYWdlR2FsbGVyeVpvb21JbWFnZVVybCcpLFxuICAgICAgICAgICAgICAgIHRvdGFsU3RlcCxcbiAgICAgICAgICAgICk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLTM2MC1wcmV2aW91c10nKS5vbignY2xpY2snLCAoZXZlbnQpID0+IHtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICB0aGlzLnByZXZpb3VzMzYwU3RlcCgpO1xuICAgICAgICB9KTtcblxuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwuZmluZCgnW2RhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC0zNjAtbmV4dF0nKS5vbignY2xpY2snLCAoZXZlbnQpID0+IHtcbiAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICB0aGlzLm5leHQzNjBTdGVwKCk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLTM2MC1wbGF5XScpLm9uKCdjbGljaycsIChldmVudCkgPT4ge1xuICAgICAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICAgIHRoaXMucGxheTM2MCgpO1xuICAgICAgICB9KTtcblxuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwuZmluZCgnW2RhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC0zNjAtcGF1c2VdJykub24oJ2NsaWNrJywgKGV2ZW50KSA9PiB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgdGhpcy5wYXVzZTM2MCgpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBkZXN0cm95TW9kYWwoKSB7XG4gICAgICAgIGlmICh0aGlzLiRnYWxsZXJ5TW9kYWwpIHtcbiAgICAgICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5yZW1vdmUoKTtcbiAgICAgICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbCA9ICQoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGNyZWF0ZU1vZGFsKCkge1xuICAgICAgICBjb25zdCAkbWFpbkltYWdlTGluayA9IHRoaXMuaW1hZ2VHYWxsZXJ5LiRtYWluSW1hZ2UuZmluZCgnYScpLmNsb25lKCk7XG4gICAgICAgICRtYWluSW1hZ2VMaW5rLmZpbmQoJ2ltZycpLnJlbW92ZUF0dHIoJ2RhdGEtem9vbS1pbWFnZScpLmF0dHIoJ2RhdGEtZXlldmEtZ2FsbGVyeS1tb2RhbC1tYWluLWltYWdlJywgJycpO1xuXG4gICAgICAgIGNvbnN0IG1haW5JbWFnZUxpbmtFbGVtZW50ID0gJG1haW5JbWFnZUxpbmsuZ2V0KDApPy5vdXRlckhUTUw7XG4gICAgICAgIGNvbnN0IG5hbWUgPSB0aGlzLiRnYWxsZXJ5LmNsb3Nlc3QoJy5wcm9kdWN0VmlldycpLmZpbmQoJ1tkYXRhLWV5ZXZhLXByb2R1Y3QtdGl0bGVdJykudGV4dCgpO1xuICAgICAgICBjb25zdCB2aWRlb3NMYWJlbCA9IHRoaXMuJGdhbGxlcnkuZGF0YSgndmlkZW9zTGFiZWwnKSB8fCAnVmlkZW9zJztcbiAgICAgICAgY29uc3QgaW1hZ2VzMzYwTGFiZWwgPSB0aGlzLiRnYWxsZXJ5LmRhdGEoJ2ltYWdlczM2MExhYmVsJykgfHwgJzM2MCBWaWV3JztcbiAgICAgICAgY29uc3QgaW1hZ2VzTGFiZWwgPSB0aGlzLiRnYWxsZXJ5LmRhdGEoJ2ltYWdlc0xhYmVsJykgfHwgJ1Byb2R1Y3QgSW1hZ2VzJztcblxuICAgICAgICBjb25zdCB2aWRlb3MgPSB0aGlzLiRnYWxsZXJ5LmZpbmQoJ1tkYXRhLWltYWdlLWdhbGxlcnktaXRlbS12aWRlb10nKS5nZXQoKS5tYXAobGkgPT4gKHtcbiAgICAgICAgICAgIGxpbmtFbGVtZW50OiAkKGxpKS5maW5kKCdbZGF0YS1pbWFnZS1nYWxsZXJ5LWl0ZW0tdmlkZW8taWRdJykuY2xvbmUoKS5nZXQoMCk/Lm91dGVySFRNTCxcbiAgICAgICAgfSkpO1xuXG4gICAgICAgIGNvbnN0IGltYWdlczM2MCA9IHRoaXMuJGdhbGxlcnkuZmluZCgnW2RhdGEtaW1hZ2UtZ2FsbGVyeS1pdGVtLTM2MF0nKS5nZXQoKS5tYXAobGkgPT4ge1xuICAgICAgICAgICAgY29uc3QgJGVsID0gJChsaSkuZmluZCgnW2RhdGEtaW1hZ2UtZ2FsbGVyeS1pdGVtXScpLmNsb25lKCk7XG4gICAgICAgICAgICBjb25zdCBpbWFnZVVybCA9ICRlbC5kYXRhKCdpbWFnZUdhbGxlcnlOZXdJbWFnZVVybCcpO1xuICAgICAgICAgICAgY29uc3Qgc3RlcCA9IE51bWJlcihpbWFnZVVybC5zcGxpdCgnIycpWzFdKSB8fCBERUZBVUxUX1NURVA7XG4gICAgICAgICAgICAkZWwucmVtb3ZlQXR0cignZGF0YS1pbWFnZS1nYWxsZXJ5LWl0ZW0nKS5hdHRyKCdkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtaXRlbS1yb3RhdG9yJywgc3RlcCk7XG5cbiAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgbGlua0VsZW1lbnQ6ICRlbC5nZXQoMCk/Lm91dGVySFRNTCxcbiAgICAgICAgICAgIH07XG4gICAgICAgIH0pO1xuXG4gICAgICAgIGNvbnN0IGltYWdlcyA9IHRoaXMuJGdhbGxlcnkuZmluZCgnW2RhdGEtaW1hZ2UtZ2FsbGVyeS1pdGVtXScpLmdldCgpXG4gICAgICAgICAgICAuZmlsdGVyKGEgPT4gJChhKS5jbG9zZXN0KCdbZGF0YS1pbWFnZS1nYWxsZXJ5LWl0ZW0tdmlkZW9dLCBbZGF0YS1pbWFnZS1nYWxsZXJ5LWl0ZW0tMzYwXSwgW2RhdGEtaW1hZ2UtZ2FsbGVyeS1pdGVtLW1vcmVdJykubGVuZ3RoID09PSAwKVxuICAgICAgICAgICAgLm1hcChhID0+IHtcbiAgICAgICAgICAgICAgICBjb25zdCAkYSA9ICQoYSkuY2xvbmUoKVxuICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQXR0cignZGF0YS1pbWFnZS1nYWxsZXJ5LWl0ZW0nKVxuICAgICAgICAgICAgICAgICAgICAuYXR0cignZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLWl0ZW0nLCAnJyk7XG5cbiAgICAgICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAgICAgICBsaW5rRWxlbWVudDogJGEuZ2V0KDApPy5vdXRlckhUTUwsXG4gICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbCA9ICQobXVzdGFjaGUucmVuZGVyKHRoaXMubW9kYWxUZW1wbGF0ZSwge1xuICAgICAgICAgICAgbWFpbkltYWdlTGlua0VsZW1lbnQsXG4gICAgICAgICAgICBuYW1lLFxuICAgICAgICAgICAgdmlkZW9zTGFiZWwsXG4gICAgICAgICAgICBpbWFnZXMzNjBMYWJlbCxcbiAgICAgICAgICAgIGltYWdlc0xhYmVsLFxuICAgICAgICAgICAgdmlkZW9zLFxuICAgICAgICAgICAgaW1hZ2VzMzYwLFxuICAgICAgICAgICAgaW1hZ2VzLFxuICAgICAgICB9KSk7XG5cbiAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsLmhpZGUoKS5hcHBlbmRUbyh0aGlzLiRib2R5KTtcblxuICAgICAgICB0aGlzLmluaXRJbWFnZVpvb20oKTtcblxuICAgICAgICB0aGlzLmZvY3VzVHJhcCA9IGNyZWF0ZUZvY3VzVHJhcCh0aGlzLiRnYWxsZXJ5TW9kYWwuZ2V0KDApLCB7XG4gICAgICAgICAgICBlc2NhcGVEZWFjdGl2YXRlczogZmFsc2UsXG4gICAgICAgICAgICByZXR1cm5Gb2N1c09uRGVhY3RpdmF0ZTogZmFsc2UsXG4gICAgICAgICAgICBhbGxvd091dHNpZGVDbGljazogdHJ1ZSxcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgb3Blbk1vZGFsKGltYWdlVXJsLCBpbWFnZVNyY3NldCwgem9vbUltYWdlVXJsLCB2aWRlb0lkLCB0b3RhbFN0ZXApIHtcbiAgICAgICAgdGhpcy4kbGFzdEFjdGl2ZUVsZW1lbnQgPSAkKGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQpO1xuICAgICAgICB0aGlzLiRib2R5LmFkZENsYXNzKCdfZ2FsbGVyeU1vZGFsLW9wZW5lZCcpO1xuXG4gICAgICAgIGlmICh0aGlzLmltYWdlR2FsbGVyeSkge1xuICAgICAgICAgICAgY29uc3QgJG1haW5JbWcgPSB0aGlzLmltYWdlR2FsbGVyeS4kbWFpbkltYWdlLmZpbmQoJ2ltZycpO1xuICAgICAgICAgICAgdGhpcy5zZXRNYWluSW1hZ2UoXG4gICAgICAgICAgICAgICAgJG1haW5JbWcuYXR0cignc3JjJyksXG4gICAgICAgICAgICAgICAgJG1haW5JbWcuYXR0cignc3Jjc2V0JyksXG4gICAgICAgICAgICAgICAgdGhpcy5pbWFnZUdhbGxlcnkuJG1haW5JbWFnZS5hdHRyKCdkYXRhLXpvb20taW1hZ2UnKSxcbiAgICAgICAgICAgICk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodmlkZW9JZCkge1xuICAgICAgICAgICAgdGhpcy5zZXRNYWluVmlkZW8odmlkZW9JZCk7XG4gICAgICAgIH0gZWxzZSBpZiAodG90YWxTdGVwKSB7XG4gICAgICAgICAgICB0aGlzLnNldE1haW4zNjAoaW1hZ2VVcmwsIGltYWdlU3Jjc2V0LCB6b29tSW1hZ2VVcmwsIHRvdGFsU3RlcCk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwuYWRkQ2xhc3MoJ19vcGVuaW5nJykuc2hvdygpLnJlbW92ZUNsYXNzKCdfb3BlbmluZycpO1xuICAgICAgICB0aGlzLmZvY3VzVHJhcC5hY3RpdmF0ZSgpO1xuXG4gICAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsLmZpbmQoJ1tkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtY2xvc2VdJykudHJpZ2dlcignZm9jdXMnKTtcbiAgICAgICAgfSwgMjAwKTtcbiAgICB9XG5cbiAgICBjbG9zZU1vZGFsKCkge1xuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwuYWRkQ2xhc3MoJ19jbG9zaW5nJyk7XG4gICAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5oaWRlTWFpblZpZGVvKCk7XG4gICAgICAgICAgICB0aGlzLmhpZGUzNjBVSSgpO1xuICAgICAgICAgICAgdGhpcy4kYm9keS5yZW1vdmVDbGFzcygnX2dhbGxlcnlNb2RhbC1vcGVuZWQnKTtcbiAgICAgICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5yZW1vdmVDbGFzcygnX2Nsb3NpbmcnKS5oaWRlKCk7XG4gICAgICAgICAgICB0aGlzLmZvY3VzVHJhcC5kZWFjdGl2YXRlKCk7XG4gICAgICAgICAgICBpZiAodGhpcy4kbGFzdEFjdGl2ZUVsZW1lbnQpIHRoaXMuJGxhc3RBY3RpdmVFbGVtZW50LnRyaWdnZXIoJ2ZvY3VzJyk7XG4gICAgICAgIH0sIDMwMCk7XG4gICAgfVxuXG4gICAgc2V0TWFpbkltYWdlKG1haW5JbWFnZVVybCwgbWFpbkltYWdlU3Jjc2V0LCB6b29tSW1hZ2VVcmwpIHtcbiAgICAgICAgdGhpcy5oaWRlTWFpblZpZGVvKCk7XG4gICAgICAgIHRoaXMuaGlkZTM2MFVJKCk7XG4gICAgICAgIHRoaXMuc2hvd01haW5JbWFnZSgpO1xuXG4gICAgICAgIHRoaXMuc2V0QWN0aXZlVGh1bWIobWFpbkltYWdlVXJsKTtcbiAgICAgICAgdGhpcy5zd2FwTWFpbkltYWdlKG1haW5JbWFnZVVybCwgbWFpbkltYWdlU3Jjc2V0LCB6b29tSW1hZ2VVcmwpO1xuICAgIH1cblxuICAgIHNob3dNYWluSW1hZ2UoKSB7XG4gICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLWVhc3l6b29tXScpLnNob3coKTtcbiAgICB9XG5cbiAgICBoaWRlTWFpbkltYWdlKCkge1xuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwuZmluZCgnW2RhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC1lYXN5em9vbV0nKS5oaWRlKCk7XG4gICAgfVxuXG4gICAgc2V0QWN0aXZlVGh1bWIobWFpbkltYWdlVXJsLCB2aWRlb0lkKSB7XG4gICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1pbWFnZS1nYWxsZXJ5LW5ldy1pbWFnZS11cmxdLCBbZGF0YS1pbWFnZS1nYWxsZXJ5LWl0ZW0tdmlkZW8taWRdJykucmVtb3ZlQ2xhc3MoJ2lzLWFjdGl2ZScpXG4gICAgICAgICAgICAuZmlsdGVyKChfaSwgYSkgPT5cbiAgICAgICAgICAgICAgICBtYWluSW1hZ2VVcmwgJiYgJChhKS5kYXRhKCdpbWFnZUdhbGxlcnlOZXdJbWFnZVVybCcpID09PSBtYWluSW1hZ2VVcmxcbiAgICAgICAgICAgICAgICB8fCB2aWRlb0lkICYmICQoYSkuZGF0YSgnaW1hZ2VHYWxsZXJ5SXRlbVZpZGVvSWQnKSA9PT0gdmlkZW9JZClcbiAgICAgICAgICAgIC5hZGRDbGFzcygnaXMtYWN0aXZlJyk7XG4gICAgfVxuXG4gICAgc3dhcE1haW5JbWFnZShtYWluSW1hZ2VVcmwsIG1haW5JbWFnZVNyY3NldCwgem9vbUltYWdlVXJsKSB7XG4gICAgICAgIGNvbnN0ICRpbWFnZUNvbnRhaW5lciA9IHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLWVhc3l6b29tXScpO1xuICAgICAgICBjb25zdCAkYSA9ICRpbWFnZUNvbnRhaW5lci5maW5kKCdhJyk7XG4gICAgICAgIGNvbnN0ICRtYWluSW1hZ2UgPSB0aGlzLiRnYWxsZXJ5TW9kYWwuZmluZCgnW2RhdGEtZXlldmEtZ2FsbGVyeS1tb2RhbC1tYWluLWltYWdlXScpO1xuXG4gICAgICAgICRpbWFnZUNvbnRhaW5lci5hdHRyKCdkYXRhLXpvb20taW1hZ2UnLCB6b29tSW1hZ2VVcmwpO1xuICAgICAgICAkYS5hdHRyKCdocmVmJywgem9vbUltYWdlVXJsKTtcbiAgICAgICAgJG1haW5JbWFnZS5hdHRyKCdzcmMnLCBtYWluSW1hZ2VVcmwpLmF0dHIoJ3NyY3NldCcsIG1haW5JbWFnZVNyY3NldCk7XG5cbiAgICAgICAgdGhpcy5lYXN5em9vbS5kYXRhKCdlYXN5Wm9vbScpLnN3YXAoXG4gICAgICAgICAgICBtYWluSW1hZ2VVcmwsXG4gICAgICAgICAgICB6b29tSW1hZ2VVcmwsXG4gICAgICAgICAgICBtYWluSW1hZ2VTcmNzZXQsXG4gICAgICAgICk7XG5cbiAgICAgICAgY29uc3QgaXNCcm93c2VySUUgPSBuYXZpZ2F0b3IudXNlckFnZW50LmluY2x1ZGVzKCdUcmlkZW50Jyk7XG4gICAgICAgIGlmIChpc0Jyb3dzZXJJRSkge1xuICAgICAgICAgICAgY29uc3QgZmFsbGJhY2tTdHlsZXNJRSA9IHtcbiAgICAgICAgICAgICAgICAnYmFja2dyb3VuZC1pbWFnZSc6IGB1cmwoJHttYWluSW1hZ2VVcmx9KWAsXG4gICAgICAgICAgICAgICAgJ2JhY2tncm91bmQtcG9zaXRpb24nOiAnY2VudGVyJyxcbiAgICAgICAgICAgICAgICAnYmFja2dyb3VuZC1yZXBlYXQnOiAnbm8tcmVwZWF0JyxcbiAgICAgICAgICAgICAgICAnYmFja2dyb3VuZC1vcmlnaW4nOiAnY29udGVudC1ib3gnLFxuICAgICAgICAgICAgICAgICdiYWNrZ3JvdW5kLXNpemUnOiAnY29udGFpbicsXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsLmZpbmQoJ1tkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtbWFpbi1pbWFnZV0nKS5jc3MoZmFsbGJhY2tTdHlsZXNJRSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBjaGVja0ltYWdlKCkge1xuICAgICAgICBjb25zdCAkaW1hZ2VDb250YWluZXIgPSB0aGlzLiRnYWxsZXJ5TW9kYWwuZmluZCgnW2RhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC1tYWluLWltZy1jb250YWluZXJdJyk7XG4gICAgICAgIGNvbnN0IGNvbnRhaW5lckhlaWdodCA9ICRpbWFnZUNvbnRhaW5lci5oZWlnaHQoKTtcbiAgICAgICAgY29uc3QgY29udGFpbmVyV2lkdGggPSAkaW1hZ2VDb250YWluZXIud2lkdGgoKTtcblxuICAgICAgICBjb25zdCAkaW1hZ2UgPSB0aGlzLmVhc3l6b29tLmRhdGEoJ2Vhc3lab29tJykuJHpvb207XG4gICAgICAgIGNvbnN0IGhlaWdodCA9ICRpbWFnZS5oZWlnaHQoKTtcbiAgICAgICAgY29uc3Qgd2lkdGggPSAkaW1hZ2Uud2lkdGgoKTtcblxuICAgICAgICBpZiAoaGVpZ2h0IDwgY29udGFpbmVySGVpZ2h0IHx8IHdpZHRoIDwgY29udGFpbmVyV2lkdGgpIHtcbiAgICAgICAgICAgIHRoaXMuZWFzeXpvb20uZGF0YSgnZWFzeVpvb20nKS5oaWRlKCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBpbml0SW1hZ2Vab29tKCkge1xuICAgICAgICB0aGlzLmVhc3l6b29tID0gdGhpcy4kZ2FsbGVyeU1vZGFsLmZpbmQoJ1tkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtZWFzeXpvb21dJykuZWFzeVpvb20oe1xuICAgICAgICAgICAgb25TaG93OiAoKSA9PiB0aGlzLmNoZWNrSW1hZ2UoKSxcbiAgICAgICAgICAgIGVycm9yTm90aWNlOiAnJyxcbiAgICAgICAgICAgIGxvYWRpbmdOb3RpY2U6ICcnLFxuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBzaG93TWFpblZpZGVvKCkge1xuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwuZmluZCgnW2RhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC12aWRlby1wbGF5ZXJdJykuc2hvdygpO1xuICAgIH1cblxuICAgIGhpZGVNYWluVmlkZW8oKSB7XG4gICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLXZpZGVvLXBsYXllcl0nKS5oaWRlKClcbiAgICAgICAgICAgIC5maW5kKCdpZnJhbWUnKS5hdHRyKCdzcmMnLCAnJyk7XG4gICAgfVxuXG4gICAgc2V0TWFpblZpZGVvKHZpZGVvSWQpIHtcbiAgICAgICAgdGhpcy5oaWRlTWFpbkltYWdlKCk7XG4gICAgICAgIHRoaXMuaGlkZTM2MFVJKCk7XG4gICAgICAgIHRoaXMuc2hvd01haW5WaWRlbygpO1xuXG4gICAgICAgIGNvbnN0IHNyYyA9IGBodHRwczovL3d3dy55b3V0dWJlLmNvbS9lbWJlZC8ke3ZpZGVvSWR9P3JlZj0wJmF1dG9wbGF5PTFgO1xuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwuZmluZCgnW2RhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC12aWRlby1wbGF5ZXJdJykuc2hvdygpLmZpbmQoJ2lmcmFtZScpLmF0dHIoJ3NyYycsIHNyYyk7XG4gICAgICAgIHRoaXMuc2V0QWN0aXZlVGh1bWIobnVsbCwgdmlkZW9JZCk7XG4gICAgfVxuXG4gICAgc2V0TWFpbjM2MChtYWluSW1hZ2VVcmwsIG1haW5JbWFnZVNyY3NldCwgem9vbUltYWdlVXJsLCB0b3RhbFN0ZXApIHtcbiAgICAgICAgdGhpcy5oaWRlTWFpbkltYWdlKCk7XG4gICAgICAgIHRoaXMuaGlkZU1haW5WaWRlbygpO1xuICAgICAgICB0aGlzLnNob3czNjBVSSgpO1xuICAgICAgICB0aGlzLnNldEFjdGl2ZVRodW1iKG1haW5JbWFnZVVybCk7XG4gICAgICAgIHRoaXMuc3dhcE1haW4zNjAobWFpbkltYWdlVXJsLCBtYWluSW1hZ2VTcmNzZXQsIHpvb21JbWFnZVVybCwgdG90YWxTdGVwKTtcbiAgICB9XG5cbiAgICBzd2FwTWFpbjM2MChtYWluSW1hZ2VVcmwsIG1haW5JbWFnZVNyY3NldCwgem9vbUltYWdlVXJsLCB0b3RhbFN0ZXApIHtcbiAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsLmZpbmQoJ1tkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtMzYwLWltZy1jb250YWluZXJdIGltZycpXG4gICAgICAgICAgICAuYXR0cignc3JjJywgbWFpbkltYWdlVXJsKVxuICAgICAgICAgICAgLmF0dHIoJ3NyY3NldCcsIG1haW5JbWFnZVNyY3NldClcbiAgICAgICAgICAgIC5hdHRyKCdkYXRhLXpvb20taW1hZ2UnLCB6b29tSW1hZ2VVcmwpO1xuICAgICAgICB0aGlzLnNldDM2MEN1cnJlbnRTdGVwKDAsIHRvdGFsU3RlcCk7XG4gICAgfVxuXG4gICAgc2hvdzM2MFVJKCkge1xuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwuZmluZCgnW2RhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC0zNjBdJykuc2hvdygpO1xuICAgIH1cblxuICAgIGhpZGUzNjBVSSgpIHtcbiAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsLmZpbmQoJ1tkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtMzYwXScpLmhpZGUoKTtcbiAgICAgICAgdGhpcy5wYXVzZTM2MCgpO1xuICAgIH1cblxuICAgIHNldDM2MEN1cnJlbnRTdGVwKGN1cnJlbnRTdGVwLCB0b3RhbFN0ZXAgPSBERUZBVUxUX1NURVApIHtcbiAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsLmZpbmQoJ1tkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtMzYwXScpXG4gICAgICAgICAgICAuY3NzKCctLWltYWdlLTM2MC1jdXJyZW50JywgY3VycmVudFN0ZXApXG4gICAgICAgICAgICAuY3NzKCctLWltYWdlLTM2MC1zdGVwcycsIHRvdGFsU3RlcCk7XG4gICAgfVxuXG4gICAgbmV4dDM2MFN0ZXAoKSB7XG4gICAgICAgIGNvbnN0ICRlbCA9IHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLTM2MF0nKTtcbiAgICAgICAgY29uc3Qgc3RlcCA9IE51bWJlcigkZWwuY3NzKCctLWltYWdlLTM2MC1jdXJyZW50JykpIHx8IDA7XG4gICAgICAgIGNvbnN0IHRvdGFsID0gTnVtYmVyKCRlbC5jc3MoJy0taW1hZ2UtMzYwLXN0ZXBzJykpIHx8IERFRkFVTFRfU1RFUDtcblxuICAgICAgICBpZiAoc3RlcCA8IHRvdGFsIC0gMSkge1xuICAgICAgICAgICAgdGhpcy5zZXQzNjBDdXJyZW50U3RlcChzdGVwICsgMSwgdG90YWwpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5zZXQzNjBDdXJyZW50U3RlcCgwLCB0b3RhbCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwcmV2aW91czM2MFN0ZXAoKSB7XG4gICAgICAgIGNvbnN0ICRlbCA9IHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLTM2MF0nKTtcbiAgICAgICAgY29uc3Qgc3RlcCA9IE51bWJlcigkZWwuY3NzKCctLWltYWdlLTM2MC1jdXJyZW50JykpIHx8IDA7XG4gICAgICAgIGNvbnN0IHRvdGFsID0gTnVtYmVyKCRlbC5jc3MoJy0taW1hZ2UtMzYwLXN0ZXBzJykpIHx8IERFRkFVTFRfU1RFUDtcblxuICAgICAgICBpZiAoc3RlcCA+IDApIHtcbiAgICAgICAgICAgIHRoaXMuc2V0MzYwQ3VycmVudFN0ZXAoc3RlcCAtIDEsIHRvdGFsKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMuc2V0MzYwQ3VycmVudFN0ZXAodG90YWwgLSAxLCB0b3RhbCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBwbGF5MzYwKCkge1xuICAgICAgICBjbGVhckludGVydmFsKHRoaXMuaW50ZXJ2YWwzNjApO1xuICAgICAgICB0aGlzLmludGVydmFsMzYwID0gc2V0SW50ZXJ2YWwoKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5uZXh0MzYwU3RlcCgpO1xuICAgICAgICB9LCAxMDApO1xuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwuZmluZCgnW2RhdGEtZXlldmEtaW1hZ2UtZ2FsbGVyeS1tb2RhbC0zNjBdJykuYWRkQ2xhc3MoJ19wbGF5aW5nJyk7XG4gICAgfVxuXG4gICAgcGF1c2UzNjAoKSB7XG4gICAgICAgIGNsZWFySW50ZXJ2YWwodGhpcy5pbnRlcnZhbDM2MCk7XG4gICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLTM2MF0nKS5yZW1vdmVDbGFzcygnX3BsYXlpbmcnKTtcbiAgICB9XG59XG5cbmV4cG9ydCBjbGFzcyBDYXJkSW1hZ2VHYWxsZXJ5TW9kYWwgZXh0ZW5kcyBJbWFnZUdhbGxlcnlNb2RhbCB7XG4gICAgbG9hZGluZ01vZGFsVGVtcGxhdGUgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9faW1hZ2VHYWxsZXJ5TW9kYWwtb3ZlcmxheVwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19pbWFnZUdhbGxlcnlNb2RhbFwiPlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJsb2FkaW5nT3ZlcmxheSBleWV2YV9faW1hZ2VHYWxsZXJ5TW9kYWwtbG9hZGluZ1wiPjwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICBjb25zdHJ1Y3RvcihcbiAgICAgICAgJHNjb3BlLFxuICAgICAgICB7XG4gICAgICAgICAgICBwcm9kdWN0SWQsXG4gICAgICAgICAgICBncmFwaFFMVG9rZW4sXG4gICAgICAgICAgICB6b29tU2l6ZSxcbiAgICAgICAgICAgIHByb2R1Y3RTaXplLFxuICAgICAgICAgICAgdGh1bWJTaXplLFxuICAgICAgICAgICAgdHh0VmlkZW9zTGFiZWwsXG4gICAgICAgICAgICB0eHRJbWFnZXMzNjBMYWJlbCxcbiAgICAgICAgICAgIHR4dEltYWdlc0xhYmVsLFxuICAgICAgICB9ID0ge30sXG4gICAgKSB7XG4gICAgICAgIHN1cGVyKCk7XG4gICAgICAgIHRoaXMuJHNjb3BlID0gJHNjb3BlO1xuICAgICAgICB0aGlzLnByb2R1Y3RJZCA9IHByb2R1Y3RJZDtcbiAgICAgICAgdGhpcy5ncmFwaFFMVG9rZW4gPSBncmFwaFFMVG9rZW47XG4gICAgICAgIHRoaXMuem9vbVNpemUgPSB6b29tU2l6ZTtcbiAgICAgICAgdGhpcy5wcm9kdWN0U2l6ZSA9IHByb2R1Y3RTaXplO1xuICAgICAgICB0aGlzLnRodW1iU2l6ZSA9IHRodW1iU2l6ZTtcbiAgICAgICAgdGhpcy50eHRWaWRlb3NMYWJlbCA9IHR4dFZpZGVvc0xhYmVsO1xuICAgICAgICB0aGlzLnR4dEltYWdlczM2MExhYmVsID0gdHh0SW1hZ2VzMzYwTGFiZWw7XG4gICAgICAgIHRoaXMudHh0SW1hZ2VzTGFiZWwgPSB0eHRJbWFnZXNMYWJlbDtcbiAgICB9XG5cbiAgICBhc3luYyBvcGVuTG9hZGluZ01vZGFsKCkge1xuICAgICAgICB0aGlzLmRlc3Ryb3lNb2RhbCgpO1xuXG4gICAgICAgIHRoaXMuJGxhc3RBY3RpdmVFbGVtZW50ID0gJChkb2N1bWVudC5hY3RpdmVFbGVtZW50KTtcbiAgICAgICAgdGhpcy4kYm9keS5hZGRDbGFzcygnX2dhbGxlcnlNb2RhbC1vcGVuZWQnKTtcblxuICAgICAgICAvLyBkaXNwbGF5IGxvYWRpbmcgbW9kYWxcbiAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsID0gJChtdXN0YWNoZS5yZW5kZXIodGhpcy5sb2FkaW5nTW9kYWxUZW1wbGF0ZSkpO1xuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwuaGlkZSgpLmFwcGVuZFRvKHRoaXMuJGJvZHkpO1xuICAgICAgICB0aGlzLiRnYWxsZXJ5TW9kYWwuYWRkQ2xhc3MoJ19vcGVuaW5nJykuc2hvdygpLnJlbW92ZUNsYXNzKCdfb3BlbmluZycpO1xuICAgIH1cblxuICAgIGFzeW5jIGxvYWRNb2RhbCgpIHtcbiAgICAgICAgLy8gZmV0Y2ggcHJvZHVjdCBkYXRhXG4gICAgICAgIGF3YWl0IHRoaXMuZmV0Y2hQcm9kdWN0KCk7XG5cbiAgICAgICAgY29uc3QgbWFpbkltYWdlID0gdGhpcy5pbWFnZXMuZmluZChpbWFnZSA9PiBpbWFnZS5pc0RlZmF1bHQpIHx8IHRoaXMuaW1hZ2VzWzBdO1xuICAgICAgICBjb25zdCBtYWluSW1hZ2VTcmNzZXQgPSB0b29scy5pbWFnZVNyY3NldC5nZXRTcmNzZXQobWFpbkltYWdlLnVybFRlbXBsYXRlKTtcblxuICAgICAgICBjb25zdCBtYWluSW1hZ2VMaW5rRWxlbWVudCA9IGBcbiAgICAgICAgICAgIDxhXG4gICAgICAgICAgICAgICAgaHJlZj1cIiR7bWFpbkltYWdlLnpvb21Vcmx9XCJcbiAgICAgICAgICAgICAgICBkYXRhLWltYWdlLWdhbGxlcnktbmV3LWltYWdlLXVybD1cIiR7bWFpbkltYWdlLnVybH1cIlxuICAgICAgICAgICAgICAgIGRhdGEtaW1hZ2UtZ2FsbGVyeS1uZXctaW1hZ2Utc3Jjc2V0PVwiJHttYWluSW1hZ2VTcmNzZXR9XCJcbiAgICAgICAgICAgICAgICBkYXRhLWltYWdlLWdhbGxlcnktem9vbS1pbWFnZS11cmw9XCIke21haW5JbWFnZS56b29tVXJsfVwiXG4gICAgICAgICAgICA+PGltZyBjbGFzcz1cImxhenlsb2FkXCIgc3JjPVwiJHttYWluSW1hZ2UudGh1bWJuYWlsVXJsfVwiIGRhdGEtc3Jjc2V0PVwiJHttYWluSW1hZ2VTcmNzZXR9XCIgZGF0YS1zaXplcz1cImF1dG9cIiBhbHQ9XCIke21haW5JbWFnZS5hbHRUZXh0fVwiIC8+PC9hPmA7XG5cbiAgICAgICAgY29uc3QgbmFtZSA9IHRoaXMuJHNjb3BlLmZpbmQoJy5jYXJkLXRpdGxlJykudGV4dCgpO1xuICAgICAgICBjb25zdCB2aWRlb3NMYWJlbCA9IHRoaXMudHh0VmlkZW9zTGFiZWwgfHwgJ1ZpZGVvcyc7XG4gICAgICAgIGNvbnN0IGltYWdlczM2MExhYmVsID0gdGhpcy50eHRJbWFnZXMzNjBMYWJlbCB8fCAnMzYwIFZpZXcnO1xuICAgICAgICBjb25zdCBpbWFnZXNMYWJlbCA9IHRoaXMudHh0SW1hZ2VzTGFiZWwgfHwgJ1Byb2R1Y3QgSW1hZ2VzJztcblxuICAgICAgICBjb25zdCB2aWRlb3MgPSB0aGlzLnZpZGVvcy5tYXAodmlkZW8gPT4ge1xuICAgICAgICAgICAgY29uc3QgdXJsID0gbmV3IFVSTCh2aWRlby51cmwpO1xuICAgICAgICAgICAgY29uc3QgdmlkZW9JZCA9IHVybC5zZWFyY2hQYXJhbXMuZ2V0KCd2Jyk7XG4gICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAgIGxpbmtFbGVtZW50OiBgXG4gICAgICAgICAgICAgICAgICAgIDxhXG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cInByb2R1Y3RWaWV3LXRodW1ibmFpbC1saW5rXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIGhyZWY9XCIke3ZpZGVvLnVybH1cIlxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YS1pbWFnZS1nYWxsZXJ5LWl0ZW0tdmlkZW8taWQ9XCIke3ZpZGVvSWR9XCJcbiAgICAgICAgICAgICAgICAgICAgPlxuICAgICAgICAgICAgICAgICAgICAgICAgPGltZyBzcmM9XCJodHRwczovL2kueXRpbWcuY29tL3ZpLyR7dmlkZW9JZH0vZGVmYXVsdC5qcGdcIiAvPlxuICAgICAgICAgICAgICAgICAgICAgICAgPHN2ZyBhcmlhLWhpZGRlbj1cInRydWVcIj48dXNlIGhyZWY9XCIjaWNvbi1wbGF5LXNvbGlkXCI+PC91c2U+PC9zdmc+XG4gICAgICAgICAgICAgICAgICAgIDwvYT5gLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgY29uc3QgaW1hZ2VzMzYwID0gdGhpcy5pbWFnZXMzNjAubWFwKChpbWFnZVVybCkgPT4ge1xuICAgICAgICAgICAgY29uc3Qgc3RlcCA9IE51bWJlcihpbWFnZVVybC5zcGxpdCgnIycpWzFdKSB8fCBERUZBVUxUX1NURVA7XG4gICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAgIGxpbmtFbGVtZW50OiBgXG4gICAgICAgICAgICAgICAgICAgIDxhXG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cInByb2R1Y3RWaWV3LXRodW1ibmFpbC1saW5rXCJcbiAgICAgICAgICAgICAgICAgICAgICAgIGhyZWY9XCIke2ltYWdlVXJsfVwiXG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtaXRlbS1yb3RhdG9yPVwiJHtzdGVwfVwiXG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLWltYWdlLWdhbGxlcnktbmV3LWltYWdlLXVybD1cIiR7aW1hZ2VVcmx9XCJcbiAgICAgICAgICAgICAgICAgICAgICAgIGRhdGEtaW1hZ2UtZ2FsbGVyeS1uZXctaW1hZ2Utc3Jjc2V0PVwiJHtpbWFnZVVybH1cIlxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YS1pbWFnZS1nYWxsZXJ5LXpvb20taW1hZ2UtdXJsPVwiJHtpbWFnZVVybH1cIlxuICAgICAgICAgICAgICAgICAgICA+XG4gICAgICAgICAgICAgICAgICAgICAgICA8aW1nIHNyYz1cIiR7aW1hZ2VVcmx9XCIgLz5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxzdmcgYXJpYS1oaWRkZW49XCJ0cnVlXCI+PHVzZSBocmVmPVwiI2ljb24tMzYwXCI+PC91c2U+PC9zdmc+XG4gICAgICAgICAgICAgICAgICAgIDwvYT5gLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgY29uc3QgaW1hZ2VzID0gdGhpcy5pbWFnZXMubWFwKGltYWdlID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGltYWdlU3Jjc2V0ID0gdG9vbHMuaW1hZ2VTcmNzZXQuZ2V0U3Jjc2V0KGltYWdlLnVybFRlbXBsYXRlKTtcbiAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgbGlua0VsZW1lbnQ6IGBcbiAgICAgICAgICAgICAgICAgICAgPGFcbiAgICAgICAgICAgICAgICAgICAgICAgIGNsYXNzPVwicHJvZHVjdFZpZXctdGh1bWJuYWlsLWxpbmtcIlxuICAgICAgICAgICAgICAgICAgICAgICAgaHJlZj1cIiR7aW1hZ2Uuem9vbVVybH1cIlxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLWl0ZW1cbiAgICAgICAgICAgICAgICAgICAgICAgIGRhdGEtaW1hZ2UtZ2FsbGVyeS1uZXctaW1hZ2UtdXJsPVwiJHtpbWFnZS51cmx9XCJcbiAgICAgICAgICAgICAgICAgICAgICAgIGRhdGEtaW1hZ2UtZ2FsbGVyeS1uZXctaW1hZ2Utc3Jjc2V0PVwiJHtpbWFnZVNyY3NldH1cIlxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YS1pbWFnZS1nYWxsZXJ5LXpvb20taW1hZ2UtdXJsPVwiJHtpbWFnZS56b29tVXJsfVwiXG4gICAgICAgICAgICAgICAgICAgID5cbiAgICAgICAgICAgICAgICAgICAgICAgIDxpbWcgY2xhc3M9XCJsYXp5bG9hZFwiIHNyYz1cIiR7aW1hZ2UudGh1bWJuYWlsVXJsfVwiIGRhdGEtc3Jjc2V0PVwiJHtpbWFnZVNyY3NldH1cIiBkYXRhLXNpemVzPVwiYXV0b1wiIGFsdD1cIiR7aW1hZ2UuYWx0VGV4dH1cIiAvPlxuICAgICAgICAgICAgICAgICAgICA8L2E+YCxcbiAgICAgICAgICAgIH07XG4gICAgICAgIH0pO1xuXG4gICAgICAgIGNvbnN0ICRnYWxsZXJ5TW9kYWwgPSAkKG11c3RhY2hlLnJlbmRlcih0aGlzLm1vZGFsVGVtcGxhdGUsIHtcbiAgICAgICAgICAgIG1haW5JbWFnZUxpbmtFbGVtZW50LFxuICAgICAgICAgICAgbmFtZSxcbiAgICAgICAgICAgIHZpZGVvc0xhYmVsLFxuICAgICAgICAgICAgaW1hZ2VzMzYwTGFiZWwsXG4gICAgICAgICAgICBpbWFnZXNMYWJlbCxcbiAgICAgICAgICAgIHZpZGVvcyxcbiAgICAgICAgICAgIGltYWdlczM2MCxcbiAgICAgICAgICAgIGltYWdlcyxcbiAgICAgICAgfSkpO1xuXG4gICAgICAgIC8vIHJlcGxhY2UgbG9hZGluZyBtb2RhbCB3aXRoIHRoZSBhY3R1YWwgbW9kYWxcbiAgICAgICAgdGhpcy4kZ2FsbGVyeU1vZGFsLmh0bWwoJGdhbGxlcnlNb2RhbC5odG1sKCkpO1xuXG4gICAgICAgIHRoaXMuaW5pdEltYWdlWm9vbSgpO1xuXG4gICAgICAgIHRoaXMuZm9jdXNUcmFwID0gY3JlYXRlRm9jdXNUcmFwKHRoaXMuJGdhbGxlcnlNb2RhbC5nZXQoMCksIHtcbiAgICAgICAgICAgIGVzY2FwZURlYWN0aXZhdGVzOiBmYWxzZSxcbiAgICAgICAgICAgIHJldHVybkZvY3VzT25EZWFjdGl2YXRlOiBmYWxzZSxcbiAgICAgICAgICAgIGFsbG93T3V0c2lkZUNsaWNrOiB0cnVlLFxuICAgICAgICB9KTtcblxuICAgICAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB9XG5cbiAgICBvcGVuTW9kYWwoe1xuICAgICAgICBmaXJzdFZpZGVvID0gZmFsc2UsXG4gICAgICAgIGZpcnN0MzYwID0gZmFsc2UsXG4gICAgfSA9IHt9KSB7XG4gICAgICAgIHRoaXMub3BlbkxvYWRpbmdNb2RhbCgpO1xuXG4gICAgICAgIHRoaXMubG9hZE1vZGFsKCkudGhlbigoKSA9PiB7XG4gICAgICAgICAgICBpZiAoZmlyc3RWaWRlbykge1xuICAgICAgICAgICAgICAgIGNvbnN0IHZpZGVvSWQgPSB0aGlzLiRnYWxsZXJ5TW9kYWwuZmluZCgnW2RhdGEtaW1hZ2UtZ2FsbGVyeS1pdGVtLXZpZGVvLWlkXScpLmZpcnN0KCkuZGF0YSgnaW1hZ2VHYWxsZXJ5SXRlbVZpZGVvSWQnKTtcbiAgICAgICAgICAgICAgICB0aGlzLnNldE1haW5WaWRlbyh2aWRlb0lkKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKGZpcnN0MzYwKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgJGVsID0gdGhpcy4kZ2FsbGVyeU1vZGFsLmZpbmQoJ1tkYXRhLWV5ZXZhLWltYWdlLWdhbGxlcnktbW9kYWwtaXRlbS1yb3RhdG9yXScpLmZpcnN0KCk7XG4gICAgICAgICAgICAgICAgdGhpcy5zZXRNYWluMzYwKFxuICAgICAgICAgICAgICAgICAgICAkZWwuZGF0YSgnaW1hZ2VHYWxsZXJ5TmV3SW1hZ2VVcmwnKSxcbiAgICAgICAgICAgICAgICAgICAgJGVsLmRhdGEoJ2ltYWdlR2FsbGVyeU5ld0ltYWdlU3Jjc2V0JyksXG4gICAgICAgICAgICAgICAgICAgICRlbC5kYXRhKCdpbWFnZUdhbGxlcnlab29tSW1hZ2VVcmwnKSxcbiAgICAgICAgICAgICAgICAgICAgJGVsLmRhdGEoJ2V5ZXZhSW1hZ2VHYWxsZXJ5TW9kYWxJdGVtUm90YXRvcicpLFxuICAgICAgICAgICAgICAgICk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIHRoaXMuZm9jdXNUcmFwLmFjdGl2YXRlKCk7XG5cbiAgICAgICAgICAgIHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgICAgICAgICAgIHRoaXMuJGdhbGxlcnlNb2RhbC5maW5kKCdbZGF0YS1leWV2YS1pbWFnZS1nYWxsZXJ5LW1vZGFsLWNsb3NlXScpLnRyaWdnZXIoJ2ZvY3VzJyk7XG4gICAgICAgICAgICB9LCAyMDApO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBhc3luYyBmZXRjaFByb2R1Y3QoKSB7XG4gICAgICAgIGlmICh0aGlzLmltYWdlcyB8fCB0aGlzLnZpZGVvcyB8fCB0aGlzLmltYWdlczM2MCkgcmV0dXJuO1xuXG4gICAgICAgIGNvbnN0IFt6b29tV2lkdGgsIHpvb21IZWlnaHRdID0gdGhpcy56b29tU2l6ZS5zcGxpdCgneCcpLm1hcChOdW1iZXIpO1xuICAgICAgICBjb25zdCBbaW1hZ2VXaWR0aCwgaW1hZ2VIZWlnaHRdID0gdGhpcy5wcm9kdWN0U2l6ZS5zcGxpdCgneCcpLm1hcChOdW1iZXIpO1xuICAgICAgICBjb25zdCBbdGh1bWJXaWR0aCwgdGh1bWJIZWlnaHRdID0gdGhpcy50aHVtYlNpemUuc3BsaXQoJ3gnKS5tYXAoTnVtYmVyKTtcblxuICAgICAgICBjb25zdCByZXNwID0gYXdhaXQgJC5hamF4KHtcbiAgICAgICAgICAgIHVybDogJy9ncmFwaHFsJyxcbiAgICAgICAgICAgIG1ldGhvZDogJ1BPU1QnLFxuICAgICAgICAgICAgZGF0YTogSlNPTi5zdHJpbmdpZnkoe1xuICAgICAgICAgICAgICAgIHF1ZXJ5OiBgXG4gICAgICAgICAgICAgICAgICAgIHF1ZXJ5KFxuICAgICAgICAgICAgICAgICAgICAgICAgJHByb2R1Y3RJZDogSW50ISxcbiAgICAgICAgICAgICAgICAgICAgICAgICR6b29tV2lkdGg6IEludCEsXG4gICAgICAgICAgICAgICAgICAgICAgICAkem9vbUhlaWdodDogSW50ISxcbiAgICAgICAgICAgICAgICAgICAgICAgICRpbWFnZVdpZHRoOiBJbnQhLFxuICAgICAgICAgICAgICAgICAgICAgICAgJGltYWdlSGVpZ2h0OiBJbnQhLFxuICAgICAgICAgICAgICAgICAgICAgICAgJHRodW1iV2lkdGg6IEludCEsXG4gICAgICAgICAgICAgICAgICAgICAgICAkdGh1bWJIZWlnaHQ6IEludCFcbiAgICAgICAgICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBzaXRlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBwcm9kdWN0KGVudGl0eUlkOiAkcHJvZHVjdElkKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGltYWdlcyB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBlZGdlcyB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbm9kZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGFsdFRleHRcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaXNEZWZhdWx0XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHVybCh3aWR0aDogJGltYWdlV2lkdGgsIGhlaWdodDogJGltYWdlSGVpZ2h0KVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB0aHVtYm5haWxVcmw6IHVybCh3aWR0aDogJHRodW1iV2lkdGgsIGhlaWdodDogJHRodW1iSGVpZ2h0KVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB6b29tVXJsOiB1cmwod2lkdGg6ICR6b29tV2lkdGgsIGhlaWdodDogJHpvb21IZWlnaHQpXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHVybFRlbXBsYXRlXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGN1c3RvbUZpZWxkcyhuYW1lczogW1wiX19AMzYwXCJdKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBlZGdlcyB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbm9kZSB7XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG5hbWVcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmFsdWVcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdmlkZW9zIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGVkZ2VzIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBub2RlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGl0bGVcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdXJsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgYCxcbiAgICAgICAgICAgICAgICB2YXJpYWJsZXM6IHtcbiAgICAgICAgICAgICAgICAgICAgcHJvZHVjdElkOiB0aGlzLnByb2R1Y3RJZCxcbiAgICAgICAgICAgICAgICAgICAgem9vbVdpZHRoLFxuICAgICAgICAgICAgICAgICAgICB6b29tSGVpZ2h0LFxuICAgICAgICAgICAgICAgICAgICBpbWFnZVdpZHRoLFxuICAgICAgICAgICAgICAgICAgICBpbWFnZUhlaWdodCxcbiAgICAgICAgICAgICAgICAgICAgdGh1bWJXaWR0aCxcbiAgICAgICAgICAgICAgICAgICAgdGh1bWJIZWlnaHQsXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgaGVhZGVyczoge1xuICAgICAgICAgICAgICAgICdDb250ZW50LVR5cGUnOiAnYXBwbGljYXRpb24vanNvbicsXG4gICAgICAgICAgICAgICAgQXV0aG9yaXphdGlvbjogYEJlYXJlciAke3RoaXMuZ3JhcGhRTFRva2VufWAsXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgeGhyRmllbGRzOiB7XG4gICAgICAgICAgICAgICAgd2l0aENyZWRlbnRpYWxzOiB0cnVlLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgfSk7XG5cbiAgICAgICAgY29uc3QgW2ltYWdlcywgdmlkZW9zLCBpbWFnZXMzNjBdID0gW1xuICAgICAgICAgICAgcmVzcC5kYXRhLnNpdGUucHJvZHVjdC5pbWFnZXMuZWRnZXMubWFwKCh7IG5vZGUgfSkgPT4gbm9kZSksXG4gICAgICAgICAgICByZXNwLmRhdGEuc2l0ZS5wcm9kdWN0LnZpZGVvcy5lZGdlcy5tYXAoKHsgbm9kZSB9KSA9PiBub2RlKSxcbiAgICAgICAgICAgIHJlc3AuZGF0YS5zaXRlLnByb2R1Y3QuY3VzdG9tRmllbGRzLmVkZ2VzXG4gICAgICAgICAgICAgICAgLmZpbHRlcigoeyBub2RlIH0pID0+IG5vZGUubmFtZSA9PT0gJ19fQDM2MCcpXG4gICAgICAgICAgICAgICAgLm1hcCgoeyBub2RlIH0pID0+IG5vZGUudmFsdWUpLFxuICAgICAgICBdO1xuXG4gICAgICAgIC8qKlxuICAgICAgICAgKiBAdHlwZSB7QXJyYXk8e2FsdFRleHQ6IHN0cmluZywgaXNEZWZhdWx0OiBib29sZWFuLCB1cmw/OiBzdHJpbmcsIHRodW1ibmFpbFVybD86IHN0cmluZywgem9vbVVybD86IHN0cmluZywgdXJsVGVtcGxhdGU/OiBzdHJpbmd9Pn1cbiAgICAgICAgICovXG4gICAgICAgIHRoaXMuaW1hZ2VzID0gaW1hZ2VzO1xuXG4gICAgICAgIC8qKlxuICAgICAgICAgKiBAdHlwZSB7QXJyYXk8e3RpdGxlOiBzdHJpbmcsIHVybDogc3RyaW5nfT59XG4gICAgICAgICAqL1xuICAgICAgICB0aGlzLnZpZGVvcyA9IHZpZGVvcztcblxuICAgICAgICAvKipcbiAgICAgICAgICogQHR5cGUge3N0cmluZ1tdfVxuICAgICAgICAgKi9cbiAgICAgICAgdGhpcy5pbWFnZXMzNjAgPSBpbWFnZXMzNjA7XG4gICAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBJbWFnZUdhbGxlcnkgZXh0ZW5kcyBDb3JuZXJzdG9uZUltYWdlR2FsbGVyeSB7XG4gICAgY29uc3RydWN0b3IoJGdhbGxlcnkpIHtcbiAgICAgICAgc3VwZXIoJGdhbGxlcnkpO1xuICAgICAgICB0aGlzLmltYWdlR2FsbGVyeU1vZGFsID0gbmV3IEltYWdlR2FsbGVyeU1vZGFsKHRoaXMsICRnYWxsZXJ5KTtcbiAgICB9XG5cbiAgICBiaW5kRXZlbnRzKCkge1xuICAgICAgICBzdXBlci5iaW5kRXZlbnRzKCk7XG4gICAgICAgIHRoaXMuaW1hZ2VHYWxsZXJ5TW9kYWwuYmluZEV2ZW50cygpO1xuICAgIH1cbn1cbiIsIi8qIGVzbGludC1kaXNhYmxlIG5vLWNvbnNvbGUgKi9cclxuLyogZXNsaW50LWRpc2FibGUgY2FtZWxjYXNlICovXHJcbi8vIGltcG9ydCB1dGlscyBmcm9tICdAYmlnY29tbWVyY2Uvc3RlbmNpbC11dGlscyc7XHJcbmltcG9ydCB1dGlscyBmcm9tIFwiQGJpZ2NvbW1lcmNlL3N0ZW5jaWwtdXRpbHNcIjtcclxuaW1wb3J0IG11c3RhY2hlIGZyb20gXCJtdXN0YWNoZVwiO1xyXG5pbXBvcnQgQ29ybmVyc3RvbmVQcm9kdWN0RGV0YWlscyBmcm9tIFwiLi4vLi4vdGhlbWUvY29tbW9uL3Byb2R1Y3QtZGV0YWlsc1wiO1xyXG5pbXBvcnQgeyBhbGVydE1vZGFsLCBzaG93QWxlcnRNb2RhbCwgTW9kYWxFdmVudHMgfSBmcm9tIFwiLi4vLi4vdGhlbWUvZ2xvYmFsL21vZGFsXCI7XHJcbmltcG9ydCB7IGZpeEZvcm1FbGVtZW50VW5pcXVlSWRzLCBjdXJyZW5jeUZvcm1hdCB9IGZyb20gXCIuLi91dGlsc1wiO1xyXG5pbXBvcnQgU2FsZUNvdW50ZG93biBmcm9tIFwiLi4vc2FsZS1jb3VudGRvd25cIjtcclxuXHJcbmNvbnN0IERFQlVHX0xPRyA9IGZhbHNlO1xyXG5cclxuY29uc3Qgbm9ybWFsaXplT3B0aW9uU3RyaW5nID0gKHMpID0+XHJcbiAgc1xyXG4gICAgLnJlcGxhY2UoLzovZywgXCJcIilcclxuICAgIC5yZXBsYWNlKC9cXHN7Mix9L2csIFwiIFwiKVxyXG4gICAgLnRvTG93ZXJDYXNlKCk7XHJcblxyXG5mdW5jdGlvbiBlcXVhbE9wdGlvblN0cmluZyhhLCBiKSB7XHJcbiAgcmV0dXJuIG5vcm1hbGl6ZU9wdGlvblN0cmluZyhhKSA9PT0gbm9ybWFsaXplT3B0aW9uU3RyaW5nKGIpO1xyXG59XHJcblxyXG4vKipcclxuICogQ2hlY2sgaWYgdHdvIGFycmF5cyBhcmUgZXF1YWwgcmVnYXJkbGVzcyBvZiBvcmRlclxyXG4gKlxyXG4gKiBAcGFyYW0ge0FycmF5fSBhcnIxXHJcbiAqIEBwYXJhbSB7QXJyYXl9IGFycjJcclxuICogQHJldHVybnMge2Jvb2xlYW59XHJcbiAqL1xyXG5mdW5jdGlvbiBhcmVBcnJheXNFcXVhbFVub3JkZXJlZChhcnIxLCBhcnIyKSB7XHJcbiAgY29uc3QgX2FycjEgPSBhcnIxLnNsaWNlKCkuc29ydCgoYSwgYikgPT4gYSAtIGIpO1xyXG4gIGNvbnN0IF9hcnIyID0gYXJyMi5zbGljZSgpLnNvcnQoKGEsIGIpID0+IGEgLSBiKTtcclxuICByZXR1cm4gX2FycjEubGVuZ3RoID09PSBfYXJyMi5sZW5ndGggJiYgX2FycjEuZXZlcnkoKHZhbHVlLCBpbmRleCkgPT4gdmFsdWUgPT09IF9hcnIyW2luZGV4XSk7XHJcbn1cclxuXHJcbmxldCBjYWNoZWRTZXR0aW5ncztcclxuXHJcbi8qKlxyXG4gKiBIYW5kbGUgbXVsdGlwbGUgcHJvbWlzZXMgd2l0aCBhIGNvbmN1cnJlbmN5IGxpbWl0IChlLmcuLCBwcm9jZXNzaW5nIG9ubHkgMTAgcHJvbWlzZXMgYXQgYSB0aW1lIG91dCBvZiAxMClcclxuICpcclxuICogQHBhcmFtIHtBcnJheTxGdW5jdGlvbjxUPn0gcHJvbWlzZXMgZnVuY3Rpb25zIHRoYXQgcmV0dXJuIGEgcHJvbWlzZVxyXG4gKiBAcGFyYW0geyp9IGxpbWl0IG51bWJlciBvZiBwcm9taXNlcyB0byBwcm9jZXNzIGF0IGEgdGltZVxyXG4gKiBAcmV0dXJucyB7UHJvbWlzZTxBcnJheTxUPj59IHJlc3VsdHMgb2YgYWxsIHByb21pc2VzXHJcbiAqL1xyXG5hc3luYyBmdW5jdGlvbiBoYW5kbGVQcm9taXNlc1dpdGhMaW1pdChwcm9taXNlcywgbGltaXQgPSAxMCkge1xyXG4gIGNvbnN0IHJlc3VsdHMgPSBbXTtcclxuICBjb25zdCBleGVjdXRpbmcgPSBbXTsgLy8gVHJhY2sgdGhlIHByb21pc2VzIGN1cnJlbnRseSBleGVjdXRpbmdcclxuXHJcbiAgZm9yIChjb25zdCBwcm9taXNlIG9mIHByb21pc2VzKSB7XHJcbiAgICAvLyBTdGFydCB0aGUgcHJvbWlzZSBhbmQgYWRkIGl0IHRvIHRoZSBleGVjdXRpbmcgbGlzdFxyXG4gICAgY29uc3QgcCA9IHByb21pc2UoKS50aGVuKChyZXN1bHQpID0+IHtcclxuICAgICAgLy8gUmVtb3ZlIHRoZSBmaW5pc2hlZCBwcm9taXNlIGZyb20gZXhlY3V0aW5nIGxpc3RcclxuICAgICAgZXhlY3V0aW5nLnNwbGljZShleGVjdXRpbmcuaW5kZXhPZihwKSwgMSk7XHJcbiAgICAgIHJldHVybiByZXN1bHQ7XHJcbiAgICB9KTtcclxuICAgIHJlc3VsdHMucHVzaChwKTtcclxuICAgIGV4ZWN1dGluZy5wdXNoKHApO1xyXG5cclxuICAgIC8vIElmIHdlJ3JlIGF0IHRoZSBsaW1pdCwgd2FpdCBmb3IgdGhlIGZpcnN0IHRvIGZpbmlzaFxyXG4gICAgaWYgKGV4ZWN1dGluZy5sZW5ndGggPj0gbGltaXQpIHtcclxuICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLWF3YWl0LWluLWxvb3BcclxuICAgICAgYXdhaXQgUHJvbWlzZS5yYWNlKGV4ZWN1dGluZyk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAvLyBXYWl0IGZvciBhbGwgcmVtYWluaW5nIHByb21pc2VzIHRvIGNvbXBsZXRlXHJcbiAgcmV0dXJuIFByb21pc2UuYWxsKHJlc3VsdHMpO1xyXG59XHJcblxyXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBQcm9kdWN0RGV0YWlscyBleHRlbmRzIENvcm5lcnN0b25lUHJvZHVjdERldGFpbHMge1xyXG4gIG1vZGlmaWVyc01vZGFsT3ZlcmxheVRlbXBsYXRlID0gYFxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctbW9kaWZpZXJzTW9kYWwtb3ZlcmxheVwiIGRhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLW92ZXJsYXk+PC9kaXY+XHJcbiAgICBgO1xyXG5cclxuICBtb2RpZmllcnNNb2RhbFRlbXBsYXRlID0gYFxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctbW9kaWZpZXJzTW9kYWxcIiBkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbD5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1tb2RpZmllcnNNb2RhbC1wYW5lbFwiPlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1tb2RpZmllcnNNb2RhbC1oZWFkZXJcIj5cclxuICAgICAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LW1vZGlmaWVyc01vZGFsLWNsb3NlLWJ1dHRvblwiIHR5cGU9XCJidXR0b25cIiB0aXRsZT1cIkNsb3NlXCIgZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtY2xvc2U+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYXJpYS1kZXNjcmlwdGlvbi0taGlkZGVuXCI+Q2xvc2U8L3NwYW4+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaWNvblwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPHN2Zz48dXNlIGhyZWY9XCIjaWNvbi14bWFyay1sYXJnZVwiPjwvdXNlPjwvc3ZnPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICA8L3NwYW4+XHJcbiAgICAgICAgICAgICAgICAgICAgPC9idXR0b24+XHJcbiAgICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1tb2RpZmllcnNNb2RhbC1iYWNrLWJ1dHRvblwiIHR5cGU9XCJidXR0b25cIiB0aXRsZT1cIkJhY2tcIiBkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC1iYWNrPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImFyaWEtZGVzY3JpcHRpb24tLWhpZGRlblwiPkJhY2s8L3NwYW4+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiaWNvblwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgPHN2Zz48dXNlIGhyZWY9XCIjaWNvbi1hcnJvdy1sZWZ0LWxvbmdcIj48L3VzZT48L3N2Zz5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPC9zcGFuPlxyXG4gICAgICAgICAgICAgICAgICAgIDwvYnV0dG9uPlxyXG4gICAgICAgICAgICAgICAgICAgIDxoMiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1tb2RpZmllcnNNb2RhbC1oZWFkZXItdGl0bGVcIj48JSZwcm9kdWN0VGl0bGUlPjwvaDI+XHJcbiAgICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctbW9kaWZpZXJzTW9kYWwtY29udGVudFwiIGRhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLWNvbnRlbnQ+XHJcbiAgICAgICAgICAgICAgICAgICAgPGgzIGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LW1vZGlmaWVyc01vZGFsLXRpdGxlXCIgZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtdGl0bGU+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDwhLS0gY29udGFpbiBjdXJyZW50IHN0ZXAncyB0aXRsZSAtLT5cclxuICAgICAgICAgICAgICAgICAgICA8L2gzPlxyXG4gICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctbW9kaWZpZXJzTW9kYWwtb3B0aW9uc1wiIGRhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLW9wdGlvbnM+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDwhLS0gY29udGFpbnMgbW9kaWZpZXJzIC0tPlxyXG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctbW9kaWZpZXJzTW9kYWwtc3VtbWFyeVwiIGRhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLXN1bW1hcnk+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDwhLS0gY29udGFpbnMgc3VtbWFyeSAtLT5cclxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LW1vZGlmaWVyc01vZGFsLWNvbXBsZXRlXCIgZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtY29tcGxldGU+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDwhLS0gY29udGFpbnMgYWRkIHRvIGNhcnQgYnV0dG9uICYgcXR5IGJveCAtLT5cclxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1tb2RpZmllcnNNb2RhbC1mb290ZXJcIiBkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC1mb290ZXI+XHJcbiAgICAgICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1tb2RpZmllcnNNb2RhbC1jb250aW51ZVwiPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnV0dG9uIGJ1dHRvbi0tcHJpbWFyeVwiIHR5cGU9XCJidXR0b25cIiBkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC1jb250aW51ZT5cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIDwldHh0Q29udGludWUlPlxyXG4gICAgICAgICAgICAgICAgICAgICAgICA8L2J1dHRvbj5cclxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LW1vZGlmaWVyc01vZGFsLWZvb3Rlci1zdWJ0b3RhbFwiIGRhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLWZvb3Rlci1zdWJ0b3RhbD5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPCEtLSBjb250YWlucyBzdWJ0b3RhbCAtLT5cclxuICAgICAgICAgICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1tb2RpZmllcnNNb2RhbC1pbWFnZVwiPlxyXG4gICAgICAgICAgICAgICAgPCUjbWFpbkltYWdlVXJsJT5cclxuICAgICAgICAgICAgICAgICAgICA8aW1nXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHNyYz1cIjwlbWFpbkltYWdlVXJsJT5cIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLXNyY3NldD1cIjwlbWFpbkltYWdlU3Jjc2V0JT5cIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICBkYXRhLXpvb20taW1hZ2U9XCI8JXpvb21JbWFnZVVybCU+XCJcclxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YS1zaXplcz1cImF1dG9cIlxyXG4gICAgICAgICAgICAgICAgICAgICAgICBjbGFzcz1cImxhenlsb2FkXCJcclxuICAgICAgICAgICAgICAgICAgICAgICAgZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtaW1nIC8+XHJcbiAgICAgICAgICAgICAgICA8JS9tYWluSW1hZ2VVcmwlPlxyXG4gICAgICAgICAgICA8L2Rpdj5cclxuICAgICAgICA8L2Rpdj5cclxuICAgIGA7XHJcblxyXG4gIG9wdGlvblRvb2x0aXBUZW1wbGF0ZSA9IGBcclxuICAgICAgICA8ZGl2IGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LW9wdGlvbi10b29sdGlwXCI+XHJcbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LXRvb2x0aXAtdHJpZ2dlclwiIHJvbGU9XCJidXR0b25cIiB0YWJpbmRleD1cIjBcIiBhcmlhLWxhYmVsPVwiTW9yZSBpbmZvcm1hdGlvblwiIHRpdGxlPVwiTW9yZSBpbmZvcm1hdGlvblwiPmk8L3NwYW4+XHJcbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LXRvb2x0aXAtYnViYmxlXCI+PCV0b29sdGlwJT48L3NwYW4+XHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICBgO1xyXG5cclxuICBvcHRpb25WYWx1ZVRvb2x0aXBUZW1wbGF0ZSA9IGBcclxuICAgICAgICA8c3BhbiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy12YWx1ZS10b29sdGlwXCI+XHJcbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LXRvb2x0aXAtdHJpZ2dlclwiIHJvbGU9XCJidXR0b25cIiB0YWJpbmRleD1cIjBcIiBhcmlhLWxhYmVsPVwiTW9yZSBpbmZvcm1hdGlvblwiIHRpdGxlPVwiTW9yZSBpbmZvcm1hdGlvblwiPmk8L3NwYW4+XHJcbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LXRvb2x0aXAtYnViYmxlXCI+PCV0b29sdGlwJT48L3NwYW4+XHJcbiAgICAgICAgPC9zcGFuPlxyXG4gICAgYDtcclxuXHJcbiAgb3B0aW9uVmFsdWVUb29sdGlwSGVhZGluZ1RlbXBsYXRlID0gYFxyXG4gICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctdmFsdWUtdG9vbHRpcC1oZWFkaW5nXCI+PCVoZWFkaW5nJT48L2Rpdj5cclxuICAgIGA7XHJcblxyXG4gIG9wdGlvblByaWNlVGVtcGxhdGUgPSBgXHJcbiAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1vcHRpb24tcHJpY2UtZ3JvdXBcIj5cclxuICAgICAgICAgICAgPCUjcHJlbG9hZGVyJT5cclxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctb3B0aW9uLXByaWNlIF9wcmVsb2FkZXJcIj4uLi48L2Rpdj5cclxuICAgICAgICAgICAgPCUvcHJlbG9hZGVyJT5cclxuICAgICAgICAgICAgPCUjcHJpY2VXaXRoVGF4JT5cclxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctb3B0aW9uLXByaWNlIF93aXRoVGF4XCI+XHJcbiAgICAgICAgICAgICAgICAgICAgPCUjbm9uU2FsZVByaWNlV2l0aFRheCU+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LW9wdGlvbi1wcmljZS1vbGQgX3dpdGhUYXggcHJpY2VcIiBkYXRhLXZhbHVlPVwiPCVub25TYWxlUHJpY2VXaXRoVGF4VmFsdWUlPlwiPjwlbm9uU2FsZVByaWNlV2l0aFRheCU+PC9zcGFuPlxyXG4gICAgICAgICAgICAgICAgICAgIDwlL25vblNhbGVQcmljZVdpdGhUYXglPlxyXG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LW9wdGlvbi1wcmljZS1ub3cgX3dpdGhUYXggcHJpY2VcIiBkYXRhLXZhbHVlPVwiPCVwcmljZVdpdGhUYXhWYWx1ZSU+XCI+PCVwcmljZVdpdGhUYXglPjwvc3Bhbj5cclxuICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICA8JS9wcmljZVdpdGhUYXglPlxyXG4gICAgICAgICAgICA8JSNwcmljZVdpdGhvdXRUYXglPlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1vcHRpb24tcHJpY2UgX3dpdGhvdXRUYXhcIj5cclxuICAgICAgICAgICAgICAgICAgICA8JSNub25TYWxlUHJpY2VXaXRob3V0VGF4JT5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctb3B0aW9uLXByaWNlLW9sZCBfd2l0aG91dFRheCBwcmljZVwiIGRhdGEtdmFsdWU9XCI8JW5vblNhbGVQcmljZVdpdGhvdXRUYXhWYWx1ZSU+XCI+PCVub25TYWxlUHJpY2VXaXRob3V0VGF4JT48L3NwYW4+XHJcbiAgICAgICAgICAgICAgICAgICAgPCUvbm9uU2FsZVByaWNlV2l0aG91dFRheCU+XHJcbiAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctb3B0aW9uLXByaWNlLW5vdyBfd2l0aG91dFRheCBwcmljZVwiIGRhdGEtdmFsdWU9XCI8JXByaWNlV2l0aG91dFRheFZhbHVlJT5cIj48JXByaWNlV2l0aG91dFRheCU+PC9zcGFuPlxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgIDwlL3ByaWNlV2l0aG91dFRheCU+XHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICBgO1xyXG5cclxuICBvcHRpb25QcmljZVBsYWluVGVtcGxhdGUgPSBgXHJcbiAgICAgICAgPCUjcHJpY2VXaXRoVGF4JT5cclxuICAgICAgICAgICAgKDwlcHJpY2VXaXRoVGF4JT4pXHJcbiAgICAgICAgPCUvcHJpY2VXaXRoVGF4JT5cclxuICAgICAgICA8JV5wcmljZVdpdGhUYXglPlxyXG4gICAgICAgICAgICA8JSNwcmljZVdpdGhvdXRUYXglPlxyXG4gICAgICAgICAgICAgICAgKDwlcHJpY2VXaXRob3V0VGF4JT4pXHJcbiAgICAgICAgICAgIDwlL3ByaWNlV2l0aG91dFRheCU+XHJcbiAgICAgICAgPCUvcHJpY2VXaXRoVGF4JT5cclxuICAgIGA7XHJcblxyXG4gIHN1YnRvdGFsVGVtcGxhdGUgPSBgXHJcbiAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1vcHRpb24tc3VidG90YWwtZ3JvdXBcIj5cclxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1vcHRpb24tc3VidG90YWwtZ3JvdXAtbGFiZWxcIj48JXR4dFN1YnRvdGFsJT48L2Rpdj5cclxuICAgICAgICAgICAgPCUjcHJlbG9hZGVyJT5cclxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctb3B0aW9uLXN1YnRvdGFsIF9wcmVsb2FkZXJcIj4uLi48L2Rpdj5cclxuICAgICAgICAgICAgPCUvcHJlbG9hZGVyJT5cclxuICAgICAgICAgICAgPCUjcHJpY2VXaXRoVGF4JT5cclxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctb3B0aW9uLXN1YnRvdGFsIF93aXRoVGF4XCI+XHJcbiAgICAgICAgICAgICAgICAgICAgPCUjbm9uU2FsZVByaWNlV2l0aFRheCU+XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LW9wdGlvbi1zdWJ0b3RhbC1vbGQgX3dpdGhUYXggcHJpY2VcIiBkYXRhLXZhbHVlPVwiPCVub25TYWxlUHJpY2VXaXRoVGF4VmFsdWUlPlwiPjwlbm9uU2FsZVByaWNlV2l0aFRheCU+PC9zcGFuPlxyXG4gICAgICAgICAgICAgICAgICAgIDwlL25vblNhbGVQcmljZVdpdGhUYXglPlxyXG4gICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZXlldmFfX3Byb2R1Y3RWaWV3LW9wdGlvbi1zdWJ0b3RhbC1ub3cgX3dpdGhUYXggcHJpY2VcIiBkYXRhLXZhbHVlPVwiPCVwcmljZVdpdGhUYXhWYWx1ZSU+XCI+PCVwcmljZVdpdGhUYXglPjwvc3Bhbj5cclxuICAgICAgICAgICAgICAgIDwvZGl2PlxyXG4gICAgICAgICAgICA8JS9wcmljZVdpdGhUYXglPlxyXG4gICAgICAgICAgICA8JSNwcmljZVdpdGhvdXRUYXglPlxyXG4gICAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1vcHRpb24tc3VidG90YWwgX3dpdGhvdXRUYXhcIj5cclxuICAgICAgICAgICAgICAgICAgICA8JSNub25TYWxlUHJpY2VXaXRob3V0VGF4JT5cclxuICAgICAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctb3B0aW9uLXN1YnRvdGFsLW9sZCBfd2l0aG91dFRheCBwcmljZVwiIGRhdGEtdmFsdWU9XCI8JW5vblNhbGVQcmljZVdpdGhvdXRUYXhWYWx1ZSU+XCI+PCVub25TYWxlUHJpY2VXaXRob3V0VGF4JT48L3NwYW4+XHJcbiAgICAgICAgICAgICAgICAgICAgPCUvbm9uU2FsZVByaWNlV2l0aG91dFRheCU+XHJcbiAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctb3B0aW9uLXN1YnRvdGFsLW5vdyBfd2l0aG91dFRheCBwcmljZVwiIGRhdGEtdmFsdWU9XCI8JXByaWNlV2l0aG91dFRheFZhbHVlJT5cIj48JXByaWNlV2l0aG91dFRheCU+PC9zcGFuPlxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgIDwlL3ByaWNlV2l0aG91dFRheCU+XHJcbiAgICAgICAgPC9kaXY+XHJcbiAgICBgO1xyXG5cclxuICBzdW1tYXJ5VGVtcGxhdGUgPSBgXHJcbiAgICAgICAgPGRpdiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1zdW1tYXJ5T3B0aW9uc1wiPlxyXG4gICAgICAgICAgICA8JSNvcHRpb25zJT5cclxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctc3VtbWFyeU9wdGlvbnMtb3B0aW9uXCI+XHJcbiAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctc3VtbWFyeU9wdGlvbnMtb3B0aW9uLW5hbWVcIj48JW5hbWUlPjwvc3Bhbj5cclxuICAgICAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImV5ZXZhX19wcm9kdWN0Vmlldy1zdW1tYXJ5T3B0aW9ucy1vcHRpb24tdmFsdWVcIj48JXZhbHVlJT48L3NwYW4+XHJcbiAgICAgICAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJleWV2YV9fcHJvZHVjdFZpZXctc3VtbWFyeU9wdGlvbnMtb3B0aW9uLXByaWNlc1wiPjwlJnByaWNlSHRtbCU+PC9zcGFuPlxyXG4gICAgICAgICAgICAgICAgPC9kaXY+XHJcbiAgICAgICAgICAgIDwlL29wdGlvbnMlPlxyXG4gICAgICAgIDwvZGl2PlxyXG4gICAgYDtcclxuXHJcbiAgc2hvd1ByaWNlRnJlZSA9IGZhbHNlO1xyXG4gIHNob3dQcmljZVplcm8gPSBmYWxzZTtcclxuXHJcbiAgYWRkVG9DYXJ0V3JhcHBlclNlbGVjdG9yID0gXCIuYWRkLXRvLWNhcnQtd3JhcHBlclwiO1xyXG5cclxuICAvKipcclxuICAgKiBDYWNoZSBmb3IgZnVuY3Rpb24gYGZldGNoT3B0aW9uUHJpY2VgXHJcbiAgICogQHR5cGUge09iamVjdDxzdHJpbmcsIHsgcHJpY2VzV2l0aFRheDogeyBiYXNlUHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSwgcHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSwgc2FsZVByaWNlOiB7IHZhbHVlOiBudW1iZXIsIGN1cnJlbmN5Q29kZTogc3RyaW5nIH0gfSwgcHJpY2VzV2l0aG91dFRheDogeyBiYXNlUHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSwgcHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSwgc2FsZVByaWNlOiB7IHZhbHVlOiBudW1iZXIsIGN1cnJlbmN5Q29kZTogc3RyaW5nIH0gfSB9Pn1cclxuICAgKi9cclxuICBmZXRjaE9wdGlvblByaWNlQ2FjaGUgPSB7fTtcclxuXHJcbiAgY29uc29sZSA9IHtcclxuICAgIGxvZzogKC4uLmFyZ3MpID0+IHtcclxuICAgICAgaWYgKERFQlVHX0xPRykge1xyXG4gICAgICAgIGNvbnNvbGUubG9nKC4uLmFyZ3MpO1xyXG4gICAgICB9XHJcbiAgICB9LFxyXG4gIH07XHJcblxyXG4gIGNvbnN0cnVjdG9yKCRzY29wZSwgLi4uYXJncykge1xyXG4gICAgZml4Rm9ybUVsZW1lbnRVbmlxdWVJZHMoJHNjb3BlKTtcclxuXHJcbiAgICBzdXBlcigkc2NvcGUsIC4uLmFyZ3MpO1xyXG5cclxuICAgIGNvbnN0ICRmb3JtID0gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLWNhcnQtaXRlbS1hZGRdXCIpO1xyXG4gICAgY29uc3QgJGNob29zZU9wdGlvbnNCdG4gPSAkZm9ybS5maW5kKFwiW2RhdGEtZXlldmEtcHJvZHVjdC1vcHRpb24tb3Blbl1cIik7XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBAdHlwZSB7bnVtYmVyfVxyXG4gICAgICovXHJcbiAgICB0aGlzLnByb2R1Y3RJZCA9IE51bWJlcigkZm9ybS5maW5kKCdbbmFtZT1cInByb2R1Y3RfaWRcIl0nKS52YWwoKSk7XHJcbiAgICB0aGlzLnJlZnJlc2hQcm9kdWN0TWV0YWRhdGEoJGZvcm0pO1xyXG5cclxuICAgIC8qKlxyXG4gICAgICogRW5hYmxlIG9yIGRpc2FibGUgbW9kaWZpZXJzIG1vZGFsIGZlYXR1cmVcclxuICAgICAqIEB0eXBlIHtib29sZWFufVxyXG4gICAgICovXHJcbiAgICAvLyBlbmFibGUgbW9kaWZpZXJzIG1vZGFsIGlmIG91ciBjaG9vc2Ugb3B0aW9ucyBidXR0b24gYXBwZWFycyBpbiB0aGUgcHJvZHVjdCBkZXRhaWxzXHJcbiAgICB0aGlzLmVuYWJsZU1vZGlmaWVyc01vZGFsID0gJGNob29zZU9wdGlvbnNCdG4ubGVuZ3RoID4gMDtcclxuXHJcbiAgICBpZiAodGhpcy5lbmFibGVNb2RpZmllcnNNb2RhbCkge1xyXG4gICAgICB0aGlzLmNyZWF0ZU1vZGlmaWVyc01vZGFsKCk7XHJcbiAgICB9XHJcblxyXG4gICAgdGhpcy5iaW5kUHJvZHVjdEVkaXRFdmVudHMoKTtcclxuICAgIHRoaXMuYmluZFN0aWNreUFkZFRvQ2FydEV2ZW50cygpO1xyXG4gICAgdGhpcy5iaW5kTW9kYWxEZXN0cm95KCk7XHJcbiAgICB0aGlzLmluaXRPcHRpb25TdGVwcGVyKCk7XHJcbiAgICB0aGlzLnN5bmNQcm9kdWN0Q2FyZFF0eSgpO1xyXG4gICAgdGhpcy5pbml0U2FsZUNvdW50ZG93bigpO1xyXG4gICAgdGhpcy5iaW5kUmVuZXdpbmdEYXRhUGxhblZpc2liaWxpdHkoKTtcclxuICAgIHRoaXMucmVuZGVySW5saW5lT3B0aW9uVG9vbHRpcHMoKTtcclxuICAgIHRoaXMucmVuZGVyU3BlY1Rvb2x0aXBzKCk7XHJcbiAgICB0aGlzLmluaXRJbmxpbmVPcHRpb25QcmljZUhpbnRzKCk7XHJcbiAgICAkKFwiYm9keVwiKS50cmlnZ2VyKFwidXBkYXRlLXdpc2hsaXN0LWJ1dHRvbnNcIiwgW3RoaXMuJHNjb3BlXSk7XHJcbiAgfVxyXG5cclxuICByZWZyZXNoUHJvZHVjdE1ldGFkYXRhKCRmb3JtID0gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLWNhcnQtaXRlbS1hZGRdXCIpLmZpcnN0KCkpIHtcclxuICAgIGNvbnN0IHBhcnNlTWV0YWRhdGEgPSAoc2VsZWN0b3IpID0+IHtcclxuICAgICAgY29uc3QgdGV4dCA9ICRmb3JtLmZpbmQoc2VsZWN0b3IpLmZpcnN0KCkudGV4dCgpO1xyXG5cclxuICAgICAgaWYgKHRleHQpIHtcclxuICAgICAgICB0cnkge1xyXG4gICAgICAgICAgcmV0dXJuIEpTT04ucGFyc2UodGV4dCk7XHJcbiAgICAgICAgfSBjYXRjaCAoZSkge1xyXG4gICAgICAgICAgLy8gSWdub3JlIGludmFsaWQgbWV0YWRhdGEgcGF5bG9hZHMuXHJcbiAgICAgICAgfVxyXG4gICAgICB9XHJcblxyXG4gICAgICByZXR1cm4gW107XHJcbiAgICB9O1xyXG5cclxuICAgIC8qKlxyXG4gICAgICogQHR5cGUge0FycmF5PHtuYW1lOiBzdHJpbmcsIHZhbHVlOiBzdHJpbmd9Pn1cclxuICAgICAqL1xyXG4gICAgdGhpcy5jdXN0b21GaWVsZHMgPSBwYXJzZU1ldGFkYXRhKFwiW2RhdGEtZXlldmEtcHJvZHVjdC1jdXN0b20tZmllbGRzXVwiKTtcclxuXHJcbiAgICAvKipcclxuICAgICAqIEB0eXBlIHtBcnJheTx7XHJcbiAgICAgKiAgIGlkOiBudW1iZXIsXHJcbiAgICAgKiAgIGRpc3BsYXlfbmFtZTogc3RyaW5nLFxyXG4gICAgICogICBzdGF0ZTogJ21vZGlmaWVyJyB8ICd2YXJpYW50X29wdGlvbicsXHJcbiAgICAgKiAgIHBhcnRpYWw6ICdzd2F0Y2gnIHwgJ3NldC1yZWN0YW5nbGUnIHwgJ3NldC1zZWxlY3QnIHwgJ3NldC1yYWRpbydcclxuICAgICAqICAgICB8ICdpbnB1dC10ZXh0JyB8ICdpbnB1dC1udW1iZXJzJyB8ICdpbnB1dC1jaGVja2JveCcgfCAnaW5wdXQtZmlsZSdcclxuICAgICAqICAgICB8ICdkYXRlJyB8ICd0ZXh0YXJlYScgfCAncHJvZHVjdC1saXN0JyxcclxuICAgICAqICAgcmVxdWlyZWQ6IGJvb2xlYW4sXHJcbiAgICAgKiAgIHByZWZpbGw/OiBzdHJpbmcsXHJcbiAgICAgKiAgIHNlbGVjdGVkX2RhdGU/OiB7XHJcbiAgICAgKiAgICAgZGF5OiBzdHJpbmcsXHJcbiAgICAgKiAgICAgbW9udGg6IHN0cmluZyxcclxuICAgICAqICAgICB5ZWFyOiBzdHJpbmdcclxuICAgICAqICAgfSxcclxuICAgICAqICAgY2hlY2tlZD86IGJvb2xlYW4sXHJcbiAgICAgKiAgIG5vVmFsdWU/OiBudW1iZXIsXHJcbiAgICAgKiAgIHZhbHVlPzogbnVtYmVyLFxyXG4gICAgICogICB2YWx1ZXM/OiBBcnJheTx7XHJcbiAgICAgKiAgICAgaWQ6IG51bWJlcixcclxuICAgICAqICAgICBsYWJlbDogc3RyaW5nLFxyXG4gICAgICogICAgIHNlbGVjdGVkOiBib29sZWFuLFxyXG4gICAgICogICAgIGRhdGE6IHN0cmluZyB8IEFycmF5PHN0cmluZz5cclxuICAgICAqICAgfT5cclxuICAgICAqIH0+fVxyXG4gICAgICovXHJcbiAgICB0aGlzLnByb2R1Y3RPcHRpb25zID0gcGFyc2VNZXRhZGF0YShcIltkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uc11cIik7XHJcblxyXG4gICAgdGhpcy5jb25zb2xlLmxvZyhcIlByb2R1Y3REZXRhaWxzLmN1c3RvbUZpZWxkczpcIiwgdGhpcy5jdXN0b21GaWVsZHMpO1xyXG4gICAgdGhpcy5jb25zb2xlLmxvZyhcIlByb2R1Y3REZXRhaWxzLnByb2R1Y3RPcHRpb25zOlwiLCB0aGlzLnByb2R1Y3RPcHRpb25zKTtcclxuICB9XHJcblxyXG4gIGdldCAkdXBkYXRlUHJvZHVjdFdyYXBwZXIoKSB7XHJcbiAgICByZXR1cm4gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLXVwZGF0ZS1wcm9kdWN0LXdyYXBwZXJdXCIpO1xyXG4gIH1cclxuXHJcbiAgZ2V0Vmlld01vZGVsKC4uLmFyZ3MpIHtcclxuICAgIGNvbnN0IG1vZGVsID0gc3VwZXIuZ2V0Vmlld01vZGVsKC4uLmFyZ3MpO1xyXG4gICAgbW9kZWwuJHVwZGF0ZVByb2R1Y3RXcmFwcGVyID0gdGhpcy4kdXBkYXRlUHJvZHVjdFdyYXBwZXI7XHJcbiAgICByZXR1cm4gbW9kZWw7XHJcbiAgfVxyXG5cclxuICB1cGRhdGVEZWZhdWx0QXR0cmlidXRlc0Zvck9PUyhkYXRhKSB7XHJcbiAgICBzdXBlci51cGRhdGVEZWZhdWx0QXR0cmlidXRlc0Zvck9PUyhkYXRhKTtcclxuICAgIGNvbnN0ICRidG4gPSB0aGlzLiR1cGRhdGVQcm9kdWN0V3JhcHBlci5maW5kKFwiaW5wdXQsIGJ1dHRvblwiKTtcclxuICAgIGlmICghZGF0YS5wdXJjaGFzYWJsZSB8fCAhZGF0YS5pbnN0b2NrKSB7XHJcbiAgICAgICRidG4ucHJvcChcImRpc2FibGVkXCIsIHRydWUpO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgJGJ0bi5wcm9wKFwiZGlzYWJsZWRcIiwgZmFsc2UpO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogT3ZlcnJpZGUgdGhlIG1ldGhvZCB0byBzdXBwb3J0IGVkaXQgcHJvZHVjdCBpbiBjYXJ0XHJcbiAgICogQHBhcmFtIHtFdmVudH0gZXZlbnRcclxuICAgKiBAcGFyYW0ge0hUTUxGb3JtRWxlbWVudH0gZm9ybVxyXG4gICAqL1xyXG4gIGFkZFByb2R1Y3RUb0NhcnQoZXZlbnQsIGZvcm0pIHtcclxuICAgIGlmIChldmVudC5lZGl0UHJvZHVjdEluQ2FydCkge1xyXG4gICAgICAkKGZvcm0pLmZpbmQoJ2lucHV0W25hbWU9XCJhY3Rpb25cIl0nKS52YWwoXCJFZGl0UHJvZHVjdEZpZWxkc0luQ2FydFwiKTtcclxuICAgICAgdGhpcy5lZGl0UHJvZHVjdFRvQ2FydChldmVudCwgZm9ybSk7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICAkKGZvcm0pLmZpbmQoJ2lucHV0W25hbWU9XCJhY3Rpb25cIl0nKS52YWwoXCJhZGRcIik7XHJcbiAgICAgIHN1cGVyLmFkZFByb2R1Y3RUb0NhcnQoZXZlbnQsIGZvcm0pO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogRWRpdCBwcm9kdWN0IGluIGNhcnQuXHJcbiAgICogQWxtb3N0IGNsb25lIGZyb20gYWRkUHJvZHVjdFRvQ2FydCBtZXRob2QgZnJvbSB0aGUgcGFyZW50IGNsYXNzLlxyXG4gICAqIEBwYXJhbSB7RXZlbnR9IGV2ZW50XHJcbiAgICogQHBhcmFtIHtIVE1MRm9ybUVsZW1lbnR9IGZvcm1cclxuICAgKiBAcmV0dXJucyB7dm9pZH1cclxuICAgKi9cclxuICBhc3luYyBlZGl0UHJvZHVjdFRvQ2FydChldmVudCwgZm9ybSkge1xyXG4gICAgY29uc3QgJHNhdmVCdG4gPSAkKFwiW2RhdGEtdXBkYXRlLXByb2R1Y3Qtd3JhcHBlcl1cIiwgJChldmVudC50YXJnZXQpKS5maW5kKFwiaW5wdXQsIGJ1dHRvblwiKTtcclxuICAgIGNvbnN0IG9yaWdpbmFsQnRuVmFsID0gJHNhdmVCdG4udmFsKCk7XHJcbiAgICBjb25zdCB3YWl0TWVzc2FnZSA9ICRzYXZlQnRuLmRhdGEoXCJ3YWl0TWVzc2FnZVwiKTtcclxuXHJcbiAgICAvLyBEbyBub3QgZG8gQUpBWCBpZiBicm93c2VyIGRvZXNuJ3Qgc3VwcG9ydCBGb3JtRGF0YVxyXG4gICAgaWYgKHdpbmRvdy5Gb3JtRGF0YSA9PT0gdW5kZWZpbmVkKSB7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBmb3JtRGF0YSA9IG5ldyBGb3JtRGF0YShmb3JtKTtcclxuXHJcbiAgICAvLyBQcmV2ZW50IGRlZmF1bHRcclxuICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XHJcblxyXG4gICAgJHNhdmVCdG4udmFsKHdhaXRNZXNzYWdlKS5wcm9wKFwiZGlzYWJsZWRcIiwgdHJ1ZSk7XHJcblxyXG4gICAgdGhpcy4kb3ZlcmxheS5zaG93KCk7XHJcblxyXG4gICAgdGhpcy5zZXRMaXZlUmVnaW9uQXR0cmlidXRlcygkc2F2ZUJ0bi5uZXh0KCksIFwic3RhdHVzXCIsIFwicG9saXRlXCIpO1xyXG5cclxuICAgIGNvbnN0IHN1Y2Nlc3MgPSAocmVzcG9uc2UpID0+IHtcclxuICAgICAgJHNhdmVCdG4udmFsKG9yaWdpbmFsQnRuVmFsKS5wcm9wKFwiZGlzYWJsZWRcIiwgZmFsc2UpO1xyXG5cclxuICAgICAgdGhpcy4kb3ZlcmxheS5oaWRlKCk7XHJcblxyXG4gICAgICBpZiAodHlwZW9mIHRoaXMuY29udGV4dC5lZGl0UHJvZHVjdENhbGxiYWNrID09PSBcImZ1bmN0aW9uXCIpIHtcclxuICAgICAgICB0aGlzLmNvbnRleHQuZWRpdFByb2R1Y3RDYWxsYmFjayhyZXNwb25zZSk7XHJcbiAgICAgIH1cclxuICAgIH07XHJcblxyXG4gICAgY29uc3QgZmFpbHVyZSA9IChlcnJvclRleHQpID0+IHtcclxuICAgICAgLy8gU3RyaXAgdGhlIEhUTUwgZnJvbSB0aGUgZXJyb3IgbWVzc2FnZVxyXG4gICAgICBjb25zdCB0bXAgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiRElWXCIpO1xyXG4gICAgICB0bXAuaW5uZXJIVE1MID0gZXJyb3JUZXh0O1xyXG5cclxuICAgICAgaWYgKCF0aGlzLmNoZWNrSXNRdWlja1ZpZXdDaGlsZCgkc2F2ZUJ0bikpIHtcclxuICAgICAgICBhbGVydE1vZGFsKCkuJHByZU1vZGFsRm9jdXNlZEVsID0gJHNhdmVCdG47XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIHJldHVybiBzaG93QWxlcnRNb2RhbCh0bXAudGV4dENvbnRlbnQgfHwgdG1wLmlubmVyVGV4dCk7XHJcbiAgICB9O1xyXG5cclxuICAgIGlmICh0aGlzLmNvbnRleHQuZWRpdFByb2R1Y3RRdWFudGl0eSkge1xyXG4gICAgICBjb25zdCBpdGVtSWQgPSBmb3JtRGF0YS5nZXQoXCJpdGVtX2lkXCIpO1xyXG4gICAgICBjb25zdCBuZXdRdHkgPSBmb3JtRGF0YS5nZXQoXCJxdHlbXVwiKTtcclxuXHJcbiAgICAgIHRyeSB7XHJcbiAgICAgICAgYXdhaXQgdGhpcy51cGRhdGVDYXJ0SXRlbVF1YW50aXR5KGl0ZW1JZCwgbmV3UXR5KTtcclxuICAgICAgfSBjYXRjaCAoZXJyb3IpIHtcclxuICAgICAgICByZXR1cm4gZmFpbHVyZShlcnJvcik7XHJcbiAgICAgIH1cclxuICAgIH1cclxuXHJcbiAgICBhd2FpdCAkLmFqYXgoe1xyXG4gICAgICB0eXBlOiBcIlBPU1RcIixcclxuICAgICAgdXJsOiBmb3JtLmdldEF0dHJpYnV0ZShcImFjdGlvblwiKSxcclxuICAgICAgZGF0YTogZm9ybURhdGEsXHJcbiAgICAgIHByb2Nlc3NEYXRhOiBmYWxzZSxcclxuICAgICAgY29udGVudFR5cGU6IGZhbHNlLFxyXG4gICAgfSlcclxuICAgICAgLmRvbmUoKHJlc3BvbnNlKSA9PiBzdWNjZXNzKHJlc3BvbnNlKSlcclxuICAgICAgLmZhaWwoKF94aHIsIF9zdGF0dXMsIGVycm9yKSA9PiBmYWlsdXJlKGVycm9yKSk7XHJcbiAgfVxyXG5cclxuICB1cGRhdGVDYXJ0SXRlbVF1YW50aXR5KGl0ZW1JZCwgbmV3UXR5KSB7XHJcbiAgICByZXR1cm4gbmV3IFByb21pc2UoKHJlc29sdmUsIHJlamVjdCkgPT4ge1xyXG4gICAgICB1dGlscy5hcGkuY2FydC5pdGVtVXBkYXRlKGl0ZW1JZCwgbmV3UXR5LCAoZXJyLCByZXNwb25zZSkgPT4ge1xyXG4gICAgICAgIGlmIChlcnIpIHtcclxuICAgICAgICAgIHJldHVybiByZWplY3QoZXJyKTtcclxuICAgICAgICB9XHJcbiAgICAgICAgaWYgKHJlc3BvbnNlPy5kYXRhPy5zdGF0dXMgIT09IFwic3VjY2VlZFwiKSB7XHJcbiAgICAgICAgICByZWplY3QocmVzcG9uc2UuZGF0YS5lcnJvcnMuam9pbihcIlxcblwiKSk7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgIHJlc29sdmUocmVzcG9uc2UpO1xyXG4gICAgICAgIH1cclxuICAgICAgfSk7XHJcbiAgICB9KTtcclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIFdoZW4gY2xpY2sgb24gdGhlIEFkZCBOZXcgdG8gQ2FydCBidXR0b24sIHRyaWdnZXIgdGhlIGZvcm0gc3VibWl0IGV2ZW50IHdpdGggYGFkZE5ld1RvQ2FydGAgZmxhZ1xyXG4gICAqIHNvIHRoYXQgbmV3IHByb2R1Y3QgaXMgYWx3YXlzIGFkZGVkIHRvIGNhcnQgcmVnYXJkbGVzcyBvZiBlZGl0IHByb2R1Y3QgaW4gY2FydCBvciBub3RcclxuICAgKi9cclxuICBiaW5kUHJvZHVjdEVkaXRFdmVudHMoKSB7XHJcbiAgICBjb25zdCBzdWJtaXRFdmVudCA9ICQuRXZlbnQoXCJzdWJtaXRcIiwgeyBlZGl0UHJvZHVjdEluQ2FydDogdHJ1ZSB9KTtcclxuICAgIGNvbnN0ICRmb3JtID0gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLWNhcnQtaXRlbS1hZGRdXCIpO1xyXG5cclxuICAgIHRoaXMuJHVwZGF0ZVByb2R1Y3RXcmFwcGVyLmZpbmQoXCJpbnB1dCwgYnV0dG9uXCIpLm9uKFwiY2xpY2tcIiwgKGV2ZW50KSA9PiB7XHJcbiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICAgICRmb3JtLnRyaWdnZXIoc3VibWl0RXZlbnQpO1xyXG4gICAgfSk7XHJcbiAgfVxyXG5cclxuICBiaW5kU3RpY2t5QWRkVG9DYXJ0RXZlbnRzKCkge1xyXG4gICAgY29uc3QgaGFuZGxlU3RpY2t5QWRkVG9DYXJ0Q2xpY2sgPSAoZXZlbnQpID0+IHtcclxuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuXHJcbiAgICAgIGNvbnN0ICRidXR0b24gPSAkKGV2ZW50LmN1cnJlbnRUYXJnZXQpO1xyXG4gICAgICBpZiAoJGJ1dHRvbi5wcm9wKFwiZGlzYWJsZWRcIikgfHwgJGJ1dHRvbi5hdHRyKFwiYXJpYS1kaXNhYmxlZFwiKSA9PT0gXCJ0cnVlXCIpIHtcclxuICAgICAgICByZXR1cm47XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGNvbnN0ICRmb3JtID0gdGhpcy4kc2NvcGUuZmluZChcImZvcm1bZGF0YS1jYXJ0LWl0ZW0tYWRkXVwiKS5maXJzdCgpO1xyXG4gICAgICBpZiAoISRmb3JtLmxlbmd0aCkge1xyXG4gICAgICAgIHJldHVybjtcclxuICAgICAgfVxyXG5cclxuICAgICAgY29uc3QgJHN0aWNreVF0eSA9ICRidXR0b24uc2libGluZ3MoXCIucHJvZHVjdFZpZXctc3RpY2t5LWFkZC10by1jYXJ0XCIpLmZpbmQoJy5tb2JpbGUtaW5jcmVtZW50IGlucHV0W25hbWU9XCJxdHlbXVwiXScpLmZpcnN0KCk7XHJcbiAgICAgIGNvbnN0ICRmb3JtUXR5ID0gJGZvcm0uZmluZCgnW2RhdGEtcXVhbnRpdHktY2hhbmdlXSBpbnB1dFtuYW1lPVwicXR5W11cIl0nKS5maXJzdCgpO1xyXG5cclxuICAgICAgaWYgKCRzdGlja3lRdHkubGVuZ3RoICYmICRmb3JtUXR5Lmxlbmd0aCAmJiAkZm9ybVF0eS52YWwoKSAhPT0gJHN0aWNreVF0eS52YWwoKSkge1xyXG4gICAgICAgICRmb3JtUXR5LnZhbCgkc3RpY2t5UXR5LnZhbCgpKS50cmlnZ2VyKFwiY2hhbmdlXCIpO1xyXG4gICAgICB9XHJcblxyXG4gICAgICBjb25zdCBmb3JtID0gJGZvcm1bMF07XHJcblxyXG4gICAgICBpZiAoZm9ybSAmJiAhZm9ybS5jaGVja1ZhbGlkaXR5KCkpIHtcclxuICAgICAgICBjb25zdCBpbnZhbGlkRmllbGQgPSBmb3JtLnF1ZXJ5U2VsZWN0b3IoXCI6aW52YWxpZFwiKTtcclxuXHJcbiAgICAgICAgaWYgKGludmFsaWRGaWVsZD8uc2Nyb2xsSW50b1ZpZXcpIHtcclxuICAgICAgICAgIGludmFsaWRGaWVsZC5zY3JvbGxJbnRvVmlldyh7IGJlaGF2aW9yOiBcInNtb290aFwiLCBibG9jazogXCJjZW50ZXJcIiB9KTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmIChpbnZhbGlkRmllbGQ/LmZvY3VzKSB7XHJcbiAgICAgICAgICBpbnZhbGlkRmllbGQuZm9jdXMoKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICh0eXBlb2YgZm9ybS5yZXBvcnRWYWxpZGl0eSA9PT0gXCJmdW5jdGlvblwiKSB7XHJcbiAgICAgICAgICBmb3JtLnJlcG9ydFZhbGlkaXR5KCk7XHJcbiAgICAgICAgfSBlbHNlIGlmIChpbnZhbGlkRmllbGQ/LnJlcG9ydFZhbGlkaXR5KSB7XHJcbiAgICAgICAgICBpbnZhbGlkRmllbGQucmVwb3J0VmFsaWRpdHkoKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIHJldHVybjtcclxuICAgICAgfVxyXG5cclxuICAgICAgJGZvcm0udHJpZ2dlcihcInN1Ym1pdFwiKTtcclxuICAgIH07XHJcblxyXG4gICAgdGhpcy4kc2NvcGUuZmluZChcIiNzdGlja3ktYWRkLXRvLWNhcnRcIikub2ZmKFwiY2xpY2suZXlldmFTdGlja3lBZGRUb0NhcnRcIikub24oXCJjbGljay5leWV2YVN0aWNreUFkZFRvQ2FydFwiLCBoYW5kbGVTdGlja3lBZGRUb0NhcnRDbGljayk7XHJcbiAgfVxyXG5cclxuICBiaW5kTW9kYWxEZXN0cm95KCkge1xyXG4gICAgLy8gZGVzdHJveSB0aGUgaW1hZ2UgZ2FsbGVyeSBtb2RhbCB3aGVuIHF1aWNrLXZpZXcgbW9kYWwgaXMgY2xvc2VkXHJcbiAgICAvLyB0byBwcmV2ZW50IG1lbW9yeSBsZWFrXHJcbiAgICB0aGlzLiRzY29wZS5jbG9zZXN0KFwiLm1vZGFsXCIpLm9uZShNb2RhbEV2ZW50cy5jbG9zZWQsICgpID0+IHtcclxuICAgICAgdGhpcy5pbWFnZUdhbGxlcnkuaW1hZ2VHYWxsZXJ5TW9kYWwuZGVzdHJveU1vZGFsKCk7XHJcbiAgICB9KTtcclxuICB9XHJcblxyXG4gIGluaXRPcHRpb25TdGVwcGVyKCkge1xyXG4gICAgdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLXByb2R1Y3Qtb3B0aW9uLXN0ZXBwZXJdXCIpLmVhY2goKF9pLCBmb3JtRmllbGRFbCkgPT4ge1xyXG4gICAgICBjb25zdCAkZm9ybUZpZWxkID0gJChmb3JtRmllbGRFbCk7XHJcbiAgICAgIGNvbnN0ICRkZWMgPSAkZm9ybUZpZWxkLmZpbmQoJ1tkYXRhLWFjdGlvbj1cImRlY1wiXScpO1xyXG4gICAgICBjb25zdCAkaW5jID0gJGZvcm1GaWVsZC5maW5kKCdbZGF0YS1hY3Rpb249XCJpbmNcIl0nKTtcclxuICAgICAgY29uc3QgJGNoZWNrID0gJGZvcm1GaWVsZC5maW5kKCdbZGF0YS1hY3Rpb249XCJjaGVja1wiXScpO1xyXG5cclxuICAgICAgY29uc3QgaW5pdCA9ICgpID0+IHtcclxuICAgICAgICAkZm9ybUZpZWxkLmZpbmQoXCIuZm9ybS1yYWRpb1wiKS5hZGRDbGFzcyhcIl9jaGVja2luZ1wiKTtcclxuXHJcbiAgICAgICAgY29uc3QgJHJhZGlvcyA9ICRmb3JtRmllbGQuZmluZChcIi5mb3JtLXJhZGlvOnZpc2libGVcIik7XHJcbiAgICAgICAgY29uc3QgJGNoZWNrZWQgPSAkcmFkaW9zLmZpbHRlcihcIjpjaGVja2VkXCIpO1xyXG4gICAgICAgIGNvbnN0ICRmaXJzdCA9ICRyYWRpb3MuZmlyc3QoKTtcclxuXHJcbiAgICAgICAgaWYgKCRjaGVja2VkLmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgIGNvbnN0IGkgPSAkcmFkaW9zLmluZGV4KCRjaGVja2VkKTtcclxuICAgICAgICAgICRkZWMucHJvcChcImRpc2FibGVkXCIsIGkgPT09IDApO1xyXG4gICAgICAgICAgJGluYy5wcm9wKFwiZGlzYWJsZWRcIiwgaSA9PT0gJHJhZGlvcy5sZW5ndGggLSAxKTtcclxuICAgICAgICAgICRjaGVjay5hZGRDbGFzcyhcIl9jaGVja2VkXCIpO1xyXG4gICAgICAgIH0gZWxzZSBpZiAoJGZpcnN0Lmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgICRkZWMucHJvcChcImRpc2FibGVkXCIsIHRydWUpO1xyXG4gICAgICAgICAgJGluYy5wcm9wKFwiZGlzYWJsZWRcIiwgZmFsc2UpO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgJGZvcm1GaWVsZC5maW5kKFwiLmZvcm0tcmFkaW9cIikucmVtb3ZlQ2xhc3MoXCJfY2hlY2tpbmdcIik7XHJcbiAgICAgIH07XHJcblxyXG4gICAgICBpbml0KCk7XHJcblxyXG4gICAgICBjb25zdCBzZWxlY3QgPSAoaW5jKSA9PiB7XHJcbiAgICAgICAgJGZvcm1GaWVsZC5maW5kKFwiLmZvcm0tcmFkaW9cIikuYWRkQ2xhc3MoXCJfY2hlY2tpbmdcIik7XHJcblxyXG4gICAgICAgIGNvbnN0ICRyYWRpb3MgPSAkZm9ybUZpZWxkLmZpbmQoXCIuZm9ybS1yYWRpbzp2aXNpYmxlXCIpO1xyXG4gICAgICAgIGNvbnN0ICRjaGVja2VkID0gJHJhZGlvcy5maWx0ZXIoXCI6Y2hlY2tlZFwiKTtcclxuICAgICAgICBjb25zdCAkZmlyc3QgPSAkcmFkaW9zLmZpcnN0KCk7XHJcblxyXG4gICAgICAgIGlmICgkY2hlY2tlZC5sZW5ndGggPiAwKSB7XHJcbiAgICAgICAgICAvLyBmb3VuZCBjaGVja2VkIHJhZGlvXHJcbiAgICAgICAgICBjb25zdCBpID0gJHJhZGlvcy5pbmRleCgkY2hlY2tlZCk7XHJcbiAgICAgICAgICBpZiAoaW5jKSB7XHJcbiAgICAgICAgICAgIC8vIHNlbGVjdCB0aGUgbmV4dCByYWRpb1xyXG4gICAgICAgICAgICBpZiAoaSA8ICRyYWRpb3MubGVuZ3RoIC0gMSkge1xyXG4gICAgICAgICAgICAgICRyYWRpb3NcclxuICAgICAgICAgICAgICAgIC5lcShpICsgMSlcclxuICAgICAgICAgICAgICAgIC5wcm9wKFwiY2hlY2tlZFwiLCB0cnVlKVxyXG4gICAgICAgICAgICAgICAgLnRyaWdnZXIoXCJjaGFuZ2VcIik7XHJcbiAgICAgICAgICAgICAgJGRlYy5wcm9wKFwiZGlzYWJsZWRcIiwgZmFsc2UpO1xyXG4gICAgICAgICAgICAgICRpbmMucHJvcChcImRpc2FibGVkXCIsIGkgKyAxID09PSAkcmFkaW9zLmxlbmd0aCAtIDEpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICB9IGVsc2UgaWYgKGkgPiAwKSB7XHJcbiAgICAgICAgICAgIC8vIHNlbGVjdCB0aGUgcHJldmlvdXMgcmFkaW9cclxuICAgICAgICAgICAgJHJhZGlvc1xyXG4gICAgICAgICAgICAgIC5lcShpIC0gMSlcclxuICAgICAgICAgICAgICAucHJvcChcImNoZWNrZWRcIiwgdHJ1ZSlcclxuICAgICAgICAgICAgICAudHJpZ2dlcihcImNoYW5nZVwiKTtcclxuICAgICAgICAgICAgJGluYy5wcm9wKFwiZGlzYWJsZWRcIiwgZmFsc2UpO1xyXG4gICAgICAgICAgICAkZGVjLnByb3AoXCJkaXNhYmxlZFwiLCBpIC0gMSA9PT0gMCk7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgICAkY2hlY2suYWRkQ2xhc3MoXCJfY2hlY2tlZFwiKTtcclxuICAgICAgICB9IGVsc2UgaWYgKCRmaXJzdC5sZW5ndGggPiAwKSB7XHJcbiAgICAgICAgICAvLyBubyBjaGVja2VkIHJhZGlvLCBhbmQgZm91bmQgdGhlIGZpcnN0IHJhZGlvXHJcbiAgICAgICAgICBpZiAoaW5jICYmICRmaXJzdC5maWx0ZXIoJ1t2YWx1ZT1cIlwiXSwgW3ZhbHVlPVwiMFwiXScpLmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgICAgLy8gaWYgKyBhbmQgZmlyc3Qgb3B0aW9uIGlzICdub25lJywgaWdub3JlIHRoZSBub25lIG9wdGlvbiwgc2VsZWN0IHRoZSBmaXJzdCB2YWx1ZWQgb3B0aW9uXHJcbiAgICAgICAgICAgICRyYWRpb3Mubm90KCRmaXJzdCkuZmlyc3QoKS5wcm9wKFwiY2hlY2tlZFwiLCB0cnVlKS50cmlnZ2VyKFwiY2hhbmdlXCIpO1xyXG4gICAgICAgICAgICAkZGVjLnByb3AoXCJkaXNhYmxlZFwiLCBmYWxzZSk7XHJcbiAgICAgICAgICAgICRpbmMucHJvcChcImRpc2FibGVkXCIsICRyYWRpb3MubGVuZ3RoID09PSAyKTtcclxuICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgIC8vIGVsc2UsIHNlbGVjdCB0aGUgZmlyc3QgcmFkaW9cclxuICAgICAgICAgICAgJGZpcnN0LnByb3AoXCJjaGVja2VkXCIsIHRydWUpLnRyaWdnZXIoXCJjaGFuZ2VcIik7XHJcbiAgICAgICAgICAgICRkZWMucHJvcChcImRpc2FibGVkXCIsIHRydWUpO1xyXG4gICAgICAgICAgICAkaW5jLnByb3AoXCJkaXNhYmxlZFwiLCAkcmFkaW9zLmxlbmd0aCA9PT0gMSk7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgICAkY2hlY2suYWRkQ2xhc3MoXCJfY2hlY2tlZFwiKTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIC8vIGlmIHRoZSBjaGVja2VkIHJhZGlvIGlzICdub25lJyB0aGVuIHVuY2hlY2sgdGhlIGNoZWNrIGJ1dHRvblxyXG4gICAgICAgIGlmICgkZm9ybUZpZWxkLmZpbmQoXCIuZm9ybS1yYWRpbzpjaGVja2VkXCIpLmZpbHRlcignW3ZhbHVlPVwiXCJdLCBbdmFsdWU9XCIwXCJdJykubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgJGNoZWNrLnJlbW92ZUNsYXNzKFwiX2NoZWNrZWRcIik7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAkZm9ybUZpZWxkLmZpbmQoXCIuZm9ybS1yYWRpb1wiKS5yZW1vdmVDbGFzcyhcIl9jaGVja2luZ1wiKTtcclxuICAgICAgfTtcclxuXHJcbiAgICAgICRkZWMub24oXCJjbGlja1wiLCAoZXZlbnQpID0+IHtcclxuICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xyXG4gICAgICAgIHNlbGVjdChmYWxzZSk7XHJcbiAgICAgIH0pO1xyXG5cclxuICAgICAgJGluYy5vbihcImNsaWNrXCIsIChldmVudCkgPT4ge1xyXG4gICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICAgICAgc2VsZWN0KHRydWUpO1xyXG4gICAgICB9KTtcclxuXHJcbiAgICAgICRjaGVjay5vbihcImNsaWNrXCIsIChldmVudCkgPT4ge1xyXG4gICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICAgICAgaWYgKCRjaGVjay5oYXNDbGFzcyhcIl9jaGVja2VkXCIpKSB7XHJcbiAgICAgICAgICAvLyB1bmNoZWNrIHRoZSBjaGVja2VkIHJhZGlvIGFuZCBzZWxlY3QgdGhlICdub25lJyByYWRpb1xyXG4gICAgICAgICAgY29uc3QgJHVuY2hlY2sgPSAkZm9ybUZpZWxkLmZpbmQoXCIuZm9ybS1yYWRpbzpjaGVja2VkXCIpLnByb3AoXCJjaGVja2VkXCIsIGZhbHNlKTtcclxuICAgICAgICAgIGNvbnN0ICRub25lID0gJGZvcm1GaWVsZC5maW5kKFwiLmZvcm0tcmFkaW9cIikuZmlsdGVyKCdbdmFsdWU9XCJcIl0sIFt2YWx1ZT1cIjBcIl0nKS5wcm9wKFwiY2hlY2tlZFwiLCB0cnVlKTtcclxuICAgICAgICAgIGlmICgkbm9uZS5sZW5ndGggPiAwKSAkbm9uZS50cmlnZ2VyKFwiY2hhbmdlXCIpO1xyXG4gICAgICAgICAgZWxzZSBpZiAoJHVuY2hlY2subGVuZ3RoKSAkdW5jaGVjay50cmlnZ2VyKFwiY2hhbmdlXCIpO1xyXG4gICAgICAgICAgJGNoZWNrLnJlbW92ZUNsYXNzKFwiX2NoZWNrZWRcIik7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgIHNlbGVjdCh0cnVlKTtcclxuICAgICAgICB9XHJcbiAgICAgIH0pO1xyXG4gICAgfSk7XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBTeW5jIHByb2R1Y3QgcXVhbnRpdHkgd2l0aCBxdHkgb2YgdGhlIGNvcnJlc3BvbmRpbmcgcHJvZHVjdCBjYXJkXHJcbiAgICovXHJcbiAgc3luY1Byb2R1Y3RDYXJkUXR5KCkge1xyXG4gICAgaWYgKHRoaXMuY29udGV4dC5lZGl0UHJvZHVjdFF1YW50aXR5KSByZXR1cm47IC8vIHN0b3AgaWYgZWRpdCBwcm9kdWN0IGluIGNhcnRcclxuXHJcbiAgICBjb25zdCBjYXJkUXR5ID0gJChgW2RhdGEtY2FyZC1xdWFudGl0eS1jaGFuZ2VdIGlucHV0W25hbWU9XCJxdHlfJHt0aGlzLnByb2R1Y3RJZH1cIl1gKS52YWwoKTtcclxuICAgIGlmICghY2FyZFF0eSkgcmV0dXJuO1xyXG5cclxuICAgIGNvbnN0ICRxdHkgPSB0aGlzLiRzY29wZS5maW5kKCdbZGF0YS1xdWFudGl0eS1jaGFuZ2VdIGlucHV0W25hbWU9XCJxdHlbXVwiXScpO1xyXG4gICAgY29uc3QgcXR5ID0gJHF0eS52YWwoKTtcclxuICAgIGlmICgkcXR5Lmxlbmd0aCA+IDAgJiYgcXR5ICE9PSBjYXJkUXR5KSB7XHJcbiAgICAgICRxdHkudmFsKGNhcmRRdHkpLnRyaWdnZXIoXCJjaGFuZ2VcIik7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICBpbml0U2FsZUNvdW50ZG93bigpIHtcclxuICAgIGNvbnN0IHsgdHh0U2FsZUNvdW50ZG93bkpTT04gfSA9IHRoaXMuY29udGV4dDtcclxuICAgIGNvbnN0ICRlbCA9IHRoaXMuJHNjb3BlLmZpbmQoXCJbZGF0YS1zYWxlLWNvdW50ZG93bi1kYXRlXVwiKTtcclxuICAgICRlbC5kYXRhKFwic2FsZUNvdW50ZG93blRyYW5zbGF0aW9uc1wiLCB7IGVuZF9pbjogJGVsLmRhdGEoXCJzYWxlQ291bnRkb3duTGFiZWxcIikgfSk7XHJcblxyXG4gICAgU2FsZUNvdW50ZG93bi5jb25maWd1cmUoeyB0eHRTYWxlQ291bnRkb3duSlNPTiB9KTtcclxuICAgIFNhbGVDb3VudGRvd24uYWRkKCRlbCk7XHJcbiAgfVxyXG5cclxuICBiaW5kUmVuZXdpbmdEYXRhUGxhblZpc2liaWxpdHkoKSB7XHJcbiAgICB0aGlzLiRzY29wZS5vZmYoXCJjaGFuZ2UuZXlldmFSZW5ld2luZ0RhdGFQbGFuXCIsICdbbmFtZT1cImF0dHJpYnV0ZVsxMzMwM11cIl0nKTtcclxuICAgIHRoaXMuJHNjb3BlLm9uKFwiY2hhbmdlLmV5ZXZhUmVuZXdpbmdEYXRhUGxhblwiLCAnW25hbWU9XCJhdHRyaWJ1dGVbMTMzMDNdXCJdJywgKCkgPT4ge1xyXG4gICAgICB0aGlzLnRvZ2dsZVJlbmV3aW5nRGF0YVBsYW5GaWVsZHMoKTtcclxuICAgIH0pO1xyXG5cclxuICAgIHRoaXMudG9nZ2xlUmVuZXdpbmdEYXRhUGxhbkZpZWxkcygpO1xyXG4gIH1cclxuXHJcbiAgdG9nZ2xlUmVuZXdpbmdEYXRhUGxhbkZpZWxkcygpIHtcclxuICAgIGNvbnN0ICRmb3JtID0gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLWNhcnQtaXRlbS1hZGRdXCIpLmZpcnN0KCk7XHJcbiAgICBjb25zdCAkcHJvZHVjdE9wdGlvbnNFbCA9ICRmb3JtLmZpbmQoXCJbZGF0YS1wcm9kdWN0LW9wdGlvbi1jaGFuZ2VdXCIpLmZpcnN0KCk7XHJcblxyXG4gICAgaWYgKCRwcm9kdWN0T3B0aW9uc0VsLmxlbmd0aCA9PT0gMCkge1xyXG4gICAgICByZXR1cm47XHJcbiAgICB9XHJcblxyXG4gICAgY29uc3QgJHJlbmV3aW5nUmFkaW8gPSAkcHJvZHVjdE9wdGlvbnNFbC5maW5kKCdbbmFtZT1cImF0dHJpYnV0ZVsxMzMwM11cIl1bdmFsdWU9XCIxNjk4XCJdJykuZmlyc3QoKTtcclxuXHJcbiAgICBpZiAoJHJlbmV3aW5nUmFkaW8ubGVuZ3RoID09PSAwKSB7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBzaG91bGRIaWRlRmllbGRzID0gJHJlbmV3aW5nUmFkaW8uaXMoXCI6Y2hlY2tlZFwiKTtcclxuICAgIGNvbnN0IGZpZWxkSWRzID0gWzEzMzA0LCAxMzMwNSwgMTMzMDZdO1xyXG5cclxuICAgIGZpZWxkSWRzLmZvckVhY2goKGZpZWxkSWQpID0+IHtcclxuICAgICAgY29uc3QgJGZpZWxkID0gJHByb2R1Y3RPcHRpb25zRWwuZmluZChgW2RhdGEtcHJvZHVjdC1hdHRyaWJ1dGUtaWQ9XCIke2ZpZWxkSWR9XCJdYCkuZmlyc3QoKTtcclxuICAgICAgaWYgKCRmaWVsZC5sZW5ndGggPT09IDApIHtcclxuICAgICAgICByZXR1cm47XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGlmIChzaG91bGRIaWRlRmllbGRzKSB7XHJcbiAgICAgICAgdGhpcy5kaXNhYmxlSGlkZGVuTW9kaWZpZXJGaWVsZCgkZmllbGQpO1xyXG4gICAgICAgICRmaWVsZC5jc3MoXCJkaXNwbGF5XCIsIFwibm9uZVwiKS5hdHRyKFwiYXJpYS1oaWRkZW5cIiwgXCJ0cnVlXCIpLnJlbW92ZUNsYXNzKFwiZm9ybS1maWVsZC0tZXJyb3JcIik7XHJcbiAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgdGhpcy5lbmFibGVTaG93bk1vZGlmaWVyRmllbGQoJGZpZWxkKTtcclxuICAgICAgICAkZmllbGQuY3NzKFwiZGlzcGxheVwiLCBcIlwiKS5hdHRyKFwiYXJpYS1oaWRkZW5cIiwgXCJmYWxzZVwiKTtcclxuICAgICAgfVxyXG4gICAgfSk7XHJcbiAgfVxyXG5cclxuICBkaXNhYmxlSGlkZGVuTW9kaWZpZXJGaWVsZCgkZmllbGQpIHtcclxuICAgICRmaWVsZC5maW5kKCdpbnB1dDpub3QoW3R5cGU9XCJoaWRkZW5cIl0pLCBzZWxlY3QsIHRleHRhcmVhJykuZWFjaCgoX2ksIGVsKSA9PiB7XHJcbiAgICAgIGNvbnN0ICRlbCA9ICQoZWwpO1xyXG5cclxuICAgICAgaWYgKCEkZWwuaXMoXCJbZGF0YS1leWV2YS1vcmlnaW5hbC1yZXF1aXJlZF1cIikpIHtcclxuICAgICAgICAkZWwuYXR0cihcImRhdGEtZXlldmEtb3JpZ2luYWwtcmVxdWlyZWRcIiwgJGVsLnByb3AoXCJyZXF1aXJlZFwiKSA/IFwidHJ1ZVwiIDogXCJmYWxzZVwiKTtcclxuICAgICAgfVxyXG5cclxuICAgICAgJGVsLnByb3AoXCJyZXF1aXJlZFwiLCBmYWxzZSkucmVtb3ZlQXR0cihcInJlcXVpcmVkXCIpO1xyXG5cclxuICAgICAgaWYgKCRlbC5pcyhcIjpjaGVja2JveCwgOnJhZGlvXCIpKSB7XHJcbiAgICAgICAgJGVsLnByb3AoXCJjaGVja2VkXCIsIGZhbHNlKTtcclxuICAgICAgfSBlbHNlIGlmICgkZWwuaXMoXCJzZWxlY3RcIikpIHtcclxuICAgICAgICAkZWwucHJvcChcInNlbGVjdGVkSW5kZXhcIiwgMCk7XHJcbiAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgJGVsLnZhbChcIlwiKTtcclxuICAgICAgfVxyXG4gICAgfSk7XHJcbiAgfVxyXG5cclxuICBlbmFibGVTaG93bk1vZGlmaWVyRmllbGQoJGZpZWxkKSB7XHJcbiAgICAkZmllbGQuZmluZCgnaW5wdXQ6bm90KFt0eXBlPVwiaGlkZGVuXCJdKSwgc2VsZWN0LCB0ZXh0YXJlYScpLmVhY2goKF9pLCBlbCkgPT4ge1xyXG4gICAgICBjb25zdCAkZWwgPSAkKGVsKTtcclxuICAgICAgY29uc3Qgb3JpZ2luYWxSZXF1aXJlZCA9ICRlbC5hdHRyKFwiZGF0YS1leWV2YS1vcmlnaW5hbC1yZXF1aXJlZFwiKSA9PT0gXCJ0cnVlXCI7XHJcblxyXG4gICAgICAkZWwucHJvcChcInJlcXVpcmVkXCIsIG9yaWdpbmFsUmVxdWlyZWQpO1xyXG4gICAgICBpZiAob3JpZ2luYWxSZXF1aXJlZCkge1xyXG4gICAgICAgICRlbC5hdHRyKFwicmVxdWlyZWRcIiwgXCJcIik7XHJcbiAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgJGVsLnJlbW92ZUF0dHIoXCJyZXF1aXJlZFwiKTtcclxuICAgICAgfVxyXG4gICAgfSk7XHJcbiAgfVxyXG5cclxuICB1cGRhdGVWaWV3KGRhdGEsIC4uLmFyZ3MpIHtcclxuICAgIHN1cGVyLnVwZGF0ZVZpZXcoZGF0YSwgLi4uYXJncyk7XHJcbiAgICB0aGlzLnJlZnJlc2hQcm9kdWN0TWV0YWRhdGEoKTtcclxuICAgIHRoaXMudG9nZ2xlUmVuZXdpbmdEYXRhUGxhbkZpZWxkcygpO1xyXG4gICAgdGhpcy5yZW5kZXJJbmxpbmVPcHRpb25Ub29sdGlwcygpO1xyXG5cclxuICAgIHRoaXMudXBkYXRlU2FsZVBlcmNlbnQoZGF0YSk7XHJcbiAgICB0aGlzLnVwZGF0ZVNoaXBwaW5nQ291bnRkb3duKGRhdGEpO1xyXG5cclxuICAgIGlmICh0aGlzLmVuYWJsZU1vZGlmaWVyc01vZGFsKSB7XHJcbiAgICAgIHRoaXMuJHNjb3BlLmZpbmQoXCJbZGF0YS1leWV2YS1wcm9kdWN0LW9wdGlvbi1vcGVuXVwiKS5wcm9wKFwiZGlzYWJsZWRcIiwgIWRhdGE/LnB1cmNoYXNhYmxlKTtcclxuXHJcbiAgICAgIGlmICh0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsXVwiKS5oYXNDbGFzcyhcImlzLW9wZW5cIikpIHtcclxuICAgICAgICBpZiAoIXRoaXMubWFudWFsVXBkYXRlTW9kaWZpZXJzVmlldykge1xyXG4gICAgICAgICAgdGhpcy51cGRhdGVNb2RpZmllcnNWaWV3KCk7XHJcbiAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgIGNvbnN0ICRmb3JtID0gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLWNhcnQtaXRlbS1hZGRdXCIpO1xyXG4gICAgICAgICAgY29uc3QgJHByb2R1Y3RPcHRpb25zRWwgPSAkZm9ybS5maW5kKFwiW2RhdGEtcHJvZHVjdC1vcHRpb24tY2hhbmdlXVwiKTtcclxuICAgICAgICAgIGNvbnN0ICRtb2RpZmllcnNNb2RhbE9wdGlvbnMgPSAkcHJvZHVjdE9wdGlvbnNFbC5maW5kKFwiW2RhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLW9wdGlvbnNdXCIpO1xyXG4gICAgICAgICAgY29uc3QgJG1vZGlmaWVyc01vZGFsU3VidG90YWwgPSAkcHJvZHVjdE9wdGlvbnNFbC5maW5kKFwiW2RhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLWZvb3Rlci1zdWJ0b3RhbF1cIik7XHJcbiAgICAgICAgICBjb25zdCBmb3JtRGF0YSA9IG5ldyBGb3JtRGF0YSgkZm9ybVswXSk7XHJcbiAgICAgICAgICBjb25zdCBzaG93T3B0aW9uSWRzID0gdGhpcy5zdGFja2VkU2hvd09wdGlvbklkcy5zbGljZSgtMSlbMF07XHJcbiAgICAgICAgICBjb25zdCBub25lU2FsZXMgPSB0aGlzLmN1c3RvbUZpZWxkTm9uZVNhbGVzO1xyXG4gICAgICAgICAgY29uc3QgdG9vbHRpcHMgPSB7fTtcclxuXHJcbiAgICAgICAgICB0aGlzLnByb2R1Y3RPcHRpb25zXHJcbiAgICAgICAgICAgIC5maWx0ZXIoKHsgaWQgfSkgPT4gc2hvd09wdGlvbklkcy5pbmNsdWRlcyhpZCkpXHJcbiAgICAgICAgICAgIC5mb3JFYWNoKChvcHRpb24pID0+IHtcclxuICAgICAgICAgICAgICBjb25zdCBvcHRpb25Ub29sdGlwcyA9IHRoaXMucmVzb2x2ZU9wdGlvblRvb2x0aXBzKG9wdGlvbik7XHJcbiAgICAgICAgICAgICAgaWYgKG9wdGlvblRvb2x0aXBzKSB7XHJcbiAgICAgICAgICAgICAgICB0b29sdGlwc1tvcHRpb24uaWRdID0gb3B0aW9uVG9vbHRpcHM7XHJcbiAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICAgIHRoaXMuc2hvd09wdGlvblRvb2x0aXBzKCRtb2RpZmllcnNNb2RhbE9wdGlvbnMsICRwcm9kdWN0T3B0aW9uc0VsLmZpbmQoXCJbZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtdGl0bGVdXCIpLCB0b29sdGlwcywge30sIHNob3dPcHRpb25JZHMpO1xyXG5cclxuICAgICAgICAgIHRoaXMuc2hvd09wdGlvblByaWNlcygkbW9kaWZpZXJzTW9kYWxPcHRpb25zLCAkbW9kaWZpZXJzTW9kYWxTdWJ0b3RhbCwgc2hvd09wdGlvbklkcywgZm9ybURhdGEsIG5vbmVTYWxlcywgdHJ1ZSk7XHJcbiAgICAgICAgICB0aGlzLnVwZGF0ZU1vZGlmaWVyc1N1YnRvdGFsKGRhdGEpO1xyXG4gICAgICAgIH1cclxuICAgICAgfVxyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgdXBkYXRlU2FsZVBlcmNlbnQoZGF0YSkge1xyXG4gICAgY29uc3QgJGRpdiA9IHRoaXMuJHNjb3BlLmZpbmQoXCIucHJpY2Utc2VjdGlvbi0tc2FsZVBlcmNlbnRcIik7XHJcbiAgICBjb25zdCAkc3BhbiA9IHRoaXMuJHNjb3BlLmZpbmQoXCJbZGF0YS1wcm9kdWN0LXByaWNlLXNhbGUtcGVyY2VudF1cIik7XHJcbiAgICBsZXQgc2FsZVBlcmNlbnQgPSAwO1xyXG5cclxuICAgIGlmIChkYXRhPy5wcmljZT8ud2l0aG91dF90YXg/LnZhbHVlKSB7XHJcbiAgICAgIGlmIChkYXRhPy5wcmljZT8ucnJwX3dpdGhvdXRfdGF4Py52YWx1ZSA+IDApIHtcclxuICAgICAgICBzYWxlUGVyY2VudCA9IE1hdGgucm91bmQoKDEgLSBkYXRhLnByaWNlLndpdGhvdXRfdGF4LnZhbHVlIC8gZGF0YS5wcmljZS5ycnBfd2l0aG91dF90YXgudmFsdWUpICogMTAwKTtcclxuICAgICAgfSBlbHNlIGlmIChkYXRhPy5wcmljZT8ubm9uX3NhbGVfcHJpY2Vfd2l0aG91dF90YXg/LnZhbHVlID4gMCkge1xyXG4gICAgICAgIHNhbGVQZXJjZW50ID0gTWF0aC5yb3VuZCgoMSAtIGRhdGEucHJpY2Uud2l0aG91dF90YXgudmFsdWUgLyBkYXRhLnByaWNlLm5vbl9zYWxlX3ByaWNlX3dpdGhvdXRfdGF4LnZhbHVlKSAqIDEwMCk7XHJcbiAgICAgIH1cclxuICAgIH0gZWxzZSBpZiAoZGF0YT8ucHJpY2U/LndpdGhfdGF4Py52YWx1ZSkge1xyXG4gICAgICBpZiAoZGF0YT8ucHJpY2U/LnJycF93aXRoX3RheD8udmFsdWUgPiAwKSB7XHJcbiAgICAgICAgc2FsZVBlcmNlbnQgPSBNYXRoLnJvdW5kKCgxIC0gZGF0YS5wcmljZS53aXRoX3RheC52YWx1ZSAvIGRhdGEucHJpY2UucnJwX3dpdGhfdGF4LnZhbHVlKSAqIDEwMCk7XHJcbiAgICAgIH0gZWxzZSBpZiAoZGF0YT8ucHJpY2U/Lm5vbl9zYWxlX3ByaWNlX3dpdGhfdGF4Py52YWx1ZSA+IDApIHtcclxuICAgICAgICBzYWxlUGVyY2VudCA9IE1hdGgucm91bmQoKDEgLSBkYXRhLnByaWNlLndpdGhfdGF4LnZhbHVlIC8gZGF0YS5wcmljZS5ub25fc2FsZV9wcmljZV93aXRoX3RheC52YWx1ZSkgKiAxMDApO1xyXG4gICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgaWYgKHNhbGVQZXJjZW50ID4gMCkge1xyXG4gICAgICAkc3Bhbi50ZXh0KGAtJHtzYWxlUGVyY2VudH0lYCk7XHJcbiAgICAgICRkaXYuc2hvdygpO1xyXG4gICAgfSBlbHNlIHtcclxuICAgICAgJHNwYW4udGV4dChcIlwiKTtcclxuICAgICAgJGRpdi5oaWRlKCk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICB1cGRhdGVTaGlwcGluZ0NvdW50ZG93bihkYXRhKSB7XHJcbiAgICBjb25zdCAkc2hpcHBpbmdDb3VudGRvd24gPSB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtcGFwYXRoZW1lcy1zaGlwcGluZy1jb3VudGRvd25dXCIpO1xyXG5cclxuICAgIGlmICgkc2hpcHBpbmdDb3VudGRvd24uaXMoXCI6aGlkZGVuXCIpICYmIGRhdGE/LnB1cmNoYXNhYmxlKSB7XHJcbiAgICAgICRzaGlwcGluZ0NvdW50ZG93bi5jc3MoXCJzdHlsZVwiLCBcImZsZXhcIik7XHJcbiAgICB9IGVsc2UgaWYgKCRzaGlwcGluZ0NvdW50ZG93bi5pcyhcIjp2aXNpYmxlXCIpICYmICFkYXRhPy5wdXJjaGFzYWJsZSkge1xyXG4gICAgICAkc2hpcHBpbmdDb3VudGRvd24uaGlkZSgpO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgdXBkYXRlQ2FydENvbnRlbnQoLi4uYXJncykge1xyXG4gICAgLy8gY2xvc2UgbW9kaWZpZXJzIG1vZGFsIGFmdGVyIGFkZGVkIHByb2R1Y3QgdG8gY2FydFxyXG4gICAgaWYgKHRoaXMuZW5hYmxlTW9kaWZpZXJzTW9kYWwpIHtcclxuICAgICAgdGhpcy5jbG9zZU1vZGlmaWVyc01vZGFsKCk7XHJcbiAgICAgIGlmICh0aGlzLnByZXZpZXdNb2RhbCkge1xyXG4gICAgICAgIHRoaXMucHJldmlld01vZGFsLiRwcmVNb2RhbEZvY3VzZWRFbCA9IHRoaXMuJHNjb3BlLmZpbmQoXCJbZGF0YS1leWV2YS1wcm9kdWN0LW9wdGlvbi1vcGVuXVwiKTtcclxuICAgICAgfVxyXG4gICAgfVxyXG5cclxuICAgIHN1cGVyLnVwZGF0ZUNhcnRDb250ZW50KC4uLmFyZ3MpO1xyXG4gIH1cclxuXHJcbiAgc2hvd1Byb2R1Y3RJbWFnZShpbWFnZSwgLi4uYXJncykge1xyXG4gICAgc3VwZXIuc2hvd1Byb2R1Y3RJbWFnZShpbWFnZSwgLi4uYXJncyk7XHJcblxyXG4gICAgY29uc3QgJG1vZGlmaWVyc01vZGFsSW1nID0gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC1pbWddXCIpO1xyXG4gICAgY29uc3QgeyBtYWluSW1hZ2VVcmwsIHpvb21JbWFnZVVybCwgbWFpbkltYWdlU3Jjc2V0IH0gPSB0aGlzLmltYWdlR2FsbGVyeS5jdXJyZW50SW1hZ2U7XHJcblxyXG4gICAgaWYgKG1haW5JbWFnZVVybCAmJiBtYWluSW1hZ2VVcmwgIT09ICRtb2RpZmllcnNNb2RhbEltZy5hdHRyKFwic3JjXCIpKSB7XHJcbiAgICAgICRtb2RpZmllcnNNb2RhbEltZy5hdHRyKFwic3JjXCIsIG1haW5JbWFnZVVybCkuYXR0cihcInNyY3NldFwiLCBtYWluSW1hZ2VTcmNzZXQpLmF0dHIoXCJkYXRhLXNyY3NldFwiLCBtYWluSW1hZ2VTcmNzZXQpLmF0dHIoXCJkYXRhLXpvb20taW1hZ2VcIiwgem9vbUltYWdlVXJsKTtcclxuXHJcbiAgICAgIC8vIHVwZGF0ZSBtYWluIGltYWdlIGluIHF1aWNrLXZpZXcgb24gbW9iaWxlXHJcbiAgICAgIHRoaXMuJHNjb3BlXHJcbiAgICAgICAgLmZpbmQoXCJbZGF0YS1tYWluLWltYWdlXVwiKVxyXG4gICAgICAgIC5maWx0ZXIoKF9pLCBlbCkgPT4gJChlbCkuY2xvc2VzdChcIltkYXRhLWltYWdlLWdhbGxlcnldXCIpLmxlbmd0aCA9PT0gMClcclxuICAgICAgICAuYXR0cihcInNyY1wiLCBtYWluSW1hZ2VVcmwpXHJcbiAgICAgICAgLmF0dHIoXCJzcmNzZXRcIiwgbWFpbkltYWdlU3Jjc2V0KVxyXG4gICAgICAgIC5hdHRyKFwiZGF0YS1zcmNzZXRcIiwgbWFpbkltYWdlU3Jjc2V0KTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIEZvcm1hdCBwcmljZSB3aXRoIGN1cnJlbmN5IHN5bWJvbCBhbmQgZGVjaW1hbCBwbGFjZXNcclxuICAgKlxyXG4gICAqIEBwYXJhbSB7bnVtYmVyfSB2YWx1ZVxyXG4gICAqIEBwYXJhbSB7Ym9vbGVhbn0gcGx1c1N5bWJvbCB3aGV0aGVyIHRvIHNob3cgcGx1cyBzeW1ib2wgZm9yIHBvc2l0aXZlIHZhbHVlXHJcbiAgICogQHJldHVybnMge3N0cmluZ31cclxuICAgKi9cclxuICBmb3JtYXRQcmljZSh2YWx1ZSwgcGx1c1N5bWJvbCA9IGZhbHNlKSB7XHJcbiAgICBjb25zdCBkaXNwbGF5ID0gY2FjaGVkU2V0dGluZ3NcclxuICAgICAgPyB7XHJcbiAgICAgICAgICBjdXJyZW5jeV90b2tlbjogY2FjaGVkU2V0dGluZ3MuY3VycmVuY3kuZGlzcGxheS5zeW1ib2wsXHJcbiAgICAgICAgICBjdXJyZW5jeV9sb2NhdGlvbjogY2FjaGVkU2V0dGluZ3MuY3VycmVuY3kuZGlzcGxheS5zeW1ib2xQbGFjZW1lbnQsXHJcbiAgICAgICAgICBkZWNpbWFsX3Rva2VuOiBjYWNoZWRTZXR0aW5ncy5jdXJyZW5jeS5kaXNwbGF5LmRlY2ltYWxUb2tlbixcclxuICAgICAgICAgIGRlY2ltYWxfcGxhY2VzOiBjYWNoZWRTZXR0aW5ncy5jdXJyZW5jeS5kaXNwbGF5LmRlY2ltYWxQbGFjZXMsXHJcbiAgICAgICAgICB0aG91c2FuZHNfdG9rZW46IGNhY2hlZFNldHRpbmdzLmN1cnJlbmN5LmRpc3BsYXkudGhvdXNhbmRzVG9rZW4sXHJcbiAgICAgICAgfVxyXG4gICAgICA6IHt9O1xyXG5cclxuICAgIGlmICh2YWx1ZSA8IDApIHtcclxuICAgICAgY29uc3QgZm9ybWF0dGVkID0gY3VycmVuY3lGb3JtYXQoLXZhbHVlLCBkaXNwbGF5KTtcclxuICAgICAgcmV0dXJuIHBsdXNTeW1ib2wgPyBgLSR7Zm9ybWF0dGVkfWAgOiBmb3JtYXR0ZWQ7XHJcbiAgICB9XHJcblxyXG4gICAgY29uc3QgZm9ybWF0dGVkID0gY3VycmVuY3lGb3JtYXQodmFsdWUsIGRpc3BsYXkpO1xyXG4gICAgcmV0dXJuIHBsdXNTeW1ib2wgPyBgKyR7Zm9ybWF0dGVkfWAgOiBmb3JtYXR0ZWQ7XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBGaW5kIG9wdGlvbiB2YWx1ZSBieSBvcHRpb24gbmFtZSBhbmQgdmFsdWUgbmFtZVxyXG4gICAqXHJcbiAgICogQHBhcmFtIHtzdHJpbmd9IG9wdGlvbk5hbWUgb3B0aW9uIGRpc3BsYXkgbmFtZVxyXG4gICAqIEBwYXJhbSB7c3RyaW5nfSB2YWx1ZU5hbWUgdmFsdWUgbGFiZWxcclxuICAgKiBAcmV0dXJucyB7W251bWJlciwgbnVtYmVyXX0gb3B0aW9uSWQsIHZhbHVlSWRcclxuICAgKi9cclxuICBmaW5kT3B0aW9uVmFsdWUob3B0aW9uTmFtZSwgdmFsdWVOYW1lKSB7XHJcbiAgICBjb25zdCBoaWRlSWZPcHRpb24gPSB0aGlzLnByb2R1Y3RPcHRpb25zLmZpbmQoXHJcbiAgICAgICh7IGRpc3BsYXlfbmFtZSB9KSA9PlxyXG4gICAgICAgIGRpc3BsYXlfbmFtZVxyXG4gICAgICAgICAgLnJlcGxhY2UoXCIvOjsvZ1wiLCBcIlwiKVxyXG4gICAgICAgICAgLnJlcGxhY2UoL1xcc3syLH0vZywgXCIgXCIpXHJcbiAgICAgICAgICAudG9Mb3dlckNhc2UoKSA9PT0gb3B0aW9uTmFtZS50b0xvd2VyQ2FzZSgpLFxyXG4gICAgKTtcclxuICAgIGNvbnN0IHZhbHVlID0gaGlkZUlmT3B0aW9uPy52YWx1ZXM/LmZpbmQoXHJcbiAgICAgICh7IGxhYmVsIH0pID0+XHJcbiAgICAgICAgbGFiZWxcclxuICAgICAgICAgIC5yZXBsYWNlKFwiLzo7L2dcIiwgXCJcIilcclxuICAgICAgICAgIC5yZXBsYWNlKC9cXHN7Mix9L2csIFwiIFwiKVxyXG4gICAgICAgICAgLnRvTG93ZXJDYXNlKCkgPT09IHZhbHVlTmFtZS50b0xvd2VyQ2FzZSgpLFxyXG4gICAgKTtcclxuICAgIGNvbnN0IG9wdGlvbklkID0gaGlkZUlmT3B0aW9uPy5pZDtcclxuICAgIGNvbnN0IHZhbHVlSWQgPSB2YWx1ZT8uaWQ7XHJcbiAgICByZXR1cm4gW29wdGlvbklkLCB2YWx1ZUlkXTtcclxuICB9XHJcblxyXG4gIGNyZWF0ZU1vZGlmaWVyc01vZGFsKCkge1xyXG4gICAgY29uc3Qgem9vbUltYWdlVXJsID0gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLWltYWdlLWdhbGxlcnktbWFpbl1cIikuYXR0cihcImRhdGEtem9vbS1pbWFnZVwiKTtcclxuICAgIGNvbnN0IG1haW5JbWFnZVVybCA9IHRoaXMuJHNjb3BlLmZpbmQoXCJbZGF0YS1tYWluLWltYWdlXVwiKS5hdHRyKFwic3JjXCIpO1xyXG4gICAgY29uc3QgbWFpbkltYWdlU3Jjc2V0ID0gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLW1haW4taW1hZ2VdXCIpLmF0dHIoXCJkYXRhLXNyY3NldFwiKTtcclxuICAgIGNvbnN0ICRmb3JtID0gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLWNhcnQtaXRlbS1hZGRdXCIpO1xyXG4gICAgY29uc3QgJGF0dHJpYnV0ZU1lc3NhZ2VXcmFwcGVyID0gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLWV5ZXZhLXByb2R1Y3QtYXR0cmlidXRlcy1tZXNzYWdlXVwiKTtcclxuICAgIGNvbnN0ICRhZGRUb0NhcnRXcmFwcGVyID0gJGZvcm0uZmluZChcIltkYXRhLWV5ZXZhLWFkZC10by1jYXJ0LXdyYXBwZXJdXCIpO1xyXG4gICAgY29uc3QgJGNob29zZU9wdGlvbnNCdG4gPSAkZm9ybS5maW5kKFwiW2RhdGEtZXlldmEtcHJvZHVjdC1vcHRpb24tb3Blbl1cIik7XHJcbiAgICBjb25zdCAkcHJvZHVjdE9wdGlvbnNFbCA9ICRmb3JtLmZpbmQoXCJbZGF0YS1wcm9kdWN0LW9wdGlvbi1jaGFuZ2VdXCIpO1xyXG4gICAgY29uc3QgJG1vZGlmaWVyc01vZGFsID0gJChcclxuICAgICAgbXVzdGFjaGUucmVuZGVyKFxyXG4gICAgICAgIHRoaXMubW9kaWZpZXJzTW9kYWxUZW1wbGF0ZSxcclxuICAgICAgICB7XHJcbiAgICAgICAgICB0eHRDb250aW51ZTogdGhpcy5jb250ZXh0LnR4dENvbnRpbnVlLFxyXG4gICAgICAgICAgcHJvZHVjdFRpdGxlOiB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtZXlldmEtcHJvZHVjdC10aXRsZV1cIikuaHRtbCgpLFxyXG4gICAgICAgICAgbWFpbkltYWdlVXJsOiB0aGlzLmltYWdlR2FsbGVyeS5jdXJyZW50SW1hZ2UubWFpbkltYWdlVXJsIHx8IG1haW5JbWFnZVVybCxcclxuICAgICAgICAgIHpvb21JbWFnZVVybDogdGhpcy5pbWFnZUdhbGxlcnkuY3VycmVudEltYWdlLnpvb21JbWFnZVVybCB8fCB6b29tSW1hZ2VVcmwsXHJcbiAgICAgICAgICBtYWluSW1hZ2VTcmNzZXQ6IHRoaXMuaW1hZ2VHYWxsZXJ5LmN1cnJlbnRJbWFnZS5tYWluSW1hZ2VTcmNzZXQgfHwgbWFpbkltYWdlU3Jjc2V0LFxyXG4gICAgICAgIH0sXHJcbiAgICAgICAgbnVsbCxcclxuICAgICAgICBbXCI8JVwiLCBcIiU+XCJdLFxyXG4gICAgICApLFxyXG4gICAgKS5hcHBlbmRUbygkcHJvZHVjdE9wdGlvbnNFbCk7XHJcbiAgICBjb25zdCAkbW9kaWZpZXJzTW9kYWxPcHRpb25zID0gJG1vZGlmaWVyc01vZGFsLmZpbmQoXCJbZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtb3B0aW9uc11cIik7XHJcbiAgICBjb25zdCAkbW9kaWZpZXJzTW9kYWxDb21wbGV0ZSA9ICRtb2RpZmllcnNNb2RhbC5maW5kKFwiW2RhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLWNvbXBsZXRlXVwiKTtcclxuICAgIGNvbnN0ICRtb2RpZmllcnNNb2RhbENsb3NlID0gJG1vZGlmaWVyc01vZGFsLmZpbmQoXCJbZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtY2xvc2VdXCIpO1xyXG4gICAgY29uc3QgJG1vZGlmaWVyc01vZGFsQ29udGludWUgPSAkbW9kaWZpZXJzTW9kYWwuZmluZChcIltkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC1jb250aW51ZV1cIik7XHJcbiAgICBjb25zdCAkbW9kaWZpZXJzTW9kYWxCYWNrID0gJG1vZGlmaWVyc01vZGFsLmZpbmQoXCJbZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtYmFja11cIik7XHJcblxyXG4gICAgLy8gbW92ZSBtb2RpZmllciBvcHRpb25zIHRvIHRoZSBtb2RhbFxyXG4gICAgJHByb2R1Y3RPcHRpb25zRWwuZmluZCgnW2RhdGEtcHJvZHVjdC1hdHRyaWJ1dGUtc3RhdGU9XCJtb2RpZmllclwiXScpLmFwcGVuZFRvKCRtb2RpZmllcnNNb2RhbE9wdGlvbnMpO1xyXG5cclxuICAgIC8vIG1vdmUgYWRkIHRvIGNhcnQgJiBxdHkgYm94IHRvIHRoZSBtb2RhbFxyXG4gICAgJG1vZGlmaWVyc01vZGFsQ29tcGxldGUuYXBwZW5kKCRhZGRUb0NhcnRXcmFwcGVyKTtcclxuXHJcbiAgICAvLyBjbG9uZSBwdXJjaGFzYWJsZSBtZXNzYWdlXHJcbiAgICAkYWRkVG9DYXJ0V3JhcHBlci5maW5kKFwiLnByb2R1Y3RBdHRyaWJ1dGVzLW1lc3NhZ2VcIikuY2xvbmUoKS5hcHBlbmRUbygkYXR0cmlidXRlTWVzc2FnZVdyYXBwZXIpO1xyXG5cclxuICAgICRtb2RpZmllcnNNb2RhbENsb3NlLm9uKFwiY2xpY2tcIiwgKGV2ZW50KSA9PiB7XHJcbiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XHJcbiAgICAgIHRoaXMuY2xvc2VNb2RpZmllcnNNb2RhbCgpO1xyXG4gICAgfSk7XHJcblxyXG4gICAgJG1vZGlmaWVyc01vZGFsQmFjay5vbihcImNsaWNrXCIsIChldmVudCkgPT4ge1xyXG4gICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xyXG4gICAgICB0aGlzLmdvQmFja1N0ZXAoKTtcclxuICAgIH0pO1xyXG5cclxuICAgICRtb2RpZmllcnNNb2RhbENvbnRpbnVlLm9uKFwiY2xpY2tcIiwgKGV2ZW50KSA9PiB7XHJcbiAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XHJcblxyXG4gICAgICAvLyBzdG9wIGFuZCByZXBvcnQgaW52YWxpZCBpbnB1dHMgaWYgYW55XHJcbiAgICAgIGNvbnN0IHNob3dPcHRpb25JZHMgPSB0aGlzLnN0YWNrZWRTaG93T3B0aW9uSWRzLnNsaWNlKC0xKVswXSB8fCBbXTtcclxuICAgICAgY29uc3QgaW52YWxpZElucHV0cyA9IHNob3dPcHRpb25JZHMucmVkdWNlKFxyXG4gICAgICAgIChfaW52YWxpZElucHV0cywgb3B0aW9uSWQpID0+IFtcclxuICAgICAgICAgIC4uLl9pbnZhbGlkSW5wdXRzLFxyXG4gICAgICAgICAgLi4uJG1vZGlmaWVyc01vZGFsT3B0aW9uc1xyXG4gICAgICAgICAgICAuZmluZChgW25hbWU9XCJhdHRyaWJ1dGVbJHtvcHRpb25JZH1dXCJdLCBbbmFtZT1cImF0dHJpYnV0ZVske29wdGlvbklkfV1bZGF5XVwiXSwgW25hbWU9XCJhdHRyaWJ1dGVbJHtvcHRpb25JZH1dW21vbnRoXVwiXSwgW25hbWU9XCJhdHRyaWJ1dGVbJHtvcHRpb25JZH1dW3llYXJdXCJdYClcclxuICAgICAgICAgICAgLmdldCgpXHJcbiAgICAgICAgICAgIC5maWx0ZXIoKGVsKSA9PiAhZWwuY2hlY2tWYWxpZGl0eSgpKSxcclxuICAgICAgICBdLFxyXG4gICAgICAgIFtdLFxyXG4gICAgICApO1xyXG5cclxuICAgICAgaWYgKGludmFsaWRJbnB1dHMubGVuZ3RoID4gMCkge1xyXG4gICAgICAgIHJldHVybiBpbnZhbGlkSW5wdXRzWzBdLnJlcG9ydFZhbGlkaXR5KCk7XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIC8vIGF1dG8gc2VsZWN0IHRoZSAnbm9uZScgb3B0aW9uIGlmIG5vIHJhZGlvIG9wdGlvbiBvciBubyBwcm9kdWN0IHBpY2sgbGlzdCBvcHRpb24gaXMgc2VsZWN0ZWRcclxuICAgICAgc2hvd09wdGlvbklkcy5mb3JFYWNoKChvcHRpb25JZCkgPT4ge1xyXG4gICAgICAgIGNvbnN0ICRyYWRpb3MgPSAkbW9kaWZpZXJzTW9kYWxPcHRpb25zLmZpbmQoYGlucHV0W3R5cGU9XCJyYWRpb1wiXVtuYW1lPVwiYXR0cmlidXRlWyR7b3B0aW9uSWR9XVwiXWApO1xyXG4gICAgICAgIGlmICgkcmFkaW9zLmxlbmd0aCA+IDAgJiYgJHJhZGlvcy5maWx0ZXIoXCI6Y2hlY2tlZFwiKS5sZW5ndGggPT09IDApIHtcclxuICAgICAgICAgICRyYWRpb3MuZmlsdGVyKCdbdmFsdWU9XCJcIl0sIFt2YWx1ZT1cIjBcIl0nKS5wcm9wKFwiY2hlY2tlZFwiLCB0cnVlKTtcclxuICAgICAgICB9XHJcbiAgICAgIH0pO1xyXG5cclxuICAgICAgLy8gYWZ0ZXIgY2xpY2tpbmcgY29udGludWUgYnV0dG9uLCB1cGRhdGUgdGhlIG1vZGlmaWVycyB2aWV3IGF1dG9tYXRpY2FsbHlcclxuICAgICAgdGhpcy5tYW51YWxVcGRhdGVNb2RpZmllcnNWaWV3ID0gZmFsc2U7XHJcbiAgICAgIHRoaXMudXBkYXRlTW9kaWZpZXJzVmlldygpO1xyXG4gICAgfSk7XHJcblxyXG4gICAgJGNob29zZU9wdGlvbnNCdG4ub24oXCJjbGlja1wiLCAoZXZlbnQpID0+IHtcclxuICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcclxuXHJcbiAgICAgIC8vIHJlcXVpcmUgc2VsZWN0aW5nIHZhcmlhbnQgb3B0aW9ucyBiZWZvcmUgb3BlbmluZyB0aGUgbW9kYWxcclxuICAgICAgaWYgKHRoaXMudmFsaWRhdGVWYXJpYW50T3B0aW9ucygpKSB7XHJcbiAgICAgICAgdGhpcy5pbml0TW9kaWZpZXJzVmlldygpO1xyXG4gICAgICAgIHRoaXMub3Blbk1vZGlmaWVyc01vZGFsKCk7XHJcbiAgICAgIH1cclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgb3Blbk1vZGlmaWVyc01vZGFsKCkge1xyXG4gICAgdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbF1cIikuYWRkQ2xhc3MoXCJpcy1vcGVuXCIpLmJlZm9yZSh0aGlzLm1vZGlmaWVyc01vZGFsT3ZlcmxheVRlbXBsYXRlKTtcclxuICB9XHJcblxyXG4gIGNsb3NlTW9kaWZpZXJzTW9kYWwoKSB7XHJcbiAgICB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsXVwiKS5yZW1vdmVDbGFzcyhcImlzLW9wZW5cIik7XHJcbiAgICB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLW92ZXJsYXldXCIpLnJlbW92ZSgpO1xyXG4gIH1cclxuXHJcbiAgaW5pdE1vZGlmaWVyc1ZpZXcoKSB7XHJcbiAgICBjb25zdCAkZm9ybSA9IHRoaXMuJHNjb3BlLmZpbmQoXCJbZGF0YS1jYXJ0LWl0ZW0tYWRkXVwiKTtcclxuICAgIGNvbnN0ICRwcm9kdWN0T3B0aW9uc0VsID0gJGZvcm0uZmluZChcIltkYXRhLXByb2R1Y3Qtb3B0aW9uLWNoYW5nZV1cIik7XHJcbiAgICBjb25zdCAkbW9kaWZpZXJzTW9kYWxPcHRpb25zID0gJHByb2R1Y3RPcHRpb25zRWwuZmluZChcIltkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC1vcHRpb25zXVwiKTtcclxuXHJcbiAgICAkbW9kaWZpZXJzTW9kYWxPcHRpb25zLmZpbmQoXCJpbnB1dCwgc2VsZWN0LCB0ZXh0YXJlYVwiKS5ub3QoJ1t0eXBlPVwiY2hlY2tib3hcIl0sIFt0eXBlPVwicmFkaW9cIl0sIFt0eXBlPVwiZmlsZVwiXScpLmZpbHRlcignW25hbWVePVwiYXR0cmlidXRlXCJdJykudmFsKFwiXCIpO1xyXG5cclxuICAgICRtb2RpZmllcnNNb2RhbE9wdGlvbnMuZmluZCgnaW5wdXRbdHlwZT1cImNoZWNrYm94XCJdLCBpbnB1dFt0eXBlPVwicmFkaW9cIl0nKS5maWx0ZXIoJ1tuYW1lXj1cImF0dHJpYnV0ZVwiXScpLnByb3AoXCJjaGVja2VkXCIsIGZhbHNlKTtcclxuXHJcbiAgICAvLyBmbGFnIGFueSBpbnB1dC9zZWxlY3QgaXMgbm90IHNob3duIHlldCBzbyB0aGF0IHRoZSBjb250aW51ZSBidXR0b24gaXMgc2hvd25cclxuICAgICRtb2RpZmllcnNNb2RhbE9wdGlvbnMuZmluZCgnW25hbWVePVwiYXR0cmlidXRlXCJdJykucmVtb3ZlQXR0cihcImRhdGEtZmllbGQtc2hvd25cIik7XHJcblxyXG4gICAgLy8gcmVzZXQgbW9kYWwgdG8gdXBkYXRlIHRoaXMgdmlldyBhdXRvbWF0aWNhbGx5IHdoZW4gb3B0aW9uIGlzIHNlbGVjdGVkXHJcbiAgICB0aGlzLm1hbnVhbFVwZGF0ZU1vZGlmaWVyc1ZpZXcgPSBmYWxzZTtcclxuXHJcbiAgICAvKipcclxuICAgICAqIENvbnRhaW5zIGFsbCBvcHRpb24gaWRzIHRoYXQgYXJlIHNob3duIGluIGVhY2ggc3RlcFxyXG4gICAgICogQHR5cGUge251bWJlcltdW119XHJcbiAgICAgKi9cclxuICAgIC8vIHJlc2V0IHRoZSBzaG93biBvcHRpb24gaWRzIGluIGFsbCBzdGVwc1xyXG4gICAgdGhpcy5zdGFja2VkU2hvd09wdGlvbklkcyA9IFtdO1xyXG5cclxuICAgIC8qKlxyXG4gICAgICogTm9uLXNhbGUgcHJpY2VzIGZvciBvcHRpb24gdmFsdWVzLlxyXG4gICAgICogUHVsbGluZyBmcm9tIGN1c3RvbSBmaWVsZHMgYF9fQG5vbnNhbGUgcHJpY2UgPSBvcHRpb24gbmFtZTogb3B0aW9uIHZhbHVlWzsgb3B0aW9uIG5hbWU6IG9wdGlvbiB2YWx1ZTsgLi4uXWAuXHJcbiAgICAgKiBQb3B1bGF0ZWQgaW4gYHVwZGF0ZU1vZGlmaWVyc1ZpZXcoKWAuXHJcbiAgICAgKiBAdHlwZSB7eyBbb3B0aW9uSWQ6IG51bWJlcl06IHsgW3ZhbHVlSWQ6IG51bWJlcl06IG51bWJlciB9IH19XHJcbiAgICAgKi9cclxuICAgIHRoaXMuY3VzdG9tRmllbGROb25lU2FsZXMgPSB7fTtcclxuXHJcbiAgICAvLyB1cGRhdGUgbW9kaWZpZXJzIG1vZGFsIGFzYXAgc28gdGhhdCBub3QgYWxsIG9wdGlvbnMgYXJlIGRpc3BsYXllZFxyXG4gICAgdGhpcy51cGRhdGVNb2RpZmllcnNWaWV3KHsgaWdub3JlQVBJQ2FsbDogdHJ1ZSB9KTtcclxuXHJcbiAgICAkcHJvZHVjdE9wdGlvbnNFbC50cmlnZ2VyKFwiY2hhbmdlXCIpO1xyXG4gIH1cclxuXHJcbiAgYXN5bmMgdXBkYXRlTW9kaWZpZXJzVmlldyh7IGlnbm9yZUFQSUNhbGwgPSBmYWxzZSB9ID0ge30pIHtcclxuICAgIGNvbnN0ICRmb3JtID0gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLWNhcnQtaXRlbS1hZGRdXCIpO1xyXG4gICAgY29uc3QgJHByb2R1Y3RPcHRpb25zRWwgPSAkZm9ybS5maW5kKFwiW2RhdGEtcHJvZHVjdC1vcHRpb24tY2hhbmdlXVwiKTtcclxuICAgIGNvbnN0ICRtb2RpZmllcnNNb2RhbEJhY2sgPSAkcHJvZHVjdE9wdGlvbnNFbC5maW5kKFwiW2RhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLWJhY2tdXCIpO1xyXG4gICAgY29uc3QgJG1vZGlmaWVyc01vZGFsT3B0aW9ucyA9ICRwcm9kdWN0T3B0aW9uc0VsLmZpbmQoXCJbZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtb3B0aW9uc11cIik7XHJcbiAgICBjb25zdCAkbW9kaWZpZXJzTW9kYWxTdW1tYXJ5ID0gJHByb2R1Y3RPcHRpb25zRWwuZmluZChcIltkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC1zdW1tYXJ5XVwiKS5lbXB0eSgpO1xyXG4gICAgY29uc3QgJG1vZGlmaWVyc01vZGFsVGl0bGUgPSAkcHJvZHVjdE9wdGlvbnNFbC5maW5kKFwiW2RhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLXRpdGxlXVwiKS5lbXB0eSgpO1xyXG4gICAgY29uc3QgJG1vZGlmaWVyc01vZGFsRm9vdGVyID0gJHByb2R1Y3RPcHRpb25zRWwuZmluZChcIltkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC1mb290ZXJdXCIpO1xyXG4gICAgY29uc3QgJG1vZGlmaWVyc01vZGFsQ29udGludWUgPSAkcHJvZHVjdE9wdGlvbnNFbC5maW5kKFwiW2RhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLWNvbnRpbnVlXVwiKS5oaWRlKCk7XHJcbiAgICBjb25zdCAkbW9kaWZpZXJzTW9kYWxTdWJ0b3RhbCA9ICRwcm9kdWN0T3B0aW9uc0VsLmZpbmQoXCJbZGF0YS1leWV2YS1tb2RpZmllcnMtbW9kYWwtZm9vdGVyLXN1YnRvdGFsXVwiKTtcclxuICAgIGNvbnN0ICRhZGRUb0NhcnRXcmFwcGVyID0gJHByb2R1Y3RPcHRpb25zRWwuZmluZChcIltkYXRhLWV5ZXZhLWFkZC10by1jYXJ0LXdyYXBwZXJdXCIpLmhpZGUoKTtcclxuICAgIGNvbnN0IGZvcm1EYXRhID0gbmV3IEZvcm1EYXRhKCRmb3JtWzBdKTtcclxuXHJcbiAgICB0aGlzLmNvbnNvbGUubG9nKFwiUHJvZHVjdERldGFpbHMgLSBmb3JtRGF0YTogXCIsIEFycmF5LmZyb20oZm9ybURhdGEuZW50cmllcygpKSk7XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBDdXJyZW50IG9wdGlvbiBpZCB0aGF0IGFwcGVhcnMgYWxvbmUgd2l0aG91dCBhbnkgZ3JvdXAuXHJcbiAgICAgKiBAdHlwZSB7bnVtYmVyfHVuZGVmaW5lZH1cclxuICAgICAqL1xyXG4gICAgbGV0IGN1cnJlbnRPcHRpb25JZDtcclxuXHJcbiAgICAvKipcclxuICAgICAqIEN1cnJlbnQgZ3JvdXAgbmFtZSB0aGF0IHRoZSBvcHRpb24gYmVsb25ncyB0by5cclxuICAgICAqIEdyb3VwIG5hbWUgdGhhdCBhcHBlYXJzIGN1c3RvbSBmaWVsZCBgX19AZ3JvdXAgKGdyb3VwIG5hbWUpYFxyXG4gICAgICogQHR5cGUge3N0cmluZ3x1bmRlZmluZWR9XHJcbiAgICAgKi9cclxuICAgIGxldCBjdXJyZW50R3JvdXBOYW1lO1xyXG5cclxuICAgIC8qKlxyXG4gICAgICogT3B0aW9uIGlkcyBvZiBvcHRpb24gbmFtZXMgYXBwZWFyIGluIHRoZSB2YWx1ZSBvZiBjdXN0b20gZmllbGQgYF9fQGdyb3VwYC5cclxuICAgICAqIEBleGFtcGxlXHJcbiAgICAgKiAgIEN1c3RvbSBmaWVsZDogYF9fQGdyb3VwIFNlbGVjdCBhIHByZXNjcmlwdGlvbiB0eXBlYCA9IGBwcmVzY3JpcHRpb24gdHlwZWBcclxuICAgICAqIEB0eXBlIHtBcnJheTxudW1iZXI+fVxyXG4gICAgICovXHJcbiAgICBsZXQgY3VycmVudEdyb3VwT3B0aW9uSWRzID0gW107XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBvcHRpb24gaWRzIHNob3VsZCBiZSBoaWRkZW5cclxuICAgICAqIEB0eXBlIHtudW1iZXJbXX1cclxuICAgICAqL1xyXG4gICAgY29uc3QgaGlkZU9wdGlvbklkcyA9IFtdO1xyXG5cclxuICAgIC8qKlxyXG4gICAgICogQHR5cGUge0FycmF5PHtvcHRpb25JZDogbnVtYmVyLCB2YWx1ZUlkOiBudW1iZXJ9Pn1cclxuICAgICAqL1xyXG4gICAgY29uc3QgaGlkZU9wdGlvblZhbHVlcyA9IFtdO1xyXG5cclxuICAgIC8qKlxyXG4gICAgICogVG9vbHRpcHMgZm9yIG9wdGlvbnMgYW5kIG9wdGlvbiB2YWx1ZXMsIGluY2x1ZGluZyBjdXN0b20gZmllbGQgb3ZlcnJpZGVzLlxyXG4gICAgICogQHR5cGUge09iamVjdDxudW1iZXIsIHsgdG9vbHRpcDogc3RyaW5nLCB2YWx1ZVRvb2x0aXBzOiB7IFt2YWx1ZUlkOiBudW1iZXJdOiBzdHJpbmcgfSB9PlxyXG4gICAgICovXHJcbiAgICBjb25zdCB0b29sdGlwcyA9IHt9O1xyXG5cclxuICAgIC8qKlxyXG4gICAgICogVG9vbHRpcCBoZWFkaW5ncyBmb3Igb3B0aW9uIHZhbHVlcyBleHRyYWN0ZWQgZnJvbSBjdXN0b20gZmllbGRzIGBfX0B0b29sdGlwX2hlYWRpbmcgbmFtZTp2YWx1ZSA9IHRvb2x0aXAgaGVhZGluZ2BcclxuICAgICAqIEB0eXBlIHt7IFtvcHRpb25JZDogbnVtYmVyXTogeyBbdmFsdWVJZDogbnVtYmVyXTogc3RyaW5nIH0gfX1cclxuICAgICAqIEBleGFtcGxlIHsgMjogeyAxMjM6ICdUb29sdGlwIEhlYWRpbmcnIH0gfVxyXG4gICAgICovXHJcbiAgICBjb25zdCB0b29sdGlwSGVhZGluZ3MgPSB7fTtcclxuXHJcbiAgICAvKipcclxuICAgICAqIE5vbi1zYWxlIHByaWNlcyBmb3Igb3B0aW9uIHZhbHVlcy5cclxuICAgICAqIENhbiBiZSBvdmVycmlkZGVuIGJ5IGN1c3RvbSBmaWVsZHMgYF9fQG5vbnNhbGUgcHJpY2UgPSBvcHRpb24gbmFtZTogb3B0aW9uIHZhbHVlWzsgb3B0aW9uIG5hbWU6IG9wdGlvbiB2YWx1ZTsgLi4uXWBcclxuICAgICAqIEB0eXBlIHt7IFtvcHRpb25JZDogbnVtYmVyXTogeyBbdmFsdWVJZDogbnVtYmVyXTogbnVtYmVyIH0gfX1cclxuICAgICAqL1xyXG4gICAgY29uc3Qgbm9uZVNhbGVzID0ge307XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBPcHRpb24gcmVuYW1lcyBleHRyYWN0ZWQgZnJvbSBjdXN0b20gZmllbGRzIGBfX0ByZW5hbWUgb3B0aW9uIG5hbWUgPSBuZXcgbmFtZWBcclxuICAgICAqIEB0eXBlIHt7IFtvcHRpb25JZDogbnVtYmVyXTogc3RyaW5nIH19XHJcbiAgICAgKiBAZXhhbXBsZSB7IDEyMzogJ05ldyBOYW1lJywgNDU2OiAnQW5vdGhlciBOYW1lJyB9XHJcbiAgICAgKi9cclxuICAgIGNvbnN0IG9wdGlvblJlbmFtZXMgPSB7fTtcclxuXHJcbiAgICB0aGlzLnByb2R1Y3RPcHRpb25zXHJcbiAgICAgIC5maWx0ZXIoKHsgc3RhdGUgfSkgPT4gc3RhdGUgPT09IFwibW9kaWZpZXJcIilcclxuICAgICAgLmZvckVhY2goKG9wdGlvbikgPT4ge1xyXG4gICAgICAgIHRoaXMuY29uc29sZS5sb2coXCIlY1Byb2R1Y3REZXRhaWxzIC0gb3B0aW9uOiBcIiwgXCJjb2xvcjogY3lhblwiLCBvcHRpb24uZGlzcGxheV9uYW1lKTtcclxuXHJcbiAgICAgICAgbGV0IGhpZGVPcHRpb24gPSBmYWxzZTtcclxuXHJcbiAgICAgICAgLyoqXHJcbiAgICAgICAgICogRmlyc3QgZ3JvdXAgbmFtZSB0aGF0IHRoZSBvcHRpb24gYmVsb25ncyB0by5cclxuICAgICAgICAgKiBHcm91cCBuYW1lIHRoYXQgYXBwZWFycyBjdXN0b20gZmllbGQgYF9fQGdyb3VwIChncm91cCBuYW1lKWBcclxuICAgICAgICAgKiBAdHlwZSB7c3RyaW5nfHVuZGVmaW5lZH1cclxuICAgICAgICAgKi9cclxuICAgICAgICBsZXQgZ3JvdXBOYW1lO1xyXG5cclxuICAgICAgICAvKipcclxuICAgICAgICAgKiBPcHRpb24gaWRzIG9mIG9wdGlvbiBuYW1lcyBhcHBlYXIgaW4gdGhlIHZhbHVlIG9mIGN1c3RvbSBmaWVsZCBgX19AZ3JvdXBgLlxyXG4gICAgICAgICAqIEBleGFtcGxlXHJcbiAgICAgICAgICogICBDdXN0b20gZmllbGQ6IGBfX0Bncm91cCBTZWxlY3QgYSBwcmVzY3JpcHRpb24gdHlwZWAgPSBgcHJlc2NyaXB0aW9uIHR5cGVgXHJcbiAgICAgICAgICogQHR5cGUge0FycmF5PG51bWJlcj58dW5kZWZpbmVkfVxyXG4gICAgICAgICAqL1xyXG4gICAgICAgIGxldCBncm91cE9wdGlvbklkcztcclxuXHJcbiAgICAgICAgLy8gZGV0ZXJtaW5lIGlmIHRoaXMgb3B0aW9uIGlzIGEgcmFkaW8gdHlwZSBhbmQgaGFzICdub25lJyB2YWx1ZSBjaGVja2VkXHJcbiAgICAgICAgY29uc3QgaXNOb25lUmFkaW9DaGVja2VkID0gJGZvcm0uZmluZChgaW5wdXRbdHlwZT1cInJhZGlvXCJdW25hbWU9XCJhdHRyaWJ1dGVbJHtvcHRpb24uaWR9XVwiXVt2YWx1ZT1cIlwiXWApLnByb3AoXCJjaGVja2VkXCIpO1xyXG5cclxuICAgICAgICAvLyBkZXRlcm1pbmUgaWYgdGhpcyBvcHRpb24gaXMgYSBmaWxlIHR5cGUgYW5kIGFscmVhZHkgc2hvd24gYWZ0ZXIgbW9kYWwgc2hvd25cclxuICAgICAgICBjb25zdCAkZmlsZSA9ICRmb3JtLmZpbmQoYGlucHV0W3R5cGU9XCJmaWxlXCJdW25hbWU9XCJhdHRyaWJ1dGVbJHtvcHRpb24uaWR9XVwiXWApO1xyXG4gICAgICAgIGNvbnN0IGlzRmlsZVNob3duID0gJGZpbGUubGVuZ3RoID4gMCAmJiAkZmlsZS5hdHRyKFwiZGF0YS1maWVsZC1zaG93blwiKTtcclxuXHJcbiAgICAgICAgLy8gZGV0ZXJtaW5lIGlmIHRoaXMgb3B0aW9uIGlzIGEgb3B0aW9uYWwgZGF0ZSB0eXBlIGFuZCBhbHJlYWR5IHNob3duIGFmdGVyIG1vZGFsIHNob3duXHJcbiAgICAgICAgY29uc3QgJGRhdGUgPSAkZm9ybS5maW5kKGBzZWxlY3RbbmFtZT1cImF0dHJpYnV0ZVske29wdGlvbi5pZH1dW2RheV1cIl0sIHNlbGVjdFtuYW1lPVwiYXR0cmlidXRlWyR7b3B0aW9uLmlkfV1bbW9udGhdXCJdLCBzZWxlY3RbbmFtZT1cImF0dHJpYnV0ZVske29wdGlvbi5pZH1dW3llYXJdXCJdYCk7XHJcbiAgICAgICAgY29uc3QgaXNPcHRpb25hbERhdGVTaG93biA9ICRkYXRlLmxlbmd0aCA+IDAgJiYgIW9wdGlvbi5yZXF1aXJlZCAmJiAkZGF0ZS5hdHRyKFwiZGF0YS1maWVsZC1zaG93blwiKTtcclxuXHJcbiAgICAgICAgLy8gZGV0ZXJtaW5lIGlmIHRoaXMgb3B0aW9uIGlzIGEgb3B0aW9uYWwgc2VsZWN0IHR5cGUgYW5kIGFscmVhZHkgc2hvd24gYWZ0ZXIgbW9kYWwgc2hvd25cclxuICAgICAgICBjb25zdCAkc2VsZWN0ID0gJGZvcm0uZmluZChgc2VsZWN0W25hbWU9XCJhdHRyaWJ1dGVbJHtvcHRpb24uaWR9XVwiXWApO1xyXG4gICAgICAgIGNvbnN0IGlzT3B0aW9uYWxTZWxlY3RTaG93biA9ICRzZWxlY3QubGVuZ3RoID4gMCAmJiAhb3B0aW9uLnJlcXVpcmVkICYmICRzZWxlY3QuYXR0cihcImRhdGEtZmllbGQtc2hvd25cIik7XHJcblxyXG4gICAgICAgIC8vIGRldGVybWluZSBpZiB0aGlzIG9wdGlvbiBpcyBhIG9wdGlvbmFsIHRleHQgLyBtdWx0aWxpbmUgLyBudW1iZXIgdHlwZSBhbmQgYWxyZWFkeSBzaG93biBhZnRlciBtb2RhbCBzaG93blxyXG4gICAgICAgIGNvbnN0ICR0ZXh0ID0gJGZvcm0uZmluZCgnaW5wdXRbdHlwZT1cInRleHRcIl0sIGlucHV0W3R5cGU9XCJudW1iZXJcIl0sIHRleHRhcmVhJykuZmlsdGVyKGBbbmFtZT1cImF0dHJpYnV0ZVske29wdGlvbi5pZH1dXCJdYCk7XHJcbiAgICAgICAgY29uc3QgaXNPcHRpb25hbFRleHRTaG93biA9ICR0ZXh0Lmxlbmd0aCA+IDAgJiYgIW9wdGlvbi5yZXF1aXJlZCAmJiAkdGV4dC5hdHRyKFwiZGF0YS1maWVsZC1zaG93blwiKTtcclxuXHJcbiAgICAgICAgY29uc3QgZm9ybVZhbHVlID0gZm9ybURhdGEuZ2V0KGBhdHRyaWJ1dGVbJHtvcHRpb24uaWR9XWApO1xyXG5cclxuICAgICAgICBpZiAoXHJcbiAgICAgICAgICAoZm9ybVZhbHVlICYmICEoZm9ybVZhbHVlIGluc3RhbmNlb2YgRmlsZSkpIHx8XHJcbiAgICAgICAgICBpc05vbmVSYWRpb0NoZWNrZWQgfHxcclxuICAgICAgICAgIGlzRmlsZVNob3duIHx8XHJcbiAgICAgICAgICBpc09wdGlvbmFsRGF0ZVNob3duIHx8XHJcbiAgICAgICAgICBpc09wdGlvbmFsU2VsZWN0U2hvd24gfHxcclxuICAgICAgICAgIGlzT3B0aW9uYWxUZXh0U2hvd24gfHxcclxuICAgICAgICAgIGZvcm1EYXRhLmdldChgYXR0cmlidXRlWyR7b3B0aW9uLmlkfV1bZGF5XWApIHx8XHJcbiAgICAgICAgICBmb3JtRGF0YS5nZXQoYGF0dHJpYnV0ZVske29wdGlvbi5pZH1dW21vbnRoXWApIHx8XHJcbiAgICAgICAgICBmb3JtRGF0YS5nZXQoYGF0dHJpYnV0ZVske29wdGlvbi5pZH1dW3llYXJdYClcclxuICAgICAgICApIHtcclxuICAgICAgICAgIC8vIGhpZGUgb3B0aW9uIGlmIHRoZSBvcHRpb24gaXMgc2VsZWN0ZWRcclxuICAgICAgICAgIGhpZGVPcHRpb24gPSB0cnVlO1xyXG4gICAgICAgICAgdGhpcy5jb25zb2xlLmxvZyhcIlByb2R1Y3REZXRhaWxzIC0gaGlkZU9wdGlvbjogXCIsIGhpZGVPcHRpb24pO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKCFoaWRlT3B0aW9uKSB7XHJcbiAgICAgICAgICB0aGlzLmN1c3RvbUZpZWxkcy5mb3JFYWNoKChjdXN0b21GaWVsZCkgPT4ge1xyXG4gICAgICAgICAgICAvLyBtYXRjaCBfX0BoaWRlX2lmICguKilcclxuICAgICAgICAgICAgY29uc3QgaGlkZUlmTWF0Y2ggPSB0aGlzLmN1c3RvbUZpZWxkTWF0Y2hIaWRlSWYoeyBjdXN0b21GaWVsZCwgZm9ybURhdGEsIG9wdGlvbiB9KTtcclxuICAgICAgICAgICAgaWYgKGhpZGVJZk1hdGNoKSB7XHJcbiAgICAgICAgICAgICAgaGlkZU9wdGlvbiA9IGhpZGVJZk1hdGNoLmhpZGVPcHRpb247XHJcbiAgICAgICAgICAgICAgaGlkZU9wdGlvblZhbHVlcy5wdXNoKC4uLmhpZGVJZk1hdGNoLmhpZGVPcHRpb25WYWx1ZXMpO1xyXG4gICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICBpZiAoIWdyb3VwTmFtZSAmJiAhaGlkZU9wdGlvbikge1xyXG4gICAgICAgICAgICAgIC8vIG1hdGNoIF9fQGdyb3VwICguKilcclxuICAgICAgICAgICAgICBjb25zdCBncm91cE1hdGNoID0gdGhpcy5jdXN0b21GaWVsZE1hdGNoR3JvdXAoeyBjdXN0b21GaWVsZCwgb3B0aW9uIH0pO1xyXG4gICAgICAgICAgICAgIGlmIChncm91cE1hdGNoKSB7XHJcbiAgICAgICAgICAgICAgICBncm91cE5hbWUgPSBncm91cE1hdGNoLmdyb3VwTmFtZTtcclxuICAgICAgICAgICAgICAgIGdyb3VwT3B0aW9uSWRzID0gZ3JvdXBNYXRjaC5ncm91cE9wdGlvbklkcztcclxuICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgIGlmICghaGlkZU9wdGlvbikge1xyXG4gICAgICAgICAgICAgIC8vIG1hdGNoIF9fQHRvb2x0aXBfaGVhZGluZyBuYW1lOnZhbHVlID0gdG9vbHRpcCBoZWFkaW5nXHJcbiAgICAgICAgICAgICAgY29uc3QgdmFsdWVUb29sdGlwSGVhZGluZ3MgPSB0aGlzLmN1c3RvbUZpZWxkTWF0Y2hUb29sdGlwSGVhZGluZyh7IGN1c3RvbUZpZWxkLCBvcHRpb24gfSk7XHJcbiAgICAgICAgICAgICAgaWYgKHRvb2x0aXBIZWFkaW5ncykge1xyXG4gICAgICAgICAgICAgICAgdG9vbHRpcEhlYWRpbmdzW29wdGlvbi5pZF0gPSBPYmplY3QuYXNzaWduKHt9LCB0b29sdGlwSGVhZGluZ3Nbb3B0aW9uLmlkXSwgdmFsdWVUb29sdGlwSGVhZGluZ3MpO1xyXG4gICAgICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICAgICAgLy8gbWF0Y2ggX19AcmVuYW1lIG9wdGlvbiBuYW1lID0gbmV3IG5hbWVcclxuICAgICAgICAgICAgICBjb25zdCBuZXdOYW1lID0gdGhpcy5jdXN0b21GaWVsZE1hdGNoUmVuYW1lKHsgY3VzdG9tRmllbGQsIG9wdGlvbiB9KTtcclxuICAgICAgICAgICAgICBpZiAobmV3TmFtZSkge1xyXG4gICAgICAgICAgICAgICAgb3B0aW9uUmVuYW1lc1tvcHRpb24uaWRdID0gbmV3TmFtZTtcclxuICAgICAgICAgICAgICB9XHJcblxyXG4gICAgICAgICAgICAgIC8vIG1hdGNoIF9fQG5vbnNhbGUgcHJpY2UgPSBvcHRpb24gbmFtZTogb3B0aW9uIHZhbHVlWzsgb3B0aW9uIG5hbWU6IG9wdGlvbiB2YWx1ZTsgLi4uXVxyXG4gICAgICAgICAgICAgIGNvbnN0IHZhbHVlTm9uU2FsZXMgPSB0aGlzLmN1c3RvbUZpZWxkTWF0Y2hOb25TYWxlKHsgY3VzdG9tRmllbGQsIG9wdGlvbiB9KTtcclxuICAgICAgICAgICAgICBPYmplY3QuYXNzaWduKG5vbmVTYWxlcywge1xyXG4gICAgICAgICAgICAgICAgW29wdGlvbi5pZF06IHtcclxuICAgICAgICAgICAgICAgICAgLi4ubm9uZVNhbGVzW29wdGlvbi5pZF0sXHJcbiAgICAgICAgICAgICAgICAgIC4uLnZhbHVlTm9uU2FsZXMsXHJcbiAgICAgICAgICAgICAgICB9LFxyXG4gICAgICAgICAgICAgIH0pO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICB9KTtcclxuICAgICAgICB9XHJcblxyXG4gICAgICAgIGlmICghaGlkZU9wdGlvbikge1xyXG4gICAgICAgICAgY29uc3Qgb3B0aW9uVG9vbHRpcHMgPSB0aGlzLnJlc29sdmVPcHRpb25Ub29sdGlwcyhvcHRpb24pO1xyXG4gICAgICAgICAgaWYgKG9wdGlvblRvb2x0aXBzKSB7XHJcbiAgICAgICAgICAgIHRvb2x0aXBzW29wdGlvbi5pZF0gPSBvcHRpb25Ub29sdGlwcztcclxuICAgICAgICAgIH1cclxuXHJcbiAgICAgICAgICBpZiAoY3VycmVudEdyb3VwT3B0aW9uSWRzLmxlbmd0aCA9PT0gMCAmJiAhY3VycmVudE9wdGlvbklkKSB7XHJcbiAgICAgICAgICAgIC8vIG5vIHZpc2libGUgb3B0aW9uIGJlZm9yZVxyXG4gICAgICAgICAgICBpZiAoZ3JvdXBOYW1lKSB7XHJcbiAgICAgICAgICAgICAgLy8gb3B0aW9uIGdyb3VwXHJcbiAgICAgICAgICAgICAgY3VycmVudEdyb3VwTmFtZSA9IGdyb3VwTmFtZTtcclxuICAgICAgICAgICAgICBjdXJyZW50R3JvdXBPcHRpb25JZHMgPSBncm91cE9wdGlvbklkcztcclxuICAgICAgICAgICAgICB0aGlzLmNvbnNvbGUubG9nKGBQcm9kdWN0RGV0YWlscyAtIGN1cnJlbnRHcm91cE5hbWU6ICR7Y3VycmVudEdyb3VwTmFtZX0sIGN1cnJlbnRHcm91cE9wdGlvbklkczogJHtjdXJyZW50R3JvdXBPcHRpb25JZHN9YCk7XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgLy8gc3RhbmQtYWxvbmUgb3B0aW9uXHJcbiAgICAgICAgICAgICAgY3VycmVudE9wdGlvbklkID0gb3B0aW9uLmlkO1xyXG4gICAgICAgICAgICAgIHRoaXMuY29uc29sZS5sb2coYFByb2R1Y3REZXRhaWxzIC0gY3VycmVudE9wdGlvbklkOiAke2N1cnJlbnRPcHRpb25JZH1gKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgaWYgKGhpZGVPcHRpb24pIHtcclxuICAgICAgICAgIGhpZGVPcHRpb25JZHMucHVzaChvcHRpb24uaWQpO1xyXG4gICAgICAgIH1cclxuICAgICAgfSk7XHJcblxyXG4gICAgaWYgKGN1cnJlbnRHcm91cE9wdGlvbklkcy5sZW5ndGggPiAwICYmIGhpZGVPcHRpb25JZHMubGVuZ3RoID4gMCkge1xyXG4gICAgICAvLyByZW1vdmUgaGlkZGVuIG9wdGlvbnMgZnJvbSB0aGUgY3VycmVudCBncm91cFxyXG4gICAgICBjdXJyZW50R3JvdXBPcHRpb25JZHMgPSBjdXJyZW50R3JvdXBPcHRpb25JZHMuZmlsdGVyKChpZCkgPT4gIWhpZGVPcHRpb25JZHMuaW5jbHVkZXMoaWQpKTtcclxuICAgICAgdGhpcy5jb25zb2xlLmxvZyhgUHJvZHVjdERldGFpbHMgLSBjdXJyZW50R3JvdXBPcHRpb25JZHM6ICR7Y3VycmVudEdyb3VwT3B0aW9uSWRzfWApO1xyXG4gICAgfVxyXG5cclxuICAgIHRoaXMuY29uc29sZS5sb2coXCJQcm9kdWN0RGV0YWlscyAtIGN1cnJlbnRPcHRpb25JZDogXCIsIGN1cnJlbnRPcHRpb25JZCk7XHJcbiAgICB0aGlzLmNvbnNvbGUubG9nKFwiUHJvZHVjdERldGFpbHMgLSBjdXJyZW50R3JvdXBOYW1lOiBcIiwgY3VycmVudEdyb3VwTmFtZSk7XHJcbiAgICB0aGlzLmNvbnNvbGUubG9nKFwiUHJvZHVjdERldGFpbHMgLSBjdXJyZW50R3JvdXBPcHRpb25JZHM6IFwiLCBjdXJyZW50R3JvdXBPcHRpb25JZHMpO1xyXG4gICAgdGhpcy5jb25zb2xlLmxvZyhcIlByb2R1Y3REZXRhaWxzIC0gaGlkZU9wdGlvblZhbHVlczogXCIsIGhpZGVPcHRpb25WYWx1ZXMpO1xyXG5cclxuICAgIC8vIFN0b3JlIG5vbi1zYWxlIHByaWNlcyBvZiBvcHRpb24gdmFsdWVzXHJcbiAgICAvLyB0byB1c2Ugd2hlbiB1cGRhdGluZyBvcHRpb24gcHJpY2VzIG9ubHkgd2l0aG91dCB1cGRhdGUgdGhlIHdob2xlIG1vZGlmaWVycyB2aWV3XHJcbiAgICBPYmplY3QuYXNzaWduKHRoaXMuY3VzdG9tRmllbGROb25lU2FsZXMsIG5vbmVTYWxlcyk7XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBJRHMgb2Ygb3B0aW9ucyB0aGF0IHNob3VsZCBiZSBkaXNwbGF5ZWQgYXQgdGhlIGN1cnJlbnQgc3RlcFxyXG4gICAgICogQHR5cGUge0FycmF5PG51bWJlcj59XHJcbiAgICAgKi9cclxuICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1uZXN0ZWQtdGVybmFyeVxyXG4gICAgY29uc3Qgc2hvd09wdGlvbklkcyA9IGN1cnJlbnRHcm91cE9wdGlvbklkcy5sZW5ndGggPiAwID8gY3VycmVudEdyb3VwT3B0aW9uSWRzIDogY3VycmVudE9wdGlvbklkID8gW2N1cnJlbnRPcHRpb25JZF0gOiBbXTtcclxuXHJcbiAgICAvLyBzdG9yZSB0aGUgc2hvd24gb3B0aW9uIGlkcyBvZiB0aGUgY3VycmVudCBzdGVwIHRvIHRoZSBzdGFja1xyXG4gICAgLy8gaWYgbm90IHRoZSBzYW1lIGFzIHRoZSBwcmV2aW91cyBzdGVwLlxyXG4gICAgLy8gdGhpcyBpcyB1c2VkIHRvIG5hdmlnYXRlIGJhY2sgdG8gdGhlIHByZXZpb3VzIHN0ZXAuXHJcbiAgICBpZiAodGhpcy5zdGFja2VkU2hvd09wdGlvbklkcy5sZW5ndGggPT09IDAgfHwgIWFyZUFycmF5c0VxdWFsVW5vcmRlcmVkKHRoaXMuc3RhY2tlZFNob3dPcHRpb25JZHMuc2xpY2UoLTEpWzBdLCBzaG93T3B0aW9uSWRzKSkge1xyXG4gICAgICB0aGlzLnN0YWNrZWRTaG93T3B0aW9uSWRzLnB1c2goc2hvd09wdGlvbklkcyk7XHJcbiAgICAgIHRoaXMuY29uc29sZS5sb2coXCJQcm9kdWN0RGV0YWlscyAtIHN0YWNrZWRTaG93T3B0aW9uSWRzOiBcIiwgdGhpcy5zdGFja2VkU2hvd09wdGlvbklkcyk7XHJcbiAgICB9XHJcblxyXG4gICAgLy8gc2hvdyAvIGhpZGUgYmFjayBidXR0b25cclxuICAgIGlmICh0aGlzLnN0YWNrZWRTaG93T3B0aW9uSWRzLmxlbmd0aCA+IDEpIHtcclxuICAgICAgJG1vZGlmaWVyc01vZGFsQmFjay5zaG93KCk7XHJcbiAgICB9IGVsc2Uge1xyXG4gICAgICAkbW9kaWZpZXJzTW9kYWxCYWNrLmhpZGUoKTtcclxuICAgIH1cclxuXHJcbiAgICAvLyBzaG93IGZvb3RlciwgYW5kIGhpZGUgaXQgaWYgbm8gbW9yZSBvcHRpb24gc2hvd25cclxuICAgIGlmIChzaG93T3B0aW9uSWRzLmxlbmd0aCA+IDApIHtcclxuICAgICAgJG1vZGlmaWVyc01vZGFsRm9vdGVyLnNob3coKTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgICRtb2RpZmllcnNNb2RhbEZvb3Rlci5oaWRlKCk7XHJcbiAgICB9XHJcblxyXG4gICAgLy8gVXBkYXRlIG1vZGFsIHRpdGxlIGZyb20gdGhlIGN1c3RvbSBmaWVsZCBgX19AZ3JvdXAgKGdyb3VwIG5hbWUpYCBvciBvcHRpb24gZGlzcGxheSBuYW1lXHJcbiAgICBpZiAoY3VycmVudEdyb3VwTmFtZSkge1xyXG4gICAgICAkbW9kaWZpZXJzTW9kYWxUaXRsZS5odG1sKGN1cnJlbnRHcm91cE5hbWUpO1xyXG4gICAgfSBlbHNlIGlmIChzaG93T3B0aW9uSWRzLmxlbmd0aCA9PT0gMSkge1xyXG4gICAgICBjb25zdCB0aXRsZSA9IG9wdGlvblJlbmFtZXNbc2hvd09wdGlvbklkc1swXV0gfHwgdGhpcy5wcm9kdWN0T3B0aW9ucy5maW5kKCh7IGlkIH0pID0+IGlkID09PSBzaG93T3B0aW9uSWRzWzBdKT8uZGlzcGxheV9uYW1lO1xyXG4gICAgICAkbW9kaWZpZXJzTW9kYWxUaXRsZS50ZXh0KHRpdGxlKTtcclxuICAgIH1cclxuXHJcbiAgICAvLyBoaWRlIHRoZSBvcHRpb24gbmFtZSB3aGVuIGhlcmUgaXMgb25seSAxIG9wdGlvbiBzaG93biBpbiB0aGUgY3VycmVudCBzdGVwXHJcbiAgICBpZiAoc2hvd09wdGlvbklkcy5sZW5ndGggPT09IDEpIHtcclxuICAgICAgJG1vZGlmaWVyc01vZGFsT3B0aW9ucy5maW5kKGBbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS1pZD1cIiR7c2hvd09wdGlvbklkc1swXX1cIl0gLmZvcm0tbGFiZWxgKS5maXJzdCgpLmhpZGUoKTtcclxuICAgIH0gZWxzZSB7XHJcbiAgICAgICRtb2RpZmllcnNNb2RhbE9wdGlvbnMuZmluZChcIltkYXRhLXByb2R1Y3QtYXR0cmlidXRlLWlkXSAuZm9ybS1sYWJlbFwiKS5maXJzdCgpLnNob3coKTtcclxuICAgIH1cclxuXHJcbiAgICAvLyBEaXNwbGF5IGN1cnJlbnQgcHJvZHVjdCBvcHRpb25zXHJcbiAgICAkbW9kaWZpZXJzTW9kYWxPcHRpb25zXHJcbiAgICAgIC5maW5kKFwiW2RhdGEtcHJvZHVjdC1hdHRyaWJ1dGUtaWRdXCIpXHJcbiAgICAgIC5hZGRDbGFzcyhcIl9zaG93XCIpXHJcbiAgICAgIC5maWx0ZXIoKF8sIGVsKSA9PiAhc2hvd09wdGlvbklkcy5pbmNsdWRlcyhOdW1iZXIoJChlbCkuZGF0YShcInByb2R1Y3QtYXR0cmlidXRlLWlkXCIpKSkpXHJcbiAgICAgIC5yZW1vdmVDbGFzcyhcIl9zaG93XCIpO1xyXG5cclxuICAgIC8vIFJlbmFtZSB0aGUgc2hvd24gb3B0aW9ucyBpZiBuZWVkZWRcclxuICAgIHNob3dPcHRpb25JZHMuZm9yRWFjaCgob3B0aW9uSWQpID0+IHtcclxuICAgICAgY29uc3QgbmV3TmFtZSA9IG9wdGlvblJlbmFtZXNbb3B0aW9uSWRdO1xyXG4gICAgICBpZiAobmV3TmFtZSkge1xyXG4gICAgICAgICRtb2RpZmllcnNNb2RhbE9wdGlvbnMuZmluZChgW2RhdGEtcHJvZHVjdC1hdHRyaWJ1dGUtaWQ9XCIke29wdGlvbklkfVwiXSAuZm9ybS1sYWJlbGApLmZpcnN0KCkuaHRtbChuZXdOYW1lKTtcclxuICAgICAgfVxyXG4gICAgfSk7XHJcblxyXG4gICAgLy8gU2hvdyB0b29sdGlwIGZvciBncm91cFxyXG4gICAgaWYgKGN1cnJlbnRHcm91cE5hbWUpIHtcclxuICAgICAgbGV0IGdyb3VwVG9vbHRpcCA9IFwiXCI7XHJcblxyXG4gICAgICB0aGlzLmN1c3RvbUZpZWxkcy5mb3JFYWNoKChjdXN0b21GaWVsZCkgPT4ge1xyXG4gICAgICAgIGlmICghZ3JvdXBUb29sdGlwKSB7XHJcbiAgICAgICAgICBncm91cFRvb2x0aXAgPSB0aGlzLmN1c3RvbUZpZWxkTWF0Y2hUb29sdGlwR3JvdXAoeyBjdXN0b21GaWVsZCwgZ3JvdXBOYW1lOiBjdXJyZW50R3JvdXBOYW1lIH0pO1xyXG4gICAgICAgIH1cclxuICAgICAgfSk7XHJcblxyXG4gICAgICBpZiAoZ3JvdXBUb29sdGlwKSB7XHJcbiAgICAgICAgY29uc3QgJHRvb2x0aXAgPSAkKHRoaXMub3B0aW9uVG9vbHRpcFRlbXBsYXRlLnJlcGxhY2UoXCI8JXRvb2x0aXAlPlwiLCBncm91cFRvb2x0aXApKTtcclxuICAgICAgICAkbW9kaWZpZXJzTW9kYWxUaXRsZS5hcHBlbmQoJHRvb2x0aXApO1xyXG4gICAgICB9XHJcbiAgICB9XHJcblxyXG4gICAgLy8gUG9wdWxhdGUgZGVmYXVsdCB2YWx1ZXMgZm9yIHNob3duIG9wdGlvbnMgYW5kIGRpc3BsYXkgQ29udGludWUgYnV0dG9uIGlmIG5lZWRlZC5cclxuICAgIGlmIChzaG93T3B0aW9uSWRzLmxlbmd0aCA+IDApIHtcclxuICAgICAgdGhpcy5wb3B1bGF0ZURlZmF1bHRPcHRpb25WYWx1ZXMoc2hvd09wdGlvbklkcywgJG1vZGlmaWVyc01vZGFsT3B0aW9ucywgJG1vZGlmaWVyc01vZGFsQ29udGludWUpO1xyXG4gICAgfVxyXG5cclxuICAgIC8vIFNob3cgdG9vbHRpcCBmb3Igb3B0aW9ucyBhbmQgb3B0aW9uIHZhbHVlc1xyXG4gICAgaWYgKHNob3dPcHRpb25JZHMubGVuZ3RoID4gMCkge1xyXG4gICAgICB0aGlzLnNob3dPcHRpb25Ub29sdGlwcygkbW9kaWZpZXJzTW9kYWxPcHRpb25zLCAkbW9kaWZpZXJzTW9kYWxUaXRsZSwgdG9vbHRpcHMsIHRvb2x0aXBIZWFkaW5ncywgc2hvd09wdGlvbklkcyk7XHJcbiAgICB9XHJcblxyXG4gICAgLy8gRGlzcGxheSBwcmljZXMgZm9yIG9wdGlvbnMgYW5kIG9wdGlvbiB2YWx1ZXNcclxuICAgIGlmICghaWdub3JlQVBJQ2FsbCkge1xyXG4gICAgICBpZiAoc2hvd09wdGlvbklkcy5sZW5ndGggPiAwKSB7XHJcbiAgICAgICAgdGhpcy5kaXNwbGF5U2hvd09wdGlvblByaWNlc1ByZWxvYWRlcigkbW9kaWZpZXJzTW9kYWxPcHRpb25zLCAkbW9kaWZpZXJzTW9kYWxTdWJ0b3RhbCwgc2hvd09wdGlvbklkcyk7XHJcbiAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgLy8gc2hvdyBzdW1tYXJ5IGJ1dCBwcmVsb2FkZXIgZm9yIHByaWNlc1xyXG4gICAgICAgIHRoaXMuc2hvd1N1bW1hcnkoJG1vZGlmaWVyc01vZGFsT3B0aW9ucywgJG1vZGlmaWVyc01vZGFsU3VtbWFyeSwgJG1vZGlmaWVyc01vZGFsU3VidG90YWwsICRtb2RpZmllcnNNb2RhbFRpdGxlLCAkYWRkVG9DYXJ0V3JhcHBlciwgZm9ybURhdGEsIHRydWUpO1xyXG4gICAgICB9XHJcblxyXG4gICAgICBhd2FpdCB0aGlzLnNob3dPcHRpb25QcmljZXMoJG1vZGlmaWVyc01vZGFsT3B0aW9ucywgJG1vZGlmaWVyc01vZGFsU3VidG90YWwsIHNob3dPcHRpb25JZHMsIGZvcm1EYXRhLCBub25lU2FsZXMpO1xyXG4gICAgfVxyXG5cclxuICAgIC8vIFNob3cgc3VtbWFyeSBjb250ZW50IGlmIG5vIG9wdGlvbiB2aXNpYmxlIG9uIHRoZSBjdXJyZW50IHN0ZXBcclxuICAgIGlmIChzaG93T3B0aW9uSWRzLmxlbmd0aCA9PT0gMCkge1xyXG4gICAgICB0aGlzLnNob3dTdW1tYXJ5KCRtb2RpZmllcnNNb2RhbE9wdGlvbnMsICRtb2RpZmllcnNNb2RhbFN1bW1hcnksICRtb2RpZmllcnNNb2RhbFN1YnRvdGFsLCAkbW9kaWZpZXJzTW9kYWxUaXRsZSwgJGFkZFRvQ2FydFdyYXBwZXIsIGZvcm1EYXRhKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIFZhbGlkYXRlIHJlcXVpcmVkIHZhcmlhbnQgb3B0aW9ucyBhbmQgcmVwb3J0IGVycm9yIGZvciB0aGUgZmlyc3QgaW52YWxpZCBvcHRpb24uXHJcbiAgICpcclxuICAgKiBAcmV0dXJucyB7Ym9vbGVhbn1cclxuICAgKi9cclxuICB2YWxpZGF0ZVZhcmlhbnRPcHRpb25zKCkge1xyXG4gICAgY29uc3QgJGZvcm0gPSB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtY2FydC1pdGVtLWFkZF1cIik7XHJcbiAgICBjb25zdCBmb3JtRGF0YSA9IG5ldyBGb3JtRGF0YSgkZm9ybVswXSk7XHJcblxyXG4gICAgY29uc3QgaW52YWxpZCA9IHRoaXMucHJvZHVjdE9wdGlvbnNcclxuICAgICAgLmZpbHRlcigoeyBzdGF0ZSB9KSA9PiBzdGF0ZSA9PT0gXCJ2YXJpYW50X29wdGlvblwiKVxyXG4gICAgICAuZmluZCgob3B0aW9uKSA9PiB7XHJcbiAgICAgICAgaWYgKG9wdGlvbi5yZXF1aXJlZCkge1xyXG4gICAgICAgICAgY29uc3QgdmFsdWUgPSBmb3JtRGF0YS5nZXQoYGF0dHJpYnV0ZVske29wdGlvbi5pZH1dYCk7XHJcbiAgICAgICAgICBpZiAoIXZhbHVlKSB7XHJcbiAgICAgICAgICAgIHRoaXMuY29uc29sZS5sb2coYFByb2R1Y3REZXRhaWxzIC0gUmVxdWlyZWQgb3B0aW9uIFwiJHtvcHRpb24uZGlzcGxheV9uYW1lfVwiIGlzIG5vdCBzZWxlY3RlZGApO1xyXG4gICAgICAgICAgICByZXR1cm4gdHJ1ZTtcclxuICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xyXG4gICAgICB9KTtcclxuXHJcbiAgICBpZiAoaW52YWxpZCkge1xyXG4gICAgICBjb25zdCBlbCA9ICRmb3JtLmZpbmQoYFtuYW1lPVwiYXR0cmlidXRlWyR7aW52YWxpZC5pZH1dXCJdYClbMF07XHJcbiAgICAgIGVsLnJlcG9ydFZhbGlkaXR5KCk7XHJcbiAgICAgIHJldHVybiBmYWxzZTtcclxuICAgIH1cclxuXHJcbiAgICByZXR1cm4gdHJ1ZTtcclxuICB9XHJcblxyXG4gIGdvQmFja1N0ZXAoKSB7XHJcbiAgICBjb25zdCAkZm9ybSA9IHRoaXMuJHNjb3BlLmZpbmQoXCJbZGF0YS1jYXJ0LWl0ZW0tYWRkXVwiKTtcclxuICAgIGNvbnN0ICRwcm9kdWN0T3B0aW9uc0VsID0gJGZvcm0uZmluZChcIltkYXRhLXByb2R1Y3Qtb3B0aW9uLWNoYW5nZV1cIik7XHJcbiAgICBjb25zdCAkbW9kaWZpZXJzTW9kYWxPcHRpb25zID0gJHByb2R1Y3RPcHRpb25zRWwuZmluZChcIltkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC1vcHRpb25zXVwiKTtcclxuXHJcbiAgICBjb25zdCBzaG93T3B0aW9uSWRzID0gW1xyXG4gICAgICAuLi50aGlzLnN0YWNrZWRTaG93T3B0aW9uSWRzLnBvcCgpLCAvLyBjdXJyZW50IHN0ZXAncyBzaG93biBvcHRpb24gaWRzXHJcbiAgICAgIC4uLnRoaXMuc3RhY2tlZFNob3dPcHRpb25JZHMucG9wKCksIC8vIHByZXZpb3VzIHN0ZXAncyBzaG93biBvcHRpb24gaWRzXHJcbiAgICBdO1xyXG5cclxuICAgIC8vIHJlc2V0IHZhbHVlcyBvZiBzaG93biBvcHRpb24gaWRzIGluIGN1cnJlbnQgc3RlcCAmIHByZXZpb3VzIHN0ZXBcclxuICAgIC8vIHRvIGRpc3BsYXkgcHJldmlvdXMgc3RlcCBhZ2Fpbi5cclxuICAgIGlmIChzaG93T3B0aW9uSWRzKSB7XHJcbiAgICAgIGNvbnN0ICRvcHRpb24gPSAkbW9kaWZpZXJzTW9kYWxPcHRpb25zLmZpbmQoXCJbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS1pZF1cIikuZmlsdGVyKChfaSwgZWwpID0+IHNob3dPcHRpb25JZHMuaW5jbHVkZXMoTnVtYmVyKCQoZWwpLmF0dHIoXCJkYXRhLXByb2R1Y3QtYXR0cmlidXRlLWlkXCIpKSkpO1xyXG5cclxuICAgICAgJG9wdGlvbi5maW5kKFwiaW5wdXQsIHNlbGVjdCwgdGV4dGFyZWFcIikubm90KCdbdHlwZT1cImNoZWNrYm94XCJdLCBbdHlwZT1cInJhZGlvXCJdLCBbdHlwZT1cImZpbGVcIl0nKS5maWx0ZXIoJ1tuYW1lXj1cImF0dHJpYnV0ZVwiXScpLnZhbChcIlwiKTtcclxuXHJcbiAgICAgICRvcHRpb24uZmluZCgnaW5wdXRbdHlwZT1cImNoZWNrYm94XCJdLCBpbnB1dFt0eXBlPVwicmFkaW9cIl0nKS5maWx0ZXIoJ1tuYW1lXj1cImF0dHJpYnV0ZVwiXScpLnByb3AoXCJjaGVja2VkXCIsIGZhbHNlKTtcclxuXHJcbiAgICAgICRvcHRpb24uZmluZCgnW25hbWVePVwiYXR0cmlidXRlXCJdJykucmVtb3ZlQXR0cihcImRhdGEtZmllbGQtc2hvd25cIik7XHJcblxyXG4gICAgICB0aGlzLm1hbnVhbFVwZGF0ZU1vZGlmaWVyc1ZpZXcgPSBmYWxzZTtcclxuXHJcbiAgICAgIC8vIGltbWVkaWF0ZWx5IHVwZGF0ZSBkaXNwbGF5IHByZXZpb3VzIG9wdGlvbnMgb24gbW9kaWZpZXJzIG1vZGFsXHJcbiAgICAgIHRoaXMudXBkYXRlTW9kaWZpZXJzVmlldyh7IGlnbm9yZUFQSUNhbGw6IHRydWUgfSk7XHJcblxyXG4gICAgICAvLyB0cmlnZ2VyIGNoYW5nZSBldmVudCB0byB1cGRhdGUgcHJpY2VzICYgZGF0YSBiZWxvbmdzIHRvIEJDXHJcbiAgICAgICRwcm9kdWN0T3B0aW9uc0VsLnRyaWdnZXIoXCJjaGFuZ2VcIik7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBDaGVjayBpZiB0aGUgb3B0aW9uIHNob3VsZCBiZSBoaWRkZW4gYmFzZWQgb24gdGhlIGN1c3RvbSBmaWVsZCBgX19AaGlkZV9pZmBcclxuICAgKlxyXG4gICAqIEBwYXJhbSB7e1xyXG4gICAqICAgY3VzdG9tRmllbGQ6IHtcclxuICAgKiAgICAgbmFtZTogc3RyaW5nLFxyXG4gICAqICAgICB2YWx1ZTogc3RyaW5nLFxyXG4gICAqICAgfSxcclxuICAgKiAgIGZvcm1EYXRhOiBGb3JtRGF0YSxcclxuICAgKiAgIG9wdGlvbjoge1xyXG4gICAqICAgICBpZDogTnVtYmVyLFxyXG4gICAqICAgICBkaXNwbGF5X25hbWU6IHN0cmluZyxcclxuICAgKiAgICAgdmFsdWVzOiBbe1xyXG4gICAqICAgICAgIGlkOiBOdW1iZXIsXHJcbiAgICogICAgICAgbGFiZWw6IHN0cmluZyxcclxuICAgKiAgICAgfV1cclxuICAgKiAgIH1cclxuICAgKiB9fSBwYXJhbTBcclxuICAgKiBAcmV0dXJucyB7eyBoaWRlT3B0aW9uOiBib29sZWFuLCBoaWRlT3B0aW9uVmFsdWVzOiBBcnJheTx7b3B0aW9uSWQ6IG51bWJlciwgdmFsdWVJZDogbnVtYmVyfT4gfSB8IHVuZGVmaW5lZH1cclxuICAgKi9cclxuICBjdXN0b21GaWVsZE1hdGNoSGlkZUlmKHsgY3VzdG9tRmllbGQsIGZvcm1EYXRhLCBvcHRpb24gfSkge1xyXG4gICAgdGhpcy5jb25zb2xlLmxvZyhgUHJvZHVjdERldGFpbHMgLSBjdXN0b21GaWVsZE1hdGNoSGlkZUlmOiBjZl9uYW1lID0gJHtjdXN0b21GaWVsZC5uYW1lfSA7IG9wX25hbWUgPSAke29wdGlvbi5kaXNwbGF5X25hbWV9YCk7XHJcbiAgICBsZXQgaGlkZU9wdGlvbiA9IGZhbHNlO1xyXG4gICAgY29uc3QgaGlkZU9wdGlvblZhbHVlcyA9IFtdO1xyXG5cclxuICAgIGNvbnN0IG0gPSBjdXN0b21GaWVsZC5uYW1lLm1hdGNoKC9eX19AaGlkZV9pZlxccysoLiopJC9pKTtcclxuICAgIGlmICghbSkgcmV0dXJuO1xyXG5cclxuICAgIC8qKlxyXG4gICAgICogQHR5cGUge0FycmF5PHtuYW1lOiBzdHJpbmcsIHZhbHVlOiBzdHJpbmd9Pn1cclxuICAgICAqL1xyXG4gICAgY29uc3QgaGlkZUlmT3B0aW9ucyA9IG1bMV1cclxuICAgICAgLnNwbGl0KFwiO1wiKVxyXG4gICAgICAubWFwKChrdikgPT4ga3Yuc3BsaXQoXCI6XCIsIDIpKVxyXG4gICAgICAubWFwKChba2V5LCB2YWx1ZV0pID0+ICh7XHJcbiAgICAgICAgbmFtZToga2V5LnRyaW0oKSxcclxuICAgICAgICB2YWx1ZTogdmFsdWUgPyB2YWx1ZS50cmltKCkgOiB1bmRlZmluZWQsXHJcbiAgICAgIH0pKTtcclxuICAgIHRoaXMuY29uc29sZS5sb2coYFByb2R1Y3REZXRhaWxzIC0gaGlkZUlmT3B0aW9uczogJHtoaWRlSWZPcHRpb25zLm1hcCgoeyBuYW1lLCB2YWx1ZSB9KSA9PiAodmFsdWUgPyBgJHtuYW1lfTogJHt2YWx1ZX1gIDogbmFtZSkpLmpvaW4oXCI7IFwiKX1gKTtcclxuXHJcbiAgICAvKipcclxuICAgICAqIEB0eXBlIHtBcnJheTx7bmFtZTogc3RyaW5nLCB2YWx1ZTogc3RyaW5nfT59XHJcbiAgICAgKi9cclxuICAgIGNvbnN0IHRoZW5PcHRpb25zID0gY3VzdG9tRmllbGQudmFsdWVcclxuICAgICAgLnNwbGl0KFwiO1wiKVxyXG4gICAgICAubWFwKChrdikgPT4ga3Yuc3BsaXQoXCI6XCIsIDIpKVxyXG4gICAgICAubWFwKChba2V5LCB2YWx1ZV0pID0+ICh7XHJcbiAgICAgICAgbmFtZToga2V5LnRyaW0oKSxcclxuICAgICAgICB2YWx1ZTogdmFsdWUgPyB2YWx1ZS50cmltKCkgOiB1bmRlZmluZWQsXHJcbiAgICAgIH0pKTtcclxuICAgIHRoaXMuY29uc29sZS5sb2coYFByb2R1Y3REZXRhaWxzIC0gdGhlbk9wdGlvbnM6ICR7dGhlbk9wdGlvbnMubWFwKCh7IG5hbWUsIHZhbHVlIH0pID0+ICh2YWx1ZSA/IGAke25hbWV9OiAke3ZhbHVlfWAgOiBuYW1lKSkuam9pbihcIjsgXCIpfWApO1xyXG5cclxuICAgIC8qKlxyXG4gICAgICogRmxhZyB0byBjaGVjayBpZiBvcHRpb246dmFsdWUgaW4gdGhlIGN1c3RvbSBmaWVsZCBgX19AaGlkZV9pZmAgbWF0Y2hlcyB3aXRoIGN1cnJlbnQgZm9ybSBkYXRhXHJcbiAgICAgKiBAdHlwZSB7Ym9vbGVhbn1cclxuICAgICAqL1xyXG4gICAgbGV0IGhpZGVJZk1hdGNoID0gZmFsc2U7XHJcblxyXG4gICAgLy8gY2hlY2sgd2hldGhlciBvcHRpb246dmFsdWUgaW4gY3VzdG9tIGZpZWxkIGBfX0BoaWRlX2lmYCBtYXRjaGVzIHdpdGggY3VycmVudCBmb3JtIGRhdGFcclxuICAgIGhpZGVJZk9wdGlvbnMuZm9yRWFjaCgoeyBuYW1lLCB2YWx1ZSB9KSA9PiB7XHJcbiAgICAgIGNvbnN0IFtvcHRpb25JZCwgdmFsdWVJZF0gPSB0aGlzLmZpbmRPcHRpb25WYWx1ZShuYW1lLCB2YWx1ZSk7XHJcbiAgICAgIGNvbnN0IGZvcm1WYWx1ZSA9IE51bWJlcihmb3JtRGF0YS5nZXRBbGwoYGF0dHJpYnV0ZVske29wdGlvbklkfV1gKS5zbGljZSgtMSlbMF0pO1xyXG5cclxuICAgICAgaWYgKGZvcm1WYWx1ZSA9PT0gdmFsdWVJZCkge1xyXG4gICAgICAgIGhpZGVJZk1hdGNoID0gdHJ1ZTtcclxuICAgICAgfVxyXG4gICAgfSk7XHJcbiAgICB0aGlzLmNvbnNvbGUubG9nKFwiUHJvZHVjdERldGFpbHMgLSBoaWRlSWZNYXRjaDogXCIsIGhpZGVJZk1hdGNoKTtcclxuXHJcbiAgICBpZiAoaGlkZUlmTWF0Y2gpIHtcclxuICAgICAgLy8gQ2hlY2sgaWYgdGhlIGN1cnJlbnQgb3B0aW9uIHNob3VsZCBiZSBoaWRkZW4gd2hlbiBtYXRjaGluZyB3aXRoIHRoZSB2YWx1ZSBvZiB0aGUgY3VzdG9tIGZpZWxkIGBfX0BoaWRlX2lmYFxyXG4gICAgICB0aGVuT3B0aW9ucy5mb3JFYWNoKCh7IG5hbWUsIHZhbHVlIH0pID0+IHtcclxuICAgICAgICBpZiAoZXF1YWxPcHRpb25TdHJpbmcob3B0aW9uLmRpc3BsYXlfbmFtZSwgbmFtZSkpIHtcclxuICAgICAgICAgIGlmICghdmFsdWUpIHtcclxuICAgICAgICAgICAgLy8gaWYgY3VzdG9tIGZpZWxkIHZhbHVlIGNvbnRhaW4gb3B0aW9uIG5hbWUgd2l0aG91dCB2YWx1ZSwgdGhlbiBoaWRlIHRoZSB3aG9sZSBvcHRpb25cclxuICAgICAgICAgICAgaGlkZU9wdGlvbiA9IHRydWU7XHJcbiAgICAgICAgICAgIHRoaXMuY29uc29sZS5sb2coXCJQcm9kdWN0RGV0YWlscyAtIGhpZGVPcHRpb246IFwiLCBoaWRlT3B0aW9uKTtcclxuICAgICAgICAgIH0gZWxzZSBpZiAob3B0aW9uLnZhbHVlcykge1xyXG4gICAgICAgICAgICAvLyBvdGhlcndpc2UsIGhpZGUgdGhlIHNwZWNpZmljIHZhbHVlc1xyXG4gICAgICAgICAgICBvcHRpb24udmFsdWVzLmZvckVhY2goKHsgbGFiZWwsIGlkIH0pID0+IHtcclxuICAgICAgICAgICAgICBpZiAoZXF1YWxPcHRpb25TdHJpbmcobGFiZWwsIHZhbHVlKSkge1xyXG4gICAgICAgICAgICAgICAgY29uc3QgX2hpZGVPcHRpb25WYWx1ZSA9IHtcclxuICAgICAgICAgICAgICAgICAgb3B0aW9uSWQ6IG9wdGlvbi5pZCxcclxuICAgICAgICAgICAgICAgICAgdmFsdWVJZDogaWQsXHJcbiAgICAgICAgICAgICAgICB9O1xyXG4gICAgICAgICAgICAgICAgaGlkZU9wdGlvblZhbHVlcy5wdXNoKF9oaWRlT3B0aW9uVmFsdWUpO1xyXG4gICAgICAgICAgICAgICAgdGhpcy5jb25zb2xlLmxvZyhcIlByb2R1Y3REZXRhaWxzIC0gaGlkZU9wdGlvblZhbHVlOiBcIiwgX2hpZGVPcHRpb25WYWx1ZSk7XHJcbiAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICB9KTtcclxuICAgICAgICAgIH1cclxuICAgICAgICB9XHJcbiAgICAgIH0pO1xyXG4gICAgfVxyXG5cclxuICAgIGlmIChoaWRlT3B0aW9uIHx8IGhpZGVPcHRpb25WYWx1ZXMubGVuZ3RoID4gMCkge1xyXG4gICAgICByZXR1cm4geyBoaWRlT3B0aW9uLCBoaWRlT3B0aW9uVmFsdWVzIH07XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBDaGVjayBpZiB0aGUgb3B0aW9uIGJlbG9uZ3MgdG8gdGhlIGdyb3VwIGluIHRoZSBjdXN0b20gZmllbGQgYF9fQGdyb3VwYFxyXG4gICAqXHJcbiAgICogQHBhcmFtIHt7XHJcbiAgICogICBjdXN0b21GaWVsZDoge1xyXG4gICAqICAgICBuYW1lOiBzdHJpbmcsXHJcbiAgICogICAgIHZhbHVlOiBzdHJpbmcsXHJcbiAgICogICB9LFxyXG4gICAqICAgb3B0aW9uOiB7XHJcbiAgICogICAgIGlkOiBOdW1iZXIsXHJcbiAgICogICB9LFxyXG4gICAqIEByZXR1cm5zIHt7IGdyb3VwTmFtZTogc3RyaW5nLCBncm91cE9wdGlvbklkczogQXJyYXk8bnVtYmVyPiB9IHwgdW5kZWZpbmVkfVxyXG4gICAqL1xyXG4gIGN1c3RvbUZpZWxkTWF0Y2hHcm91cCh7IGN1c3RvbUZpZWxkLCBvcHRpb24gfSkge1xyXG4gICAgY29uc3QgbSA9IGN1c3RvbUZpZWxkLm5hbWUubWF0Y2goL15fX0Bncm91cFxccysoLiopJC9pKTtcclxuICAgIGlmIChtKSB7XHJcbiAgICAgIGNvbnN0IGdyb3VwTmFtZSA9IG1bMV0udHJpbSgpO1xyXG4gICAgICBjb25zdCBncm91cE9wdGlvbklkcyA9IGN1c3RvbUZpZWxkLnZhbHVlXHJcbiAgICAgICAgLnNwbGl0KFwiO1wiKVxyXG4gICAgICAgIC5tYXAoKHMpID0+IHMudHJpbSgpKSAvLyBvcHRpb24gbmFtZXNcclxuICAgICAgICAubWFwKChvcHRpb25OYW1lKSA9PiB0aGlzLnByb2R1Y3RPcHRpb25zLmZpbmQoKHsgZGlzcGxheV9uYW1lIH0pID0+IGVxdWFsT3B0aW9uU3RyaW5nKGRpc3BsYXlfbmFtZSwgb3B0aW9uTmFtZSkpPy5pZClcclxuICAgICAgICAuZmlsdGVyKChpZCkgPT4gaWQpO1xyXG5cclxuICAgICAgaWYgKGdyb3VwT3B0aW9uSWRzLmluY2x1ZGVzKG9wdGlvbi5pZCkpIHtcclxuICAgICAgICAvLyBvcHRpb24gYmVsb25ncyB0byB0aGUgZ3JvdXAgaW4gdGhpcyBjdXN0b20gZmllbGRcclxuICAgICAgICB0aGlzLmNvbnNvbGUubG9nKGBQcm9kdWN0RGV0YWlscyAtIGdyb3VwTmFtZTogJHtncm91cE5hbWV9LCBncm91cE9wdGlvbklkczogJHtncm91cE9wdGlvbklkc31gKTtcclxuICAgICAgICByZXR1cm4geyBncm91cE5hbWUsIGdyb3VwT3B0aW9uSWRzIH07XHJcbiAgICAgIH1cclxuICAgIH1cclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIENoZWNrIGlmIHRoZSBvcHRpb24gdmFsdWUgaGFzIGEgdG9vbHRpcCBpbiB0aGUgY3VzdG9tIGZpZWxkIGBfX0B0b29sdGlwIG5hbWVbOnZhbHVlXSA9IHRvb2x0aXBgXHJcbiAgICpcclxuICAgKiBAcGFyYW0ge3tcclxuICAgKiAgIGN1c3RvbUZpZWxkOiB7XHJcbiAgICogICAgIG5hbWU6IHN0cmluZyxcclxuICAgKiAgICAgdmFsdWU6IHN0cmluZyxcclxuICAgKiAgIH1cclxuICAgKiAgIG9wdGlvbjoge1xyXG4gICAqICAgICBkaXNwbGF5X25hbWUsXHJcbiAgICogICAgIHZhbHVlczogW3tcclxuICAgKiAgICAgICBsYWJlbFxyXG4gICAqICAgICB9XVxyXG4gICAqICAgfVxyXG4gICAqIH19IHBhcmFtMFxyXG4gICAqIEByZXR1cm5zIHt7IHRvb2x0aXA6IHN0cmluZyB9IHwgeyB2YWx1ZVRvb2x0aXBzOiB7IFt2YWx1ZUlkOiBudW1iZXJdOiBzdHJpbmcgfSB9IHwgdW5kZWZpbmVkfVxyXG4gICAqL1xyXG4gIGN1c3RvbUZpZWxkTWF0Y2hUb29sdGlwKHsgY3VzdG9tRmllbGQsIG9wdGlvbiB9KSB7XHJcbiAgICBjb25zdCBtID0gY3VzdG9tRmllbGQubmFtZS5tYXRjaCgvXl9fQHRvb2x0aXBcXHMrKC4qKSQvaSk7XHJcbiAgICBpZiAobSkge1xyXG4gICAgICBjb25zdCBbbmFtZSwgdmFsdWVdID0gbVsxXS5zcGxpdChcIjpcIiwgMikubWFwKChzKSA9PiBzLnRyaW0oKSk7XHJcbiAgICAgIGNvbnN0IHRvb2x0aXAgPSBjdXN0b21GaWVsZC52YWx1ZTtcclxuXHJcbiAgICAgIC8vIHN0b3AgaWYgbm90IG1hdGNoIG9wdGlvbiBuYW1lXHJcbiAgICAgIGlmICghbmFtZSB8fCAhZXF1YWxPcHRpb25TdHJpbmcob3B0aW9uLmRpc3BsYXlfbmFtZSwgbmFtZSkpIHJldHVybjtcclxuXHJcbiAgICAgIGlmICghdmFsdWUpIHtcclxuICAgICAgICAvLyB0b29sdGlwIGZvciBvcHRpb24gbmFtZVxyXG4gICAgICAgIHRoaXMuY29uc29sZS5sb2coYFByb2R1Y3REZXRhaWxzIC0gdG9vbHRpcCBmb3Igb3B0aW9uIFwiJHtuYW1lfVwiID0gXCJcIlwiJHt0b29sdGlwfVwiXCJcImApO1xyXG4gICAgICAgIHJldHVybiB7IHRvb2x0aXAgfTtcclxuICAgICAgfVxyXG5cclxuICAgICAgY29uc3QgdmFsdWVUb29sdGlwcyA9IHt9O1xyXG5cclxuICAgICAgLy8gdG9vbHRpcCBmb3Igb3B0aW9uIHZhbHVlXHJcbiAgICAgIG9wdGlvbi52YWx1ZXMuZm9yRWFjaCgoeyBpZCwgbGFiZWwgfSkgPT4ge1xyXG4gICAgICAgIGlmIChlcXVhbE9wdGlvblN0cmluZyhsYWJlbCwgdmFsdWUpKSB7XHJcbiAgICAgICAgICB0aGlzLmNvbnNvbGUubG9nKGBQcm9kdWN0RGV0YWlscyAtIHRvb2x0aXAgZm9yIG9wdGlvbiBcIiR7bmFtZX0gOiAke3ZhbHVlfVwiID0gXCJcIlwiJHt0b29sdGlwfVwiXCJcImApO1xyXG4gICAgICAgICAgdmFsdWVUb29sdGlwc1tpZF0gPSB0b29sdGlwO1xyXG4gICAgICAgIH1cclxuICAgICAgfSk7XHJcblxyXG4gICAgICByZXR1cm4geyB2YWx1ZVRvb2x0aXBzIH07XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBDaGVjayBpZiB0aGUgZ3JvdXAgaGFzIGEgdG9vbHRpcCBpbiB0aGUgY3VzdG9tIGZpZWxkIGBfX0B0b29sdGlwIChncm91cCBuYW1lKSA9IHRvb2x0aXBgXHJcbiAgICogQHBhcmFtIHt7XHJcbiAgICogICBjdXN0b21GaWVsZDoge1xyXG4gICAqICAgICBuYW1lOiBzdHJpbmcsXHJcbiAgICogICAgIHZhbHVlOiBzdHJpbmcsXHJcbiAgICogICB9LFxyXG4gICAqICAgZ3JvdXBOYW1lOiBzdHJpbmdcclxuICAgKiB9fSBwYXJhbTBcclxuICAgKiBAcmV0dXJucyB7c3RyaW5nIHwgdW5kZWZpbmVkfVxyXG4gICAqL1xyXG4gIGN1c3RvbUZpZWxkTWF0Y2hUb29sdGlwR3JvdXAoeyBjdXN0b21GaWVsZCwgZ3JvdXBOYW1lIH0pIHtcclxuICAgIGNvbnN0IG0gPSBjdXN0b21GaWVsZC5uYW1lLm1hdGNoKC9eX19AdG9vbHRpcFxccysoLiopJC9pKTtcclxuICAgIGlmIChtKSB7XHJcbiAgICAgIGNvbnN0IG5hbWUgPSBtWzFdLnRyaW0oKTtcclxuICAgICAgY29uc3QgdG9vbHRpcCA9IGN1c3RvbUZpZWxkLnZhbHVlO1xyXG5cclxuICAgICAgLy8gc3RvcCBpZiBub3QgbWF0Y2ggZ3JvdXAgbmFtZVxyXG4gICAgICBpZiAoIW5hbWUgfHwgIWVxdWFsT3B0aW9uU3RyaW5nKGdyb3VwTmFtZSwgbmFtZSkpIHJldHVybjtcclxuXHJcbiAgICAgIHRoaXMuY29uc29sZS5sb2coYFByb2R1Y3REZXRhaWxzIC0gdG9vbHRpcCBmb3IgZ3JvdXAgXCIke25hbWV9XCIgPSBcIlwiXCIke3Rvb2x0aXB9XCJcIlwiYCk7XHJcbiAgICAgIHJldHVybiB0b29sdGlwO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogQ2hlY2sgaWYgdGhlIG9wdGlvbiB2YWx1ZSBoYXMgYSB0b29sdGlwIGhlYWRpbmcgaW4gdGhlIGN1c3RvbSBmaWVsZCBgX19AdG9vbHRpcF9oZWFkaW5nIG5hbWU6dmFsdWUgPSB0b29sdGlwIGhlYWRpbmdgXHJcbiAgICpcclxuICAgKiBAcGFyYW0ge3tcclxuICAgKiAgIGN1c3RvbUZpZWxkOiB7XHJcbiAgICogICAgIG5hbWU6IHN0cmluZyxcclxuICAgKiAgICAgdmFsdWU6IHN0cmluZyxcclxuICAgKiAgIH0sXHJcbiAgICogICBvcHRpb246IHtcclxuICAgKiAgICAgZGlzcGxheV9uYW1lOiBzdHJpbmcsXHJcbiAgICogICAgIHZhbHVlczogW3tcclxuICAgKiAgICAgICBpZDogbnVtYmVyLFxyXG4gICAqICAgICAgIGxhYmVsOiBzdHJpbmcsXHJcbiAgICogICAgIH1dXHJcbiAgICogICB9XHJcbiAgICogfX0gcGFyYW0wXHJcbiAgICogQHJldHVybnMge3sgW3ZhbHVlSWQ6IG51bWJlcl06IHN0cmluZyB9IHwgdW5kZWZpbmVkfVxyXG4gICAqL1xyXG4gIGN1c3RvbUZpZWxkTWF0Y2hUb29sdGlwSGVhZGluZyh7IGN1c3RvbUZpZWxkLCBvcHRpb24gfSkge1xyXG4gICAgY29uc3QgbSA9IGN1c3RvbUZpZWxkLm5hbWUubWF0Y2goL15fX0B0b29sdGlwX2hlYWRpbmdcXHMrKC4qKSQvaSk7XHJcbiAgICBpZiAobSkge1xyXG4gICAgICBjb25zdCBbbmFtZSwgdmFsdWVdID0gbVsxXS5zcGxpdChcIjpcIiwgMikubWFwKChzKSA9PiBzLnRyaW0oKSk7XHJcbiAgICAgIGNvbnN0IGhlYWRpbmcgPSBjdXN0b21GaWVsZC52YWx1ZTtcclxuXHJcbiAgICAgIC8vIHN0b3AgaWYgbm90IG1hdGNoIG9wdGlvbiBuYW1lIG9yIG5vdCB2YWx1ZVxyXG4gICAgICBpZiAoIW5hbWUgfHwgIXZhbHVlIHx8ICFlcXVhbE9wdGlvblN0cmluZyhvcHRpb24uZGlzcGxheV9uYW1lLCBuYW1lKSkgcmV0dXJuO1xyXG5cclxuICAgICAgY29uc3QgdmFsdWVUb29sdGlwSGVhZGluZ3MgPSB7fTtcclxuXHJcbiAgICAgIG9wdGlvbi52YWx1ZXMuZm9yRWFjaCgoeyBpZCwgbGFiZWwgfSkgPT4ge1xyXG4gICAgICAgIGlmIChlcXVhbE9wdGlvblN0cmluZyhsYWJlbCwgdmFsdWUpKSB7XHJcbiAgICAgICAgICB0aGlzLmNvbnNvbGUubG9nKGBQcm9kdWN0RGV0YWlscyAtIHRvb2x0aXAgaGVhZGluZyBmb3Igb3B0aW9uIFwiJHtuYW1lfSA6ICR7dmFsdWV9XCIgPSBcIlwiXCIke2hlYWRpbmd9XCJcIlwiYCk7XHJcbiAgICAgICAgICB2YWx1ZVRvb2x0aXBIZWFkaW5nc1tpZF0gPSBoZWFkaW5nO1xyXG4gICAgICAgIH1cclxuICAgICAgfSk7XHJcblxyXG4gICAgICByZXR1cm4gdmFsdWVUb29sdGlwSGVhZGluZ3M7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBDaGVjayBpZiB0aGUgb3B0aW9uIG5hbWUgY29udGFpbnMgaW4gdGhlIGN1c3RvbSBmaWVsZCBgX19AcmVuYW1lIG9wdGlvbiBuYW1lID0gbmV3IG5hbWVgXHJcbiAgICogYW5kIHJldHVybiB0aGUgbmV3IG5hbWVcclxuICAgKlxyXG4gICAqIEBwYXJhbSB7T2JqZWN0fSBwYXJhbTBcclxuICAgKiBAcGFyYW0ge09iamVjdH0gcGFyYW0wLmN1c3RvbUZpZWxkXHJcbiAgICogQHBhcmFtIHtzdHJpbmd9IHBhcmFtMC5jdXN0b21GaWVsZC5uYW1lXHJcbiAgICogQHBhcmFtIHtzdHJpbmd9IHBhcmFtMC5jdXN0b21GaWVsZC52YWx1ZVxyXG4gICAqIEBwYXJhbSB7T2JqZWN0fSBwYXJhbTAub3B0aW9uXHJcbiAgICogQHBhcmFtIHtzdHJpbmd9IHBhcmFtMC5vcHRpb24uZGlzcGxheV9uYW1lXHJcbiAgICogQHJldHVybnMge3N0cmluZyB8IHVuZGVmaW5lZH0gbmV3IG9wdGlvbiBuYW1lXHJcbiAgICovXHJcbiAgY3VzdG9tRmllbGRNYXRjaFJlbmFtZSh7IGN1c3RvbUZpZWxkLCBvcHRpb24gfSkge1xyXG4gICAgY29uc3QgbSA9IGN1c3RvbUZpZWxkLm5hbWUubWF0Y2goL15fX0ByZW5hbWVcXHMrKC4qKSQvaSk7XHJcbiAgICBpZiAobSkge1xyXG4gICAgICBjb25zdCBuYW1lID0gbVsxXS50cmltKCk7XHJcbiAgICAgIGNvbnN0IG5ld05hbWUgPSBTdHJpbmcoY3VzdG9tRmllbGQudmFsdWUpLnRyaW0oKTtcclxuXHJcbiAgICAgIC8vIHN0b3AgaWYgbm90IG1hdGNoIG9wdGlvbiBuYW1lXHJcbiAgICAgIGlmICghbmFtZSB8fCAhZXF1YWxPcHRpb25TdHJpbmcob3B0aW9uLmRpc3BsYXlfbmFtZSwgbmFtZSkpIHJldHVybjtcclxuXHJcbiAgICAgIHRoaXMuY29uc29sZS5sb2coYFByb2R1Y3REZXRhaWxzIC0gcmVuYW1lIG9wdGlvbiBcIiR7bmFtZX1cIiB0byBcIiR7bmV3TmFtZX1cImApO1xyXG4gICAgICByZXR1cm4gbmV3TmFtZTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIENoZWNrIGlmIHRoZSBvcHRpb24gdmFsdWUgaGFzIGEgbm9uLXNhbGUgcHJpY2UgaW4gdGhlIGN1c3RvbSBmaWVsZFxyXG4gICAqIGBfX0Bub25zYWxlIHByaWNlID0gb3B0aW9uIG5hbWU6IG9wdGlvbiB2YWx1ZVs7IG9wdGlvbiBuYW1lOiBvcHRpb24gdmFsdWU7IC4uLl1gXHJcbiAgICpcclxuICAgKiBAcGFyYW0ge3tcclxuICAgKiAgIGN1c3RvbUZpZWxkOiB7XHJcbiAgICogICAgIG5hbWU6IHN0cmluZyxcclxuICAgKiAgICAgdmFsdWU6IHN0cmluZyxcclxuICAgKiAgIH0sXHJcbiAgICogICBvcHRpb246IHtcclxuICAgKiAgICAgZGlzcGxheV9uYW1lOiBzdHJpbmcsXHJcbiAgICogICAgIHZhbHVlczogW3tcclxuICAgKiAgICAgICBpZDogbnVtYmVyLFxyXG4gICAqICAgICAgIGxhYmVsOiBzdHJpbmcsXHJcbiAgICogICAgIH1dXHJcbiAgICogICB9LFxyXG4gICAqIH19IHBhcmFtMFxyXG4gICAqIEByZXR1cm5zIHt7IFt2YWx1ZUlkOiBudW1iZXJdOiBudW1iZXIgfX1cclxuICAgKi9cclxuICBjdXN0b21GaWVsZE1hdGNoTm9uU2FsZSh7IGN1c3RvbUZpZWxkLCBvcHRpb24gfSkge1xyXG4gICAgY29uc3QgdmFsdWVOb25TYWxlcyA9IHt9O1xyXG4gICAgY29uc3QgbSA9IGN1c3RvbUZpZWxkLm5hbWUubWF0Y2goL15fX0Bub25zYWxlXFxzKyguKikkL2kpO1xyXG4gICAgaWYgKG0pIHtcclxuICAgICAgY29uc3QgcHJpY2UgPSBOdW1iZXIobVsxXS50cmltKCkpO1xyXG5cclxuICAgICAgLy8gc3BsaXQgZWFjaCAob3B0aW9uIG5hbWU6IG9wdGlvbiB2YWx1ZSkgcGFpciBzZXBhcmF0ZWQgYnkgXCI7XCJcclxuICAgICAgY3VzdG9tRmllbGQudmFsdWUuc3BsaXQoXCI7XCIpLmZvckVhY2goKGt2KSA9PiB7XHJcbiAgICAgICAgLy8gc3BsaXQgb3B0aW9uIG5hbWUgOiBvcHRpb24gdmFsdWUgaW4gY3VzdG9tIGZpZWxkIHZhbHVlIHNlcGFyYXRlZCBieSBcIjpcIlxyXG4gICAgICAgIGNvbnN0IFtvcHRpb25OYW1lLCB2YWx1ZUxhYmVsXSA9IGt2LnNwbGl0KFwiOlwiLCAyKS5tYXAoKHMpID0+IHMudHJpbSgpKTtcclxuXHJcbiAgICAgICAgaWYgKGVxdWFsT3B0aW9uU3RyaW5nKG9wdGlvbi5kaXNwbGF5X25hbWUsIG9wdGlvbk5hbWUpKSB7XHJcbiAgICAgICAgICAvLyBvcHRpb24gbmFtZSBpbiBjdXN0b20gZmllbGQgbWF0Y2ggd2l0aCBjdXJyZW50IG9wdGlvblxyXG5cclxuICAgICAgICAgIC8vIGZpbmQgdGhlIG9wdGlvbiB2YWx1ZSBJRCB0aGF0IG1hdGNoZXMgd2l0aCB0aGUgdmFsdWUgbGFiZWwgaW4gY3VzdG9tIGZpZWxkXHJcbiAgICAgICAgICBjb25zdCB2YWx1ZUlkID0gb3B0aW9uLnZhbHVlcy5maW5kKCh7IGxhYmVsIH0pID0+IGVxdWFsT3B0aW9uU3RyaW5nKGxhYmVsLCB2YWx1ZUxhYmVsKSk/LmlkO1xyXG4gICAgICAgICAgaWYgKHZhbHVlSWQpIHtcclxuICAgICAgICAgICAgLy8gcmV0dXJuIG5vbi1zYWxlIHByaWNlIGNvcnJlc3BvbmRpbmcgdG8gdGhlIG9wdGlvbiB2YWx1ZSBJRFxyXG4gICAgICAgICAgICB2YWx1ZU5vblNhbGVzW3ZhbHVlSWRdID0gcHJpY2U7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICB9KTtcclxuICAgIH1cclxuICAgIHJldHVybiB2YWx1ZU5vblNhbGVzO1xyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogRmV0Y2ggc3RvcmUgc2V0dGluZ3MgaW5jbHVkaW5nIHRheCBhbmQgYWN0aXZlIGN1cnJlbmN5XHJcbiAgICpcclxuICAgKiBAcmV0dXJucyB7UHJvbWlzZTx7XHJcbiAgICogICB0YXg6IHsgcGRwOiBudW1iZXIgfSxcclxuICAgKiAgIGN1cnJlbmN5OiB7XHJcbiAgICogICAgIGNvZGU6IHN0cmluZyxcclxuICAgKiAgICAgZGlzcGxheTogeyBkZWNpbWFsUGxhY2VzOiBudW1iZXIsIGRlY2ltYWxUb2tlbjogc3RyaW5nLCBzeW1ib2w6IHN0cmluZywgc3ltYm9sUGxhY2VtZW50OiBzdHJpbmcsIHRob3VzYW5kc1Rva2VuOiBzdHJpbmcgfSxcclxuICAgKiAgICAgZXhjaGFuZ2VSYXRlOiBudW1iZXIsIG5hbWU6IHN0cmluZyxcclxuICAgKiAgIH0sXHJcbiAgICogICBkZWZhdWx0Q3VycmVuY3k6IHtcclxuICAgKiAgICAgY29kZTogc3RyaW5nLFxyXG4gICAqICAgICBkaXNwbGF5OiB7IGRlY2ltYWxQbGFjZXM6IG51bWJlciwgZGVjaW1hbFRva2VuOiBzdHJpbmcsIHN5bWJvbDogc3RyaW5nLCBzeW1ib2xQbGFjZW1lbnQ6IHN0cmluZywgdGhvdXNhbmRzVG9rZW46IHN0cmluZyB9LFxyXG4gICAqICAgICBleGNoYW5nZVJhdGU6IG51bWJlciwgbmFtZTogc3RyaW5nLFxyXG4gICAqICAgfSxcclxuICAgKiB9PlxyXG4gICAqL1xyXG4gIGFzeW5jIGZldGNoU2V0dGluZ3MoKSB7XHJcbiAgICBpZiAoY2FjaGVkU2V0dGluZ3MpIHJldHVybiBjYWNoZWRTZXR0aW5ncztcclxuXHJcbiAgICBjb25zdCByZXNwID0gYXdhaXQgJC5hamF4KHtcclxuICAgICAgdXJsOiBcIi9ncmFwaHFsXCIsXHJcbiAgICAgIG1ldGhvZDogXCJQT1NUXCIsXHJcbiAgICAgIGNvbnRlbnRUeXBlOiBcImFwcGxpY2F0aW9uL2pzb25cIixcclxuICAgICAgaGVhZGVyczoge1xyXG4gICAgICAgIFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLFxyXG4gICAgICAgIEF1dGhvcml6YXRpb246IGBCZWFyZXIgJHt0aGlzLmNvbnRleHQuZ3JhcGhRTFRva2VufWAsXHJcbiAgICAgIH0sXHJcbiAgICAgIHhockZpZWxkczoge1xyXG4gICAgICAgIHdpdGhDcmVkZW50aWFsczogdHJ1ZSxcclxuICAgICAgfSxcclxuICAgICAgZGF0YTogSlNPTi5zdHJpbmdpZnkoe1xyXG4gICAgICAgIHF1ZXJ5OiBgXHJcbiAgICAgICAgICAgICAgICAgICAgcXVlcnkgKFxyXG4gICAgICAgICAgICAgICAgICAgICAgICAkY3VycmVuY3lDb2RlOiBjdXJyZW5jeUNvZGUhXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICRkZWZhdWx0Q3VycmVuY3lDb2RlOiBjdXJyZW5jeUNvZGUhXHJcbiAgICAgICAgICAgICAgICAgICAgKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIHNpdGUge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgY3VycmVuY3koY3VycmVuY3lDb2RlOiAkY3VycmVuY3lDb2RlKSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLi4uQ3VycmVuY3lGaWVsZHNcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRlZmF1bHRDdXJyZW5jeTogY3VycmVuY3koY3VycmVuY3lDb2RlOiAkZGVmYXVsdEN1cnJlbmN5Q29kZSkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC4uLkN1cnJlbmN5RmllbGRzXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzZXR0aW5ncyB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgdGF4IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgcGRwXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgIGZyYWdtZW50IEN1cnJlbmN5RmllbGRzIG9uIEN1cnJlbmN5IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgY29kZVxyXG4gICAgICAgICAgICAgICAgICAgICAgICBkaXNwbGF5IHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRlY2ltYWxQbGFjZXNcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGRlY2ltYWxUb2tlblxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgc3ltYm9sXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBzeW1ib2xQbGFjZW1lbnRcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRob3VzYW5kc1Rva2VuXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgICAgICAgICAgZXhjaGFuZ2VSYXRlXHJcbiAgICAgICAgICAgICAgICAgICAgICAgIG5hbWVcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICBgLFxyXG4gICAgICAgIHZhcmlhYmxlczoge1xyXG4gICAgICAgICAgY3VycmVuY3lDb2RlOiB0aGlzLmNvbnRleHQuYWN0aXZlX2N1cnJlbmN5X2NvZGUsXHJcbiAgICAgICAgICBkZWZhdWx0Q3VycmVuY3lDb2RlOiB0aGlzLmNvbnRleHQuZGVmYXVsdF9jdXJyZW5jeV9jb2RlLFxyXG4gICAgICAgIH0sXHJcbiAgICAgIH0pLFxyXG4gICAgfSk7XHJcblxyXG4gICAgY2FjaGVkU2V0dGluZ3MgPSB7XHJcbiAgICAgIC4uLnJlc3AuZGF0YS5zaXRlLnNldHRpbmdzLFxyXG4gICAgICBjdXJyZW5jeTogcmVzcC5kYXRhLnNpdGUuY3VycmVuY3ksXHJcbiAgICB9O1xyXG5cclxuICAgIHJldHVybiBjYWNoZWRTZXR0aW5ncztcclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIEZldGNoIG9wdGlvbiBwcmljZXNcclxuICAgKlxyXG4gICAqIEBwYXJhbSB7QXJyYXk8eyBpZDogbnVtYmVyLCB2YWx1ZXM6IEFycmF5PHsgaWQ6IG51bWJlciB9PiB9Pn0gc2hvd09wdGlvbnNcclxuICAgKiBAcGFyYW0ge0Zvcm1EYXRhfSBmb3JtRGF0YVxyXG4gICAqIEByZXR1cm5zIHtQcm9taXNlPEFycmF5PHtcclxuICAgKiAgIG9wdGlvbklkOiBudW1iZXJ8bnVsbCxcclxuICAgKiAgIHZhbHVlSWQ6IG51bWJlcnxudWxsLFxyXG4gICAqICAgcHJpY2VzV2l0aFRheDoge1xyXG4gICAqICAgICBiYXNlUHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSxcclxuICAgKiAgICAgcHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSxcclxuICAgKiAgICAgc2FsZVByaWNlOiB7IHZhbHVlOiBudW1iZXIsIGN1cnJlbmN5Q29kZTogc3RyaW5nIH0sXHJcbiAgICogICB9LFxyXG4gICAqICAgcHJpY2VzV2l0aG91dFRheDoge1xyXG4gICAqICAgICBiYXNlUHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSxcclxuICAgKiAgICAgcHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSxcclxuICAgKiAgICAgc2FsZVByaWNlOiB7IHZhbHVlOiBudW1iZXIsIGN1cnJlbmN5Q29kZTogc3RyaW5nIH0sXHJcbiAgICogICB9LFxyXG4gICAqICAgYWRqdXN0ZWRQcmljZXNXaXRoVGF4OiB7XHJcbiAgICogICAgIGJhc2VQcmljZTogeyB2YWx1ZTogbnVtYmVyLCBjdXJyZW5jeUNvZGU6IHN0cmluZyB9LFxyXG4gICAqICAgICBwcmljZTogeyB2YWx1ZTogbnVtYmVyLCBjdXJyZW5jeUNvZGU6IHN0cmluZyB9LFxyXG4gICAqICAgICBub25TYWxlUHJpY2VWYWx1ZTogbnVtYmVyLFxyXG4gICAqICAgfSxcclxuICAgKiAgIGFkanVzdGVkUHJpY2VzV2l0aG91dFRheDoge1xyXG4gICAqICAgICBiYXNlUHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSxcclxuICAgKiAgICAgcHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSxcclxuICAgKiAgICAgbm9uU2FsZVByaWNlVmFsdWU6IG51bWJlcixcclxuICAgKiAgIH0sXHJcbiAgICogfT4+fVxyXG4gICAqL1xyXG4gIGFzeW5jIGZldGNoT3B0aW9uUHJpY2VzKHNob3dPcHRpb25zLCBmb3JtRGF0YSkge1xyXG4gICAgY29uc3Qgc2VsZWN0ZWRPcHRpb25WYWx1ZUlkcyA9IFtdO1xyXG5cclxuICAgIGZvcm1EYXRhLmVudHJpZXMoKS5mb3JFYWNoKChba2V5LCB2YWx1ZV0pID0+IHtcclxuICAgICAgY29uc3QgbSA9IGtleS5tYXRjaCgvXmF0dHJpYnV0ZVxcWyhcXGQrKVxcXSQvKTtcclxuICAgICAgaWYgKG0pIHtcclxuICAgICAgICBjb25zdCBvcHRpb25FbnRpdHlJZCA9IE51bWJlcihtWzFdKTtcclxuICAgICAgICBjb25zdCB2YWx1ZUVudGl0eUlkID0gTnVtYmVyKHZhbHVlKTtcclxuXHJcbiAgICAgICAgaWYgKHZhbHVlRW50aXR5SWQpIHtcclxuICAgICAgICAgIGlmICghc2hvd09wdGlvbnMuZmluZCgoeyBpZCB9KSA9PiBpZCA9PT0gb3B0aW9uRW50aXR5SWQpKSB7XHJcbiAgICAgICAgICAgIHNlbGVjdGVkT3B0aW9uVmFsdWVJZHMucHVzaCh7IG9wdGlvbkVudGl0eUlkLCB2YWx1ZUVudGl0eUlkIH0pO1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgICAgfVxyXG4gICAgfSk7XHJcblxyXG4gICAgLy8gY29tYm9zWzBdIGlzIHRoZSBiYXNlbGluZSAoYWxyZWFkeSBzZWxlY3RlZCBvcHRpb25zKTsgdGhlIHJlc3QgYXJlIG9uZSBjYW5kaWRhdGUgdmFsdWUgZWFjaFxyXG4gICAgY29uc3QgY29tYm9zID0gW3NlbGVjdGVkT3B0aW9uVmFsdWVJZHNdO1xyXG4gICAgY29uc3QgY29tYm9zTWV0YSA9IFtudWxsXTtcclxuXHJcbiAgICAvLyBWYXJpYW50IG9wdGlvbnMgKHRob3NlIHRoYXQgY3JlYXRlIGEgU0tVKSBvbmx5IHJldHVybiB0aGUgU0tVJ3MgcHJpY2Ugd2hlbiBldmVyeSB2YXJpYW50IG9wdGlvbiBpcyBzcGVjaWZpZWRcclxuICAgIGNvbnN0IHZhcmlhbnRJZHMgPSBuZXcgU2V0KFxyXG4gICAgICB0aGlzLiRzY29wZVxyXG4gICAgICAgIC5maW5kKCdbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS1zdGF0ZT1cInZhcmlhbnRfb3B0aW9uXCJdJylcclxuICAgICAgICAubWFwKChfaSwgZWwpID0+IE51bWJlcigkKGVsKS5hdHRyKFwiZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS1pZFwiKSkpXHJcbiAgICAgICAgLmdldCgpLFxyXG4gICAgKTtcclxuICAgIGNvbnN0IHNlbGVjdGVkVmFyaWFudFZhbHVlSWRzID0gW107XHJcblxyXG4gICAgZm9ybURhdGEuZW50cmllcygpLmZvckVhY2goKFtrZXksIHZhbHVlXSkgPT4ge1xyXG4gICAgICBjb25zdCBtID0ga2V5Lm1hdGNoKC9eYXR0cmlidXRlXFxbKFxcZCspXFxdJC8pO1xyXG4gICAgICBpZiAobSAmJiB2YXJpYW50SWRzLmhhcyhOdW1iZXIobVsxXSkpICYmIE51bWJlcih2YWx1ZSkpIHtcclxuICAgICAgICBzZWxlY3RlZFZhcmlhbnRWYWx1ZUlkcy5wdXNoKHsgb3B0aW9uRW50aXR5SWQ6IE51bWJlcihtWzFdKSwgdmFsdWVFbnRpdHlJZDogTnVtYmVyKHZhbHVlKSB9KTtcclxuICAgICAgfVxyXG4gICAgfSk7XHJcblxyXG4gICAgLy8gcGVyIHZhcmlhbnQgb3B0aW9uOiBTS1Ugb2YgdGhlIG90aGVyIHNlbGVjdGVkIHZhcmlhbnRzICsgdGhpcyBvcHRpb24ncyBmaXJzdCAoc3RhbmRhcmQpIHZhbHVlXHJcbiAgICBjb25zdCB2YXJpYW50QmFzZWxpbmVJbmRleGVzID0ge307XHJcbiAgICBjb25zdCBjYW5kaWRhdGVzID0gW107XHJcblxyXG4gICAgc2hvd09wdGlvbnMuZm9yRWFjaCgob3B0aW9uKSA9PiB7XHJcbiAgICAgIGNvbnN0IHZhbHVlcyA9IG9wdGlvbi52YWx1ZXMgfHwgKG9wdGlvbi52YWx1ZSA/IFt7IGlkOiBvcHRpb24udmFsdWUgfV0gOiBbXSk7XHJcbiAgICAgIGNvbnN0IGlzVmFyaWFudCA9IHZhcmlhbnRJZHMuaGFzKG9wdGlvbi5pZCk7XHJcbiAgICAgIGNvbnN0IG90aGVyVmFyaWFudHMgPSBpc1ZhcmlhbnQgPyBzZWxlY3RlZFZhcmlhbnRWYWx1ZUlkcy5maWx0ZXIoKHsgb3B0aW9uRW50aXR5SWQgfSkgPT4gb3B0aW9uRW50aXR5SWQgIT09IG9wdGlvbi5pZCkgOiBbXTtcclxuXHJcbiAgICAgIGlmIChpc1ZhcmlhbnQgJiYgdmFsdWVzLmxlbmd0aCA+IDApIHtcclxuICAgICAgICB2YXJpYW50QmFzZWxpbmVJbmRleGVzW29wdGlvbi5pZF0gPSBjb21ib3MubGVuZ3RoO1xyXG4gICAgICAgIGNvbWJvcy5wdXNoKFsuLi5vdGhlclZhcmlhbnRzLCB7IG9wdGlvbkVudGl0eUlkOiBvcHRpb24uaWQsIHZhbHVlRW50aXR5SWQ6IHZhbHVlc1swXS5pZCB9XSk7XHJcbiAgICAgICAgY29tYm9zTWV0YS5wdXNoKG51bGwpO1xyXG4gICAgICB9XHJcblxyXG4gICAgICB2YWx1ZXMuZm9yRWFjaCgodmFsdWUpID0+IHtcclxuICAgICAgICBjYW5kaWRhdGVzLnB1c2goe1xyXG4gICAgICAgICAgY29tYm86IFsuLi5zZWxlY3RlZE9wdGlvblZhbHVlSWRzLCAuLi5vdGhlclZhcmlhbnRzLCB7IG9wdGlvbkVudGl0eUlkOiBvcHRpb24uaWQsIHZhbHVlRW50aXR5SWQ6IHZhbHVlLmlkIH1dLFxyXG4gICAgICAgICAgbWV0YTogeyBvcHRpb25JZDogb3B0aW9uLmlkLCB2YWx1ZUlkOiB2YWx1ZS5pZCB9LFxyXG4gICAgICAgIH0pO1xyXG4gICAgICB9KTtcclxuICAgIH0pO1xyXG5cclxuICAgIGNhbmRpZGF0ZXMuZm9yRWFjaCgoeyBjb21ibywgbWV0YSB9KSA9PiB7XHJcbiAgICAgIGNvbWJvcy5wdXNoKGNvbWJvKTtcclxuICAgICAgY29tYm9zTWV0YS5wdXNoKG1ldGEpO1xyXG4gICAgfSk7XHJcblxyXG4gICAgY29uc3QgcHJvZHVjdHMgPSBhd2FpdCB0aGlzLmZldGNoT3B0aW9uUHJpY2VzQmF0Y2goY29tYm9zKTtcclxuICAgIGNvbnN0IHByZXYgPSBwcm9kdWN0c1swXTtcclxuICAgIGNvbnN0IHZhcmlhbnRCYXNlbGluZXMgPSB7fTtcclxuICAgIE9iamVjdC5lbnRyaWVzKHZhcmlhbnRCYXNlbGluZUluZGV4ZXMpLmZvckVhY2goKFtvcHRpb25JZCwgaW5kZXhdKSA9PiB7XHJcbiAgICAgIHZhcmlhbnRCYXNlbGluZXNbb3B0aW9uSWRdID0gcHJvZHVjdHNbaW5kZXhdO1xyXG4gICAgfSk7XHJcbiAgICBjb25zdCBzZWxlY3Rpb25zID0gcHJvZHVjdHMubWFwKChwcm9kdWN0LCBpKSA9PiAoY29tYm9zTWV0YVtpXSA/IHsgLi4uY29tYm9zTWV0YVtpXSwgLi4ucHJvZHVjdCB9IDogbnVsbCkpLmZpbHRlcihCb29sZWFuKTtcclxuXHJcbiAgICBzZWxlY3Rpb25zLmZvckVhY2goKHNlbGVjdGlvbikgPT4ge1xyXG4gICAgICAvLyB2YXJpYW50IG9wdGlvbnMgbmVlZCB0aGUgZnVsbCBTS1UgY29tYmluYXRpb24sIHNvIHRoZXkgY29tcGFyZSBhZ2FpbnN0IHRoZWlyIG93biBiYXNlbGluZVxyXG4gICAgICBjb25zdCBiYXNlID0gdmFyaWFudEJhc2VsaW5lc1tzZWxlY3Rpb24ub3B0aW9uSWRdIHx8IHByZXY7XHJcblxyXG4gICAgICBpZiAoc2VsZWN0aW9uLnByaWNlc1dpdGhUYXgpIHtcclxuICAgICAgICAvLyBjYWxjdWxhdGUgdGhlIG5vbi1zYWxlIHByaWNlIGJhc2VkIG9uIHRoZSBwcmV2aW91cyBwcmljZSBhbmQgdGhlIGN1cnJlbnQgcHJpY2VcclxuICAgICAgICAvLyBjb25zaWRlciBhbGwgbm93IHByaWNlIGFuZCByZWd1bGFyIHByaWNlXHJcbiAgICAgICAgbGV0IG5vblNhbGVQcmljZVdpdGhUYXggPVxyXG4gICAgICAgICAgc2VsZWN0aW9uLnByaWNlc1dpdGhUYXg/LnByaWNlLnZhbHVlIC0gYmFzZS5wcmljZXNXaXRoVGF4Py5wcmljZS52YWx1ZSB8fFxyXG4gICAgICAgICAgc2VsZWN0aW9uLnByaWNlc1dpdGhUYXg/LmJhc2VQcmljZS52YWx1ZSAtIGJhc2UucHJpY2VzV2l0aFRheD8uYmFzZVByaWNlLnZhbHVlIHx8XHJcbiAgICAgICAgICAvLyB8fCBzZWxlY3Rpb24ucHJpY2VzV2l0aFRheD8ucHJpY2UudmFsdWUgLSBzZWxlY3Rpb24ucHJpY2VzV2l0aFRheD8uYmFzZVByaWNlLnZhbHVlXHJcbiAgICAgICAgICBudWxsO1xyXG5cclxuICAgICAgICAvLyByZW1vdmUgbm9uLXNhbGUgcHJpY2UgaWYgaXQncyBsZXNzIHRoYW4gdGhlIGN1cnJlbnQgcHJpY2VcclxuICAgICAgICBpZiAobm9uU2FsZVByaWNlV2l0aFRheCA8PSBzZWxlY3Rpb24ucHJpY2VzV2l0aFRheC5wcmljZS52YWx1ZSAtIGJhc2UucHJpY2VzV2l0aFRheC5wcmljZS52YWx1ZSkge1xyXG4gICAgICAgICAgbm9uU2FsZVByaWNlV2l0aFRheCA9IG51bGw7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tcGFyYW0tcmVhc3NpZ25cclxuICAgICAgICBzZWxlY3Rpb24uYWRqdXN0ZWRQcmljZXNXaXRoVGF4ID0ge1xyXG4gICAgICAgICAgYmFzZVByaWNlOiB7XHJcbiAgICAgICAgICAgIC4uLnNlbGVjdGlvbi5wcmljZXNXaXRoVGF4LmJhc2VQcmljZSxcclxuICAgICAgICAgICAgdmFsdWU6IHNlbGVjdGlvbi5wcmljZXNXaXRoVGF4LmJhc2VQcmljZS52YWx1ZSAtIGJhc2UucHJpY2VzV2l0aFRheC5iYXNlUHJpY2UudmFsdWUsXHJcbiAgICAgICAgICB9LFxyXG4gICAgICAgICAgcHJpY2U6IHtcclxuICAgICAgICAgICAgLi4uc2VsZWN0aW9uLnByaWNlc1dpdGhUYXgucHJpY2UsXHJcbiAgICAgICAgICAgIHZhbHVlOiBzZWxlY3Rpb24ucHJpY2VzV2l0aFRheC5wcmljZS52YWx1ZSAtIGJhc2UucHJpY2VzV2l0aFRheC5wcmljZS52YWx1ZSxcclxuICAgICAgICAgIH0sXHJcbiAgICAgICAgICBub25TYWxlUHJpY2VWYWx1ZTogbm9uU2FsZVByaWNlV2l0aFRheCxcclxuICAgICAgICB9O1xyXG4gICAgICB9XHJcblxyXG4gICAgICBpZiAoc2VsZWN0aW9uLnByaWNlc1dpdGhvdXRUYXgpIHtcclxuICAgICAgICAvLyBjYWxjdWxhdGUgdGhlIG5vbi1zYWxlIHByaWNlIGJhc2VkIG9uIHRoZSBwcmV2aW91cyBwcmljZSBhbmQgdGhlIGN1cnJlbnQgcHJpY2VcclxuICAgICAgICAvLyBjb25zaWRlciBhbGwgbm93IHByaWNlIGFuZCByZWd1bGFyIHByaWNlXHJcbiAgICAgICAgbGV0IG5vblNhbGVQcmljZVdpdGhvdXRUYXggPVxyXG4gICAgICAgICAgc2VsZWN0aW9uLnByaWNlc1dpdGhvdXRUYXg/LnByaWNlLnZhbHVlIC0gYmFzZS5wcmljZXNXaXRob3V0VGF4Py5wcmljZS52YWx1ZSB8fFxyXG4gICAgICAgICAgc2VsZWN0aW9uLnByaWNlc1dpdGhvdXRUYXg/LmJhc2VQcmljZS52YWx1ZSAtIGJhc2UucHJpY2VzV2l0aG91dFRheD8uYmFzZVByaWNlLnZhbHVlIHx8XHJcbiAgICAgICAgICAvLyB8fCBzZWxlY3Rpb24ucHJpY2VzV2l0aG91dFRheD8ucHJpY2UudmFsdWUgLSBzZWxlY3Rpb24ucHJpY2VzV2l0aG91dFRheD8uYmFzZVByaWNlLnZhbHVlXHJcbiAgICAgICAgICBudWxsO1xyXG5cclxuICAgICAgICAvLyByZW1vdmUgbm9uLXNhbGUgcHJpY2UgaWYgaXQncyBsZXNzIHRoYW4gdGhlIGN1cnJlbnQgcHJpY2VcclxuICAgICAgICBpZiAobm9uU2FsZVByaWNlV2l0aG91dFRheCA8PSBzZWxlY3Rpb24ucHJpY2VzV2l0aG91dFRheC5wcmljZS52YWx1ZSAtIGJhc2UucHJpY2VzV2l0aG91dFRheC5wcmljZS52YWx1ZSkge1xyXG4gICAgICAgICAgbm9uU2FsZVByaWNlV2l0aG91dFRheCA9IG51bGw7XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tcGFyYW0tcmVhc3NpZ25cclxuICAgICAgICBzZWxlY3Rpb24uYWRqdXN0ZWRQcmljZXNXaXRob3V0VGF4ID0ge1xyXG4gICAgICAgICAgYmFzZVByaWNlOiB7XHJcbiAgICAgICAgICAgIC4uLnNlbGVjdGlvbi5wcmljZXNXaXRob3V0VGF4LmJhc2VQcmljZSxcclxuICAgICAgICAgICAgdmFsdWU6IHNlbGVjdGlvbi5wcmljZXNXaXRob3V0VGF4LmJhc2VQcmljZS52YWx1ZSAtIGJhc2UucHJpY2VzV2l0aG91dFRheC5iYXNlUHJpY2UudmFsdWUsXHJcbiAgICAgICAgICB9LFxyXG4gICAgICAgICAgcHJpY2U6IHtcclxuICAgICAgICAgICAgLi4uc2VsZWN0aW9uLnByaWNlc1dpdGhvdXRUYXgucHJpY2UsXHJcbiAgICAgICAgICAgIHZhbHVlOiBzZWxlY3Rpb24ucHJpY2VzV2l0aG91dFRheC5wcmljZS52YWx1ZSAtIGJhc2UucHJpY2VzV2l0aG91dFRheC5wcmljZS52YWx1ZSxcclxuICAgICAgICAgIH0sXHJcbiAgICAgICAgICBub25TYWxlUHJpY2VWYWx1ZTogbm9uU2FsZVByaWNlV2l0aG91dFRheCxcclxuICAgICAgICB9O1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuXHJcbiAgICB0aGlzLmNvbnNvbGUubG9nKFwiUHJvZHVjdERldGFpbHMgLSBmZXRjaE9wdGlvblByaWNlcyByZXR1cm5zOiBcIiwgc2VsZWN0aW9ucyk7XHJcbiAgICByZXR1cm4gW3ByZXYsIC4uLnNlbGVjdGlvbnNdO1xyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogRmV0Y2ggcHJvZHVjdCBwcmljZSBmcm9tIHNwZWNpZmljIG9wdGlvbnNcclxuICAgKlxyXG4gICAqIEBwYXJhbSB7QXJyYXk8eyBvcHRpb25FbnRpdHlJZDogbnVtYmVyLCB2YWx1ZUVudGl0eUlkOiBudW1iZXJ9Pn0gb3B0aW9uVmFsdWVJZHNcclxuICAgKiBAcGFyYW0ge2Jvb2xlYW59IGlzVmFyaWFudCBmZXRjaCB0aGUgbWF0Y2hpbmcgU0tVL3ZhcmlhbnQncyBvd24gcHJpY2UgaW5zdGVhZCBvZiB0aGUgYmFzZSBwcm9kdWN0ICsgbW9kaWZpZXJzXHJcbiAgICogQHJldHVybnMge1Byb21pc2U8eyBwcmljZXNXaXRoVGF4OiB7IGJhc2VQcmljZTogeyB2YWx1ZTogbnVtYmVyLCBjdXJyZW5jeUNvZGU6IHN0cmluZyB9LCBwcmljZTogeyB2YWx1ZTogbnVtYmVyLCBjdXJyZW5jeUNvZGU6IHN0cmluZyB9LCBzYWxlUHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSB9LCBwcmljZXNXaXRob3V0VGF4OiB7IGJhc2VQcmljZTogeyB2YWx1ZTogbnVtYmVyLCBjdXJyZW5jeUNvZGU6IHN0cmluZyB9LCBwcmljZTogeyB2YWx1ZTogbnVtYmVyLCBjdXJyZW5jeUNvZGU6IHN0cmluZyB9LCBzYWxlUHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSB9IH0+XHJcbiAgICovXHJcbiAgYXN5bmMgZmV0Y2hPcHRpb25QcmljZShvcHRpb25WYWx1ZUlkcykge1xyXG4gICAgY29uc3QgW3Byb2R1Y3RdID0gYXdhaXQgdGhpcy5mZXRjaE9wdGlvblByaWNlc0JhdGNoKFtvcHRpb25WYWx1ZUlkc10pO1xyXG4gICAgcmV0dXJuIHByb2R1Y3Q7XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBGZXRjaCBwcmljZXMgZm9yIG11bHRpcGxlIG9wdGlvbi12YWx1ZSBjb21iaW5hdGlvbnMsIG1lcmdpbmcgYXMgbWFueSBhcyBwb3NzaWJsZSBpbnRvIGFcclxuICAgKiBzaW5nbGUgR3JhcGhRTCByZXF1ZXN0ICh2aWEgYWxpYXNlcykgaW5zdGVhZCBvZiBvbmUgcmVxdWVzdCBwZXIgY29tYmluYXRpb24sIHRvIGN1dCBkb3duXHJcbiAgICogb24gdGhlIG51bWJlciBvZiBuZXR3b3JrIHJvdW5kLXRyaXBzICh0aGUgbWFpbiBjb3N0LCBub3QgcGF5bG9hZCBzaXplKS5cclxuICAgKlxyXG4gICAqIEBwYXJhbSB7QXJyYXk8QXJyYXk8eyBvcHRpb25FbnRpdHlJZDogbnVtYmVyLCB2YWx1ZUVudGl0eUlkOiBudW1iZXJ9Pj59IGNvbWJvc1xyXG4gICAqIEBwYXJhbSB7QXJyYXk8Ym9vbGVhbj59IGlzVmFyaWFudEZsYWdzIHBlci1jb21ibzogbG9vayB1cCB0aGUgbWF0Y2hpbmcgdmFyaWFudC9TS1UgcHJpY2VcclxuICAgKiAgIChuZWVkZWQgZm9yIFwidmFyaWFudCBvcHRpb25cIiBhdHRyaWJ1dGVzLCB3aGljaCBkZWZpbmUgc2VwYXJhdGUgU0tVcykgaW5zdGVhZCBvZiB0aGVcclxuICAgKiAgIGJhc2UgcHJvZHVjdCBwcmljZSArIG1vZGlmaWVyIGFkanVzdG1lbnRcclxuICAgKiBAcmV0dXJucyB7UHJvbWlzZTxBcnJheTx7IHByaWNlc1dpdGhUYXg6IG9iamVjdCwgcHJpY2VzV2l0aG91dFRheDogb2JqZWN0IH0+Pn0gcmVzdWx0cywgc2FtZSBvcmRlci9sZW5ndGggYXMgYGNvbWJvc2BcclxuICAgKi9cclxuICBhc3luYyBmZXRjaE9wdGlvblByaWNlc0JhdGNoKGNvbWJvcykge1xyXG4gICAgY29uc3QgQkFUQ0hfQ0hVTktfU0laRSA9IDg7XHJcbiAgICBjb25zdCBjYWNoZUtleXMgPSBjb21ib3MubWFwKChjb21ibykgPT4gYHByb2R1Y3Q6JHtKU09OLnN0cmluZ2lmeShjb21ibyl9YCk7XHJcbiAgICBjb25zdCB1bmNhY2hlZEluZGV4ZXMgPSBjYWNoZUtleXMubWFwKChrZXksIGluZGV4KSA9PiAodGhpcy5mZXRjaE9wdGlvblByaWNlQ2FjaGVba2V5XSA/IG51bGwgOiBpbmRleCkpLmZpbHRlcigoaW5kZXgpID0+IGluZGV4ICE9PSBudWxsKTtcclxuXHJcbiAgICBjb25zdCBjaHVua3MgPSBbXTtcclxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdW5jYWNoZWRJbmRleGVzLmxlbmd0aDsgaSArPSBCQVRDSF9DSFVOS19TSVpFKSB7XHJcbiAgICAgIGNodW5rcy5wdXNoKHVuY2FjaGVkSW5kZXhlcy5zbGljZShpLCBpICsgQkFUQ0hfQ0hVTktfU0laRSkpO1xyXG4gICAgfVxyXG5cclxuICAgIGF3YWl0IGhhbmRsZVByb21pc2VzV2l0aExpbWl0KFxyXG4gICAgICBjaHVua3MubWFwKChjaHVua0luZGV4ZXMpID0+IGFzeW5jICgpID0+IHtcclxuICAgICAgICBjb25zdCB2YXJpYWJsZURlZnMgPSBjaHVua0luZGV4ZXMubWFwKChpKSA9PiBgJG9wdGlvblZhbHVlSWRzJHtpfTogW09wdGlvblZhbHVlSWQhXWApLmpvaW4oXCIsIFwiKTtcclxuICAgICAgICBjb25zdCBhbGlhc0ZpZWxkcyA9IGNodW5rSW5kZXhlc1xyXG4gICAgICAgICAgLm1hcChcclxuICAgICAgICAgICAgKGkpID0+IGBcclxuICAgICAgICAgICAgICAgIGYke2l9OiBwcm9kdWN0KGVudGl0eUlkOiAkcHJvZHVjdElkLCBvcHRpb25WYWx1ZUlkczogJG9wdGlvblZhbHVlSWRzJHtpfSkge1xyXG4gICAgICAgICAgICAgICAgICAgIHByaWNlc1dpdGhUYXg6IHByaWNlcyhjdXJyZW5jeUNvZGU6ICRjdXJyZW5jeUNvZGUsIGluY2x1ZGVUYXg6IHRydWUpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgLi4uUHJpY2VGaWVsZHNcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgcHJpY2VzV2l0aG91dFRheDogcHJpY2VzKGN1cnJlbmN5Q29kZTogJGN1cnJlbmN5Q29kZSwgaW5jbHVkZVRheDogZmFsc2UpIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgLi4uUHJpY2VGaWVsZHNcclxuICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgIGAsXHJcbiAgICAgICAgICApXHJcbiAgICAgICAgICAuam9pbihcIlxcblwiKTtcclxuXHJcbiAgICAgICAgY29uc3QgdmFyaWFibGVzID0ge1xyXG4gICAgICAgICAgcHJvZHVjdElkOiB0aGlzLnByb2R1Y3RJZCxcclxuICAgICAgICAgIGN1cnJlbmN5Q29kZTogdGhpcy5jb250ZXh0LmFjdGl2ZV9jdXJyZW5jeV9jb2RlLFxyXG4gICAgICAgIH07XHJcbiAgICAgICAgY2h1bmtJbmRleGVzLmZvckVhY2goKGkpID0+IHtcclxuICAgICAgICAgIHZhcmlhYmxlc1tgb3B0aW9uVmFsdWVJZHMke2l9YF0gPSBjb21ib3NbaV07XHJcbiAgICAgICAgfSk7XHJcblxyXG4gICAgICAgIHRyeSB7XHJcbiAgICAgICAgICBjb25zdCByZXNwID0gYXdhaXQgJC5hamF4KHtcclxuICAgICAgICAgICAgdXJsOiBcIi9ncmFwaHFsXCIsXHJcbiAgICAgICAgICAgIG1ldGhvZDogXCJQT1NUXCIsXHJcbiAgICAgICAgICAgIGNvbnRlbnRUeXBlOiBcImFwcGxpY2F0aW9uL2pzb25cIixcclxuICAgICAgICAgICAgaGVhZGVyczoge1xyXG4gICAgICAgICAgICAgIFwiQ29udGVudC1UeXBlXCI6IFwiYXBwbGljYXRpb24vanNvblwiLFxyXG4gICAgICAgICAgICAgIEF1dGhvcml6YXRpb246IGBCZWFyZXIgJHt0aGlzLmNvbnRleHQuZ3JhcGhRTFRva2VufWAsXHJcbiAgICAgICAgICAgIH0sXHJcbiAgICAgICAgICAgIHhockZpZWxkczoge1xyXG4gICAgICAgICAgICAgIHdpdGhDcmVkZW50aWFsczogdHJ1ZSxcclxuICAgICAgICAgICAgfSxcclxuICAgICAgICAgICAgZGF0YTogSlNPTi5zdHJpbmdpZnkoe1xyXG4gICAgICAgICAgICAgIHF1ZXJ5OiBgXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBxdWVyeSAoJHByb2R1Y3RJZDogSW50ISwgJGN1cnJlbmN5Q29kZTogY3VycmVuY3lDb2RlISwgJHt2YXJpYWJsZURlZnN9KSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc2l0ZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICR7YWxpYXNGaWVsZHN9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgZnJhZ21lbnQgTW9uZXlGaWVsZHMgb24gTW9uZXkge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHZhbHVlXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgY3VycmVuY3lDb2RlXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBmcmFnbWVudCBQcmljZUZpZWxkcyBvbiBQcmljZXMge1xyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIGJhc2VQcmljZSB7XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIC4uLk1vbmV5RmllbGRzXHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByaWNlIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLi4uTW9uZXlGaWVsZHNcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgc2FsZVByaWNlIHtcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLi4uTW9uZXlGaWVsZHNcclxuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICAgICAgICAgICAgIGAsXHJcbiAgICAgICAgICAgICAgdmFyaWFibGVzLFxyXG4gICAgICAgICAgICB9KSxcclxuICAgICAgICAgIH0pO1xyXG5cclxuICAgICAgICAgIGNodW5rSW5kZXhlcy5mb3JFYWNoKChpKSA9PiB7XHJcbiAgICAgICAgICAgIGNvbnN0IHJlc3VsdCA9IHJlc3AuZGF0YT8uc2l0ZT8uW2BmJHtpfWBdO1xyXG4gICAgICAgICAgICB0aGlzLmZldGNoT3B0aW9uUHJpY2VDYWNoZVtjYWNoZUtleXNbaV1dID0gcmVzdWx0O1xyXG4gICAgICAgICAgfSk7XHJcbiAgICAgICAgfSBjYXRjaCAoZXJyKSB7XHJcbiAgICAgICAgICAvLyBkb24ndCBsZXQgb25lIGJhZCBjaHVuayAoZS5nLiBhbiB1bnN1cHBvcnRlZCB2YXJpYW50IHByaWNpbmcgcXVlcnkgb24gdGhpc1xyXG4gICAgICAgICAgLy8gc3RvcmUpIHRha2UgZG93biBwcmljaW5nIGZvciBldmVyeSBvdGhlciBvcHRpb24gb24gdGhlIHBhZ2VcclxuICAgICAgICAgIHRoaXMuY29uc29sZS5sb2coXCJQcm9kdWN0RGV0YWlscyAtIGZldGNoT3B0aW9uUHJpY2VzQmF0Y2ggY2h1bmsgZmFpbGVkOiBcIiwgZXJyKTtcclxuICAgICAgICB9XHJcbiAgICAgIH0pLFxyXG4gICAgICA0LFxyXG4gICAgKTtcclxuXHJcbiAgICByZXR1cm4gY2FjaGVLZXlzLm1hcCgoa2V5KSA9PiB0aGlzLmZldGNoT3B0aW9uUHJpY2VDYWNoZVtrZXldKTtcclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIERpc3BsYXkgdG9vbHRpcHMgdG8gdGhlIGNvcnJlc3BvbmRpbmcgc2hvd24gb3B0aW9ucyBhbmQgb3B0aW9uIHZhbHVlc1xyXG4gICAqXHJcbiAgICogQHBhcmFtIHtqUXVlcnl9ICRtb2RpZmllcnNNb2RhbE9wdGlvbnNcclxuICAgKiBAcGFyYW0ge2pRdWVyeX0gJG1vZGlmaWVyc01vZGFsVGl0bGVcclxuICAgKiBAcGFyYW0ge3sgW29wdGlvbklkOiBudW1iZXJdOiB7IHRvb2x0aXA6IHN0cmluZywgdmFsdWVUb29sdGlwczogeyBbdmFsdWVJZDogbnVtYmVyXTogc3RyaW5nIH0gfSB9fSB0b29sdGlwc1xyXG4gICAqIEBwYXJhbSB7eyBbb3B0aW9uSWQ6IG51bWJlcl06IHsgW3ZhbHVlSWQ6IG51bWJlcl06IHN0cmluZyB9IH19IHRvb2x0aXBIZWFkaW5nc1xyXG4gICAqIEBwYXJhbSB7QXJyYXk8bnVtYmVyPn0gc2hvd09wdGlvbklkcyBvcHRpb24gaWRzIHRvIHNob3cgdG9vbHRpcHNcclxuICAgKi9cclxuICBzaG93T3B0aW9uVG9vbHRpcHMoJG1vZGlmaWVyc01vZGFsT3B0aW9ucywgJG1vZGlmaWVyc01vZGFsVGl0bGUsIHRvb2x0aXBzLCB0b29sdGlwSGVhZGluZ3MsIHNob3dPcHRpb25JZHMpIHtcclxuICAgIC8vIERpc3BsYXkgdG9vbHRpcFxyXG4gICAgT2JqZWN0LmVudHJpZXModG9vbHRpcHMpLmZvckVhY2goKFtvcHRpb25JZCwgeyB0b29sdGlwLCB2YWx1ZVRvb2x0aXBzIH1dKSA9PiB7XHJcbiAgICAgIGlmICghc2hvd09wdGlvbklkcy5pbmNsdWRlcyhOdW1iZXIob3B0aW9uSWQpKSkgcmV0dXJuO1xyXG5cclxuICAgICAgY29uc3QgJG9wdGlvbiA9ICRtb2RpZmllcnNNb2RhbE9wdGlvbnMuZmluZChgW2RhdGEtcHJvZHVjdC1hdHRyaWJ1dGUtaWQ9XCIke29wdGlvbklkfVwiXWApO1xyXG5cclxuICAgICAgaWYgKHRvb2x0aXApIHtcclxuICAgICAgICBjb25zdCAkdG9vbHRpcCA9ICQodGhpcy5vcHRpb25Ub29sdGlwVGVtcGxhdGUucmVwbGFjZShcIjwldG9vbHRpcCU+XCIsIHRvb2x0aXApKS5hdHRyKFwiZGF0YS1leWV2YS1wcm9kdWN0LW9wdGlvbi10b29sdGlwLWlkXCIsIG9wdGlvbklkKTtcclxuXHJcbiAgICAgICAgJG9wdGlvbi5maW5kKGBbZGF0YS1leWV2YS1wcm9kdWN0LW9wdGlvbi10b29sdGlwLWlkPVwiJHtvcHRpb25JZH1cIl1gKS5yZW1vdmUoKTtcclxuICAgICAgICAkbW9kaWZpZXJzTW9kYWxUaXRsZS5maW5kKGBbZGF0YS1leWV2YS1wcm9kdWN0LW9wdGlvbi10b29sdGlwLWlkPVwiJHtvcHRpb25JZH1cIl1gKS5yZW1vdmUoKTtcclxuXHJcbiAgICAgICAgY29uc3QgJGxhYmVsID0gJG9wdGlvbi5maW5kKFwibGFiZWxcIikuZmlyc3QoKTtcclxuXHJcbiAgICAgICAgaWYgKCRsYWJlbC5sZW5ndGggPiAwKSB7XHJcbiAgICAgICAgICAkbGFiZWwuYWZ0ZXIoJHRvb2x0aXApO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAkb3B0aW9uLnByZXBlbmQoJHRvb2x0aXApO1xyXG4gICAgICAgIH1cclxuICAgICAgfVxyXG5cclxuICAgICAgT2JqZWN0LmVudHJpZXModmFsdWVUb29sdGlwcykuZm9yRWFjaCgoW3ZhbHVlSWQsIHZhbHVlVG9vbHRpcF0pID0+IHtcclxuICAgICAgICBjb25zdCAkdmFsdWUgPSAkb3B0aW9uLmZpbmQoYFtkYXRhLXByb2R1Y3QtYXR0cmlidXRlLXZhbHVlPVwiJHt2YWx1ZUlkfVwiXWApLmZpcnN0KCk7XHJcbiAgICAgICAgY29uc3QgJHRvb2x0aXAgPSAkKHRoaXMub3B0aW9uVmFsdWVUb29sdGlwVGVtcGxhdGUucmVwbGFjZShcIjwldG9vbHRpcCU+XCIsIHZhbHVlVG9vbHRpcCkpLmF0dHIoXCJkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLXRvb2x0aXAtaWRcIiwgYCR7b3B0aW9uSWR9LSR7dmFsdWVJZH1gKTtcclxuXHJcbiAgICAgICAgJG9wdGlvbi5maW5kKGBbZGF0YS1leWV2YS1wcm9kdWN0LW9wdGlvbi10b29sdGlwLWlkPVwiJHtvcHRpb25JZH0tJHt2YWx1ZUlkfVwiXWApLnJlbW92ZSgpO1xyXG4gICAgICAgIGlmICgkdmFsdWUuaXMoXCJvcHRpb25cIikpIHtcclxuICAgICAgICAgIGlmICgkdmFsdWUuaXMoXCI6c2VsZWN0ZWRcIikpIHtcclxuICAgICAgICAgICAgJG9wdGlvbi5maW5kKFwic2VsZWN0XCIpLmZpcnN0KCkuYWZ0ZXIoJHRvb2x0aXApO1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAkdmFsdWUuYWZ0ZXIoJHRvb2x0aXApO1xyXG4gICAgICAgIH1cclxuICAgICAgfSk7XHJcbiAgICB9KTtcclxuXHJcbiAgICAvLyBpZiBvbmx5IDEgb3B0aW9uIHNob3duIGF0IGN1cnJlbnQgc3RlcCxcclxuICAgIC8vIHRoZW4gbW92ZSBpdHMgdG9vbHRpcCB0byB0aGUgbW9kYWwgdGl0bGVcclxuICAgIGlmIChzaG93T3B0aW9uSWRzLmxlbmd0aCA9PT0gMSkge1xyXG4gICAgICBjb25zdCAkdG9vbHRpcCA9ICRtb2RpZmllcnNNb2RhbE9wdGlvbnMuZmluZChgW2RhdGEtZXlldmEtcHJvZHVjdC1vcHRpb24tdG9vbHRpcC1pZD1cIiR7c2hvd09wdGlvbklkc1swXX1cIl1gKTtcclxuICAgICAgJG1vZGlmaWVyc01vZGFsVGl0bGUuYXBwZW5kKCR0b29sdGlwKTtcclxuICAgIH1cclxuXHJcbiAgICAvLyBEaXNwbGF5IHRvb2x0aXAgaGVhZGluZ1xyXG4gICAgT2JqZWN0LmVudHJpZXModG9vbHRpcEhlYWRpbmdzKVxyXG4gICAgICAuZmlsdGVyKChbb3B0aW9uSWRdKSA9PiBzaG93T3B0aW9uSWRzLmluY2x1ZGVzKE51bWJlcihvcHRpb25JZCkpKVxyXG4gICAgICAuZm9yRWFjaCgoW29wdGlvbklkLCB2YWx1ZVRvb2x0aXBIZWFkaW5nc10pID0+IHtcclxuICAgICAgICBjb25zdCAkb3B0aW9uID0gJG1vZGlmaWVyc01vZGFsT3B0aW9ucy5maW5kKGBbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS1pZD1cIiR7b3B0aW9uSWR9XCJdYCk7XHJcblxyXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHZhbHVlVG9vbHRpcEhlYWRpbmdzKS5mb3JFYWNoKChbdmFsdWVJZCwgdmFsdWVUb29sdGlwSGVhZGluZ10pID0+IHtcclxuICAgICAgICAgIGNvbnN0ICR2YWx1ZSA9ICRvcHRpb24uZmluZChgW2RhdGEtcHJvZHVjdC1hdHRyaWJ1dGUtdmFsdWU9XCIke3ZhbHVlSWR9XCJdYCk7XHJcbiAgICAgICAgICBjb25zdCAkdG9vbHRpcEhlYWRpbmcgPSAkKHRoaXMub3B0aW9uVmFsdWVUb29sdGlwSGVhZGluZ1RlbXBsYXRlLnJlcGxhY2UoXCI8JWhlYWRpbmclPlwiLCB2YWx1ZVRvb2x0aXBIZWFkaW5nKSkuYXR0cihcImRhdGEtZXlldmEtcHJvZHVjdC1vcHRpb24tdG9vbHRpcC1oZWFkaW5nLWlkXCIsIGAke29wdGlvbklkfS0ke3ZhbHVlSWR9YCk7XHJcblxyXG4gICAgICAgICAgJHZhbHVlLmZpbmQoYFtkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLXRvb2x0aXAtaGVhZGluZy1pZD1cIiR7b3B0aW9uSWR9LSR7dmFsdWVJZH1cIl1gKS5yZW1vdmUoKTtcclxuICAgICAgICAgICR2YWx1ZS5hcHBlbmQoJHRvb2x0aXBIZWFkaW5nKTtcclxuICAgICAgICB9KTtcclxuICAgICAgfSk7XHJcbiAgfVxyXG5cclxuICByZXNvbHZlT3B0aW9uVG9vbHRpcHMob3B0aW9uKSB7XHJcbiAgICAvLyBNQVNURVIgT1BUSU9OIFRPT0xUSVBTOiBwZXItcHJvZHVjdCBfX0B0b29sdGlwIGZpZWxkcyBvdmVycmlkZSB0aGVzZSBkZWZhdWx0cy5cclxuICAgIGNvbnN0IGJhdHRlcnlUb29sdGlwID0gXCJVc2VkIGJhdHRlcnkoaWVzKSBhbmQgQUMgQWRhcHRlciAoY2hhcmdlcikgaW5jbHVkZWQgKFJlZmVyIHRvIHNwZWNzIHRhYmxlKS4gVXNlZCBiYXR0ZXJpZXMgYXJlIHRlc3RlZCBmb3IgMSBob3VyIHVuZGVyIG1vZGVyYXRlIHVzZS5cIjtcclxuICAgIGNvbnN0IG1hc3Rlck9wdGlvblRvb2x0aXBzID0ge1xyXG4gICAgICBcIkV4dGVuZGVkIFdhcnJhbnR5IChVU0Egb25seSlcIjoge1xyXG4gICAgICAgIHRvb2x0aXA6XHJcbiAgICAgICAgICAnTGVhcm4gbW9yZSBhYm91dCBvdXIgTGltaXRlZCBMaWZlIFRpbWUgV2FycmFudHkgYW5kIG91ciBleHRlbmRlZCB3YXJyYW50eSBvcHRpb25zIGJ5IHZpc2l0aW5nIG91ciA8YSBocmVmPVwiaHR0cHM6Ly93d3cuYm9iam9obnNvbi5jb20vd2FycmFudGllcy9cIiB0YXJnZXQ9XCJfYmxhbmtcIj5XYXJyYW50aWVzIFBhZ2U8L2E+LicsXHJcbiAgICAgIH0sXHJcbiAgICAgIFwiTW9iaWxlIERhdGEgTXVsdGktQ2FycmllciA0RyBMVEUgQ2FyZHNcIjogeyB0b29sdGlwOiBcIllvdSBuZWVkIGEgU2llcnJhIFdpcmVsZXNzIENhcmQgaW4gb3JkZXIgdG8gdXNlIHRoZSBTSU0gQ2FyZCBzbG90IG9uIHRoaXMgY29tcHV0ZXIuXCIgfSxcclxuICAgICAgXCJNb2JpbGUgRGF0YSBQbGFuc1wiOiB7XHJcbiAgICAgICAgdG9vbHRpcDogXCJZb3UgbmVlZCBhIFNpZXJyYSBXaXJlbGVzcyBDYXJkIGluIG9yZGVyIHRvIHVzZSB0aGUgU0lNIENhcmQgc2xvdCBvbiB0aGlzIGNvbXB1dGVyLlwiLFxyXG4gICAgICAgIHZhbHVlVG9vbHRpcHM6IHtcclxuICAgICAgICAgIFwiNiBNb250aHMgVW5saW1pdGVkIERhdGFcIjogXCJBdmVyYWdlcyAkMzUgb24gbW9udGguIE11c3QgcmVuZXcgYWZ0ZXIgNiBtb250aHMuXCIsXHJcbiAgICAgICAgICBcIjEyIE1vbnRocyBVbmxpbWl0ZWQgRGF0YVwiOiBcIkF2ZXJhZ2VzICQzMyBvbiBtb250aC4gTXVzdCByZW5ldyBhZnRlciAxMiBtb250aHMuXCIsXHJcbiAgICAgICAgfSxcclxuICAgICAgfSxcclxuICAgICAgQmF0dGVyeTogeyB0b29sdGlwOiBiYXR0ZXJ5VG9vbHRpcCB9LFxyXG4gICAgICBCYXR0ZXJpZXM6IHsgdG9vbHRpcDogYmF0dGVyeVRvb2x0aXAgfSxcclxuICAgICAgXCJOZXcgQmF0dGVyaWVzXCI6IHsgdG9vbHRpcDogYmF0dGVyeVRvb2x0aXAgfSxcclxuICAgICAgXCJBY2NpZGVudGFsIERhbWFnZSBXYXJyYW50eVwiOiB7XHJcbiAgICAgICAgdG9vbHRpcDpcclxuICAgICAgICAgIFwiSWYgeW91IHdvdWxkIGxpa2UgdG8gbGVhcm4gbW9yZSBhYm91dCB3YXJyYW50eSBjb3ZlcmFnZSBhbmQgZXhjbHVzaW9ucywgdmlzaXQgPGEgaHJlZj0naHR0cHM6Ly93d3cuZHVyYWJvb2suY29tL3VzL2FjY2lkZW50YWwtZGFtYWdlLXdhcnJhbnR5LycgdGFyZ2V0PSdfYmxhbmsnPkR1cmFib29rJ3Mgd2FycmFudHkgcGFnZTwvYT4gdG8gbGVhcm4gbW9yZS4gXCIsXHJcbiAgICAgIH0sXHJcbiAgICAgIENvbW11bmljYXRpb25zOiB7IHRvb2x0aXA6IFwiWW91IG5lZWQgYSBNdWx0aS1jYXJyaWVyIDRHIExURSBNb2JpbGUgQnJvYWRiYW5kIENhcmQgdG8gdXNlIHRoZSBTSU0gY2FyZCBzbG90IG9uIHRoaXMgY29tcHV0ZXIuXCIgfSxcclxuICAgIH07XHJcblxyXG4gICAgY29uc3QgbWFzdGVyTmFtZSA9IE9iamVjdC5rZXlzKG1hc3Rlck9wdGlvblRvb2x0aXBzKS5maW5kKChuYW1lKSA9PiBlcXVhbE9wdGlvblN0cmluZyhvcHRpb24uZGlzcGxheV9uYW1lLCBuYW1lKSk7XHJcbiAgICBjb25zdCBtYXN0ZXIgPSBtYXN0ZXJPcHRpb25Ub29sdGlwc1ttYXN0ZXJOYW1lXTtcclxuICAgIGNvbnN0IHJlc29sdmVkID0geyB0b29sdGlwOiBtYXN0ZXI/LnRvb2x0aXAsIHZhbHVlVG9vbHRpcHM6IHt9IH07XHJcblxyXG4gICAgaWYgKG1hc3Rlcikge1xyXG4gICAgICAob3B0aW9uLnZhbHVlcyB8fCBbXSkuZm9yRWFjaCgoeyBpZCwgbGFiZWwgfSkgPT4ge1xyXG4gICAgICAgIGNvbnN0IHZhbHVlTmFtZSA9IE9iamVjdC5rZXlzKG1hc3Rlci52YWx1ZVRvb2x0aXBzIHx8IHt9KS5maW5kKChuYW1lKSA9PiBlcXVhbE9wdGlvblN0cmluZyhsYWJlbCwgbmFtZSkpO1xyXG4gICAgICAgIGlmICh2YWx1ZU5hbWUpIHtcclxuICAgICAgICAgIHJlc29sdmVkLnZhbHVlVG9vbHRpcHNbaWRdID0gbWFzdGVyLnZhbHVlVG9vbHRpcHNbdmFsdWVOYW1lXTtcclxuICAgICAgICB9XHJcbiAgICAgIH0pO1xyXG4gICAgfVxyXG5cclxuICAgIHRoaXMuY3VzdG9tRmllbGRzLmZvckVhY2goKGN1c3RvbUZpZWxkKSA9PiB7XHJcbiAgICAgIGNvbnN0IG1hdGNoID0gdGhpcy5jdXN0b21GaWVsZE1hdGNoVG9vbHRpcCh7IGN1c3RvbUZpZWxkLCBvcHRpb24gfSk7XHJcbiAgICAgIGlmIChtYXRjaCkge1xyXG4gICAgICAgIHJlc29sdmVkLnRvb2x0aXAgPSBtYXRjaC50b29sdGlwIHx8IHJlc29sdmVkLnRvb2x0aXA7XHJcbiAgICAgICAgT2JqZWN0LmFzc2lnbihyZXNvbHZlZC52YWx1ZVRvb2x0aXBzLCBtYXRjaC52YWx1ZVRvb2x0aXBzKTtcclxuICAgICAgfVxyXG4gICAgfSk7XHJcblxyXG4gICAgaWYgKHJlc29sdmVkLnRvb2x0aXAgfHwgT2JqZWN0LmtleXMocmVzb2x2ZWQudmFsdWVUb29sdGlwcykubGVuZ3RoKSB7XHJcbiAgICAgIHJldHVybiByZXNvbHZlZDtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIHJlbmRlcklubGluZU9wdGlvblRvb2x0aXBzKCkge1xyXG4gICAgY29uc3QgJHByb2R1Y3RPcHRpb25zRWwgPSB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtcHJvZHVjdC1vcHRpb24tY2hhbmdlXVwiKS5maXJzdCgpO1xyXG5cclxuICAgIGlmICghJHByb2R1Y3RPcHRpb25zRWwubGVuZ3RoKSB7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuXHJcbiAgICAkcHJvZHVjdE9wdGlvbnNFbFxyXG4gICAgICAuZmluZChcIltkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLXRvb2x0aXAtaWRdLCBbZGF0YS1leWV2YS1wcm9kdWN0LW9wdGlvbi10b29sdGlwLWhlYWRpbmctaWRdXCIpXHJcbiAgICAgIC5maWx0ZXIoKF9pbmRleCwgZWwpID0+ICEkKGVsKS5jbG9zZXN0KFwiW2RhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsXVwiKS5sZW5ndGgpXHJcbiAgICAgIC5yZW1vdmUoKTtcclxuXHJcbiAgICBpZiAoIXRoaXMucHJvZHVjdE9wdGlvbnMubGVuZ3RoKSB7XHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBvcHRpb25JZHMgPSAkcHJvZHVjdE9wdGlvbnNFbFxyXG4gICAgICAuZmluZChcIltkYXRhLXByb2R1Y3QtYXR0cmlidXRlLWlkXVwiKVxyXG4gICAgICAuZmlsdGVyKChfaW5kZXgsIGVsKSA9PiAhJChlbCkuY2xvc2VzdChcIltkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbF1cIikubGVuZ3RoKVxyXG4gICAgICAubWFwKChfaW5kZXgsIGVsKSA9PiBOdW1iZXIoJChlbCkuZGF0YShcInByb2R1Y3QtYXR0cmlidXRlLWlkXCIpKSlcclxuICAgICAgLmdldCgpO1xyXG4gICAgY29uc3QgdG9vbHRpcHMgPSB7fTtcclxuICAgIGNvbnN0IHRvb2x0aXBIZWFkaW5ncyA9IHt9O1xyXG5cclxuICAgIHRoaXMucHJvZHVjdE9wdGlvbnNcclxuICAgICAgLmZpbHRlcigoeyBpZCB9KSA9PiBvcHRpb25JZHMuaW5jbHVkZXMoaWQpKVxyXG4gICAgICAuZm9yRWFjaCgob3B0aW9uKSA9PiB7XHJcbiAgICAgICAgY29uc3Qgb3B0aW9uVG9vbHRpcHMgPSB0aGlzLnJlc29sdmVPcHRpb25Ub29sdGlwcyhvcHRpb24pO1xyXG4gICAgICAgIGlmIChvcHRpb25Ub29sdGlwcykge1xyXG4gICAgICAgICAgdG9vbHRpcHNbb3B0aW9uLmlkXSA9IG9wdGlvblRvb2x0aXBzO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgdGhpcy5jdXN0b21GaWVsZHMuZm9yRWFjaCgoY3VzdG9tRmllbGQpID0+IHtcclxuICAgICAgICAgIGNvbnN0IHZhbHVlVG9vbHRpcEhlYWRpbmdzID0gdGhpcy5jdXN0b21GaWVsZE1hdGNoVG9vbHRpcEhlYWRpbmcoeyBjdXN0b21GaWVsZCwgb3B0aW9uIH0pO1xyXG4gICAgICAgICAgaWYgKHZhbHVlVG9vbHRpcEhlYWRpbmdzKSB7XHJcbiAgICAgICAgICAgIHRvb2x0aXBIZWFkaW5nc1tvcHRpb24uaWRdID0gT2JqZWN0LmFzc2lnbih7fSwgdG9vbHRpcEhlYWRpbmdzW29wdGlvbi5pZF0sIHZhbHVlVG9vbHRpcEhlYWRpbmdzKTtcclxuICAgICAgICAgIH1cclxuICAgICAgICB9KTtcclxuICAgICAgfSk7XHJcblxyXG4gICAgdGhpcy5zaG93SW5saW5lT3B0aW9uVG9vbHRpcHMoJHByb2R1Y3RPcHRpb25zRWwsIHRvb2x0aXBzLCB0b29sdGlwSGVhZGluZ3MpO1xyXG4gIH1cclxuXHJcbiAgcmVuZGVyU3BlY1Rvb2x0aXBzKCkge1xyXG4gICAgY29uc3QgcHJlZml4ID0gXCJfX0BzcGVjX3Rvb2x0aXAgXCI7XHJcblxyXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgICAvLyBNQVNURVIgU1BFQyBUT09MVElQU1xyXG4gICAgLy8gQWRkIGVudHJpZXMgaGVyZSB0byBzaG93IGEgdG9vbHRpcCBvbiBldmVyeSBwcm9kdWN0IHBhZ2UgZm9yXHJcbiAgICAvLyB0aGF0IHNwZWMgcm93IGF1dG9tYXRpY2FsbHkuIE5vIGN1c3RvbSBmaWVsZCBuZWVkZWQgcGVyIHByb2R1Y3QuXHJcbiAgICAvLyBQZXItcHJvZHVjdCBjdXN0b20gZmllbGRzIChlLmcuIF9fQHNwZWNfdG9vbHRpcCBNZW1vcnkpIHdpbGxcclxuICAgIC8vIG92ZXJyaWRlIHRoZXNlIHZhbHVlcyBpZiBwcmVzZW50LlxyXG4gICAgLy8gLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tXHJcbiAgICBjb25zdCBtYXN0ZXJUb29sdGlwcyA9IHtcclxuICAgICAgTWVtb3J5OlxyXG4gICAgICAgICdOb3Qgc3VyZSBpZiB0aGlzIGlzIHRoZSByaWdodCBhbW91bnQgb2YgbWVtb3J5IGZvciB5b3VyIG5lZWRzPyBSZWZlciB0byBvdXIgYmxvZyBvbiA8YSBocmVmPVwiaHR0cHM6Ly93d3cuYm9iam9obnNvbi5jb20vYmxvZy9ob3ctbXVjaC1yYW0tZG8teW91LWFjdHVhbGx5LW5lZWQtaW4tYS1ydWdnZWQtbGFwdG9wL1wiIHRhcmdldD1cIl9ibGFua1wiPlJBTSBOZWVkcyBpbiBhIHJ1Z2dlZCBsYXB0b3A8L2E+LicsXHJcbiAgICAgIC8vICdTdG9yYWdlJzogJ1RoZSBkcml2ZSB3aGVyZSB5b3VyIGZpbGVzIGFuZCBPUyBhcmUgc3RvcmVkLicsXHJcbiAgICAgIC8vICdQcm9jZXNzb3InOiAnVGhlIENQVSBpcyB0aGUgYnJhaW4gb2YgdGhlIGNvbXB1dGVyLicsXHJcbiAgICB9O1xyXG5cclxuICAgIC8vIFJlbW92ZSBhbnkgcHJldmlvdXNseSBpbmplY3RlZCBzcGVjIHRvb2x0aXBzXHJcbiAgICB0aGlzLiRzY29wZS5maW5kKFwiW2RhdGEtZXlldmEtc3BlYy10b29sdGlwXVwiKS5yZW1vdmUoKTtcclxuXHJcbiAgICAvLyBCdWlsZCBmaW5hbCBtYXA6IHN0YXJ0IHdpdGggbWFzdGVyIGRlZmF1bHRzLCBvdmVycmlkZSB3aXRoIHBlci1wcm9kdWN0IGN1c3RvbSBmaWVsZHNcclxuICAgIGNvbnN0IHJlc29sdmVkVG9vbHRpcHMgPSB7IC4uLm1hc3RlclRvb2x0aXBzIH07XHJcblxyXG4gICAgdGhpcy5jdXN0b21GaWVsZHMuZm9yRWFjaCgoeyBuYW1lLCB2YWx1ZSB9KSA9PiB7XHJcbiAgICAgIGlmICghbmFtZS5zdGFydHNXaXRoKHByZWZpeCkpIHtcclxuICAgICAgICByZXR1cm47XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGNvbnN0IHNwZWNOYW1lID0gbmFtZS5zbGljZShwcmVmaXgubGVuZ3RoKS50cmltKCk7XHJcblxyXG4gICAgICBpZiAoc3BlY05hbWUgJiYgdmFsdWUpIHtcclxuICAgICAgICByZXNvbHZlZFRvb2x0aXBzW3NwZWNOYW1lXSA9IHZhbHVlO1xyXG4gICAgICB9XHJcbiAgICB9KTtcclxuXHJcbiAgICBPYmplY3QuZW50cmllcyhyZXNvbHZlZFRvb2x0aXBzKS5mb3JFYWNoKChbc3BlY05hbWUsIHRvb2x0aXBUZXh0XSkgPT4ge1xyXG4gICAgICBjb25zdCAkZGQgPSB0aGlzLiRzY29wZS5maW5kKGBbZGF0YS1zcGVjLW5hbWU9XCIke3NwZWNOYW1lfVwiXWApLmZpcnN0KCk7XHJcblxyXG4gICAgICBpZiAoISRkZC5sZW5ndGgpIHtcclxuICAgICAgICByZXR1cm47XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGNvbnN0ICR0b29sdGlwID0gJCh0aGlzLm9wdGlvblRvb2x0aXBUZW1wbGF0ZS5yZXBsYWNlKFwiPCV0b29sdGlwJT5cIiwgdG9vbHRpcFRleHQpKS5hdHRyKFwiZGF0YS1leWV2YS1zcGVjLXRvb2x0aXBcIiwgc3BlY05hbWUpO1xyXG5cclxuICAgICAgJGRkLmFwcGVuZCgkdG9vbHRpcCk7XHJcbiAgICB9KTtcclxuICB9XHJcblxyXG4gIHNob3dJbmxpbmVPcHRpb25Ub29sdGlwcygkcHJvZHVjdE9wdGlvbnNFbCwgdG9vbHRpcHMsIHRvb2x0aXBIZWFkaW5ncykge1xyXG4gICAgT2JqZWN0LmVudHJpZXModG9vbHRpcHMpLmZvckVhY2goKFtvcHRpb25JZCwgeyB0b29sdGlwLCB2YWx1ZVRvb2x0aXBzID0ge30gfV0pID0+IHtcclxuICAgICAgY29uc3QgJG9wdGlvbiA9ICRwcm9kdWN0T3B0aW9uc0VsLmZpbmQoYFtkYXRhLXByb2R1Y3QtYXR0cmlidXRlLWlkPVwiJHtvcHRpb25JZH1cIl1gKS5maWx0ZXIoKF9pbmRleCwgZWwpID0+ICEkKGVsKS5jbG9zZXN0KFwiW2RhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsXVwiKS5sZW5ndGgpO1xyXG5cclxuICAgICAgaWYgKCEkb3B0aW9uLmxlbmd0aCkge1xyXG4gICAgICAgIHJldHVybjtcclxuICAgICAgfVxyXG5cclxuICAgICAgaWYgKHRvb2x0aXApIHtcclxuICAgICAgICBjb25zdCAkdG9vbHRpcCA9ICQodGhpcy5vcHRpb25Ub29sdGlwVGVtcGxhdGUucmVwbGFjZShcIjwldG9vbHRpcCU+XCIsIHRvb2x0aXApKS5hdHRyKFwiZGF0YS1leWV2YS1wcm9kdWN0LW9wdGlvbi10b29sdGlwLWlkXCIsIG9wdGlvbklkKTtcclxuICAgICAgICBjb25zdCAkbGFiZWwgPSAkb3B0aW9uLmZpbmQoXCJsYWJlbFwiKS5maXJzdCgpO1xyXG5cclxuICAgICAgICBpZiAoJGxhYmVsLmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgICRsYWJlbC5hcHBlbmQoJHRvb2x0aXApO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAkb3B0aW9uLnByZXBlbmQoJHRvb2x0aXApO1xyXG4gICAgICAgIH1cclxuICAgICAgfVxyXG5cclxuICAgICAgT2JqZWN0LmVudHJpZXModmFsdWVUb29sdGlwcykuZm9yRWFjaCgoW3ZhbHVlSWQsIHZhbHVlVG9vbHRpcF0pID0+IHtcclxuICAgICAgICBjb25zdCAkdmFsdWUgPSAkb3B0aW9uLmZpbmQoYFtkYXRhLXByb2R1Y3QtYXR0cmlidXRlLXZhbHVlPVwiJHt2YWx1ZUlkfVwiXWApLmZpcnN0KCk7XHJcblxyXG4gICAgICAgIGlmICghJHZhbHVlLmxlbmd0aCkge1xyXG4gICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgJHRvb2x0aXAgPSAkKHRoaXMub3B0aW9uVmFsdWVUb29sdGlwVGVtcGxhdGUucmVwbGFjZShcIjwldG9vbHRpcCU+XCIsIHZhbHVlVG9vbHRpcCkpLmF0dHIoXCJkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLXRvb2x0aXAtaWRcIiwgYCR7b3B0aW9uSWR9LSR7dmFsdWVJZH1gKTtcclxuXHJcbiAgICAgICAgaWYgKCR2YWx1ZS5pcyhcIm9wdGlvblwiKSkge1xyXG4gICAgICAgICAgaWYgKCR2YWx1ZS5pcyhcIjpzZWxlY3RlZFwiKSkge1xyXG4gICAgICAgICAgICBjb25zdCAkc2VsZWN0ID0gJG9wdGlvbi5maW5kKFwic2VsZWN0XCIpLmZpcnN0KCk7XHJcblxyXG4gICAgICAgICAgICBpZiAoJHNlbGVjdC5sZW5ndGggPiAwKSB7XHJcbiAgICAgICAgICAgICAgJHNlbGVjdC5hZnRlcigkdG9vbHRpcCk7XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgJG9wdGlvbi5hcHBlbmQoJHRvb2x0aXApO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgfSBlbHNlIGlmICgkdmFsdWUuaXMoXCJsYWJlbC5mb3JtLWxhYmVsXCIpICYmICRvcHRpb24uaXMoJ1tkYXRhLXByb2R1Y3QtYXR0cmlidXRlPVwic2V0LXJhZGlvXCJdLCBbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZT1cInByb2R1Y3QtbGlzdFwiXScpKSB7XHJcbiAgICAgICAgICAkdG9vbHRpcC5vbihcImNsaWNrXCIsIFwiLmV5ZXZhX19wcm9kdWN0Vmlldy10b29sdGlwLXRyaWdnZXJcIiwgKGV2ZW50KSA9PiBldmVudC5wcmV2ZW50RGVmYXVsdCgpKTtcclxuICAgICAgICAgIGNvbnN0ICRsYWJlbFRleHQgPSAkdmFsdWUuZmluZChcIi5fbGFiZWxcIikuZmlyc3QoKTtcclxuICAgICAgICAgIGlmICgkbGFiZWxUZXh0Lmxlbmd0aCkge1xyXG4gICAgICAgICAgICAkbGFiZWxUZXh0LmFmdGVyKCR0b29sdGlwKTtcclxuICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICR2YWx1ZS5hcHBlbmQoJHRvb2x0aXApO1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAkdmFsdWUuYWZ0ZXIoJHRvb2x0aXApO1xyXG4gICAgICAgIH1cclxuICAgICAgfSk7XHJcbiAgICB9KTtcclxuXHJcbiAgICBPYmplY3QuZW50cmllcyh0b29sdGlwSGVhZGluZ3MpLmZvckVhY2goKFtvcHRpb25JZCwgdmFsdWVUb29sdGlwSGVhZGluZ3NdKSA9PiB7XHJcbiAgICAgIGNvbnN0ICRvcHRpb24gPSAkcHJvZHVjdE9wdGlvbnNFbC5maW5kKGBbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS1pZD1cIiR7b3B0aW9uSWR9XCJdYCkuZmlsdGVyKChfaW5kZXgsIGVsKSA9PiAhJChlbCkuY2xvc2VzdChcIltkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbF1cIikubGVuZ3RoKTtcclxuXHJcbiAgICAgIGlmICghJG9wdGlvbi5sZW5ndGgpIHtcclxuICAgICAgICByZXR1cm47XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIE9iamVjdC5lbnRyaWVzKHZhbHVlVG9vbHRpcEhlYWRpbmdzKS5mb3JFYWNoKChbdmFsdWVJZCwgdmFsdWVUb29sdGlwSGVhZGluZ10pID0+IHtcclxuICAgICAgICBjb25zdCAkdmFsdWUgPSAkb3B0aW9uLmZpbmQoYFtkYXRhLXByb2R1Y3QtYXR0cmlidXRlLXZhbHVlPVwiJHt2YWx1ZUlkfVwiXWApLmZpcnN0KCk7XHJcblxyXG4gICAgICAgIGlmICghJHZhbHVlLmxlbmd0aCkge1xyXG4gICAgICAgICAgcmV0dXJuO1xyXG4gICAgICAgIH1cclxuXHJcbiAgICAgICAgY29uc3QgJHRvb2x0aXBIZWFkaW5nID0gJCh0aGlzLm9wdGlvblZhbHVlVG9vbHRpcEhlYWRpbmdUZW1wbGF0ZS5yZXBsYWNlKFwiPCVoZWFkaW5nJT5cIiwgdmFsdWVUb29sdGlwSGVhZGluZykpLmF0dHIoXCJkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLXRvb2x0aXAtaGVhZGluZy1pZFwiLCBgJHtvcHRpb25JZH0tJHt2YWx1ZUlkfWApO1xyXG5cclxuICAgICAgICBpZiAoJHZhbHVlLmlzKFwib3B0aW9uXCIpKSB7XHJcbiAgICAgICAgICBpZiAoJHZhbHVlLmlzKFwiOnNlbGVjdGVkXCIpKSB7XHJcbiAgICAgICAgICAgIGNvbnN0ICRzZWxlY3QgPSAkb3B0aW9uLmZpbmQoXCJzZWxlY3RcIikuZmlyc3QoKTtcclxuXHJcbiAgICAgICAgICAgIGlmICgkc2VsZWN0Lmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgICAgICAkc2VsZWN0LmFmdGVyKCR0b29sdGlwSGVhZGluZyk7XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgJG9wdGlvbi5hcHBlbmQoJHRvb2x0aXBIZWFkaW5nKTtcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgfVxyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAkdmFsdWUuYXBwZW5kKCR0b29sdGlwSGVhZGluZyk7XHJcbiAgICAgICAgfVxyXG4gICAgICB9KTtcclxuICAgIH0pO1xyXG4gIH1cclxuXHJcbiAgLyoqXHJcbiAgICogUG9wdWxhdGUgZGVmYXVsdCB2YWx1ZXMgdG8gdGhlIHNob3duIG9wdGlvbnMgYW5kIGRpc3BsYXkgY29udGludWUgYnV0dG9uIGlmIG5lY2Vzc2FyeS5cclxuICAgKiBTdG9wIGF1dG8gdXBkYXRlIHRoZSBtb2RpZmllcnMgdmlldyB1bnRpbCB0aGUgY29udGludWUgYnV0dG9uIGlzIGNsaWNrZWQuXHJcbiAgICpcclxuICAgKiBDb250aW51ZSBidXR0b24gaXMgc2hvd24gaWYgYW55IG9mIHRoZSBmb2xsb3dpbmcgY29uZGl0aW9ucyBhcmUgbWV0OlxyXG4gICAqIC0gb3B0aW9ucyB0aGF0IGhhcyBkZWZhdWx0IHZhbHVlXHJcbiAgICogLSBjaGVja2JveCBvcHRpb25zXHJcbiAgICogLSBvcHRpb25hbCBzZWxlY3Qgb3B0aW9uc1xyXG4gICAqIC0gb3B0aW9uYWwgZGF0ZSBzZWxlY3Qgb3B0aW9uc1xyXG4gICAqIC0gZmlsZSBpbnB1dFxyXG4gICAqIC0gbW9yZSB0aGFuIDEgb3B0aW9uIGFyZSBzaG93biBhdCB0aGUgc2FtZSB0aW1lXHJcbiAgICpcclxuICAgKiBAcGFyYW0ge0FycmF5PE51bWJlcj59IHNob3dPcHRpb25JZHMgc2hvdyBvcHRpb24gaWRzXHJcbiAgICogQHBhcmFtIHtqUXVlcnl9ICRtb2RpZmllcnNNb2RhbE9wdGlvbnNcclxuICAgKiBAcGFyYW0ge2pRdWVyeX0gJG1vZGlmaWVyc01vZGFsQ29udGludWVcclxuICAgKi9cclxuICBwb3B1bGF0ZURlZmF1bHRPcHRpb25WYWx1ZXMoc2hvd09wdGlvbklkcywgJG1vZGlmaWVyc01vZGFsT3B0aW9ucywgJG1vZGlmaWVyc01vZGFsQ29udGludWUpIHtcclxuICAgIGNvbnN0IHNob3duT3B0aW9ucyA9IHRoaXMucHJvZHVjdE9wdGlvbnMuZmlsdGVyKCh7IGlkIH0pID0+IHNob3dPcHRpb25JZHMuaW5jbHVkZXMoaWQpKTtcclxuXHJcbiAgICAvKipcclxuICAgICAqIG9wdGlvbnMgdGhhdCBoYXMgZGVmYXVsdCB2YWx1ZVxyXG4gICAgICovXHJcbiAgICBjb25zdCBkZWZhdWx0T3B0aW9ucyA9IHNob3duT3B0aW9ucy5maWx0ZXIoXHJcbiAgICAgICh7IHByZWZpbGwsIHNlbGVjdGVkX2RhdGUsIHZhbHVlcyB9KSA9PiBwcmVmaWxsIHx8IChzZWxlY3RlZF9kYXRlICYmIChzZWxlY3RlZF9kYXRlLmRheSB8fCBzZWxlY3RlZF9kYXRlLm1vbnRoIHx8IHNlbGVjdGVkX2RhdGUueWVhcikpIHx8IHZhbHVlcz8uZmluZCgoeyBzZWxlY3RlZCB9KSA9PiBzZWxlY3RlZCksXHJcbiAgICApO1xyXG5cclxuICAgIC8qKlxyXG4gICAgICogY2hlY2tib3ggdHlwZSBvcHRpb25zXHJcbiAgICAgKi9cclxuICAgIGNvbnN0IGNoZWNrYm94T3B0aW9ucyA9IHNob3duT3B0aW9ucy5maWx0ZXIoKHsgbm9WYWx1ZSwgdmFsdWUgfSkgPT4gbm9WYWx1ZSB8fCB2YWx1ZSk7XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBmaWxlIHR5cGUgb3B0aW9uc1xyXG4gICAgICovXHJcbiAgICBjb25zdCBmaWxlT3B0aW9ucyA9IHNob3duT3B0aW9ucy5maWx0ZXIoKHsgcGFydGlhbCB9KSA9PiBwYXJ0aWFsID09PSBcImlucHV0LWZpbGVcIik7XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBkYXRlIHR5cGUgb3B0aW9uc1xyXG4gICAgICovXHJcbiAgICBjb25zdCBkYXRlT3B0aW9ucyA9IHNob3duT3B0aW9ucy5maWx0ZXIoKHsgcGFydGlhbCB9KSA9PiBwYXJ0aWFsID09PSBcImRhdGVcIik7XHJcblxyXG4gICAgLyoqXHJcbiAgICAgKiBkcm9wZG93biB0eXBlIG9wdGlvbnNcclxuICAgICAqL1xyXG4gICAgY29uc3QgZHJvcGRvd25PcHRpb25zID0gc2hvd25PcHRpb25zLmZpbHRlcigoeyByZXF1aXJlZCwgcGFydGlhbCB9KSA9PiAhcmVxdWlyZWQgJiYgcGFydGlhbCA9PT0gXCJzZXQtc2VsZWN0XCIpO1xyXG5cclxuICAgIC8qKlxyXG4gICAgICogdGV4dCAvIG11bHRpbGluZSAvIG51bWJlciBvcHRpb25zXHJcbiAgICAgKi9cclxuICAgIGNvbnN0IHRleHRPcHRpb25zID0gc2hvd25PcHRpb25zLmZpbHRlcigoeyBwYXJ0aWFsIH0pID0+IHBhcnRpYWwgPT09IFwiaW5wdXQtdGV4dFwiIHx8IHBhcnRpYWwgPT09IFwidGV4dGFyZWFcIiB8fCBwYXJ0aWFsID09PSBcImlucHV0LW51bWJlcnNcIik7XHJcblxyXG4gICAgaWYgKFxyXG4gICAgICBzaG93T3B0aW9uSWRzLmxlbmd0aCA+IDEgfHxcclxuICAgICAgZGVmYXVsdE9wdGlvbnMubGVuZ3RoID4gMCB8fFxyXG4gICAgICBjaGVja2JveE9wdGlvbnMubGVuZ3RoID4gMCB8fFxyXG4gICAgICBmaWxlT3B0aW9ucy5sZW5ndGggPiAwIHx8XHJcbiAgICAgIGRhdGVPcHRpb25zLmxlbmd0aCA+IDAgfHxcclxuICAgICAgZHJvcGRvd25PcHRpb25zLmxlbmd0aCA+IDAgfHxcclxuICAgICAgdGV4dE9wdGlvbnMubGVuZ3RoID4gMFxyXG4gICAgKSB7XHJcbiAgICAgIC8vIHNob3cgY29udGludWUgYnV0dG9uXHJcbiAgICAgICRtb2RpZmllcnNNb2RhbENvbnRpbnVlLnNob3coKTtcclxuXHJcbiAgICAgIC8vIHN0b3AgYXV0byB1cGRhdGUgdGhlIG1vZGlmaWVycyB2aWV3IHVudGlsIHRoZSBjb250aW51ZSBidXR0b24gaXMgY2xpY2tlZFxyXG4gICAgICB0aGlzLm1hbnVhbFVwZGF0ZU1vZGlmaWVyc1ZpZXcgPSB0cnVlO1xyXG5cclxuICAgICAgLy8gcG9wdWxhdGUgZGVmYXVsdCB2YWx1ZXMgdG8gdGhlIHNob3duIG9wdGlvbnNcclxuICAgICAgZGVmYXVsdE9wdGlvbnMuZm9yRWFjaCgoeyBpZCwgcHJlZmlsbCwgc2VsZWN0ZWRfZGF0ZSwgdmFsdWVzIH0pID0+IHtcclxuICAgICAgICBjb25zdCB2YWx1ZUlkID0gdmFsdWVzPy5maW5kKCh7IHNlbGVjdGVkIH0pID0+IHNlbGVjdGVkKT8uaWQ7XHJcbiAgICAgICAgaWYgKHZhbHVlSWQpIHtcclxuICAgICAgICAgICRtb2RpZmllcnNNb2RhbE9wdGlvbnMuZmluZChcInNlbGVjdFwiKS5maWx0ZXIoYFtuYW1lPVwiYXR0cmlidXRlWyR7aWR9XVwiXWApLnZhbCh2YWx1ZUlkKTtcclxuICAgICAgICAgICRtb2RpZmllcnNNb2RhbE9wdGlvbnMuZmluZCgnaW5wdXRbdHlwZT1cInJhZGlvXCJdJykuZmlsdGVyKGBbbmFtZT1cImF0dHJpYnV0ZVske2lkfV1cIl1bdmFsdWU9XCIke3ZhbHVlSWR9XCJdYCkucHJvcChcImNoZWNrZWRcIiwgdHJ1ZSk7XHJcbiAgICAgICAgfSBlbHNlIGlmIChwcmVmaWxsKSB7XHJcbiAgICAgICAgICAkbW9kaWZpZXJzTW9kYWxPcHRpb25zLmZpbmQoXCJpbnB1dCwgdGV4dGFyZWFcIikuZmlsdGVyKGBbbmFtZT1cImF0dHJpYnV0ZVske2lkfV1cIl1gKS52YWwocHJlZmlsbCk7XHJcbiAgICAgICAgfSBlbHNlIGlmIChzZWxlY3RlZF9kYXRlKSB7XHJcbiAgICAgICAgICBpZiAoc2VsZWN0ZWRfZGF0ZS5kYXkpIHtcclxuICAgICAgICAgICAgJG1vZGlmaWVyc01vZGFsT3B0aW9ucy5maW5kKGBzZWxlY3RbbmFtZT1cImF0dHJpYnV0ZVske2lkfV1bZGF5XVwiXWApLnZhbChzZWxlY3RlZF9kYXRlLmRheSk7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgICBpZiAoc2VsZWN0ZWRfZGF0ZS5tb250aCkge1xyXG4gICAgICAgICAgICAkbW9kaWZpZXJzTW9kYWxPcHRpb25zLmZpbmQoYHNlbGVjdFtuYW1lPVwiYXR0cmlidXRlWyR7aWR9XVttb250aF1cIl1gKS52YWwoc2VsZWN0ZWRfZGF0ZS5tb250aCk7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgICBpZiAoc2VsZWN0ZWRfZGF0ZS55ZWFyKSB7XHJcbiAgICAgICAgICAgICRtb2RpZmllcnNNb2RhbE9wdGlvbnMuZmluZChgc2VsZWN0W25hbWU9XCJhdHRyaWJ1dGVbJHtpZH1dW3llYXJdXCJdYCkudmFsKHNlbGVjdGVkX2RhdGUueWVhcik7XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICB9KTtcclxuXHJcbiAgICAgIC8vIHBvcHVsYXRlIGRlZmF1bHQgdmFsdWVzIHRvIHRoZSBzaG93biBjaGVja2JveCBvcHRpb25zXHJcbiAgICAgIGNoZWNrYm94T3B0aW9ucy5mb3JFYWNoKCh7IGlkLCBjaGVja2VkLCB2YWx1ZSwgbm9WYWx1ZSB9KSA9PiB7XHJcbiAgICAgICAgaWYgKGNoZWNrZWQpIHtcclxuICAgICAgICAgICRtb2RpZmllcnNNb2RhbE9wdGlvbnMuZmluZChgaW5wdXRbbmFtZT1cImF0dHJpYnV0ZVske2lkfV1cIl1bdHlwZT1cImhpZGRlblwiXWApLnZhbCh2YWx1ZSk7XHJcbiAgICAgICAgICAkbW9kaWZpZXJzTW9kYWxPcHRpb25zLmZpbmQoYGlucHV0W25hbWU9XCJhdHRyaWJ1dGVbJHtpZH1dXCJdW3R5cGU9XCJjaGVja2JveFwiXWApLnByb3AoXCJjaGVja2VkXCIsIHRydWUpO1xyXG4gICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAkbW9kaWZpZXJzTW9kYWxPcHRpb25zLmZpbmQoYGlucHV0W25hbWU9XCJhdHRyaWJ1dGVbJHtpZH1dXCJdW3R5cGU9XCJoaWRkZW5cIl1gKS52YWwobm9WYWx1ZSk7XHJcbiAgICAgICAgICAkbW9kaWZpZXJzTW9kYWxPcHRpb25zLmZpbmQoYGlucHV0W25hbWU9XCJhdHRyaWJ1dGVbJHtpZH1dXCJdW3R5cGU9XCJjaGVja2JveFwiXWApLnByb3AoXCJjaGVja2VkXCIsIGZhbHNlKTtcclxuICAgICAgICB9XHJcbiAgICAgIH0pO1xyXG5cclxuICAgICAgLy8gbWFyayBmaWxlIGlucHV0LCBkYXRlIGlucHV0LCBkcm9wZG93biBzZWxlY3QsIHRleHQgaW5wdXQgYXMgc2hvd25cclxuICAgICAgWy4uLmZpbGVPcHRpb25zLCAuLi5kYXRlT3B0aW9ucywgLi4uZHJvcGRvd25PcHRpb25zLCAuLi50ZXh0T3B0aW9uc10uZm9yRWFjaCgoeyBpZCB9KSA9PiB7XHJcbiAgICAgICAgJG1vZGlmaWVyc01vZGFsT3B0aW9ucy5maW5kKGBbbmFtZT1cImF0dHJpYnV0ZVske2lkfV1cIl0sIFtuYW1lPVwiYXR0cmlidXRlWyR7aWR9XVtkYXldXCJdLCBbbmFtZT1cImF0dHJpYnV0ZVske2lkfV1bbW9udGhdXCJdLCBbbmFtZT1cImF0dHJpYnV0ZVske2lkfV1beWVhcl1cIl1gKS5hdHRyKFwiZGF0YS1maWVsZC1zaG93blwiLCBcInRydWVcIik7XHJcbiAgICAgIH0pO1xyXG4gICAgfVxyXG4gIH1cclxuXHJcbiAgZGlzcGxheVNob3dPcHRpb25QcmljZXNQcmVsb2FkZXIoJG1vZGlmaWVyc01vZGFsT3B0aW9ucywgJG1vZGlmaWVyc01vZGFsU3VidG90YWwsIHNob3dPcHRpb25JZHMpIHtcclxuICAgIGNvbnN0IHBhcmFtcyA9IHsgcHJlbG9hZGVyOiB0cnVlIH07XHJcbiAgICBjb25zdCBwcmljZUh0bWwgPSBtdXN0YWNoZS5yZW5kZXIodGhpcy5vcHRpb25QcmljZVRlbXBsYXRlLCBwYXJhbXMsIG51bGwsIFtcIjwlXCIsIFwiJT5cIl0pO1xyXG4gICAgY29uc3QgcHJpY2VUZXh0ID0gbXVzdGFjaGUucmVuZGVyKHRoaXMub3B0aW9uUHJpY2VQbGFpblRlbXBsYXRlLCBwYXJhbXMsIG51bGwsIFtcIjwlXCIsIFwiJT5cIl0pO1xyXG4gICAgY29uc3Qgc3VidG90YWxIdG1sID0gbXVzdGFjaGUucmVuZGVyKHRoaXMuc3VidG90YWxUZW1wbGF0ZSwgcGFyYW1zLCBudWxsLCBbXCI8JVwiLCBcIiU+XCJdKTtcclxuXHJcbiAgICBzaG93T3B0aW9uSWRzLmZvckVhY2goKG9wdGlvbklkKSA9PiB7XHJcbiAgICAgICRtb2RpZmllcnNNb2RhbE9wdGlvbnMuZmluZChgW2RhdGEtcHJvZHVjdC1hdHRyaWJ1dGUtaWQ9XCIke29wdGlvbklkfVwiXSBbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS12YWx1ZV1gKS5lYWNoKChfaSwgZWwpID0+IHtcclxuICAgICAgICBjb25zdCAkdmFsdWUgPSAkKGVsKTtcclxuICAgICAgICBjb25zdCB2YWx1ZUlkID0gTnVtYmVyKCR2YWx1ZS5hdHRyKFwiZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS12YWx1ZVwiKSk7XHJcbiAgICAgICAgaWYgKCF2YWx1ZUlkKSByZXR1cm47XHJcbiAgICAgICAgY29uc3QgJHByaWNlID0gJChwcmljZUh0bWwpLmF0dHIoXCJkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLXByaWNlLWlkXCIsIGAke29wdGlvbklkfS0ke3ZhbHVlSWR9YCk7XHJcblxyXG4gICAgICAgIGlmICgkdmFsdWUuaXMoXCJvcHRpb25cIikpIHtcclxuICAgICAgICAgIC8vIGlmIGFscmVhZHkgaGFzIHByaWNlIGRpc3BsYXllZCBiZWZvcmU/XHJcbiAgICAgICAgICBpZiAoJHZhbHVlLmRhdGEoXCJwcmljZUh0bWxcIikpIHtcclxuICAgICAgICAgICAgaWYgKCEkdmFsdWUuZGF0YShcIm9yaWdpbmFsVGV4dFwiKSkge1xyXG4gICAgICAgICAgICAgICR2YWx1ZS5kYXRhKFwib3JpZ2luYWxUZXh0XCIsICR2YWx1ZS50ZXh0KCkpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICAgICR2YWx1ZS50ZXh0KGAkeyR2YWx1ZS5kYXRhKFwib3JpZ2luYWxUZXh0XCIpfSAke3ByaWNlVGV4dH1gKTtcclxuICAgICAgICAgIH1cclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgY29uc3QgJG9sZCA9ICR2YWx1ZS5maW5kKGBbZGF0YS1leWV2YS1wcm9kdWN0LW9wdGlvbi1wcmljZS1pZD1cIiR7b3B0aW9uSWR9LSR7dmFsdWVJZH1cIl1gKTtcclxuICAgICAgICAgIGlmICgkb2xkLmxlbmd0aCA+IDApIHtcclxuICAgICAgICAgICAgJG9sZC5yZW1vdmUoKTtcclxuICAgICAgICAgICAgY29uc3QgJHBsYWNlaG9sZGVyID0gJHZhbHVlLmZpbmQoXCJbZGF0YS1leWV2YS1wcm9kdWN0LW9wdGlvbi1wcmljZS1wbGFjZWhvbGRlcl1cIik7XHJcbiAgICAgICAgICAgIGlmICgkcGxhY2Vob2xkZXIubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgICAgICRwbGFjZWhvbGRlci5odG1sKCRwcmljZSk7XHJcbiAgICAgICAgICAgIH0gZWxzZSB7XHJcbiAgICAgICAgICAgICAgJHZhbHVlLmFwcGVuZCgkcHJpY2UpO1xyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG4gICAgICB9KTtcclxuICAgIH0pO1xyXG5cclxuICAgICRtb2RpZmllcnNNb2RhbFN1YnRvdGFsLmh0bWwoc3VidG90YWxIdG1sKTtcclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIERpc3BsYXkgcHJpY2VzIHRvIGNvcnJlc3BvbmRpbmcgb3B0aW9ucyBhbmQgb3B0aW9uIHZhbHVlc1xyXG4gICAqXHJcbiAgICogQHBhcmFtIHtqUXVlcnl9ICRtb2RpZmllcnNNb2RhbE9wdGlvbnNcclxuICAgKiBAcGFyYW0ge2pRdWVyeX0gJG1vZGlmaWVyc01vZGFsU3VidG90YWxcclxuICAgKiBAcGFyYW0ge0FycmF5PG51bWJlcj59IHNob3dPcHRpb25JZHMgb3B0aW9uIGlkcyB0byBzaG93IHByaWNlc1xyXG4gICAqIEBwYXJhbSB7Rm9ybURhdGF9IGZvcm1EYXRhXHJcbiAgICogQHBhcmFtIHt7IFtvcHRpb25JZDogbnVtYmVyXTogeyBbdmFsdWVJZDogbnVtYmVyXTogbnVtYmVyIH0gfX0gbm9uZVNhbGVzIG9wdGlvbiB2YWx1ZXMgd2l0aCBub24tc2FsZSBwcmljZXNcclxuICAgKiBAcGFyYW0ge2Jvb2xlYW59IFtpZ25vcmVVcGRhdGVTdWJ0b3RhbD1mYWxzZV0gaWdub3JlIHVwZGF0ZSBzdWJ0b3RhbFxyXG4gICAqL1xyXG4gIC8qKlxyXG4gICAqIEF1dG8tY2FsY3VsYXRlIGFuZCBkaXNwbGF5IGVhY2ggb3B0aW9uIHZhbHVlJ3MgcHJpY2UgYWRqdXN0bWVudCAoZS5nLiBcIigrJDEwMC4wMClcIilcclxuICAgKiBuZXh0IHRvIGl0cyBsYWJlbCBvbiB0aGUgcGxhaW4gKG5vbi1tb2RhbCkgb3B0aW9uIGxpc3QsIHNvIGFkbWlucyBubyBsb25nZXIgbmVlZCB0b1xyXG4gICAqIG1hbnVhbGx5IHR5cGUgdGhlIHByaWNlIGRpZmZlcmVuY2UgaW50byB0aGUgb3B0aW9uIHZhbHVlIG5hbWUuXHJcbiAgICovXHJcbiAgaW5pdElubGluZU9wdGlvblByaWNlSGludHMoKSB7XHJcbiAgICBpZiAodGhpcy5lbmFibGVNb2RpZmllcnNNb2RhbCkgcmV0dXJuO1xyXG5cclxuICAgIGNvbnN0ICRmb3JtID0gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLWNhcnQtaXRlbS1hZGRdXCIpLmZpcnN0KCk7XHJcbiAgICBjb25zdCAkcHJvZHVjdE9wdGlvbnNFbCA9ICRmb3JtLmZpbmQoXCJbZGF0YS1wcm9kdWN0LW9wdGlvbi1jaGFuZ2VdXCIpLmZpcnN0KCk7XHJcblxyXG4gICAgaWYgKCRwcm9kdWN0T3B0aW9uc0VsLmxlbmd0aCA9PT0gMCB8fCAhdGhpcy5wcm9kdWN0T3B0aW9ucz8ubGVuZ3RoKSByZXR1cm47XHJcblxyXG4gICAgY29uc3QgZm9ybURhdGEgPSBuZXcgRm9ybURhdGEoJGZvcm1bMF0pO1xyXG4gICAgY29uc3Qgc2hvd09wdGlvbklkcyA9IHRoaXMucHJvZHVjdE9wdGlvbnMubWFwKCh7IGlkIH0pID0+IGlkKTtcclxuXHJcbiAgICB0aGlzLnNob3dPcHRpb25QcmljZXMoJHByb2R1Y3RPcHRpb25zRWwsICQoKSwgc2hvd09wdGlvbklkcywgZm9ybURhdGEsIHt9LCB0cnVlKS5jYXRjaCgoZXJyKSA9PiB0aGlzLmNvbnNvbGUubG9nKFwiUHJvZHVjdERldGFpbHMgLSBpbml0SW5saW5lT3B0aW9uUHJpY2VIaW50cyBmYWlsZWQ6IFwiLCBlcnIpKTtcclxuICB9XHJcblxyXG4gIGFzeW5jIHNob3dPcHRpb25QcmljZXMoJG1vZGlmaWVyc01vZGFsT3B0aW9ucywgJG1vZGlmaWVyc01vZGFsU3VidG90YWwsIHNob3dPcHRpb25JZHMsIGZvcm1EYXRhLCBub25lU2FsZXMsIGlnbm9yZVVwZGF0ZVN1YnRvdGFsID0gZmFsc2UpIHtcclxuICAgIGNvbnN0IFtzZXR0aW5ncywgW3ByZXYsIC4uLnNlbGVjdGlvbnNdXSA9IGF3YWl0IFByb21pc2UuYWxsKFtcclxuICAgICAgdGhpcy5mZXRjaFNldHRpbmdzKCksXHJcbiAgICAgIHRoaXMuZmV0Y2hPcHRpb25QcmljZXMoXHJcbiAgICAgICAgc2hvd09wdGlvbklkcy5tYXAoKF9pZCkgPT4gdGhpcy5wcm9kdWN0T3B0aW9ucy5maW5kKCh7IGlkIH0pID0+IGlkID09PSBfaWQpKSxcclxuICAgICAgICBmb3JtRGF0YSxcclxuICAgICAgKSxcclxuICAgIF0pO1xyXG5cclxuICAgIGNvbnN0IHNob3dQcmljZSA9ICh2YWx1ZSkgPT4ge1xyXG4gICAgICBpZiAodmFsdWUgPT0gbnVsbCB8fCBNYXRoLmFicyhOdW1iZXIodmFsdWUpKSA8IDAuMDA1KSB7XHJcbiAgICAgICAgcmV0dXJuIFwiXCI7XHJcbiAgICAgIH1cclxuICAgICAgcmV0dXJuIHRoaXMuZm9ybWF0UHJpY2UodmFsdWUsIHRydWUpO1xyXG4gICAgfTtcclxuXHJcbiAgICBzZWxlY3Rpb25zLmZvckVhY2goKHsgb3B0aW9uSWQsIHZhbHVlSWQsIGFkanVzdGVkUHJpY2VzV2l0aFRheCwgYWRqdXN0ZWRQcmljZXNXaXRob3V0VGF4IH0pID0+IHtcclxuICAgICAgbGV0IHBhcmFtcyA9IHtcclxuICAgICAgICAuLi4oc2V0dGluZ3MudGF4LnBkcCAhPT0gXCJFWFwiXHJcbiAgICAgICAgICA/IHtcclxuICAgICAgICAgICAgICBwcmljZVdpdGhUYXhWYWx1ZTogYWRqdXN0ZWRQcmljZXNXaXRoVGF4Py5wcmljZT8udmFsdWUsXHJcbiAgICAgICAgICAgICAgcHJpY2VXaXRoVGF4OiBzaG93UHJpY2UoYWRqdXN0ZWRQcmljZXNXaXRoVGF4Py5wcmljZT8udmFsdWUpLFxyXG4gICAgICAgICAgICAgIG5vblNhbGVQcmljZVdpdGhUYXhWYWx1ZTogYWRqdXN0ZWRQcmljZXNXaXRoVGF4Py5ub25TYWxlUHJpY2VWYWx1ZSA/IGFkanVzdGVkUHJpY2VzV2l0aFRheD8ubm9uU2FsZVByaWNlVmFsdWUgOiBcIlwiLFxyXG4gICAgICAgICAgICAgIG5vblNhbGVQcmljZVdpdGhUYXg6IGFkanVzdGVkUHJpY2VzV2l0aFRheD8ubm9uU2FsZVByaWNlVmFsdWUgPyB0aGlzLmZvcm1hdFByaWNlKGFkanVzdGVkUHJpY2VzV2l0aFRheD8ubm9uU2FsZVByaWNlVmFsdWUsIHRydWUpIDogXCJcIixcclxuICAgICAgICAgICAgfVxyXG4gICAgICAgICAgOiB7fSksXHJcbiAgICAgICAgLi4uKHNldHRpbmdzLnRheC5wZHAgIT09IFwiSU5DXCJcclxuICAgICAgICAgID8ge1xyXG4gICAgICAgICAgICAgIHByaWNlV2l0aG91dFRheFZhbHVlOiBhZGp1c3RlZFByaWNlc1dpdGhvdXRUYXg/LnByaWNlPy52YWx1ZSxcclxuICAgICAgICAgICAgICBwcmljZVdpdGhvdXRUYXg6IHNob3dQcmljZShhZGp1c3RlZFByaWNlc1dpdGhvdXRUYXg/LnByaWNlPy52YWx1ZSksXHJcbiAgICAgICAgICAgICAgbm9uU2FsZVByaWNlV2l0aG91dFRheFZhbHVlOiBhZGp1c3RlZFByaWNlc1dpdGhvdXRUYXg/Lm5vblNhbGVQcmljZVZhbHVlID8gYWRqdXN0ZWRQcmljZXNXaXRob3V0VGF4Py5ub25TYWxlUHJpY2VWYWx1ZSA6IFwiXCIsXHJcbiAgICAgICAgICAgICAgbm9uU2FsZVByaWNlV2l0aG91dFRheDogYWRqdXN0ZWRQcmljZXNXaXRob3V0VGF4Py5ub25TYWxlUHJpY2VWYWx1ZSA/IHRoaXMuZm9ybWF0UHJpY2UoYWRqdXN0ZWRQcmljZXNXaXRob3V0VGF4Py5ub25TYWxlUHJpY2VWYWx1ZSwgdHJ1ZSkgOiBcIlwiLFxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICA6IHt9KSxcclxuICAgICAgfTtcclxuXHJcbiAgICAgIGlmIChwYXJhbXMucHJpY2VXaXRoVGF4IHx8IHBhcmFtcy5wcmljZVdpdGhvdXRUYXgpIHtcclxuICAgICAgICAvLyBvdmVycmlkZSBub24tc2FsZSBwcmljZSBmb3Igb3B0aW9uIHZhbHVlcyBpZiBpdCBpcyBhcHBlYXJzIGluIGN1c3RvbSBmaWVsZCBgX19Abm9uc2FsZWBcclxuICAgICAgICAvLyBhbmQgaWYgaXQncyBoaWdoZXIgdGhhbiB0aGUgY3VycmVudCBwcmljZVxyXG4gICAgICAgIGNvbnN0IG5vblNhbGUgPSBub25lU2FsZXNbb3B0aW9uSWRdPy5bdmFsdWVJZF07XHJcbiAgICAgICAgaWYgKG5vblNhbGUpIHtcclxuICAgICAgICAgIGNvbnN0IGV4Y2hhbmdlZE5vblNhbGUgPSBub25TYWxlICogc2V0dGluZ3MuY3VycmVuY3kuZXhjaGFuZ2VSYXRlO1xyXG4gICAgICAgICAgY29uc3QgcHJpY2VWYWx1ZSA9IHNldHRpbmdzLnRheC5wZHAgIT09IFwiSU5DXCIgPyBhZGp1c3RlZFByaWNlc1dpdGhvdXRUYXg/LnByaWNlPy52YWx1ZSA6IGFkanVzdGVkUHJpY2VzV2l0aFRheD8ucHJpY2U/LnZhbHVlO1xyXG4gICAgICAgICAgaWYgKGV4Y2hhbmdlZE5vblNhbGUgPiBwcmljZVZhbHVlKSB7XHJcbiAgICAgICAgICAgIHBhcmFtcyA9IHtcclxuICAgICAgICAgICAgICAuLi5wYXJhbXMsXHJcbiAgICAgICAgICAgICAgLi4uKHNldHRpbmdzLnRheC5wZHAgIT09IFwiRVhcIlxyXG4gICAgICAgICAgICAgICAgPyB7XHJcbiAgICAgICAgICAgICAgICAgICAgbm9uU2FsZVByaWNlV2l0aFRheFZhbHVlOiBleGNoYW5nZWROb25TYWxlLFxyXG4gICAgICAgICAgICAgICAgICAgIG5vblNhbGVQcmljZVdpdGhUYXg6IHRoaXMuZm9ybWF0UHJpY2UoZXhjaGFuZ2VkTm9uU2FsZSwgdHJ1ZSksXHJcbiAgICAgICAgICAgICAgICAgIH1cclxuICAgICAgICAgICAgICAgIDoge30pLFxyXG4gICAgICAgICAgICAgIC4uLihzZXR0aW5ncy50YXgucGRwICE9PSBcIklOQ1wiXHJcbiAgICAgICAgICAgICAgICA/IHtcclxuICAgICAgICAgICAgICAgICAgICBub25TYWxlUHJpY2VXaXRob3V0VGF4VmFsdWU6IGV4Y2hhbmdlZE5vblNhbGUsXHJcbiAgICAgICAgICAgICAgICAgICAgbm9uU2FsZVByaWNlV2l0aG91dFRheDogdGhpcy5mb3JtYXRQcmljZShleGNoYW5nZWROb25TYWxlLCB0cnVlKSxcclxuICAgICAgICAgICAgICAgICAgfVxyXG4gICAgICAgICAgICAgICAgOiB7fSksXHJcbiAgICAgICAgICAgIH07XHJcbiAgICAgICAgICB9XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBjb25zdCBwcmljZUh0bWwgPSBtdXN0YWNoZS5yZW5kZXIodGhpcy5vcHRpb25QcmljZVRlbXBsYXRlLCBwYXJhbXMsIG51bGwsIFtcIjwlXCIsIFwiJT5cIl0pO1xyXG4gICAgICAgIGNvbnN0IHByaWNlVGV4dCA9IG11c3RhY2hlLnJlbmRlcih0aGlzLm9wdGlvblByaWNlUGxhaW5UZW1wbGF0ZSwgcGFyYW1zLCBudWxsLCBbXCI8JVwiLCBcIiU+XCJdKTtcclxuICAgICAgICBjb25zdCAkcHJpY2UgPSAkKHByaWNlSHRtbCkuYXR0cihcImRhdGEtZXlldmEtcHJvZHVjdC1vcHRpb24tcHJpY2UtaWRcIiwgYCR7b3B0aW9uSWR9LSR7dmFsdWVJZH1gKTtcclxuICAgICAgICBjb25zdCAkb3B0aW9uID0gJG1vZGlmaWVyc01vZGFsT3B0aW9ucy5maW5kKGBbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS1pZD1cIiR7b3B0aW9uSWR9XCJdYCk7XHJcbiAgICAgICAgLy8gc2NvcGUgdG8gdGhlIGxhYmVsIG9ubHk6IHNvbWUgbGF5b3V0cyAoZS5nLiBpbWFnZSBsaXN0IGl0ZW1zKSBhbHNvIHB1dFxyXG4gICAgICAgIC8vIGRhdGEtcHJvZHVjdC1hdHRyaWJ1dGUtdmFsdWUgb24gdGhlIHN1cnJvdW5kaW5nIDxsaT4sIHdoaWNoIHdvdWxkIG90aGVyd2lzZVxyXG4gICAgICAgIC8vIG1hdGNoIHRvbyBhbmQgZHVwbGljYXRlIHRoZSBwcmljZVxyXG4gICAgICAgIGNvbnN0ICR2YWx1ZSA9ICRvcHRpb24uZmluZChgbGFiZWxbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZS12YWx1ZT1cIiR7dmFsdWVJZH1cIl0sIG9wdGlvbltkYXRhLXByb2R1Y3QtYXR0cmlidXRlLXZhbHVlPVwiJHt2YWx1ZUlkfVwiXWApO1xyXG5cclxuICAgICAgICBjb25zdCBwcmljZVNlbGVjdG9yID0gYFtkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLXByaWNlLWlkPVwiJHtvcHRpb25JZH0tJHt2YWx1ZUlkfVwiXWA7XHJcblxyXG4gICAgICAgIGlmICghcGFyYW1zLnByaWNlV2l0aFRheCAmJiAhcGFyYW1zLnByaWNlV2l0aG91dFRheCkge1xyXG4gICAgICAgICAgJHZhbHVlLmZpbmQocHJpY2VTZWxlY3RvcikucmVtb3ZlKCk7XHJcbiAgICAgICAgICByZXR1cm47XHJcbiAgICAgICAgfVxyXG5cclxuICAgICAgICBpZiAoJHZhbHVlLmlzKFwib3B0aW9uXCIpKSB7XHJcbiAgICAgICAgICBpZiAoISR2YWx1ZS5kYXRhKFwib3JpZ2luYWxUZXh0XCIpKSB7XHJcbiAgICAgICAgICAgICR2YWx1ZS5kYXRhKFwib3JpZ2luYWxUZXh0XCIsICR2YWx1ZS50ZXh0KCkpO1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgICAgJHZhbHVlLnRleHQoYCR7JHZhbHVlLmRhdGEoXCJvcmlnaW5hbFRleHRcIil9ICR7cHJpY2VUZXh0fWApO1xyXG4gICAgICAgICAgJHZhbHVlLmRhdGEoXCJwcmljZUh0bWxcIiwgcHJpY2VIdG1sKTtcclxuICAgICAgICB9IGVsc2Uge1xyXG4gICAgICAgICAgJHZhbHVlLmZpbmQocHJpY2VTZWxlY3RvcikucmVtb3ZlKCk7XHJcbiAgICAgICAgICBjb25zdCAkcGxhY2Vob2xkZXIgPSAkdmFsdWUuZmluZChcIltkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLXByaWNlLXBsYWNlaG9sZGVyXVwiKTtcclxuICAgICAgICAgIGlmICgkcGxhY2Vob2xkZXIubGVuZ3RoID4gMCkge1xyXG4gICAgICAgICAgICAkcGxhY2Vob2xkZXIuaHRtbCgkcHJpY2UpO1xyXG4gICAgICAgICAgfSBlbHNlIHtcclxuICAgICAgICAgICAgJHZhbHVlLmFwcGVuZCgkcHJpY2UpO1xyXG4gICAgICAgICAgfVxyXG4gICAgICAgIH1cclxuICAgICAgfVxyXG4gICAgfSk7XHJcblxyXG4gICAgLy8gU2hvdyBzdWJ0b3RhbCBjYWxjdWxhdGVkIGZyb20gYWxsIHNlbGVjdGVkIG9wdGlvbnMgZm9yIHRoZSBjdXJyZW50IHN0ZXBcclxuICAgIGlmICghaWdub3JlVXBkYXRlU3VidG90YWwpIHtcclxuICAgICAgdGhpcy5zaG93T3B0aW9uU3VidG90YWwoJG1vZGlmaWVyc01vZGFsU3VidG90YWwsIHByZXYsIHNldHRpbmdzKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIC8qKlxyXG4gICAqIERpc3BsYXkgc3VidG90YWwgZm9yIHRoZSBjdXJyZW50IHN0ZXBcclxuICAgKlxyXG4gICAqIEBwYXJhbSB7alF1ZXJ5fSAkbW9kaWZpZXJzTW9kYWxTdWJ0b3RhbFxyXG4gICAqIEBwYXJhbSB7e1xyXG4gICAqICAgcHJpY2VzV2l0aFRheDoge1xyXG4gICAqICAgICBwcmljZTogeyB2YWx1ZTogbnVtYmVyLCBjdXJyZW5jeUNvZGU6IHN0cmluZyB9LFxyXG4gICAqICAgICBiYXNlUHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSxcclxuICAgKiAgICAgc2FsZVByaWNlOiB7IHZhbHVlOiBudW1iZXIsIGN1cnJlbmN5Q29kZTogc3RyaW5nIH0gfCBudWxsLFxyXG4gICAqICAgfSxcclxuICAgKiAgIHByaWNlc1dpdGhvdXRUYXg6IHtcclxuICAgKiAgICAgcHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSxcclxuICAgKiAgICAgYmFzZVByaWNlOiB7IHZhbHVlOiBudW1iZXIsIGN1cnJlbmN5Q29kZTogc3RyaW5nIH0sXHJcbiAgICogICBzYWxlUHJpY2U6IHsgdmFsdWU6IG51bWJlciwgY3VycmVuY3lDb2RlOiBzdHJpbmcgfSB8IG51bGwsXHJcbiAgICogfX0gcHJvZHVjdFxyXG4gICAqIEBwYXJhbSB7eyB0YXg6IHsgcGRwOiBudW1iZXIgfSB9fSBzZXR0aW5nc1xyXG4gICAqXHJcbiAgICovXHJcbiAgc2hvd09wdGlvblN1YnRvdGFsKCRtb2RpZmllcnNNb2RhbFN1YnRvdGFsLCBwcm9kdWN0LCBzZXR0aW5ncykge1xyXG4gICAgbGV0IHBhcmFtcyA9IHtcclxuICAgICAgdHh0U3VidG90YWw6IHRoaXMuY29udGV4dC50eHRTdWJ0b3RhbCxcclxuICAgICAgcHJpY2VXaXRoVGF4VmFsdWU6IFwiXCIsXHJcbiAgICAgIHByaWNlV2l0aFRheDogXCJcIixcclxuICAgICAgcHJpY2VXaXRob3V0VGF4VmFsdWU6IFwiXCIsXHJcbiAgICAgIHByaWNlV2l0aG91dFRheDogXCJcIixcclxuICAgIH07XHJcblxyXG4gICAgaWYgKHByb2R1Y3QucHJpY2VzV2l0aFRheD8ucHJpY2UgfHwgcHJvZHVjdC5wcmljZXNXaXRob3V0VGF4Py5wcmljZSkge1xyXG4gICAgICBwYXJhbXMgPSB7XHJcbiAgICAgICAgLi4ucGFyYW1zLFxyXG4gICAgICAgIC4uLihzZXR0aW5ncy50YXgucGRwICE9PSBcIkVYXCJcclxuICAgICAgICAgID8ge1xyXG4gICAgICAgICAgICAgIHByaWNlV2l0aFRheFZhbHVlOiBwcm9kdWN0LnByaWNlc1dpdGhUYXgucHJpY2UudmFsdWUsXHJcbiAgICAgICAgICAgICAgcHJpY2VXaXRoVGF4OiB0aGlzLmZvcm1hdFByaWNlKHByb2R1Y3QucHJpY2VzV2l0aFRheC5wcmljZS52YWx1ZSksXHJcbiAgICAgICAgICAgICAgbm9uU2FsZVByaWNlV2l0aFRheFZhbHVlOiBwcm9kdWN0LnByaWNlc1dpdGhUYXguYmFzZVByaWNlLnZhbHVlID4gcHJvZHVjdC5wcmljZXNXaXRoVGF4LnByaWNlLnZhbHVlID8gcHJvZHVjdC5wcmljZXNXaXRoVGF4LmJhc2VQcmljZS52YWx1ZSA6IFwiXCIsXHJcbiAgICAgICAgICAgICAgbm9uU2FsZVByaWNlV2l0aFRheDogcHJvZHVjdC5wcmljZXNXaXRoVGF4LmJhc2VQcmljZS52YWx1ZSA+IHByb2R1Y3QucHJpY2VzV2l0aFRheC5wcmljZS52YWx1ZSA/IHRoaXMuZm9ybWF0UHJpY2UocHJvZHVjdC5wcmljZXNXaXRoVGF4LmJhc2VQcmljZS52YWx1ZSkgOiBcIlwiLFxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICA6IHt9KSxcclxuICAgICAgICAuLi4oc2V0dGluZ3MudGF4LnBkcCAhPT0gXCJJTkNcIlxyXG4gICAgICAgICAgPyB7XHJcbiAgICAgICAgICAgICAgcHJpY2VXaXRob3V0VGF4VmFsdWU6IHByb2R1Y3QucHJpY2VzV2l0aG91dFRheC5wcmljZS52YWx1ZSxcclxuICAgICAgICAgICAgICBwcmljZVdpdGhvdXRUYXg6IHRoaXMuZm9ybWF0UHJpY2UocHJvZHVjdC5wcmljZXNXaXRob3V0VGF4LnByaWNlLnZhbHVlKSxcclxuICAgICAgICAgICAgICBub25TYWxlUHJpY2VXaXRob3V0VGF4VmFsdWU6IHByb2R1Y3QucHJpY2VzV2l0aG91dFRheC5iYXNlUHJpY2UudmFsdWUgPiBwcm9kdWN0LnByaWNlc1dpdGhvdXRUYXgucHJpY2UudmFsdWUgPyBwcm9kdWN0LnByaWNlc1dpdGhvdXRUYXguYmFzZVByaWNlLnZhbHVlIDogXCJcIixcclxuICAgICAgICAgICAgICBub25TYWxlUHJpY2VXaXRob3V0VGF4OiBwcm9kdWN0LnByaWNlc1dpdGhvdXRUYXguYmFzZVByaWNlLnZhbHVlID4gcHJvZHVjdC5wcmljZXNXaXRob3V0VGF4LnByaWNlLnZhbHVlID8gdGhpcy5mb3JtYXRQcmljZShwcm9kdWN0LnByaWNlc1dpdGhvdXRUYXguYmFzZVByaWNlLnZhbHVlKSA6IFwiXCIsXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgIDoge30pLFxyXG4gICAgICB9O1xyXG4gICAgfVxyXG5cclxuICAgIGNvbnN0IHN1YnRvdGFsSHRtbCA9IG11c3RhY2hlLnJlbmRlcih0aGlzLnN1YnRvdGFsVGVtcGxhdGUsIHBhcmFtcywgbnVsbCwgW1wiPCVcIiwgXCIlPlwiXSk7XHJcbiAgICAkbW9kaWZpZXJzTW9kYWxTdWJ0b3RhbC5odG1sKHN1YnRvdGFsSHRtbCk7XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKiBTaG93IHN1bW1hcnkgb2Ygc2VsZWN0ZWQgb3B0aW9ucyBiZWZvcmUgYWRkaW5nIHRvIGNhcnRcclxuICAgKlxyXG4gICAqIEBwYXJhbSB7alF1ZXJ5fSAkbW9kaWZpZXJzTW9kYWxPcHRpb25zXHJcbiAgICogQHBhcmFtIHtqUXVlcnl9ICRtb2RpZmllcnNNb2RhbFN1bW1hcnlcclxuICAgKiBAcGFyYW0ge2pRdWVyeX0gJG1vZGlmaWVyc01vZGFsU3VidG90YWxcclxuICAgKiBAcGFyYW0ge2pRdWVyeX0gJG1vZGlmaWVyc01vZGFsVGl0bGVcclxuICAgKiBAcGFyYW0ge2pRdWVyeX0gJGFkZFRvQ2FydFdyYXBwZXJcclxuICAgKiBAcGFyYW0ge0Zvcm1EYXRhfSBmb3JtRGF0YVxyXG4gICAqIEBwYXJhbSB7Ym9vbGVhbn0gcHJlbG9hZGVyXHJcbiAgICovXHJcbiAgc2hvd1N1bW1hcnkoJG1vZGlmaWVyc01vZGFsT3B0aW9ucywgJG1vZGlmaWVyc01vZGFsU3VtbWFyeSwgJG1vZGlmaWVyc01vZGFsU3VidG90YWwsICRtb2RpZmllcnNNb2RhbFRpdGxlLCAkYWRkVG9DYXJ0V3JhcHBlciwgZm9ybURhdGEsIHByZWxvYWRlciA9IGZhbHNlKSB7XHJcbiAgICAkbW9kaWZpZXJzTW9kYWxUaXRsZS5odG1sKHRoaXMuY29udGV4dC50eHRSZXZpZXdTZWxlY3Rpb25zKTtcclxuXHJcbiAgICBjb25zdCBvcHRpb25zID0gW107XHJcbiAgICBjb25zdCBzdWJ0b3RhbEh0bWwgPSAhcHJlbG9hZGVyID8gJG1vZGlmaWVyc01vZGFsU3VidG90YWwuaHRtbCgpIDogbXVzdGFjaGUucmVuZGVyKHRoaXMuc3VidG90YWxUZW1wbGF0ZSwgeyBwcmVsb2FkZXIgfSwgbnVsbCwgW1wiPCVcIiwgXCIlPlwiXSk7XHJcbiAgICBjb25zdCAkc3VidG90YWwgPSAkKHN1YnRvdGFsSHRtbCkuYXR0cihcImRhdGEtZXlldmEtbW9kaWZpZXJzLW1vZGFsLWNvbXBsZXRlLXN1YnRvdGFsXCIsIFwiXCIpO1xyXG5cclxuICAgIHRoaXMucHJvZHVjdE9wdGlvbnMuZm9yRWFjaCgob3B0aW9uKSA9PiB7XHJcbiAgICAgIGNvbnN0IGRheVN0ciA9IGZvcm1EYXRhLmdldChgYXR0cmlidXRlWyR7b3B0aW9uLmlkfV1bZGF5XWApO1xyXG4gICAgICBjb25zdCBtb250aFN0ciA9IGZvcm1EYXRhLmdldChgYXR0cmlidXRlWyR7b3B0aW9uLmlkfV1bbW9udGhdYCk7XHJcbiAgICAgIGNvbnN0IHllYXJTdHIgPSBmb3JtRGF0YS5nZXQoYGF0dHJpYnV0ZVske29wdGlvbi5pZH1dW3llYXJdYCk7XHJcblxyXG4gICAgICBpZiAoZGF5U3RyIHx8IG1vbnRoU3RyIHx8IHllYXJTdHIpIHtcclxuICAgICAgICBvcHRpb25zLnB1c2goe1xyXG4gICAgICAgICAgbmFtZTogb3B0aW9uLmRpc3BsYXlfbmFtZSxcclxuICAgICAgICAgIHZhbHVlOiBuZXcgRGF0ZShgJHt5ZWFyU3RyfS0ke21vbnRoU3RyfS0ke2RheVN0cn1gKS50b0xvY2FsZURhdGVTdHJpbmcoKSxcclxuICAgICAgICAgIC8vIHZhbHVlOiBgJHt5ZWFyU3RyfS0ke21vbnRoU3RyfS0ke2RheVN0cn1gLFxyXG4gICAgICAgIH0pO1xyXG4gICAgICAgIHJldHVybjtcclxuICAgICAgfVxyXG5cclxuICAgICAgY29uc3QgdmFsdWVTdHIgPSBmb3JtRGF0YS5nZXRBbGwoYGF0dHJpYnV0ZVske29wdGlvbi5pZH1dYCkuc2xpY2UoLTEpWzBdO1xyXG4gICAgICBpZiAoIXZhbHVlU3RyIHx8IHZhbHVlU3RyID09PSBcIjBcIikgcmV0dXJuO1xyXG5cclxuICAgICAgaWYgKHZhbHVlU3RyIGluc3RhbmNlb2YgRmlsZSkge1xyXG4gICAgICAgIGlmICh2YWx1ZVN0ci5uYW1lKSB7XHJcbiAgICAgICAgICBvcHRpb25zLnB1c2goe1xyXG4gICAgICAgICAgICBuYW1lOiBvcHRpb24uZGlzcGxheV9uYW1lLFxyXG4gICAgICAgICAgICB2YWx1ZTogdmFsdWVTdHIubmFtZSxcclxuICAgICAgICAgIH0pO1xyXG4gICAgICAgIH1cclxuICAgICAgICByZXR1cm47XHJcbiAgICAgIH1cclxuXHJcbiAgICAgIGNvbnN0IHZhbHVlSWQgPSB2YWx1ZVN0ciA/IE51bWJlcih2YWx1ZVN0cikgOiBudWxsO1xyXG5cclxuICAgICAgLy8gc3RvcCBpZiBpdCBpcyBjaGVja2JveCBhbmQgbm90IGNoZWNrZWRcclxuICAgICAgaWYgKG9wdGlvbi5ub1ZhbHVlICYmIG9wdGlvbi5ub1ZhbHVlID09PSB2YWx1ZUlkKSByZXR1cm47XHJcblxyXG4gICAgICBjb25zdCB2YWx1ZUxhYmVsID0gb3B0aW9uLnZhbHVlcz8uZmluZCgoeyBpZCB9KSA9PiBpZCA9PT0gdmFsdWVJZCk/LmxhYmVsIHx8IChvcHRpb24udmFsdWUgPT09IHZhbHVlSWQgPyBvcHRpb24ubGFiZWwgOiB1bmRlZmluZWQpO1xyXG5cclxuICAgICAgY29uc3QgcHJpY2VIdG1sID0gJG1vZGlmaWVyc01vZGFsT3B0aW9ucy5maW5kKGBbZGF0YS1leWV2YS1wcm9kdWN0LW9wdGlvbi1wcmljZS1pZD1cIiR7b3B0aW9uLmlkfS0ke3ZhbHVlSWR9XCJdYCkuZmlyc3QoKS5jbG9uZSgpLnJlbW92ZUF0dHIoXCJkYXRhLWV5ZXZhLXByb2R1Y3Qtb3B0aW9uLXByaWNlLWlkXCIpWzBdPy5vdXRlckhUTUw7XHJcblxyXG4gICAgICBjb25zdCBvcHRpb25FbFByaWNlSHRtbCA9ICRtb2RpZmllcnNNb2RhbE9wdGlvbnMuZmluZChgc2VsZWN0W25hbWU9XCJhdHRyaWJ1dGVbJHtvcHRpb24uaWR9XVwiXSBvcHRpb25bdmFsdWU9XCIke3ZhbHVlSWR9XCJdYCkuZGF0YShcInByaWNlSHRtbFwiKTtcclxuXHJcbiAgICAgIG9wdGlvbnMucHVzaCh7XHJcbiAgICAgICAgbmFtZTogb3B0aW9uLmRpc3BsYXlfbmFtZSxcclxuICAgICAgICB2YWx1ZTogdmFsdWVMYWJlbCB8fCB2YWx1ZVN0cixcclxuICAgICAgICBwcmljZUh0bWw6IHByaWNlSHRtbCB8fCBvcHRpb25FbFByaWNlSHRtbCxcclxuICAgICAgfSk7XHJcbiAgICB9KTtcclxuXHJcbiAgICBjb25zdCBzdW1tYXJ5SHRtbCA9IG11c3RhY2hlLnJlbmRlcih0aGlzLnN1bW1hcnlUZW1wbGF0ZSwgeyBvcHRpb25zIH0sIG51bGwsIFtcIjwlXCIsIFwiJT5cIl0pO1xyXG4gICAgJG1vZGlmaWVyc01vZGFsU3VtbWFyeS5odG1sKHN1bW1hcnlIdG1sKTtcclxuXHJcbiAgICAvLyBJbnNlcnQgc3VidG90YWwgdG8gdG8gYWRkIHRvIGNhcnQgd3JhcHBlciBhbmQgc2hvdyBpdFxyXG4gICAgJGFkZFRvQ2FydFdyYXBwZXIuZmluZChcIltkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC1jb21wbGV0ZS1zdWJ0b3RhbF1cIikucmVtb3ZlKCk7XHJcbiAgICAkYWRkVG9DYXJ0V3JhcHBlci5maW5kKHRoaXMuYWRkVG9DYXJ0V3JhcHBlclNlbGVjdG9yKS5wcmVwZW5kKCRzdWJ0b3RhbCk7XHJcbiAgICAkYWRkVG9DYXJ0V3JhcHBlci5zaG93KCk7XHJcbiAgfVxyXG5cclxuICAvKipcclxuICAgKlxyXG4gICAqIEBwYXJhbSB7T2JqZWN0fSBkYXRhXHJcbiAgICogQHBhcmFtIHtPYmplY3R9IFtkYXRhLnByaWNlXVxyXG4gICAqIEBwYXJhbSB7T2JqZWN0fSBbZGF0YS5wcmljZS53aXRob3V0X3RheF1cclxuICAgKiBAcGFyYW0ge3N0cmluZ30gZGF0YS5wcmljZS53aXRob3V0X3RheC5mb3JtYXR0ZWRcclxuICAgKiBAcGFyYW0ge251bWJlcn0gZGF0YS5wcmljZS53aXRob3V0X3RheC52YWx1ZVxyXG4gICAqIEBwYXJhbSB7c3RyaW5nfSBkYXRhLnByaWNlLndpdGhvdXRfdGF4LmN1cnJlbmN5XHJcbiAgICogQHBhcmFtIHtzdHJpbmd9IGRhdGEucHJpY2UudGF4X2xhYmVsXHJcbiAgICogQHBhcmFtIHtPYmplY3R9IFtkYXRhLnByaWNlLnNhbGVfcHJpY2Vfd2l0aG91dF90YXhdXHJcbiAgICogQHBhcmFtIHtzdHJpbmd9IGRhdGEucHJpY2Uuc2FsZV9wcmljZV93aXRob3V0X3RheC5mb3JtYXR0ZWRcclxuICAgKiBAcGFyYW0ge251bWJlcn0gZGF0YS5wcmljZS5zYWxlX3ByaWNlX3dpdGhvdXRfdGF4LnZhbHVlXHJcbiAgICogQHBhcmFtIHtzdHJpbmd9IGRhdGEucHJpY2Uuc2FsZV9wcmljZV93aXRob3V0X3RheC5jdXJyZW5jeVxyXG4gICAqIEBwYXJhbSB7T2JqZWN0fSBbZGF0YS5wcmljZS53aXRoX3RheF1cclxuICAgKiBAcGFyYW0ge3N0cmluZ30gZGF0YS5wcmljZS53aXRoX3RheC5mb3JtYXR0ZWRcclxuICAgKiBAcGFyYW0ge251bWJlcn0gZGF0YS5wcmljZS53aXRoX3RheC52YWx1ZVxyXG4gICAqIEBwYXJhbSB7c3RyaW5nfSBkYXRhLnByaWNlLndpdGhfdGF4LmN1cnJlbmN5XHJcbiAgICogQHBhcmFtIHtPYmplY3R9IFtkYXRhLnByaWNlLnNhbGVfcHJpY2Vfd2l0aF90YXhdXHJcbiAgICogQHBhcmFtIHtzdHJpbmd9IGRhdGEucHJpY2Uuc2FsZV9wcmljZV93aXRoX3RheC5mb3JtYXR0ZWRcclxuICAgKiBAcGFyYW0ge251bWJlcn0gZGF0YS5wcmljZS5zYWxlX3ByaWNlX3dpdGhfdGF4LnZhbHVlXHJcbiAgICogQHBhcmFtIHtzdHJpbmd9IGRhdGEucHJpY2Uuc2FsZV9wcmljZV93aXRoX3RheC5jdXJyZW5jeVxyXG4gICAqL1xyXG4gIHVwZGF0ZU1vZGlmaWVyc1N1YnRvdGFsKGRhdGEpIHtcclxuICAgIGNvbnN0ICRmb3JtID0gdGhpcy4kc2NvcGUuZmluZChcIltkYXRhLWNhcnQtaXRlbS1hZGRdXCIpO1xyXG4gICAgY29uc3QgJHByb2R1Y3RPcHRpb25zRWwgPSAkZm9ybS5maW5kKFwiW2RhdGEtcHJvZHVjdC1vcHRpb24tY2hhbmdlXVwiKTtcclxuICAgIGNvbnN0ICRtb2RpZmllcnNNb2RhbFN1YnRvdGFsID0gJHByb2R1Y3RPcHRpb25zRWwuZmluZChcIltkYXRhLWV5ZXZhLW1vZGlmaWVycy1tb2RhbC1mb290ZXItc3VidG90YWxdXCIpO1xyXG5cclxuICAgIGxldCBwYXJhbXMgPSB7XHJcbiAgICAgIHR4dFN1YnRvdGFsOiB0aGlzLmNvbnRleHQudHh0U3VidG90YWwsXHJcbiAgICAgIHByaWNlV2l0aFRheFZhbHVlOiBcIlwiLFxyXG4gICAgICBwcmljZVdpdGhUYXg6IFwiXCIsXHJcbiAgICAgIHByaWNlV2l0aG91dFRheFZhbHVlOiBcIlwiLFxyXG4gICAgICBwcmljZVdpdGhvdXRUYXg6IFwiXCIsXHJcbiAgICB9O1xyXG5cclxuICAgIGlmIChkYXRhLnByaWNlKSB7XHJcbiAgICAgIHBhcmFtcyA9IHtcclxuICAgICAgICAuLi5wYXJhbXMsXHJcbiAgICAgICAgLi4uKGRhdGEucHJpY2Uud2l0aF90YXhcclxuICAgICAgICAgID8ge1xyXG4gICAgICAgICAgICAgIHByaWNlV2l0aFRheFZhbHVlOiBkYXRhLnByaWNlLndpdGhfdGF4LnZhbHVlLFxyXG4gICAgICAgICAgICAgIHByaWNlV2l0aFRheDogZGF0YS5wcmljZS53aXRoX3RheC5mb3JtYXR0ZWQsXHJcbiAgICAgICAgICAgIH1cclxuICAgICAgICAgIDoge30pLFxyXG4gICAgICAgIC4uLihkYXRhLnByaWNlLndpdGhvdXRfdGF4XHJcbiAgICAgICAgICA/IHtcclxuICAgICAgICAgICAgICBwcmljZVdpdGhvdXRUYXhWYWx1ZTogZGF0YS5wcmljZS53aXRob3V0X3RheC52YWx1ZSxcclxuICAgICAgICAgICAgICBwcmljZVdpdGhvdXRUYXg6IGRhdGEucHJpY2Uud2l0aG91dF90YXguZm9ybWF0dGVkLFxyXG4gICAgICAgICAgICB9XHJcbiAgICAgICAgICA6IHt9KSxcclxuICAgICAgfTtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBzdWJ0b3RhbEh0bWwgPSBtdXN0YWNoZS5yZW5kZXIodGhpcy5zdWJ0b3RhbFRlbXBsYXRlLCBwYXJhbXMsIG51bGwsIFtcIjwlXCIsIFwiJT5cIl0pO1xyXG4gICAgJG1vZGlmaWVyc01vZGFsU3VidG90YWwuaHRtbChzdWJ0b3RhbEh0bWwpO1xyXG4gIH1cclxufVxyXG4iLCIvKipcbiAqIFBhcnNlcyBhbiBJU08gZGF0ZS10aW1lIHN0cmluZyBhbmQgZXh0cmFjdHMgdGhlIGNvbXBvbmVudHMuXG4gKlxuICogQHBhcmFtIHtzdHJpbmd9IHN0ciAtIFRoZSBkYXRlLXRpbWUgc3RyaW5nIHRvIHBhcnNlLlxuICogQHJldHVybnMge09iamVjdHxudWxsfSBBbiBvYmplY3QgY29udGFpbmluZyB0aGUgZXh0cmFjdGVkIGNvbXBvbmVudHMsIG9yIGBudWxsYCBpZiB0aGUgZm9ybWF0IGlzIGludmFsaWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBwYXJzZURhdGVUaW1lU3RyaW5nKHN0cikge1xuICAgIGNvbnN0IHJlZ2V4ID0gL15cXHMqKD86KD86KFxcZHs0fSktKFxcZHsyfSktKFxcZHsyfSkpfCg/OihcXGR7Mn0pLShcXGR7Mn0pKSk/KD86W1RcXHNdKT8oPzooXFxkezJ9KTooXFxkezJ9KTooXFxkezJ9KSg/OlxcLlxcZCspP3woXFxkezJ9KTooXFxkezJ9KXwoXFxkezJ9KSk/XFxzKig/Olp8KFsrLV0pKFxcZHsxLDJ9KSg/Ojo/KFxcZHsyfSkpPyk/XFxzKiQvO1xuXG4gICAgY29uc3QgbWF0Y2ggPSBzdHIudHJpbSgpLm1hdGNoKHJlZ2V4KTtcbiAgICBpZiAoIW1hdGNoKSB7XG4gICAgICAgIHJldHVybiBudWxsOyAvLyBJbnZhbGlkIGZvcm1hdFxuICAgIH1cblxuICAgIGNvbnN0IFtcbiAgICAgICAgLFxuICAgICAgICB5ZWFyLCBtb250aCwgZGF5LCAvLyBbMV0sIFsyXSwgWzNdXG4gICAgICAgIHNob3J0TW9udGgsIHNob3J0RGF5LCAvLyBbNF0sIFs1XVxuICAgICAgICBob3VyLCBtaW51dGUsIHNlY29uZCwgLy8gWzZdLCBbN10sIFs4XVxuICAgICAgICBzaG9ydEhvdXIsIHNob3J0TWludXRlLCAvLyBbOV0sIFsxMF1cbiAgICAgICAgc2luZ2xlVGltZUNvbXBvbmVudCwgLy8gWzExXVxuICAgICAgICB0elNpZ24sIHR6SG91ck9mZnNldCwgdHpNaW51dGVPZmZzZXQsIC8vIFsxMl0sIFsxM10sIFsxNF1cbiAgICBdID0gbWF0Y2g7XG5cbiAgICBjb25zdCByZXN1bHQgPSB7fTtcblxuICAgIC8vIERhdGUgY29tcG9uZW50c1xuICAgIGlmICh5ZWFyICYmIG1vbnRoICYmIGRheSkge1xuICAgICAgICByZXN1bHQueWVhciA9IHBhcnNlSW50KHllYXIsIDEwKTtcbiAgICAgICAgcmVzdWx0Lm1vbnRoID0gcGFyc2VJbnQobW9udGgsIDEwKTtcbiAgICAgICAgcmVzdWx0LmRheSA9IHBhcnNlSW50KGRheSwgMTApO1xuICAgIH0gZWxzZSBpZiAoc2hvcnRNb250aCAmJiBzaG9ydERheSkge1xuICAgICAgICByZXN1bHQubW9udGggPSBwYXJzZUludChzaG9ydE1vbnRoLCAxMCk7XG4gICAgICAgIHJlc3VsdC5kYXkgPSBwYXJzZUludChzaG9ydERheSwgMTApO1xuICAgIH1cblxuICAgIC8vIFRpbWUgY29tcG9uZW50c1xuICAgIGlmIChob3VyICE9PSB1bmRlZmluZWQgJiYgbWludXRlICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgcmVzdWx0LmhvdXIgPSBwYXJzZUludChob3VyLCAxMCk7XG4gICAgICAgIHJlc3VsdC5taW51dGUgPSBwYXJzZUludChtaW51dGUsIDEwKTtcbiAgICAgICAgaWYgKHNlY29uZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICByZXN1bHQuc2Vjb25kID0gcGFyc2VJbnQoc2Vjb25kLCAxMCk7XG4gICAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHNob3J0SG91ciAhPT0gdW5kZWZpbmVkICYmIHNob3J0TWludXRlICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgcmVzdWx0LmhvdXIgPSBwYXJzZUludChzaG9ydEhvdXIsIDEwKTtcbiAgICAgICAgcmVzdWx0Lm1pbnV0ZSA9IHBhcnNlSW50KHNob3J0TWludXRlLCAxMCk7XG4gICAgfSBlbHNlIGlmIChzaW5nbGVUaW1lQ29tcG9uZW50ICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgcmVzdWx0LmhvdXIgPSBwYXJzZUludChzaW5nbGVUaW1lQ29tcG9uZW50LCAxMCk7XG4gICAgfVxuXG4gICAgLy8gVGltZXpvbmVcbiAgICBpZiAodHpTaWduICYmIHR6SG91ck9mZnNldCkge1xuICAgICAgICBjb25zdCBzaWduID0gdHpTaWduID09PSAnKycgPyAxIDogLTE7XG4gICAgICAgIGNvbnN0IHR6SG91ciA9IHBhcnNlSW50KHR6SG91ck9mZnNldCwgMTApO1xuICAgICAgICBjb25zdCB0ek1pbnV0ZSA9IHR6TWludXRlT2Zmc2V0ID8gcGFyc2VJbnQodHpNaW51dGVPZmZzZXQsIDEwKSA6IDA7XG4gICAgICAgIHJlc3VsdC50aW1lem9uZSA9IHNpZ24gKiAodHpIb3VyICsgdHpNaW51dGUgLyA2MCk7XG4gICAgfSBlbHNlIGlmIChzdHIuaW5jbHVkZXMoJ1onKSkge1xuICAgICAgICByZXN1bHQudGltZXpvbmUgPSAwO1xuICAgIH1cblxuICAgIHJldHVybiByZXN1bHQ7XG59XG5cbi8qKlxuICogQ29udmVydHMgYSBkYXRlLXRpbWUgc3RyaW5nIGludG8gYSBEYXRlIG9iamVjdCBhZGp1c3RlZCBmb3IgY291bnRkb3duIHB1cnBvc2VzLlxuICpcbiAqIC0gSWYgdGhlIGRhdGUtdGltZSBzdHJpbmcgZG9lcyBub3QgaW5jbHVkZSBhIHllYXIsIG1vbnRoLCBvciBkYXksIGl0IGlzIHRyZWF0ZWQgYXMgYSBkYWlseSBjb3VudGRvd24uXG4gKiAgIFRoZSBmdW5jdGlvbiB3aWxsIHNldCB0aGUgZGF0ZSB0byB0b2RheSBvciByb2xsIG92ZXIgdG8gdGhlIG5leHQgZGF5IGlmIHRoZSB0aW1lIGhhcyBhbHJlYWR5IHBhc3NlZC5cbiAqIC0gSWYgdGhlIGRhdGUtdGltZSBzdHJpbmcgZG9lcyBub3QgaW5jbHVkZSBhbiBob3VyLCBtaW51dGUsIG9yIHNlY29uZCwgdGhleSBkZWZhdWx0IHRvIDAuXG4gKiAtIFRoZSBmdW5jdGlvbiBhZGp1c3RzIGZvciB0aGUgc3BlY2lmaWVkIHRpbWV6b25lIG9mZnNldC5cbiAqXG4gKiBAcGFyYW0ge3N0cmluZ30gc3RyIC0gVGhlIGRhdGUtdGltZSBzdHJpbmcgdG8gcGFyc2UuXG4gKiBAcmV0dXJucyB7RGF0ZXx1bmRlZmluZWR9IEEgRGF0ZSBvYmplY3QgdXNlZCBmb3IgdGhlIGNvdW50ZG93biwgb3IgYHVuZGVmaW5lZGAgaWYgcGFyc2luZyBmYWlscy5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHBhcnNlQ291bnRkb3duRGF0ZShzdHIpIHtcbiAgICBjb25zdCBwYXJzZWREYXRlID0gcGFyc2VEYXRlVGltZVN0cmluZyhzdHIpO1xuICAgIGlmICghcGFyc2VkRGF0ZSkgcmV0dXJuO1xuXG4gICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG9iamVjdC1jdXJseS1uZXdsaW5lXG4gICAgY29uc3QgeyB5ZWFyLCBtb250aCwgZGF5LCBob3VyLCBtaW51dGUsIHNlY29uZCwgdGltZXpvbmUgfSA9IHBhcnNlZERhdGU7XG5cbiAgICBjb25zdCBub3cgPSBuZXcgRGF0ZSgpO1xuICAgIGNvbnN0IHkgPSB5ZWFyID8/IG5vdy5nZXRGdWxsWWVhcigpO1xuICAgIGNvbnN0IG0gPSBtb250aCA/PyAobm93LmdldE1vbnRoKCkgKyAxKTtcbiAgICBjb25zdCBkID0gZGF5ID8/IG5vdy5nZXREYXRlKCk7XG4gICAgY29uc3QgaCA9IGhvdXIgfHwgMDtcbiAgICBjb25zdCBtaW4gPSBtaW51dGUgfHwgMDtcbiAgICBjb25zdCBzZWMgPSBzZWNvbmQgfHwgMDtcblxuICAgIGxldCBkYXRlO1xuXG4gICAgaWYgKHRpbWV6b25lICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgY29uc3QgdXRjTWlsbGlzID0gRGF0ZS5VVEMoeSwgbSAtIDEsIGQsIGgsIG1pbiwgc2VjKSAtICh0aW1lem9uZSAqIDYwICogNjAgKiAxMDAwKTtcbiAgICAgICAgZGF0ZSA9IG5ldyBEYXRlKHV0Y01pbGxpcyk7XG4gICAgfSBlbHNlIHtcbiAgICAgICAgZGF0ZSA9IG5ldyBEYXRlKCk7XG4gICAgICAgIGlmICh5ZWFyKSBkYXRlLnNldEZ1bGxZZWFyKHllYXIpO1xuICAgICAgICBpZiAobW9udGgpIGRhdGUuc2V0TW9udGgobW9udGggLSAxKTtcbiAgICAgICAgaWYgKGRheSkgZGF0ZS5zZXREYXRlKGRheSk7XG4gICAgICAgIGRhdGUuc2V0SG91cnMoaCk7XG4gICAgICAgIGRhdGUuc2V0TWludXRlcyhtaW4pO1xuICAgICAgICBkYXRlLnNldFNlY29uZHMoc2VjKTtcbiAgICB9XG5cbiAgICBpZiAoIXllYXIgJiYgIW1vbnRoICYmICFkYXkpIHtcbiAgICAgICAgLy8gZm9yIGRhaWx5IGNvdW50ZG93biwgYWRkIDEgZGF5IGlmIGRhdGUgaXMgaW4gdGhlIHBhc3RcbiAgICAgICAgaWYgKGRhdGUgPCBub3cpIHtcbiAgICAgICAgICAgIGRhdGUuc2V0RGF0ZShkYXRlLmdldERhdGUoKSArIDEpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIGRhdGU7XG59XG5cbi8qKlxuICogKipTYWxlQ291bnRkb3duIFNpbmdsZXRvbiBPYmplY3QqKlxuICpcbiAqIE1hbmFnZXMgY291bnRkb3duIHRpbWVycyBmb3Igc2FsZXMgb3IgcHJvbW90aW9uYWwgZXZlbnRzIG9uIHlvdXIgd2Vic2l0ZS5cbiAqIEl0IGhhbmRsZXMgbXVsdGlwbGUgY291bnRkb3duIGVsZW1lbnRzLCB1cGRhdGVzIHRoZW0gaW4gcmVhbC10aW1lLCBhbmQgbWFuYWdlcyB2aXNpYmlsaXR5IGJhc2VkIG9uIHRoZSB2aWV3cG9ydC5cbiAqXG4gKiAtLS1cbiAqXG4gKiAqKlVzYWdlOioqXG4gKlxuICogKioxLiBDb25maWd1cmUgdGhlIENvdW50ZG93biAoT3B0aW9uYWwpOioqXG4gKlxuICogYGBgamF2YXNjcmlwdFxuICogU2FsZUNvdW50ZG93bi5jb25maWd1cmUoe1xuICogICAvLyBPcHRpb25hbCBzZXR0aW5nc1xuICogICBkYXRlRGF0YU5hbWU6ICdzYWxlQ291bnRkb3duRGF0ZScsICAgICAgIC8vIERhdGEgYXR0cmlidXRlIGZvciBjb3VudGRvd24gZGF0ZVxuICogICBpblZpZXdwb3J0RGF0YU5hbWU6ICdzYWxlQ291bnRkb3duSW5WaWV3cG9ydCcsIC8vIERhdGEgYXR0cmlidXRlIGZvciB2aWV3cG9ydCB2aXNpYmlsaXR5XG4gKiAgIHNlbGVjdG9yczogeyAuLi4gfSxcbiAqICAgdGVtcGxhdGU6ICcuLi4nLCAgICAgICAgICAgICAgICAgICAgICAgICAvLyBDdXN0b20gSFRNTCB0ZW1wbGF0ZSBmb3IgdGhlIGNvdW50ZG93blxuICogICBoaWRlQ2xhc3M6ICdfaGlkZScsICAgICAgICAgICAgICAgICAgICAgIC8vIENsYXNzIHRvIGhpZGUgZWxlbWVudHNcbiAqICAgc2FsZUVuZENsYXNzOiAnX3NhbGVFbmRlZCcsICAgICAgICAgICAgICAvLyBDbGFzcyB3aGVuIHNhbGUgZW5kc1xuICogICBhY3RpdmVDbGFzczogJ19hY3RpdmUnLCAgICAgICAgICAgICAgICAgIC8vIENsYXNzIHdoZW4gY291bnRkb3duIGlzIGFjdGl2ZVxuICogICB0cmFuc2xhdGlvbnM6IHtcbiAqICAgICBlbmRfaW46ICdFbmRzIGluJyxcbiAqICAgICBkYXk6ICdEYXknLFxuICogICAgIGRheXM6ICdEYXlzJyxcbiAqICAgICBob3VyOiAnSG91cicsXG4gKiAgICAgaG91cnM6ICdIb3VycycsXG4gKiAgICAgbWludXRlOiAnTWludXRlJyxcbiAqICAgICBtaW51dGVzOiAnTWludXRlcycsXG4gKiAgICAgc2Vjb25kOiAnU2Vjb25kJyxcbiAqICAgICBzZWNvbmRzOiAnU2Vjb25kcycsXG4gKiAgIH0sXG4gKiAgIHR4dFNhbGVDb3VudGRvd25KU09OOiAneyBcInRyYW5zbGF0aW9uc1wiOiB7IC4uLiB9IH0nLCAvLyBKU09OIHN0cmluZyBmb3IgdHJhbnNsYXRpb25zXG4gKiB9KTtcbiAqIGBgYFxuICpcbiAqICoqMi4gQWRkIENvdW50ZG93biBFbGVtZW50czoqKlxuICpcbiAqIC0gKipPcHRpb24gMToqKiBEaXJlY3RseSBzcGVjaWZ5IHRoZSBkYXRlIHdoZW4gYWRkaW5nIHRoZSBlbGVtZW50LlxuICpcbiAqICAgYGBgamF2YXNjcmlwdFxuICogICBjb25zdCAkZWwgPSAkKCcjY291bnRkb3duLWVsZW1lbnQnKTtcbiAqICAgY29uc3QgZGF0ZSA9IG5ldyBEYXRlKCcyMDIzLTEyLTMxVDIzOjU5OjU5Jyk7XG4gKiAgIFNhbGVDb3VudGRvd24uYWRkKCRlbCwgZGF0ZSk7XG4gKiAgIGBgYFxuICpcbiAqIC0gKipPcHRpb24gMjoqKiBTZXQgZGF0YSBhdHRyaWJ1dGVzIG9uIHRoZSBlbGVtZW50IGFuZCBhZGQgaXQuXG4gKlxuICogICBgYGBqYXZhc2NyaXB0XG4gKiAgIGNvbnN0ICRlbCA9ICQoJyNjb3VudGRvd24tZWxlbWVudCcpO1xuICogICAkZWwuZGF0YSgnc2FsZUNvdW50ZG93bkRhdGUnLCAnMjAyMy0xMi0zMVQyMzo1OTo1OScpO1xuICogICAkZWwuZGF0YSgnc2FsZUNvdW50ZG93blRyYW5zbGF0aW9ucycsIHsgZW5kX2luOiAnRW5kcyBpbicsIC4uLiB9KTtcbiAqICAgU2FsZUNvdW50ZG93bi5hZGQoJGVsKTtcbiAqICAgYGBgXG4gKlxuICogLS0tXG4gKlxuICogKipOb3RlczoqKlxuICpcbiAqIC0gVGhlIGNvdW50ZG93biBhdXRvbWF0aWNhbGx5IHVwZGF0ZXMgdmlzaWJsZSBlbGVtZW50cyBpbiB0aGUgdmlld3BvcnQuXG4gKiAtIFN1cHBvcnRzIGN1c3RvbWl6YXRpb24gdGhyb3VnaCBjb25maWd1cmF0aW9uIGFuZCBkYXRhIGF0dHJpYnV0ZXMuXG4gKiAtIEhhbmRsZXMgYXV0b21hdGljIHN0b3BwaW5nIHdoZW4gbm8gZWxlbWVudHMgcmVtYWluLlxuICpcbiAqIC0tLVxuICpcbiAqICoqRXhhbXBsZToqKlxuICpcbiAqIGBgYGphdmFzY3JpcHRcbiAqIC8vIEluaXRpYWxpemUgYW5kIGNvbmZpZ3VyZVxuICogU2FsZUNvdW50ZG93bi5jb25maWd1cmUoe1xuICogICB0cmFuc2xhdGlvbnM6IHtcbiAqICAgICBlbmRfaW46ICdTYWxlIGVuZHMgaW4nLFxuICogICAgIC8vIE90aGVyIHRyYW5zbGF0aW9ucy4uLlxuICogICB9LFxuICogfSk7XG4gKlxuICogLy8gQWRkIGNvdW50ZG93biBlbGVtZW50XG4gKiBjb25zdCAkY291bnRkb3duID0gJCgnI2NvdW50ZG93bicpO1xuICogY29uc3QgZW5kRGF0ZSA9IG5ldyBEYXRlKCcyMDIzLTEyLTMxVDIzOjU5OjU5Jyk7XG4gKiBTYWxlQ291bnRkb3duLmFkZCgkY291bnRkb3duLCBlbmREYXRlKTtcbiAqIGBgYFxuICovXG5cbmNvbnN0IFNhbGVDb3VudGRvd24gPSB7XG4gICAgLyoqXG4gICAgICogQ29sbGVjdGlvbiBvZiBjb3VudGRvd24gZWxlbWVudHNcbiAgICAgKiBAdHlwZSB7U2V0PEVsZW1lbnQ+fVxuICAgICAqIEBwcml2YXRlXG4gICAgICovXG4gICAgZWxlbWVudHM6IG5ldyBTZXQoKSxcblxuICAgIC8qKlxuICAgICAqIFRpbWVyIGludGVydmFsIElEXG4gICAgICogQHR5cGUge251bWJlcnxudWxsfVxuICAgICAqIEBwcml2YXRlXG4gICAgICovXG4gICAgdGltZXI6IG51bGwsXG5cbiAgICAvKipcbiAgICAgKiBJbnRlcnNlY3Rpb25PYnNlcnZlciBpbnN0YW5jZVxuICAgICAqIEB0eXBlIHtJbnRlcnNlY3Rpb25PYnNlcnZlcnxudWxsfVxuICAgICAqIEBwcml2YXRlXG4gICAgICovXG4gICAgb2JzZXJ2ZXI6IG51bGwsXG5cbiAgICAvKipcbiAgICAqIERhdGEgYXR0cmlidXRlIG5hbWUgZm9yIGNvdW50ZG93biBkYXRlXG4gICAgKiBAdHlwZSB7c3RyaW5nfVxuICAgICogQHByaXZhdGVcbiAgICAqL1xuICAgIGRhdGVEYXRhTmFtZTogJ3NhbGVDb3VudGRvd25EYXRlJyxcblxuICAgIC8qKlxuICAgICAqIERhdGEgYXR0cmlidXRlIG5hbWUgZm9yIGluIHZpZXdwb3J0IHZpc2liaWxpdHlcbiAgICAgKiBAdHlwZSB7c3RyaW5nfVxuICAgICAqIEBwcml2YXRlXG4gICAgICovXG4gICAgaW5WaWV3cG9ydERhdGFOYW1lOiAnc2FsZUNvdW50ZG93bkluVmlld3BvcnQnLFxuXG4gICAgLyoqXG4gICAgICogRGF0YSBhdHRyaWJ1dGUgbmFtZSBmb3IgdHJhbnNsYXRpb25zIEpTT05cbiAgICAgKiBAdHlwZSB7c3RyaW5nfVxuICAgICAqIEBwcml2YXRlXG4gICAgICovXG4gICAgdHJhbnNsYXRpb25zRGF0YU5hbWU6ICdzYWxlQ291bnRkb3duVHJhbnNsYXRpb25zJyxcblxuICAgIC8qKlxuICAgICAqIFNlbGVjdG9ycyBmb3IgY291bnRkb3duIGVsZW1lbnRzXG4gICAgICogQHR5cGUge3tlbmRMYWJlbDogc3RyaW5nLCBkYXk6IHN0cmluZywgZGF5VmFsdWU6IHN0cmluZywgZGF5TGFiZWw6IHN0cmluZywgaG91cjogc3RyaW5nLCBob3VyVmFsdWU6IHN0cmluZywgaG91ckxhYmVsOiBzdHJpbmcsIG1pbnV0ZTogc3RyaW5nLCBtaW51dGVWYWx1ZTogc3RyaW5nLCBtaW51dGVMYWJlbDogc3RyaW5nLCBzZWNvbmQ6IHN0cmluZywgc2Vjb25kVmFsdWU6IHN0cmluZywgc2Vjb25kTGFiZWw6IHN0cmluZ319XG4gICAgICovXG4gICAgc2VsZWN0b3JzOiB7XG4gICAgICAgIGVuZExhYmVsOiAnW2RhdGEtc2FsZS1jb3VudGRvd24tZW5kLWxhYmVsXScsXG4gICAgICAgIGRheTogJ1tkYXRhLXNhbGUtY291bnRkb3duLWRheV0nLFxuICAgICAgICBkYXlWYWx1ZTogJ1tkYXRhLXNhbGUtY291bnRkb3duLWRheS12YWx1ZV0nLFxuICAgICAgICBkYXlMYWJlbDogJ1tkYXRhLXNhbGUtY291bnRkb3duLWRheS1sYWJlbF0nLFxuICAgICAgICBob3VyOiAnW2RhdGEtc2FsZS1jb3VudGRvd24taG91cl0nLFxuICAgICAgICBob3VyVmFsdWU6ICdbZGF0YS1zYWxlLWNvdW50ZG93bi1ob3VyLXZhbHVlXScsXG4gICAgICAgIGhvdXJMYWJlbDogJ1tkYXRhLXNhbGUtY291bnRkb3duLWhvdXItbGFiZWxdJyxcbiAgICAgICAgbWludXRlOiAnW2RhdGEtc2FsZS1jb3VudGRvd24tbWludXRlXScsXG4gICAgICAgIG1pbnV0ZVZhbHVlOiAnW2RhdGEtc2FsZS1jb3VudGRvd24tbWludXRlLXZhbHVlXScsXG4gICAgICAgIG1pbnV0ZUxhYmVsOiAnW2RhdGEtc2FsZS1jb3VudGRvd24tbWludXRlLWxhYmVsXScsXG4gICAgICAgIHNlY29uZDogJ1tkYXRhLXNhbGUtY291bnRkb3duLXNlY29uZF0nLFxuICAgICAgICBzZWNvbmRWYWx1ZTogJ1tkYXRhLXNhbGUtY291bnRkb3duLXNlY29uZC12YWx1ZV0nLFxuICAgICAgICBzZWNvbmRMYWJlbDogJ1tkYXRhLXNhbGUtY291bnRkb3duLXNlY29uZC1sYWJlbF0nLFxuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBUZW1wbGF0ZSBmb3IgY291bnRkb3duIGVsZW1lbnRzXG4gICAgICogQHR5cGUge3N0cmluZ31cbiAgICAgKiBAcHJpdmF0ZVxuICAgICAqL1xuICAgIHRlbXBsYXRlOiBgXG4gICAgICAgIDxpIGNsYXNzPVwiaWNvblwiIGFyaWEtaGlkZGVuPVwidHJ1ZVwiPjxzdmc+PHVzZSBocmVmPVwiI2ljb24tYmFkZ2UtcGVyY2VudFwiPjwvdXNlPjwvc3ZnPjwvaT5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJfZW5kXCIgZGF0YS1zYWxlLWNvdW50ZG93bi1lbmQtbGFiZWw+PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cIl9kYXlcIiBkYXRhLXNhbGUtY291bnRkb3duLWRheT48c3BhbiBjbGFzcz1cIl92YWx1ZVwiIGRhdGEtc2FsZS1jb3VudGRvd24tZGF5LXZhbHVlPjwvc3Bhbj48c3BhbiBjbGFzcz1cIl9sYWJlbFwiIGRhdGEtc2FsZS1jb3VudGRvd24tZGF5LWxhYmVsPjwvc3Bhbj48L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiX2hvdXJcIiBkYXRhLXNhbGUtY291bnRkb3duLWhvdXI+PHNwYW4gY2xhc3M9XCJfdmFsdWVcIiBkYXRhLXNhbGUtY291bnRkb3duLWhvdXItdmFsdWU+PC9zcGFuPjxzcGFuIGNsYXNzPVwiX2xhYmVsXCIgZGF0YS1zYWxlLWNvdW50ZG93bi1ob3VyLWxhYmVsPjwvc3Bhbj48L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiX21pbnV0ZVwiIGRhdGEtc2FsZS1jb3VudGRvd24tbWludXRlPjxzcGFuIGNsYXNzPVwiX3ZhbHVlXCIgZGF0YS1zYWxlLWNvdW50ZG93bi1taW51dGUtdmFsdWU+PC9zcGFuPjxzcGFuIGNsYXNzPVwiX2xhYmVsXCIgZGF0YS1zYWxlLWNvdW50ZG93bi1taW51dGUtbGFiZWw+PC9zcGFuPjwvc3Bhbj5cbiAgICAgICAgPHNwYW4gY2xhc3M9XCJfc2Vjb25kXCIgZGF0YS1zYWxlLWNvdW50ZG93bi1zZWNvbmQ+PHNwYW4gY2xhc3M9XCJfdmFsdWVcIiBkYXRhLXNhbGUtY291bnRkb3duLXNlY29uZC12YWx1ZT48L3NwYW4+PHNwYW4gY2xhc3M9XCJfbGFiZWxcIiBkYXRhLXNhbGUtY291bnRkb3duLXNlY29uZC1sYWJlbD48L3NwYW4+PC9zcGFuPlxuICAgIGAsXG5cbiAgICAvKipcbiAgICAgKiBDbGFzcyBuYW1lIHRvIGhpZGUgZWxlbWVudHNcbiAgICAgKiBAdHlwZSB7c3RyaW5nfVxuICAgICAqIEBwcml2YXRlXG4gICAgICovXG4gICAgaGlkZUNsYXNzOiAnX2hpZGUnLFxuXG4gICAgLyoqXG4gICAgICogQ2xhc3MgbmFtZSB0byBpbmRpY2F0ZSBzYWxlIGhhcyBlbmRlZFxuICAgICAqIEB0eXBlIHtzdHJpbmd9XG4gICAgICogQHByaXZhdGVcbiAgICAgKi9cbiAgICBzYWxlRW5kQ2xhc3M6ICdfc2FsZUVuZGVkJyxcblxuICAgIC8qKlxuICAgICAqIENsYXNzIG5hbWUgdG8gaW5kaWNhdGUgYWN0aXZlIGNvdW50ZG93blxuICAgICAqIEB0eXBlIHtzdHJpbmd9XG4gICAgICogQHByaXZhdGVcbiAgICAgKi9cbiAgICBhY3RpdmVDbGFzczogJ19hY3RpdmUnLFxuXG4gICAgLyoqXG4gICAgICogVHJhbnNsYXRpb25zIGZvciBjb3VudGRvd24gbGFiZWxzXG4gICAgICogQHR5cGUge3tlbmRfaW46IHN0cmluZywgZGF5OiBzdHJpbmcsIGRheXM6IHN0cmluZywgaG91cjogc3RyaW5nLCBob3Vyczogc3RyaW5nLCBtaW51dGU6IHN0cmluZywgbWludXRlczogc3RyaW5nLCBzZWNvbmQ6IHN0cmluZywgc2Vjb25kczogc3RyaW5nfX1cbiAgICAgKiBAcHJpdmF0ZVxuICAgICAqL1xuICAgIHRyYW5zbGF0aW9uczoge1xuICAgICAgICBlbmRfaW46ICdFbmQgaW4nLFxuICAgICAgICBkYXk6ICdEYXknLFxuICAgICAgICBkYXlzOiAnRGF5cycsXG4gICAgICAgIGhvdXI6ICdIb3VyJyxcbiAgICAgICAgaG91cnM6ICdIb3VycycsXG4gICAgICAgIG1pbnV0ZTogJ01pbnV0ZScsXG4gICAgICAgIG1pbnV0ZXM6ICdNaW51dGVzJyxcbiAgICAgICAgc2Vjb25kOiAnU2Vjb25kJyxcbiAgICAgICAgc2Vjb25kczogJ1NlY29uZHMnLFxuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBDb25maWd1cmUgdGhlIGNvdW50ZG93biBzZXR0aW5nc1xuICAgICAqIEBwdWJsaWNcbiAgICAgKiBAcGFyYW0ge09iamVjdH0gb3B0aW9uc1xuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLmRhdGVEYXRhTmFtZSAtIERhdGEgYXR0cmlidXRlIG5hbWUgZm9yIGNvdW50ZG93biBkYXRlXG4gICAgICogQHBhcmFtIHtzdHJpbmd9IG9wdGlvbnMuaW5WaWV3cG9ydERhdGFOYW1lIC0gRGF0YSBhdHRyaWJ1dGUgbmFtZSBmb3IgaW4gdmlld3BvcnQgdmlzaWJpbGl0eVxuICAgICAqIEBwYXJhbSB7T2JqZWN0fSBvcHRpb25zLnNlbGVjdG9ycyAtIFNlbGVjdG9ycyBmb3IgY291bnRkb3duIGVsZW1lbnRzXG4gICAgICogQHBhcmFtIHtzdHJpbmd9IG9wdGlvbnMuc2VsZWN0b3JzLmVuZExhYmVsXG4gICAgICogQHBhcmFtIHtzdHJpbmd9IG9wdGlvbnMuc2VsZWN0b3JzLmRheVxuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnNlbGVjdG9ycy5kYXlWYWx1ZVxuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnNlbGVjdG9ycy5kYXlMYWJlbFxuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnNlbGVjdG9ycy5ob3VyXG4gICAgICogQHBhcmFtIHtzdHJpbmd9IG9wdGlvbnMuc2VsZWN0b3JzLmhvdXJWYWx1ZVxuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnNlbGVjdG9ycy5ob3VyTGFiZWxcbiAgICAgKiBAcGFyYW0ge3N0cmluZ30gb3B0aW9ucy5zZWxlY3RvcnMubWludXRlXG4gICAgICogQHBhcmFtIHtzdHJpbmd9IG9wdGlvbnMuc2VsZWN0b3JzLm1pbnV0ZVZhbHVlXG4gICAgICogQHBhcmFtIHtzdHJpbmd9IG9wdGlvbnMuc2VsZWN0b3JzLm1pbnV0ZUxhYmVsXG4gICAgICogQHBhcmFtIHtzdHJpbmd9IG9wdGlvbnMuc2VsZWN0b3JzLnNlY29uZFxuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnNlbGVjdG9ycy5zZWNvbmRWYWx1ZVxuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnNlbGVjdG9ycy5zZWNvbmRMYWJlbFxuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnRlbXBsYXRlIC0gVGVtcGxhdGUgZm9yIGNvdW50ZG93biBlbGVtZW50c1xuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLmhpZGVDbGFzcyAtIENsYXNzIG5hbWUgdG8gaGlkZSBlbGVtZW50c1xuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnNhbGVFbmRDbGFzcyAtIENsYXNzIG5hbWUgdG8gaW5kaWNhdGUgc2FsZSBoYXMgZW5kZWRcbiAgICAgKiBAcGFyYW0ge3N0cmluZ30gb3B0aW9ucy5hY3RpdmVDbGFzcyAtIENsYXNzIG5hbWUgdG8gaW5kaWNhdGUgYWN0aXZlIGNvdW50ZG93blxuICAgICAqIEBwYXJhbSB7T2JqZWN0fSBvcHRpb25zLnRyYW5zbGF0aW9ucyAtIFRyYW5zbGF0aW9ucyBmb3IgY291bnRkb3duIGxhYmVsc1xuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnRyYW5zbGF0aW9ucy5lbmRfaW5cbiAgICAgKiBAcGFyYW0ge3N0cmluZ30gb3B0aW9ucy50cmFuc2xhdGlvbnMuZGF5XG4gICAgICogQHBhcmFtIHtzdHJpbmd9IG9wdGlvbnMudHJhbnNsYXRpb25zLmRheXNcbiAgICAgKiBAcGFyYW0ge3N0cmluZ30gb3B0aW9ucy50cmFuc2xhdGlvbnMuaG91clxuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnRyYW5zbGF0aW9ucy5ob3Vyc1xuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnRyYW5zbGF0aW9ucy5taW51dGVcbiAgICAgKiBAcGFyYW0ge3N0cmluZ30gb3B0aW9ucy50cmFuc2xhdGlvbnMubWludXRlc1xuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnRyYW5zbGF0aW9ucy5zZWNvbmRcbiAgICAgKiBAcGFyYW0ge3N0cmluZ30gb3B0aW9ucy50cmFuc2xhdGlvbnMuc2Vjb25kc1xuICAgICAqIEBwYXJhbSB7c3RyaW5nfSBvcHRpb25zLnR4dFNhbGVDb3VudGRvd25KU09OIC0gSlNPTiBzdHJpbmcgZm9yIHRyYW5zbGF0aW9uc1xuICAgICAqL1xuICAgIGNvbmZpZ3VyZSh7XG4gICAgICAgIGRhdGVEYXRhTmFtZSxcbiAgICAgICAgaW5WaWV3cG9ydERhdGFOYW1lLFxuICAgICAgICBzZWxlY3RvcnMsXG4gICAgICAgIHRlbXBsYXRlLFxuICAgICAgICBoaWRlQ2xhc3MsXG4gICAgICAgIHNhbGVFbmRDbGFzcyxcbiAgICAgICAgYWN0aXZlQ2xhc3MsXG4gICAgICAgIHRyYW5zbGF0aW9ucyxcbiAgICAgICAgdHh0U2FsZUNvdW50ZG93bkpTT04sXG4gICAgfSA9IHt9KSB7XG4gICAgICAgIGlmIChkYXRlRGF0YU5hbWUpIHtcbiAgICAgICAgICAgIHRoaXMuZGF0ZURhdGFOYW1lID0gZGF0ZURhdGFOYW1lO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGluVmlld3BvcnREYXRhTmFtZSkge1xuICAgICAgICAgICAgdGhpcy5pblZpZXdwb3J0RGF0YU5hbWUgPSBpblZpZXdwb3J0RGF0YU5hbWU7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoc2VsZWN0b3JzKSB7XG4gICAgICAgICAgICB0aGlzLnNlbGVjdG9ycyA9IHsgLi4udGhpcy5zZWxlY3RvcnMsIC4uLnNlbGVjdG9ycyB9O1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHRlbXBsYXRlKSB7XG4gICAgICAgICAgICB0aGlzLnRlbXBsYXRlID0gdGVtcGxhdGU7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoaGlkZUNsYXNzKSB7XG4gICAgICAgICAgICB0aGlzLmhpZGVDbGFzcyA9IGhpZGVDbGFzcztcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChzYWxlRW5kQ2xhc3MpIHtcbiAgICAgICAgICAgIHRoaXMuc2FsZUVuZENsYXNzID0gc2FsZUVuZENsYXNzO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGFjdGl2ZUNsYXNzKSB7XG4gICAgICAgICAgICB0aGlzLmFjdGl2ZUNsYXNzID0gYWN0aXZlQ2xhc3M7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodHJhbnNsYXRpb25zKSB7XG4gICAgICAgICAgICB0aGlzLnRyYW5zbGF0aW9ucyA9IHsgLi4udGhpcy50cmFuc2xhdGlvbnMsIC4uLnRyYW5zbGF0aW9ucyB9O1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHR4dFNhbGVDb3VudGRvd25KU09OKSB7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGpzb24gPSBKU09OLnBhcnNlKHR4dFNhbGVDb3VudGRvd25KU09OKTtcbiAgICAgICAgICAgICAgICBjb25zdCB0cmFucyA9IE9iamVjdC5rZXlzKGpzb24udHJhbnNsYXRpb25zKS5yZWR1Y2UoKF90cmFucywga2V5KSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IHNob3J0S2V5ID0ga2V5LnNwbGl0KCcuJykucG9wKCk7XG4gICAgICAgICAgICAgICAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1wYXJhbS1yZWFzc2lnblxuICAgICAgICAgICAgICAgICAgICBfdHJhbnNbc2hvcnRLZXldID0ganNvbi50cmFuc2xhdGlvbnNba2V5XTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuIF90cmFucztcbiAgICAgICAgICAgICAgICB9LCB7fSk7XG5cbiAgICAgICAgICAgICAgICB0aGlzLnRyYW5zbGF0aW9ucyA9IHsgLi4udGhpcy50cmFuc2xhdGlvbnMsIC4uLnRyYW5zIH07XG4gICAgICAgICAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgICAgICAgICAgIC8vIGRvIG5vdGhpbmdcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBBZGQgdGhlIGVsZW1lbnQgJiBjb3JyZXNwb25kaW5nIGRhdGUgdG8gdGhlIGNvdW50ZG93biBjb2xsZWN0aW9uXG4gICAgICogQHB1YmxpY1xuICAgICAqIEBwYXJhbSB7alF1ZXJ5fSAkZWxcbiAgICAgKiBAcGFyYW0ge0RhdGV8bnVsbH0gZGF0ZSAtIFRoZSBjb3VudGRvd24gZGF0ZS4gSWYgbm90IHByb3ZpZGVkLCBpdCB3aWxsIGJlIGV4dHJhY3RlZCBmcm9tIHRoZSBkYXRhIGF0dHJpYnV0ZSBgZGF0YS1zYWxlLWNvdW50ZG93bi1kYXRlYFxuICAgICAqL1xuICAgIGFkZCgkZWwsIGRhdGUgPSBudWxsKSB7XG4gICAgICAgIGxldCB2YWxpZERhdGUgPSBkYXRlIHx8ICRlbC5kYXRhKHRoaXMuZGF0ZURhdGFOYW1lKTtcbiAgICAgICAgaWYgKHZhbGlkRGF0ZSAmJiB0eXBlb2YgdmFsaWREYXRlID09PSAnc3RyaW5nJykgdmFsaWREYXRlID0gcGFyc2VDb3VudGRvd25EYXRlKHZhbGlkRGF0ZSk7XG4gICAgICAgIGlmICghdmFsaWREYXRlKSByZXR1cm47XG4gICAgICAgICRlbC5kYXRhKHRoaXMuZGF0ZURhdGFOYW1lLCB2YWxpZERhdGUpLmh0bWwodGhpcy50ZW1wbGF0ZSlcbiAgICAgICAgICAgIC5nZXQoKS5mb3JFYWNoKGVsID0+IHRoaXMuZWxlbWVudHMuYWRkKGVsKSk7XG4gICAgICAgIHRoaXMub2JzZXJ2ZSgkZWwpO1xuICAgICAgICB0aGlzLnN0YXJ0KCk7XG4gICAgfSxcblxuICAgIC8qKlxuICAgICAqIE9ic2VydmUgdGhlIGVsZW1lbnQgZm9yIGluIHZpZXdwb3J0IHZpc2liaWxpdHkgY2hlY2tcbiAgICAgKiBAcGFyYW0ge2pRdWVyeX0gJGVsXG4gICAgICogQHByaXZhdGVcbiAgICAgKi9cbiAgICBvYnNlcnZlKCRlbCkge1xuICAgICAgICBpZiAoIXdpbmRvdy5JbnRlcnNlY3Rpb25PYnNlcnZlcikge1xuICAgICAgICAgICAgLy8gYXNzdW1lIGVsZW1lbnQgaXMgaW4gdmlld3BvcnQgaWYgSW50ZXJzZWN0aW9uT2JzZXJ2ZXIgaXMgbm90IHN1cHBvcnRlZFxuICAgICAgICAgICAgJGVsLmRhdGEodGhpcy5pblZpZXdwb3J0RGF0YU5hbWUsIHRydWUpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9IGVsc2UgaWYgKCF0aGlzLm9ic2VydmVyKSB7XG4gICAgICAgICAgICAvLyBjcmVhdGUgSW50ZXJzZWN0aW9uT2JzZXJ2ZXIgaW5zdGFuY2UgaWYgbm90IGFscmVhZHkgY3JlYXRlZFxuICAgICAgICAgICAgdGhpcy5vYnNlcnZlciA9IG5ldyBJbnRlcnNlY3Rpb25PYnNlcnZlcihlbnRyaWVzID0+IHtcbiAgICAgICAgICAgICAgICBlbnRyaWVzLmZvckVhY2goZW50cnkgPT4ge1xuICAgICAgICAgICAgICAgICAgICAkKGVudHJ5LnRhcmdldCkuZGF0YSh0aGlzLmluVmlld3BvcnREYXRhTmFtZSwgZW50cnkuaXNJbnRlcnNlY3RpbmcpO1xuICAgICAgICAgICAgICAgICAgICAvLyBjb25zb2xlLmxvZygnaXNJbnRlcnNlY3RpbmcnLCBlbnRyeS50YXJnZXQsIGVudHJ5LmlzSW50ZXJzZWN0aW5nKTtcbiAgICAgICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIH0sIHtcbiAgICAgICAgICAgICAgICByb290OiBudWxsLCAvLyBEZWZhdWx0cyB0byB2aWV3cG9ydFxuICAgICAgICAgICAgICAgIHRocmVzaG9sZDogMCwgLy8gQ2FsbGJhY2sgaXMgdHJpZ2dlcmVkIHdoZW4gYW55IHBhcnQgb2YgdGhlIGVsZW1lbnQgaXMgdmlzaWJsZVxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cblxuICAgICAgICAkZWwuZ2V0KCkuZm9yRWFjaChlbCA9PiB0aGlzLm9ic2VydmVyLm9ic2VydmUoZWwpKTtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogU3RvcCBvYnNlcnZpbmcgdGhlIGVsZW1lbnRcbiAgICAgKiBAcGFyYW0ge0VsZW1lbnR9IGVsXG4gICAgICogQHByaXZhdGVcbiAgICAgKi9cbiAgICB1bm9ic2VydmUoZWwpIHtcbiAgICAgICAgaWYgKHRoaXMub2JzZXJ2ZXIpIHtcbiAgICAgICAgICAgIHRoaXMub2JzZXJ2ZXIudW5vYnNlcnZlKGVsKTtcbiAgICAgICAgICAgIC8vIGNvbnNvbGUubG9nKCd1bm9ic2VydmUnLCBlbCk7XG4gICAgICAgIH1cbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogQ2hlY2sgaWYgdGhlIGVsZW1lbnQgaXMgaW4gdmlld3BvcnQgYW5kIHZpc2libGVcbiAgICAgKiBAcGFyYW0ge2pRdWVyeX0gJGVsXG4gICAgICogQHJldHVybnMge2Jvb2xlYW59XG4gICAgICogQHByaXZhdGVcbiAgICAgKi9cbiAgICBpc1Zpc2libGVJblZpZXdwb3J0KCRlbCkge1xuICAgICAgICByZXR1cm4gJGVsLmRhdGEodGhpcy5pblZpZXdwb3J0RGF0YU5hbWUpICYmICRlbC5pcygnOnZpc2libGUnKTtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogc3RhcnQgcnVubmluZyBjb3VudGRvd24gZXZlcnkgc2Vjb25kXG4gICAgICogQHB1YmxpY1xuICAgICAqL1xuICAgIHN0YXJ0KCkge1xuICAgICAgICBpZiAoIXRoaXMudGltZXIgJiYgdGhpcy5lbGVtZW50cy5zaXplID4gMCkge1xuICAgICAgICAgICAgdGhpcy5ydW4oKTtcbiAgICAgICAgICAgIHRoaXMudGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB0aGlzLnJ1bigpLCAxMDAwKTtcbiAgICAgICAgfVxuICAgIH0sXG5cbiAgICAvKipcbiAgICAgKiBzdG9wIGNvdW50ZG93blxuICAgICAqIEBwdWJsaWNcbiAgICAgKi9cbiAgICBzdG9wKCkge1xuICAgICAgICBjbGVhckludGVydmFsKHRoaXMudGltZXIpO1xuICAgICAgICB0aGlzLnRpbWVyID0gbnVsbDtcbiAgICAgICAgdGhpcy5vYnNlcnZlci5kaXNjb25uZWN0KCk7XG4gICAgICAgIHRoaXMub2JzZXJ2ZXIgPSBudWxsO1xuICAgICAgICAvLyBjb25zb2xlLmxvZygnc3RvcCBjb3VudGRvd24nKTtcbiAgICB9LFxuXG4gICAgLyoqXG4gICAgICogcnVubmluZyBjb3VudGRvd24gcHJvY2Vzc1xuICAgICAqIEBwcml2YXRlXG4gICAgICovXG4gICAgcnVuKCkge1xuICAgICAgICB0aGlzLmVsZW1lbnRzLmZvckVhY2goZWwgPT4ge1xuICAgICAgICAgICAgLy8gY2hlY2sgYW5kIHN0b3AgaWYgZWxlbWVudCBubyBsb25nZXIgZXhpc3RzIGluIERPTVxuICAgICAgICAgICAgaWYgKCFkb2N1bWVudC5ib2R5LmNvbnRhaW5zKGVsKSkge1xuICAgICAgICAgICAgICAgIHRoaXMuZWxlbWVudHMuZGVsZXRlKGVsKTtcbiAgICAgICAgICAgICAgICB0aGlzLnVub2JzZXJ2ZShlbCk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBjb25zdCAkZWwgPSAkKGVsKTtcbiAgICAgICAgICAgIGNvbnN0IGRhdGUgPSAkZWwuZGF0YSh0aGlzLmRhdGVEYXRhTmFtZSk7XG5cbiAgICAgICAgICAgIC8vIHN0b3AgY291bnRkb3duIGlmIGVsZW1lbnQgaXMgbm90IGluIHZpZXdwb3J0IG9yIG5vdCB2aXNpYmxlXG4gICAgICAgICAgICBpZiAoIWRhdGUgfHwgIXRoaXMuaXNWaXNpYmxlSW5WaWV3cG9ydCgkZWwpKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBjb25zdCBub3cgPSBuZXcgRGF0ZSgpO1xuXG4gICAgICAgICAgICBpZiAoZGF0ZSA8PSBub3cpIHtcbiAgICAgICAgICAgICAgICAvLyBDb3VudCBkb3duIGRhdGUgaGFzIHBhc3NlZFxuICAgICAgICAgICAgICAgICRlbC5hZGRDbGFzcyh0aGlzLnNhbGVFbmRDbGFzcyk7XG4gICAgICAgICAgICAgICAgdGhpcy5lbGVtZW50cy5kZWxldGUoZWwpO1xuICAgICAgICAgICAgICAgIHRoaXMudW5vYnNlcnZlKGVsKTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC8vIENhbGN1bGF0ZSB0aGUgcmVtYWluaW5nIHRpbWUgKGRheXMsIGhvdXJzLCBtaW51dGVzLCBzZWNvbmRzKVxuICAgICAgICAgICAgY29uc3QgZGlmZiA9IGRhdGUgLSBub3c7XG4gICAgICAgICAgICBjb25zdCBkYXlzID0gTWF0aC5mbG9vcihkaWZmIC8gKDEwMDAgKiA2MCAqIDYwICogMjQpKTtcbiAgICAgICAgICAgIGNvbnN0IGhvdXJzID0gTWF0aC5mbG9vcigoZGlmZiAlICgxMDAwICogNjAgKiA2MCAqIDI0KSkgLyAoMTAwMCAqIDYwICogNjApKTtcbiAgICAgICAgICAgIGNvbnN0IG1pbnV0ZXMgPSBNYXRoLmZsb29yKChkaWZmICUgKDEwMDAgKiA2MCAqIDYwKSkgLyAoMTAwMCAqIDYwKSk7XG4gICAgICAgICAgICBjb25zdCBzZWNvbmRzID0gTWF0aC5mbG9vcigoZGlmZiAlICgxMDAwICogNjApKSAvIDEwMDApO1xuXG4gICAgICAgICAgICBjb25zdCAkZW5kTGFiZWwgPSAkZWwuZmluZCh0aGlzLnNlbGVjdG9ycy5lbmRMYWJlbCk7XG4gICAgICAgICAgICBjb25zdCAkZGF5ID0gJGVsLmZpbmQodGhpcy5zZWxlY3RvcnMuZGF5KTtcbiAgICAgICAgICAgIGNvbnN0ICRkYXlWYWx1ZSA9ICRlbC5maW5kKHRoaXMuc2VsZWN0b3JzLmRheVZhbHVlKTtcbiAgICAgICAgICAgIGNvbnN0ICRkYXlMYWJlbCA9ICRlbC5maW5kKHRoaXMuc2VsZWN0b3JzLmRheUxhYmVsKTtcbiAgICAgICAgICAgIGNvbnN0ICRob3VyID0gJGVsLmZpbmQodGhpcy5zZWxlY3RvcnMuaG91cik7XG4gICAgICAgICAgICBjb25zdCAkaG91clZhbHVlID0gJGVsLmZpbmQodGhpcy5zZWxlY3RvcnMuaG91clZhbHVlKTtcbiAgICAgICAgICAgIGNvbnN0ICRob3VyTGFiZWwgPSAkZWwuZmluZCh0aGlzLnNlbGVjdG9ycy5ob3VyTGFiZWwpO1xuICAgICAgICAgICAgY29uc3QgJG1pbnV0ZSA9ICRlbC5maW5kKHRoaXMuc2VsZWN0b3JzLm1pbnV0ZSk7XG4gICAgICAgICAgICBjb25zdCAkbWludXRlVmFsdWUgPSAkZWwuZmluZCh0aGlzLnNlbGVjdG9ycy5taW51dGVWYWx1ZSk7XG4gICAgICAgICAgICBjb25zdCAkbWludXRlTGFiZWwgPSAkZWwuZmluZCh0aGlzLnNlbGVjdG9ycy5taW51dGVMYWJlbCk7XG4gICAgICAgICAgICBjb25zdCAkc2Vjb25kID0gJGVsLmZpbmQodGhpcy5zZWxlY3RvcnMuc2Vjb25kKTtcbiAgICAgICAgICAgIGNvbnN0ICRzZWNvbmRWYWx1ZSA9ICRlbC5maW5kKHRoaXMuc2VsZWN0b3JzLnNlY29uZFZhbHVlKTtcbiAgICAgICAgICAgIGNvbnN0ICRzZWNvbmRMYWJlbCA9ICRlbC5maW5kKHRoaXMuc2VsZWN0b3JzLnNlY29uZExhYmVsKTtcblxuICAgICAgICAgICAgY29uc3QgdHJhbnNsYXRpb25zID0geyAuLi50aGlzLnRyYW5zbGF0aW9ucywgLi4uJGVsLmRhdGEodGhpcy50cmFuc2xhdGlvbnNEYXRhTmFtZSkgfTtcblxuICAgICAgICAgICAgJGVsLmFkZENsYXNzKHRoaXMuYWN0aXZlQ2xhc3MpO1xuICAgICAgICAgICAgJGVuZExhYmVsLmh0bWwodHJhbnNsYXRpb25zLmVuZF9pbik7XG4gICAgICAgICAgICAkZGF5VmFsdWUudGV4dChkYXlzKTtcbiAgICAgICAgICAgICRkYXlMYWJlbC5odG1sKGRheXMgPT09IDEgPyB0cmFuc2xhdGlvbnMuZGF5IDogdHJhbnNsYXRpb25zLmRheXMpO1xuICAgICAgICAgICAgJGRheS50b2dnbGVDbGFzcyh0aGlzLmhpZGVDbGFzcywgZGF5cyA9PT0gMCk7XG4gICAgICAgICAgICAkaG91clZhbHVlLnRleHQoaG91cnMpO1xuICAgICAgICAgICAgJGhvdXJMYWJlbC5odG1sKGhvdXJzID09PSAxID8gdHJhbnNsYXRpb25zLmhvdXIgOiB0cmFuc2xhdGlvbnMuaG91cnMpO1xuICAgICAgICAgICAgJGhvdXIudG9nZ2xlQ2xhc3ModGhpcy5oaWRlQ2xhc3MsIGRheXMgPT09IDAgJiYgaG91cnMgPT09IDApO1xuICAgICAgICAgICAgJG1pbnV0ZVZhbHVlLnRleHQobWludXRlcyk7XG4gICAgICAgICAgICAkbWludXRlTGFiZWwuaHRtbChtaW51dGVzID09PSAxID8gdHJhbnNsYXRpb25zLm1pbnV0ZSA6IHRyYW5zbGF0aW9ucy5taW51dGVzKTtcbiAgICAgICAgICAgICRtaW51dGUudG9nZ2xlQ2xhc3ModGhpcy5oaWRlQ2xhc3MsIGRheXMgPT09IDAgJiYgaG91cnMgPT09IDAgJiYgbWludXRlcyA9PT0gMCk7XG4gICAgICAgICAgICAkc2Vjb25kVmFsdWUudGV4dChzZWNvbmRzKTtcbiAgICAgICAgICAgICRzZWNvbmRMYWJlbC5odG1sKHNlY29uZHMgPT09IDEgPyB0cmFuc2xhdGlvbnMuc2Vjb25kIDogdHJhbnNsYXRpb25zLnNlY29uZHMpO1xuICAgICAgICAgICAgJHNlY29uZC50b2dnbGVDbGFzcyh0aGlzLmhpZGVDbGFzcywgZGF5cyA9PT0gMCAmJiBob3VycyA9PT0gMCAmJiBtaW51dGVzID09PSAwICYmIHNlY29uZHMgPT09IDApO1xuICAgICAgICB9KTtcblxuICAgICAgICBpZiAodGhpcy5lbGVtZW50cy5zaXplID09PSAwKSB7XG4gICAgICAgICAgICB0aGlzLnN0b3AoKTtcbiAgICAgICAgfVxuICAgIH0sXG59O1xuXG5leHBvcnQgZGVmYXVsdCBTYWxlQ291bnRkb3duO1xuIiwiZXhwb3J0IGNvbnN0IGFyaWFLZXlDb2RlcyA9IHtcbiAgICBSRVRVUk46IDEzLFxuICAgIFNQQUNFOiAzMixcbiAgICBMRUZUOiAzNyxcbiAgICBVUDogMzgsXG4gICAgUklHSFQ6IDM5LFxuICAgIERPV046IDQwLFxufTtcbiIsImV4cG9ydCB7IGRlZmF1bHQgYXMgaW5pdFJhZGlvT3B0aW9ucyB9IGZyb20gJy4vcmFkaW9PcHRpb25zJztcbiIsImltcG9ydCB7IGFyaWFLZXlDb2RlcyB9IGZyb20gJy4vY29uc3RhbnRzJztcblxuY29uc3Qgc2V0Q2hlY2tlZFJhZGlvSXRlbSA9IChpdGVtQ29sbGVjdGlvbiwgaXRlbUlkeCkgPT4ge1xuICAgIGl0ZW1Db2xsZWN0aW9uLmVhY2goKGlkeCwgaXRlbSkgPT4ge1xuICAgICAgICBjb25zdCAkaXRlbSA9ICQoaXRlbSk7XG4gICAgICAgIGlmIChpZHggIT09IGl0ZW1JZHgpIHtcbiAgICAgICAgICAgICRpdGVtLmF0dHIoJ2FyaWEtY2hlY2tlZCcsIGZhbHNlKS5wcm9wKCdjaGVja2VkJywgZmFsc2UpO1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgJGl0ZW0uYXR0cignYXJpYS1jaGVja2VkJywgdHJ1ZSkucHJvcCgnY2hlY2tlZCcsIHRydWUpLnRyaWdnZXIoJ2ZvY3VzJyk7XG4gICAgICAgICRpdGVtLnRyaWdnZXIoJ2NoYW5nZScpO1xuICAgIH0pO1xufTtcblxuY29uc3QgY2FsY3VsYXRlVGFyZ2V0SXRlbVBvc2l0aW9uID0gKGxhc3RJdGVtSWR4LCBjdXJyZW50SWR4KSA9PiB7XG4gICAgc3dpdGNoICh0cnVlKSB7XG4gICAgY2FzZSBjdXJyZW50SWR4ID4gbGFzdEl0ZW1JZHg6IHJldHVybiAwO1xuICAgIGNhc2UgY3VycmVudElkeCA8IDA6IHJldHVybiBsYXN0SXRlbUlkeDtcbiAgICBkZWZhdWx0OiByZXR1cm4gY3VycmVudElkeDtcbiAgICB9XG59O1xuXG5jb25zdCBoYW5kbGVJdGVtS2V5RG93biA9IGl0ZW1Db2xsZWN0aW9uID0+IGUgPT4ge1xuICAgIGNvbnN0IHsga2V5Q29kZSB9ID0gZTtcbiAgICBjb25zdCBpdGVtSWR4ID0gaXRlbUNvbGxlY3Rpb24uaW5kZXgoZS5jdXJyZW50VGFyZ2V0KTtcbiAgICBjb25zdCBsYXN0Q29sbGVjdGlvbkl0ZW1JZHggPSBpdGVtQ29sbGVjdGlvbi5sZW5ndGggLSAxO1xuXG4gICAgaWYgKE9iamVjdC52YWx1ZXMoYXJpYUtleUNvZGVzKS5pbmNsdWRlcyhrZXlDb2RlKSkge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgfVxuXG4gICAgc3dpdGNoIChrZXlDb2RlKSB7XG4gICAgY2FzZSBhcmlhS2V5Q29kZXMuTEVGVDpcbiAgICBjYXNlIGFyaWFLZXlDb2Rlcy5VUDoge1xuICAgICAgICBjb25zdCBwcmV2SXRlbUlkeCA9IGNhbGN1bGF0ZVRhcmdldEl0ZW1Qb3NpdGlvbihsYXN0Q29sbGVjdGlvbkl0ZW1JZHgsIGl0ZW1JZHggLSAxKTtcbiAgICAgICAgaXRlbUNvbGxlY3Rpb24uZ2V0KHByZXZJdGVtSWR4KS50cmlnZ2VyKCdmb2N1cycpO1xuICAgICAgICBzZXRDaGVja2VkUmFkaW9JdGVtKGl0ZW1Db2xsZWN0aW9uLCBpdGVtSWR4IC0gMSk7XG4gICAgICAgIGJyZWFrO1xuICAgIH1cbiAgICBjYXNlIGFyaWFLZXlDb2Rlcy5SSUdIVDpcbiAgICBjYXNlIGFyaWFLZXlDb2Rlcy5ET1dOOiB7XG4gICAgICAgIGNvbnN0IG5leHRJdGVtSWR4ID0gY2FsY3VsYXRlVGFyZ2V0SXRlbVBvc2l0aW9uKGxhc3RDb2xsZWN0aW9uSXRlbUlkeCwgaXRlbUlkeCArIDEpO1xuICAgICAgICBpdGVtQ29sbGVjdGlvbi5nZXQobmV4dEl0ZW1JZHgpLnRyaWdnZXIoJ2ZvY3VzJyk7XG4gICAgICAgIHNldENoZWNrZWRSYWRpb0l0ZW0oaXRlbUNvbGxlY3Rpb24sIGl0ZW1JZHggKyAxKTtcbiAgICAgICAgYnJlYWs7XG4gICAgfVxuXG4gICAgZGVmYXVsdDogYnJlYWs7XG4gICAgfVxufTtcblxuZXhwb3J0IGRlZmF1bHQgKCRjb250YWluZXIsIGl0ZW1TZWxlY3RvcikgPT4ge1xuICAgIGNvbnN0ICRpdGVtQ29sbGVjdGlvbiA9ICRjb250YWluZXIuZmluZChpdGVtU2VsZWN0b3IpO1xuXG4gICAgJGNvbnRhaW5lci5vbigna2V5ZG93bicsIGl0ZW1TZWxlY3RvciwgaGFuZGxlSXRlbUtleURvd24oJGl0ZW1Db2xsZWN0aW9uKSk7XG59O1xuIiwiLy8gaW1wb3J0IFdpc2hsaXN0IGZyb20gJy4uL3dpc2hsaXN0JzsgLy8gcGFwYXRoZW1lcy1ldmV2YTogZGlzYWJsZWRcbmltcG9ydCB7IGluaXRSYWRpb09wdGlvbnMgfSBmcm9tICcuL2FyaWEnO1xuXG5jb25zdCBvcHRpb25zVHlwZXNNYXAgPSB7XG4gICAgSU5QVVRfRklMRTogJ2lucHV0LWZpbGUnLFxuICAgIElOUFVUX1RFWFQ6ICdpbnB1dC10ZXh0JyxcbiAgICBJTlBVVF9OVU1CRVI6ICdpbnB1dC1udW1iZXInLFxuICAgIElOUFVUX0NIRUNLQk9YOiAnaW5wdXQtY2hlY2tib3gnLFxuICAgIFRFWFRBUkVBOiAndGV4dGFyZWEnLFxuICAgIERBVEU6ICdkYXRlJyxcbiAgICBTRVRfU0VMRUNUOiAnc2V0LXNlbGVjdCcsXG4gICAgU0VUX1JFQ1RBTkdMRTogJ3NldC1yZWN0YW5nbGUnLFxuICAgIFNFVF9SQURJTzogJ3NldC1yYWRpbycsXG4gICAgU1dBVENIOiAnc3dhdGNoJyxcbiAgICBQUk9EVUNUX0xJU1Q6ICdwcm9kdWN0LWxpc3QnLFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIG9wdGlvbkNoYW5nZURlY29yYXRvcihhcmVEZWZhdWx0T3B0aW9uc1NldCkge1xuICAgIHJldHVybiAoZXJyLCByZXNwb25zZSkgPT4ge1xuICAgICAgICBjb25zdCBhdHRyaWJ1dGVzRGF0YSA9IHJlc3BvbnNlLmRhdGEgfHwge307XG4gICAgICAgIGNvbnN0IGF0dHJpYnV0ZXNDb250ZW50ID0gcmVzcG9uc2UuY29udGVudCB8fCB7fTtcblxuICAgICAgICB0aGlzLnVwZGF0ZVByb2R1Y3RBdHRyaWJ1dGVzKGF0dHJpYnV0ZXNEYXRhKTtcbiAgICAgICAgaWYgKGFyZURlZmF1bHRPcHRpb25zU2V0KSB7XG4gICAgICAgICAgICB0aGlzLnVwZGF0ZVZpZXcoYXR0cmlidXRlc0RhdGEsIGF0dHJpYnV0ZXNDb250ZW50KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMudXBkYXRlRGVmYXVsdEF0dHJpYnV0ZXNGb3JPT1MoYXR0cmlidXRlc0RhdGEpO1xuICAgICAgICB9XG4gICAgfTtcbn1cblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUHJvZHVjdERldGFpbHNCYXNlIHtcbiAgICBjb25zdHJ1Y3Rvcigkc2NvcGUsIGNvbnRleHQpIHtcbiAgICAgICAgdGhpcy4kc2NvcGUgPSAkc2NvcGU7XG4gICAgICAgIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gICAgICAgIHRoaXMuaW5pdFJhZGlvQXR0cmlidXRlcygpO1xuICAgICAgICAvLyBXaXNobGlzdC5sb2FkKHRoaXMuY29udGV4dCk7IC8vIHBhcGF0aGVtZXMtZXZldmE6IGRpc2FibGVkXG4gICAgICAgIHRoaXMuZ2V0VGFiUmVxdWVzdHMoKTtcblxuICAgICAgICAkKCdbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZV0nKS5lYWNoKChfXywgdmFsdWUpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IHR5cGUgPSB2YWx1ZS5nZXRBdHRyaWJ1dGUoJ2RhdGEtcHJvZHVjdC1hdHRyaWJ1dGUnKTtcblxuICAgICAgICAgICAgdGhpcy5fbWFrZVByb2R1Y3RWYXJpYW50QWNjZXNzaWJsZSh2YWx1ZSwgdHlwZSk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIF9tYWtlUHJvZHVjdFZhcmlhbnRBY2Nlc3NpYmxlKHZhcmlhbnREb21Ob2RlLCB2YXJpYW50VHlwZSkge1xuICAgICAgICBzd2l0Y2ggKHZhcmlhbnRUeXBlKSB7XG4gICAgICAgIGNhc2Ugb3B0aW9uc1R5cGVzTWFwLlNFVF9SQURJTzpcbiAgICAgICAgY2FzZSBvcHRpb25zVHlwZXNNYXAuU1dBVENIOiB7XG4gICAgICAgICAgICBpbml0UmFkaW9PcHRpb25zKCQodmFyaWFudERvbU5vZGUpLCAnW3R5cGU9cmFkaW9dJyk7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuXG4gICAgICAgIGRlZmF1bHQ6IGJyZWFrO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogQWxsb3cgcmFkaW8gYnV0dG9ucyB0byBnZXQgZGVzZWxlY3RlZFxuICAgICAqL1xuICAgIGluaXRSYWRpb0F0dHJpYnV0ZXMoKSB7XG4gICAgICAgICQoJ1tkYXRhLXByb2R1Y3QtYXR0cmlidXRlXSBpbnB1dFt0eXBlPVwicmFkaW9cIl0nLCB0aGlzLiRzY29wZSkuZWFjaCgoaSwgcmFkaW8pID0+IHtcbiAgICAgICAgICAgIGNvbnN0ICRyYWRpbyA9ICQocmFkaW8pO1xuXG4gICAgICAgICAgICAvLyBPbmx5IGJpbmQgdG8gY2xpY2sgb25jZVxuICAgICAgICAgICAgaWYgKCRyYWRpby5hdHRyKCdkYXRhLXN0YXRlJykgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgICAgICRyYWRpby5vbignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgIGlmICgkcmFkaW8uZGF0YSgnc3RhdGUnKSA9PT0gdHJ1ZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgJHJhZGlvLnByb3AoJ2NoZWNrZWQnLCBmYWxzZSk7XG4gICAgICAgICAgICAgICAgICAgICAgICAkcmFkaW8uZGF0YSgnc3RhdGUnLCBmYWxzZSk7XG5cbiAgICAgICAgICAgICAgICAgICAgICAgICRyYWRpby50cmlnZ2VyKCdjaGFuZ2UnKTtcbiAgICAgICAgICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICRyYWRpby5kYXRhKCdzdGF0ZScsIHRydWUpO1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgdGhpcy5pbml0UmFkaW9BdHRyaWJ1dGVzKCk7XG4gICAgICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICRyYWRpby5hdHRyKCdkYXRhLXN0YXRlJywgJHJhZGlvLnByb3AoJ2NoZWNrZWQnKSk7XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEhpZGUgb3IgbWFyayBhcyB1bmF2YWlsYWJsZSBvdXQgb2Ygc3RvY2sgYXR0cmlidXRlcyBpZiBlbmFibGVkXG4gICAgICogQHBhcmFtICB7T2JqZWN0fSBkYXRhIFByb2R1Y3QgYXR0cmlidXRlIGRhdGFcbiAgICAgKi9cbiAgICB1cGRhdGVQcm9kdWN0QXR0cmlidXRlcyhkYXRhKSB7XG4gICAgICAgIGNvbnN0IGJlaGF2aW9yID0gZGF0YS5vdXRfb2Zfc3RvY2tfYmVoYXZpb3I7XG4gICAgICAgIGNvbnN0IGluU3RvY2tJZHMgPSBkYXRhLmluX3N0b2NrX2F0dHJpYnV0ZXM7XG4gICAgICAgIGNvbnN0IG91dE9mU3RvY2tEZWZhdWx0TWVzc2FnZSA9IHRoaXMuY29udGV4dC5vdXRPZlN0b2NrRGVmYXVsdE1lc3NhZ2U7XG4gICAgICAgIGxldCBvdXRPZlN0b2NrTWVzc2FnZSA9IGRhdGEub3V0X29mX3N0b2NrX21lc3NhZ2U7XG5cbiAgICAgICAgaWYgKGJlaGF2aW9yICE9PSAnaGlkZV9vcHRpb24nICYmIGJlaGF2aW9yICE9PSAnbGFiZWxfb3B0aW9uJykge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKG91dE9mU3RvY2tNZXNzYWdlKSB7XG4gICAgICAgICAgICBvdXRPZlN0b2NrTWVzc2FnZSA9IGAgKCR7b3V0T2ZTdG9ja01lc3NhZ2V9KWA7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBvdXRPZlN0b2NrTWVzc2FnZSA9IGAgKCR7b3V0T2ZTdG9ja0RlZmF1bHRNZXNzYWdlfSlgO1xuICAgICAgICB9XG5cbiAgICAgICAgJCgnW2RhdGEtcHJvZHVjdC1hdHRyaWJ1dGUtdmFsdWVdJywgdGhpcy4kc2NvcGUpLmVhY2goKGksIGF0dHJpYnV0ZSkgPT4ge1xuICAgICAgICAgICAgY29uc3QgJGF0dHJpYnV0ZSA9ICQoYXR0cmlidXRlKTtcbiAgICAgICAgICAgIGNvbnN0IGF0dHJJZCA9IHBhcnNlSW50KCRhdHRyaWJ1dGUuZGF0YSgncHJvZHVjdEF0dHJpYnV0ZVZhbHVlJyksIDEwKTtcblxuXG4gICAgICAgICAgICBpZiAoaW5TdG9ja0lkcy5pbmRleE9mKGF0dHJJZCkgIT09IC0xKSB7XG4gICAgICAgICAgICAgICAgdGhpcy5lbmFibGVBdHRyaWJ1dGUoJGF0dHJpYnV0ZSwgYmVoYXZpb3IsIG91dE9mU3RvY2tNZXNzYWdlKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgdGhpcy5kaXNhYmxlQXR0cmlidXRlKCRhdHRyaWJ1dGUsIGJlaGF2aW9yLCBvdXRPZlN0b2NrTWVzc2FnZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIENoZWNrIGZvciBmcmFnbWVudCBpZGVudGlmaWVyIGluIFVSTCByZXF1ZXN0aW5nIGEgc3BlY2lmaWMgdGFiXG4gICAgICovXG4gICAgZ2V0VGFiUmVxdWVzdHMoKSB7XG4gICAgICAgIGlmICh3aW5kb3cubG9jYXRpb24uaGFzaCAmJiB3aW5kb3cubG9jYXRpb24uaGFzaC5pbmRleE9mKCcjdGFiLScpID09PSAwKSB7XG4gICAgICAgICAgICBjb25zdCAkYWN0aXZlVGFiID0gJCgnLnRhYnMnKS5oYXMoYFtocmVmPScke3dpbmRvdy5sb2NhdGlvbi5oYXNofSddYCk7XG4gICAgICAgICAgICBjb25zdCAkdGFiQ29udGVudCA9ICQoYCR7d2luZG93LmxvY2F0aW9uLmhhc2h9YCk7XG5cbiAgICAgICAgICAgIGlmICgkYWN0aXZlVGFiLmxlbmd0aCA+IDApIHtcbiAgICAgICAgICAgICAgICAkYWN0aXZlVGFiLmZpbmQoJy50YWInKVxuICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ2lzLWFjdGl2ZScpXG4gICAgICAgICAgICAgICAgICAgIC5oYXMoYFtocmVmPScke3dpbmRvdy5sb2NhdGlvbi5oYXNofSddYClcbiAgICAgICAgICAgICAgICAgICAgLmFkZENsYXNzKCdpcy1hY3RpdmUnKTtcblxuICAgICAgICAgICAgICAgICR0YWJDb250ZW50LmFkZENsYXNzKCdpcy1hY3RpdmUnKVxuICAgICAgICAgICAgICAgICAgICAuc2libGluZ3MoKVxuICAgICAgICAgICAgICAgICAgICAucmVtb3ZlQ2xhc3MoJ2lzLWFjdGl2ZScpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogU2luY2UgJHByb2R1Y3RWaWV3IGNhbiBiZSBkeW5hbWljYWxseSBpbnNlcnRlZCB1c2luZyByZW5kZXJfd2l0aCxcbiAgICAgKiBXZSBoYXZlIHRvIHJldHJpZXZlIHRoZSByZXNwZWN0aXZlIGVsZW1lbnRzXG4gICAgICpcbiAgICAgKiBAcGFyYW0gJHNjb3BlXG4gICAgICovXG4gICAgZ2V0Vmlld01vZGVsKCRzY29wZSkge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgcHJpY2VXaXRoVGF4OiB7XG4gICAgICAgICAgICAgICAgJGRpdjogJCgnLnByaWNlLS13aXRoVGF4JywgJHNjb3BlKSxcbiAgICAgICAgICAgICAgICAkc3BhbjogJCgnW2RhdGEtcHJvZHVjdC1wcmljZS13aXRoLXRheF0nLCAkc2NvcGUpLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHByaWNlV2l0aG91dFRheDoge1xuICAgICAgICAgICAgICAgICRkaXY6ICQoJy5wcmljZS0td2l0aG91dFRheCcsICRzY29wZSksXG4gICAgICAgICAgICAgICAgJHNwYW46ICQoJ1tkYXRhLXByb2R1Y3QtcHJpY2Utd2l0aG91dC10YXhdJywgJHNjb3BlKSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBycnBXaXRoVGF4OiB7XG4gICAgICAgICAgICAgICAgJGRpdjogJCgnLnJycC1wcmljZS0td2l0aFRheCcsICRzY29wZSksXG4gICAgICAgICAgICAgICAgJHNwYW46ICQoJ1tkYXRhLXByb2R1Y3QtcnJwLXdpdGgtdGF4XScsICRzY29wZSksXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgcnJwV2l0aG91dFRheDoge1xuICAgICAgICAgICAgICAgICRkaXY6ICQoJy5ycnAtcHJpY2UtLXdpdGhvdXRUYXgnLCAkc2NvcGUpLFxuICAgICAgICAgICAgICAgICRzcGFuOiAkKCdbZGF0YS1wcm9kdWN0LXJycC1wcmljZS13aXRob3V0LXRheF0nLCAkc2NvcGUpLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIG5vblNhbGVXaXRoVGF4OiB7XG4gICAgICAgICAgICAgICAgJGRpdjogJCgnLm5vbi1zYWxlLXByaWNlLS13aXRoVGF4JywgJHNjb3BlKSxcbiAgICAgICAgICAgICAgICAkc3BhbjogJCgnW2RhdGEtcHJvZHVjdC1ub24tc2FsZS1wcmljZS13aXRoLXRheF0nLCAkc2NvcGUpLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIG5vblNhbGVXaXRob3V0VGF4OiB7XG4gICAgICAgICAgICAgICAgJGRpdjogJCgnLm5vbi1zYWxlLXByaWNlLS13aXRob3V0VGF4JywgJHNjb3BlKSxcbiAgICAgICAgICAgICAgICAkc3BhbjogJCgnW2RhdGEtcHJvZHVjdC1ub24tc2FsZS1wcmljZS13aXRob3V0LXRheF0nLCAkc2NvcGUpLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHByaWNlU2F2ZWQ6IHtcbiAgICAgICAgICAgICAgICAkZGl2OiAkKCcucHJpY2Utc2VjdGlvbi0tc2F2aW5nJywgJHNjb3BlKSxcbiAgICAgICAgICAgICAgICAkc3BhbjogJCgnW2RhdGEtcHJvZHVjdC1wcmljZS1zYXZlZF0nLCAkc2NvcGUpLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHByaWNlTm93TGFiZWw6IHtcbiAgICAgICAgICAgICAgICAkc3BhbjogJCgnLnByaWNlLW5vdy1sYWJlbCcsICRzY29wZSksXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgcHJpY2VMYWJlbDoge1xuICAgICAgICAgICAgICAgICRzcGFuOiAkKCcucHJpY2UtbGFiZWwnLCAkc2NvcGUpLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICR3ZWlnaHQ6ICQoJy5wcm9kdWN0Vmlldy1pbmZvIFtkYXRhLXByb2R1Y3Qtd2VpZ2h0XScsICRzY29wZSksXG4gICAgICAgICAgICAkaW5jcmVtZW50czogJCgnLmZvcm0tZmllbGQtLWluY3JlbWVudHMgOmlucHV0JywgJHNjb3BlKSxcbiAgICAgICAgICAgICRhZGRUb0NhcnQ6ICQoJyNmb3JtLWFjdGlvbi1hZGRUb0NhcnQnLCAkc2NvcGUpLFxuICAgICAgICAgICAgJGFkZFRvQ2FydEZvcm06ICQoJ2Zvcm1bZGF0YS1jYXJ0LWl0ZW0tYWRkXScsICRzY29wZSksXG4gICAgICAgICAgICAkd2lzaGxpc3RWYXJpYXRpb246ICQoJ1tkYXRhLXdpc2hsaXN0LWFkZF0gW25hbWU9XCJ2YXJpYXRpb25faWRcIl0nLCAkc2NvcGUpLFxuICAgICAgICAgICAgc3RvY2s6IHtcbiAgICAgICAgICAgICAgICAkY29udGFpbmVyOiAkKCcuZm9ybS1maWVsZC0tc3RvY2snLCAkc2NvcGUpLFxuICAgICAgICAgICAgICAgICRpbnB1dDogJCgnW2RhdGEtcHJvZHVjdC1zdG9ja10nLCAkc2NvcGUpLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIHNrdToge1xuICAgICAgICAgICAgICAgICRsYWJlbDogJCgnZHQuc2t1LWxhYmVsJywgJHNjb3BlKSxcbiAgICAgICAgICAgICAgICAkdmFsdWU6ICQoJ1tkYXRhLXByb2R1Y3Qtc2t1XScsICRzY29wZSksXG4gICAgICAgICAgICB9LFxuICAgICAgICAgICAgdXBjOiB7XG4gICAgICAgICAgICAgICAgJGxhYmVsOiAkKCdkdC51cGMtbGFiZWwnLCAkc2NvcGUpLFxuICAgICAgICAgICAgICAgICR2YWx1ZTogJCgnW2RhdGEtcHJvZHVjdC11cGNdJywgJHNjb3BlKSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBxdWFudGl0eToge1xuICAgICAgICAgICAgICAgICR0ZXh0OiAkKCcuaW5jcmVtZW50VG90YWwnLCAkc2NvcGUpLFxuICAgICAgICAgICAgICAgICRpbnB1dDogJCgnW25hbWU9cXR5XFxcXFtcXFxcXV0nLCAkc2NvcGUpLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICRidWxrUHJpY2luZzogJCgnLnByb2R1Y3RWaWV3LWluZm8tYnVsa1ByaWNpbmcnLCAkc2NvcGUpLFxuICAgICAgICAgICAgJHdhbGxldEJ1dHRvbnM6ICQoJ1tkYXRhLWFkZC10by1jYXJ0LXdhbGxldC1idXR0b25zXScsICRzY29wZSksXG4gICAgICAgIH07XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogSGlkZSB0aGUgcHJpY2luZyBlbGVtZW50cyB0aGF0IHdpbGwgc2hvdyB1cCBvbmx5IHdoZW4gdGhlIHByaWNlIGV4aXN0cyBpbiBBUElcbiAgICAgKiBAcGFyYW0gdmlld01vZGVsXG4gICAgICovXG4gICAgY2xlYXJQcmljaW5nTm90Rm91bmQodmlld01vZGVsKSB7XG4gICAgICAgIHZpZXdNb2RlbC5ycnBXaXRoVGF4LiRkaXYuaGlkZSgpO1xuICAgICAgICB2aWV3TW9kZWwucnJwV2l0aG91dFRheC4kZGl2LmhpZGUoKTtcbiAgICAgICAgdmlld01vZGVsLm5vblNhbGVXaXRoVGF4LiRkaXYuaGlkZSgpO1xuICAgICAgICB2aWV3TW9kZWwubm9uU2FsZVdpdGhvdXRUYXguJGRpdi5oaWRlKCk7XG4gICAgICAgIHZpZXdNb2RlbC5wcmljZVNhdmVkLiRkaXYuaGlkZSgpO1xuICAgICAgICB2aWV3TW9kZWwucHJpY2VOb3dMYWJlbC4kc3Bhbi5oaWRlKCk7XG4gICAgICAgIHZpZXdNb2RlbC5wcmljZUxhYmVsLiRzcGFuLmhpZGUoKTtcbiAgICAgICAgdmlld01vZGVsLnByaWNlV2l0aFRheC4kZGl2LmhpZGUoKTtcbiAgICAgICAgdmlld01vZGVsLnByaWNlV2l0aG91dFRheC4kZGl2LmhpZGUoKTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBVcGRhdGUgdGhlIHZpZXcgb2YgcHJpY2UsIG1lc3NhZ2VzLCBTS1UgYW5kIHN0b2NrIG9wdGlvbnMgd2hlbiBhIHByb2R1Y3Qgb3B0aW9uIGNoYW5nZXNcbiAgICAgKiBAcGFyYW0gIHtPYmplY3R9IGRhdGEgUHJvZHVjdCBhdHRyaWJ1dGUgZGF0YVxuICAgICAqL1xuICAgIHVwZGF0ZVZpZXcoZGF0YSwgY29udGVudCA9IG51bGwpIHtcbiAgICAgICAgY29uc3Qgdmlld01vZGVsID0gdGhpcy5nZXRWaWV3TW9kZWwodGhpcy4kc2NvcGUpO1xuXG4gICAgICAgIGNvbnN0IG1lc3NhZ2UgPSAhZGF0YS5pbnN0b2NrXG4gICAgICAgICAgICA/IChkYXRhLnN0b2NrX21lc3NhZ2UgfHwgZGF0YS5vdXRfb2Zfc3RvY2tfbWVzc2FnZSB8fCB0aGlzLmNvbnRleHQub3V0T2ZTdG9ja0RlZmF1bHRNZXNzYWdlKVxuICAgICAgICAgICAgOiAoZGF0YS5zdG9ja19tZXNzYWdlIHx8IGRhdGEucHVyY2hhc2luZ19tZXNzYWdlKTtcblxuICAgICAgICB0aGlzLnNob3dNZXNzYWdlQm94KG1lc3NhZ2UpO1xuXG4gICAgICAgIGlmIChkYXRhLnByaWNlIGluc3RhbmNlb2YgT2JqZWN0KSB7XG4gICAgICAgICAgICB0aGlzLnVwZGF0ZVByaWNlVmlldyh2aWV3TW9kZWwsIGRhdGEucHJpY2UpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5jbGVhclByaWNpbmdOb3RGb3VuZCh2aWV3TW9kZWwpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGRhdGEud2VpZ2h0IGluc3RhbmNlb2YgT2JqZWN0KSB7XG4gICAgICAgICAgICB2aWV3TW9kZWwuJHdlaWdodC5odG1sKGRhdGEud2VpZ2h0LmZvcm1hdHRlZCk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBTZXQgdmFyaWF0aW9uX2lkIGlmIGl0IGV4aXN0cyBmb3IgYWRkaW5nIHRvIHdpc2hsaXN0XG4gICAgICAgIGlmIChkYXRhLnZhcmlhbnRJZCkge1xuICAgICAgICAgICAgdmlld01vZGVsLiR3aXNobGlzdFZhcmlhdGlvbi52YWwoZGF0YS52YXJpYW50SWQpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gSWYgU0tVIGlzIGF2YWlsYWJsZVxuICAgICAgICBpZiAoZGF0YS5za3UpIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5za3UuJHZhbHVlLnRleHQoZGF0YS5za3UpO1xuICAgICAgICAgICAgdmlld01vZGVsLnNrdS4kbGFiZWwuc2hvdygpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdmlld01vZGVsLnNrdS4kbGFiZWwuaGlkZSgpO1xuICAgICAgICAgICAgdmlld01vZGVsLnNrdS4kdmFsdWUudGV4dCgnJyk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBJZiBVUEMgaXMgYXZhaWxhYmxlXG4gICAgICAgIGlmIChkYXRhLnVwYykge1xuICAgICAgICAgICAgdmlld01vZGVsLnVwYy4kdmFsdWUudGV4dChkYXRhLnVwYyk7XG4gICAgICAgICAgICB2aWV3TW9kZWwudXBjLiRsYWJlbC5zaG93KCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB2aWV3TW9kZWwudXBjLiRsYWJlbC5oaWRlKCk7XG4gICAgICAgICAgICB2aWV3TW9kZWwudXBjLiR2YWx1ZS50ZXh0KCcnKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIGlmIHN0b2NrIHZpZXcgaXMgb24gKENQIHNldHRpbmdzKVxuICAgICAgICBpZiAodmlld01vZGVsLnN0b2NrLiRjb250YWluZXIubGVuZ3RoICYmIHR5cGVvZiBkYXRhLnN0b2NrID09PSAnbnVtYmVyJykge1xuICAgICAgICAgICAgLy8gaWYgdGhlIHN0b2NrIGNvbnRhaW5lciBpcyBoaWRkZW4sIHNob3dcbiAgICAgICAgICAgIHZpZXdNb2RlbC5zdG9jay4kY29udGFpbmVyLnJlbW92ZUNsYXNzKCd1LWhpZGRlblZpc3VhbGx5Jyk7XG5cbiAgICAgICAgICAgIHZpZXdNb2RlbC5zdG9jay4kaW5wdXQudGV4dChkYXRhLnN0b2NrKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5zdG9jay4kY29udGFpbmVyLmFkZENsYXNzKCd1LWhpZGRlblZpc3VhbGx5Jyk7XG4gICAgICAgICAgICB2aWV3TW9kZWwuc3RvY2suJGlucHV0LnRleHQoZGF0YS5zdG9jayk7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLnVwZGF0ZURlZmF1bHRBdHRyaWJ1dGVzRm9yT09TKGRhdGEpO1xuICAgICAgICB0aGlzLnVwZGF0ZVdhbGxldEJ1dHRvbnNWaWV3KGRhdGEpO1xuXG4gICAgICAgIC8vIElmIEJ1bGsgUHJpY2luZyByZW5kZXJlZCBIVE1MIGlzIGF2YWlsYWJsZVxuICAgICAgICBpZiAoZGF0YS5idWxrX2Rpc2NvdW50X3JhdGVzICYmIGNvbnRlbnQpIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC4kYnVsa1ByaWNpbmcuaHRtbChjb250ZW50KTtcbiAgICAgICAgfSBlbHNlIGlmICh0eXBlb2YgKGRhdGEuYnVsa19kaXNjb3VudF9yYXRlcykgIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICB2aWV3TW9kZWwuJGJ1bGtQcmljaW5nLmh0bWwoJycpO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgYWRkVG9DYXJ0V3JhcHBlciA9ICQoJyNhZGQtdG8tY2FydC13cmFwcGVyJyk7XG5cbiAgICAgICAgaWYgKGFkZFRvQ2FydFdyYXBwZXIuaXMoJzpoaWRkZW4nKSAmJiBkYXRhLnB1cmNoYXNhYmxlKSB7XG4gICAgICAgICAgICBhZGRUb0NhcnRXcmFwcGVyLnNob3coKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIFVwZGF0ZSB0aGUgdmlldyBvZiBwcmljZSwgbWVzc2FnZXMsIFNLVSBhbmQgc3RvY2sgb3B0aW9ucyB3aGVuIGEgcHJvZHVjdCBvcHRpb24gY2hhbmdlc1xuICAgICAqIEBwYXJhbSAge09iamVjdH0gZGF0YSBQcm9kdWN0IGF0dHJpYnV0ZSBkYXRhXG4gICAgICovXG4gICAgdXBkYXRlUHJpY2VWaWV3KHZpZXdNb2RlbCwgcHJpY2UpIHtcbiAgICAgICAgdGhpcy5jbGVhclByaWNpbmdOb3RGb3VuZCh2aWV3TW9kZWwpO1xuXG4gICAgICAgIGlmIChwcmljZS53aXRoX3RheCkge1xuICAgICAgICAgICAgY29uc3QgdXBkYXRlZFByaWNlID0gcHJpY2UucHJpY2VfcmFuZ2UgP1xuICAgICAgICAgICAgICAgIGAke3ByaWNlLnByaWNlX3JhbmdlLm1pbi53aXRoX3RheC5mb3JtYXR0ZWR9IC0gJHtwcmljZS5wcmljZV9yYW5nZS5tYXgud2l0aF90YXguZm9ybWF0dGVkfWBcbiAgICAgICAgICAgICAgICA6IHByaWNlLndpdGhfdGF4LmZvcm1hdHRlZDtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5wcmljZUxhYmVsLiRzcGFuLnNob3coKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5wcmljZVdpdGhUYXguJGRpdi5zaG93KCk7XG4gICAgICAgICAgICB2aWV3TW9kZWwucHJpY2VXaXRoVGF4LiRzcGFuLmh0bWwodXBkYXRlZFByaWNlKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChwcmljZS53aXRob3V0X3RheCkge1xuICAgICAgICAgICAgY29uc3QgdXBkYXRlZFByaWNlID0gcHJpY2UucHJpY2VfcmFuZ2UgP1xuICAgICAgICAgICAgICAgIGAke3ByaWNlLnByaWNlX3JhbmdlLm1pbi53aXRob3V0X3RheC5mb3JtYXR0ZWR9IC0gJHtwcmljZS5wcmljZV9yYW5nZS5tYXgud2l0aG91dF90YXguZm9ybWF0dGVkfWBcbiAgICAgICAgICAgICAgICA6IHByaWNlLndpdGhvdXRfdGF4LmZvcm1hdHRlZDtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5wcmljZUxhYmVsLiRzcGFuLnNob3coKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5wcmljZVdpdGhvdXRUYXguJGRpdi5zaG93KCk7XG4gICAgICAgICAgICB2aWV3TW9kZWwucHJpY2VXaXRob3V0VGF4LiRzcGFuLmh0bWwodXBkYXRlZFByaWNlKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChwcmljZS5ycnBfd2l0aF90YXgpIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5ycnBXaXRoVGF4LiRkaXYuc2hvdygpO1xuICAgICAgICAgICAgdmlld01vZGVsLnJycFdpdGhUYXguJHNwYW4uaHRtbChwcmljZS5ycnBfd2l0aF90YXguZm9ybWF0dGVkKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChwcmljZS5ycnBfd2l0aG91dF90YXgpIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5ycnBXaXRob3V0VGF4LiRkaXYuc2hvdygpO1xuICAgICAgICAgICAgdmlld01vZGVsLnJycFdpdGhvdXRUYXguJHNwYW4uaHRtbChwcmljZS5ycnBfd2l0aG91dF90YXguZm9ybWF0dGVkKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChwcmljZS5zYXZlZCkge1xuICAgICAgICAgICAgdmlld01vZGVsLnByaWNlU2F2ZWQuJGRpdi5zaG93KCk7XG4gICAgICAgICAgICB2aWV3TW9kZWwucHJpY2VTYXZlZC4kc3Bhbi5odG1sKHByaWNlLnNhdmVkLmZvcm1hdHRlZCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAocHJpY2Uubm9uX3NhbGVfcHJpY2Vfd2l0aF90YXgpIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5wcmljZUxhYmVsLiRzcGFuLmhpZGUoKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5ub25TYWxlV2l0aFRheC4kZGl2LnNob3coKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5wcmljZU5vd0xhYmVsLiRzcGFuLnNob3coKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5ub25TYWxlV2l0aFRheC4kc3Bhbi5odG1sKHByaWNlLm5vbl9zYWxlX3ByaWNlX3dpdGhfdGF4LmZvcm1hdHRlZCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAocHJpY2Uubm9uX3NhbGVfcHJpY2Vfd2l0aG91dF90YXgpIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5wcmljZUxhYmVsLiRzcGFuLmhpZGUoKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5ub25TYWxlV2l0aG91dFRheC4kZGl2LnNob3coKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5wcmljZU5vd0xhYmVsLiRzcGFuLnNob3coKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC5ub25TYWxlV2l0aG91dFRheC4kc3Bhbi5odG1sKHByaWNlLm5vbl9zYWxlX3ByaWNlX3dpdGhvdXRfdGF4LmZvcm1hdHRlZCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBTaG93IGFuIG1lc3NhZ2UgYm94IGlmIGEgbWVzc2FnZSBpcyBwYXNzZWRcbiAgICAgKiBIaWRlIHRoZSBib3ggaWYgdGhlIG1lc3NhZ2UgaXMgZW1wdHlcbiAgICAgKiBAcGFyYW0gIHtTdHJpbmd9IG1lc3NhZ2VcbiAgICAgKi9cbiAgICBzaG93TWVzc2FnZUJveChtZXNzYWdlKSB7XG4gICAgICAgIGNvbnN0ICRtZXNzYWdlQm94ID0gJCgnLnByb2R1Y3RBdHRyaWJ1dGVzLW1lc3NhZ2UnKTtcblxuICAgICAgICBpZiAobWVzc2FnZSkge1xuICAgICAgICAgICAgJCgnLmFsZXJ0Qm94LW1lc3NhZ2UnLCAkbWVzc2FnZUJveCkudGV4dChtZXNzYWdlKTtcbiAgICAgICAgICAgICRtZXNzYWdlQm94LnNob3coKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICRtZXNzYWdlQm94LmhpZGUoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHVwZGF0ZURlZmF1bHRBdHRyaWJ1dGVzRm9yT09TKGRhdGEpIHtcbiAgICAgICAgY29uc3Qgdmlld01vZGVsID0gdGhpcy5nZXRWaWV3TW9kZWwodGhpcy4kc2NvcGUpO1xuICAgICAgICBpZiAoIWRhdGEucHVyY2hhc2FibGUgfHwgIWRhdGEuaW5zdG9jaykge1xuICAgICAgICAgICAgdmlld01vZGVsLiRhZGRUb0NhcnQucHJvcCgnZGlzYWJsZWQnLCB0cnVlKTtcbiAgICAgICAgICAgIHZpZXdNb2RlbC4kaW5jcmVtZW50cy5wcm9wKCdkaXNhYmxlZCcsIHRydWUpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdmlld01vZGVsLiRhZGRUb0NhcnQucHJvcCgnZGlzYWJsZWQnLCBmYWxzZSk7XG4gICAgICAgICAgICB2aWV3TW9kZWwuJGluY3JlbWVudHMucHJvcCgnZGlzYWJsZWQnLCBmYWxzZSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICB1cGRhdGVXYWxsZXRCdXR0b25zVmlldyhkYXRhKSB7XG4gICAgICAgIGNvbnN0IHZpZXdNb2RlbCA9IHRoaXMuZ2V0Vmlld01vZGVsKHRoaXMuJHNjb3BlKTtcbiAgICAgICAgY29uc3QgaXNWYWxpZEZvcm0gPSB2aWV3TW9kZWwuJGFkZFRvQ2FydEZvcm1bMF0uY2hlY2tWYWxpZGl0eSgpO1xuICAgICAgICB0aGlzLnRvZ2dsZVdhbGxldEJ1dHRvbnNWaXNpYmlsaXR5KGlzVmFsaWRGb3JtICYmIGRhdGEucHVyY2hhc2FibGUgJiYgZGF0YS5pbnN0b2NrKTtcbiAgICB9XG5cbiAgICB0b2dnbGVXYWxsZXRCdXR0b25zVmlzaWJpbGl0eShzaG91bGRTaG93KSB7XG4gICAgICAgIGNvbnN0IHZpZXdNb2RlbCA9IHRoaXMuZ2V0Vmlld01vZGVsKHRoaXMuJHNjb3BlKTtcblxuICAgICAgICBpZiAoc2hvdWxkU2hvdykge1xuICAgICAgICAgICAgdmlld01vZGVsLiR3YWxsZXRCdXR0b25zLnNob3coKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHZpZXdNb2RlbC4kd2FsbGV0QnV0dG9ucy5oaWRlKCk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBlbmFibGVBdHRyaWJ1dGUoJGF0dHJpYnV0ZSwgYmVoYXZpb3IsIG91dE9mU3RvY2tNZXNzYWdlKSB7XG4gICAgICAgIGlmICh0aGlzLmdldEF0dHJpYnV0ZVR5cGUoJGF0dHJpYnV0ZSkgPT09ICdzZXQtc2VsZWN0Jykge1xuICAgICAgICAgICAgcmV0dXJuIHRoaXMuZW5hYmxlU2VsZWN0T3B0aW9uQXR0cmlidXRlKCRhdHRyaWJ1dGUsIGJlaGF2aW9yLCBvdXRPZlN0b2NrTWVzc2FnZSk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoYmVoYXZpb3IgPT09ICdoaWRlX29wdGlvbicpIHtcbiAgICAgICAgICAgICRhdHRyaWJ1dGUuc2hvdygpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgJGF0dHJpYnV0ZS5yZW1vdmVDbGFzcygndW5hdmFpbGFibGUnKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGRpc2FibGVBdHRyaWJ1dGUoJGF0dHJpYnV0ZSwgYmVoYXZpb3IsIG91dE9mU3RvY2tNZXNzYWdlKSB7XG4gICAgICAgIGlmICh0aGlzLmdldEF0dHJpYnV0ZVR5cGUoJGF0dHJpYnV0ZSkgPT09ICdzZXQtc2VsZWN0Jykge1xuICAgICAgICAgICAgcmV0dXJuIHRoaXMuZGlzYWJsZVNlbGVjdE9wdGlvbkF0dHJpYnV0ZSgkYXR0cmlidXRlLCBiZWhhdmlvciwgb3V0T2ZTdG9ja01lc3NhZ2UpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGJlaGF2aW9yID09PSAnaGlkZV9vcHRpb24nKSB7XG4gICAgICAgICAgICAkYXR0cmlidXRlLmhpZGUoMCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAkYXR0cmlidXRlLmFkZENsYXNzKCd1bmF2YWlsYWJsZScpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgZ2V0QXR0cmlidXRlVHlwZSgkYXR0cmlidXRlKSB7XG4gICAgICAgIGNvbnN0ICRwYXJlbnQgPSAkYXR0cmlidXRlLmNsb3Nlc3QoJ1tkYXRhLXByb2R1Y3QtYXR0cmlidXRlXScpO1xuXG4gICAgICAgIHJldHVybiAkcGFyZW50ID8gJHBhcmVudC5kYXRhKCdwcm9kdWN0QXR0cmlidXRlJykgOiBudWxsO1xuICAgIH1cblxuICAgIGRpc2FibGVTZWxlY3RPcHRpb25BdHRyaWJ1dGUoJGF0dHJpYnV0ZSwgYmVoYXZpb3IsIG91dE9mU3RvY2tNZXNzYWdlKSB7XG4gICAgICAgIGNvbnN0ICRzZWxlY3QgPSAkYXR0cmlidXRlLnBhcmVudCgpO1xuXG4gICAgICAgIGlmIChiZWhhdmlvciA9PT0gJ2hpZGVfb3B0aW9uJykge1xuICAgICAgICAgICAgJGF0dHJpYnV0ZS50b2dnbGVPcHRpb24oZmFsc2UpO1xuICAgICAgICAgICAgLy8gSWYgdGhlIGF0dHJpYnV0ZSBpcyB0aGUgc2VsZWN0ZWQgb3B0aW9uIGluIGEgc2VsZWN0IGRyb3Bkb3duLCBzZWxlY3QgdGhlIGZpcnN0IG9wdGlvbiAoTUVSQy02MzkpXG4gICAgICAgICAgICBpZiAoJHNlbGVjdC52YWwoKSA9PT0gJGF0dHJpYnV0ZS5hdHRyKCd2YWx1ZScpKSB7XG4gICAgICAgICAgICAgICAgJHNlbGVjdFswXS5zZWxlY3RlZEluZGV4ID0gMDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICRhdHRyaWJ1dGUuaHRtbCgkYXR0cmlidXRlLmh0bWwoKS5yZXBsYWNlKG91dE9mU3RvY2tNZXNzYWdlLCAnJykgKyBvdXRPZlN0b2NrTWVzc2FnZSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBlbmFibGVTZWxlY3RPcHRpb25BdHRyaWJ1dGUoJGF0dHJpYnV0ZSwgYmVoYXZpb3IsIG91dE9mU3RvY2tNZXNzYWdlKSB7XG4gICAgICAgIGlmIChiZWhhdmlvciA9PT0gJ2hpZGVfb3B0aW9uJykge1xuICAgICAgICAgICAgJGF0dHJpYnV0ZS50b2dnbGVPcHRpb24odHJ1ZSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAkYXR0cmlidXRlLmh0bWwoJGF0dHJpYnV0ZS5odG1sKCkucmVwbGFjZShvdXRPZlN0b2NrTWVzc2FnZSwgJycpKTtcbiAgICAgICAgfVxuICAgIH1cbn1cbiIsImltcG9ydCB1dGlscyBmcm9tICdAYmlnY29tbWVyY2Uvc3RlbmNpbC11dGlscyc7XG5pbXBvcnQgUHJvZHVjdERldGFpbHNCYXNlLCB7IG9wdGlvbkNoYW5nZURlY29yYXRvciB9IGZyb20gJy4vcHJvZHVjdC1kZXRhaWxzLWJhc2UnO1xuaW1wb3J0ICdmb3VuZGF0aW9uLXNpdGVzL2pzL2ZvdW5kYXRpb24vZm91bmRhdGlvbic7XG5pbXBvcnQgJ2ZvdW5kYXRpb24tc2l0ZXMvanMvZm91bmRhdGlvbi9mb3VuZGF0aW9uLnJldmVhbCc7XG5pbXBvcnQgSW1hZ2VHYWxsZXJ5IGZyb20gJy4uLy4uL3BhcGF0aGVtZXMvZXlldmEvaW1hZ2UtZ2FsbGVyeSc7IC8vIHBhcGF0aGVtZXMtZXlldmEgZWRpdGVkXG5pbXBvcnQgbW9kYWxGYWN0b3J5LCB7IGFsZXJ0TW9kYWwsIHNob3dBbGVydE1vZGFsIH0gZnJvbSAnLi4vZ2xvYmFsL21vZGFsJztcbmltcG9ydCB7IGlzRW1wdHksIGlzUGxhaW5PYmplY3QgfSBmcm9tICdsb2Rhc2gnO1xuaW1wb3J0IG5vZCBmcm9tICcuLi9jb21tb24vbm9kJztcbmltcG9ydCB7IGFubm91bmNlSW5wdXRFcnJvck1lc3NhZ2UgfSBmcm9tICcuLi9jb21tb24vdXRpbHMvZm9ybS11dGlscyc7XG5pbXBvcnQgZm9ybXMgZnJvbSAnLi4vY29tbW9uL21vZGVscy9mb3Jtcyc7XG5pbXBvcnQgeyBub3JtYWxpemVGb3JtRGF0YSB9IGZyb20gJy4vdXRpbHMvYXBpJztcbmltcG9ydCB7IGlzQnJvd3NlcklFLCBjb252ZXJ0SW50b0FycmF5IH0gZnJvbSAnLi91dGlscy9pZS1oZWxwZXJzJztcbmltcG9ydCBiYW5uZXJVdGlscyBmcm9tICcuL3V0aWxzL2Jhbm5lci11dGlscyc7XG5pbXBvcnQgY3VycmVuY3lTZWxlY3RvciBmcm9tICcuLi9nbG9iYWwvY3VycmVuY3ktc2VsZWN0b3InO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBQcm9kdWN0RGV0YWlscyBleHRlbmRzIFByb2R1Y3REZXRhaWxzQmFzZSB7XG4gICAgY29uc3RydWN0b3IoJHNjb3BlLCBjb250ZXh0LCBwcm9kdWN0QXR0cmlidXRlc0RhdGEgPSB7fSkge1xuICAgICAgICBzdXBlcigkc2NvcGUsIGNvbnRleHQpO1xuXG4gICAgICAgIHRoaXMuJG92ZXJsYXkgPSAkKCdbZGF0YS1jYXJ0LWl0ZW0tYWRkXSAubG9hZGluZ092ZXJsYXknKTtcbiAgICAgICAgdGhpcy5pbWFnZUdhbGxlcnkgPSBuZXcgSW1hZ2VHYWxsZXJ5KCQoJ1tkYXRhLWltYWdlLWdhbGxlcnldJywgdGhpcy4kc2NvcGUpKTtcbiAgICAgICAgdGhpcy5pbWFnZUdhbGxlcnkuaW5pdCgpO1xuICAgICAgICB0aGlzLmxpc3RlblF1YW50aXR5Q2hhbmdlKCk7XG4gICAgICAgIHRoaXMuJHN3YXRjaE9wdGlvbk1lc3NhZ2UgPSAkKCcuc3dhdGNoLW9wdGlvbi1tZXNzYWdlJyk7XG4gICAgICAgIHRoaXMuc3dhdGNoSW5pdE1lc3NhZ2VTdG9yYWdlID0ge307XG4gICAgICAgIHRoaXMuc3dhdGNoR3JvdXBJZExpc3QgPSAkKCdbaWRePVwic3dhdGNoR3JvdXBcIl0nKS5tYXAoKF8sIGdyb3VwKSA9PiAkKGdyb3VwKS5hdHRyKCdpZCcpKTtcbiAgICAgICAgdGhpcy5zdG9yZUluaXRNZXNzYWdlc0ZvclN3YXRjaGVzKCk7XG4gICAgICAgIHRoaXMudXBkYXRlRGF0ZVNlbGVjdG9yKCk7XG5cbiAgICAgICAgY29uc3QgJGZvcm0gPSAkKCdmb3JtW2RhdGEtY2FydC1pdGVtLWFkZF0nLCAkc2NvcGUpO1xuXG4gICAgICAgIGlmICgkZm9ybVswXS5jaGVja1ZhbGlkaXR5KCkpIHtcbiAgICAgICAgICAgIHRoaXMudXBkYXRlUHJvZHVjdERldGFpbHNEYXRhKCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLnRvZ2dsZVdhbGxldEJ1dHRvbnNWaXNpYmlsaXR5KGZhbHNlKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRoaXMuYWRkVG9DYXJ0VmFsaWRhdG9yID0gbm9kKHtcbiAgICAgICAgICAgIHN1Ym1pdDogJGZvcm0uZmluZCgnaW5wdXQjZm9ybS1hY3Rpb24tYWRkVG9DYXJ0JyksXG4gICAgICAgICAgICB0YXA6IGFubm91bmNlSW5wdXRFcnJvck1lc3NhZ2UsXG4gICAgICAgIH0pO1xuXG4gICAgICAgIGNvbnN0ICRwcm9kdWN0T3B0aW9uc0VsZW1lbnQgPSAkKCdbZGF0YS1wcm9kdWN0LW9wdGlvbi1jaGFuZ2VdJywgJGZvcm0pO1xuICAgICAgICB0aGlzLmJpbmRSZW5ld2luZ0RhdGFQbGFuVmlzaWJpbGl0eSgkcHJvZHVjdE9wdGlvbnNFbGVtZW50KTtcbiAgICAgICAgY29uc3QgaGFzT3B0aW9ucyA9ICRwcm9kdWN0T3B0aW9uc0VsZW1lbnQuaHRtbCgpLnRyaW0oKS5sZW5ndGg7XG4gICAgICAgIGNvbnN0IGhhc0RlZmF1bHRPcHRpb25zID0gJHByb2R1Y3RPcHRpb25zRWxlbWVudC5maW5kKCdbZGF0YS1kZWZhdWx0XScpLmxlbmd0aDtcbiAgICAgICAgY29uc3QgJHByb2R1Y3RTd2F0Y2hHcm91cCA9ICQoJ1tpZCo9XCJhdHRyaWJ1dGVfc3dhdGNoXCJdJywgJGZvcm0pO1xuICAgICAgICBjb25zdCAkcHJvZHVjdFN3YXRjaExhYmVscyA9ICQoJy5mb3JtLW9wdGlvbi1zd2F0Y2gnLCAkZm9ybSk7XG4gICAgICAgIGNvbnN0IHBsYWNlU3dhdGNoTGFiZWxJbWFnZSA9IChfLCBsYWJlbCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgJG9wdGlvbkltYWdlID0gJCgnLmZvcm0tb3B0aW9uLWV4cGFuZGVkJywgJChsYWJlbCkpO1xuICAgICAgICAgICAgY29uc3Qgb3B0aW9uSW1hZ2VXaWR0aCA9ICRvcHRpb25JbWFnZS5vdXRlcldpZHRoKCk7XG4gICAgICAgICAgICBjb25zdCBleHRlbmRlZE9wdGlvbkltYWdlT2Zmc2V0TGVmdCA9IDU1O1xuICAgICAgICAgICAgY29uc3QgeyByaWdodCB9ID0gbGFiZWwuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgICAgICAgICBjb25zdCBlbXB0eVNwYWNlVG9TY3JlZW5SaWdodEJvcmRlciA9IHdpbmRvdy5zY3JlZW4ud2lkdGggLSByaWdodDtcbiAgICAgICAgICAgIGNvbnN0IHNoaWZ0VmFsdWUgPSBvcHRpb25JbWFnZVdpZHRoIC0gZW1wdHlTcGFjZVRvU2NyZWVuUmlnaHRCb3JkZXI7XG5cbiAgICAgICAgICAgIGlmIChlbXB0eVNwYWNlVG9TY3JlZW5SaWdodEJvcmRlciA8IChvcHRpb25JbWFnZVdpZHRoICsgZXh0ZW5kZWRPcHRpb25JbWFnZU9mZnNldExlZnQpKSB7XG4gICAgICAgICAgICAgICAgJG9wdGlvbkltYWdlLmNzcygnbGVmdCcsIGAke3NoaWZ0VmFsdWUgPiAwID8gLXNoaWZ0VmFsdWUgOiBzaGlmdFZhbHVlfXB4YCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH07XG5cbiAgICAgICAgJCh3aW5kb3cpLm9uKCdsb2FkJywgKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy5yZWdpc3RlckFkZFRvQ2FydFZhbGlkYXRpb24oKTtcbiAgICAgICAgICAgICQuZWFjaCgkcHJvZHVjdFN3YXRjaExhYmVscywgcGxhY2VTd2F0Y2hMYWJlbEltYWdlKTtcbiAgICAgICAgfSk7XG5cbiAgICAgICAgaWYgKGNvbnRleHQuc2hvd1N3YXRjaE5hbWVzKSB7XG4gICAgICAgICAgICB0aGlzLiRzd2F0Y2hPcHRpb25NZXNzYWdlLnJlbW92ZUNsYXNzKCd1LWhpZGRlbicpO1xuXG4gICAgICAgICAgICAkcHJvZHVjdFN3YXRjaEdyb3VwLm9uKCdjaGFuZ2UnLCAoeyB0YXJnZXQgfSkgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnN0IHN3YXRjaEdyb3VwRWxlbWVudCA9IHRhcmdldC5wYXJlbnROb2RlLnBhcmVudE5vZGU7XG5cbiAgICAgICAgICAgICAgICB0aGlzLnNob3dTd2F0Y2hOYW1lT25PcHRpb24oJCh0YXJnZXQpLCAkKHN3YXRjaEdyb3VwRWxlbWVudCkpO1xuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgICQuZWFjaCgkcHJvZHVjdFN3YXRjaEdyb3VwLCAoXywgZWxlbWVudCkgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnN0IHN3YXRjaEdyb3VwRWxlbWVudCA9IGVsZW1lbnQucGFyZW50Tm9kZS5wYXJlbnROb2RlO1xuXG4gICAgICAgICAgICAgICAgaWYgKCQoZWxlbWVudCkuaXMoJzpjaGVja2VkJykpIHRoaXMuc2hvd1N3YXRjaE5hbWVPbk9wdGlvbigkKGVsZW1lbnQpLCAkKHN3YXRjaEdyb3VwRWxlbWVudCkpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cblxuICAgICAgICAkcHJvZHVjdE9wdGlvbnNFbGVtZW50Lm9uKCdjaGFuZ2UnLCBldmVudCA9PiB7XG4gICAgICAgICAgICB0aGlzLnByb2R1Y3RPcHRpb25zQ2hhbmdlZChldmVudCk7XG4gICAgICAgICAgICB0aGlzLnNldFByb2R1Y3RWYXJpYW50KCk7XG4gICAgICAgICAgICB0aGlzLnRvZ2dsZVJlbmV3aW5nRGF0YVBsYW5GaWVsZHMoJHByb2R1Y3RPcHRpb25zRWxlbWVudCk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgICRmb3JtLm9uKCdzdWJtaXQnLCBldmVudCA9PiB7XG4gICAgICAgICAgICB0aGlzLmFkZFRvQ2FydFZhbGlkYXRvci5wZXJmb3JtQ2hlY2soKTtcblxuICAgICAgICAgICAgaWYgKHRoaXMuYWRkVG9DYXJ0VmFsaWRhdG9yLmFyZUFsbCgndmFsaWQnKSkge1xuICAgICAgICAgICAgICAgIHRoaXMuYWRkUHJvZHVjdFRvQ2FydChldmVudCwgJGZvcm1bMF0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICAvLyBVcGRhdGUgcHJvZHVjdCBhdHRyaWJ1dGVzLiBBbHNvIHVwZGF0ZSB0aGUgaW5pdGlhbCB2aWV3IGluIGNhc2UgaXRlbXMgYXJlIG9vc1xuICAgICAgICAvLyBvciBoYXZlIGRlZmF1bHQgdmFyaWFudCBwcm9wZXJ0aWVzIHRoYXQgY2hhbmdlIHRoZSB2aWV3XG4gICAgICAgIGlmICgoaXNFbXB0eShwcm9kdWN0QXR0cmlidXRlc0RhdGEpIHx8IGhhc0RlZmF1bHRPcHRpb25zKSAmJiBoYXNPcHRpb25zKSB7XG4gICAgICAgICAgICBjb25zdCAkcHJvZHVjdElkID0gJCgnW25hbWU9XCJwcm9kdWN0X2lkXCJdJywgJGZvcm0pLnZhbCgpO1xuICAgICAgICAgICAgY29uc3Qgb3B0aW9uQ2hhbmdlQ2FsbGJhY2sgPSBvcHRpb25DaGFuZ2VEZWNvcmF0b3IuY2FsbCh0aGlzLCBoYXNEZWZhdWx0T3B0aW9ucyk7XG5cbiAgICAgICAgICAgIHV0aWxzLmFwaS5wcm9kdWN0QXR0cmlidXRlcy5vcHRpb25DaGFuZ2UoJHByb2R1Y3RJZCwgJGZvcm0uc2VyaWFsaXplKCksICdwcm9kdWN0cy9idWxrLWRpc2NvdW50LXJhdGVzJywgb3B0aW9uQ2hhbmdlQ2FsbGJhY2spO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy51cGRhdGVQcm9kdWN0QXR0cmlidXRlcyhwcm9kdWN0QXR0cmlidXRlc0RhdGEpO1xuICAgICAgICAgICAgdGhpcy51cGRhdGVWaWV3KHByb2R1Y3RBdHRyaWJ1dGVzRGF0YSk7XG4gICAgICAgICAgICBiYW5uZXJVdGlscy5kaXNwYXRjaFByb2R1Y3RCYW5uZXJFdmVudChwcm9kdWN0QXR0cmlidXRlc0RhdGEpO1xuICAgICAgICB9XG5cbiAgICAgICAgJHByb2R1Y3RPcHRpb25zRWxlbWVudC5zaG93KCk7XG5cbiAgICAgICAgdGhpcy5wcmV2aWV3TW9kYWwgPSBtb2RhbEZhY3RvcnkoJyNwcmV2aWV3TW9kYWwnKVswXTtcbiAgICB9XG5cbiAgICByZWdpc3RlckFkZFRvQ2FydFZhbGlkYXRpb24oKSB7XG4gICAgICAgIHRoaXMuYWRkVG9DYXJ0VmFsaWRhdG9yLmFkZChbe1xuICAgICAgICAgICAgc2VsZWN0b3I6ICdbZGF0YS1xdWFudGl0eS1jaGFuZ2VdID4gLmZvcm0taW5wdXQtLWluY3JlbWVudFRvdGFsJyxcbiAgICAgICAgICAgIHZhbGlkYXRlOiAoY2IsIHZhbCkgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnN0IHJlc3VsdCA9IGZvcm1zLm51bWJlcnNPbmx5KHZhbCk7XG4gICAgICAgICAgICAgICAgY2IocmVzdWx0KTtcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBlcnJvck1lc3NhZ2U6IHRoaXMuY29udGV4dC5wcm9kdWN0UXVhbnRpdHlFcnJvck1lc3NhZ2UsXG4gICAgICAgIH1dKTtcblxuICAgICAgICByZXR1cm4gdGhpcy5hZGRUb0NhcnRWYWxpZGF0b3I7XG4gICAgfVxuXG4gICAgc3RvcmVJbml0TWVzc2FnZXNGb3JTd2F0Y2hlcygpIHtcbiAgICAgICAgaWYgKHRoaXMuc3dhdGNoR3JvdXBJZExpc3QubGVuZ3RoICYmIGlzRW1wdHkodGhpcy5zd2F0Y2hJbml0TWVzc2FnZVN0b3JhZ2UpKSB7XG4gICAgICAgICAgICB0aGlzLnN3YXRjaEdyb3VwSWRMaXN0LmVhY2goKF8sIHN3YXRjaEdyb3VwSWQpID0+IHtcbiAgICAgICAgICAgICAgICBpZiAoIXRoaXMuc3dhdGNoSW5pdE1lc3NhZ2VTdG9yYWdlW3N3YXRjaEdyb3VwSWRdKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMuc3dhdGNoSW5pdE1lc3NhZ2VTdG9yYWdlW3N3YXRjaEdyb3VwSWRdID0gJChgIyR7c3dhdGNoR3JvdXBJZH0gfiAuc3dhdGNoLW9wdGlvbi1tZXNzYWdlYCkudGV4dCgpLnRyaW0oKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHNldFByb2R1Y3RWYXJpYW50KCkge1xuICAgICAgICBjb25zdCB1bnNhdGlzZmllZFJlcXVpcmVkRmllbGRzID0gW107XG4gICAgICAgIGNvbnN0IG9wdGlvbnMgPSBbXTtcblxuICAgICAgICAkLmVhY2goJCgnW2RhdGEtcHJvZHVjdC1hdHRyaWJ1dGVdJyksIChpbmRleCwgdmFsdWUpID0+IHtcbiAgICAgICAgICAgIGlmICgkKHZhbHVlKS5pcygnOmhpZGRlbicpIHx8IHZhbHVlLmdldEF0dHJpYnV0ZSgnYXJpYS1oaWRkZW4nKSA9PT0gJ3RydWUnKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBjb25zdCBvcHRpb25MYWJlbCA9IHZhbHVlLmNoaWxkcmVuWzBdLmlubmVyVGV4dDtcbiAgICAgICAgICAgIGNvbnN0IG9wdGlvblRpdGxlID0gb3B0aW9uTGFiZWwuc3BsaXQoJzonKVswXS50cmltKCk7XG4gICAgICAgICAgICBjb25zdCByZXF1aXJlZCA9IG9wdGlvbkxhYmVsLnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMoJ3JlcXVpcmVkJyk7XG4gICAgICAgICAgICBjb25zdCB0eXBlID0gdmFsdWUuZ2V0QXR0cmlidXRlKCdkYXRhLXByb2R1Y3QtYXR0cmlidXRlJyk7XG5cbiAgICAgICAgICAgIGlmICgodHlwZSA9PT0gJ2lucHV0LWZpbGUnIHx8IHR5cGUgPT09ICdpbnB1dC10ZXh0JyB8fCB0eXBlID09PSAnaW5wdXQtbnVtYmVyJykgJiYgdmFsdWUucXVlcnlTZWxlY3RvcignaW5wdXQnKS52YWx1ZSA9PT0gJycgJiYgcmVxdWlyZWQpIHtcbiAgICAgICAgICAgICAgICB1bnNhdGlzZmllZFJlcXVpcmVkRmllbGRzLnB1c2godmFsdWUpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAodHlwZSA9PT0gJ3RleHRhcmVhJyAmJiB2YWx1ZS5xdWVyeVNlbGVjdG9yKCd0ZXh0YXJlYScpLnZhbHVlID09PSAnJyAmJiByZXF1aXJlZCkge1xuICAgICAgICAgICAgICAgIHVuc2F0aXNmaWVkUmVxdWlyZWRGaWVsZHMucHVzaCh2YWx1ZSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmICh0eXBlID09PSAnZGF0ZScpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBpc1NhdGlzZmllZCA9IEFycmF5LmZyb20odmFsdWUucXVlcnlTZWxlY3RvckFsbCgnc2VsZWN0JykpLmV2ZXJ5KChzZWxlY3QpID0+IHNlbGVjdC5zZWxlY3RlZEluZGV4ICE9PSAwKTtcblxuICAgICAgICAgICAgICAgIGlmIChpc1NhdGlzZmllZCkge1xuICAgICAgICAgICAgICAgICAgICBjb25zdCBkYXRlU3RyaW5nID0gQXJyYXkuZnJvbSh2YWx1ZS5xdWVyeVNlbGVjdG9yQWxsKCdzZWxlY3QnKSkubWFwKCh4KSA9PiB4LnZhbHVlKS5qb2luKCctJyk7XG4gICAgICAgICAgICAgICAgICAgIG9wdGlvbnMucHVzaChgJHtvcHRpb25UaXRsZX06JHtkYXRlU3RyaW5nfWApO1xuXG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAocmVxdWlyZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgdW5zYXRpc2ZpZWRSZXF1aXJlZEZpZWxkcy5wdXNoKHZhbHVlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmICh0eXBlID09PSAnc2V0LXNlbGVjdCcpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBzZWxlY3QgPSB2YWx1ZS5xdWVyeVNlbGVjdG9yKCdzZWxlY3QnKTtcbiAgICAgICAgICAgICAgICBjb25zdCBzZWxlY3RlZEluZGV4ID0gc2VsZWN0LnNlbGVjdGVkSW5kZXg7XG5cbiAgICAgICAgICAgICAgICBpZiAoc2VsZWN0ZWRJbmRleCAhPT0gMCkge1xuICAgICAgICAgICAgICAgICAgICBvcHRpb25zLnB1c2goYCR7b3B0aW9uVGl0bGV9OiR7c2VsZWN0Lm9wdGlvbnNbc2VsZWN0ZWRJbmRleF0uaW5uZXJUZXh0fWApO1xuXG4gICAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAocmVxdWlyZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgdW5zYXRpc2ZpZWRSZXF1aXJlZEZpZWxkcy5wdXNoKHZhbHVlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmICh0eXBlID09PSAnc2V0LXJlY3RhbmdsZScgfHwgdHlwZSA9PT0gJ3NldC1yYWRpbycgfHwgdHlwZSA9PT0gJ3N3YXRjaCcgfHwgdHlwZSA9PT0gJ2lucHV0LWNoZWNrYm94JyB8fCB0eXBlID09PSAncHJvZHVjdC1saXN0Jykge1xuICAgICAgICAgICAgICAgIGNvbnN0IGNoZWNrZWQgPSB2YWx1ZS5xdWVyeVNlbGVjdG9yKCc6Y2hlY2tlZCcpO1xuICAgICAgICAgICAgICAgIGlmIChjaGVja2VkKSB7XG4gICAgICAgICAgICAgICAgICAgIGNvbnN0IGdldFNlbGVjdGVkT3B0aW9uTGFiZWwgPSAoKSA9PiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBwcm9kdWN0VmFyaWFudHNsaXN0ID0gY29udmVydEludG9BcnJheSh2YWx1ZS5jaGlsZHJlbik7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBtYXRjaExhYmVsRm9yQ2hlY2tlZElucHV0ID0gaW5wdCA9PiBpbnB0LmRhdGFzZXQucHJvZHVjdEF0dHJpYnV0ZVZhbHVlID09PSBjaGVja2VkLnZhbHVlO1xuICAgICAgICAgICAgICAgICAgICAgICAgcmV0dXJuIHByb2R1Y3RWYXJpYW50c2xpc3QuZmlsdGVyKG1hdGNoTGFiZWxGb3JDaGVja2VkSW5wdXQpWzBdO1xuICAgICAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICAgICAgICBpZiAodHlwZSA9PT0gJ3NldC1yZWN0YW5nbGUnIHx8IHR5cGUgPT09ICdzZXQtcmFkaW8nIHx8IHR5cGUgPT09ICdwcm9kdWN0LWxpc3QnKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBjb25zdCBsYWJlbCA9IGlzQnJvd3NlcklFID8gZ2V0U2VsZWN0ZWRPcHRpb25MYWJlbCgpLmlubmVyVGV4dC50cmltKCkgOiBjaGVja2VkLmxhYmVsc1swXS5pbm5lclRleHQ7XG4gICAgICAgICAgICAgICAgICAgICAgICBpZiAobGFiZWwpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBvcHRpb25zLnB1c2goYCR7b3B0aW9uVGl0bGV9OiR7bGFiZWx9YCk7XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgICAgICBpZiAodHlwZSA9PT0gJ3N3YXRjaCcpIHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGNvbnN0IGxhYmVsID0gaXNCcm93c2VySUUgPyBnZXRTZWxlY3RlZE9wdGlvbkxhYmVsKCkuY2hpbGRyZW5bMF0gOiBjaGVja2VkLmxhYmVsc1swXS5jaGlsZHJlblswXTtcbiAgICAgICAgICAgICAgICAgICAgICAgIGlmIChsYWJlbCkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIG9wdGlvbnMucHVzaChgJHtvcHRpb25UaXRsZX06JHtsYWJlbC50aXRsZX1gKTtcbiAgICAgICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgICAgIGlmICh0eXBlID09PSAnaW5wdXQtY2hlY2tib3gnKSB7XG4gICAgICAgICAgICAgICAgICAgICAgICBvcHRpb25zLnB1c2goYCR7b3B0aW9uVGl0bGV9Olllc2ApO1xuICAgICAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGlmICh0eXBlID09PSAnaW5wdXQtY2hlY2tib3gnKSB7XG4gICAgICAgICAgICAgICAgICAgIG9wdGlvbnMucHVzaChgJHtvcHRpb25UaXRsZX06Tm9gKTtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICBpZiAocmVxdWlyZWQpIHtcbiAgICAgICAgICAgICAgICAgICAgdW5zYXRpc2ZpZWRSZXF1aXJlZEZpZWxkcy5wdXNoKHZhbHVlKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIGxldCBwcm9kdWN0VmFyaWFudCA9IHVuc2F0aXNmaWVkUmVxdWlyZWRGaWVsZHMubGVuZ3RoID09PSAwID8gb3B0aW9ucy5zb3J0KCkuam9pbignLCAnKSA6ICd1bnNhdGlzZmllZCc7XG4gICAgICAgIGNvbnN0IHZpZXcgPSAkKCcucHJvZHVjdFZpZXcnKTtcblxuICAgICAgICBpZiAocHJvZHVjdFZhcmlhbnQpIHtcbiAgICAgICAgICAgIHByb2R1Y3RWYXJpYW50ID0gcHJvZHVjdFZhcmlhbnQgPT09ICd1bnNhdGlzZmllZCcgPyAnJyA6IHByb2R1Y3RWYXJpYW50O1xuICAgICAgICAgICAgaWYgKHZpZXcuYXR0cignZGF0YS1ldmVudC10eXBlJykpIHtcbiAgICAgICAgICAgICAgICB2aWV3LmF0dHIoJ2RhdGEtcHJvZHVjdC12YXJpYW50JywgcHJvZHVjdFZhcmlhbnQpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICBjb25zdCBwcm9kdWN0TmFtZSA9IHZpZXcuZmluZCgnLnByb2R1Y3RWaWV3LXRpdGxlJylbMF0uaW5uZXJUZXh0LnJlcGxhY2UoL1wiL2csICdcXFxcJCYnKTtcbiAgICAgICAgICAgICAgICBjb25zdCBjYXJkID0gJChgW2RhdGEtbmFtZT1cIiR7cHJvZHVjdE5hbWV9XCJdYCk7XG4gICAgICAgICAgICAgICAgY2FyZC5hdHRyKCdkYXRhLXByb2R1Y3QtdmFyaWFudCcsIHByb2R1Y3RWYXJpYW50KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIGJpbmRSZW5ld2luZ0RhdGFQbGFuVmlzaWJpbGl0eSgkcHJvZHVjdE9wdGlvbnNFbGVtZW50KSB7XG4gICAgICAgICRwcm9kdWN0T3B0aW9uc0VsZW1lbnQub2ZmKCdjaGFuZ2UucmVuZXdpbmdEYXRhUGxhbicsICdbbmFtZT1cImF0dHJpYnV0ZVsxMzMwM11cIl0nKTtcbiAgICAgICAgJHByb2R1Y3RPcHRpb25zRWxlbWVudC5vbignY2hhbmdlLnJlbmV3aW5nRGF0YVBsYW4nLCAnW25hbWU9XCJhdHRyaWJ1dGVbMTMzMDNdXCJdJywgKCkgPT4ge1xuICAgICAgICAgICAgdGhpcy50b2dnbGVSZW5ld2luZ0RhdGFQbGFuRmllbGRzKCRwcm9kdWN0T3B0aW9uc0VsZW1lbnQpO1xuICAgICAgICB9KTtcblxuICAgICAgICB0aGlzLnRvZ2dsZVJlbmV3aW5nRGF0YVBsYW5GaWVsZHMoJHByb2R1Y3RPcHRpb25zRWxlbWVudCk7XG4gICAgfVxuXG4gICAgdG9nZ2xlUmVuZXdpbmdEYXRhUGxhbkZpZWxkcygkcHJvZHVjdE9wdGlvbnNFbGVtZW50KSB7XG4gICAgICAgIGlmICghJHByb2R1Y3RPcHRpb25zRWxlbWVudCB8fCAkcHJvZHVjdE9wdGlvbnNFbGVtZW50Lmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgJHJlbmV3aW5nUmFkaW8gPSAkcHJvZHVjdE9wdGlvbnNFbGVtZW50XG4gICAgICAgICAgICAuZmluZCgnW25hbWU9XCJhdHRyaWJ1dGVbMTMzMDNdXCJdW3ZhbHVlPVwiMTY5OFwiXScpXG4gICAgICAgICAgICAuZmlyc3QoKTtcblxuICAgICAgICBpZiAoJHJlbmV3aW5nUmFkaW8ubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBzaG91bGRIaWRlRmllbGRzID0gJHJlbmV3aW5nUmFkaW8uaXMoJzpjaGVja2VkJyk7XG4gICAgICAgIGNvbnN0IGZpZWxkSWRzID0gWzEzMzA0LCAxMzMwNSwgMTMzMDZdO1xuXG4gICAgICAgIGZpZWxkSWRzLmZvckVhY2goZmllbGRJZCA9PiB7XG4gICAgICAgICAgICBjb25zdCAkZmllbGQgPSAkcHJvZHVjdE9wdGlvbnNFbGVtZW50LmZpbmQoYFtkYXRhLXByb2R1Y3QtYXR0cmlidXRlLWlkPVwiJHtmaWVsZElkfVwiXWApLmZpcnN0KCk7XG4gICAgICAgICAgICBpZiAoJGZpZWxkLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgaWYgKHNob3VsZEhpZGVGaWVsZHMpIHtcbiAgICAgICAgICAgICAgICB0aGlzLmRpc2FibGVIaWRkZW5Nb2RpZmllckZpZWxkKCRmaWVsZCk7XG4gICAgICAgICAgICAgICAgJGZpZWxkLmNzcygnZGlzcGxheScsICdub25lJykuYXR0cignYXJpYS1oaWRkZW4nLCAndHJ1ZScpLnJlbW92ZUNsYXNzKCdmb3JtLWZpZWxkLS1lcnJvcicpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgICB0aGlzLmVuYWJsZVNob3duTW9kaWZpZXJGaWVsZCgkZmllbGQpO1xuICAgICAgICAgICAgICAgICRmaWVsZC5jc3MoJ2Rpc3BsYXknLCAnJykuYXR0cignYXJpYS1oaWRkZW4nLCAnZmFsc2UnKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgZGlzYWJsZUhpZGRlbk1vZGlmaWVyRmllbGQoJGZpZWxkKSB7XG4gICAgICAgICRmaWVsZC5maW5kKCdpbnB1dDpub3QoW3R5cGU9XCJoaWRkZW5cIl0pLCBzZWxlY3QsIHRleHRhcmVhJykuZWFjaCgoX2ksIGVsKSA9PiB7XG4gICAgICAgICAgICBjb25zdCAkZWwgPSAkKGVsKTtcblxuICAgICAgICAgICAgaWYgKCEkZWwuaXMoJ1tkYXRhLW9yaWdpbmFsLXJlcXVpcmVkXScpKSB7XG4gICAgICAgICAgICAgICAgJGVsLmF0dHIoJ2RhdGEtb3JpZ2luYWwtcmVxdWlyZWQnLCAkZWwucHJvcCgncmVxdWlyZWQnKSA/ICd0cnVlJyA6ICdmYWxzZScpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAkZWwucHJvcCgncmVxdWlyZWQnLCBmYWxzZSkucmVtb3ZlQXR0cigncmVxdWlyZWQnKTtcblxuICAgICAgICAgICAgaWYgKCRlbC5pcygnOmNoZWNrYm94LCA6cmFkaW8nKSkge1xuICAgICAgICAgICAgICAgICRlbC5wcm9wKCdjaGVja2VkJywgZmFsc2UpO1xuICAgICAgICAgICAgfSBlbHNlIGlmICgkZWwuaXMoJ3NlbGVjdCcpKSB7XG4gICAgICAgICAgICAgICAgJGVsLnByb3AoJ3NlbGVjdGVkSW5kZXgnLCAwKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgJGVsLnZhbCgnJyk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGVuYWJsZVNob3duTW9kaWZpZXJGaWVsZCgkZmllbGQpIHtcbiAgICAgICAgJGZpZWxkLmZpbmQoJ2lucHV0Om5vdChbdHlwZT1cImhpZGRlblwiXSksIHNlbGVjdCwgdGV4dGFyZWEnKS5lYWNoKChfaSwgZWwpID0+IHtcbiAgICAgICAgICAgIGNvbnN0ICRlbCA9ICQoZWwpO1xuICAgICAgICAgICAgY29uc3Qgd2FzUmVxdWlyZWQgPSAkZWwuYXR0cignZGF0YS1vcmlnaW5hbC1yZXF1aXJlZCcpID09PSAndHJ1ZSc7XG5cbiAgICAgICAgICAgICRlbC5wcm9wKCdyZXF1aXJlZCcsIHdhc1JlcXVpcmVkKTtcbiAgICAgICAgICAgIGlmICh3YXNSZXF1aXJlZCkge1xuICAgICAgICAgICAgICAgICRlbC5hdHRyKCdyZXF1aXJlZCcsICcnKTtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgICAgJGVsLnJlbW92ZUF0dHIoJ3JlcXVpcmVkJyk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIENoZWNrcyBpZiB0aGUgY3VycmVudCB3aW5kb3cgaXMgYmVpbmcgcnVuIGluc2lkZSBhbiBpZnJhbWVcbiAgICAgKiBAcmV0dXJucyB7Ym9vbGVhbn1cbiAgICAgKi9cbiAgICBpc1J1bm5pbmdJbklmcmFtZSgpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgIHJldHVybiB3aW5kb3cuc2VsZiAhPT0gd2luZG93LnRvcDtcbiAgICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICAvKipcbiAgICAgKlxuICAgICAqIEhhbmRsZSBwcm9kdWN0IG9wdGlvbnMgY2hhbmdlc1xuICAgICAqXG4gICAgICovXG4gICAgcHJvZHVjdE9wdGlvbnNDaGFuZ2VkKGV2ZW50KSB7XG4gICAgICAgIGNvbnN0ICRjaGFuZ2VkT3B0aW9uID0gJChldmVudC50YXJnZXQpO1xuICAgICAgICBjb25zdCAkZm9ybSA9ICRjaGFuZ2VkT3B0aW9uLnBhcmVudHMoJ2Zvcm0nKTtcbiAgICAgICAgY29uc3QgcHJvZHVjdElkID0gJCgnW25hbWU9XCJwcm9kdWN0X2lkXCJdJywgJGZvcm0pLnZhbCgpO1xuXG4gICAgICAgIC8vIERvIG5vdCB0cmlnZ2VyIGFuIGFqYXggcmVxdWVzdCBpZiBpdCdzIGEgZmlsZSBvciBpZiB0aGUgYnJvd3NlciBkb2Vzbid0IHN1cHBvcnQgRm9ybURhdGFcbiAgICAgICAgaWYgKCRjaGFuZ2VkT3B0aW9uLmF0dHIoJ3R5cGUnKSA9PT0gJ2ZpbGUnIHx8IHdpbmRvdy5Gb3JtRGF0YSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICB1dGlscy5hcGkucHJvZHVjdEF0dHJpYnV0ZXMub3B0aW9uQ2hhbmdlKHByb2R1Y3RJZCwgJGZvcm0uc2VyaWFsaXplKCksICdwcm9kdWN0cy9idWxrLWRpc2NvdW50LXJhdGVzJywgKGVyciwgcmVzcG9uc2UpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IHByb2R1Y3RBdHRyaWJ1dGVzRGF0YSA9IHJlc3BvbnNlLmRhdGEgfHwge307XG4gICAgICAgICAgICBjb25zdCBwcm9kdWN0QXR0cmlidXRlc0NvbnRlbnQgPSByZXNwb25zZS5jb250ZW50IHx8IHt9O1xuICAgICAgICAgICAgdGhpcy51cGRhdGVQcm9kdWN0QXR0cmlidXRlcyhwcm9kdWN0QXR0cmlidXRlc0RhdGEpO1xuICAgICAgICAgICAgdGhpcy51cGRhdGVWaWV3KHByb2R1Y3RBdHRyaWJ1dGVzRGF0YSwgcHJvZHVjdEF0dHJpYnV0ZXNDb250ZW50KTtcbiAgICAgICAgICAgIHRoaXMudG9nZ2xlUmVuZXdpbmdEYXRhUGxhbkZpZWxkcygkZm9ybS5maW5kKCdbZGF0YS1wcm9kdWN0LW9wdGlvbi1jaGFuZ2VdJykpO1xuICAgICAgICAgICAgdGhpcy51cGRhdGVQcm9kdWN0RGV0YWlsc0RhdGEoKTtcbiAgICAgICAgICAgIGJhbm5lclV0aWxzLmRpc3BhdGNoUHJvZHVjdEJhbm5lckV2ZW50KHByb2R1Y3RBdHRyaWJ1dGVzRGF0YSk7XG5cbiAgICAgICAgICAgIGlmICghdGhpcy5jaGVja0lzUXVpY2tWaWV3Q2hpbGQoJGZvcm0pKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgJGNvbnRleHQgPSAkZm9ybS5wYXJlbnRzKCcucHJvZHVjdFZpZXcnKS5maW5kKCcucHJvZHVjdFZpZXctaW5mbycpO1xuICAgICAgICAgICAgICAgIG1vZGFsRmFjdG9yeSgnW2RhdGEtcmV2ZWFsXScsIHsgJGNvbnRleHQgfSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGRvY3VtZW50LmRpc3BhdGNoRXZlbnQobmV3IEN1c3RvbUV2ZW50KCdvblByb2R1Y3RPcHRpb25zQ2hhbmdlZCcsIHtcbiAgICAgICAgICAgICAgICBidWJibGVzOiB0cnVlLFxuICAgICAgICAgICAgICAgIGRldGFpbDoge1xuICAgICAgICAgICAgICAgICAgICBjb250ZW50OiBwcm9kdWN0QXR0cmlidXRlc0RhdGEsXG4gICAgICAgICAgICAgICAgICAgIGRhdGE6IHByb2R1Y3RBdHRyaWJ1dGVzQ29udGVudCxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfSkpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKiBpZiB0aGlzIHNldHRpbmcgaXMgZW5hYmxlZCBpbiBQYWdlIEJ1aWxkZXJcbiAgICAgKiBzaG93IG5hbWUgZm9yIHN3YXRjaCBvcHRpb25cbiAgICAgKi9cbiAgICBzaG93U3dhdGNoTmFtZU9uT3B0aW9uKCRzd2F0Y2gsICRzd2F0Y2hHcm91cCkge1xuICAgICAgICBjb25zdCBzd2F0Y2hOYW1lID0gJHN3YXRjaC5hdHRyKCdhcmlhLWxhYmVsJyk7XG4gICAgICAgIGNvbnN0IGFjdGl2ZVN3YXRjaEdyb3VwSWQgPSAkc3dhdGNoR3JvdXAuYXR0cignYXJpYS1sYWJlbGxlZGJ5Jyk7XG4gICAgICAgIGNvbnN0ICRzd2F0Y2hPcHRpb25NZXNzYWdlID0gJChgIyR7YWN0aXZlU3dhdGNoR3JvdXBJZH0gfiAuc3dhdGNoLW9wdGlvbi1tZXNzYWdlYCk7XG5cbiAgICAgICAgJCgnW2RhdGEtb3B0aW9uLXZhbHVlXScsICRzd2F0Y2hHcm91cCkudGV4dChzd2F0Y2hOYW1lKTtcbiAgICAgICAgJHN3YXRjaE9wdGlvbk1lc3NhZ2UudGV4dChgJHt0aGlzLnN3YXRjaEluaXRNZXNzYWdlU3RvcmFnZVthY3RpdmVTd2F0Y2hHcm91cElkXX0gJHtzd2F0Y2hOYW1lfWApO1xuICAgICAgICB0aGlzLnNldExpdmVSZWdpb25BdHRyaWJ1dGVzKCRzd2F0Y2hPcHRpb25NZXNzYWdlLCAnc3RhdHVzJywgJ2Fzc2VydGl2ZScpO1xuICAgIH1cblxuICAgIHNldExpdmVSZWdpb25BdHRyaWJ1dGVzKCRlbGVtZW50LCByb2xlVHlwZSwgYXJpYUxpdmVTdGF0dXMpIHtcbiAgICAgICAgJGVsZW1lbnQuYXR0cih7XG4gICAgICAgICAgICByb2xlOiByb2xlVHlwZSxcbiAgICAgICAgICAgICdhcmlhLWxpdmUnOiBhcmlhTGl2ZVN0YXR1cyxcbiAgICAgICAgfSk7XG4gICAgfVxuXG4gICAgY2hlY2tJc1F1aWNrVmlld0NoaWxkKCRlbGVtZW50KSB7XG4gICAgICAgIHJldHVybiAhISRlbGVtZW50LnBhcmVudHMoJy5xdWlja1ZpZXcnKS5sZW5ndGg7XG4gICAgfVxuXG4gICAgc2hvd1Byb2R1Y3RJbWFnZShpbWFnZSkge1xuICAgICAgICBpZiAoaXNQbGFpbk9iamVjdChpbWFnZSkpIHtcbiAgICAgICAgICAgIGNvbnN0IHpvb21JbWFnZVVybCA9IHV0aWxzLnRvb2xzLmltYWdlU3Jjc2V0LmdldFNyY3NldChcbiAgICAgICAgICAgICAgICBpbWFnZS5kYXRhLFxuICAgICAgICAgICAgICAgIHsgJzF4JzogdGhpcy5jb250ZXh0Lnpvb21TaXplIH0sXG4gICAgICAgICAgICAgICAgLypcbiAgICAgICAgICAgICAgICAgICAgU2hvdWxkIG1hdGNoIHpvb20gc2l6ZSB1c2VkIGZvciBkYXRhLXpvb20taW1hZ2UgaW5cbiAgICAgICAgICAgICAgICAgICAgY29tcG9uZW50cy9wcm9kdWN0cy9wcm9kdWN0LXZpZXcuaHRtbFxuXG4gICAgICAgICAgICAgICAgICAgIE5vdGUgdGhhdCB0aGlzIHdpbGwgb25seSBiZSB1c2VkIGFzIGEgZmFsbGJhY2sgaW1hZ2UgZm9yIGJyb3dzZXJzIHRoYXQgZG8gbm90IHN1cHBvcnQgc3Jjc2V0XG5cbiAgICAgICAgICAgICAgICAgICAgQWxzbyBub3RlIHRoYXQgZ2V0U3Jjc2V0IHJldHVybnMgYSBzaW1wbGUgc3JjIHN0cmluZyB3aGVuIGV4YWN0bHkgb25lIHNpemUgaXMgcHJvdmlkZWRcbiAgICAgICAgICAgICAgICAqL1xuICAgICAgICAgICAgKTtcblxuICAgICAgICAgICAgY29uc3QgbWFpbkltYWdlVXJsID0gdXRpbHMudG9vbHMuaW1hZ2VTcmNzZXQuZ2V0U3Jjc2V0KFxuICAgICAgICAgICAgICAgIGltYWdlLmRhdGEsXG4gICAgICAgICAgICAgICAgeyAnMXgnOiB0aGlzLmNvbnRleHQucHJvZHVjdFNpemUgfSxcbiAgICAgICAgICAgICAgICAvKlxuICAgICAgICAgICAgICAgICAgICBTaG91bGQgbWF0Y2ggZmFsbGJhY2sgaW1hZ2Ugc2l6ZSB1c2VkIGZvciB0aGUgbWFpbiBwcm9kdWN0IGltYWdlIGluXG4gICAgICAgICAgICAgICAgICAgIGNvbXBvbmVudHMvcHJvZHVjdHMvcHJvZHVjdC12aWV3Lmh0bWxcblxuICAgICAgICAgICAgICAgICAgICBOb3RlIHRoYXQgdGhpcyB3aWxsIG9ubHkgYmUgdXNlZCBhcyBhIGZhbGxiYWNrIGltYWdlIGZvciBicm93c2VycyB0aGF0IGRvIG5vdCBzdXBwb3J0IHNyY3NldFxuXG4gICAgICAgICAgICAgICAgICAgIEFsc28gbm90ZSB0aGF0IGdldFNyY3NldCByZXR1cm5zIGEgc2ltcGxlIHNyYyBzdHJpbmcgd2hlbiBleGFjdGx5IG9uZSBzaXplIGlzIHByb3ZpZGVkXG4gICAgICAgICAgICAgICAgKi9cbiAgICAgICAgICAgICk7XG5cbiAgICAgICAgICAgIGNvbnN0IG1haW5JbWFnZVNyY3NldCA9IHV0aWxzLnRvb2xzLmltYWdlU3Jjc2V0LmdldFNyY3NldChpbWFnZS5kYXRhKTtcblxuICAgICAgICAgICAgdGhpcy5pbWFnZUdhbGxlcnkuc2V0QWx0ZXJuYXRlSW1hZ2Uoe1xuICAgICAgICAgICAgICAgIG1haW5JbWFnZVVybCxcbiAgICAgICAgICAgICAgICB6b29tSW1hZ2VVcmwsXG4gICAgICAgICAgICAgICAgbWFpbkltYWdlU3Jjc2V0LFxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLmltYWdlR2FsbGVyeS5yZXN0b3JlSW1hZ2UoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqXG4gICAgICogSGFuZGxlIGFjdGlvbiB3aGVuIHRoZSBzaG9wcGVyIGNsaWNrcyBvbiArIC8gLSBmb3IgcXVhbnRpdHlcbiAgICAgKlxuICAgICAqL1xuICAgIGxpc3RlblF1YW50aXR5Q2hhbmdlKCkge1xuICAgICAgICB0aGlzLiRzY29wZS5vbignY2xpY2snLCAnW2RhdGEtcXVhbnRpdHktY2hhbmdlXSBidXR0b24nLCBldmVudCA9PiB7XG4gICAgICAgICAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgICAgY29uc3QgJHRhcmdldCA9ICQoZXZlbnQuY3VycmVudFRhcmdldCk7XG4gICAgICAgICAgICBjb25zdCB2aWV3TW9kZWwgPSB0aGlzLmdldFZpZXdNb2RlbCh0aGlzLiRzY29wZSk7XG4gICAgICAgICAgICBjb25zdCAkaW5wdXQgPSB2aWV3TW9kZWwucXVhbnRpdHkuJGlucHV0O1xuICAgICAgICAgICAgY29uc3QgcXVhbnRpdHlNaW4gPSBwYXJzZUludCgkaW5wdXQuZGF0YSgncXVhbnRpdHlNaW4nKSwgMTApO1xuICAgICAgICAgICAgY29uc3QgcXVhbnRpdHlNYXggPSBwYXJzZUludCgkaW5wdXQuZGF0YSgncXVhbnRpdHlNYXgnKSwgMTApO1xuXG4gICAgICAgICAgICBsZXQgcXR5ID0gZm9ybXMubnVtYmVyc09ubHkoJGlucHV0LnZhbCgpKSA/IHBhcnNlSW50KCRpbnB1dC52YWwoKSwgMTApIDogcXVhbnRpdHlNaW47XG4gICAgICAgICAgICAvLyBJZiBhY3Rpb24gaXMgaW5jcmVtZW50aW5nXG4gICAgICAgICAgICBpZiAoJHRhcmdldC5kYXRhKCdhY3Rpb24nKSA9PT0gJ2luYycpIHtcbiAgICAgICAgICAgICAgICBxdHkgPSBmb3Jtcy52YWxpZGF0ZUluY3JlYXNlQWdhaW5zdE1heEJvdW5kYXJ5KHF0eSwgcXVhbnRpdHlNYXgpO1xuICAgICAgICAgICAgfSBlbHNlIGlmIChxdHkgPiAxKSB7XG4gICAgICAgICAgICAgICAgcXR5ID0gZm9ybXMudmFsaWRhdGVEZWNyZWFzZUFnYWluc3RNaW5Cb3VuZGFyeShxdHksIHF1YW50aXR5TWluKTtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgLy8gdXBkYXRlIGhpZGRlbiBpbnB1dFxuICAgICAgICAgICAgdmlld01vZGVsLnF1YW50aXR5LiRpbnB1dC52YWwocXR5KTtcbiAgICAgICAgICAgIC8vIHVwZGF0ZSB0ZXh0XG4gICAgICAgICAgICB2aWV3TW9kZWwucXVhbnRpdHkuJHRleHQudGV4dChxdHkpO1xuICAgICAgICAgICAgLy8gcGVyZm9ybSB2YWxpZGF0aW9uIGFmdGVyIHVwZGF0aW5nIHByb2R1Y3QgcXVhbnRpdHlcbiAgICAgICAgICAgIHRoaXMuYWRkVG9DYXJ0VmFsaWRhdG9yLnBlcmZvcm1DaGVjaygpO1xuXG4gICAgICAgICAgICB0aGlzLnVwZGF0ZVByb2R1Y3REZXRhaWxzRGF0YSgpO1xuICAgICAgICB9KTtcblxuICAgICAgICAvLyBQcmV2ZW50IHRyaWdnZXJpbmcgcXVhbnRpdHkgY2hhbmdlIHdoZW4gcHJlc3NpbmcgZW50ZXJcbiAgICAgICAgdGhpcy4kc2NvcGUub24oJ2tleXByZXNzJywgJy5mb3JtLWlucHV0LS1pbmNyZW1lbnRUb3RhbCcsIGV2ZW50ID0+IHtcbiAgICAgICAgICAgIC8vIElmIHRoZSBicm93c2VyIHN1cHBvcnRzIGV2ZW50LndoaWNoLCB0aGVuIHVzZSBldmVudC53aGljaCwgb3RoZXJ3aXNlIHVzZSBldmVudC5rZXlDb2RlXG4gICAgICAgICAgICBjb25zdCB4ID0gZXZlbnQud2hpY2ggfHwgZXZlbnQua2V5Q29kZTtcbiAgICAgICAgICAgIGlmICh4ID09PSAxMykge1xuICAgICAgICAgICAgICAgIC8vIFByZXZlbnQgZGVmYXVsdFxuICAgICAgICAgICAgICAgIGV2ZW50LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMuJHNjb3BlLm9uKCdrZXl1cCcsICcuZm9ybS1pbnB1dC0taW5jcmVtZW50VG90YWwnLCAoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLnVwZGF0ZVByb2R1Y3REZXRhaWxzRGF0YSgpO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICAvKipcbiAgICAgKlxuICAgICAqIEFkZCBhIHByb2R1Y3QgdG8gY2FydFxuICAgICAqXG4gICAgICovXG4gICAgYWRkUHJvZHVjdFRvQ2FydChldmVudCwgZm9ybSkge1xuICAgICAgICBjb25zdCAkYWRkVG9DYXJ0QnRuID0gJCgnI2Zvcm0tYWN0aW9uLWFkZFRvQ2FydCcsICQoZXZlbnQudGFyZ2V0KSk7XG4gICAgICAgIGNvbnN0IG9yaWdpbmFsQnRuVmFsID0gJGFkZFRvQ2FydEJ0bi52YWwoKTtcbiAgICAgICAgY29uc3Qgd2FpdE1lc3NhZ2UgPSAkYWRkVG9DYXJ0QnRuLmRhdGEoJ3dhaXRNZXNzYWdlJyk7XG5cbiAgICAgICAgLy8gRG8gbm90IGRvIEFKQVggaWYgYnJvd3NlciBkb2Vzbid0IHN1cHBvcnQgRm9ybURhdGFcbiAgICAgICAgaWYgKHdpbmRvdy5Gb3JtRGF0YSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICAvLyBQcmV2ZW50IGRlZmF1bHRcbiAgICAgICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcblxuICAgICAgICAkYWRkVG9DYXJ0QnRuXG4gICAgICAgICAgICAudmFsKHdhaXRNZXNzYWdlKVxuICAgICAgICAgICAgLnByb3AoJ2Rpc2FibGVkJywgdHJ1ZSk7XG5cbiAgICAgICAgdGhpcy4kb3ZlcmxheS5zaG93KCk7XG5cbiAgICAgICAgLy8gQWRkIGl0ZW0gdG8gY2FydFxuICAgICAgICB1dGlscy5hcGkuY2FydC5pdGVtQWRkKG5vcm1hbGl6ZUZvcm1EYXRhKG5ldyBGb3JtRGF0YShmb3JtKSksIChlcnIsIHJlc3BvbnNlKSA9PiB7XG4gICAgICAgICAgICBjdXJyZW5jeVNlbGVjdG9yKHJlc3BvbnNlLmRhdGEuY2FydF9pZCk7XG4gICAgICAgICAgICBjb25zdCBlcnJvck1lc3NhZ2UgPSBlcnIgfHwgcmVzcG9uc2UuZGF0YS5lcnJvcjtcblxuICAgICAgICAgICAgJGFkZFRvQ2FydEJ0blxuICAgICAgICAgICAgICAgIC52YWwob3JpZ2luYWxCdG5WYWwpXG4gICAgICAgICAgICAgICAgLnByb3AoJ2Rpc2FibGVkJywgZmFsc2UpO1xuXG4gICAgICAgICAgICB0aGlzLiRvdmVybGF5LmhpZGUoKTtcblxuICAgICAgICAgICAgLy8gR3VhcmQgc3RhdGVtZW50XG4gICAgICAgICAgICBpZiAoZXJyb3JNZXNzYWdlKSB7XG4gICAgICAgICAgICAgICAgLy8gU3RyaXAgdGhlIEhUTUwgZnJvbSB0aGUgZXJyb3IgbWVzc2FnZVxuICAgICAgICAgICAgICAgIGNvbnN0IHRtcCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ0RJVicpO1xuICAgICAgICAgICAgICAgIHRtcC5pbm5lckhUTUwgPSBlcnJvck1lc3NhZ2U7XG5cbiAgICAgICAgICAgICAgICBpZiAoIXRoaXMuY2hlY2tJc1F1aWNrVmlld0NoaWxkKCRhZGRUb0NhcnRCdG4pKSB7XG4gICAgICAgICAgICAgICAgICAgIGFsZXJ0TW9kYWwoKS4kcHJlTW9kYWxGb2N1c2VkRWwgPSAkYWRkVG9DYXJ0QnRuO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIHJldHVybiBzaG93QWxlcnRNb2RhbCh0bXAudGV4dENvbnRlbnQgfHwgdG1wLmlubmVyVGV4dCk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIC8vIE9wZW4gcHJldmlldyBtb2RhbCBhbmQgdXBkYXRlIGNvbnRlbnRcbiAgICAgICAgICAgIGlmICh0aGlzLnByZXZpZXdNb2RhbCkge1xuICAgICAgICAgICAgICAgIHRoaXMucHJldmlld01vZGFsLm9wZW4oKTtcblxuICAgICAgICAgICAgICAgIGlmICh3aW5kb3cuQXBwbGVQYXlTZXNzaW9uKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMucHJldmlld01vZGFsLiRtb2RhbC5hZGRDbGFzcygnYXBwbGUtcGF5LXN1cHBvcnRlZCcpO1xuICAgICAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgICAgIGlmICghdGhpcy5jaGVja0lzUXVpY2tWaWV3Q2hpbGQoJGFkZFRvQ2FydEJ0bikpIHtcbiAgICAgICAgICAgICAgICAgICAgdGhpcy5wcmV2aWV3TW9kYWwuJHByZU1vZGFsRm9jdXNlZEVsID0gJGFkZFRvQ2FydEJ0bjtcbiAgICAgICAgICAgICAgICB9XG5cbiAgICAgICAgICAgICAgICB0aGlzLnVwZGF0ZUNhcnRDb250ZW50KHRoaXMucHJldmlld01vZGFsLCByZXNwb25zZS5kYXRhLmNhcnRfaXRlbS5pZCk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRoaXMuJG92ZXJsYXkuc2hvdygpO1xuICAgICAgICAgICAgICAgIC8vIGlmIG5vIG1vZGFsLCByZWRpcmVjdCB0byB0aGUgY2FydCBwYWdlXG4gICAgICAgICAgICAgICAgdGhpcy5yZWRpcmVjdFRvKHJlc3BvbnNlLmRhdGEuY2FydF9pdGVtLmNhcnRfdXJsIHx8IHRoaXMuY29udGV4dC51cmxzLmNhcnQpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9KTtcblxuICAgICAgICB0aGlzLnNldExpdmVSZWdpb25BdHRyaWJ1dGVzKCRhZGRUb0NhcnRCdG4ubmV4dCgpLCAnc3RhdHVzJywgJ3BvbGl0ZScpO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEdldCBjYXJ0IGNvbnRlbnRzXG4gICAgICpcbiAgICAgKiBAcGFyYW0ge1N0cmluZ30gY2FydEl0ZW1JZFxuICAgICAqIEBwYXJhbSB7RnVuY3Rpb259IG9uQ29tcGxldGVcbiAgICAgKi9cbiAgICBnZXRDYXJ0Q29udGVudChjYXJ0SXRlbUlkLCBvbkNvbXBsZXRlKSB7XG4gICAgICAgIGNvbnN0IG9wdGlvbnMgPSB7XG4gICAgICAgICAgICB0ZW1wbGF0ZTogJ2NhcnQvcHJldmlldycsXG4gICAgICAgICAgICBwYXJhbXM6IHtcbiAgICAgICAgICAgICAgICBzdWdnZXN0OiBjYXJ0SXRlbUlkLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGNvbmZpZzoge1xuICAgICAgICAgICAgICAgIGNhcnQ6IHtcbiAgICAgICAgICAgICAgICAgICAgc3VnZ2VzdGlvbnM6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGxpbWl0OiA0LFxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB9LFxuICAgICAgICB9O1xuXG4gICAgICAgIHV0aWxzLmFwaS5jYXJ0LmdldENvbnRlbnQob3B0aW9ucywgb25Db21wbGV0ZSk7XG4gICAgfVxuXG4gICAgLyoqXG4gICAgICogUmVkaXJlY3QgdG8gdXJsXG4gICAgICpcbiAgICAgKiBAcGFyYW0ge1N0cmluZ30gdXJsXG4gICAgICovXG4gICAgcmVkaXJlY3RUbyh1cmwpIHtcbiAgICAgICAgaWYgKHRoaXMuaXNSdW5uaW5nSW5JZnJhbWUoKSAmJiAhd2luZG93LmlmcmFtZVNkaykge1xuICAgICAgICAgICAgd2luZG93LnRvcC5sb2NhdGlvbiA9IHVybDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHdpbmRvdy5sb2NhdGlvbiA9IHVybDtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC8qKlxuICAgICAqIFVwZGF0ZSBjYXJ0IGNvbnRlbnRcbiAgICAgKlxuICAgICAqIEBwYXJhbSB7TW9kYWx9IG1vZGFsXG4gICAgICogQHBhcmFtIHtTdHJpbmd9IGNhcnRJdGVtSWRcbiAgICAgKiBAcGFyYW0ge0Z1bmN0aW9ufSBvbkNvbXBsZXRlXG4gICAgICovXG4gICAgdXBkYXRlQ2FydENvbnRlbnQobW9kYWwsIGNhcnRJdGVtSWQsIG9uQ29tcGxldGUpIHtcbiAgICAgICAgdGhpcy5nZXRDYXJ0Q29udGVudChjYXJ0SXRlbUlkLCAoZXJyLCByZXNwb25zZSkgPT4ge1xuICAgICAgICAgICAgaWYgKGVycikge1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgbW9kYWwudXBkYXRlQ29udGVudChyZXNwb25zZSk7XG5cbiAgICAgICAgICAgIC8vIFVwZGF0ZSBjYXJ0IGNvdW50ZXJcbiAgICAgICAgICAgIGNvbnN0ICRib2R5ID0gJCgnYm9keScpO1xuICAgICAgICAgICAgY29uc3QgJGNhcnRRdWFudGl0eSA9ICQoJ1tkYXRhLWNhcnQtcXVhbnRpdHldJywgbW9kYWwuJGNvbnRlbnQpO1xuICAgICAgICAgICAgY29uc3QgJGNhcnRDb3VudGVyID0gJCgnLm5hdlVzZXItYWN0aW9uIC5jYXJ0LWNvdW50Jyk7XG4gICAgICAgICAgICBjb25zdCBxdWFudGl0eSA9ICRjYXJ0UXVhbnRpdHkuZGF0YSgnY2FydFF1YW50aXR5JykgfHwgMDtcbiAgICAgICAgICAgIGNvbnN0ICRwcm9tb3Rpb25CYW5uZXIgPSAkKCdbZGF0YS1wcm9tb3Rpb24tYmFubmVyXScpO1xuICAgICAgICAgICAgY29uc3QgJGJhY2tUb1Nob3BwcGluZ0J0biA9ICQoJy5wcmV2aWV3Q2FydENoZWNrb3V0ID4gW2RhdGEtcmV2ZWFsLWNsb3NlXScpO1xuICAgICAgICAgICAgY29uc3QgJG1vZGFsQ2xvc2VCdG4gPSAkKCcjcHJldmlld01vZGFsID4gLm1vZGFsLWNsb3NlJyk7XG4gICAgICAgICAgICBjb25zdCBiYW5uZXJVcGRhdGVIYW5kbGVyID0gKCkgPT4ge1xuICAgICAgICAgICAgICAgIGNvbnN0ICRwcm9kdWN0Q29udGFpbmVyID0gJCgnI21haW4tY29udGVudCA+IC5jb250YWluZXInKTtcblxuICAgICAgICAgICAgICAgICRwcm9kdWN0Q29udGFpbmVyLmFwcGVuZCgnPGRpdiBjbGFzcz1cImxvYWRpbmdPdmVybGF5IHBkcC11cGRhdGVcIj48L2Rpdj4nKTtcbiAgICAgICAgICAgICAgICAkKCcubG9hZGluZ092ZXJsYXkucGRwLXVwZGF0ZScsICRwcm9kdWN0Q29udGFpbmVyKS5zaG93KCk7XG4gICAgICAgICAgICAgICAgd2luZG93LmxvY2F0aW9uLnJlbG9hZCgpO1xuICAgICAgICAgICAgfTtcblxuICAgICAgICAgICAgJGNhcnRDb3VudGVyLmFkZENsYXNzKCdjYXJ0LWNvdW50LS1wb3NpdGl2ZScpO1xuICAgICAgICAgICAgJGJvZHkudHJpZ2dlcignY2FydC1xdWFudGl0eS11cGRhdGUnLCBxdWFudGl0eSk7XG5cbiAgICAgICAgICAgIGlmIChvbkNvbXBsZXRlKSB7XG4gICAgICAgICAgICAgICAgb25Db21wbGV0ZShyZXNwb25zZSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmICgkcHJvbW90aW9uQmFubmVyLmxlbmd0aCAmJiAkYmFja1RvU2hvcHBwaW5nQnRuLmxlbmd0aCkge1xuICAgICAgICAgICAgICAgICRiYWNrVG9TaG9wcHBpbmdCdG4ub24oJ2NsaWNrJywgYmFubmVyVXBkYXRlSGFuZGxlcik7XG4gICAgICAgICAgICAgICAgJG1vZGFsQ2xvc2VCdG4ub24oJ2NsaWNrJywgYmFubmVyVXBkYXRlSGFuZGxlcik7XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIC8qKlxuICAgICAqIEhpZGUgb3IgbWFyayBhcyB1bmF2YWlsYWJsZSBvdXQgb2Ygc3RvY2sgYXR0cmlidXRlcyBpZiBlbmFibGVkXG4gICAgICogQHBhcmFtICB7T2JqZWN0fSBkYXRhIFByb2R1Y3QgYXR0cmlidXRlIGRhdGFcbiAgICAgKi9cbiAgICB1cGRhdGVQcm9kdWN0QXR0cmlidXRlcyhkYXRhKSB7XG4gICAgICAgIHN1cGVyLnVwZGF0ZVByb2R1Y3RBdHRyaWJ1dGVzKGRhdGEpO1xuICAgICAgICB0aGlzLnNob3dQcm9kdWN0SW1hZ2UoZGF0YS5pbWFnZSk7XG4gICAgfVxuXG4gICAgdXBkYXRlUHJvZHVjdERldGFpbHNEYXRhKCkge1xuICAgICAgICBjb25zdCAkZm9ybSA9ICQoJ2Zvcm1bZGF0YS1jYXJ0LWl0ZW0tYWRkXScpO1xuICAgICAgICBjb25zdCBmb3JtRGF0YUl0ZW1zID0gJGZvcm0uc2VyaWFsaXplQXJyYXkoKTtcblxuICAgICAgICBjb25zdCBwcm9kdWN0RGV0YWlscyA9IHt9O1xuXG4gICAgICAgIGZvciAoY29uc3QgZm9ybURhdGFJdGVtIG9mIGZvcm1EYXRhSXRlbXMpIHtcbiAgICAgICAgICAgIGNvbnN0IHsgbmFtZSwgdmFsdWUgfSA9IGZvcm1EYXRhSXRlbTtcblxuICAgICAgICAgICAgaWYgKG5hbWUgPT09ICdwcm9kdWN0X2lkJykge1xuICAgICAgICAgICAgICAgIHByb2R1Y3REZXRhaWxzLnByb2R1Y3RJZCA9IE51bWJlcih2YWx1ZSk7XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGlmIChuYW1lID09PSAncXR5W10nKSB7XG4gICAgICAgICAgICAgICAgcHJvZHVjdERldGFpbHMucXVhbnRpdHkgPSBOdW1iZXIodmFsdWUpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAobmFtZS5tYXRjaCgvYXR0cmlidXRlLykpIHtcbiAgICAgICAgICAgICAgICBjb25zdCBwcm9kdWN0T3B0aW9uID0ge1xuICAgICAgICAgICAgICAgICAgICBvcHRpb25JZDogTnVtYmVyKG5hbWUubWF0Y2goL1xcZCsvZylbMF0pLFxuICAgICAgICAgICAgICAgICAgICBvcHRpb25WYWx1ZTogdmFsdWUsXG4gICAgICAgICAgICAgICAgfTtcblxuICAgICAgICAgICAgICAgIHByb2R1Y3REZXRhaWxzLm9wdGlvblNlbGVjdGlvbnMgPSBwcm9kdWN0RGV0YWlscz8ub3B0aW9uU2VsZWN0aW9uc1xuICAgICAgICAgICAgICAgICAgICA/IFsuLi5wcm9kdWN0RGV0YWlscy5vcHRpb25TZWxlY3Rpb25zLCBwcm9kdWN0T3B0aW9uXVxuICAgICAgICAgICAgICAgICAgICA6IFtwcm9kdWN0T3B0aW9uXTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGRvY3VtZW50LmRpc3BhdGNoRXZlbnQobmV3IEN1c3RvbUV2ZW50KCdvblByb2R1Y3RVcGRhdGUnLCB7XG4gICAgICAgICAgICBidWJibGVzOiB0cnVlLFxuICAgICAgICAgICAgZGV0YWlsOiB7IHByb2R1Y3REZXRhaWxzIH0sXG4gICAgICAgIH0pKTtcbiAgICB9XG5cbiAgICB1cGRhdGVEYXRlU2VsZWN0b3IoKSB7XG4gICAgICAgIHRoaXMuJHNjb3BlLmVhY2goKGksIHNjb3BlKSA9PiB7XG4gICAgICAgICAgICBmdW5jdGlvbiB1cGRhdGVEYXlzKGRhdGVPcHRpb24pIHtcbiAgICAgICAgICAgICAgICBjb25zdCBtb250aFNlbGVjdG9yID0gZGF0ZU9wdGlvbi5xdWVyeVNlbGVjdG9yKCdzZWxlY3RbbmFtZSQ9XCJbbW9udGhdXCJdJyk7XG4gICAgICAgICAgICAgICAgY29uc3QgZGF5U2VsZWN0b3IgPSBkYXRlT3B0aW9uLnF1ZXJ5U2VsZWN0b3IoJ3NlbGVjdFtuYW1lJD1cIltkYXldXCJdJyk7XG4gICAgICAgICAgICAgICAgY29uc3QgeWVhclNlbGVjdG9yID0gZGF0ZU9wdGlvbi5xdWVyeVNlbGVjdG9yKCdzZWxlY3RbbmFtZSQ9XCJbeWVhcl1cIl0nKTtcbiAgICAgICAgICAgICAgICBjb25zdCBtb250aCA9IHBhcnNlSW50KG1vbnRoU2VsZWN0b3IudmFsdWUsIDEwKTtcbiAgICAgICAgICAgICAgICBjb25zdCB5ZWFyID0gcGFyc2VJbnQoeWVhclNlbGVjdG9yLnZhbHVlLCAxMCk7XG4gICAgICAgICAgICAgICAgbGV0IGRheXNJbk1vbnRoO1xuXG4gICAgICAgICAgICAgICAgaWYgKCFOdW1iZXIuaXNOYU4obW9udGgpICYmICFOdW1iZXIuaXNOYU4oeWVhcikpIHtcbiAgICAgICAgICAgICAgICAgICAgc3dpdGNoIChtb250aCkge1xuICAgICAgICAgICAgICAgICAgICBjYXNlIDI6XG4gICAgICAgICAgICAgICAgICAgICAgICBkYXlzSW5Nb250aCA9ICgoeWVhciAlIDQgPT09IDAgJiYgeWVhciAlIDEwMCAhPT0gMCkgfHwgeWVhciAlIDQwMCA9PT0gMCkgPyAyOSA6IDI4O1xuICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgICAgIGNhc2UgNDogY2FzZSA2OiBjYXNlIDk6IGNhc2UgMTE6XG4gICAgICAgICAgICAgICAgICAgICAgICBkYXlzSW5Nb250aCA9IDMwO1xuICAgICAgICAgICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICAgICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgICAgICAgICAgICAgICBkYXlzSW5Nb250aCA9IDMxO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAgICAgZm9yIChsZXQgZGF5ID0gMjk7IGRheSA8PSAzMTsgZGF5KyspIHtcbiAgICAgICAgICAgICAgICAgICAgY29uc3Qgb3B0aW9uID0gZGF5U2VsZWN0b3IucXVlcnlTZWxlY3Rvcihgb3B0aW9uW3ZhbHVlPVwiJHtkYXl9XCJdYCk7XG4gICAgICAgICAgICAgICAgICAgIGlmIChkYXkgPD0gZGF5c0luTW9udGggJiYgIW9wdGlvbikge1xuICAgICAgICAgICAgICAgICAgICAgICAgZGF5U2VsZWN0b3Iub3B0aW9ucy5hZGQobmV3IE9wdGlvbihkYXksIGRheSkpO1xuICAgICAgICAgICAgICAgICAgICB9IGVsc2UgaWYgKGRheSA+IGRheXNJbk1vbnRoICYmIG9wdGlvbikge1xuICAgICAgICAgICAgICAgICAgICAgICAgb3B0aW9uLnJlbW92ZSgpO1xuICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAkKHNjb3BlKS5vbignY2hhbmdlJywgKGUpID0+IHtcbiAgICAgICAgICAgICAgICBjb25zdCBkYXRlT3B0aW9uID0gZS50YXJnZXQgJiYgZS50YXJnZXQuY2xvc2VzdCAmJiBlLnRhcmdldC5jbG9zZXN0KCdbZGF0YS1wcm9kdWN0LWF0dHJpYnV0ZT1kYXRlXScpO1xuICAgICAgICAgICAgICAgIGlmIChkYXRlT3B0aW9uKSB7XG4gICAgICAgICAgICAgICAgICAgIHVwZGF0ZURheXMoZGF0ZU9wdGlvbik7XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfSk7XG5cbiAgICAgICAgICAgIHNjb3BlLnF1ZXJ5U2VsZWN0b3JBbGwoJ1tkYXRhLXByb2R1Y3QtYXR0cmlidXRlPWRhdGVdJykuZm9yRWFjaCgoZGF0ZU9wdGlvbikgPT4ge1xuICAgICAgICAgICAgICAgIHVwZGF0ZURheXMoZGF0ZU9wdGlvbik7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfSk7XG4gICAgfVxufVxuIiwiLyoqXG4gKiBUaGlzIGZ1bmN0aW9uIHJlbW92ZXMgYW55IGVtcHR5IHN0cmluZyB2YWx1ZXMgZnJvbSB0aGUgZm9ybURhdGFcbiAqIEBwYXJhbSBmb3JtRGF0YTogRm9ybURhdGEgb2JqZWN0XG4gKiBAcmV0dXJucyBGb3JtRGF0YSBvYmplY3RcbiovXG5leHBvcnQgY29uc3QgZmlsdGVyRW1wdHlWYWx1ZXNGcm9tRm9ybSA9IGZvcm1EYXRhID0+IHtcbiAgICBjb25zdCByZXMgPSBuZXcgRm9ybURhdGEoKTtcblxuICAgIHRyeSB7XG4gICAgICAgIGZvciAoY29uc3QgW2tleSwgdmFsXSBvZiBmb3JtRGF0YSkge1xuICAgICAgICAgICAgaWYgKHZhbCAhPT0gJycpIHtcbiAgICAgICAgICAgICAgICByZXMuYXBwZW5kKGtleSwgdmFsKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgY29uc29sZS5sb2coZSk7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tY29uc29sZVxuICAgIH1cblxuICAgIHJldHVybiByZXM7XG59O1xuXG4vKipcbiAqIGh0dHBzOi8vc3RhY2tvdmVyZmxvdy5jb20vcXVlc3Rpb25zLzQ5NjcyOTkyL2FqYXgtcmVxdWVzdC1mYWlscy13aGVuLXNlbmRpbmctZm9ybWRhdGEtaW5jbHVkaW5nLWVtcHR5LWZpbGUtaW5wdXQtaW4tc2FmYXJpXG4gKiBTYWZhcmkgYnJvd3NlciB3aXRoIGpxdWVyeSAzLjMuMSBoYXMgYW4gaXNzdWUgdXBsb2FkaW5nIGVtcHR5IGZpbGUgcGFyYW1ldGVycy4gVGhpcyBmdW5jdGlvbiByZW1vdmVzIGFueSBlbXB0eSBmaWxlcyBmcm9tIHRoZSBmb3JtIHBhcmFtc1xuICogQHBhcmFtIGZvcm1EYXRhOiBGb3JtRGF0YSBvYmplY3RcbiAqIEByZXR1cm5zIEZvcm1EYXRhIG9iamVjdFxuICovXG5leHBvcnQgY29uc3QgZmlsdGVyRW1wdHlGaWxlc0Zyb21Gb3JtID0gZm9ybURhdGEgPT4ge1xuICAgIGNvbnN0IHJlcyA9IG5ldyBGb3JtRGF0YSgpO1xuXG4gICAgdHJ5IHtcbiAgICAgICAgZm9yIChjb25zdCBba2V5LCB2YWxdIG9mIGZvcm1EYXRhKSB7XG4gICAgICAgICAgICBpZiAoISh2YWwgaW5zdGFuY2VvZiBGaWxlKSB8fCB2YWwubmFtZSB8fCB2YWwuc2l6ZSkge1xuICAgICAgICAgICAgICAgIHJlcy5hcHBlbmQoa2V5LCB2YWwpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfSBjYXRjaCAoZSkge1xuICAgICAgICBjb25zb2xlLmVycm9yKGUpOyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLWNvbnNvbGVcbiAgICB9XG5cbiAgICByZXR1cm4gcmVzO1xufTtcblxuLyoqXG4gKiBUaGlzIGZ1bmN0aW9uIHJlbW92ZXMgZW1wdHkgc3RyaW5nIHZhbHVlcyBhbmQgZW1wdHkgZmlsZXMgZnJvbSB0aGUgZm9ybURhdGFcbiAqIEBwYXJhbSBmb3JtRGF0YTogRm9ybURhdGEgb2JqZWN0XG4gKiBAcmV0dXJucyBGb3JtRGF0YSBvYmplY3RcbiAqL1xuZXhwb3J0IGNvbnN0IG5vcm1hbGl6ZUZvcm1EYXRhID0gZm9ybURhdGEgPT4gZmlsdGVyRW1wdHlWYWx1ZXNGcm9tRm9ybShmaWx0ZXJFbXB0eUZpbGVzRnJvbUZvcm0oZm9ybURhdGEpKTtcbiIsImltcG9ydCB7IGlzQnJvd3NlcklFIH0gZnJvbSAnLi9pZS1oZWxwZXJzJztcblxuY29uc3QgYmFubmVyVXRpbHMgPSB7XG4gICAgZGlzcGF0Y2hQcm9kdWN0QmFubmVyRXZlbnQ6IChwcm9kdWN0QXR0cmlidXRlcykgPT4ge1xuICAgICAgICBpZiAoIXByb2R1Y3RBdHRyaWJ1dGVzLnByaWNlIHx8IGlzQnJvd3NlcklFKSByZXR1cm47XG5cbiAgICAgICAgbGV0IHByaWNlID0gMDtcblxuICAgICAgICBpZiAoIXByb2R1Y3RBdHRyaWJ1dGVzLnByaWNlLnByaWNlX3JhbmdlKSB7XG4gICAgICAgICAgICBpZiAocHJvZHVjdEF0dHJpYnV0ZXMucHJpY2Uud2l0aG91dF90YXgpIHtcbiAgICAgICAgICAgICAgICBwcmljZSA9IHByb2R1Y3RBdHRyaWJ1dGVzLnByaWNlLndpdGhvdXRfdGF4LnZhbHVlO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICBpZiAocHJvZHVjdEF0dHJpYnV0ZXMucHJpY2Uud2l0aF90YXgpIHtcbiAgICAgICAgICAgICAgICBwcmljZSA9IHByb2R1Y3RBdHRyaWJ1dGVzLnByaWNlLndpdGhfdGF4LnZhbHVlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgZXZ0ID0gbmV3IEN1c3RvbUV2ZW50KCdiaWdjb21tZXJjZS5wcm9kdWN0cHJpY2VjaGFuZ2UnLCB7XG4gICAgICAgICAgICBkZXRhaWw6IHtcbiAgICAgICAgICAgICAgICBhbW91bnQ6IHByaWNlLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgfSk7XG5cbiAgICAgICAgd2luZG93LmRpc3BhdGNoRXZlbnQoZXZ0KTtcbiAgICB9LFxufTtcblxuZXhwb3J0IGRlZmF1bHQgYmFubmVyVXRpbHM7XG4iLCJleHBvcnQgY29uc3QgaXNCcm93c2VySUUgPSAhIWRvY3VtZW50LmRvY3VtZW50TW9kZTtcblxuZXhwb3J0IGNvbnN0IGNvbnZlcnRJbnRvQXJyYXkgPSBjb2xsZWN0aW9uID0+IEFycmF5LnByb3RvdHlwZS5zbGljZS5jYWxsKGNvbGxlY3Rpb24pO1xuIiwiaW1wb3J0ICdlYXN5em9vbSc7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEltYWdlR2FsbGVyeSB7XG4gICAgY29uc3RydWN0b3IoJGdhbGxlcnkpIHtcbiAgICAgICAgdGhpcy4kbWFpbkltYWdlID0gJGdhbGxlcnkuZmluZCgnW2RhdGEtaW1hZ2UtZ2FsbGVyeS1tYWluXScpO1xuICAgICAgICB0aGlzLiRtYWluSW1hZ2VOZXN0ZWQgPSAkZ2FsbGVyeS5maW5kKCdbZGF0YS1tYWluLWltYWdlXScpO1xuICAgICAgICB0aGlzLiRzZWxlY3RhYmxlSW1hZ2VzID0gJGdhbGxlcnkuZmluZCgnW2RhdGEtaW1hZ2UtZ2FsbGVyeS1pdGVtXScpO1xuICAgICAgICB0aGlzLmN1cnJlbnRJbWFnZSA9IHt9O1xuICAgIH1cblxuICAgIGluaXQoKSB7XG4gICAgICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICAgICAgICB0aGlzLnNldEltYWdlWm9vbSgpO1xuICAgIH1cblxuICAgIHNldE1haW5JbWFnZShpbWdPYmopIHtcbiAgICAgICAgdGhpcy5jdXJyZW50SW1hZ2UgPSB7IC4uLmltZ09iaiB9O1xuXG4gICAgICAgIHRoaXMuc2V0QWN0aXZlVGh1bWIoKTtcbiAgICAgICAgdGhpcy5zd2FwTWFpbkltYWdlKCk7XG4gICAgfVxuXG4gICAgc2V0QWx0ZXJuYXRlSW1hZ2UoaW1nT2JqKSB7XG4gICAgICAgIGlmICghdGhpcy5zYXZlZEltYWdlKSB7XG4gICAgICAgICAgICB0aGlzLnNhdmVkSW1hZ2UgPSB7XG4gICAgICAgICAgICAgICAgbWFpbkltYWdlVXJsOiB0aGlzLiRtYWluSW1hZ2UuZmluZCgnaW1nJykuYXR0cignc3JjJyksXG4gICAgICAgICAgICAgICAgem9vbUltYWdlVXJsOiB0aGlzLiRtYWluSW1hZ2UuYXR0cignZGF0YS16b29tLWltYWdlJyksXG4gICAgICAgICAgICAgICAgbWFpbkltYWdlU3Jjc2V0OiB0aGlzLiRtYWluSW1hZ2UuZmluZCgnaW1nJykuYXR0cignc3Jjc2V0JyksXG4gICAgICAgICAgICAgICAgJHNlbGVjdGVkVGh1bWI6IHRoaXMuY3VycmVudEltYWdlLiRzZWxlY3RlZFRodW1iLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnNldE1haW5JbWFnZShpbWdPYmopO1xuICAgIH1cblxuICAgIHJlc3RvcmVJbWFnZSgpIHtcbiAgICAgICAgaWYgKHRoaXMuc2F2ZWRJbWFnZSkge1xuICAgICAgICAgICAgdGhpcy5zZXRNYWluSW1hZ2UodGhpcy5zYXZlZEltYWdlKTtcbiAgICAgICAgICAgIGRlbGV0ZSB0aGlzLnNhdmVkSW1hZ2U7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBzZWxlY3ROZXdJbWFnZShlKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgY29uc3QgJHRhcmdldCA9ICQoZS5jdXJyZW50VGFyZ2V0KTtcbiAgICAgICAgY29uc3QgaW1nT2JqID0ge1xuICAgICAgICAgICAgbWFpbkltYWdlVXJsOiAkdGFyZ2V0LmF0dHIoJ2RhdGEtaW1hZ2UtZ2FsbGVyeS1uZXctaW1hZ2UtdXJsJyksXG4gICAgICAgICAgICB6b29tSW1hZ2VVcmw6ICR0YXJnZXQuYXR0cignZGF0YS1pbWFnZS1nYWxsZXJ5LXpvb20taW1hZ2UtdXJsJyksXG4gICAgICAgICAgICBtYWluSW1hZ2VTcmNzZXQ6ICR0YXJnZXQuYXR0cignZGF0YS1pbWFnZS1nYWxsZXJ5LW5ldy1pbWFnZS1zcmNzZXQnKSxcbiAgICAgICAgICAgICRzZWxlY3RlZFRodW1iOiAkdGFyZ2V0LFxuICAgICAgICAgICAgbWFpbkltYWdlQWx0OiAkdGFyZ2V0LmNoaWxkcmVuKCkuZmlyc3QoKS5hdHRyKCdhbHQnKSxcbiAgICAgICAgfTtcbiAgICAgICAgdGhpcy5zZXRNYWluSW1hZ2UoaW1nT2JqKTtcbiAgICB9XG5cbiAgICBzZXRBY3RpdmVUaHVtYigpIHtcbiAgICAgICAgdGhpcy4kc2VsZWN0YWJsZUltYWdlcy5yZW1vdmVDbGFzcygnaXMtYWN0aXZlJyk7XG4gICAgICAgIGlmICh0aGlzLmN1cnJlbnRJbWFnZS4kc2VsZWN0ZWRUaHVtYikge1xuICAgICAgICAgICAgdGhpcy5jdXJyZW50SW1hZ2UuJHNlbGVjdGVkVGh1bWIuYWRkQ2xhc3MoJ2lzLWFjdGl2ZScpO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgc3dhcE1haW5JbWFnZSgpIHtcbiAgICAgICAgY29uc3QgaXNCcm93c2VySUUgPSBuYXZpZ2F0b3IudXNlckFnZW50LmluY2x1ZGVzKCdUcmlkZW50Jyk7XG5cbiAgICAgICAgdGhpcy5lYXN5em9vbS5kYXRhKCdlYXN5Wm9vbScpLnN3YXAoXG4gICAgICAgICAgICB0aGlzLmN1cnJlbnRJbWFnZS5tYWluSW1hZ2VVcmwsXG4gICAgICAgICAgICB0aGlzLmN1cnJlbnRJbWFnZS56b29tSW1hZ2VVcmwsXG4gICAgICAgICAgICB0aGlzLmN1cnJlbnRJbWFnZS5tYWluSW1hZ2VTcmNzZXQsXG4gICAgICAgICk7XG5cbiAgICAgICAgdGhpcy4kbWFpbkltYWdlLmF0dHIoe1xuICAgICAgICAgICAgJ2RhdGEtem9vbS1pbWFnZSc6IHRoaXMuY3VycmVudEltYWdlLnpvb21JbWFnZVVybCxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuJG1haW5JbWFnZU5lc3RlZC5hdHRyKHtcbiAgICAgICAgICAgIGFsdDogdGhpcy5jdXJyZW50SW1hZ2UubWFpbkltYWdlQWx0LFxuICAgICAgICAgICAgdGl0bGU6IHRoaXMuY3VycmVudEltYWdlLm1haW5JbWFnZUFsdCxcbiAgICAgICAgfSk7XG5cbiAgICAgICAgaWYgKGlzQnJvd3NlcklFKSB7XG4gICAgICAgICAgICBjb25zdCBmYWxsYmFja1N0eWxlc0lFID0ge1xuICAgICAgICAgICAgICAgICdiYWNrZ3JvdW5kLWltYWdlJzogYHVybCgke3RoaXMuY3VycmVudEltYWdlLm1haW5JbWFnZVVybH0pYCxcbiAgICAgICAgICAgICAgICAnYmFja2dyb3VuZC1wb3NpdGlvbic6ICdjZW50ZXInLFxuICAgICAgICAgICAgICAgICdiYWNrZ3JvdW5kLXJlcGVhdCc6ICduby1yZXBlYXQnLFxuICAgICAgICAgICAgICAgICdiYWNrZ3JvdW5kLW9yaWdpbic6ICdjb250ZW50LWJveCcsXG4gICAgICAgICAgICAgICAgJ2JhY2tncm91bmQtc2l6ZSc6ICdjb250YWluJyxcbiAgICAgICAgICAgIH07XG5cbiAgICAgICAgICAgIHRoaXMuJG1haW5JbWFnZU5lc3RlZC5jc3MoZmFsbGJhY2tTdHlsZXNJRSk7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBjaGVja0ltYWdlKCkge1xuICAgICAgICBjb25zdCAkaW1hZ2VDb250YWluZXIgPSAkKCcucHJvZHVjdFZpZXctaW1hZ2UnKTtcbiAgICAgICAgY29uc3QgY29udGFpbmVySGVpZ2h0ID0gJGltYWdlQ29udGFpbmVyLmhlaWdodCgpO1xuICAgICAgICBjb25zdCBjb250YWluZXJXaWR0aCA9ICRpbWFnZUNvbnRhaW5lci53aWR0aCgpO1xuXG4gICAgICAgIGNvbnN0ICRpbWFnZSA9IHRoaXMuZWFzeXpvb20uZGF0YSgnZWFzeVpvb20nKS4kem9vbTtcbiAgICAgICAgY29uc3QgaGVpZ2h0ID0gJGltYWdlLmhlaWdodCgpO1xuICAgICAgICBjb25zdCB3aWR0aCA9ICRpbWFnZS53aWR0aCgpO1xuXG4gICAgICAgIGlmIChoZWlnaHQgPCBjb250YWluZXJIZWlnaHQgfHwgd2lkdGggPCBjb250YWluZXJXaWR0aCkge1xuICAgICAgICAgICAgdGhpcy5lYXN5em9vbS5kYXRhKCdlYXN5Wm9vbScpLmhpZGUoKTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIHNldEltYWdlWm9vbSgpIHtcbiAgICAgICAgdGhpcy5lYXN5em9vbSA9IHRoaXMuJG1haW5JbWFnZS5lYXN5Wm9vbSh7XG4gICAgICAgICAgICBvblNob3c6ICgpID0+IHRoaXMuY2hlY2tJbWFnZSgpLFxuICAgICAgICAgICAgZXJyb3JOb3RpY2U6ICcnLFxuICAgICAgICAgICAgbG9hZGluZ05vdGljZTogJycsXG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIGJpbmRFdmVudHMoKSB7XG4gICAgICAgIHRoaXMuJHNlbGVjdGFibGVJbWFnZXMub24oJ2NsaWNrJywgdGhpcy5zZWxlY3ROZXdJbWFnZS5iaW5kKHRoaXMpKTtcbiAgICB9XG59XG4iXSwibmFtZXMiOlsiZSIsInQiLCJyIiwiU3ltYm9sIiwibiIsIml0ZXJhdG9yIiwibyIsInRvU3RyaW5nVGFnIiwiaSIsImMiLCJwcm90b3R5cGUiLCJHZW5lcmF0b3IiLCJ1IiwiT2JqZWN0IiwiY3JlYXRlIiwiX3JlZ2VuZXJhdG9yRGVmaW5lMiIsImYiLCJwIiwieSIsIkciLCJ2IiwiYSIsImQiLCJiaW5kIiwibGVuZ3RoIiwibCIsIlR5cGVFcnJvciIsImNhbGwiLCJkb25lIiwidmFsdWUiLCJHZW5lcmF0b3JGdW5jdGlvbiIsIkdlbmVyYXRvckZ1bmN0aW9uUHJvdG90eXBlIiwiZ2V0UHJvdG90eXBlT2YiLCJzZXRQcm90b3R5cGVPZiIsIl9fcHJvdG9fXyIsImRpc3BsYXlOYW1lIiwiX3JlZ2VuZXJhdG9yIiwidyIsIm0iLCJkZWZpbmVQcm9wZXJ0eSIsIl9yZWdlbmVyYXRvckRlZmluZSIsIl9pbnZva2UiLCJlbnVtZXJhYmxlIiwiY29uZmlndXJhYmxlIiwid3JpdGFibGUiLCJhc3luY0dlbmVyYXRvclN0ZXAiLCJQcm9taXNlIiwicmVzb2x2ZSIsInRoZW4iLCJfYXN5bmNUb0dlbmVyYXRvciIsImFyZ3VtZW50cyIsImFwcGx5IiwiX25leHQiLCJfdGhyb3ciLCJfaW5oZXJpdHNMb29zZSIsImNvbnN0cnVjdG9yIiwiX3NldFByb3RvdHlwZU9mIiwibXVzdGFjaGUiLCJjcmVhdGVGb2N1c1RyYXAiLCJ0b29scyIsIkNvcm5lcnN0b25lSW1hZ2VHYWxsZXJ5IiwiREVGQVVMVF9TVEVQIiwiSW1hZ2VHYWxsZXJ5TW9kYWwiLCJpbWFnZUdhbGxlcnkiLCIkZ2FsbGVyeSIsIm1vZGFsVGVtcGxhdGUiLCIkYm9keSIsIiQiLCJjcmVhdGVNb2RhbCIsIl9wcm90byIsImJpbmRFdmVudHMiLCJfdGhpcyIsImZpbmQiLCJvZmYiLCJvbiIsImV2ZW50IiwicHJldmVudERlZmF1bHQiLCIkYSIsImN1cnJlbnRUYXJnZXQiLCJpbWFnZVVybCIsImRhdGEiLCJpbWFnZVNyY3NldCIsInpvb21JbWFnZVVybCIsInZpZGVvSWQiLCJzdGVwIiwiY2xvc2VzdCIsIk51bWJlciIsInNwbGl0Iiwib3Blbk1vZGFsIiwiJGdhbGxlcnlNb2RhbCIsImNsb3NlTW9kYWwiLCJrZXkiLCJpcyIsInRhcmdldCIsInNldE1haW5JbWFnZSIsInNldE1haW5WaWRlbyIsInRvdGFsU3RlcCIsInNldE1haW4zNjAiLCJwcmV2aW91czM2MFN0ZXAiLCJuZXh0MzYwU3RlcCIsInBsYXkzNjAiLCJwYXVzZTM2MCIsImRlc3Ryb3lNb2RhbCIsInJlbW92ZSIsIl8kbWFpbkltYWdlTGluayRnZXQiLCIkbWFpbkltYWdlTGluayIsIiRtYWluSW1hZ2UiLCJjbG9uZSIsInJlbW92ZUF0dHIiLCJhdHRyIiwibWFpbkltYWdlTGlua0VsZW1lbnQiLCJnZXQiLCJvdXRlckhUTUwiLCJuYW1lIiwidGV4dCIsInZpZGVvc0xhYmVsIiwiaW1hZ2VzMzYwTGFiZWwiLCJpbWFnZXNMYWJlbCIsInZpZGVvcyIsIm1hcCIsImxpIiwiXyQkZmluZCRjbG9uZSRnZXQiLCJsaW5rRWxlbWVudCIsImltYWdlczM2MCIsIl8kZWwkZ2V0IiwiJGVsIiwiaW1hZ2VzIiwiZmlsdGVyIiwiXyRhJGdldCIsInJlbmRlciIsImhpZGUiLCJhcHBlbmRUbyIsImluaXRJbWFnZVpvb20iLCJmb2N1c1RyYXAiLCJlc2NhcGVEZWFjdGl2YXRlcyIsInJldHVybkZvY3VzT25EZWFjdGl2YXRlIiwiYWxsb3dPdXRzaWRlQ2xpY2siLCJfdGhpczIiLCIkbGFzdEFjdGl2ZUVsZW1lbnQiLCJkb2N1bWVudCIsImFjdGl2ZUVsZW1lbnQiLCJhZGRDbGFzcyIsIiRtYWluSW1nIiwic2hvdyIsInJlbW92ZUNsYXNzIiwiYWN0aXZhdGUiLCJzZXRUaW1lb3V0IiwidHJpZ2dlciIsIl90aGlzMyIsImhpZGVNYWluVmlkZW8iLCJoaWRlMzYwVUkiLCJkZWFjdGl2YXRlIiwibWFpbkltYWdlVXJsIiwibWFpbkltYWdlU3Jjc2V0Iiwic2hvd01haW5JbWFnZSIsInNldEFjdGl2ZVRodW1iIiwic3dhcE1haW5JbWFnZSIsImhpZGVNYWluSW1hZ2UiLCJfaSIsIiRpbWFnZUNvbnRhaW5lciIsImVhc3l6b29tIiwic3dhcCIsImlzQnJvd3NlcklFIiwibmF2aWdhdG9yIiwidXNlckFnZW50IiwiaW5jbHVkZXMiLCJmYWxsYmFja1N0eWxlc0lFIiwiY3NzIiwiY2hlY2tJbWFnZSIsImNvbnRhaW5lckhlaWdodCIsImhlaWdodCIsImNvbnRhaW5lcldpZHRoIiwid2lkdGgiLCIkaW1hZ2UiLCIkem9vbSIsIl90aGlzNCIsImVhc3lab29tIiwib25TaG93IiwiZXJyb3JOb3RpY2UiLCJsb2FkaW5nTm90aWNlIiwic2hvd01haW5WaWRlbyIsInNyYyIsInNob3czNjBVSSIsInN3YXBNYWluMzYwIiwic2V0MzYwQ3VycmVudFN0ZXAiLCJjdXJyZW50U3RlcCIsInRvdGFsIiwiX3RoaXM1IiwiY2xlYXJJbnRlcnZhbCIsImludGVydmFsMzYwIiwic2V0SW50ZXJ2YWwiLCJDYXJkSW1hZ2VHYWxsZXJ5TW9kYWwiLCJfSW1hZ2VHYWxsZXJ5TW9kYWwyIiwiJHNjb3BlIiwiX3RlbXAiLCJfdGhpczYiLCJfcmVmIiwicHJvZHVjdElkIiwiZ3JhcGhRTFRva2VuIiwiem9vbVNpemUiLCJwcm9kdWN0U2l6ZSIsInRodW1iU2l6ZSIsInR4dFZpZGVvc0xhYmVsIiwidHh0SW1hZ2VzMzYwTGFiZWwiLCJ0eHRJbWFnZXNMYWJlbCIsImxvYWRpbmdNb2RhbFRlbXBsYXRlIiwiX3Byb3RvMiIsIm9wZW5Mb2FkaW5nTW9kYWwiLCJfb3BlbkxvYWRpbmdNb2RhbCIsIl9jYWxsZWUiLCJfY29udGV4dCIsImxvYWRNb2RhbCIsIl9sb2FkTW9kYWwiLCJfY2FsbGVlMiIsIm1haW5JbWFnZSIsIl9jb250ZXh0MiIsImZldGNoUHJvZHVjdCIsImltYWdlIiwiaXNEZWZhdWx0IiwiZ2V0U3Jjc2V0IiwidXJsVGVtcGxhdGUiLCJ6b29tVXJsIiwidXJsIiwidGh1bWJuYWlsVXJsIiwiYWx0VGV4dCIsInZpZGVvIiwiVVJMIiwic2VhcmNoUGFyYW1zIiwiaHRtbCIsIl90ZW1wMiIsIl90aGlzNyIsIl9yZWYyIiwiX3JlZjIkZmlyc3RWaWRlbyIsImZpcnN0VmlkZW8iLCJfcmVmMiRmaXJzdCIsImZpcnN0MzYwIiwiZmlyc3QiLCJfZmV0Y2hQcm9kdWN0IiwiX2NhbGxlZTMiLCJfdGhpcyR6b29tU2l6ZSRzcGxpdCQiLCJ6b29tV2lkdGgiLCJ6b29tSGVpZ2h0IiwiX3RoaXMkcHJvZHVjdFNpemUkc3BsIiwiaW1hZ2VXaWR0aCIsImltYWdlSGVpZ2h0IiwiX3RoaXMkdGh1bWJTaXplJHNwbGl0IiwidGh1bWJXaWR0aCIsInRodW1iSGVpZ2h0IiwicmVzcCIsIl9yZWYzIiwiX2NvbnRleHQzIiwiYWpheCIsIm1ldGhvZCIsIkpTT04iLCJzdHJpbmdpZnkiLCJxdWVyeSIsInZhcmlhYmxlcyIsImhlYWRlcnMiLCJBdXRob3JpemF0aW9uIiwieGhyRmllbGRzIiwid2l0aENyZWRlbnRpYWxzIiwic2l0ZSIsInByb2R1Y3QiLCJlZGdlcyIsIl9yZWY0Iiwibm9kZSIsIl9yZWY1IiwiY3VzdG9tRmllbGRzIiwiX3JlZjYiLCJfcmVmNyIsIkltYWdlR2FsbGVyeSIsIl9Db3JuZXJzdG9uZUltYWdlR2FsbCIsIl90aGlzOCIsImltYWdlR2FsbGVyeU1vZGFsIiwiX3Byb3RvMyIsImRlZmF1bHQiLCJfZGVmaW5lUHJvcGVydGllcyIsIl90b1Byb3BlcnR5S2V5IiwiX2NyZWF0ZUNsYXNzIiwiX3RvUHJpbWl0aXZlIiwidG9QcmltaXRpdmUiLCJTdHJpbmciLCJ1dGlscyIsIkNvcm5lcnN0b25lUHJvZHVjdERldGFpbHMiLCJhbGVydE1vZGFsIiwic2hvd0FsZXJ0TW9kYWwiLCJNb2RhbEV2ZW50cyIsImZpeEZvcm1FbGVtZW50VW5pcXVlSWRzIiwiY3VycmVuY3lGb3JtYXQiLCJTYWxlQ291bnRkb3duIiwiREVCVUdfTE9HIiwibm9ybWFsaXplT3B0aW9uU3RyaW5nIiwicyIsInJlcGxhY2UiLCJ0b0xvd2VyQ2FzZSIsImVxdWFsT3B0aW9uU3RyaW5nIiwiYiIsImFyZUFycmF5c0VxdWFsVW5vcmRlcmVkIiwiYXJyMSIsImFycjIiLCJfYXJyMSIsInNsaWNlIiwic29ydCIsIl9hcnIyIiwiZXZlcnkiLCJpbmRleCIsImNhY2hlZFNldHRpbmdzIiwiaGFuZGxlUHJvbWlzZXNXaXRoTGltaXQiLCJfeCIsIl94MiIsIl9oYW5kbGVQcm9taXNlc1dpdGhMaW1pdCIsIl9jYWxsZWU5IiwicHJvbWlzZXMiLCJsaW1pdCIsInJlc3VsdHMiLCJleGVjdXRpbmciLCJfbG9vcCIsIl9pdGVyYXRvciIsIl9zdGVwIiwiX2NvbnRleHQwIiwicHJvbWlzZSIsIl9jb250ZXh0OSIsInJlc3VsdCIsInNwbGljZSIsImluZGV4T2YiLCJwdXNoIiwicmFjZSIsIl9jcmVhdGVGb3JPZkl0ZXJhdG9ySGVscGVyTG9vc2UiLCJfcmVnZW5lcmF0b3JWYWx1ZXMiLCJhbGwiLCJQcm9kdWN0RGV0YWlscyIsIl9Db3JuZXJzdG9uZVByb2R1Y3REZSIsIl9sZW4iLCJhcmdzIiwiQXJyYXkiLCJfa2V5IiwiY29uY2F0IiwibW9kaWZpZXJzTW9kYWxPdmVybGF5VGVtcGxhdGUiLCJtb2RpZmllcnNNb2RhbFRlbXBsYXRlIiwib3B0aW9uVG9vbHRpcFRlbXBsYXRlIiwib3B0aW9uVmFsdWVUb29sdGlwVGVtcGxhdGUiLCJvcHRpb25WYWx1ZVRvb2x0aXBIZWFkaW5nVGVtcGxhdGUiLCJvcHRpb25QcmljZVRlbXBsYXRlIiwib3B0aW9uUHJpY2VQbGFpblRlbXBsYXRlIiwic3VidG90YWxUZW1wbGF0ZSIsInN1bW1hcnlUZW1wbGF0ZSIsInNob3dQcmljZUZyZWUiLCJzaG93UHJpY2VaZXJvIiwiYWRkVG9DYXJ0V3JhcHBlclNlbGVjdG9yIiwiZmV0Y2hPcHRpb25QcmljZUNhY2hlIiwiY29uc29sZSIsImxvZyIsIl9jb25zb2xlIiwiJGZvcm0iLCIkY2hvb3NlT3B0aW9uc0J0biIsInZhbCIsInJlZnJlc2hQcm9kdWN0TWV0YWRhdGEiLCJlbmFibGVNb2RpZmllcnNNb2RhbCIsImNyZWF0ZU1vZGlmaWVyc01vZGFsIiwiYmluZFByb2R1Y3RFZGl0RXZlbnRzIiwiYmluZFN0aWNreUFkZFRvQ2FydEV2ZW50cyIsImJpbmRNb2RhbERlc3Ryb3kiLCJpbml0T3B0aW9uU3RlcHBlciIsInN5bmNQcm9kdWN0Q2FyZFF0eSIsImluaXRTYWxlQ291bnRkb3duIiwiYmluZFJlbmV3aW5nRGF0YVBsYW5WaXNpYmlsaXR5IiwicmVuZGVySW5saW5lT3B0aW9uVG9vbHRpcHMiLCJyZW5kZXJTcGVjVG9vbHRpcHMiLCJpbml0SW5saW5lT3B0aW9uUHJpY2VIaW50cyIsInBhcnNlTWV0YWRhdGEiLCJzZWxlY3RvciIsInBhcnNlIiwicHJvZHVjdE9wdGlvbnMiLCJnZXRWaWV3TW9kZWwiLCJfQ29ybmVyc3RvbmVQcm9kdWN0RGUyIiwiX2xlbjIiLCJfa2V5MiIsIm1vZGVsIiwiJHVwZGF0ZVByb2R1Y3RXcmFwcGVyIiwidXBkYXRlRGVmYXVsdEF0dHJpYnV0ZXNGb3JPT1MiLCIkYnRuIiwicHVyY2hhc2FibGUiLCJpbnN0b2NrIiwicHJvcCIsImFkZFByb2R1Y3RUb0NhcnQiLCJmb3JtIiwiZWRpdFByb2R1Y3RJbkNhcnQiLCJlZGl0UHJvZHVjdFRvQ2FydCIsIl9lZGl0UHJvZHVjdFRvQ2FydCIsIiRzYXZlQnRuIiwib3JpZ2luYWxCdG5WYWwiLCJ3YWl0TWVzc2FnZSIsImZvcm1EYXRhIiwic3VjY2VzcyIsImZhaWx1cmUiLCJpdGVtSWQiLCJuZXdRdHkiLCJfdCIsIndpbmRvdyIsIkZvcm1EYXRhIiwidW5kZWZpbmVkIiwiJG92ZXJsYXkiLCJzZXRMaXZlUmVnaW9uQXR0cmlidXRlcyIsIm5leHQiLCJyZXNwb25zZSIsImNvbnRleHQiLCJlZGl0UHJvZHVjdENhbGxiYWNrIiwiZXJyb3JUZXh0IiwidG1wIiwiY3JlYXRlRWxlbWVudCIsImlubmVySFRNTCIsImNoZWNrSXNRdWlja1ZpZXdDaGlsZCIsIiRwcmVNb2RhbEZvY3VzZWRFbCIsInRleHRDb250ZW50IiwiaW5uZXJUZXh0IiwiZWRpdFByb2R1Y3RRdWFudGl0eSIsInVwZGF0ZUNhcnRJdGVtUXVhbnRpdHkiLCJ0eXBlIiwiZ2V0QXR0cmlidXRlIiwicHJvY2Vzc0RhdGEiLCJjb250ZW50VHlwZSIsImZhaWwiLCJfeGhyIiwiX3N0YXR1cyIsImVycm9yIiwiX3gzIiwiX3g0IiwicmVqZWN0IiwiYXBpIiwiY2FydCIsIml0ZW1VcGRhdGUiLCJlcnIiLCJfcmVzcG9uc2UkZGF0YSIsInN0YXR1cyIsImVycm9ycyIsImpvaW4iLCJzdWJtaXRFdmVudCIsIkV2ZW50IiwiaGFuZGxlU3RpY2t5QWRkVG9DYXJ0Q2xpY2siLCIkYnV0dG9uIiwiJHN0aWNreVF0eSIsInNpYmxpbmdzIiwiJGZvcm1RdHkiLCJjaGVja1ZhbGlkaXR5IiwiaW52YWxpZEZpZWxkIiwicXVlcnlTZWxlY3RvciIsInNjcm9sbEludG9WaWV3IiwiYmVoYXZpb3IiLCJibG9jayIsImZvY3VzIiwicmVwb3J0VmFsaWRpdHkiLCJvbmUiLCJjbG9zZWQiLCJlYWNoIiwiZm9ybUZpZWxkRWwiLCIkZm9ybUZpZWxkIiwiJGRlYyIsIiRpbmMiLCIkY2hlY2siLCJpbml0IiwiJHJhZGlvcyIsIiRjaGVja2VkIiwiJGZpcnN0Iiwic2VsZWN0IiwiaW5jIiwiZXEiLCJub3QiLCJoYXNDbGFzcyIsIiR1bmNoZWNrIiwiJG5vbmUiLCJjYXJkUXR5IiwiJHF0eSIsInF0eSIsInR4dFNhbGVDb3VudGRvd25KU09OIiwiZW5kX2luIiwiY29uZmlndXJlIiwiYWRkIiwidG9nZ2xlUmVuZXdpbmdEYXRhUGxhbkZpZWxkcyIsIiRwcm9kdWN0T3B0aW9uc0VsIiwiJHJlbmV3aW5nUmFkaW8iLCJzaG91bGRIaWRlRmllbGRzIiwiZmllbGRJZHMiLCJmb3JFYWNoIiwiZmllbGRJZCIsIiRmaWVsZCIsImRpc2FibGVIaWRkZW5Nb2RpZmllckZpZWxkIiwiZW5hYmxlU2hvd25Nb2RpZmllckZpZWxkIiwiZWwiLCJvcmlnaW5hbFJlcXVpcmVkIiwidXBkYXRlVmlldyIsIl9Db3JuZXJzdG9uZVByb2R1Y3REZTMiLCJfbGVuMyIsIl9rZXkzIiwidXBkYXRlU2FsZVBlcmNlbnQiLCJ1cGRhdGVTaGlwcGluZ0NvdW50ZG93biIsIm1hbnVhbFVwZGF0ZU1vZGlmaWVyc1ZpZXciLCJ1cGRhdGVNb2RpZmllcnNWaWV3IiwiJG1vZGlmaWVyc01vZGFsT3B0aW9ucyIsIiRtb2RpZmllcnNNb2RhbFN1YnRvdGFsIiwic2hvd09wdGlvbklkcyIsInN0YWNrZWRTaG93T3B0aW9uSWRzIiwibm9uZVNhbGVzIiwiY3VzdG9tRmllbGROb25lU2FsZXMiLCJ0b29sdGlwcyIsImlkIiwib3B0aW9uIiwib3B0aW9uVG9vbHRpcHMiLCJyZXNvbHZlT3B0aW9uVG9vbHRpcHMiLCJzaG93T3B0aW9uVG9vbHRpcHMiLCJzaG93T3B0aW9uUHJpY2VzIiwidXBkYXRlTW9kaWZpZXJzU3VidG90YWwiLCJfZGF0YSRwcmljZSIsIl9kYXRhJHByaWNlNCIsIiRkaXYiLCIkc3BhbiIsInNhbGVQZXJjZW50IiwicHJpY2UiLCJ3aXRob3V0X3RheCIsIl9kYXRhJHByaWNlMiIsIl9kYXRhJHByaWNlMyIsInJycF93aXRob3V0X3RheCIsIk1hdGgiLCJyb3VuZCIsIm5vbl9zYWxlX3ByaWNlX3dpdGhvdXRfdGF4Iiwid2l0aF90YXgiLCJfZGF0YSRwcmljZTUiLCJfZGF0YSRwcmljZTYiLCJycnBfd2l0aF90YXgiLCJub25fc2FsZV9wcmljZV93aXRoX3RheCIsIiRzaGlwcGluZ0NvdW50ZG93biIsInVwZGF0ZUNhcnRDb250ZW50IiwiX0Nvcm5lcnN0b25lUHJvZHVjdERlNCIsImNsb3NlTW9kaWZpZXJzTW9kYWwiLCJwcmV2aWV3TW9kYWwiLCJfbGVuNCIsIl9rZXk0Iiwic2hvd1Byb2R1Y3RJbWFnZSIsIl9Db3JuZXJzdG9uZVByb2R1Y3REZTUiLCJfbGVuNSIsIl9rZXk1IiwiJG1vZGlmaWVyc01vZGFsSW1nIiwiX3RoaXMkaW1hZ2VHYWxsZXJ5JGN1IiwiY3VycmVudEltYWdlIiwiZm9ybWF0UHJpY2UiLCJwbHVzU3ltYm9sIiwiZGlzcGxheSIsImN1cnJlbmN5X3Rva2VuIiwiY3VycmVuY3kiLCJzeW1ib2wiLCJjdXJyZW5jeV9sb2NhdGlvbiIsInN5bWJvbFBsYWNlbWVudCIsImRlY2ltYWxfdG9rZW4iLCJkZWNpbWFsVG9rZW4iLCJkZWNpbWFsX3BsYWNlcyIsImRlY2ltYWxQbGFjZXMiLCJ0aG91c2FuZHNfdG9rZW4iLCJ0aG91c2FuZHNUb2tlbiIsImZvcm1hdHRlZCIsImZpbmRPcHRpb25WYWx1ZSIsIm9wdGlvbk5hbWUiLCJ2YWx1ZU5hbWUiLCJfaGlkZUlmT3B0aW9uJHZhbHVlcyIsImhpZGVJZk9wdGlvbiIsImRpc3BsYXlfbmFtZSIsInZhbHVlcyIsImxhYmVsIiwib3B0aW9uSWQiLCJ2YWx1ZUlkIiwiJGF0dHJpYnV0ZU1lc3NhZ2VXcmFwcGVyIiwiJGFkZFRvQ2FydFdyYXBwZXIiLCIkbW9kaWZpZXJzTW9kYWwiLCJ0eHRDb250aW51ZSIsInByb2R1Y3RUaXRsZSIsIiRtb2RpZmllcnNNb2RhbENvbXBsZXRlIiwiJG1vZGlmaWVyc01vZGFsQ2xvc2UiLCIkbW9kaWZpZXJzTW9kYWxDb250aW51ZSIsIiRtb2RpZmllcnNNb2RhbEJhY2siLCJhcHBlbmQiLCJnb0JhY2tTdGVwIiwiaW52YWxpZElucHV0cyIsInJlZHVjZSIsIl9pbnZhbGlkSW5wdXRzIiwidmFsaWRhdGVWYXJpYW50T3B0aW9ucyIsImluaXRNb2RpZmllcnNWaWV3Iiwib3Blbk1vZGlmaWVyc01vZGFsIiwiYmVmb3JlIiwiaWdub3JlQVBJQ2FsbCIsIl91cGRhdGVNb2RpZmllcnNWaWV3IiwiX3RoaXM5IiwiX3JlZjQkaWdub3JlQVBJQ2FsbCIsIiRtb2RpZmllcnNNb2RhbFN1bW1hcnkiLCIkbW9kaWZpZXJzTW9kYWxUaXRsZSIsIiRtb2RpZmllcnNNb2RhbEZvb3RlciIsImN1cnJlbnRPcHRpb25JZCIsImN1cnJlbnRHcm91cE5hbWUiLCJjdXJyZW50R3JvdXBPcHRpb25JZHMiLCJoaWRlT3B0aW9uSWRzIiwiaGlkZU9wdGlvblZhbHVlcyIsInRvb2x0aXBIZWFkaW5ncyIsIm9wdGlvblJlbmFtZXMiLCJfdGhpcyRwcm9kdWN0T3B0aW9ucyQiLCJ0aXRsZSIsImdyb3VwVG9vbHRpcCIsIiR0b29sdGlwIiwiZW1wdHkiLCJmcm9tIiwiZW50cmllcyIsInN0YXRlIiwiaGlkZU9wdGlvbiIsImdyb3VwTmFtZSIsImdyb3VwT3B0aW9uSWRzIiwiaXNOb25lUmFkaW9DaGVja2VkIiwiJGZpbGUiLCJpc0ZpbGVTaG93biIsIiRkYXRlIiwiaXNPcHRpb25hbERhdGVTaG93biIsInJlcXVpcmVkIiwiJHNlbGVjdCIsImlzT3B0aW9uYWxTZWxlY3RTaG93biIsIiR0ZXh0IiwiaXNPcHRpb25hbFRleHRTaG93biIsImZvcm1WYWx1ZSIsIkZpbGUiLCJjdXN0b21GaWVsZCIsImhpZGVJZk1hdGNoIiwiY3VzdG9tRmllbGRNYXRjaEhpZGVJZiIsImdyb3VwTWF0Y2giLCJjdXN0b21GaWVsZE1hdGNoR3JvdXAiLCJfT2JqZWN0JGFzc2lnbiIsInZhbHVlVG9vbHRpcEhlYWRpbmdzIiwiY3VzdG9tRmllbGRNYXRjaFRvb2x0aXBIZWFkaW5nIiwiYXNzaWduIiwibmV3TmFtZSIsImN1c3RvbUZpZWxkTWF0Y2hSZW5hbWUiLCJ2YWx1ZU5vblNhbGVzIiwiY3VzdG9tRmllbGRNYXRjaE5vblNhbGUiLCJfIiwiY3VzdG9tRmllbGRNYXRjaFRvb2x0aXBHcm91cCIsInBvcHVsYXRlRGVmYXVsdE9wdGlvblZhbHVlcyIsImRpc3BsYXlTaG93T3B0aW9uUHJpY2VzUHJlbG9hZGVyIiwic2hvd1N1bW1hcnkiLCJfeDUiLCJfdGhpczAiLCJpbnZhbGlkIiwicG9wIiwiJG9wdGlvbiIsIl9yZWY4IiwiX3RoaXMxIiwibWF0Y2giLCJoaWRlSWZPcHRpb25zIiwia3YiLCJfcmVmOSIsInRyaW0iLCJfcmVmMCIsInRoZW5PcHRpb25zIiwiX3JlZjEiLCJfcmVmMTAiLCJfcmVmMTEiLCJfdGhpczEkZmluZE9wdGlvblZhbHUiLCJnZXRBbGwiLCJfcmVmMTIiLCJfcmVmMTMiLCJfaGlkZU9wdGlvblZhbHVlIiwiX3JlZjE0IiwiX3RoaXMxMCIsIl90aGlzMTAkcHJvZHVjdE9wdGlvbiIsIl9yZWYxNSIsImN1c3RvbUZpZWxkTWF0Y2hUb29sdGlwIiwiX3JlZjE2IiwiX3RoaXMxMSIsIl9tJDEkc3BsaXQkbWFwIiwidG9vbHRpcCIsInZhbHVlVG9vbHRpcHMiLCJfcmVmMTciLCJfcmVmMTgiLCJfcmVmMTkiLCJfdGhpczEyIiwiX20kMSRzcGxpdCRtYXAyIiwiaGVhZGluZyIsIl9yZWYyMCIsIl9yZWYyMSIsIl9yZWYyMiIsIl9rdiRzcGxpdCRtYXAiLCJ2YWx1ZUxhYmVsIiwiX29wdGlvbiR2YWx1ZXMkZmluZCIsIl9yZWYyMyIsImZldGNoU2V0dGluZ3MiLCJfZmV0Y2hTZXR0aW5ncyIsImN1cnJlbmN5Q29kZSIsImFjdGl2ZV9jdXJyZW5jeV9jb2RlIiwiZGVmYXVsdEN1cnJlbmN5Q29kZSIsImRlZmF1bHRfY3VycmVuY3lfY29kZSIsInNldHRpbmdzIiwiZmV0Y2hPcHRpb25QcmljZXMiLCJfZmV0Y2hPcHRpb25QcmljZXMiLCJfY2FsbGVlNCIsInNob3dPcHRpb25zIiwic2VsZWN0ZWRPcHRpb25WYWx1ZUlkcyIsImNvbWJvcyIsImNvbWJvc01ldGEiLCJ2YXJpYW50SWRzIiwic2VsZWN0ZWRWYXJpYW50VmFsdWVJZHMiLCJ2YXJpYW50QmFzZWxpbmVJbmRleGVzIiwiY2FuZGlkYXRlcyIsInByb2R1Y3RzIiwicHJldiIsInZhcmlhbnRCYXNlbGluZXMiLCJzZWxlY3Rpb25zIiwiX2NvbnRleHQ0IiwiX3JlZjI0Iiwib3B0aW9uRW50aXR5SWQiLCJ2YWx1ZUVudGl0eUlkIiwiX3JlZjI1IiwiU2V0IiwiX3JlZjI2IiwiaGFzIiwiaXNWYXJpYW50Iiwib3RoZXJWYXJpYW50cyIsIl9yZWYyNyIsImNvbWJvIiwibWV0YSIsIl9yZWYyOCIsImZldGNoT3B0aW9uUHJpY2VzQmF0Y2giLCJfcmVmMjkiLCJCb29sZWFuIiwic2VsZWN0aW9uIiwiYmFzZSIsInByaWNlc1dpdGhUYXgiLCJfc2VsZWN0aW9uJHByaWNlc1dpdGgiLCJfYmFzZSRwcmljZXNXaXRoVGF4IiwiX3NlbGVjdGlvbiRwcmljZXNXaXRoMiIsIl9iYXNlJHByaWNlc1dpdGhUYXgyIiwibm9uU2FsZVByaWNlV2l0aFRheCIsImJhc2VQcmljZSIsImFkanVzdGVkUHJpY2VzV2l0aFRheCIsIm5vblNhbGVQcmljZVZhbHVlIiwicHJpY2VzV2l0aG91dFRheCIsIl9zZWxlY3Rpb24kcHJpY2VzV2l0aDMiLCJfYmFzZSRwcmljZXNXaXRob3V0VGEiLCJfc2VsZWN0aW9uJHByaWNlc1dpdGg0IiwiX2Jhc2UkcHJpY2VzV2l0aG91dFRhMiIsIm5vblNhbGVQcmljZVdpdGhvdXRUYXgiLCJhZGp1c3RlZFByaWNlc1dpdGhvdXRUYXgiLCJfeDYiLCJfeDciLCJmZXRjaE9wdGlvblByaWNlIiwiX2ZldGNoT3B0aW9uUHJpY2UiLCJfY2FsbGVlNSIsIm9wdGlvblZhbHVlSWRzIiwiX3lpZWxkJHRoaXMkZmV0Y2hPcHRpIiwiX2NvbnRleHQ1IiwiX3g4IiwiX2ZldGNoT3B0aW9uUHJpY2VzQmF0Y2giLCJfY2FsbGVlNyIsIl90aGlzMTMiLCJCQVRDSF9DSFVOS19TSVpFIiwiY2FjaGVLZXlzIiwidW5jYWNoZWRJbmRleGVzIiwiY2h1bmtzIiwiX2NvbnRleHQ3IiwiY2h1bmtJbmRleGVzIiwiX2NhbGxlZTYiLCJ2YXJpYWJsZURlZnMiLCJhbGlhc0ZpZWxkcyIsIl90MiIsIl9jb250ZXh0NiIsIl9yZXNwJGRhdGEiLCJfeDkiLCJfdGhpczE0IiwiX3JlZjMxIiwiX3JlZjMxJCIsIiRsYWJlbCIsImFmdGVyIiwicHJlcGVuZCIsIl9yZWYzMiIsInZhbHVlVG9vbHRpcCIsIiR2YWx1ZSIsIl9yZWYzMyIsIl9yZWYzNCIsIl9yZWYzNSIsInZhbHVlVG9vbHRpcEhlYWRpbmciLCIkdG9vbHRpcEhlYWRpbmciLCJfdGhpczE1IiwiYmF0dGVyeVRvb2x0aXAiLCJtYXN0ZXJPcHRpb25Ub29sdGlwcyIsIkJhdHRlcnkiLCJCYXR0ZXJpZXMiLCJDb21tdW5pY2F0aW9ucyIsIm1hc3Rlck5hbWUiLCJrZXlzIiwibWFzdGVyIiwicmVzb2x2ZWQiLCJfcmVmMzYiLCJfdGhpczE2IiwiX2luZGV4Iiwib3B0aW9uSWRzIiwiX3JlZjM3Iiwic2hvd0lubGluZU9wdGlvblRvb2x0aXBzIiwiX3RoaXMxNyIsInByZWZpeCIsIm1hc3RlclRvb2x0aXBzIiwiTWVtb3J5IiwicmVzb2x2ZWRUb29sdGlwcyIsIl9yZWYzOCIsInN0YXJ0c1dpdGgiLCJzcGVjTmFtZSIsIl9yZWYzOSIsInRvb2x0aXBUZXh0IiwiJGRkIiwiX3RoaXMxOCIsIl9yZWY0MCIsIl9yZWY0MCQiLCJfcmVmNDAkJHZhbHVlVG9vbHRpcHMiLCJfcmVmNDEiLCIkbGFiZWxUZXh0IiwiX3JlZjQyIiwiX3JlZjQzIiwic2hvd25PcHRpb25zIiwiX3JlZjQ0IiwiZGVmYXVsdE9wdGlvbnMiLCJfcmVmNDUiLCJwcmVmaWxsIiwic2VsZWN0ZWRfZGF0ZSIsImRheSIsIm1vbnRoIiwieWVhciIsIl9yZWY0NiIsInNlbGVjdGVkIiwiY2hlY2tib3hPcHRpb25zIiwiX3JlZjQ3Iiwibm9WYWx1ZSIsImZpbGVPcHRpb25zIiwiX3JlZjQ4IiwicGFydGlhbCIsImRhdGVPcHRpb25zIiwiX3JlZjQ5IiwiZHJvcGRvd25PcHRpb25zIiwiX3JlZjUwIiwidGV4dE9wdGlvbnMiLCJfcmVmNTEiLCJfcmVmNTIiLCJfdmFsdWVzJGZpbmQiLCJfcmVmNTMiLCJfcmVmNTQiLCJjaGVja2VkIiwiX3JlZjU1IiwicGFyYW1zIiwicHJlbG9hZGVyIiwicHJpY2VIdG1sIiwicHJpY2VUZXh0Iiwic3VidG90YWxIdG1sIiwiJHByaWNlIiwiJG9sZCIsIiRwbGFjZWhvbGRlciIsIl90aGlzJHByb2R1Y3RPcHRpb25zIiwiX3RoaXMxOSIsIl9yZWY1NiIsIl9zaG93T3B0aW9uUHJpY2VzIiwiX2NhbGxlZTgiLCJpZ25vcmVVcGRhdGVTdWJ0b3RhbCIsIl90aGlzMjAiLCJfeWllbGQkUHJvbWlzZSRhbGwiLCJfeWllbGQkUHJvbWlzZSRhbGwkIiwic2hvd1ByaWNlIiwiX2NvbnRleHQ4IiwiX2lkIiwiX3JlZjU3IiwiX2FycmF5TGlrZVRvQXJyYXkiLCJhYnMiLCJfcmVmNTgiLCJfYWRqdXN0ZWRQcmljZXNXaXRoVGEiLCJfYWRqdXN0ZWRQcmljZXNXaXRoVGEyIiwiX2FkanVzdGVkUHJpY2VzV2l0aG91IiwiX2FkanVzdGVkUHJpY2VzV2l0aG91MiIsInRheCIsInBkcCIsInByaWNlV2l0aFRheFZhbHVlIiwicHJpY2VXaXRoVGF4Iiwibm9uU2FsZVByaWNlV2l0aFRheFZhbHVlIiwicHJpY2VXaXRob3V0VGF4VmFsdWUiLCJwcmljZVdpdGhvdXRUYXgiLCJub25TYWxlUHJpY2VXaXRob3V0VGF4VmFsdWUiLCJfbm9uZVNhbGVzJG9wdGlvbklkIiwibm9uU2FsZSIsIl9hZGp1c3RlZFByaWNlc1dpdGhvdTMiLCJfYWRqdXN0ZWRQcmljZXNXaXRoVGEzIiwiZXhjaGFuZ2VkTm9uU2FsZSIsImV4Y2hhbmdlUmF0ZSIsInByaWNlVmFsdWUiLCJwcmljZVNlbGVjdG9yIiwic2hvd09wdGlvblN1YnRvdGFsIiwiX3gwIiwiX3gxIiwiX3gxMCIsIl94MTEiLCJfeDEyIiwiX3gxMyIsIl9wcm9kdWN0JHByaWNlc1dpdGhUYSIsIl9wcm9kdWN0JHByaWNlc1dpdGhvdSIsInR4dFN1YnRvdGFsIiwidHh0UmV2aWV3U2VsZWN0aW9ucyIsIm9wdGlvbnMiLCIkc3VidG90YWwiLCJfb3B0aW9uJHZhbHVlcyIsIl8kbW9kaWZpZXJzTW9kYWxPcHRpbyIsImRheVN0ciIsIm1vbnRoU3RyIiwieWVhclN0ciIsIkRhdGUiLCJ0b0xvY2FsZURhdGVTdHJpbmciLCJ2YWx1ZVN0ciIsIl9yZWY1OSIsIm9wdGlvbkVsUHJpY2VIdG1sIiwic3VtbWFyeUh0bWwiLCJwYXJzZURhdGVUaW1lU3RyaW5nIiwic3RyIiwicmVnZXgiLCJzaG9ydE1vbnRoIiwic2hvcnREYXkiLCJob3VyIiwibWludXRlIiwic2Vjb25kIiwic2hvcnRIb3VyIiwic2hvcnRNaW51dGUiLCJzaW5nbGVUaW1lQ29tcG9uZW50IiwidHpTaWduIiwidHpIb3VyT2Zmc2V0IiwidHpNaW51dGVPZmZzZXQiLCJwYXJzZUludCIsInNpZ24iLCJ0ekhvdXIiLCJ0ek1pbnV0ZSIsInRpbWV6b25lIiwicGFyc2VDb3VudGRvd25EYXRlIiwicGFyc2VkRGF0ZSIsIm5vdyIsImdldEZ1bGxZZWFyIiwiZ2V0TW9udGgiLCJnZXREYXRlIiwiaCIsIm1pbiIsInNlYyIsImRhdGUiLCJ1dGNNaWxsaXMiLCJVVEMiLCJzZXRGdWxsWWVhciIsInNldE1vbnRoIiwic2V0RGF0ZSIsInNldEhvdXJzIiwic2V0TWludXRlcyIsInNldFNlY29uZHMiLCJlbGVtZW50cyIsInRpbWVyIiwib2JzZXJ2ZXIiLCJkYXRlRGF0YU5hbWUiLCJpblZpZXdwb3J0RGF0YU5hbWUiLCJ0cmFuc2xhdGlvbnNEYXRhTmFtZSIsInNlbGVjdG9ycyIsImVuZExhYmVsIiwiZGF5VmFsdWUiLCJkYXlMYWJlbCIsImhvdXJWYWx1ZSIsImhvdXJMYWJlbCIsIm1pbnV0ZVZhbHVlIiwibWludXRlTGFiZWwiLCJzZWNvbmRWYWx1ZSIsInNlY29uZExhYmVsIiwidGVtcGxhdGUiLCJoaWRlQ2xhc3MiLCJzYWxlRW5kQ2xhc3MiLCJhY3RpdmVDbGFzcyIsInRyYW5zbGF0aW9ucyIsImRheXMiLCJob3VycyIsIm1pbnV0ZXMiLCJzZWNvbmRzIiwianNvbiIsInRyYW5zIiwiX3RyYW5zIiwic2hvcnRLZXkiLCJ2YWxpZERhdGUiLCJvYnNlcnZlIiwic3RhcnQiLCJJbnRlcnNlY3Rpb25PYnNlcnZlciIsImVudHJ5IiwiaXNJbnRlcnNlY3RpbmciLCJyb290IiwidGhyZXNob2xkIiwidW5vYnNlcnZlIiwiaXNWaXNpYmxlSW5WaWV3cG9ydCIsInNpemUiLCJydW4iLCJzdG9wIiwiZGlzY29ubmVjdCIsImJvZHkiLCJjb250YWlucyIsImRpZmYiLCJmbG9vciIsIiRlbmRMYWJlbCIsIiRkYXkiLCIkZGF5VmFsdWUiLCIkZGF5TGFiZWwiLCIkaG91ciIsIiRob3VyVmFsdWUiLCIkaG91ckxhYmVsIiwiJG1pbnV0ZSIsIiRtaW51dGVWYWx1ZSIsIiRtaW51dGVMYWJlbCIsIiRzZWNvbmQiLCIkc2Vjb25kVmFsdWUiLCIkc2Vjb25kTGFiZWwiLCJ0b2dnbGVDbGFzcyIsImFyaWFLZXlDb2RlcyIsIlJFVFVSTiIsIlNQQUNFIiwiTEVGVCIsIlVQIiwiUklHSFQiLCJET1dOIiwiaW5pdFJhZGlvT3B0aW9ucyIsInNldENoZWNrZWRSYWRpb0l0ZW0iLCJpdGVtQ29sbGVjdGlvbiIsIml0ZW1JZHgiLCJpZHgiLCJpdGVtIiwiJGl0ZW0iLCJjYWxjdWxhdGVUYXJnZXRJdGVtUG9zaXRpb24iLCJsYXN0SXRlbUlkeCIsImN1cnJlbnRJZHgiLCJoYW5kbGVJdGVtS2V5RG93biIsImtleUNvZGUiLCJsYXN0Q29sbGVjdGlvbkl0ZW1JZHgiLCJzdG9wUHJvcGFnYXRpb24iLCJwcmV2SXRlbUlkeCIsIm5leHRJdGVtSWR4IiwiJGNvbnRhaW5lciIsIml0ZW1TZWxlY3RvciIsIiRpdGVtQ29sbGVjdGlvbiIsIm9wdGlvbnNUeXBlc01hcCIsIklOUFVUX0ZJTEUiLCJJTlBVVF9URVhUIiwiSU5QVVRfTlVNQkVSIiwiSU5QVVRfQ0hFQ0tCT1giLCJURVhUQVJFQSIsIkRBVEUiLCJTRVRfU0VMRUNUIiwiU0VUX1JFQ1RBTkdMRSIsIlNFVF9SQURJTyIsIlNXQVRDSCIsIlBST0RVQ1RfTElTVCIsIm9wdGlvbkNoYW5nZURlY29yYXRvciIsImFyZURlZmF1bHRPcHRpb25zU2V0IiwiYXR0cmlidXRlc0RhdGEiLCJhdHRyaWJ1dGVzQ29udGVudCIsImNvbnRlbnQiLCJ1cGRhdGVQcm9kdWN0QXR0cmlidXRlcyIsIlByb2R1Y3REZXRhaWxzQmFzZSIsImluaXRSYWRpb0F0dHJpYnV0ZXMiLCJnZXRUYWJSZXF1ZXN0cyIsIl9fIiwiX21ha2VQcm9kdWN0VmFyaWFudEFjY2Vzc2libGUiLCJ2YXJpYW50RG9tTm9kZSIsInZhcmlhbnRUeXBlIiwicmFkaW8iLCIkcmFkaW8iLCJvdXRfb2Zfc3RvY2tfYmVoYXZpb3IiLCJpblN0b2NrSWRzIiwiaW5fc3RvY2tfYXR0cmlidXRlcyIsIm91dE9mU3RvY2tEZWZhdWx0TWVzc2FnZSIsIm91dE9mU3RvY2tNZXNzYWdlIiwib3V0X29mX3N0b2NrX21lc3NhZ2UiLCJhdHRyaWJ1dGUiLCIkYXR0cmlidXRlIiwiYXR0cklkIiwiZW5hYmxlQXR0cmlidXRlIiwiZGlzYWJsZUF0dHJpYnV0ZSIsImxvY2F0aW9uIiwiaGFzaCIsIiRhY3RpdmVUYWIiLCIkdGFiQ29udGVudCIsInJycFdpdGhUYXgiLCJycnBXaXRob3V0VGF4Iiwibm9uU2FsZVdpdGhUYXgiLCJub25TYWxlV2l0aG91dFRheCIsInByaWNlU2F2ZWQiLCJwcmljZU5vd0xhYmVsIiwicHJpY2VMYWJlbCIsIiR3ZWlnaHQiLCIkaW5jcmVtZW50cyIsIiRhZGRUb0NhcnQiLCIkYWRkVG9DYXJ0Rm9ybSIsIiR3aXNobGlzdFZhcmlhdGlvbiIsInN0b2NrIiwiJGlucHV0Iiwic2t1IiwidXBjIiwicXVhbnRpdHkiLCIkYnVsa1ByaWNpbmciLCIkd2FsbGV0QnV0dG9ucyIsImNsZWFyUHJpY2luZ05vdEZvdW5kIiwidmlld01vZGVsIiwibWVzc2FnZSIsInN0b2NrX21lc3NhZ2UiLCJwdXJjaGFzaW5nX21lc3NhZ2UiLCJzaG93TWVzc2FnZUJveCIsInVwZGF0ZVByaWNlVmlldyIsIndlaWdodCIsInZhcmlhbnRJZCIsInVwZGF0ZVdhbGxldEJ1dHRvbnNWaWV3IiwiYnVsa19kaXNjb3VudF9yYXRlcyIsImFkZFRvQ2FydFdyYXBwZXIiLCJ1cGRhdGVkUHJpY2UiLCJwcmljZV9yYW5nZSIsIm1heCIsInNhdmVkIiwiJG1lc3NhZ2VCb3giLCJpc1ZhbGlkRm9ybSIsInRvZ2dsZVdhbGxldEJ1dHRvbnNWaXNpYmlsaXR5Iiwic2hvdWxkU2hvdyIsImdldEF0dHJpYnV0ZVR5cGUiLCJlbmFibGVTZWxlY3RPcHRpb25BdHRyaWJ1dGUiLCJkaXNhYmxlU2VsZWN0T3B0aW9uQXR0cmlidXRlIiwiJHBhcmVudCIsInBhcmVudCIsInRvZ2dsZU9wdGlvbiIsInNlbGVjdGVkSW5kZXgiLCJtb2RhbEZhY3RvcnkiLCJub2QiLCJhbm5vdW5jZUlucHV0RXJyb3JNZXNzYWdlIiwiZm9ybXMiLCJub3JtYWxpemVGb3JtRGF0YSIsImNvbnZlcnRJbnRvQXJyYXkiLCJiYW5uZXJVdGlscyIsImN1cnJlbmN5U2VsZWN0b3IiLCJfUHJvZHVjdERldGFpbHNCYXNlIiwicHJvZHVjdEF0dHJpYnV0ZXNEYXRhIiwibGlzdGVuUXVhbnRpdHlDaGFuZ2UiLCIkc3dhdGNoT3B0aW9uTWVzc2FnZSIsInN3YXRjaEluaXRNZXNzYWdlU3RvcmFnZSIsInN3YXRjaEdyb3VwSWRMaXN0IiwiZ3JvdXAiLCJzdG9yZUluaXRNZXNzYWdlc0ZvclN3YXRjaGVzIiwidXBkYXRlRGF0ZVNlbGVjdG9yIiwidXBkYXRlUHJvZHVjdERldGFpbHNEYXRhIiwiYWRkVG9DYXJ0VmFsaWRhdG9yIiwic3VibWl0IiwidGFwIiwiJHByb2R1Y3RPcHRpb25zRWxlbWVudCIsImhhc09wdGlvbnMiLCJoYXNEZWZhdWx0T3B0aW9ucyIsIiRwcm9kdWN0U3dhdGNoR3JvdXAiLCIkcHJvZHVjdFN3YXRjaExhYmVscyIsInBsYWNlU3dhdGNoTGFiZWxJbWFnZSIsIiRvcHRpb25JbWFnZSIsIm9wdGlvbkltYWdlV2lkdGgiLCJvdXRlcldpZHRoIiwiZXh0ZW5kZWRPcHRpb25JbWFnZU9mZnNldExlZnQiLCJfbGFiZWwkZ2V0Qm91bmRpbmdDbGkiLCJnZXRCb3VuZGluZ0NsaWVudFJlY3QiLCJyaWdodCIsImVtcHR5U3BhY2VUb1NjcmVlblJpZ2h0Qm9yZGVyIiwic2NyZWVuIiwic2hpZnRWYWx1ZSIsInJlZ2lzdGVyQWRkVG9DYXJ0VmFsaWRhdGlvbiIsInNob3dTd2F0Y2hOYW1lcyIsInN3YXRjaEdyb3VwRWxlbWVudCIsInBhcmVudE5vZGUiLCJzaG93U3dhdGNoTmFtZU9uT3B0aW9uIiwiZWxlbWVudCIsInByb2R1Y3RPcHRpb25zQ2hhbmdlZCIsInNldFByb2R1Y3RWYXJpYW50IiwicGVyZm9ybUNoZWNrIiwiYXJlQWxsIiwiX2lzRW1wdHkiLCIkcHJvZHVjdElkIiwib3B0aW9uQ2hhbmdlQ2FsbGJhY2siLCJwcm9kdWN0QXR0cmlidXRlcyIsIm9wdGlvbkNoYW5nZSIsInNlcmlhbGl6ZSIsImRpc3BhdGNoUHJvZHVjdEJhbm5lckV2ZW50IiwidmFsaWRhdGUiLCJjYiIsIm51bWJlcnNPbmx5IiwiZXJyb3JNZXNzYWdlIiwicHJvZHVjdFF1YW50aXR5RXJyb3JNZXNzYWdlIiwic3dhdGNoR3JvdXBJZCIsInVuc2F0aXNmaWVkUmVxdWlyZWRGaWVsZHMiLCJvcHRpb25MYWJlbCIsImNoaWxkcmVuIiwib3B0aW9uVGl0bGUiLCJpc1NhdGlzZmllZCIsInF1ZXJ5U2VsZWN0b3JBbGwiLCJkYXRlU3RyaW5nIiwieCIsImdldFNlbGVjdGVkT3B0aW9uTGFiZWwiLCJwcm9kdWN0VmFyaWFudHNsaXN0IiwibWF0Y2hMYWJlbEZvckNoZWNrZWRJbnB1dCIsImlucHQiLCJkYXRhc2V0IiwicHJvZHVjdEF0dHJpYnV0ZVZhbHVlIiwibGFiZWxzIiwicHJvZHVjdFZhcmlhbnQiLCJ2aWV3IiwicHJvZHVjdE5hbWUiLCJjYXJkIiwid2FzUmVxdWlyZWQiLCJpc1J1bm5pbmdJbklmcmFtZSIsInNlbGYiLCJ0b3AiLCIkY2hhbmdlZE9wdGlvbiIsInBhcmVudHMiLCJwcm9kdWN0QXR0cmlidXRlc0NvbnRlbnQiLCIkY29udGV4dCIsImRpc3BhdGNoRXZlbnQiLCJDdXN0b21FdmVudCIsImJ1YmJsZXMiLCJkZXRhaWwiLCIkc3dhdGNoIiwiJHN3YXRjaEdyb3VwIiwic3dhdGNoTmFtZSIsImFjdGl2ZVN3YXRjaEdyb3VwSWQiLCIkZWxlbWVudCIsInJvbGVUeXBlIiwiYXJpYUxpdmVTdGF0dXMiLCJyb2xlIiwiX2lzUGxhaW5PYmplY3QiLCJzZXRBbHRlcm5hdGVJbWFnZSIsInJlc3RvcmVJbWFnZSIsIiR0YXJnZXQiLCJxdWFudGl0eU1pbiIsInF1YW50aXR5TWF4IiwidmFsaWRhdGVJbmNyZWFzZUFnYWluc3RNYXhCb3VuZGFyeSIsInZhbGlkYXRlRGVjcmVhc2VBZ2FpbnN0TWluQm91bmRhcnkiLCJ3aGljaCIsIiRhZGRUb0NhcnRCdG4iLCJpdGVtQWRkIiwiY2FydF9pZCIsIm9wZW4iLCJBcHBsZVBheVNlc3Npb24iLCIkbW9kYWwiLCJjYXJ0X2l0ZW0iLCJyZWRpcmVjdFRvIiwiY2FydF91cmwiLCJ1cmxzIiwiZ2V0Q2FydENvbnRlbnQiLCJjYXJ0SXRlbUlkIiwib25Db21wbGV0ZSIsInN1Z2dlc3QiLCJjb25maWciLCJzdWdnZXN0aW9ucyIsImdldENvbnRlbnQiLCJpZnJhbWVTZGsiLCJtb2RhbCIsInVwZGF0ZUNvbnRlbnQiLCIkY2FydFF1YW50aXR5IiwiJGNvbnRlbnQiLCIkY2FydENvdW50ZXIiLCIkcHJvbW90aW9uQmFubmVyIiwiJGJhY2tUb1Nob3BwcGluZ0J0biIsIiRtb2RhbENsb3NlQnRuIiwiYmFubmVyVXBkYXRlSGFuZGxlciIsIiRwcm9kdWN0Q29udGFpbmVyIiwicmVsb2FkIiwiZm9ybURhdGFJdGVtcyIsInNlcmlhbGl6ZUFycmF5IiwicHJvZHVjdERldGFpbHMiLCJmb3JtRGF0YUl0ZW0iLCJwcm9kdWN0T3B0aW9uIiwib3B0aW9uVmFsdWUiLCJvcHRpb25TZWxlY3Rpb25zIiwic2NvcGUiLCJ1cGRhdGVEYXlzIiwiZGF0ZU9wdGlvbiIsIm1vbnRoU2VsZWN0b3IiLCJkYXlTZWxlY3RvciIsInllYXJTZWxlY3RvciIsImRheXNJbk1vbnRoIiwiaXNOYU4iLCJPcHRpb24iLCJmaWx0ZXJFbXB0eVZhbHVlc0Zyb21Gb3JtIiwicmVzIiwiX3N0ZXAkdmFsdWUiLCJmaWx0ZXJFbXB0eUZpbGVzRnJvbUZvcm0iLCJfaXRlcmF0b3IyIiwiX3N0ZXAyIiwiX3N0ZXAyJHZhbHVlIiwiZXZ0IiwiYW1vdW50IiwiZG9jdW1lbnRNb2RlIiwiY29sbGVjdGlvbiIsIiRtYWluSW1hZ2VOZXN0ZWQiLCIkc2VsZWN0YWJsZUltYWdlcyIsInNldEltYWdlWm9vbSIsImltZ09iaiIsInNhdmVkSW1hZ2UiLCIkc2VsZWN0ZWRUaHVtYiIsInNlbGVjdE5ld0ltYWdlIiwibWFpbkltYWdlQWx0IiwiYWx0Il0sImlnbm9yZUxpc3QiOltdLCJzb3VyY2VSb290IjoiIn0=