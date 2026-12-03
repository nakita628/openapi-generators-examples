import * as v from 'valibot'

export const TokeninfoSchema = v.partial(
  v.object({
    audience: v.pipe(
      v.string(),
      v.description(
        'Who is the intended audience for this token. In general the same as issued_to.',
      ),
    ),
    email: v.pipe(
      v.string(),
      v.description(
        'The email address of the user. Present only if the email scope is present in the request.',
      ),
    ),
    expires_in: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The expiry time of the token, as number of seconds left until expiry.'),
    ),
    issued_to: v.pipe(
      v.string(),
      v.description('To whom was the token issued to. In general the same as audience.'),
    ),
    scope: v.pipe(
      v.string(),
      v.description('The space separated list of scopes granted to this token.'),
    ),
    user_id: v.pipe(v.string(), v.description('The obfuscated user id.')),
    verified_email: v.pipe(
      v.boolean(),
      v.description(
        'Boolean flag which is true if the email address is verified. Present only if the email scope is present in the request.',
      ),
    ),
  }),
)

export type TokeninfoSchema = v.InferOutput<typeof TokeninfoSchema>

export const UserinfoSchema = v.object({
  email: v.optional(v.pipe(v.string(), v.description("The user's email address."))),
  family_name: v.optional(v.pipe(v.string(), v.description("The user's last name."))),
  gender: v.optional(v.pipe(v.string(), v.description("The user's gender."))),
  given_name: v.optional(v.pipe(v.string(), v.description("The user's first name."))),
  hd: v.optional(
    v.pipe(
      v.string(),
      v.description('The hosted domain e.g. example.com if the user is Google apps user.'),
    ),
  ),
  id: v.optional(v.pipe(v.string(), v.description('The obfuscated ID of the user.'))),
  link: v.optional(v.pipe(v.string(), v.description('URL of the profile page.'))),
  locale: v.optional(v.pipe(v.string(), v.description("The user's preferred locale."))),
  name: v.optional(v.pipe(v.string(), v.description("The user's full name."))),
  picture: v.optional(v.pipe(v.string(), v.description("URL of the user's picture image."))),
  verified_email: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      "Boolean flag which is true if the email address is verified. Always verified because we only return the user's primary email address.",
    ),
  ),
})

export type UserinfoSchema = v.InferOutput<typeof UserinfoSchema>
