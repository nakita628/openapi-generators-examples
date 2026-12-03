import { type } from 'arktype'

export const AuthentiqIDSchema = type({
  'devtoken?': type('string').describe('device token for push messages'),
  sub: type('string').describe('UUID and public signing key'),
}).describe('Authentiq ID in JWT format, self-signed.\n')

export type AuthentiqIDSchema = typeof AuthentiqIDSchema.infer

export const ClaimsSchema = type({
  'email?': type('string').describe(''),
  'phone?': type('string').describe(''),
  scope: type('string').describe('claim scope'),
  sub: type('string').describe('UUID'),
  'type?': type('string').describe(''),
}).describe('Claim in JWT format, self- or issuer-signed. \n')

export type ClaimsSchema = typeof ClaimsSchema.infer

export const ErrorSchema = type({
  'detail?': 'string',
  error: 'number.integer',
  'title?': 'string',
  'type?': type('string').describe('unique uri for this error'),
})

export type ErrorSchema = typeof ErrorSchema.infer

export const PushTokenSchema = type({
  aud: type('string').describe('audience (URI)'),
  'exp?': 'number.integer',
  'iat?': 'number.integer',
  iss: type('string').describe('issuer (URI)'),
  'nbf?': 'number.integer',
  sub: type('string').describe('UUID and public signing key'),
}).describe('PushToken in JWT format, self-signed. \n')

export type PushTokenSchema = typeof PushTokenSchema.infer
