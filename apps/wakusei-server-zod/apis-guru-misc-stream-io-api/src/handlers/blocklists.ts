import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ name: z.string().meta({ description: 'Block list name', writeOnly: true }) }))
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
    z.object({
      name: z.string().meta({ writeOnly: true }),
      Name: z.string().meta({ writeOnly: true }).exactOptional(),
      words: z.array(z.string()).exactOptional(),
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
  .input(z.object({ name: z.string().meta({ description: 'Block list name', writeOnly: true }) }))
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
