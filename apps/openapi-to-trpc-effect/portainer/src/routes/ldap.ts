import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LdapCheckPayloadSchema } from '../components'

const t = initTRPC.create()

export const ldapRouter = t.router({
  postLdapCheck: t.procedure
    .input(Schema.toStandardSchemaV1(LdapCheckPayloadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
