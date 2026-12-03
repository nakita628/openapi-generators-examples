import * as v from 'valibot'

export const AuthentiqIDSchema = v.pipe(
  v.object({
    devtoken: v.optional(v.pipe(v.string(), v.description('device token for push messages'))),
    sub: v.pipe(v.string(), v.description('UUID and public signing key')),
  }),
  v.description('Authentiq ID in JWT format, self-signed.\n'),
)

export type AuthentiqIDSchema = v.InferOutput<typeof AuthentiqIDSchema>

export const ClaimsSchema = v.pipe(
  v.object({
    email: v.optional(v.pipe(v.string(), v.description(''))),
    phone: v.optional(v.pipe(v.string(), v.description(''))),
    scope: v.pipe(v.string(), v.description('claim scope')),
    sub: v.pipe(v.string(), v.description('UUID')),
    type: v.optional(v.pipe(v.string(), v.description(''))),
  }),
  v.description('Claim in JWT format, self- or issuer-signed. \n'),
)

export type ClaimsSchema = v.InferOutput<typeof ClaimsSchema>

export const ErrorSchema = v.object({
  detail: v.optional(v.string()),
  error: v.pipe(v.number(), v.integer()),
  title: v.optional(v.string()),
  type: v.optional(v.pipe(v.string(), v.description('unique uri for this error'))),
})

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const PushTokenSchema = v.pipe(
  v.object({
    aud: v.pipe(v.string(), v.description('audience (URI)')),
    exp: v.optional(v.pipe(v.number(), v.integer())),
    iat: v.optional(v.pipe(v.number(), v.integer())),
    iss: v.pipe(v.string(), v.description('issuer (URI)')),
    nbf: v.optional(v.pipe(v.number(), v.integer())),
    sub: v.pipe(v.string(), v.description('UUID and public signing key')),
  }),
  v.description('PushToken in JWT format, self-signed. \n'),
)

export type PushTokenSchema = v.InferOutput<typeof PushTokenSchema>
