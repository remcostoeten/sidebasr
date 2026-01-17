/**
 * Validated environment variable loader.
 * Access process.env only through this function.
 */
export function importEnv() {
    // In a real scenario, we would validate these with a schema (like zod).
    // For now, we manually check existence if needed and return a readonly object.

    const env = {
        // DATABASE_URL: process.env.DATABASE_URL, // Example
        NODE_ENV: process.env.NODE_ENV || 'development',
    }

    // Example validation
    // if (!env.DATABASE_URL) throw new Error("Missing DATABASE_URL")

    return Object.freeze(env)
}
