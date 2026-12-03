import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const YourPullURIRequestAPIPathRouter = t.router({
  postYourPullURIRequestAPIPath: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
