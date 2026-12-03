import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeEventCategoriesMessageSchema,
  DescribeEventCategoriesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeEventCategoriesRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeEventCategories: t.procedure
    .input(DescribeEventCategoriesMessageSchema)
    .output(DescribeEventCategoriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
