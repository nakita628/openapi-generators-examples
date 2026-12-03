import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetFolderInputSchema, GetFolderOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetFolderRouter = t.router({
  postXAmzTargetCodeCommit20150413GetFolder: t.procedure
    .input(Schema.toStandardSchemaV1(GetFolderInputSchema))
    .output(Schema.toStandardSchemaV1(GetFolderOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
