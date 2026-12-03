import { initTRPC, TRPCError } from '@trpc/server'
import { SetTagsForResourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceSetTagsForResourceRouter = t.router({
  postXAmzTargetInspectorServiceSetTagsForResource: t.procedure
    .input(SetTagsForResourceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
