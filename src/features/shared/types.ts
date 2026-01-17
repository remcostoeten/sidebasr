/**
 * Represents a universally unique identifier.
 */
export type UUID = string & { readonly __brand: "UUID" }

/**
 * Represents an ISO 8601 string timestamp.
 */
export type Time = string & { readonly __brand: "Time" }
