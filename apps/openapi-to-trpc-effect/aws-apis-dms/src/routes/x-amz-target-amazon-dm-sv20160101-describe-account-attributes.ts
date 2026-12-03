import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeAccountAttributesMessageSchema,
  DescribeAccountAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeAccountAttributesRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeAccountAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAccountAttributesMessageSchema))
    .output(Schema.toStandardSchemaV1(DescribeAccountAttributesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
