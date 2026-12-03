import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  WebauthnAssertBodySchema,
  WebauthnAssertionSchema,
  WebauthnCreateBodySchema,
  WebauthnCreatedCredentialSchema,
  WebauthnCredentialSchema,
} from '../components'

export const postWebauthnCreate = os
  .route({
    method: 'POST',
    path: '/webauthn/create',
    summary: 'Create a passkey on an item',
    description:
      "TeamPass acts as the authenticator: it generates an ES256 key pair, stores the private key encrypted like an item password and returns what the extension needs to build the PublicKeyCredential. Needs the update right and edit access to the item's folder. Returns 503 while passkey support is disabled.",
    successStatus: 201,
    successDescription: 'Passkey created',
  })
  .input(WebauthnCreateBodySchema)
  .output(WebauthnCreatedCredentialSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebauthnList = os
  .route({
    method: 'GET',
    path: '/webauthn/list',
    summary: 'List usable passkeys',
    description:
      'Passkeys on items the caller can read, whose keys have reached the caller. At least one filter is mandatory.',
    successDescription: 'Passkeys, possibly empty',
  })
  .input(
    type({
      'rp_id?': type('string'),
      'item_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(type(WebauthnCredentialSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebauthnAssert = os
  .route({
    method: 'POST',
    path: '/webauthn/assert',
    summary: 'Sign an assertion with a passkey',
    description:
      "The private key is decrypted and used on the server only. Each call increments the signature counter and is written to the item history. 422 when the caller's keys cannot decrypt the passkey yet (retry once the background task has distributed them).",
    successDescription: 'Assertion',
  })
  .input(WebauthnAssertBodySchema)
  .output(WebauthnAssertionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebauthnDelete = os
  .route({
    method: 'DELETE',
    path: '/webauthn/delete',
    summary: 'Delete a passkey',
    description:
      "Deletes the passkey and its encryption keys. Needs the update right and edit access to the item's folder. The account on the site keeps the public key: remove it there too.",
    successDescription: 'Passkey deleted',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(type({ 'error?': 'boolean', 'id?': 'number.integer', 'item_id?': 'number.integer' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
