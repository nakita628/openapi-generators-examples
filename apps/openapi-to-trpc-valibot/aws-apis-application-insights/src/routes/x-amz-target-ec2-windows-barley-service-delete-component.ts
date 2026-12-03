import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteComponentRequestSchema, DeleteComponentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDeleteComponentRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceDeleteComponent: t.procedure
    .input(DeleteComponentRequestSchema)
    .output(DeleteComponentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
