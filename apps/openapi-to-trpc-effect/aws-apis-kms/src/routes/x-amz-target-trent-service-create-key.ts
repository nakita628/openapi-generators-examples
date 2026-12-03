import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateKeyRequestSchema, CreateKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceCreateKeyRouter = t.router({
  postXAmzTargetTrentServiceCreateKey: t.procedure
    .input(Schema.toStandardSchemaV1(CreateKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
