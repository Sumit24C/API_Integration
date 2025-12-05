class ApiError extends Error {
    constructor(
        statusCode,
        message = "Something went wrong",
        stack = [],
        errors = []
    ) {
        super(message)
        this.status = statusCode
        this.data = null
        this.message = message || "something went wrong"
        this.success = false
        this.errors = errors

        if (stack) {
            this.stack = stack;
        } else {
            Error.captureStackTrace(this, this.constructor);
        }
    }

    toJSON() {
        return {
            status: this.status,
            message: this.message,  
            success: false,
            data: null,
            errors: this.errors
        };
    }
}

export { ApiError }