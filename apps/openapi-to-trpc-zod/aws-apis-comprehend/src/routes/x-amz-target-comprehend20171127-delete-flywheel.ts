import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteFlywheelRequestSchema, DeleteFlywheelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127DeleteFlywheelRouter = t.router({
  postXAmzTargetComprehend20171127DeleteFlywheel: t.procedure
    .input(DeleteFlywheelRequestSchema)
    .output(DeleteFlywheelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
