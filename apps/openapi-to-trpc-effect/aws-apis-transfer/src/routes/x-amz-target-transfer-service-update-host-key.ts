import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateHostKeyRequestSchema, UpdateHostKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceUpdateHostKeyRouter = t.router({
  postXAmzTargetTransferServiceUpdateHostKey: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateHostKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateHostKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
