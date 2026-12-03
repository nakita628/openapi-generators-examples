import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JsonWebTokenSchema } from '../components'

const t = initTRPC.create()

export const refreshRouter = t.router({
  getRefresh: t.procedure.output(Schema.toStandardSchemaV1(JsonWebTokenSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
