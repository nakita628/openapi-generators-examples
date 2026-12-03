import { initTRPC, TRPCError } from '@trpc/server'
import { CreateContextRequestSchema, CreateContextResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateContextRouter = t.router({
  postXAmzTargetSageMakerCreateContext: t.procedure
    .input(CreateContextRequestSchema)
    .output(CreateContextResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
