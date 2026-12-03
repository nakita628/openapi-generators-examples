import { initTRPC, TRPCError } from '@trpc/server'
import { TagResourceRequestSchema, TagResourceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeTagResourceRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeTagResource: t.procedure
    .input(TagResourceRequestSchema)
    .output(TagResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
