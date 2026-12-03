import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OAuthAuthenticationSchema, PaginationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const oauthAuthenticationsListRouter = t.router({
  postOauthAuthenticationsList: t.procedure
    .input(Schema.toStandardSchemaV1(PaginationSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(OAuthAuthenticationSchema)),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
          pagination: Schema.optionalKey(PaginationSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
