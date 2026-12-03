import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeHubRequestSchema, DescribeHubResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDescribeHubRouter = t.router({
  postXAmzTargetSageMakerDescribeHub: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeHubRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeHubResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
