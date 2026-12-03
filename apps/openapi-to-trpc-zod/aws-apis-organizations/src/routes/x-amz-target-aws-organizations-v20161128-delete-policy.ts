import { initTRPC, TRPCError } from '@trpc/server'
import { DeletePolicyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DeletePolicyRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DeletePolicy: t.procedure
    .input(DeletePolicyRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
