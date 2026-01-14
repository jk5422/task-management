import { HTTP_STATUS } from "../constants/status-code";
import User from "../models/User"
import { ApiError } from "../utils/apiError";
import { signToken } from "../utils/jwt";
import { comparePassword, hashPassword } from "../utils/password";


export const registerUserService = async (data: any) => {
    const exists = await User.findOne({ email: data?.email });

    if (exists) {
        throw new ApiError(HTTP_STATUS.BAD_REQUEST, "User Already Exist");
    }

    const hashedPassword = await hashPassword(data?.password);

    const user = await User.create({ ...data, password: hashedPassword });
    const token = signToken({ id: user._id });

    return { user, token };
}

export const loginUserService = async (data: any) => {
    const user = await User.findOne({ email: data?.email });
    if (!user) {
        throw new ApiError(HTTP_STATUS.UNAUTHORIZED, "User Not Found");
    }

    const isMatch = await comparePassword(data?.password, user?.password);
    if (!isMatch) {
        throw new ApiError(HTTP_STATUS.UNAUTHORIZED, "Invalid Credentials");
    }


    const token = signToken({ id: user._id });
    return { user, token };
}