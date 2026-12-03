import { initTRPC, TRPCError } from '@trpc/server'
import { GetMergeOptionsInputSchema, GetMergeOptionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetMergeOptionsRouter = t.router({
  postXAmzTargetCodeCommit20150413GetMergeOptions: t.procedure
    .input(GetMergeOptionsInputSchema)
    .output(GetMergeOptionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
