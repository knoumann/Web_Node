//404 Error handling for the api's
export const sendResponse = (
  res,
  statusCode,
  success,
  message,
  data = null
) => {
  res.status(statusCode).json({ success, message, data });
};
