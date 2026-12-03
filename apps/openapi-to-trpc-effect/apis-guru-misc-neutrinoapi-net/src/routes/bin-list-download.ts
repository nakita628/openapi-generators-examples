import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const binListDownloadRouter = t.router({
  getBinListDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'include-iso3': Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          'include-8digit': Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.instanceOf(File).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
