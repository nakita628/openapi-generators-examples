import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociateWebACLRequestSchema, AssociateWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729AssociateWebACLRouter = t.router({
  postXAmzTargetAWSWAF20190729AssociateWebACL: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateWebACLRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateWebACLResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
