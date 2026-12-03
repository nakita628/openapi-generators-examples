import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PutTelemetryRecordsResultSchema, TelemetryRecordSchema } from '../components'

const t = initTRPC.create()

export const TelemetryRecordsRouter = t.router({
  postTelemetryRecords: t.procedure
    .input(
      v.object({
        TelemetryRecords: v.pipe(v.array(TelemetryRecordSchema), v.description('<p/>')),
        EC2InstanceId: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(20)), v.description('<p/>')),
        ),
        Hostname: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('<p/>')),
        ),
        ResourceARN: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(500)), v.description('<p/>')),
        ),
      }),
    )
    .output(PutTelemetryRecordsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
