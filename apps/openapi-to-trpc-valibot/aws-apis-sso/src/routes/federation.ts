import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetRoleCredentialsResponseSchema } from '../components'

const t = initTRPC.create()

export const federationRouter = t.router({
  getFederationCredentialsRoleNameAccountIdXAmzSsoBearerToken: t.procedure
    .input(v.object({ role_name: v.string(), account_id: v.string() }))
    .output(GetRoleCredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
