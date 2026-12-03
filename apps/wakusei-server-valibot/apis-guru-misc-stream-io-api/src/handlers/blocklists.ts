import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateBlockListRequestSchema,
  GetBlockListResponseSchema,
  ListBlockListResponseSchema,
  ResponseSchema,
} from '../components'

export const getBlocklists = os
  .route({
    method: 'GET',
    path: '/blocklists',
    tags: ['Settings', 'Moderation'],
    summary: 'List block lists',
    description: 'Returns all available block lists',
    successDescription: 'Successful response',
  })
  .output(ListBlockListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBlocklists = os
  .route({
    method: 'POST',
    path: '/blocklists',
    tags: ['Settings', 'Moderation'],
    summary: 'Create block list',
    description:
      'Creates a new application blocklist, once created the blocklist can be used by any channel type',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(CreateBlockListRequestSchema)
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBlocklistsName = os
  .route({
    method: 'GET',
    path: '/blocklists/{name}',
    tags: ['Settings', 'Moderation'],
    summary: 'Get block list',
    description: 'Returns block list by given name',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.description('Block list name'), v.metadata({ writeOnly: true })),
    }),
  )
  .output(GetBlockListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBlocklistsName = os
  .route({
    method: 'PUT',
    path: '/blocklists/{name}',
    tags: ['Settings', 'Moderation'],
    summary: 'Update block list',
    description: 'Updates contents of the block list',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      Name: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      words: v.optional(v.array(v.string())),
    }),
  )
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBlocklistsName = os
  .route({
    method: 'DELETE',
    path: '/blocklists/{name}',
    tags: ['Settings', 'Moderation'],
    summary: 'Delete block list',
    description: 'Deletes previously created application blocklist',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.description('Block list name'), v.metadata({ writeOnly: true })),
    }),
  )
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
