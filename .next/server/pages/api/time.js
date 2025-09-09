"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "pages/api/time";
exports.ids = ["pages/api/time"];
exports.modules = {

/***/ "(api)/./pages/api/time.ts":
/*!***************************!*\
  !*** ./pages/api/time.ts ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ handler)\n/* harmony export */ });\nfunction handler(_, res) {\n    const unix = Math.floor(Date.now() / 1000);\n    res.json({\n        server_unix: unix,\n        iso: new Date().toISOString()\n    });\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFwaSkvLi9wYWdlcy9hcGkvdGltZS50cy5qcyIsIm1hcHBpbmdzIjoiOzs7O0FBRWUsU0FBU0EsT0FBTyxDQUFDQyxDQUFpQixFQUFFQyxHQUFvQixFQUFFO0lBQ3ZFLE1BQU1DLElBQUksR0FBR0MsSUFBSSxDQUFDQyxLQUFLLENBQUNDLElBQUksQ0FBQ0MsR0FBRyxFQUFFLEdBQUcsSUFBSSxDQUFDO0lBQzFDTCxHQUFHLENBQUNNLElBQUksQ0FBQztRQUFFQyxXQUFXLEVBQUVOLElBQUk7UUFBRU8sR0FBRyxFQUFFLElBQUlKLElBQUksRUFBRSxDQUFDSyxXQUFXLEVBQUU7S0FBRSxDQUFDLENBQUM7QUFDakUsQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL2V2ZW50LXF1ZXVlLXB1c2gvLi9wYWdlcy9hcGkvdGltZS50cz83Yjc1Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB0eXBlIHsgTmV4dEFwaVJlcXVlc3QsIE5leHRBcGlSZXNwb25zZSB9IGZyb20gXCJuZXh0XCI7XG5cbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIGhhbmRsZXIoXzogTmV4dEFwaVJlcXVlc3QsIHJlczogTmV4dEFwaVJlc3BvbnNlKSB7XG4gIGNvbnN0IHVuaXggPSBNYXRoLmZsb29yKERhdGUubm93KCkgLyAxMDAwKTtcbiAgcmVzLmpzb24oeyBzZXJ2ZXJfdW5peDogdW5peCwgaXNvOiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCkgfSk7XG59XHJcbiJdLCJuYW1lcyI6WyJoYW5kbGVyIiwiXyIsInJlcyIsInVuaXgiLCJNYXRoIiwiZmxvb3IiLCJEYXRlIiwibm93IiwianNvbiIsInNlcnZlcl91bml4IiwiaXNvIiwidG9JU09TdHJpbmciXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(api)/./pages/api/time.ts\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = (__webpack_exec__("(api)/./pages/api/time.ts"));
module.exports = __webpack_exports__;

})();