import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteAlarmRequestSchema, DeleteAlarmResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteAlarmRouter = t.router({
  postXAmzTargetLightsail20161128DeleteAlarm: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAlarmRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteAlarmResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
