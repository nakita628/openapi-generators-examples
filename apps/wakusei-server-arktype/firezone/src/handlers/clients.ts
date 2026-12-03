import { os } from '@orpc/server'
import { type } from 'arktype'
import { ClientPutSchema, ClientResponseSchema, ClientsResponseSchema } from '../components'

export const getClientsId = os
  .route({
    method: 'GET',
    path: '/clients/{id}',
    tags: ['Clients'],
    summary: 'Show Client',
    successDescription: 'Client Response',
  })
  .input(type({ id: type('string') }))
  .output(ClientResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClientsId = os
  .route({
    method: 'PUT',
    path: '/clients/{id}',
    tags: ['Clients'],
    summary: 'Update Client',
    successDescription: 'Client Response',
  })
  .input(type({ id: type('string'), client: ClientPutSchema }))
  .output(ClientResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClientsId = os
  .route({
    method: 'DELETE',
    path: '/clients/{id}',
    tags: ['Clients'],
    summary: 'Delete a Client',
    successDescription: 'Client Response',
  })
  .input(type({ id: type('string') }))
  .output(ClientResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchClientsId = os
  .route({
    method: 'PATCH',
    path: '/clients/{id}',
    tags: ['Clients'],
    summary: 'Update Client',
    successDescription: 'Client Response',
  })
  .input(type({ id: type('string'), client: ClientPutSchema }))
  .output(ClientResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClientsIdVerify = os
  .route({
    method: 'PUT',
    path: '/clients/{id}/verify',
    tags: ['Clients'],
    summary: 'Verify Client',
    successDescription: 'Client Response',
  })
  .input(type({ id: type('string') }))
  .output(ClientResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClientsIdUnverify = os
  .route({
    method: 'PUT',
    path: '/clients/{id}/unverify',
    tags: ['Clients'],
    summary: 'Unverify Client',
    successDescription: 'Client Response',
  })
  .input(type({ id: type('string') }))
  .output(ClientResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClients = os
  .route({
    method: 'GET',
    path: '/clients',
    tags: ['Clients'],
    summary: 'List Clients',
    successDescription: 'Client Response',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': type('string'),
      'name?': type('string'),
      'firezone_id?': type('string'),
      'actor_id?': type('string.uuid'),
      'online?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'last_seen_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'last_seen_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'client_type?': type("'headless' | 'gui' | 'apple' | 'android'"),
    }),
  )
  .output(ClientsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
