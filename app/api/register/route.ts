import { registerUserController } from "@/server/controllers/auth.controller";
import { connectDB } from "@/server/db/connect";

export async function POST(req: Request) {
    await connectDB();
    return registerUserController(req);
}