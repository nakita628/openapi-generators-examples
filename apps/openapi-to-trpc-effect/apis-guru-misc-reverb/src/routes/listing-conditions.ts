import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const listingConditionsRouter = t.router({
  getListingConditions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
