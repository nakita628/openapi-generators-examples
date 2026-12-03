import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteTapeArchiveInputSchema, DeleteTapeArchiveOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DeleteTapeArchiveRouter = t.router({
  postXAmzTargetStorageGateway20130630DeleteTapeArchive: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTapeArchiveInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteTapeArchiveOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
