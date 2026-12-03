import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetChangeTokenStatusRequestSchema,
  GetChangeTokenStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetChangeTokenStatusRouter = t.router({
  postXAmzTargetAWSWAF20150824GetChangeTokenStatus: t.procedure
    .input(Schema.toStandardSchemaV1(GetChangeTokenStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(GetChangeTokenStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
