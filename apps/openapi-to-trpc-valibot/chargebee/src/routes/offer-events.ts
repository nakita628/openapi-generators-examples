import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const offerEventsRouter = t.router({
  postOfferEvents: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
