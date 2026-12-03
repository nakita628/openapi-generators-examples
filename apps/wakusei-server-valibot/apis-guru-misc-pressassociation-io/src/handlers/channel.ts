import { os } from '@orpc/server'
import * as v from 'valibot'

export const getChannel = os
  .route({
    method: 'GET',
    path: '/channel',
    tags: ['Channel'],
    summary: 'Channel Collection',
    description:
      'If you are interested in a list of channels that have had there schedule updated you can filter by the following query params.\n - scheduleStart\n - scheduleEnd\n - scheduleUpdatedSince\n\nadding these query params will filter the channel collection to only return channels that have been updated within the given range, updatedSince stores the state of your previous call.\n\nExample Usage: Every 10 minutes get me the channels that have updated schedules for the next 2 weeks.\n\n/channel?platform={uuid}&scheduleStart={today}&scheduleEnd={today + 2 weeks}&updatedSince={10 minutes ago}\n\nAlso please note epg numbers are only exposed when a platform and region are passed to the query.',
  })
  .input(
    v.object({
      platformId: v.optional(v.optional(v.string(), 'd3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3')),
      regionId: v.optional(v.optional(v.string(), 'afa4f624-da9b-54ce-b514-570345dbbdce')),
      aliases: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      date: v.optional(v.optional(v.pipe(v.string(), v.regex(/date/)), '2018-09-15')),
      scheduleStart: v.optional(
        v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-05T00:00:00'),
      ),
      scheduleEnd: v.optional(
        v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-06T00:00:00'),
      ),
      scheduleUpdatedSince: v.optional(
        v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-05T00:00:00'),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelChannelId = os
  .route({
    method: 'GET',
    path: '/channel/{channelId}',
    tags: ['Channel'],
    summary: 'Channel Detail',
    description: 'Return the content of the selected channel.',
  })
  .input(
    v.object({
      channelId: v.string(),
      aliases: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
