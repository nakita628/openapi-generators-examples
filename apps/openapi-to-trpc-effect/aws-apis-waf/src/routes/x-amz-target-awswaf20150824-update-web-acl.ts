import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateWebACLRequestSchema, UpdateWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateWebACLRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateWebACL: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateWebACLRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateWebACLResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
