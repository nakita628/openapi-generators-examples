import { initTRPC, TRPCError } from '@trpc/server'
import { CreateLogPatternRequestSchema, CreateLogPatternResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceCreateLogPatternRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceCreateLogPattern: t.procedure
    .input(CreateLogPatternRequestSchema)
    .output(CreateLogPatternResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
