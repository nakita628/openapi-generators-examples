import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LiveBalanceSchema } from '../components'

const t = initTRPC.create()

export const liveBalanceRouter = t.router({
  getLiveBalance: t.procedure.output(Schema.toStandardSchemaV1(LiveBalanceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
