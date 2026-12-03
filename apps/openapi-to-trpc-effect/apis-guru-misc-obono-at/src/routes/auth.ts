import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AuthResultSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  getAuth: t.procedure.output(Schema.toStandardSchemaV1(AuthResultSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
