import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListDevicesForWirelessDeviceImportTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const wirelessDeviceImportTaskIdRouter = t.router({
  getWirelessDeviceImportTaskId: t.procedure
    .input(
      z.object({
        id: z.string().max(256),
        maxResults: z
          .int()
          .min(0)
          .max(250)
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        nextToken: z.string().max(4096).exactOptional(),
        status: z.enum(['INITIALIZED', 'PENDING', 'ONBOARDED', 'FAILED']).exactOptional(),
      }),
    )
    .output(ListDevicesForWirelessDeviceImportTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
