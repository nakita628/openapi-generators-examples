import { initTRPC, TRPCError } from '@trpc/server'
import { ListTagsForProjectRequestSchema, ListTagsForProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419ListTagsForProjectRouter = t.router({
  postXAmzTargetCodeStar20170419ListTagsForProject: t.procedure
    .input(ListTagsForProjectRequestSchema)
    .output(ListTagsForProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
