import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { APIStatsResponseSchema } from '../components'

const t = initTRPC.create()

export const statsJsonRouter = t.router({
  getStatsJson: t.procedure.output(Schema.toStandardSchemaV1(APIStatsResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
