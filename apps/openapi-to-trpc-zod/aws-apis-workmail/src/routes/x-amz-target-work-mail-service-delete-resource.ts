import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteResourceRequestSchema, DeleteResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteResourceRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteResource: t.procedure
    .input(DeleteResourceRequestSchema)
    .output(DeleteResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
