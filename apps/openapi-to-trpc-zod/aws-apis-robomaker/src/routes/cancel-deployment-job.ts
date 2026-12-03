import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CancelDeploymentJobResponseSchema } from '../components'

const t = initTRPC.create()

export const cancelDeploymentJobRouter = t.router({
  postCancelDeploymentJob: t.procedure
    .input(
      z.object({
        job: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The deployment job ARN to cancel.' }),
      }),
    )
    .output(CancelDeploymentJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
