import * as z from 'zod'

export const TokeninfoSchema = z.object({
  audience: z
    .string()
    .meta({
      description: 'Who is the intended audience for this token. In general the same as issued_to.',
    })
    .exactOptional(),
  email: z
    .string()
    .meta({
      description:
        'The email address of the user. Present only if the email scope is present in the request.',
    })
    .exactOptional(),
  expires_in: z
    .int32()
    .meta({ description: 'The expiry time of the token, as number of seconds left until expiry.' })
    .exactOptional(),
  issued_to: z
    .string()
    .meta({ description: 'To whom was the token issued to. In general the same as audience.' })
    .exactOptional(),
  scope: z
    .string()
    .meta({ description: 'The space separated list of scopes granted to this token.' })
    .exactOptional(),
  user_id: z.string().meta({ description: 'The obfuscated user id.' }).exactOptional(),
  verified_email: z
    .boolean()
    .meta({
      description:
        'Boolean flag which is true if the email address is verified. Present only if the email scope is present in the request.',
    })
    .exactOptional(),
})

export type TokeninfoSchema = z.infer<typeof TokeninfoSchema>

export const UserinfoSchema = z.object({
  email: z.string().meta({ description: "The user's email address." }).exactOptional(),
  family_name: z.string().meta({ description: "The user's last name." }).exactOptional(),
  gender: z.string().meta({ description: "The user's gender." }).exactOptional(),
  given_name: z.string().meta({ description: "The user's first name." }).exactOptional(),
  hd: z
    .string()
    .meta({ description: 'The hosted domain e.g. example.com if the user is Google apps user.' })
    .exactOptional(),
  id: z.string().meta({ description: 'The obfuscated ID of the user.' }).exactOptional(),
  link: z.string().meta({ description: 'URL of the profile page.' }).exactOptional(),
  locale: z.string().meta({ description: "The user's preferred locale." }).exactOptional(),
  name: z.string().meta({ description: "The user's full name." }).exactOptional(),
  picture: z.string().meta({ description: "URL of the user's picture image." }).exactOptional(),
  verified_email: z
    .boolean()
    .default(true)
    .meta({
      description:
        "Boolean flag which is true if the email address is verified. Always verified because we only return the user's primary email address.",
    })
    .exactOptional(),
})

export type UserinfoSchema = z.infer<typeof UserinfoSchema>
