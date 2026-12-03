import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const go2rtcRouter = t.router({
  getGo2rtcStreams: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGo2rtcStreamsStreamName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ stream_name: Schema.Union([Schema.String, Schema.Null]) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGo2rtcStreamsStreamName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stream_name: Schema.String,
          src: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGo2rtcStreamsStreamName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ stream_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGo2rtcStreamsStreamNameBitrate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ stream_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
