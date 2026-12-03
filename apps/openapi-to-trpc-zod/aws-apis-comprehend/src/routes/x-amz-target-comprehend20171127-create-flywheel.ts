import { initTRPC, TRPCError } from '@trpc/server'
import { CreateFlywheelRequestSchema, CreateFlywheelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127CreateFlywheelRouter = t.router({
  postXAmzTargetComprehend20171127CreateFlywheel: t.procedure
    .input(CreateFlywheelRequestSchema)
    .output(CreateFlywheelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
