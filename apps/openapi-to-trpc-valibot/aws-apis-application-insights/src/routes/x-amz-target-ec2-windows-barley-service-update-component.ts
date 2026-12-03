import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateComponentRequestSchema, UpdateComponentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceUpdateComponentRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceUpdateComponent: t.procedure
    .input(UpdateComponentRequestSchema)
    .output(UpdateComponentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
