import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteTagsInputSchema, DeleteTagsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteTagsRouter = t.router({
  postXAmzTargetSageMakerDeleteTags: t.procedure
    .input(DeleteTagsInputSchema)
    .output(DeleteTagsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
