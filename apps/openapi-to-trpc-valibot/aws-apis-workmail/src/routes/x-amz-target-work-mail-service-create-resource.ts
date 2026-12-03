import { initTRPC, TRPCError } from '@trpc/server'
import { CreateResourceRequestSchema, CreateResourceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceCreateResourceRouter = t.router({
  postXAmzTargetWorkMailServiceCreateResource: t.procedure
    .input(CreateResourceRequestSchema)
    .output(CreateResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
