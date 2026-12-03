import * as v from 'valibot'

export const ErrorResponseSchema = v.object({
  error: v.partial(
    v.object({
      code: v.pipe(v.string(), v.description('A machine-readable error code')),
      message: v.pipe(v.string(), v.description('A human-readable error message')),
    }),
  ),
})

export type ErrorResponseSchema = v.InferOutput<typeof ErrorResponseSchema>

export const RedirectResponseSchema = v.object({
  location: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL to follow for the long running request'),
  ),
  message: v.pipe(
    v.string(),
    v.description('A human-readable message indicating the need to follow the redirect'),
  ),
})

export type RedirectResponseSchema = v.InferOutput<typeof RedirectResponseSchema>

export const RenderRequestSchema = v.union([v.any(), v.any()])

export type RenderRequestSchema = v.InferOutput<typeof RenderRequestSchema>

export const RenderResponseSchema = v.partial(
  v.object({
    renderUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The URL where the rendered output is stored'),
    ),
    size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The size of the rendered output in bytes'),
    ),
  }),
)

export type RenderResponseSchema = v.InferOutput<typeof RenderResponseSchema>
