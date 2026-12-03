import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TokenResponseSchema } from '../components'

const t = initTRPC.create()

export const oauth2Router = t.router({
  postOauth2ApiV1Token: t.procedure
    .output(Schema.toStandardSchemaV1(TokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
