import * as v from 'valibot'

export const ResponseSchema = v.object({ data: v.object({}), success: v.boolean() })

export type ResponseSchema = v.InferOutput<typeof ResponseSchema>

export const AuthenticationTokenResponseSchema = v.intersect([
  ResponseSchema,
  v.partial(v.object({ data: v.object({ token: v.string() }) })),
])

export type AuthenticationTokenResponseSchema = v.InferOutput<
  typeof AuthenticationTokenResponseSchema
>
