import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CurrentAccessTokenSchema } from '../components'

const t = initTRPC.create()

export const tokenRouter = t.router({
  getToken: t.procedure.output(Schema.toStandardSchemaV1(CurrentAccessTokenSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
