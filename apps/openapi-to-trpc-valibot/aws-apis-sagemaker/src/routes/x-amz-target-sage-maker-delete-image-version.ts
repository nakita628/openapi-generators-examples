import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteImageVersionRequestSchema, DeleteImageVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerDeleteImageVersionRouter = t.router({
  postXAmzTargetSageMakerDeleteImageVersion: t.procedure
    .input(DeleteImageVersionRequestSchema)
    .output(DeleteImageVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
