import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetRoleCredentialsResponseSchema } from '../components'

const t = initTRPC.create()

export const federationRouter = t.router({
  getFederationCredentialsRoleNameAccountIdXAmzSsoBearerToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ role_name: Schema.String, account_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetRoleCredentialsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
