import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const plusRouter = t.router({
  getPlusModels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filterByCurrentModelDetector: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlusValidate: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
