import { initTRPC, TRPCError } from '@trpc/server'
import { AttachPolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128AttachPolicyRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128AttachPolicy: t.procedure
    .input(AttachPolicyRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
