import { initTRPC, TRPCError } from '@trpc/server'
import { CreateImageVersionRequestSchema, CreateImageVersionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateImageVersionRouter = t.router({
  postXAmzTargetSageMakerCreateImageVersion: t.procedure
    .input(CreateImageVersionRequestSchema)
    .output(CreateImageVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
