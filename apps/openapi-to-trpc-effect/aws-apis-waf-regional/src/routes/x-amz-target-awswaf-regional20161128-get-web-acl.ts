import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetWebACLRequestSchema, GetWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetWebACLRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetWebACL: t.procedure
    .input(Schema.toStandardSchemaV1(GetWebACLRequestSchema))
    .output(Schema.toStandardSchemaV1(GetWebACLResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
