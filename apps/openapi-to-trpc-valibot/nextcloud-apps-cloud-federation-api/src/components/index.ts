import * as v from 'valibot'

export const AddShareSchema = v.object({
  recipientDisplayName: v.string(),
  recipientUserId: v.optional(v.string()),
})

export type AddShareSchema = v.InferOutput<typeof AddShareSchema>

export const ErrorSchema = v.object({ message: v.string() })

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const ValidationErrorSchema = v.intersect([
  ErrorSchema,
  v.object({
    validationErrors: v.array(v.object({ name: v.string(), message: v.nullable(v.string()) })),
  }),
])

export type ValidationErrorSchema = v.InferOutput<typeof ValidationErrorSchema>
