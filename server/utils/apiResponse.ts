import { HTTP_STATUS } from "../constants/status-code";

type ApiResponseParams = {
    data?: any;
    message?: string;
    statusCode?: number;
    errors?: any;
    success?: boolean;
};


export const apiResponse = ({ success = true, data = null, message = "", statusCode = HTTP_STATUS.OK, errors = "" }: ApiResponseParams) => {
    return Response.json({
        success,
        data,
        message,
        errors
    }, { status: statusCode })
}