import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteIPSetRequestSchema, DeleteIPSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128DeleteIPSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128DeleteIPSet: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteIPSetRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteIPSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
