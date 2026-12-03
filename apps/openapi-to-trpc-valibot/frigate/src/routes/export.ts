import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        camera_name: v.union([v.string(), v.null()]),
        start_time: v.number(),
        end_time: v.number(),
        source: v.optional(PlaybackSourceEnumSchema, 'recordings'),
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
        stream: v.pipe(
          v.optional(ExportStreamEnumSchema, 'auto'),
          v.description(
            "Which recorded stream to export. 'auto' uses the merged timeline, preferring the main stream and falling back to the sub stream where main has aged out. 'main' or 'sub' pins the export to that stream alone.",
          ),
        ),
      }),
    )
    .output(StartExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExportEventIdRename: t.procedure
    .input(v.object({ event_id: v.string(), name: v.pipe(v.string(), v.maxCodePoints(256)) }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportCustomCameraNameStartStartTimeEndEndTime: t.procedure
    .input(
      v.object({
        camera_name: v.union([v.string(), v.null()]),
        start_time: v.number(),
        end_time: v.number(),
        source: v.optional(PlaybackSourceEnumSchema, 'recordings'),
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
        cpu_fallback: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, retry export without hardware acceleration if the initial export fails.',
          ),
        ),
      }),
    )
    .output(StartExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
