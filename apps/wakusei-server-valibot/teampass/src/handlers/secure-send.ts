import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  SecureSendCreateBodySchema,
  SecureSendCreatedSchema,
  SecureSendLinkSchema,
  SecureSendPolicySchema,
  SecureSendRevokedSchema,
} from '../components'

export const getSecureSendPolicy = os
  .route({
    method: 'GET',
    path: '/secureSend/policy',
    summary: 'Secure Send policy for API clients',
    description:
      'Instance limits and options a client needs to build its Secure Send form. Always 200: hide the item action when enabled or item_send_allowed is false, and the note action when note_send_allowed is false. Not counted as user activity.',
    successDescription: 'Policy',
  })
  .output(SecureSendPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecureSendCreate = os
  .route({
    method: 'POST',
    path: '/secureSend/create',
    summary: 'Create a Secure Send link for an item or a note',
    description:
      'Creates a limited-view, expiring link to a snapshot of an item the caller can read (type item, the default) or to a note whose content the caller supplies (type note, requires the note sends setting), with the same policy, audit and email delivery as the web interface. Requires the read right, one-time view links and the secure_send_api_enabled setting. The returned url is a bearer secret: never log it, and send the passphrase through another channel. No Idempotency-Key support: a lost response leaves at most one unused link, which expires on its own. Error responses carry a machine-readable reason member.',
    successStatus: 201,
    successDescription: 'Link created',
  })
  .input(SecureSendCreateBodySchema)
  .output(SecureSendCreatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSecureSendList = os
  .route({
    method: 'GET',
    path: '/secureSend/list',
    summary: "List the caller's Secure Send links",
    description:
      "The caller's links, created through the web or the API, that can still be opened or are suspended by a policy, newest first. Expired, exhausted and blocked links, and item links whose item the caller can no longer read, are left out. Never returns a link URL, which the server does not keep. Requires the read right only; does not depend on secure_send_api_enabled, so a client can find links to revoke. Empty while one-time view links are off.",
    successDescription: "The caller's links (empty array when none)",
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(v.array(SecureSendLinkSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSecureSendRevoke = os
  .route({
    method: 'DELETE',
    path: '/secureSend/revoke',
    summary: "Revoke one of the caller's Secure Send links",
    description:
      'Deletes a link the caller created, through the web or the API, and records a revoked event in the Secure Send audit journal. Requires the read right only, like create. Available whatever the Secure Send settings, like the web: removing a link only narrows exposure. A link that does not exist and a link of another user both answer 404 not_found, so a retry after a lost response also answers 404: treat it as revoked. No Idempotency-Key support.',
    successDescription: 'Link revoked',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(SecureSendRevokedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
