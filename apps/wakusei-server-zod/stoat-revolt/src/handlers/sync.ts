import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.record(
      z.string(),
      z
        .array(
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        )
        .length(2),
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
    z.object({
      timestamp: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce
            .bigint()
            .pipe(z.int64())
            .nullable()
            .meta({
              description: 'Timestamp of settings change.\n\nUsed to avoid feedback loops.',
            }),
        )
        .exactOptional(),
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
  .output(z.array(ChannelUnreadSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
