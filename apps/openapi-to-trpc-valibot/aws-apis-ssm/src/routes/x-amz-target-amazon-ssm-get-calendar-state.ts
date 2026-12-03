import { initTRPC, TRPCError } from '@trpc/server'
import { GetCalendarStateRequestSchema, GetCalendarStateResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetCalendarStateRouter = t.router({
  postXAmzTargetAmazonSSMGetCalendarState: t.procedure
    .input(GetCalendarStateRequestSchema)
    .output(GetCalendarStateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
