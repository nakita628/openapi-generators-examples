import { initTRPC, TRPCError } from '@trpc/server'
import { ListTagsForResourceRequestSchema, ListTagsForResourceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListTagsForResourceRouter = t.router({
  postXAmzTargetSSMContactsListTagsForResource: t.procedure
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
