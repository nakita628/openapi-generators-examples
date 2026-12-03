import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelSimulationJobResponseSchema } from '../components'

const t = initTRPC.create()

export const cancelSimulationJobRouter = t.router({
  postCancelSimulationJob: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job: Schema.String.check(
            Schema.isPattern(/arn:.*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1224, {
              expected: 'a string of at most 1224 characters',
            }),
          ).annotate({ description: 'The simulation job ARN to cancel.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CancelSimulationJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
