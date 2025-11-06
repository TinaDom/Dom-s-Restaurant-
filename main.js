/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/style.css":
/*!*************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/style.css ***!
  \*************************************************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `:root {\r\n    --bg-dark: #0f0f0f;\r\n    --panel-dark: #121212;\r\n    --muted: #bdb6bd;\r\n    --gold: #c9a45a;\r\n    --accent-wine: #6f1d2a;\r\n    --wood: #5a3a28;\r\n    --white: #ffffff;\r\n    --transition: 0.3s ease;\r\n}\r\n\r\n* {\r\n    box-sizing: border-box;\r\n    margin: 0;\r\n    padding: 0;\r\n}\r\n\r\nbody {\r\n    font-family: 'Inter', sans-serif;\r\n    background-color: var(--bg-dark);\r\n    color: var(--muted);\r\n    line-height: 1.6;\r\n}\r\n\r\na {\r\n    text-decoration: none;\r\n    color: inherit;\r\n}\r\n\r\nbutton {\r\n    cursor: pointer;\r\n    font-family: inherit;\r\n    border: none;\r\n    transition: all 0.3s ease;\r\n}\r\n\r\nheader {\r\n    background-color: var(--panel-dark);\r\n    color: var(--white);\r\n    padding: 1rem 2rem;\r\n    display: flex;\r\n    flex-direction: column;\r\n    align-items: center;\r\n}\r\n\r\n.tabs {\r\n    display: flex;\r\n    gap: 1rem;\r\n    margin-top: 1rem;\r\n}\r\n\r\n.tabs button {\r\n    background-color: var(--gold);\r\n    color: var(--bg-dark);\r\n    padding: 0.5rem 1.2rem;\r\n    font-size: 1rem;\r\n    cursor: pointer;\r\n    transition: background-color var(--transition);\r\n}\r\n\r\n.tabs button:hover {\r\n    background-color: var(--accent-wine);\r\n    color: var(--white);\r\n}\r\n\r\n.tabs button.active {\r\n    background-color: var(--accent-wine);\r\n    color: var(--white);\r\n    font-weight: bold;\r\n}\r\n\r\n.hero {\r\n    min-height: 70vh;\r\n    background-size: cover;\r\n    background-position: center;\r\n    position: relative;\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n    text-align: center;\r\n    padding: 0 1.25rem;\r\n}\r\n\r\n.hero-overlay {\r\n    width: 100%;\r\n    height: 100%;\r\n    background: linear-gradient(180deg, rgba(10,10,10,0.55), rgba(10,10,10,0.6));\r\n    display: flex;\r\n    align-items: center;\r\n    justify-content: center;\r\n}\r\n\r\n.hero-content {\r\n    color: var(--white);\r\n}\r\n\r\n.hero-content h1 {\r\n    font-family: 'Playfair Display', serif;\r\n    font-size: 3rem;\r\n    color: var(--gold);\r\n    margin-bottom: 0.5rem;\r\n}\r\n\r\n.hero-content p {\r\n    color: var(--muted);\r\n    font-size: 1.2rem;\r\n    margin-bottom: 1rem;\r\n}\r\n\r\n.hero-ctas .btn {\r\n    margin: 0 0.5rem;\r\n    padding: 0.75rem 1.5rem;\r\n    font-size: 1rem;\r\n    cursor: pointer;\r\n    border: none;\r\n    transition: background-color var(--transition), color var(--transition);\r\n}\r\n\r\n.hero-ctas .btn-outline {\r\n    background: transparent;\r\n    border: 1px solid var(--gold);\r\n    color: var(--gold);\r\n}\r\n\r\n.hero-ctas .btn:hover {\r\n    background-color: var(--accent-wine);\r\n    color: var(--white);\r\n}\r\n\r\n.hero-ctas .btn-outline:hover {\r\n    background-color: var(--gold);\r\n    color: var(--bg-dark);\r\n}\r\n\r\n#content {\r\n    max-width: 1100px;\r\n    margin: 2rem auto;\r\n    padding: 0 1.25rem;\r\n}\r\n\r\nfooter {\r\n    background-color: var(--panel-dark);\r\n    text-align: center;\r\n    padding: 1.5rem 1rem;\r\n    color: var(--muted);\r\n    font-size: 0.9rem;\r\n}\r\n\r\n/* Menu Styles */\r\n.menu {\r\n    text-align: center;\r\n    color: var(--white);\r\n}\r\n\r\n.menu h2 {\r\n    font-family: 'Playfair Display', serif;\r\n    color: var(--gold);\r\n    font-size: 2.5rem;\r\n    margin-bottom: 2rem;\r\n}\r\n\r\n.menu-grid {\r\n    display: grid;\r\n    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\r\n    gap: 2rem;\r\n}\r\n\r\n.menu-item {\r\n    background-color: var(--panel-dark);\r\n    border-radius: 10px;\r\n    padding: 1.5rem;\r\n    transition: transform var(--transition), box-shadow var(--transition);\r\n}\r\n\r\n.menu-item:hover {\r\n    transform: translateY(-5px);\r\n    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.4);\r\n}\r\n\r\n.menu-item h3 {\r\n    color: var(--gold);\r\n    margin-bottom: 0.5rem;\r\n}\r\n\r\n.menu-item p {\r\n    color: var(--muted);\r\n    font-size: 0.95rem;\r\n    margin-bottom: 0.5rem;\r\n}\r\n\r\n.menu-item span {\r\n    display: block;\r\n    margin-top: 0.5rem;\r\n    color: var(--accent-wine);\r\n    font-weight: bold;\r\n}\r\n\r\n/* Fade transitions */\r\n.fade-in {\r\n    animation: fadeIn 0.6s ease forwards;\r\n}\r\n\r\n.fade-out {\r\n    animation: fadeOut 0.4s ease forwards;\r\n}\r\n\r\n@keyframes fadeIn {\r\n    from { opacity: 0; transform: translateY(10px); }\r\n    to { opacity: 1; transform: translateY(0); }\r\n}\r\n\r\n@keyframes fadeOut {\r\n    from { opacity: 1; transform: translateY(0); }\r\n    to { opacity: 0; transform: translateY(-10px); }\r\n}\r\n\r\n/* Menu images */\r\n.menu-item img {\r\n    width: 100%;\r\n    height: 180px;\r\n    border-radius: 10px;\r\n    object-fit: cover;\r\n    margin-bottom: 1rem;\r\n    opacity: 0;\r\n    transition: opacity var(--transition);\r\n}\r\n\r\n.menu-item img.loaded {\r\n    opacity: 1;\r\n}\r\n\r\n/* Responsive */\r\n@media (max-width: 768px) {\r\n    .tabs {\r\n        flex-direction: column;\r\n        gap: 0.5rem;\r\n    }\r\n\r\n    .hero-content h1 {\r\n        font-size: 2rem;\r\n    }\r\n\r\n    .hero-content p {\r\n        font-size: 1rem;\r\n    }\r\n\r\n    .hero-ctas {\r\n        display: flex;\r\n        flex-direction: column;\r\n        gap: 0.5rem;\r\n    }\r\n}\r\n\r\n`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://restaurant-page/./src/style.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/api.js":
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
/***/ ((module) => {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://restaurant-page/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ }),

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js":
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
/***/ ((module) => {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://restaurant-page/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js":
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
/***/ ((module) => {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js":
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
/***/ ((module) => {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js":
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js":
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ }),

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js":
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
/***/ ((module) => {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ }),

/***/ "./src/Interior-hero-landscape (1).jpg":
/*!*********************************************!*\
  !*** ./src/Interior-hero-landscape (1).jpg ***!
  \*********************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("{module.exports = __webpack_require__.p + \"6a655616b955585312f5.jpg\";\n\n//# sourceURL=webpack://restaurant-page/./src/Interior-hero-landscape_(1).jpg?\n}");

/***/ }),

/***/ "./src/about.js":
/*!**********************!*\
  !*** ./src/about.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ loadAbout)\n/* harmony export */ });\nfunction loadAbout() {\n  var content = document.querySelector('#content');\n  content.innerHTML = '';\n  var section = document.createElement('section');\n  section.classList.add('about', 'fade-in');\n  var heading = document.createElement('h2');\n  heading.textContent = 'About Us';\n  heading.style.fontFamily = \"'Playfair Display', serif\";\n  heading.style.color = \"var(--gold)\";\n  heading.style.marginBottom = \"1rem\";\n  var paragraph = document.createElement('p');\n  paragraph.textContent = 'At our restaurant, we blend modern flavors with classic tradition. Every dish is prepared with passion, using locally sourced ingredients and a touch of fine dining elegance.';\n  paragraph.style.color = \"var(--muted)\";\n  paragraph.style.maxWidth = \"800px\";\n  paragraph.style.margin = \"0 auto\";\n  paragraph.style.lineHeight = \"1.6\";\n  section.appendChild(heading);\n  section.appendChild(paragraph);\n  content.appendChild(section);\n}\n\n//# sourceURL=webpack://restaurant-page/./src/about.js?\n}");

/***/ }),

/***/ "./src/contact.js":
/*!************************!*\
  !*** ./src/contact.js ***!
  \************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ loadContact)\n/* harmony export */ });\nfunction loadContact() {\n  var content = document.querySelector('#content');\n  content.innerHTML = '';\n  var section = document.createElement('section');\n  section.classList.add('contact', 'fade-in');\n\n  // Heading\n  var heading = document.createElement('h2');\n  heading.textContent = 'Contact Us';\n  heading.style.fontFamily = \"'Playfair Display', serif\";\n  heading.style.color = \"var(--gold)\";\n  heading.style.marginBottom = \"1rem\";\n\n  // Intro \n  var paragraph = document.createElement('p');\n  paragraph.textContent = 'We’d love to hear from you! Reach us via the details below or visit us in person for an unforgettable dining experience.';\n  paragraph.style.color = \"var(--muted)\";\n  paragraph.style.maxWidth = \"800px\";\n  paragraph.style.margin = \"0 auto 2rem auto\";\n  paragraph.style.lineHeight = \"1.6\";\n\n  // Dom's info\n  var contactInfo = document.createElement('div');\n  contactInfo.style.textAlign = \"center\";\n  contactInfo.style.color = \"var(--muted)\";\n  contactInfo.innerHTML = \"\\n    <p><strong>Phone:</strong> +27 75 334 7594</p>\\n    <p><strong>Email:</strong> kunakadominic.co.za</p>\\n    <p><strong>Address:</strong> 45 Flame Street, Sandton, Johannesburg</p>\\n  \";\n  section.appendChild(heading);\n  section.appendChild(paragraph);\n  section.appendChild(contactInfo);\n  content.appendChild(section);\n}\n\n//# sourceURL=webpack://restaurant-page/./src/contact.js?\n}");

/***/ }),

/***/ "./src/home.js":
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ loadHome)\n/* harmony export */ });\n/* harmony import */ var _Interior_hero_landscape_1_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Interior-hero-landscape (1).jpg */ \"./src/Interior-hero-landscape (1).jpg\");\n/* harmony import */ var _menu__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu */ \"./src/menu.js\");\n/* harmony import */ var _contact__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./contact */ \"./src/contact.js\");\n\n\n\nfunction loadHome() {\n  var content = document.querySelector('#content');\n  content.innerHTML = '';\n  var hero = document.createElement('section');\n  hero.classList.add('hero', 'fade-in');\n  hero.style.backgroundImage = \"url(\".concat(_Interior_hero_landscape_1_jpg__WEBPACK_IMPORTED_MODULE_0__, \")\");\n  var overlay = document.createElement('div');\n  overlay.classList.add('hero-overlay');\n  var heroContent = document.createElement('div');\n  heroContent.classList.add('hero-content');\n  var h1 = document.createElement('h1');\n  h1.textContent = 'Welcome to Smoke & Spice';\n  var p = document.createElement('p');\n  p.textContent = 'Fine dining meets bold flavor — experience culinary artistry with every bite.';\n  var ctas = document.createElement('div');\n  ctas.classList.add('hero-ctas');\n  var btn1 = document.createElement('button');\n  btn1.classList.add('btn');\n  btn1.textContent = 'View Menu';\n  btn1.addEventListener('click', function () {\n    (0,_menu__WEBPACK_IMPORTED_MODULE_1__[\"default\"])();\n    setActiveTab('Menu');\n  });\n  var btn2 = document.createElement('button');\n  btn2.classList.add('btn', 'btn-outline');\n  btn2.textContent = 'Book a Table';\n  btn2.addEventListener('click', function () {\n    (0,_contact__WEBPACK_IMPORTED_MODULE_2__[\"default\"])();\n    setActiveTab('Contact');\n  });\n  ctas.appendChild(btn1);\n  ctas.appendChild(btn2);\n  heroContent.appendChild(h1);\n  heroContent.appendChild(p);\n  heroContent.appendChild(ctas);\n  overlay.appendChild(heroContent);\n  hero.appendChild(overlay);\n  content.appendChild(hero);\n}\nfunction setActiveTab(tabName) {\n  var buttons = document.querySelectorAll('.tabs button');\n  buttons.forEach(function (btn) {\n    btn.classList.toggle('active', btn.textContent === tabName);\n  });\n}\n\n//# sourceURL=webpack://restaurant-page/./src/home.js?\n}");

/***/ }),

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _home__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./home */ \"./src/home.js\");\n/* harmony import */ var _menu__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu */ \"./src/menu.js\");\n/* harmony import */ var _about__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./about */ \"./src/about.js\");\n/* harmony import */ var _contact__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./contact */ \"./src/contact.js\");\n/* harmony import */ var _style_css__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./style.css */ \"./src/style.css\");\n\n\n\n\n\nfunction transitionContent(callback) {\n  var content = document.querySelector('#content');\n  content.classList.remove('fade-in');\n  content.classList.add('fade-out');\n  setTimeout(function () {\n    callback();\n    content.classList.remove('fade-out');\n    void content.offsetWidth;\n    content.classList.add('fade-in');\n  }, 400);\n}\nfunction setActive(button) {\n  var buttons = document.querySelectorAll('.tabs button');\n  buttons.forEach(function (btn) {\n    return btn.classList.remove('active');\n  });\n  button.classList.add('active');\n}\nfunction createTabs() {\n  var tabs = document.createElement('div');\n  tabs.classList.add('tabs');\n  var homeBtn = document.createElement('button');\n  homeBtn.textContent = 'Home';\n  homeBtn.addEventListener('click', function () {\n    (0,_home__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\n    setActive(homeBtn);\n  });\n  var menuBtn = document.createElement('button');\n  menuBtn.textContent = 'Menu';\n  menuBtn.addEventListener('click', function () {\n    (0,_menu__WEBPACK_IMPORTED_MODULE_1__[\"default\"])();\n    setActive(menuBtn);\n  });\n  var aboutBtn = document.createElement('button');\n  aboutBtn.textContent = 'About';\n  aboutBtn.addEventListener('click', function () {\n    (0,_about__WEBPACK_IMPORTED_MODULE_2__[\"default\"])();\n    setActive(aboutBtn);\n  });\n  var contactBtn = document.createElement('button');\n  contactBtn.textContent = 'Contact';\n  contactBtn.addEventListener('click', function () {\n    (0,_contact__WEBPACK_IMPORTED_MODULE_3__[\"default\"])();\n    setActive(contactBtn);\n  });\n  tabs.appendChild(homeBtn);\n  tabs.appendChild(menuBtn);\n  tabs.appendChild(aboutBtn);\n  tabs.appendChild(contactBtn);\n  document.querySelector('header').appendChild(tabs);\n}\nfunction initializeWebsite() {\n  createTabs();\n  (0,_home__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\n  var firstButton = document.querySelector('.tabs button');\n  firstButton.classList.add('active');\n}\ninitializeWebsite();\n\n//# sourceURL=webpack://restaurant-page/./src/index.js?\n}");

/***/ }),

/***/ "./src/menu.js":
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ loadMenu)\n/* harmony export */ });\nfunction loadMenu() {\n  var content = document.getElementById('content');\n  content.innerHTML = '';\n  var menuSection = document.createElement('section');\n  menuSection.classList.add('menu', 'fade-in');\n  var title = document.createElement('h2');\n  title.textContent = 'Our Signature Menu';\n  menuSection.appendChild(title);\n  var menuGrid = document.createElement('div');\n  menuGrid.classList.add('menu-grid');\n  var dishes = [{\n    name: 'Grilled Ribeye Steak',\n    price: 'R220',\n    description: 'Juicy ribeye grilled to perfection...',\n    image: 'https://images.unsplash.com/photo-1604908811559-30e8a4f8d852?auto=format&fit=crop&w=800&q=80'\n  }, {\n    name: 'Seared Norwegian Salmon',\n    price: 'R185',\n    description: 'Pan-seared salmon with lemon-dill butter...',\n    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=800&q=80'\n  }, {\n    name: 'Wild Mushroom Risotto',\n    price: 'R160',\n    description: 'Creamy arborio rice with porcini mushrooms...',\n    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80'\n  }, {\n    name: 'Lamb Shank Tagine',\n    price: 'R240',\n    description: 'Slow-cooked lamb shank in Moroccan spices...',\n    image: 'https://images.unsplash.com/photo-1589308078055-83d7cbe6083a?auto=format&fit=crop&w=800&q=80'\n  }, {\n    name: 'Smoked Duck Breast',\n    price: 'R210',\n    description: 'Tender duck breast with cherry glaze...',\n    image: 'https://images.unsplash.com/photo-1600628422011-b61a6b91b7e0?auto=format&fit=crop&w=800&q=80'\n  }, {\n    name: 'Chocolate Lava Cake',\n    price: 'R95',\n    description: 'Decadent molten chocolate cake...',\n    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80'\n  }];\n  dishes.forEach(function (dish) {\n    var card = document.createElement('div');\n    card.classList.add('menu-item');\n    var dishImg = document.createElement('img');\n    dishImg.src = dish.image;\n    dishImg.alt = dish.name;\n    var dishName = document.createElement('h3');\n    dishName.textContent = dish.name;\n    var dishDesc = document.createElement('p');\n    dishDesc.textContent = dish.description;\n    var dishPrice = document.createElement('span');\n    dishPrice.textContent = dish.price;\n    card.appendChild(dishImg);\n    card.appendChild(dishName);\n    card.appendChild(dishDesc);\n    card.appendChild(dishPrice);\n    menuGrid.appendChild(card);\n  });\n  menuSection.appendChild(menuGrid);\n  content.appendChild(menuSection);\n}\n\n//# sourceURL=webpack://restaurant-page/./src/menu.js?\n}");

/***/ }),

/***/ "./src/style.css":
/*!***********************!*\
  !*** ./src/style.css ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./style.css */ \"./node_modules/css-loader/dist/cjs.js!./src/style.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\n\n      options.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\n    \noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_style_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://restaurant-page/./src/style.css?\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;