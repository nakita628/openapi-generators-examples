import { initTRPC, TRPCError } from '@trpc/server'
import { DetachPolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DetachPolicyRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DetachPolicy: t.procedure
    .input(DetachPolicyRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
