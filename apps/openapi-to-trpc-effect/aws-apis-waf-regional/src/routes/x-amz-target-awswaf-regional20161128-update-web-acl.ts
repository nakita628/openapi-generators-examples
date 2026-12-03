import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateWebACLRequestSchema, UpdateWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128UpdateWebACLRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128UpdateWebACL: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateWebACLRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateWebACLResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
