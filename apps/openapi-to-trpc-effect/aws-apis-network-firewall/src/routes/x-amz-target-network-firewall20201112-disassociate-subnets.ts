import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisassociateSubnetsRequestSchema, DisassociateSubnetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112DisassociateSubnetsRouter = t.router({
  postXAmzTargetNetworkFirewall20201112DisassociateSubnets: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateSubnetsRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateSubnetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
