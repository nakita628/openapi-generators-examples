import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
