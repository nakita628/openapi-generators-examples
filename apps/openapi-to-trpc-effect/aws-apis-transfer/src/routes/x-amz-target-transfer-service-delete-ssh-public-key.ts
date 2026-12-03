import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteSshPublicKeyRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceDeleteSshPublicKeyRouter = t.router({
  postXAmzTargetTransferServiceDeleteSshPublicKey: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteSshPublicKeyRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
