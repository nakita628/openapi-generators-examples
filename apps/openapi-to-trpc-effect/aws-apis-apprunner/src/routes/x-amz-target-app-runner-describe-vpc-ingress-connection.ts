import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeVpcIngressConnectionRequestSchema,
  DescribeVpcIngressConnectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerDescribeVpcIngressConnectionRouter = t.router({
  postXAmzTargetAppRunnerDescribeVpcIngressConnection: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeVpcIngressConnectionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeVpcIngressConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
