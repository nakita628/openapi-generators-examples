import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const ipBlocklistDownloadRouter = t.router({
  getIpBlocklistDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('csv'))),
          'include-vpn': Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          cidr: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          ip6: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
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
