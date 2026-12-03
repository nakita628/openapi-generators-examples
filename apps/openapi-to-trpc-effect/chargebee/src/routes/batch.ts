import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const batchRouter = t.router({
  postBatchUsageEvents: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batch_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ).annotate({
            description: 'The unique identifier for the batch of usage events processed.\n',
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          failed_events: Schema.Array(
            Schema.Unknown.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
