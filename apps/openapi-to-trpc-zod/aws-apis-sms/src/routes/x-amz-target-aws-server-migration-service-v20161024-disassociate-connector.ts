import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateConnectorRequestSchema,
  DisassociateConnectorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024DisassociateConnectorRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024DisassociateConnector: t.procedure
    .input(DisassociateConnectorRequestSchema)
    .output(DisassociateConnectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
