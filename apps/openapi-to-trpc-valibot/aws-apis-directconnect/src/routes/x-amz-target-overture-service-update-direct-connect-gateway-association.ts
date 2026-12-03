import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateDirectConnectGatewayAssociationRequestSchema,
  UpdateDirectConnectGatewayAssociationResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceUpdateDirectConnectGatewayAssociationRouter = t.router({
  postXAmzTargetOvertureServiceUpdateDirectConnectGatewayAssociation: t.procedure
    .input(UpdateDirectConnectGatewayAssociationRequestSchema)
    .output(UpdateDirectConnectGatewayAssociationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
