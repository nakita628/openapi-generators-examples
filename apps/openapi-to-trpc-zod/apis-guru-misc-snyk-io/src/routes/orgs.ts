import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const orgsRouter = t.router({
  getOrgs: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
