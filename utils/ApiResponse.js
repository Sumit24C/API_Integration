class ApiResponse {
    constructor(
        statusCode,
        data,
        message = "",
        error = ""
    ) {
        this.data = data
        this.status = statusCode
        this.message = message
        this.success = !(statusCode >= 400 && statusCode <= 500)

        if (statusCode >=  400 && statusCode <= 500) {
            this.error = error
        }
    }
}

export { ApiResponse }