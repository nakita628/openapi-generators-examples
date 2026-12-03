import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteHostKeyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDeleteHostKeyRouter = t.router({
  postXAmzTargetTransferServiceDeleteHostKey: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteHostKeyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
