import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportHostKeyRequestSchema, ImportHostKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceImportHostKeyRouter = t.router({
  postXAmzTargetTransferServiceImportHostKey: t.procedure
    .input(Schema.toStandardSchemaV1(ImportHostKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(ImportHostKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
