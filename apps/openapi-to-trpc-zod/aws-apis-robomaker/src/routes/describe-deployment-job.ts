import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeDeploymentJobResponseSchema } from '../components'

const t = initTRPC.create()

export const describeDeploymentJobRouter = t.router({
  postDescribeDeploymentJob: t.procedure
    .input(
      z.object({
        job: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The Amazon Resource Name (ARN) of the deployment job.' }),
      }),
    )
    .output(DescribeDeploymentJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
