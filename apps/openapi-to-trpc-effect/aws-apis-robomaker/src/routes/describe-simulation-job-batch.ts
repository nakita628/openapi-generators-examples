import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeSimulationJobBatchResponseSchema } from '../components'

const t = initTRPC.create()

export const describeSimulationJobBatchRouter = t.router({
  postDescribeSimulationJobBatch: t.procedure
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
          ).annotate({ description: 'The id of the batch to describe.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeSimulationJobBatchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
