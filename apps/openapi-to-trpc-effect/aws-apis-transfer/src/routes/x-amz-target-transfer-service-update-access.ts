import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateAccessRequestSchema, UpdateAccessResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceUpdateAccessRouter = t.router({
  postXAmzTargetTransferServiceUpdateAccess: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAccessRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateAccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
