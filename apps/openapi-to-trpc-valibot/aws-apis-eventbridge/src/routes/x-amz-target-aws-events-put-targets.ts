import { initTRPC, TRPCError } from '@trpc/server'
import { PutTargetsRequestSchema, PutTargetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsPutTargetsRouter = t.router({
  postXAmzTargetAWSEventsPutTargets: t.procedure
    .input(PutTargetsRequestSchema)
    .output(PutTargetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
