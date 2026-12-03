import { os } from '@orpc/server'
import * as z from 'zod'
import { ClientPutSchema, ClientResponseSchema, ClientsResponseSchema } from '../components'

export const getClientsId = os
  .route({
    method: 'GET',
    path: '/clients/{id}',
    tags: ['Clients'],
    summary: 'Show Client',
    successDescription: 'Client Response',
  })
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string(), client: ClientPutSchema }))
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string(), client: ClientPutSchema }))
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
      name: z.string().exactOptional(),
      firezone_id: z.string().exactOptional(),
      actor_id: z.uuid().exactOptional(),
      online: z.stringbool().exactOptional(),
      last_seen_before: z.iso.datetime({ offset: true }).exactOptional(),
      last_seen_after: z.iso.datetime({ offset: true }).exactOptional(),
      client_type: z.enum(['headless', 'gui', 'apple', 'android']).exactOptional(),
    }),
  )
  .output(ClientsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
