import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      platformId: z.string().default('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3').exactOptional(),
      regionId: z.string().default('afa4f624-da9b-54ce-b514-570345dbbdce').exactOptional(),
      aliases: z.stringbool().default(true).exactOptional(),
      date: z.string().regex(/date/).default('2018-09-15').exactOptional(),
      scheduleStart: z
        .string()
        .regex(/date-time/)
        .default('2015-05-05T00:00:00')
        .exactOptional(),
      scheduleEnd: z
        .string()
        .regex(/date-time/)
        .default('2015-05-06T00:00:00')
        .exactOptional(),
      scheduleUpdatedSince: z
        .string()
        .regex(/date-time/)
        .default('2015-05-05T00:00:00')
        .exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelChannelId = os
  .route({
    method: 'GET',
    path: '/channel/{channelId}',
    tags: ['Channel'],
    summary: 'Channel Detail',
    description: 'Return the content of the selected channel.',
  })
  .input(z.object({ channelId: z.string(), aliases: z.stringbool().default(true).exactOptional() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
