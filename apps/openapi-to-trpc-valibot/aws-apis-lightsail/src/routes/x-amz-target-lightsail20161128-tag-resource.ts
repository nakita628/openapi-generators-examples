import { initTRPC, TRPCError } from '@trpc/server'
import { TagResourceRequestSchema, TagResourceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128TagResourceRouter = t.router({
  postXAmzTargetLightsail20161128TagResource: t.procedure
    .input(TagResourceRequestSchema)
    .output(TagResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
