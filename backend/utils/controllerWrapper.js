import asyncHandler from "express-async-handler";
export const controllerWrapper = (fn) => asyncHandler(fn);