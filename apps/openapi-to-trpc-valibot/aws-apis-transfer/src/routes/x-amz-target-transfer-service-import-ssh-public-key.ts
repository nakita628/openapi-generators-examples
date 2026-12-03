import { initTRPC, TRPCError } from '@trpc/server'
import { ImportSshPublicKeyRequestSchema, ImportSshPublicKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceImportSshPublicKeyRouter = t.router({
  postXAmzTargetTransferServiceImportSshPublicKey: t.procedure
    .input(ImportSshPublicKeyRequestSchema)
    .output(ImportSshPublicKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
