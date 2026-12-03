import * as z from 'zod'

export const ValidationErrorSchema = z.object({
  loc: z.array(z.string()),
  msg: z.string(),
  type: z.string(),
})

export type ValidationErrorSchema = z.infer<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = z.object({
  detail: z.array(ValidationErrorSchema).exactOptional(),
})

export type HTTPValidationErrorSchema = z.infer<typeof HTTPValidationErrorSchema>

export const SerpDataSchema = z.object({ query: z.string(), website: z.string() })

export type SerpDataSchema = z.infer<typeof SerpDataSchema>
