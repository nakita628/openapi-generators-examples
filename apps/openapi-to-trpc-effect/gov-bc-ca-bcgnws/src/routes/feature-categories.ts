import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const featureCategoriesRouter = t.router({
  getFeatureCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          outputFormat: Schema.Literals(['json', 'xml']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
