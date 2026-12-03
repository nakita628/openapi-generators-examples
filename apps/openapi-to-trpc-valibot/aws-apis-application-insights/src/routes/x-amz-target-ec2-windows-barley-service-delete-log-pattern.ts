import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteLogPatternRequestSchema, DeleteLogPatternResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDeleteLogPatternRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceDeleteLogPattern: t.procedure
    .input(DeleteLogPatternRequestSchema)
    .output(DeleteLogPatternResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
