import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ZoneSchema } from '../components'

const t = initTRPC.create()

export const zoneRouter = t.router({
  getZone: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ zones: Schema.optionalKey(Schema.Array(ZoneSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
