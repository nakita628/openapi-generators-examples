import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SystemObjectSchema } from '../components'

const t = initTRPC.create()

export const AirQualityRouter = t.router({
  getAirQuality: t.procedure.output(Schema.toStandardSchemaV1(SystemObjectSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
