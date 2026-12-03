import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      start_time: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      end_time: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      source: PlaybackSourceEnumSchema.exactOptional(),
      name: z.union([z.string().max(256), z.null()]).exactOptional(),
      image_path: z.string().exactOptional(),
      export_case_id: z
        .union([z.string().max(30), z.null()])
        .meta({ description: 'ID of the export case to assign this export to' })
        .exactOptional(),
      chapters: z
        .union([ChaptersEnumSchema, z.null()])
        .meta({
          description:
            "Optional chapter metadata to embed in the export. When omitted, the camera's configured export chapter mode is used.",
        })
        .exactOptional(),
      stream: ExportStreamEnumSchema.exactOptional(),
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
  .input(z.object({ event_id: z.string(), name: z.string().max(256) }))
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
    z.object({
      camera_name: z.union([
        z.string(),
        z.preprocess((val) => (val === 'null' ? null : val), z.null()),
      ]),
      start_time: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      end_time: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      source: PlaybackSourceEnumSchema.exactOptional(),
      name: z.string().max(256).exactOptional(),
      image_path: z.string().exactOptional(),
      export_case_id: z
        .union([z.string().max(30), z.null()])
        .meta({ description: 'ID of the export case to assign this export to' })
        .exactOptional(),
      ffmpeg_input_args: z
        .union([z.string(), z.null()])
        .meta({
          description:
            'Custom FFmpeg input arguments. If not provided, defaults to timelapse input args.',
        })
        .exactOptional(),
      ffmpeg_output_args: z
        .union([z.string(), z.null()])
        .meta({
          description:
            'Custom FFmpeg output arguments. If not provided, defaults to timelapse output args.',
        })
        .exactOptional(),
      cpu_fallback: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If true, retry export without hardware acceleration if the initial export fails.',
        })
        .exactOptional(),
    }),
  )
  .output(StartExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
