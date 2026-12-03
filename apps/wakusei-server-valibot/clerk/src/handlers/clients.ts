import { os } from '@orpc/server'
import * as v from 'valibot'
import { Client2Schema, ClientSchema } from '../components'

export const getClients = os
  .route({
    method: 'GET',
    path: '/clients',
    tags: ['Clients'],
    summary: 'List all clients',
    description:
      'Returns a list of all clients. The clients are returned sorted by creation date,\nwith the newest clients appearing first.\nWarning: the endpoint is being deprecated and will be removed in future versions.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    v.object({
      paginated: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
            '10',
          ),
          v.metadata({ default: 10 }),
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
  .output(v.array(ClientSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClientsVerify = os
  .route({
    method: 'POST',
    path: '/clients/verify',
    tags: ['Clients'],
    summary: 'Verify a client',
    description: 'Verifies the client in the provided token',
    successDescription: 'Success',
  })
  .input(
    v.strictObject({
      token: v.pipe(v.string(), v.description('A JWT that represents the active client.')),
    }),
  )
  .output(ClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClientsClientId = os
  .route({
    method: 'GET',
    path: '/clients/{client_id}',
    tags: ['Clients'],
    summary: 'Get a client',
    description: 'Returns the details of a client.',
    successDescription: 'Success',
  })
  .input(v.object({ client_id: v.string() }))
  .output(ClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClientsClientIdRevoke = os
  .route({
    method: 'POST',
    path: '/clients/{client_id}/revoke',
    tags: ['Clients'],
    summary: 'Revoke a client',
    description:
      "Permanently revokes a client in a development or production instance, including its active and pending sessions and its linked development browser tokens. Other clients are unaffected. Repeating the request is safe.\nReturns the client with a non-null revoked_at timestamp and no current sessions. Revoked development browser tokens receive dev_browser_unauthenticated on authenticated Frontend API routes. Previously issued session JWTs remain valid until their expiration.\nTo sign in again, the browser must initialize a new client. Unlike Frontend API DELETE /client, this operation requires a backend credential and the target client ID, not the affected browser's cookies.",
    successDescription: 'Success',
  })
  .input(v.object({ client_id: v.string() }))
  .output(Client2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
