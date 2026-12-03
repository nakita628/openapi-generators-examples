import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'platformId?': type('string'),
      'regionId?': type('string'),
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'date?': type('string').and(/date/),
      'scheduleStart?': type('string').and(/date-time/),
      'scheduleEnd?': type('string').and(/date-time/),
      'scheduleUpdatedSince?': type('string').and(/date-time/),
    }),
  )
  .output(type({}))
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
    type({
      channelId: type('string'),
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
