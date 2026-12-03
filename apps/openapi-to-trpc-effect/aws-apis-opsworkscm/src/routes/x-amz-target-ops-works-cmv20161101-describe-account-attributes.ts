import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeAccountAttributesRequestSchema,
  DescribeAccountAttributesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101DescribeAccountAttributesRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101DescribeAccountAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAccountAttributesRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAccountAttributesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
