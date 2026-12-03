import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VerifyRequestSchema, VerifyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceVerifyRouter = t.router({
  postXAmzTargetTrentServiceVerify: t.procedure
    .input(Schema.toStandardSchemaV1(VerifyRequestSchema))
    .output(Schema.toStandardSchemaV1(VerifyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
