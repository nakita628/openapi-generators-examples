import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListResourcesForWebACLRequestSchema,
  ListResourcesForWebACLResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729ListResourcesForWebACLRouter = t.router({
  postXAmzTargetAWSWAF20190729ListResourcesForWebACL: t.procedure
    .input(Schema.toStandardSchemaV1(ListResourcesForWebACLRequestSchema))
    .output(Schema.toStandardSchemaV1(ListResourcesForWebACLResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
