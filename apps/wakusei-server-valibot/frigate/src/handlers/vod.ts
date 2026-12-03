import { os } from '@orpc/server'
import * as v from 'valibot'
import { VodStreamPreferenceSchema } from '../components'

export const getVodCameraNameStartStartTsEndEndTs = os
  .route({
    method: 'GET',
    path: '/vod/{camera_name}/start/{start_ts}/end/{end_ts}',
    tags: ['Media'],
    summary: 'Vod Ts',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist for the specified timestamp-range on the specified camera. Append /master.m3u8 or /index.m3u8 for HLS playback.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      start_ts: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      end_ts: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      force_discontinuity: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVodYearMonthDayHourCameraName = os
  .route({
    method: 'GET',
    path: '/vod/{year_month}/{day}/{hour}/{camera_name}',
    tags: ['Media'],
    summary: 'Vod Hour No Timezone',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist for the specified date-time on the specified camera. Append /master.m3u8 or /index.m3u8 for HLS playback.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      year_month: v.string(),
      day: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      hour: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVodYearMonthDayHourCameraNameTzName = os
  .route({
    method: 'GET',
    path: '/vod/{year_month}/{day}/{hour}/{camera_name}/{tz_name}',
    tags: ['Media'],
    summary: 'Vod Hour',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist for the specified date-time (with timezone) on the specified camera. Append /master.m3u8 or /index.m3u8 for HLS playback.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      year_month: v.string(),
      day: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      hour: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      tz_name: v.string(),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVodEventEventId = os
  .route({
    method: 'GET',
    path: '/vod/event/{event_id}',
    tags: ['Media'],
    summary: 'Vod Event',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist for the specified object. Append /master.m3u8 or /index.m3u8 for HLS playback.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      event_id: v.string(),
      padding: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.description('Padding to apply to the vod.'),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVodClipCameraNameStartStartTsEndEndTs = os
  .route({
    method: 'GET',
    path: '/vod/clip/{camera_name}/start/{start_ts}/end/{end_ts}',
    tags: ['Media'],
    summary: 'Vod Clip',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist for a timestamp range with HLS discontinuity enabled. Append /master.m3u8 or /index.m3u8 for HLS playback.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      start_ts: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      end_ts: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVodCameraNameStreamStartStartTsEndEndTs = os
  .route({
    method: 'GET',
    path: '/vod/{camera_name}/{stream}/start/{start_ts}/end/{end_ts}',
    tags: ['Media'],
    summary: 'Vod Ts Stream',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nReturns an HLS playlist pinned to one stream type (main or sub) for the specified timestamp-range on the specified camera. Append /master.m3u8 or /index.m3u8 for HLS playback.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      stream: VodStreamPreferenceSchema,
      start_ts: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      end_ts: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      force_discontinuity: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
