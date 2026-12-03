import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ChaptersEnumSchema,
  ExportStreamEnumSchema,
  GenericResponseSchema,
  PlaybackSourceEnumSchema,
  StartExportResponseSchema,
} from '../components'

export const postExportCameraNameStartStartTimeEndEndTime = os
  .route({
    method: 'POST',
    path: '/export/{camera_name}/start/{start_time}/end/{end_time}',
    tags: ['Export'],
    summary: 'Start recording export',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nStarts an export of a recording for the specified time range.\n    The export can be from recordings or preview footage. Returns the export ID if\n    successful, or an error message if the camera is invalid or no recordings/previews\n    are found for the time range.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      start_time: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      end_time: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'source?': PlaybackSourceEnumSchema,
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      ).or('null'),
      'image_path?': type('string'),
      'export_case_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
      )
        .or('null')
        .describe('ID of the export case to assign this export to'),
      'chapters?': type(ChaptersEnumSchema)
        .or('null')
        .describe(
          "Optional chapter metadata to embed in the export. When omitted, the camera's configured export chapter mode is used.",
        ),
      'stream?': ExportStreamEnumSchema,
    }),
  )
  .output(StartExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchExportEventIdRename = os
  .route({
    method: 'PATCH',
    path: '/export/{event_id}/rename',
    tags: ['Export'],
    summary: 'Rename export',
    description:
      '**Access:** Admin role required.\n\nRenames an export.\n    NOTE: This changes the friendly name of the export, not the filename.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      event_id: type('string'),
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    }),
  )
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportCustomCameraNameStartStartTimeEndEndTime = os
  .route({
    method: 'POST',
    path: '/export/custom/{camera_name}/start/{start_time}/end/{end_time}',
    tags: ['Export'],
    summary: 'Start custom recording export',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nStarts an export of a recording for the specified time range using custom FFmpeg arguments.\n    The export can be from recordings or preview footage. Returns the export ID if\n    successful, or an error message if the camera is invalid or no recordings/previews\n    are found for the time range. If ffmpeg_input_args and ffmpeg_output_args are not provided,\n    defaults to timelapse export settings.',
    successDescription: 'Successful Response',
  })
  .input(
    type({
      camera_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      start_time: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      end_time: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'source?': PlaybackSourceEnumSchema,
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
      'image_path?': type('string'),
      'export_case_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
      )
        .or('null')
        .describe('ID of the export case to assign this export to'),
      'ffmpeg_input_args?': type('string | null').describe(
        'Custom FFmpeg input arguments. If not provided, defaults to timelapse input args.',
      ),
      'ffmpeg_output_args?': type('string | null').describe(
        'Custom FFmpeg output arguments. If not provided, defaults to timelapse output args.',
      ),
      'cpu_fallback?': type('boolean').describe(
        'If true, retry export without hardware acceleration if the initial export fails.',
      ),
    }),
  )
  .output(StartExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
