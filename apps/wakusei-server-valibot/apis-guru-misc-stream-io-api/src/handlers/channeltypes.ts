import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      name: v.pipe(v.string(), v.description('Channel type name'), v.metadata({ writeOnly: true })),
    }),
  )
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
    v.object({
      name: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      NameFromPath: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
      automod: v.picklist(['disabled', 'simple', 'AI']),
      automod_behavior: v.optional(v.picklist(['flag', 'block'])),
      automod_thresholds: v.optional(ThresholdsRequestSchema),
      blocklist: v.optional(v.string()),
      blocklist_behavior: v.optional(v.picklist(['flag', 'block'])),
      commands: v.optional(
        v.pipe(v.array(v.string()), v.description('List of commands that channel supports')),
      ),
      connect_events: v.optional(v.boolean()),
      custom_events: v.optional(v.boolean()),
      grants: v.optional(v.record(v.string(), v.array(v.string()))),
      max_message_length: v.optional(v.pipe(v.number(), v.maxValue(20000))),
      message_retention: v.optional(v.string()),
      mutes: v.optional(v.boolean()),
      permissions: v.optional(v.array(PolicyRequestSchema)),
      push_notifications: v.optional(v.boolean()),
      quotes: v.optional(v.boolean()),
      reactions: v.optional(v.boolean()),
      read_events: v.optional(v.boolean()),
      reminders: v.optional(v.boolean()),
      replies: v.optional(v.boolean()),
      search: v.optional(v.boolean()),
      typing_events: v.optional(v.boolean()),
      uploads: v.optional(v.boolean()),
      url_enrichment: v.optional(v.boolean()),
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
  .input(
    v.object({
      name: v.pipe(v.string(), v.description('Channel type name'), v.metadata({ writeOnly: true })),
    }),
  )
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
