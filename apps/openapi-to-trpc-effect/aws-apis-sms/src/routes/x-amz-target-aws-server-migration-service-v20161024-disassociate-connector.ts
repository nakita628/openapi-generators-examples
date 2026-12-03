import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateConnectorRequestSchema,
  DisassociateConnectorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024DisassociateConnectorRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024DisassociateConnector: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateConnectorRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
