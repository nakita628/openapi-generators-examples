import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelSimulationJobBatchResponseSchema } from '../components'

const t = initTRPC.create()

export const cancelSimulationJobBatchRouter = t.router({
  postCancelSimulationJobBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batch: Schema.String.check(
            Schema.isPattern(/arn:.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1224, {
              expected: 'a string of at most 1224 characters',
            }),
          ).annotate({ description: 'The id of the batch to cancel.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CancelSimulationJobBatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
