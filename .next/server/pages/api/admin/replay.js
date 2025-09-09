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
exports.id = "pages/api/admin/replay";
exports.ids = ["pages/api/admin/replay"];
exports.modules = {

/***/ "ioredis":
/*!**************************!*\
  !*** external "ioredis" ***!
  \**************************/
/***/ ((module) => {

module.exports = require("ioredis");

/***/ }),

/***/ "(api)/./pages/api/admin/replay.ts":
/*!***********************************!*\
  !*** ./pages/api/admin/replay.ts ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ handler)\n/* harmony export */ });\n/* harmony import */ var _src_lib_redis__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../src/lib/redis */ \"(api)/./src/lib/redis.ts\");\n\nasync function handler(req, res) {\n    if (req.method !== \"POST\") return res.status(405).end();\n    const body = req.body || {};\n    const event_id = body.event_id;\n    if (!event_id) return res.status(400).json({\n        error: \"missing event_id\"\n    });\n    const dlq = await _src_lib_redis__WEBPACK_IMPORTED_MODULE_0__[\"default\"].xrange(\"orders-dlq\", \"-\", \"+\", \"COUNT\", 100);\n    for (const [id, fields] of dlq){\n        const obj = {};\n        for(let i = 0; i < fields.length; i += 2)obj[fields[i]] = fields[i + 1];\n        if (obj.event_id === event_id) {\n            await _src_lib_redis__WEBPACK_IMPORTED_MODULE_0__[\"default\"].xadd(\"orders-stream\", \"*\", \"event_id\", event_id, \"body\", obj.body, \"type\", \"order.created\");\n            await _src_lib_redis__WEBPACK_IMPORTED_MODULE_0__[\"default\"].hset(`event:status:${event_id}`, \"status\", \"queued\");\n            await _src_lib_redis__WEBPACK_IMPORTED_MODULE_0__[\"default\"].incr(\"metrics:received\");\n            return res.json({\n                ok: true\n            });\n        }\n    }\n    const raw = await _src_lib_redis__WEBPACK_IMPORTED_MODULE_0__[\"default\"].get(`event:raw:${event_id}`);\n    if (raw) {\n        await _src_lib_redis__WEBPACK_IMPORTED_MODULE_0__[\"default\"].xadd(\"orders-stream\", \"*\", \"event_id\", event_id, \"body\", raw, \"type\", \"order.created\");\n        await _src_lib_redis__WEBPACK_IMPORTED_MODULE_0__[\"default\"].hset(`event:status:${event_id}`, \"status\", \"queued\");\n        await _src_lib_redis__WEBPACK_IMPORTED_MODULE_0__[\"default\"].incr(\"metrics:received\");\n        return res.json({\n            ok: true\n        });\n    }\n    res.status(404).json({\n        error: \"not found\"\n    });\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKGFwaSkvLi9wYWdlcy9hcGkvYWRtaW4vcmVwbGF5LnRzLmpzIiwibWFwcGluZ3MiOiI7Ozs7O0FBQzJDO0FBRTVCLGVBQWVDLE9BQU8sQ0FBQ0MsR0FBbUIsRUFBRUMsR0FBb0IsRUFBRTtJQUMvRSxJQUFJRCxHQUFHLENBQUNFLE1BQU0sS0FBSyxNQUFNLEVBQUUsT0FBT0QsR0FBRyxDQUFDRSxNQUFNLENBQUMsR0FBRyxDQUFDLENBQUNDLEdBQUcsRUFBRSxDQUFDO0lBQ3hELE1BQU1DLElBQUksR0FBR0wsR0FBRyxDQUFDSyxJQUFJLElBQUksRUFBRTtJQUMzQixNQUFNQyxRQUFRLEdBQUdELElBQUksQ0FBQ0MsUUFBUTtJQUM5QixJQUFJLENBQUNBLFFBQVEsRUFBRSxPQUFPTCxHQUFHLENBQUNFLE1BQU0sQ0FBQyxHQUFHLENBQUMsQ0FBQ0ksSUFBSSxDQUFDO1FBQUVDLEtBQUssRUFBRSxrQkFBa0I7S0FBRSxDQUFDLENBQUM7SUFDMUUsTUFBTUMsR0FBRyxHQUFHLE1BQU1YLDZEQUFZLENBQUMsWUFBWSxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsT0FBTyxFQUFFLEdBQUcsQ0FBQztJQUNwRSxLQUFLLE1BQU0sQ0FBQ2EsRUFBRSxFQUFFQyxNQUFNLENBQUMsSUFBSUgsR0FBRyxDQUFFO1FBQzlCLE1BQU1JLEdBQUcsR0FBUSxFQUFFO1FBQ25CLElBQUssSUFBSUMsQ0FBQyxHQUFHLENBQUMsRUFBRUEsQ0FBQyxHQUFHRixNQUFNLENBQUNHLE1BQU0sRUFBRUQsQ0FBQyxJQUFJLENBQUMsQ0FBRUQsR0FBRyxDQUFDRCxNQUFNLENBQUNFLENBQUMsQ0FBQyxDQUFDLEdBQUdGLE1BQU0sQ0FBQ0UsQ0FBQyxHQUFHLENBQUMsQ0FBQyxDQUFDO1FBQzFFLElBQUlELEdBQUcsQ0FBQ1AsUUFBUSxLQUFLQSxRQUFRLEVBQUU7WUFDN0IsTUFBTVIsMkRBQVUsQ0FBQyxlQUFlLEVBQUUsR0FBRyxFQUFFLFVBQVUsRUFBRVEsUUFBUSxFQUFFLE1BQU0sRUFBRU8sR0FBRyxDQUFDUixJQUFJLEVBQUUsTUFBTSxFQUFFLGVBQWUsQ0FBQyxDQUFDO1lBQ3hHLE1BQU1QLDJEQUFVLENBQUMsQ0FBQyxhQUFhLEVBQUVRLFFBQVEsQ0FBQyxDQUFDLEVBQUUsUUFBUSxFQUFFLFFBQVEsQ0FBQyxDQUFDO1lBQ2pFLE1BQU1SLDJEQUFVLENBQUMsa0JBQWtCLENBQUMsQ0FBQztZQUNyQyxPQUFPRyxHQUFHLENBQUNNLElBQUksQ0FBQztnQkFBRVksRUFBRSxFQUFFLElBQUk7YUFBRSxDQUFDLENBQUM7UUFDaEMsQ0FBQztJQUNILENBQUM7SUFDRCxNQUFNQyxHQUFHLEdBQUcsTUFBTXRCLDBEQUFTLENBQUMsQ0FBQyxVQUFVLEVBQUVRLFFBQVEsQ0FBQyxDQUFDLENBQUM7SUFDcEQsSUFBSWMsR0FBRyxFQUFFO1FBQ1AsTUFBTXRCLDJEQUFVLENBQUMsZUFBZSxFQUFFLEdBQUcsRUFBRSxVQUFVLEVBQUVRLFFBQVEsRUFBRSxNQUFNLEVBQUVjLEdBQUcsRUFBRSxNQUFNLEVBQUUsZUFBZSxDQUFDLENBQUM7UUFDbkcsTUFBTXRCLDJEQUFVLENBQUMsQ0FBQyxhQUFhLEVBQUVRLFFBQVEsQ0FBQyxDQUFDLEVBQUUsUUFBUSxFQUFFLFFBQVEsQ0FBQyxDQUFDO1FBQ2pFLE1BQU1SLDJEQUFVLENBQUMsa0JBQWtCLENBQUMsQ0FBQztRQUNyQyxPQUFPRyxHQUFHLENBQUNNLElBQUksQ0FBQztZQUFFWSxFQUFFLEVBQUUsSUFBSTtTQUFFLENBQUMsQ0FBQztJQUNoQyxDQUFDO0lBQ0RsQixHQUFHLENBQUNFLE1BQU0sQ0FBQyxHQUFHLENBQUMsQ0FBQ0ksSUFBSSxDQUFDO1FBQUVDLEtBQUssRUFBRSxXQUFXO0tBQUUsQ0FBQyxDQUFDO0FBQy9DLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9ldmVudC1xdWV1ZS1wdXNoLy4vcGFnZXMvYXBpL2FkbWluL3JlcGxheS50cz9mYWYzIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCB7IE5leHRBcGlSZXF1ZXN0LCBOZXh0QXBpUmVzcG9uc2UgfSBmcm9tIFwibmV4dFwiO1xuaW1wb3J0IHJlZGlzIGZyb20gXCIuLi8uLi8uLi9zcmMvbGliL3JlZGlzXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGFzeW5jIGZ1bmN0aW9uIGhhbmRsZXIocmVxOiBOZXh0QXBpUmVxdWVzdCwgcmVzOiBOZXh0QXBpUmVzcG9uc2UpIHtcbiAgaWYgKHJlcS5tZXRob2QgIT09IFwiUE9TVFwiKSByZXR1cm4gcmVzLnN0YXR1cyg0MDUpLmVuZCgpO1xuICBjb25zdCBib2R5ID0gcmVxLmJvZHkgfHwge307XG4gIGNvbnN0IGV2ZW50X2lkID0gYm9keS5ldmVudF9pZDtcbiAgaWYgKCFldmVudF9pZCkgcmV0dXJuIHJlcy5zdGF0dXMoNDAwKS5qc29uKHsgZXJyb3I6IFwibWlzc2luZyBldmVudF9pZFwiIH0pO1xuICBjb25zdCBkbHEgPSBhd2FpdCByZWRpcy54cmFuZ2UoXCJvcmRlcnMtZGxxXCIsIFwiLVwiLCBcIitcIiwgXCJDT1VOVFwiLCAxMDApO1xuICBmb3IgKGNvbnN0IFtpZCwgZmllbGRzXSBvZiBkbHEpIHtcbiAgICBjb25zdCBvYmo6IGFueSA9IHt9O1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgZmllbGRzLmxlbmd0aDsgaSArPSAyKSBvYmpbZmllbGRzW2ldXSA9IGZpZWxkc1tpICsgMV07XG4gICAgaWYgKG9iai5ldmVudF9pZCA9PT0gZXZlbnRfaWQpIHtcbiAgICAgIGF3YWl0IHJlZGlzLnhhZGQoXCJvcmRlcnMtc3RyZWFtXCIsIFwiKlwiLCBcImV2ZW50X2lkXCIsIGV2ZW50X2lkLCBcImJvZHlcIiwgb2JqLmJvZHksIFwidHlwZVwiLCBcIm9yZGVyLmNyZWF0ZWRcIik7XG4gICAgICBhd2FpdCByZWRpcy5oc2V0KGBldmVudDpzdGF0dXM6JHtldmVudF9pZH1gLCBcInN0YXR1c1wiLCBcInF1ZXVlZFwiKTtcbiAgICAgIGF3YWl0IHJlZGlzLmluY3IoXCJtZXRyaWNzOnJlY2VpdmVkXCIpO1xuICAgICAgcmV0dXJuIHJlcy5qc29uKHsgb2s6IHRydWUgfSk7XG4gICAgfVxuICB9XG4gIGNvbnN0IHJhdyA9IGF3YWl0IHJlZGlzLmdldChgZXZlbnQ6cmF3OiR7ZXZlbnRfaWR9YCk7XG4gIGlmIChyYXcpIHtcbiAgICBhd2FpdCByZWRpcy54YWRkKFwib3JkZXJzLXN0cmVhbVwiLCBcIipcIiwgXCJldmVudF9pZFwiLCBldmVudF9pZCwgXCJib2R5XCIsIHJhdywgXCJ0eXBlXCIsIFwib3JkZXIuY3JlYXRlZFwiKTtcbiAgICBhd2FpdCByZWRpcy5oc2V0KGBldmVudDpzdGF0dXM6JHtldmVudF9pZH1gLCBcInN0YXR1c1wiLCBcInF1ZXVlZFwiKTtcbiAgICBhd2FpdCByZWRpcy5pbmNyKFwibWV0cmljczpyZWNlaXZlZFwiKTtcbiAgICByZXR1cm4gcmVzLmpzb24oeyBvazogdHJ1ZSB9KTtcbiAgfVxuICByZXMuc3RhdHVzKDQwNCkuanNvbih7IGVycm9yOiBcIm5vdCBmb3VuZFwiIH0pO1xufVxyXG4iXSwibmFtZXMiOlsicmVkaXMiLCJoYW5kbGVyIiwicmVxIiwicmVzIiwibWV0aG9kIiwic3RhdHVzIiwiZW5kIiwiYm9keSIsImV2ZW50X2lkIiwianNvbiIsImVycm9yIiwiZGxxIiwieHJhbmdlIiwiaWQiLCJmaWVsZHMiLCJvYmoiLCJpIiwibGVuZ3RoIiwieGFkZCIsImhzZXQiLCJpbmNyIiwib2siLCJyYXciLCJnZXQiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(api)/./pages/api/admin/replay.ts\n");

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
var __webpack_require__ = require("../../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = (__webpack_exec__("(api)/./pages/api/admin/replay.ts"));
module.exports = __webpack_exports__;

})();