import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeAccountAttributesMessageSchema,
  DescribeAccountAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeAccountAttributesRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeAccountAttributes: t.procedure
    .input(DescribeAccountAttributesMessageSchema)
    .output(DescribeAccountAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
