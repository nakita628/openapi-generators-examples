import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAccessRequestSchema, CreateAccessResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceCreateAccessRouter = t.router({
  postXAmzTargetTransferServiceCreateAccess: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAccessRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
