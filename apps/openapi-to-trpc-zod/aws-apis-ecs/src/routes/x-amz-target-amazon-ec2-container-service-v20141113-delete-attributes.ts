import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteAttributesRequestSchema, DeleteAttributesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113DeleteAttributesRouter = t.router({
  postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteAttributes: t.procedure
    .input(DeleteAttributesRequestSchema)
    .output(DeleteAttributesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
