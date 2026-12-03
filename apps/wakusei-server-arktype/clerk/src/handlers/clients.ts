import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'paginated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(type(ClientSchema).array())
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
    type({
      token: type('string').describe('A JWT that represents the active client.'),
      '+': 'reject',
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
  .input(type({ client_id: type('string') }))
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
  .input(type({ client_id: type('string') }))
  .output(Client2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
