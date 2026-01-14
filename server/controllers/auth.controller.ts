import { HTTP_STATUS } from "../constants/status-code";
import { loginUserService, registerUserService } from "../services/auth.service";
import { apiResponse } from "../utils/apiResponse";
import { asyncHandler } from "../utils/asyncHandler";
import { sanitizeInput } from "../utils/sanitize";
import { loginSchema, registerSchema } from "../validators/auth.schema";

export const registerUserController = asyncHandler(async (req: Request) => {
    const body = sanitizeInput(await req.json());
    const data = registerSchema.parse(body);

    const result = await registerUserService(data);

    const response = apiResponse({ data: { user: result.user }, statusCode: HTTP_STATUS.CREATED, message: "Registered successfully" })

    response.cookies.set("token", result.token, { httpOnly: true, secure: true, sameSite: 'strict' })

    return response;
})


export const loginUserController = asyncHandler(async (req: Request) => {
    const body = await req.json();
    const data = loginSchema.parse(body);

    const result = await loginUserService(data);

    const response = apiResponse({ data: { user: result.user }, message: "Login Successful" })

    response.cookies.set("token", result.token, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
    });

    return response;
})