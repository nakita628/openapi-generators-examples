import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OAuthTokenForGrantTypesObjectSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthTokens: t.procedure
    .output(Schema.toStandardSchemaV1(OAuthTokenForGrantTypesObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
