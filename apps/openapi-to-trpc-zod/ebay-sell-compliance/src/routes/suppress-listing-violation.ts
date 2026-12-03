import { initTRPC, TRPCError } from '@trpc/server'
import { SuppressViolationRequestSchema } from '../components'

const t = initTRPC.create()

export const suppressListingViolationRouter = t.router({
  postSuppressListingViolation: t.procedure
    .input(
      SuppressViolationRequestSchema.meta({
        description: 'This type is the base request type of the SuppressViolation method.',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
