import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteApplicationRequestSchema, DeleteApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDeleteApplicationRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceDeleteApplication: t.procedure
    .input(DeleteApplicationRequestSchema)
    .output(DeleteApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
