import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.record(
      v.string(),
      v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.length(2),
      ),
    ),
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
    v.object({
      timestamp: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
          v.description('Timestamp of settings change.\n\nUsed to avoid feedback loops.'),
        ),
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
  .output(v.array(ChannelUnreadSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
