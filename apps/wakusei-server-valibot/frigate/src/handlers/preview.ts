import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      camera_name: v.string(),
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
  .output(v.array(PreviewModelSchema))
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
      camera_name: v.string(),
      tz_name: v.string(),
    }),
  )
  .output(v.array(PreviewModelSchema))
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
  .output(v.array(v.string()))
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
  .input(v.object({ file_name: v.string() }))
  .output(v.any())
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
  .input(v.object({ file_name: v.string() }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
