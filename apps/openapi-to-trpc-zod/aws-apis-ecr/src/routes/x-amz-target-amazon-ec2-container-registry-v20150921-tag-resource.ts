import { initTRPC, TRPCError } from '@trpc/server'
import { TagResourceRequestSchema, TagResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921TagResourceRouter = t.router({
  postXAmzTargetAmazonEC2ContainerRegistryV20150921TagResource: t.procedure
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
