import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateVpcConnectorRequestSchema, CreateVpcConnectorResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerCreateVpcConnectorRouter = t.router({
  postXAmzTargetAppRunnerCreateVpcConnector: t.procedure
    .input(Schema.toStandardSchemaV1(CreateVpcConnectorRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateVpcConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
