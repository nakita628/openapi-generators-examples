import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteWebACLRequestSchema, DeleteWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729DeleteWebACLRouter = t.router({
  postXAmzTargetAWSWAF20190729DeleteWebACL: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteWebACLRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteWebACLResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
