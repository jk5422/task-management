export const asyncHandler = (fn: Function) => async (...args: []) => {
    try {
        return await fn(...args);
    } catch (error) {
        console.error("Error While Execute Async Function Handler", error);
        throw error;
    }
}