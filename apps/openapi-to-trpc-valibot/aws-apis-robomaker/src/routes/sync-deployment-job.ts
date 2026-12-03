import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SyncDeploymentJobResponseSchema } from '../components'

const t = initTRPC.create()

export const syncDeploymentJobRouter = t.router({
  postSyncDeploymentJob: t.procedure
    .input(
      v.object({
        clientRequestToken: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-=]*/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
          ),
        ),
        fleet: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The target fleet for the synchronization.'),
        ),
      }),
    )
    .output(SyncDeploymentJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
