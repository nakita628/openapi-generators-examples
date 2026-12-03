import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { VerifyMacRequestSchema, VerifyMacResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceVerifyMacRouter = t.router({
  postXAmzTargetTrentServiceVerifyMac: t.procedure
    .input(Schema.toStandardSchemaV1(VerifyMacRequestSchema))
    .output(Schema.toStandardSchemaV1(VerifyMacResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
