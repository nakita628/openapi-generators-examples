import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateResourceRequestSchema, UpdateResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceUpdateResourceRouter = t.router({
  postXAmzTargetWorkMailServiceUpdateResource: t.procedure
    .input(UpdateResourceRequestSchema)
    .output(UpdateResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
