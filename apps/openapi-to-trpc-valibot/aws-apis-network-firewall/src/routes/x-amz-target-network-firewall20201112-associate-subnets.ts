import { initTRPC, TRPCError } from '@trpc/server'
import { AssociateSubnetsRequestSchema, AssociateSubnetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112AssociateSubnetsRouter = t.router({
  postXAmzTargetNetworkFirewall20201112AssociateSubnets: t.procedure
    .input(AssociateSubnetsRequestSchema)
    .output(AssociateSubnetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
