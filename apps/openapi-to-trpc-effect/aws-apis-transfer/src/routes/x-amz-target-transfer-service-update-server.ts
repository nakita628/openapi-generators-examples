import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateServerRequestSchema, UpdateServerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceUpdateServerRouter = t.router({
  postXAmzTargetTransferServiceUpdateServer: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateServerRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateServerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
