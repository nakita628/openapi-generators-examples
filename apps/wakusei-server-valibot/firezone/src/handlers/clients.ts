import { os } from '@orpc/server'
import * as v from 'valibot'
import { ClientPutSchema, ClientResponseSchema, ClientsResponseSchema } from '../components'

export const getClientsId = os
  .route({
    method: 'GET',
    path: '/clients/{id}',
    tags: ['Clients'],
    summary: 'Show Client',
    successDescription: 'Client Response',
  })
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string(), client: ClientPutSchema }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string(), client: ClientPutSchema }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      page_cursor: v.optional(v.string()),
      name: v.optional(v.string()),
      firezone_id: v.optional(v.string()),
      actor_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      online: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      last_seen_before: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      last_seen_after: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      client_type: v.optional(v.picklist(['headless', 'gui', 'apple', 'android'])),
    }),
  )
  .output(ClientsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
