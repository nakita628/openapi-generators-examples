import { type } from 'arktype'

export const TokeninfoSchema = type({
  'audience?': type('string').describe(
    'Who is the intended audience for this token. In general the same as issued_to.',
  ),
  'email?': type('string').describe(
    'The email address of the user. Present only if the email scope is present in the request.',
  ),
  'expires_in?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The expiry time of the token, as number of seconds left until expiry.',
  ),
  'issued_to?': type('string').describe(
    'To whom was the token issued to. In general the same as audience.',
  ),
  'scope?': type('string').describe('The space separated list of scopes granted to this token.'),
  'user_id?': type('string').describe('The obfuscated user id.'),
  'verified_email?': type('boolean').describe(
    'Boolean flag which is true if the email address is verified. Present only if the email scope is present in the request.',
  ),
})

export type TokeninfoSchema = typeof TokeninfoSchema.infer

export const UserinfoSchema = type({
  'email?': type('string').describe("The user's email address."),
  'family_name?': type('string').describe("The user's last name."),
  'gender?': type('string').describe("The user's gender."),
  'given_name?': type('string').describe("The user's first name."),
  'hd?': type('string').describe(
    'The hosted domain e.g. example.com if the user is Google apps user.',
  ),
  'id?': type('string').describe('The obfuscated ID of the user.'),
  'link?': type('string').describe('URL of the profile page.'),
  'locale?': type('string').describe("The user's preferred locale."),
  'name?': type('string').describe("The user's full name."),
  'picture?': type('string').describe("URL of the user's picture image."),
  'verified_email?': type('boolean').describe(
    "Boolean flag which is true if the email address is verified. Always verified because we only return the user's primary email address.",
  ),
})

export type UserinfoSchema = typeof UserinfoSchema.infer
