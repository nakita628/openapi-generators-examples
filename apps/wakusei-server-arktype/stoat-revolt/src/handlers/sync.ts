import { os } from '@orpc/server'
import { type } from 'arktype'
import { ChannelUnreadSchema, OptionsFetchSettingsSchema } from '../components'

export const postSyncSettingsFetch = os
  .route({
    method: 'POST',
    path: '/sync/settings/fetch',
    tags: ['Sync'],
    summary: 'Fetch Settings',
    description:
      'Fetch settings from server filtered by keys.\n\nThis will return an object with the requested keys, each value is a tuple of `(timestamp, value)`, the value is the previously uploaded data.',
  })
  .input(OptionsFetchSettingsSchema)
  .output(
    type({
      '[string]': type(
        type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      ).and(type('unknown[] == 2')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncSettingsSet = os
  .route({
    method: 'POST',
    path: '/sync/settings/set',
    tags: ['Sync'],
    summary: 'Set Settings',
    description: 'Upload data to save to settings.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      'timestamp?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('Timestamp of settings change.\n\nUsed to avoid feedback loops.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSyncUnreads = os
  .route({
    method: 'GET',
    path: '/sync/unreads',
    tags: ['Sync'],
    summary: 'Fetch Unreads',
    description: 'Fetch information about unread state on channels.',
  })
  .output(type(ChannelUnreadSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
