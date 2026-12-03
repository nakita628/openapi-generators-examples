import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateDirectConnectGatewayAssociationRequestSchema,
  CreateDirectConnectGatewayAssociationResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationRouter = t.router({
  postXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociation: t.procedure
    .input(CreateDirectConnectGatewayAssociationRequestSchema)
    .output(CreateDirectConnectGatewayAssociationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
