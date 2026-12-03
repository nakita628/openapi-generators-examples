import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeRefreshSchemasStatusMessageSchema,
  DescribeRefreshSchemasStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatusRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatus: t.procedure
    .input(DescribeRefreshSchemasStatusMessageSchema)
    .output(DescribeRefreshSchemasStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
