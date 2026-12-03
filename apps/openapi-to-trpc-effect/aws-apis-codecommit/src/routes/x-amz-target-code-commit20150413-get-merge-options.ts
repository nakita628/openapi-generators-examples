import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetMergeOptionsInputSchema, GetMergeOptionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetMergeOptionsRouter = t.router({
  postXAmzTargetCodeCommit20150413GetMergeOptions: t.procedure
    .input(Schema.toStandardSchemaV1(GetMergeOptionsInputSchema))
    .output(Schema.toStandardSchemaV1(GetMergeOptionsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
