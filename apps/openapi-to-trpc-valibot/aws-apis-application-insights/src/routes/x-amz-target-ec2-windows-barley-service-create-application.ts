import { initTRPC, TRPCError } from '@trpc/server'
import { CreateApplicationRequestSchema, CreateApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceCreateApplicationRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceCreateApplication: t.procedure
    .input(CreateApplicationRequestSchema)
    .output(CreateApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
