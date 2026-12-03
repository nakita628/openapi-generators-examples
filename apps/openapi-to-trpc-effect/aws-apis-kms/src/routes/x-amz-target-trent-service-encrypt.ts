import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EncryptRequestSchema, EncryptResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceEncryptRouter = t.router({
  postXAmzTargetTrentServiceEncrypt: t.procedure
    .input(Schema.toStandardSchemaV1(EncryptRequestSchema))
    .output(Schema.toStandardSchemaV1(EncryptResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
