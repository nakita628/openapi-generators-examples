import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociateWebACLRequestSchema, AssociateWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128AssociateWebACLRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128AssociateWebACL: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateWebACLRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateWebACLResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
