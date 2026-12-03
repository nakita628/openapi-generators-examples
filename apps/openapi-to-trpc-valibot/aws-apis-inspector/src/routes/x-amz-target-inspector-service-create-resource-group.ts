import { initTRPC, TRPCError } from '@trpc/server'
import { CreateResourceGroupRequestSchema, CreateResourceGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceCreateResourceGroupRouter = t.router({
  postXAmzTargetInspectorServiceCreateResourceGroup: t.procedure
    .input(CreateResourceGroupRequestSchema)
    .output(CreateResourceGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
