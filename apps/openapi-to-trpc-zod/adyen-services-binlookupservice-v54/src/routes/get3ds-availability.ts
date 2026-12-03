import { initTRPC, TRPCError } from '@trpc/server'
import { ThreeDSAvailabilityRequestSchema, ThreeDSAvailabilityResponseSchema } from '../components'

const t = initTRPC.create()

export const get3dsAvailabilityRouter = t.router({
  postGet3dsAvailability: t.procedure
    .input(ThreeDSAvailabilityRequestSchema)
    .output(ThreeDSAvailabilityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
