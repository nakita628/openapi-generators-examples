import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateChannelTypeRequestSchema,
  CreateChannelTypeResponseSchema,
  ListChannelTypesResponseSchema,
  PolicyRequestSchema,
  ResponseSchema,
  ThresholdsRequestSchema,
  UpdateChannelTypeResponseSchema,
} from '../components'

export const getChanneltypes = os
  .route({
    method: 'GET',
    path: '/channeltypes',
    tags: ['Settings', 'Channel types'],
    summary: 'List channel types',
    description: 'Lists all available channel types',
    successDescription: 'Successful response',
  })
  .output(ListChannelTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChanneltypes = os
  .route({
    method: 'POST',
    path: '/channeltypes',
    tags: ['Settings', 'Channel types'],
    summary: 'Create channel type',
    description: 'Creates new channel type',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(CreateChannelTypeRequestSchema)
  .output(CreateChannelTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChanneltypesName = os
  .route({
    method: 'GET',
    path: '/channeltypes/{name}',
    tags: ['Settings', 'Channel types'],
    summary: 'Get channel type',
    description: 'Gets channel type',
    successDescription: 'Successful response',
  })
  .input(z.object({ name: z.string().meta({ description: 'Channel type name', writeOnly: true }) }))
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChanneltypesName = os
  .route({
    method: 'PUT',
    path: '/channeltypes/{name}',
    tags: ['Settings', 'Channel types'],
    summary: 'Update channel type',
    description: 'Updates channel type',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string().meta({ writeOnly: true }),
      NameFromPath: z.string().meta({ writeOnly: true }).exactOptional(),
      automod: z.enum(['disabled', 'simple', 'AI']),
      automod_behavior: z.enum(['flag', 'block']).exactOptional(),
      automod_thresholds: ThresholdsRequestSchema.exactOptional(),
      blocklist: z.string().exactOptional(),
      blocklist_behavior: z.enum(['flag', 'block']).exactOptional(),
      commands: z
        .array(z.string())
        .meta({ description: 'List of commands that channel supports' })
        .exactOptional(),
      connect_events: z.boolean().exactOptional(),
      custom_events: z.boolean().exactOptional(),
      grants: z.record(z.string(), z.array(z.string())).exactOptional(),
      max_message_length: z.number().max(20000).exactOptional(),
      message_retention: z.string().exactOptional(),
      mutes: z.boolean().exactOptional(),
      permissions: z.array(PolicyRequestSchema).exactOptional(),
      push_notifications: z.boolean().exactOptional(),
      quotes: z.boolean().exactOptional(),
      reactions: z.boolean().exactOptional(),
      read_events: z.boolean().exactOptional(),
      reminders: z.boolean().exactOptional(),
      replies: z.boolean().exactOptional(),
      search: z.boolean().exactOptional(),
      typing_events: z.boolean().exactOptional(),
      uploads: z.boolean().exactOptional(),
      url_enrichment: z.boolean().exactOptional(),
    }),
  )
  .output(UpdateChannelTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChanneltypesName = os
  .route({
    method: 'DELETE',
    path: '/channeltypes/{name}',
    tags: ['Settings', 'Channel types'],
    summary: 'Delete channel type',
    description: 'Deletes channel type',
    successDescription: 'Successful response',
  })
  .input(z.object({ name: z.string().meta({ description: 'Channel type name', writeOnly: true }) }))
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
