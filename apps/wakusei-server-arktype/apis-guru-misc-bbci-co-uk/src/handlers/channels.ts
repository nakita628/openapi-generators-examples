import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'region?': type('string'), lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'") }))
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
    type({
      channel: type('string'),
      lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'"),
      rights: type("'mobile' | 'tv' | 'web'"),
      availability: type("'all' | 'available'"),
      'mixin?': type("'live' | 'promotions'"),
      per_page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'from?': type('string'),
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
    type({
      channel: type('string'),
      lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'"),
      rights: type("'mobile' | 'tv' | 'web'"),
      availability: type("'all' | 'available'"),
      'live?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'mixin?': type("'live' | 'promotions'"),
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
    type({
      channel: type('string'),
      lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'"),
      rights: type("'mobile' | 'tv' | 'web'"),
      availability: type("'all' | 'available'"),
      page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      per_page: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
    type({
      channel: type('string'),
      date: type('string'),
      lang: type("'en' | 'cy' | 'ga' | 'gd' | 'pi'"),
      rights: type("'mobile' | 'tv' | 'web'"),
      availability: type("'all' | 'available'"),
    }),
  )
  .output(IblSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
