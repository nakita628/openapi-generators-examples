import { os } from '@orpc/server'
import * as z from 'zod'
import { PreviewModelSchema } from '../components'

export const getPreviewCameraNameStartStartTsEndEndTs = os
  .route({
    method: 'GET',
    path: '/preview/{camera_name}/start/{start_ts}/end/{end_ts}',
    tags: ['Preview'],
    summary: 'Get preview clips for time range',
    description:
      "**Access:** Any authenticated user.\n\nGets all preview clips for a specified camera and time range.\n    Returns a list of preview video clips that overlap with the requested time period,\n    ordered by start time. Use camera_name='all' to get previews from all cameras.\n    Returns an error if no previews are found.",
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      camera_name: z.string(),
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
  .output(z.array(PreviewModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPreviewYearMonthDayHourCameraNameTzName = os
  .route({
    method: 'GET',
    path: '/preview/{year_month}/{day}/{hour}/{camera_name}/{tz_name}',
    tags: ['Preview'],
    summary: 'Get preview clips for specific hour',
    description:
      "**Access:** Any authenticated user.\n\nGets all preview clips for a specific hour in a given timezone.\n    Converts the provided date/time from the specified timezone to UTC and retrieves\n    all preview clips for that hour. Use camera_name='all' to get previews from all cameras.\n    The tz_name should be a timezone like 'America/New_York' (use commas instead of slashes).",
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
      camera_name: z.string(),
      tz_name: z.string(),
    }),
  )
  .output(z.array(PreviewModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPreviewCameraNameStartStartTsEndEndTsFrames = os
  .route({
    method: 'GET',
    path: '/preview/{camera_name}/start/{start_ts}/end/{end_ts}/frames',
    tags: ['Preview'],
    summary: 'Get cached preview frame filenames',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nGets a list of cached preview frame filenames for a specific camera and time range.\n    Returns an array of filenames for preview frames that fall within the specified time period,\n    sorted in chronological order. These are individual frame images cached for quick preview display.',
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
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPreviewFileNameThumbnailWebp = os
  .route({
    method: 'GET',
    path: '/preview/{file_name}/thumbnail.webp',
    tags: ['Media'],
    summary: 'Preview Thumbnail',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nGet a thumbnail from the cached preview frames.',
    successDescription: 'Successful Response',
  })
  .input(z.object({ file_name: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPreviewFileNameThumbnailJpg = os
  .route({
    method: 'GET',
    path: '/preview/{file_name}/thumbnail.jpg',
    tags: ['Media'],
    summary: 'Preview Thumbnail',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nGet a thumbnail from the cached preview frames.',
    successDescription: 'Successful Response',
  })
  .input(z.object({ file_name: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
