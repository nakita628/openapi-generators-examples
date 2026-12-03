import * as z from 'zod'

export const ErrorResponseSchema = z.object({
  error: z
    .object({
      code: z.string().exactOptional(),
      message: z.string().exactOptional(),
      param: z.string().exactOptional(),
      type: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type ErrorResponseSchema = z.infer<typeof ErrorResponseSchema>
