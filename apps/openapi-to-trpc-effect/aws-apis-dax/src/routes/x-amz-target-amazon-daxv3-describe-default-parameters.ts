import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeDefaultParametersRequestSchema,
  DescribeDefaultParametersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDAXV3DescribeDefaultParametersRouter = t.router({
  postXAmzTargetAmazonDAXV3DescribeDefaultParameters: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDefaultParametersRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDefaultParametersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
