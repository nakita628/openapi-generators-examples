import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetChangeTokenStatusRequestSchema,
  GetChangeTokenStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128GetChangeTokenStatusRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128GetChangeTokenStatus: t.procedure
    .input(Schema.toStandardSchemaV1(GetChangeTokenStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(GetChangeTokenStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
