import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutAlarmRequestSchema, PutAlarmResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128PutAlarmRouter = t.router({
  postXAmzTargetLightsail20161128PutAlarm: t.procedure
    .input(Schema.toStandardSchemaV1(PutAlarmRequestSchema))
    .output(Schema.toStandardSchemaV1(PutAlarmResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
