import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateUserRequestSchema, UpdateUserResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceUpdateUserRouter = t.router({
  postXAmzTargetTransferServiceUpdateUser: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateUserRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
