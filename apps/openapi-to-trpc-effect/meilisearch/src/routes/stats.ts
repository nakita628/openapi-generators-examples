import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StatsSchema } from '../components'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStats: t.procedure.output(Schema.toStandardSchemaV1(StatsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
