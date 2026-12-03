import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ChaptersEnumSchema,
  ExportStreamEnumSchema,
  GenericResponseSchema,
  PlaybackSourceEnumSchema,
  StartExportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const exportRouter = t.router({
  postExportCameraNameStartStartTimeEndEndTime: t.procedure
    .input(
      z.object({
        camera_name: z.union([z.string(), z.null()]),
        start_time: z.number(),
        end_time: z.number(),
        source: PlaybackSourceEnumSchema.default('recordings').exactOptional(),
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
        stream: ExportStreamEnumSchema.default('auto')
          .meta({
            description:
              "Which recorded stream to export. 'auto' uses the merged timeline, preferring the main stream and falling back to the sub stream where main has aged out. 'main' or 'sub' pins the export to that stream alone.",
          })
          .exactOptional(),
      }),
    )
    .output(StartExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExportEventIdRename: t.procedure
    .input(z.object({ event_id: z.string(), name: z.string().max(256) }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportCustomCameraNameStartStartTimeEndEndTime: t.procedure
    .input(
      z.object({
        camera_name: z.union([z.string(), z.null()]),
        start_time: z.number(),
        end_time: z.number(),
        source: PlaybackSourceEnumSchema.default('recordings').exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
