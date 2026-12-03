import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ratingRouter = t.router({
  getRatingProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ productId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          average: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Avarage rating of the product.',
              jsonSchemaExamples: [3.86],
            }),
          ),
          totalCount: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Total amount of ranting of the product.',
              jsonSchemaExamples: [7],
            }),
          ),
        }).annotate({ description: '', jsonSchemaExamples: [{ average: 3.86, totalCount: 7 }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
