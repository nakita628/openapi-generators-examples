import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const ConvertImageRouter = t.router({
  postConvertImage: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
