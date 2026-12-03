import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      paginated: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(z.array(ClientSchema))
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
    z.strictObject({
      token: z.string().meta({ description: 'A JWT that represents the active client.' }),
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
  .input(z.object({ client_id: z.string() }))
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
  .input(z.object({ client_id: z.string() }))
  .output(Client2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
