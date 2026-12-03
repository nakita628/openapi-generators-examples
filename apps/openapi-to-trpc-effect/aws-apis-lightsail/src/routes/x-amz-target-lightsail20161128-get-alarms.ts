import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAlarmsRequestSchema, GetAlarmsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetAlarmsRouter = t.router({
  postXAmzTargetLightsail20161128GetAlarms: t.procedure
    .input(Schema.toStandardSchemaV1(GetAlarmsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAlarmsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
