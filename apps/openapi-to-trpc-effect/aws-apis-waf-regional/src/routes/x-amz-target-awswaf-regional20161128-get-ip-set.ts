import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetIPSetRequestSchema, GetIPSetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetIPSetRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetIPSet: t.procedure
    .input(Schema.toStandardSchemaV1(GetIPSetRequestSchema))
    .output(Schema.toStandardSchemaV1(GetIPSetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
