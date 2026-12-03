import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeEventDetailsRequestSchema,
  DescribeEventDetailsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHealth20160804DescribeEventDetailsRouter = t.router({
  postXAmzTargetAWSHealth20160804DescribeEventDetails: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEventDetailsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeEventDetailsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
