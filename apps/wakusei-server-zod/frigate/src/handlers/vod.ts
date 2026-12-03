import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      start_ts: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      end_ts: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      force_discontinuity: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.any())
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
    z.object({
      year_month: z.string(),
      day: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      hour: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
    }),
  )
  .output(z.any())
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
    z.object({
      year_month: z.string(),
      day: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      hour: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      tz_name: z.string(),
    }),
  )
  .output(z.any())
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
    z.object({
      event_id: z.string(),
      padding: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .meta({ description: 'Padding to apply to the vod.' })
        .exactOptional(),
    }),
  )
  .output(z.any())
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      start_ts: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      end_ts: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(z.any())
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      stream: VodStreamPreferenceSchema,
      start_ts: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      end_ts: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      force_discontinuity: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
