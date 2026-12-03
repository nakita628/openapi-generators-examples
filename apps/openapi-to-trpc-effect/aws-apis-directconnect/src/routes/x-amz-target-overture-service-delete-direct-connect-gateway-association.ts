import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteDirectConnectGatewayAssociationRequestSchema,
  DeleteDirectConnectGatewayAssociationResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociationRouter = t.router({
  postXAmzTargetOvertureServiceDeleteDirectConnectGatewayAssociation: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDirectConnectGatewayAssociationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDirectConnectGatewayAssociationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
