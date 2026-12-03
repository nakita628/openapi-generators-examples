import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const translateFileRouter = t.router({
  postTranslateFile: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
