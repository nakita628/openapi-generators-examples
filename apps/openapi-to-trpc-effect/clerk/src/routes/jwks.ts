import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JWKSSchema } from '../components'

const t = initTRPC.create()

export const jwksRouter = t.router({
  getJwks: t.procedure.output(Schema.toStandardSchemaV1(JWKSSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
