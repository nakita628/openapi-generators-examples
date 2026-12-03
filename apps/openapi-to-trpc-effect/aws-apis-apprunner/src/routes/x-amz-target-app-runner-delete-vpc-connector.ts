import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteVpcConnectorRequestSchema, DeleteVpcConnectorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDeleteVpcConnectorRouter = t.router({
  postXAmzTargetAppRunnerDeleteVpcConnector: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteVpcConnectorRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteVpcConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
