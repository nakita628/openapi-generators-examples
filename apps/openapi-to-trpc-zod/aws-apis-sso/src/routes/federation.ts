import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetRoleCredentialsResponseSchema } from '../components'

const t = initTRPC.create()

export const federationRouter = t.router({
  getFederationCredentialsRoleNameAccountIdXAmzSsoBearerToken: t.procedure
    .input(z.object({ role_name: z.string(), account_id: z.string() }))
    .output(GetRoleCredentialsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
