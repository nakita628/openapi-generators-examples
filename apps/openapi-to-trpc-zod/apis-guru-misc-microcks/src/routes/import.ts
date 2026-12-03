import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const importRouter = t.router({
  postImport: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
