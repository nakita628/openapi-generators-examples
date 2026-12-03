import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAccessRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDeleteAccessRouter = t.router({
  postXAmzTargetTransferServiceDeleteAccess: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAccessRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
