import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteServerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDeleteServerRouter = t.router({
  postXAmzTargetTransferServiceDeleteServer: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteServerRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
