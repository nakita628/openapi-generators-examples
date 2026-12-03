import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteWebACLRequestSchema, DeleteWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteWebACLRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteWebACL: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteWebACLRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteWebACLResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
