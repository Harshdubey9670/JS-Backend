class ApiRes {
  constructor(statusCode, data, message = "SUCCESS") {
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
    this.success = statusCode < 400;
  }
}
export { ApiRes }
