import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteFileInputSchema, DeleteFileOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413DeleteFileRouter = t.router({
  postXAmzTargetCodeCommit20150413DeleteFile: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFileInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteFileOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
