import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({ region: v.optional(v.string()), lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']) }),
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
    v.object({
      channel: v.string(),
      lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
      mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      from: v.optional(v.string()),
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
    v.object({
      channel: v.string(),
      lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
      live: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      mixin: v.optional(v.union([v.literal('live'), v.literal('promotions')])),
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
    v.object({
      channel: v.string(),
      lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
      page: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      per_page: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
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
    v.object({
      channel: v.string(),
      date: v.string(),
      lang: v.picklist(['en', 'cy', 'ga', 'gd', 'pi']),
      rights: v.optional(v.picklist(['mobile', 'tv', 'web']), 'web'),
      availability: v.optional(v.picklist(['all', 'available']), 'available'),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
