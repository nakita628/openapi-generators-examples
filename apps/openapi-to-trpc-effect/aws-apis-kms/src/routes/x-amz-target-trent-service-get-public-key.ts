import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetPublicKeyRequestSchema, GetPublicKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceGetPublicKeyRouter = t.router({
  postXAmzTargetTrentServiceGetPublicKey: t.procedure
    .input(Schema.toStandardSchemaV1(GetPublicKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(GetPublicKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
