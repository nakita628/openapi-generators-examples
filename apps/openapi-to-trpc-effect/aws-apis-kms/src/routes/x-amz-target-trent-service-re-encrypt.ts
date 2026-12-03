import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReEncryptRequestSchema, ReEncryptResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceReEncryptRouter = t.router({
  postXAmzTargetTrentServiceReEncrypt: t.procedure
    .input(Schema.toStandardSchemaV1(ReEncryptRequestSchema))
    .output(Schema.toStandardSchemaV1(ReEncryptResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
