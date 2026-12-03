import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const appinstallsRouter = t.router({
  deleteAppinstalls202609ExternalInstall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
