import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateImageVersionRequestSchema, UpdateImageVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateImageVersionRouter = t.router({
  postXAmzTargetSageMakerUpdateImageVersion: t.procedure
    .input(UpdateImageVersionRequestSchema)
    .output(UpdateImageVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
