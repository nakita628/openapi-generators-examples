import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ScheduleRunRequestSchema, ScheduleRunResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ScheduleRunRouter = t.router({
  postXAmzTargetDeviceFarm20150623ScheduleRun: t.procedure
    .input(Schema.toStandardSchemaV1(ScheduleRunRequestSchema))
    .output(Schema.toStandardSchemaV1(ScheduleRunResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
