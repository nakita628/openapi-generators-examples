import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ServerInfoSchema } from '../components'

const t = initTRPC.create()

export const serverRouter = t.router({
  getServer: t.procedure.output(Schema.toStandardSchemaV1(ServerInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
