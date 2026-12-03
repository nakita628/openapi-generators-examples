import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TimeZoneSchema } from '../components'

const t = initTRPC.create()

export const timeZonesRouter = t.router({
  getTimeZones: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(TimeZoneSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
