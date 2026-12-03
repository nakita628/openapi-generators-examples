import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const YourPullDOCRequestAPIPathRouter = t.router({
  postYourPullDOCRequestAPIPath: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
