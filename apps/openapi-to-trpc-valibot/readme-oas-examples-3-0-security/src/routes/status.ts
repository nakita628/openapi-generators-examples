import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const statusRouter = t.router({
  postStatus401: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
