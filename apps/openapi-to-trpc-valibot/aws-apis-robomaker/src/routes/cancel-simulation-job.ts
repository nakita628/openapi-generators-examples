import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CancelSimulationJobResponseSchema } from '../components'

const t = initTRPC.create()

export const cancelSimulationJobRouter = t.router({
  postCancelSimulationJob: t.procedure
    .input(
      v.object({
        job: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The simulation job ARN to cancel.'),
        ),
      }),
    )
    .output(CancelSimulationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
