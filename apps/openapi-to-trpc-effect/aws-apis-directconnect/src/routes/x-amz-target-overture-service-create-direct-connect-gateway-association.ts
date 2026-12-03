import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDirectConnectGatewayAssociationRequestSchema,
  CreateDirectConnectGatewayAssociationResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceCreateDirectConnectGatewayAssociationRouter = t.router({
  postXAmzTargetOvertureServiceCreateDirectConnectGatewayAssociation: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDirectConnectGatewayAssociationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDirectConnectGatewayAssociationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
