import * as v from 'valibot'

export const ErrorResponseSchema = v.partial(
  v.object({
    error: v.partial(
      v.object({ code: v.string(), message: v.string(), param: v.string(), type: v.string() }),
    ),
  }),
)

export type ErrorResponseSchema = v.InferOutput<typeof ErrorResponseSchema>
