import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AuthSchema } from '../components'

const t = initTRPC.create()

export const tokensRouter = t.router({
  deleteTokens: t.procedure.output(Schema.toStandardSchemaV1(AuthSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
