import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          start_time: Schema.Number,
          end_time: Schema.Number,
          source: PlaybackSourceEnumSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('recordings')),
          ),
          name: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
              Schema.Null,
            ]),
          ),
          image_path: Schema.optionalKey(Schema.String),
          export_case_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 30, {
                  expected: 'a string of at most 30 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'ID of the export case to assign this export to' }),
          ),
          chapters: Schema.optionalKey(
            Schema.Union([ChaptersEnumSchema, Schema.Null]).annotate({
              description:
                "Optional chapter metadata to embed in the export. When omitted, the camera's configured export chapter mode is used.",
            }),
          ),
          stream: ExportStreamEnumSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('auto')),
          ).annotate({
            description:
              "Which recorded stream to export. 'auto' uses the merged timeline, preferring the main stream and falling back to the sub stream where main has aged out. 'main' or 'sub' pins the export to that stream alone.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartExportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchExportEventIdRename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_id: Schema.String,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportCustomCameraNameStartStartTimeEndEndTime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          camera_name: Schema.Union([Schema.String, Schema.Null]),
          start_time: Schema.Number,
          end_time: Schema.Number,
          source: PlaybackSourceEnumSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('recordings')),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          image_path: Schema.optionalKey(Schema.String),
          export_case_id: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 30, {
                  expected: 'a string of at most 30 characters',
                }),
              ),
              Schema.Null,
            ]).annotate({ description: 'ID of the export case to assign this export to' }),
          ),
          ffmpeg_input_args: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Custom FFmpeg input arguments. If not provided, defaults to timelapse input args.',
            }),
          ),
          ffmpeg_output_args: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Null]).annotate({
              description:
                'Custom FFmpeg output arguments. If not provided, defaults to timelapse output args.',
            }),
          ),
          cpu_fallback: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, retry export without hardware acceleration if the initial export fails.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartExportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
