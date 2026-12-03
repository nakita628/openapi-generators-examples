import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListResourcesForWebACLRequestSchema,
  ListResourcesForWebACLResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListResourcesForWebACLRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListResourcesForWebACL: t.procedure
    .input(Schema.toStandardSchemaV1(ListResourcesForWebACLRequestSchema))
    .output(Schema.toStandardSchemaV1(ListResourcesForWebACLResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
