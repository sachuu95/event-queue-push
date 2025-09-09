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
exports.id = "pages/api/health";
exports.ids = ["pages/api/health"];
exports.modules = {

/***/ "ioredis":
/*!**************************!*\
  !*** external "ioredis" ***!
  \**************************/
/***/ ((module) => {

module.exports = require("ioredis");

/***/ }),

/***/ "(api)/./pages/api/health.ts":
/*!*****************************!*\
  !*** ./pages/api/health.ts ***!
  \*****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ handler)\n/* harmony export */ });\n/* harmony import */ var _src_lib_redis__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../src/lib/redis */ \"(api)/./src/lib/redis.ts\");\n\nasync function handler(_, res) {\n    try {\n        await _src_lib_redis__WEBPACK_IMPORTED_MODULE_0__[\"default\"].ping();\n        res.json({\n            ok: true,\n            redis: \"up\"\n        });\n    } catch (err) {\n        res.status(500).json({\n            ok: false,\n            redis: \"down\"\n        });\n    }\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFwaSkvLi9wYWdlcy9hcGkvaGVhbHRoLnRzLmpzIiwibWFwcGluZ3MiOiI7Ozs7O0FBQ3dDO0FBQ3pCLGVBQWVDLE9BQU8sQ0FBQ0MsQ0FBaUIsRUFBRUMsR0FBb0IsRUFBRTtJQUM3RSxJQUFJO1FBQUUsTUFBTUgsMkRBQVUsRUFBRSxDQUFDO1FBQUNHLEdBQUcsQ0FBQ0UsSUFBSSxDQUFDO1lBQUVDLEVBQUUsRUFBRSxJQUFJO1lBQUVOLEtBQUssRUFBRSxJQUFJO1NBQUUsQ0FBQyxDQUFDO0lBQUMsRUFDL0QsT0FBT08sR0FBRyxFQUFFO1FBQUVKLEdBQUcsQ0FBQ0ssTUFBTSxDQUFDLEdBQUcsQ0FBQyxDQUFDSCxJQUFJLENBQUM7WUFBRUMsRUFBRSxFQUFFLEtBQUs7WUFBRU4sS0FBSyxFQUFFLE1BQU07U0FBRSxDQUFDLENBQUM7SUFBQyxDQUFDO0FBQ3JFLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9ldmVudC1xdWV1ZS1wdXNoLy4vcGFnZXMvYXBpL2hlYWx0aC50cz8yYjFjIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB0eXBlIHsgTmV4dEFwaVJlcXVlc3QsIE5leHRBcGlSZXNwb25zZSB9IGZyb20gXCJuZXh0XCI7XG5pbXBvcnQgcmVkaXMgZnJvbSBcIi4uLy4uL3NyYy9saWIvcmVkaXNcIjtcbmV4cG9ydCBkZWZhdWx0IGFzeW5jIGZ1bmN0aW9uIGhhbmRsZXIoXzogTmV4dEFwaVJlcXVlc3QsIHJlczogTmV4dEFwaVJlc3BvbnNlKSB7XG4gIHRyeSB7IGF3YWl0IHJlZGlzLnBpbmcoKTsgcmVzLmpzb24oeyBvazogdHJ1ZSwgcmVkaXM6IFwidXBcIiB9KTsgfVxuICBjYXRjaCAoZXJyKSB7IHJlcy5zdGF0dXMoNTAwKS5qc29uKHsgb2s6IGZhbHNlLCByZWRpczogXCJkb3duXCIgfSk7IH1cbn1cclxuIl0sIm5hbWVzIjpbInJlZGlzIiwiaGFuZGxlciIsIl8iLCJyZXMiLCJwaW5nIiwianNvbiIsIm9rIiwiZXJyIiwic3RhdHVzIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(api)/./pages/api/health.ts\n");

/***/ }),

/***/ "(api)/./src/lib/redis.ts":
/*!**************************!*\
  !*** ./src/lib/redis.ts ***!
  \**************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__),\n/* harmony export */   \"redis\": () => (/* binding */ redis)\n/* harmony export */ });\n/* harmony import */ var ioredis__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ioredis */ \"ioredis\");\n/* harmony import */ var ioredis__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(ioredis__WEBPACK_IMPORTED_MODULE_0__);\n\nconst url = process.env.REDIS_URL || \"redis://127.0.0.1:6379\";\nconst redis = new (ioredis__WEBPACK_IMPORTED_MODULE_0___default())(url);\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (redis);\n\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFwaSkvLi9zcmMvbGliL3JlZGlzLnRzLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFBNEI7QUFDNUIsTUFBTUMsR0FBRyxHQUFHQyxPQUFPLENBQUNDLEdBQUcsQ0FBQ0MsU0FBUyxJQUFJLHdCQUF3QjtBQUM3RCxNQUFNQyxLQUFLLEdBQUcsSUFBSUwsZ0RBQUssQ0FBQ0MsR0FBRyxDQUFDO0FBQzVCLGlFQUFlSSxLQUFLLEVBQUM7QUFDSiIsInNvdXJjZXMiOlsid2VicGFjazovL2V2ZW50LXF1ZXVlLXB1c2gvLi9zcmMvbGliL3JlZGlzLnRzPzkyNWQiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFJlZGlzIGZyb20gJ2lvcmVkaXMnO1xyXG5jb25zdCB1cmwgPSBwcm9jZXNzLmVudi5SRURJU19VUkwgfHwgJ3JlZGlzOi8vMTI3LjAuMC4xOjYzNzknO1xyXG5jb25zdCByZWRpcyA9IG5ldyBSZWRpcyh1cmwpO1xyXG5leHBvcnQgZGVmYXVsdCByZWRpcztcclxuZXhwb3J0IHsgcmVkaXMgfTtcclxuIl0sIm5hbWVzIjpbIlJlZGlzIiwidXJsIiwicHJvY2VzcyIsImVudiIsIlJFRElTX1VSTCIsInJlZGlzIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(api)/./src/lib/redis.ts\n");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = (__webpack_exec__("(api)/./pages/api/health.ts"));
module.exports = __webpack_exports__;

})();