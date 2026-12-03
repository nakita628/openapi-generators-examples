import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateDirectConnectGatewayAssociationRequestSchema,
  UpdateDirectConnectGatewayAssociationResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceUpdateDirectConnectGatewayAssociationRouter = t.router({
  postXAmzTargetOvertureServiceUpdateDirectConnectGatewayAssociation: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDirectConnectGatewayAssociationRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDirectConnectGatewayAssociationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
