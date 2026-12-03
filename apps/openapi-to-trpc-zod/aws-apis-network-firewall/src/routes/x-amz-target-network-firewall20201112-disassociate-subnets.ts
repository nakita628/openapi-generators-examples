import { initTRPC, TRPCError } from '@trpc/server'
import { DisassociateSubnetsRequestSchema, DisassociateSubnetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DisassociateSubnetsRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DisassociateSubnets: t.procedure
    .input(DisassociateSubnetsRequestSchema)
    .output(DisassociateSubnetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
