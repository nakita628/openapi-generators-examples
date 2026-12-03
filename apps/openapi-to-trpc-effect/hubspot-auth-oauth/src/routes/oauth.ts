import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TokenInfoResponseBaseIFSchema, TokenResponseIFSchema } from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauth202609Token: t.procedure
    .output(Schema.toStandardSchemaV1(TokenResponseIFSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth202609TokenIntrospect: t.procedure
    .output(Schema.toStandardSchemaV1(TokenInfoResponseBaseIFSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth202609TokenRevoke: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
