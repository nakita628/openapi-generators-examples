import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeVpcConnectorRequestSchema,
  DescribeVpcConnectorResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDescribeVpcConnectorRouter = t.router({
  postXAmzTargetAppRunnerDescribeVpcConnector: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeVpcConnectorRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeVpcConnectorResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
