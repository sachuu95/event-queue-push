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
exports.id = "pages/api/metrics";
exports.ids = ["pages/api/metrics"];
exports.modules = {

/***/ "ioredis":
/*!**************************!*\
  !*** external "ioredis" ***!
  \**************************/
/***/ ((module) => {

module.exports = require("ioredis");

/***/ }),

/***/ "(api)/./pages/api/metrics.ts":
/*!******************************!*\
  !*** ./pages/api/metrics.ts ***!
  \******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ handler)\n/* harmony export */ });\n/* harmony import */ var _src_lib_redis__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../src/lib/redis */ \"(api)/./src/lib/redis.ts\");\n\nasync function handler(_, res) {\n    const keys = [\n        \"metrics:received\",\n        \"metrics:deduped\",\n        \"metrics:sent\",\n        \"metrics:failed\",\n        \"metrics:dlq\"\n    ];\n    const vals = await _src_lib_redis__WEBPACK_IMPORTED_MODULE_0__[\"default\"].mget(...keys);\n    const out = {};\n    keys.forEach((k, i)=>out[k.replace(\"metrics:\", \"\")] = Number(vals[i] || 0));\n    res.json({\n        counters: out\n    });\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFwaSkvLi9wYWdlcy9hcGkvbWV0cmljcy50cy5qcyIsIm1hcHBpbmdzIjoiOzs7OztBQUN3QztBQUN6QixlQUFlQyxPQUFPLENBQUNDLENBQWlCLEVBQUVDLEdBQW9CLEVBQUU7SUFDN0UsTUFBTUMsSUFBSSxHQUFHO1FBQUMsa0JBQWtCO1FBQUMsaUJBQWlCO1FBQUMsY0FBYztRQUFDLGdCQUFnQjtRQUFDLGFBQWE7S0FBQztJQUNqRyxNQUFNQyxJQUFJLEdBQUcsTUFBTUwsMkRBQVUsSUFBSUksSUFBSSxDQUFDO0lBQ3RDLE1BQU1HLEdBQUcsR0FBUSxFQUFFO0lBQ25CSCxJQUFJLENBQUNJLE9BQU8sQ0FBQyxDQUFDQyxDQUFDLEVBQUNDLENBQUMsR0FBSUgsR0FBRyxDQUFDRSxDQUFDLENBQUNFLE9BQU8sQ0FBQyxVQUFVLEVBQUMsRUFBRSxDQUFDLENBQUMsR0FBR0MsTUFBTSxDQUFDUCxJQUFJLENBQUNLLENBQUMsQ0FBQyxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUM7SUFDM0VQLEdBQUcsQ0FBQ1UsSUFBSSxDQUFDO1FBQUVDLFFBQVEsRUFBRVAsR0FBRztLQUFFLENBQUMsQ0FBQztBQUM5QixDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vZXZlbnQtcXVldWUtcHVzaC8uL3BhZ2VzL2FwaS9tZXRyaWNzLnRzP2VkNjkiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHR5cGUgeyBOZXh0QXBpUmVxdWVzdCwgTmV4dEFwaVJlc3BvbnNlIH0gZnJvbSBcIm5leHRcIjtcbmltcG9ydCByZWRpcyBmcm9tIFwiLi4vLi4vc3JjL2xpYi9yZWRpc1wiO1xuZXhwb3J0IGRlZmF1bHQgYXN5bmMgZnVuY3Rpb24gaGFuZGxlcihfOiBOZXh0QXBpUmVxdWVzdCwgcmVzOiBOZXh0QXBpUmVzcG9uc2UpIHtcbiAgY29uc3Qga2V5cyA9IFtcIm1ldHJpY3M6cmVjZWl2ZWRcIixcIm1ldHJpY3M6ZGVkdXBlZFwiLFwibWV0cmljczpzZW50XCIsXCJtZXRyaWNzOmZhaWxlZFwiLFwibWV0cmljczpkbHFcIl07XG4gIGNvbnN0IHZhbHMgPSBhd2FpdCByZWRpcy5tZ2V0KC4uLmtleXMpO1xuICBjb25zdCBvdXQ6IGFueSA9IHt9O1xuICBrZXlzLmZvckVhY2goKGssaSk9PiBvdXRbay5yZXBsYWNlKFwibWV0cmljczpcIixcIlwiKV0gPSBOdW1iZXIodmFsc1tpXSB8fCAwKSk7XG4gIHJlcy5qc29uKHsgY291bnRlcnM6IG91dCB9KTtcbn1cclxuIl0sIm5hbWVzIjpbInJlZGlzIiwiaGFuZGxlciIsIl8iLCJyZXMiLCJrZXlzIiwidmFscyIsIm1nZXQiLCJvdXQiLCJmb3JFYWNoIiwiayIsImkiLCJyZXBsYWNlIiwiTnVtYmVyIiwianNvbiIsImNvdW50ZXJzIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///(api)/./pages/api/metrics.ts\n");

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
var __webpack_exports__ = (__webpack_exec__("(api)/./pages/api/metrics.ts"));
module.exports = __webpack_exports__;

})();