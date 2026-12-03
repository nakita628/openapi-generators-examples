import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisassociateWebACLRequestSchema, DisassociateWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729DisassociateWebACLRouter = t.router({
  postXAmzTargetAWSWAF20190729DisassociateWebACL: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateWebACLRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateWebACLResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
