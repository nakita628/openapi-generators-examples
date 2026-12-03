import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteTagsRequestSchema, DeleteTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101DeleteTagsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101DeleteTags: t.procedure
    .input(DeleteTagsRequestSchema)
    .output(DeleteTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
