import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TestAlarmRequestSchema, TestAlarmResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128TestAlarmRouter = t.router({
  postXAmzTargetLightsail20161128TestAlarm: t.procedure
    .input(Schema.toStandardSchemaV1(TestAlarmRequestSchema))
    .output(Schema.toStandardSchemaV1(TestAlarmResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
