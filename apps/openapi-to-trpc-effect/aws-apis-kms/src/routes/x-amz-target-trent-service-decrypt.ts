import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DecryptRequestSchema, DecryptResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceDecryptRouter = t.router({
  postXAmzTargetTrentServiceDecrypt: t.procedure
    .input(Schema.toStandardSchemaV1(DecryptRequestSchema))
    .output(Schema.toStandardSchemaV1(DecryptResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
