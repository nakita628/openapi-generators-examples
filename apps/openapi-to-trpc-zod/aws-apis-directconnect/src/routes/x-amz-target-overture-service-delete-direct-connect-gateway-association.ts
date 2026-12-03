import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteDirectConnectGatewayAssociationRequestSchema,
  DeleteDirectConnectGatewayAssociationResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationRouter = t.router({
  postXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociation: t.procedure
    .input(DeleteDirectConnectGatewayAssociationRequestSchema)
    .output(DeleteDirectConnectGatewayAssociationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
