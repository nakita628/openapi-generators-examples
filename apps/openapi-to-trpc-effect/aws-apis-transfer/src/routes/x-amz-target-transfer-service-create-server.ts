import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateServerRequestSchema, CreateServerResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceCreateServerRouter = t.router({
  postXAmzTargetTransferServiceCreateServer: t.procedure
    .input(Schema.toStandardSchemaV1(CreateServerRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateServerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
