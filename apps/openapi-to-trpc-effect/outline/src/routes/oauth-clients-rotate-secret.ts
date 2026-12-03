import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OAuthClientSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const oauthClientsRotateSecretRouter = t.router({
  postOauthClientsRotateSecret: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier for the OAuth client.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(OAuthClientSchema),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
