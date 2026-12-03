import * as z from 'zod'

export const AddShareSchema = z.object({
  recipientDisplayName: z.string(),
  recipientUserId: z.string().exactOptional(),
})

export type AddShareSchema = z.infer<typeof AddShareSchema>

export const ErrorSchema = z.object({ message: z.string() })

export type ErrorSchema = z.infer<typeof ErrorSchema>

export const ValidationErrorSchema = z.intersection(
  ErrorSchema,
  z.object({
    validationErrors: z.array(z.object({ name: z.string(), message: z.string().nullable() })),
  }),
)

export type ValidationErrorSchema = z.infer<typeof ValidationErrorSchema>
