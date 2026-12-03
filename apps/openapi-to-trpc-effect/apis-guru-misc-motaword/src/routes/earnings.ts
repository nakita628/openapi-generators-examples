import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EarningsSchema } from '../components'

const t = initTRPC.create()

export const earningsRouter = t.router({
  getEarnings: t.procedure.output(Schema.toStandardSchemaV1(EarningsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
