import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateSpaceRequestSchema, UpdateSpaceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateSpaceRouter = t.router({
  postXAmzTargetSageMakerUpdateSpace: t.procedure
    .input(UpdateSpaceRequestSchema)
    .output(UpdateSpaceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
