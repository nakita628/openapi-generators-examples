import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ArnSchema, BatchDescribeSimulationJobResponseSchema } from '../components'

const t = initTRPC.create()

export const batchDescribeSimulationJobRouter = t.router({
  postBatchDescribeSimulationJob: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobs: Schema.Array(ArnSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(100))
            .annotate({
              description: 'A list of Amazon Resource Names (ARNs) of simulation jobs to describe.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchDescribeSimulationJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
