import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const platformRouter = t.router({
  getPlatform: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aliases: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPlatformId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          platformId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformPlatformIdRegion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          platformId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3')),
          ),
          aliases: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
