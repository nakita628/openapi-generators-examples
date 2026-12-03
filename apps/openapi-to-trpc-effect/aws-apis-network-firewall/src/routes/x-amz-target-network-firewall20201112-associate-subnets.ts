import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociateSubnetsRequestSchema, AssociateSubnetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetNetworkFirewall20201112AssociateSubnetsRouter = t.router({
  postXAmzTargetNetworkFirewall20201112AssociateSubnets: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateSubnetsRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateSubnetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
