import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutFileInputSchema, PutFileOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413PutFileRouter = t.router({
  postXAmzTargetCodeCommit20150413PutFile: t.procedure
    .input(Schema.toStandardSchemaV1(PutFileInputSchema))
    .output(Schema.toStandardSchemaV1(PutFileOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
