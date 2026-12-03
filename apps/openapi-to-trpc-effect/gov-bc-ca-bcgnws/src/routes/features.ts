import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const featuresRouter = t.router({
  getFeaturesFeatureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ featureId: Schema.Number.check(Schema.isInt()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
