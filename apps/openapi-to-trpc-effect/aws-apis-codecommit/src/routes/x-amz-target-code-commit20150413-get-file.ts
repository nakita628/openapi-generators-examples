import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetFileInputSchema, GetFileOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetFileRouter = t.router({
  postXAmzTargetCodeCommit20150413GetFile: t.procedure
    .input(Schema.toStandardSchemaV1(GetFileInputSchema))
    .output(Schema.toStandardSchemaV1(GetFileOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
