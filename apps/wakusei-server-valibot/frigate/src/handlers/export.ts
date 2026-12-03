import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      start_time: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      end_time: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      source: v.optional(PlaybackSourceEnumSchema),
      name: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(256)), v.null()])),
      image_path: v.optional(v.string()),
      export_case_id: v.optional(
        v.pipe(
          v.union([v.pipe(v.string(), v.maxCodePoints(30)), v.null()]),
          v.description('ID of the export case to assign this export to'),
        ),
      ),
      chapters: v.optional(
        v.pipe(
          v.union([ChaptersEnumSchema, v.null()]),
          v.description(
            "Optional chapter metadata to embed in the export. When omitted, the camera's configured export chapter mode is used.",
          ),
        ),
      ),
      stream: v.optional(ExportStreamEnumSchema),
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
  .input(v.object({ event_id: v.string(), name: v.pipe(v.string(), v.maxCodePoints(256)) }))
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
    v.object({
      camera_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
      start_time: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      end_time: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      source: v.optional(PlaybackSourceEnumSchema),
      name: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
      image_path: v.optional(v.string()),
      export_case_id: v.optional(
        v.pipe(
          v.union([v.pipe(v.string(), v.maxCodePoints(30)), v.null()]),
          v.description('ID of the export case to assign this export to'),
        ),
      ),
      ffmpeg_input_args: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Custom FFmpeg input arguments. If not provided, defaults to timelapse input args.',
          ),
        ),
      ),
      ffmpeg_output_args: v.optional(
        v.pipe(
          v.union([v.string(), v.null()]),
          v.description(
            'Custom FFmpeg output arguments. If not provided, defaults to timelapse output args.',
          ),
        ),
      ),
      cpu_fallback: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, retry export without hardware acceleration if the initial export fails.',
          ),
        ),
      ),
    }),
  )
  .output(StartExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
