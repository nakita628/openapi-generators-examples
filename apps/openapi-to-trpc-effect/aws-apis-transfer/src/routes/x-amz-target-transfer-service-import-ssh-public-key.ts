import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportSshPublicKeyRequestSchema, ImportSshPublicKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceImportSshPublicKeyRouter = t.router({
  postXAmzTargetTransferServiceImportSshPublicKey: t.procedure
    .input(Schema.toStandardSchemaV1(ImportSshPublicKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(ImportSshPublicKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
