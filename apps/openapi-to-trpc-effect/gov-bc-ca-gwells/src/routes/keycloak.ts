import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const keycloakRouter = t.router({
  getKeycloak: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
