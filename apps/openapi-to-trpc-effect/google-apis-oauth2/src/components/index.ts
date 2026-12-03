import { Effect, Schema } from 'effect'

export const TokeninfoSchema = Schema.Struct({
  audience: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Who is the intended audience for this token. In general the same as issued_to.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email address of the user. Present only if the email scope is present in the request.',
    }),
  ),
  expires_in: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The expiry time of the token, as number of seconds left until expiry.',
    }),
  ),
  issued_to: Schema.optionalKey(
    Schema.String.annotate({
      description: 'To whom was the token issued to. In general the same as audience.',
    }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The space separated list of scopes granted to this token.',
    }),
  ),
  user_id: Schema.optionalKey(Schema.String.annotate({ description: 'The obfuscated user id.' })),
  verified_email: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean flag which is true if the email address is verified. Present only if the email scope is present in the request.',
    }),
  ),
})

export type TokeninfoSchema = Schema.Schema.Type<typeof TokeninfoSchema>

export const UserinfoSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String.annotate({ description: "The user's email address." })),
  family_name: Schema.optionalKey(Schema.String.annotate({ description: "The user's last name." })),
  gender: Schema.optionalKey(Schema.String.annotate({ description: "The user's gender." })),
  given_name: Schema.optionalKey(Schema.String.annotate({ description: "The user's first name." })),
  hd: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The hosted domain e.g. example.com if the user is Google apps user.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The obfuscated ID of the user.' })),
  link: Schema.optionalKey(Schema.String.annotate({ description: 'URL of the profile page.' })),
  locale: Schema.optionalKey(
    Schema.String.annotate({ description: "The user's preferred locale." }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: "The user's full name." })),
  picture: Schema.optionalKey(
    Schema.String.annotate({ description: "URL of the user's picture image." }),
  ),
  verified_email: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      "Boolean flag which is true if the email address is verified. Always verified because we only return the user's primary email address.",
  }),
})

export type UserinfoSchema = Schema.Schema.Type<typeof UserinfoSchema>
