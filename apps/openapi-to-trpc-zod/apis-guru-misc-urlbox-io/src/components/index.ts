import * as z from 'zod'

export const ErrorResponseSchema = z.object({
  error: z.object({
    code: z.string().meta({ description: 'A machine-readable error code' }).exactOptional(),
    message: z.string().meta({ description: 'A human-readable error message' }).exactOptional(),
  }),
})

export type ErrorResponseSchema = z.infer<typeof ErrorResponseSchema>

export const RedirectResponseSchema = z.object({
  location: z.url().meta({ description: 'The URL to follow for the long running request' }),
  message: z
    .string()
    .meta({ description: 'A human-readable message indicating the need to follow the redirect' }),
})

export type RedirectResponseSchema = z.infer<typeof RedirectResponseSchema>

export const RenderRequestSchema = z.xor([z.any(), z.any()])

export type RenderRequestSchema = z.infer<typeof RenderRequestSchema>

export const RenderResponseSchema = z.object({
  renderUrl: z
    .url()
    .meta({ description: 'The URL where the rendered output is stored' })
    .exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The size of the rendered output in bytes' })
    .exactOptional(),
})

export type RenderResponseSchema = z.infer<typeof RenderResponseSchema>
