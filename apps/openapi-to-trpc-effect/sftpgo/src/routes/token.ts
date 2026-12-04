import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TokenSchema } from '../components'

const t = initTRPC.create()

export const tokenRouter = t.router({
  getToken: t.procedure.output(Schema.toStandardSchemaV1(TokenSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
