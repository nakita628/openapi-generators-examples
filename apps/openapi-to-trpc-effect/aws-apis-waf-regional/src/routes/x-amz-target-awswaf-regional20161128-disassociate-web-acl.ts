import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisassociateWebACLRequestSchema, DisassociateWebACLResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DisassociateWebACLRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DisassociateWebACL: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateWebACLRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateWebACLResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
