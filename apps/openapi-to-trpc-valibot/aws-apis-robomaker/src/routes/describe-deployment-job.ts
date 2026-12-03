import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeDeploymentJobResponseSchema } from '../components'

const t = initTRPC.create()

export const describeDeploymentJobRouter = t.router({
  postDescribeDeploymentJob: t.procedure
    .input(
      v.object({
        job: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The Amazon Resource Name (ARN) of the deployment job.'),
        ),
      }),
    )
    .output(DescribeDeploymentJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
