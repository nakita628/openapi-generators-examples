import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetBlobInputSchema, GetBlobOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetBlobRouter = t.router({
  postXAmzTargetCodeCommit20150413GetBlob: t.procedure
    .input(Schema.toStandardSchemaV1(GetBlobInputSchema))
    .output(Schema.toStandardSchemaV1(GetBlobOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
