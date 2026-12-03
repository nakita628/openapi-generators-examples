import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartFlywheelIterationRequestSchema,
  StartFlywheelIterationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StartFlywheelIterationRouter = t.router({
  postXAmzTargetComprehend20171127StartFlywheelIteration: t.procedure
    .input(StartFlywheelIterationRequestSchema)
    .output(StartFlywheelIterationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
