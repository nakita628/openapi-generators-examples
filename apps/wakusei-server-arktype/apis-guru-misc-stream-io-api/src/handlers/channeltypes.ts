import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ name: type('string').describe('Channel type name') }))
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
    type({
      name: type('string'),
      'NameFromPath?': type('string'),
      automod: type("'disabled' | 'simple' | 'AI'"),
      'automod_behavior?': type("'flag' | 'block'"),
      'automod_thresholds?': ThresholdsRequestSchema,
      'blocklist?': type('string'),
      'blocklist_behavior?': type("'flag' | 'block'"),
      'commands?': type('string[]').describe('List of commands that channel supports'),
      'connect_events?': type('boolean'),
      'custom_events?': type('boolean'),
      'grants?': type({ '[string]': 'string[]' }),
      'max_message_length?': type('number <= 20000'),
      'message_retention?': type('string'),
      'mutes?': type('boolean'),
      'permissions?': type(PolicyRequestSchema).array(),
      'push_notifications?': type('boolean'),
      'quotes?': type('boolean'),
      'reactions?': type('boolean'),
      'read_events?': type('boolean'),
      'reminders?': type('boolean'),
      'replies?': type('boolean'),
      'search?': type('boolean'),
      'typing_events?': type('boolean'),
      'uploads?': type('boolean'),
      'url_enrichment?': type('boolean'),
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
  .input(type({ name: type('string').describe('Channel type name') }))
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
