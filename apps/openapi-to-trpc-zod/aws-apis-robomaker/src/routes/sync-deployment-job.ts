import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SyncDeploymentJobResponseSchema } from '../components'

const t = initTRPC.create()

export const syncDeploymentJobRouter = t.router({
  postSyncDeploymentJob: t.procedure
    .input(
      z.object({
        clientRequestToken: z
          .string()
          .regex(/[a-zA-Z0-9_\-=]*/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          }),
        fleet: z
          .string()
          .regex(/arn:.*/)
          .min(1)
          .max(1224)
          .meta({ description: 'The target fleet for the synchronization.' }),
      }),
    )
    .output(SyncDeploymentJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
