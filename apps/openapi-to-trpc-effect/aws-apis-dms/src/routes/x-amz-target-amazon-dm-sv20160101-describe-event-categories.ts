import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeEventCategoriesMessageSchema,
  DescribeEventCategoriesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeEventCategoriesRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeEventCategories: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeEventCategoriesMessageSchema))
    .output(Schema.toStandardSchemaV1(DescribeEventCategoriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
