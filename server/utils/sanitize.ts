export const sanitizeInput = (input: any) => {
    if (typeof input !== "object" || input === null) return input;

    const sanitized: any = {};

    for (const key in input) {
        let value = input[key];

        if (typeof value === "string") {
            value = value.trim();            // remove extra spaces
            value = value.replace(/<[^>]*>?/gm, ""); // remove HTML tags
        }

        sanitized[key] = value;
    }

    return sanitized;
};
