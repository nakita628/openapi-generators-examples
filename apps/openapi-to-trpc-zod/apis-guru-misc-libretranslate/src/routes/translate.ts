import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const translateRouter = t.router({
  postTranslate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
