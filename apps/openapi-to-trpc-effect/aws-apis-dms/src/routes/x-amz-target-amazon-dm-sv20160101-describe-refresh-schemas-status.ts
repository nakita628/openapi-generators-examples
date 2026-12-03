import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeRefreshSchemasStatusMessageSchema,
  DescribeRefreshSchemasStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatusRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatus: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeRefreshSchemasStatusMessageSchema))
    .output(Schema.toStandardSchemaV1(DescribeRefreshSchemasStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
