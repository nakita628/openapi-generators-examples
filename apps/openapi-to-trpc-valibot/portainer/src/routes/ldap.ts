import { initTRPC, TRPCError } from '@trpc/server'
import { LdapCheckPayloadSchema } from '../components'

const t = initTRPC.create()

export const ldapRouter = t.router({
  postLdapCheck: t.procedure.input(LdapCheckPayloadSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
