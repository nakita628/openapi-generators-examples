import { os } from '@orpc/server'
import * as z from 'zod'
import { IblSchema } from '../components'

export const getChannels = os
  .route({
    method: 'GET',
    path: '/channels',
    tags: ['Channels'],
    summary: 'List all the channels.',
    description: 'Get the list of all the channels TV & iPlayer.',
    successDescription: 'Default response',
  })
  .input(
    z.object({ region: z.string().exactOptional(), lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']) }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelBroadcasts = os
  .route({
    method: 'GET',
    path: '/channels/{channel}/broadcasts',
    tags: ['Programmes (TLEOs)'],
    summary: 'Get broadcasts by channel',
    description: 'Get broadcasts by channel',
    successDescription: 'Default response',
  })
  .input(
    z.object({
      channel: z.string(),
      lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
      mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
      per_page: z.coerce.bigint().pipe(z.int64()),
      from: z.string().exactOptional(),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelHighlights = os
  .route({
    method: 'GET',
    path: '/channels/{channel}/highlights',
    tags: ['Channels'],
    summary: 'List the highlights for a channel.',
    description: 'Get the editorial highlights of a given channel in TV & iPlayer.',
    successDescription: 'Default response',
  })
  .input(
    z.object({
      channel: z.string(),
      lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
      live: z.stringbool().exactOptional(),
      mixin: z.union([z.literal('live'), z.literal('promotions')]).exactOptional(),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelProgrammes = os
  .route({
    method: 'GET',
    path: '/channels/{channel}/programmes',
    tags: ['Programmes (TLEOs)'],
    summary: 'Get programmes by channel',
    description: 'Get programmes by channel',
    successDescription: 'Default response',
  })
  .input(
    z.object({
      channel: z.string(),
      lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
      page: z.coerce.bigint().pipe(z.int64()),
      per_page: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelScheduleDate = os
  .route({
    method: 'GET',
    path: '/channels/{channel}/schedule/{date}',
    tags: ['Channels'],
    summary: 'Get schedule by channel',
    description: 'Get schedule by channel',
    successDescription: 'Default response',
  })
  .input(
    z.object({
      channel: z.string(),
      date: z.string(),
      lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: z.enum(['mobile', 'tv', 'web']).default('web'),
      availability: z.enum(['all', 'available']).default('available'),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
