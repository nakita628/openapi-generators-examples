import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TokenRequestSchema, TokenResponseSchema } from '../components'

const t = initTRPC.create()

export const tokenRouter = t.router({
  postToken: t.procedure
    .input(Schema.toStandardSchemaV1(TokenRequestSchema))
    .output(Schema.toStandardSchemaV1(TokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
