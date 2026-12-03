import { initTRPC, TRPCError } from '@trpc/server'
import { CreateSpaceRequestSchema, CreateSpaceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateSpaceRouter = t.router({
  postXAmzTargetSageMakerCreateSpace: t.procedure
    .input(CreateSpaceRequestSchema)
    .output(CreateSpaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
