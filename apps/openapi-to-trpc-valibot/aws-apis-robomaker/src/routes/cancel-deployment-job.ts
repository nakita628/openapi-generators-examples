import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CancelDeploymentJobResponseSchema } from '../components'

const t = initTRPC.create()

export const cancelDeploymentJobRouter = t.router({
  postCancelDeploymentJob: t.procedure
    .input(
      v.object({
        job: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The deployment job ARN to cancel.'),
        ),
      }),
    )
    .output(CancelDeploymentJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
