import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PutTelemetryRecordsResultSchema, TelemetryRecordSchema } from '../components'

const t = initTRPC.create()

export const TelemetryRecordsRouter = t.router({
  postTelemetryRecords: t.procedure
    .input(
      z.object({
        TelemetryRecords: z.array(TelemetryRecordSchema).meta({ description: '<p/>' }),
        EC2InstanceId: z.string().max(20).meta({ description: '<p/>' }).exactOptional(),
        Hostname: z.string().max(255).meta({ description: '<p/>' }).exactOptional(),
        ResourceARN: z.string().max(500).meta({ description: '<p/>' }).exactOptional(),
      }),
    )
    .output(PutTelemetryRecordsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
