import { type } from 'arktype'

export const _401ResponseSchema = type({ 'detail?': 'string', 'title?': 'string' })

export type _401ResponseSchema = typeof _401ResponseSchema.infer

export const _403ResponseSchema = type({ 'title?': 'string' })

export type _403ResponseSchema = typeof _403ResponseSchema.infer

export const AccountResponseSchema = type({
  'access_token?': type('string').describe('The provider access token (only for `messenger`)'),
  api_key: type('string').describe('The external api key for this account'),
  'applications?': type('string[]').describe('The array of associated application ids'),
  external_id: type('string').describe('The external identifier for this account'),
  'name?': type('string').describe('The account name'),
  provider: type("'messenger' | 'viber_service_msg' | 'whatsapp'").describe(
    'The provider (will be one of `messenger, viber_service_msg, whatsapp`).',
  ),
})

export type AccountResponseSchema = typeof AccountResponseSchema.infer

export const MessengerAccountResponseSchema = type({
  access_token: type('string').describe('The provider access token'),
  api_key: type('string').describe('The external api key for this account'),
  'applications?': type('string[]').describe('The array of associated application ids'),
  external_id: type('string').describe('The external identifier for this account'),
  'name?': type('string').describe('The account name'),
  provider: type('string').describe('The provider (will be `messenger`).'),
})

export type MessengerAccountResponseSchema = typeof MessengerAccountResponseSchema.infer

export const VSMAccountResponseSchema = type({
  api_key: type('string').describe('The external api key for this account'),
  'applications?': type('string[]').describe('The array of associated application ids'),
  external_id: type('string').describe('The external identifier for this account'),
  'name?': type('string').describe('The account name'),
  provider: type('string').describe('The provider (will be `viber_service_msg`).'),
})

export type VSMAccountResponseSchema = typeof VSMAccountResponseSchema.infer

export const WAAccountResponseSchema = type({
  api_key: type('string').describe('The external api key for this account'),
  'applications?': type('string[]').describe('The array of associated application ids'),
  external_id: type('string').describe('The external identifier for this account'),
  'name?': type('string').describe('The account name'),
  provider: type('string').describe('The provider (will be `whatsapp`).'),
})

export type WAAccountResponseSchema = typeof WAAccountResponseSchema.infer

export const GetAllAccountResponseSchema = type(
  type(MessengerAccountResponseSchema).and(VSMAccountResponseSchema),
).and(WAAccountResponseSchema)

export type GetAllAccountResponseSchema = typeof GetAllAccountResponseSchema.infer
