import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListWirelessDeviceImportTasksResponseSchema } from '../components'

const t = initTRPC.create()

export const wirelessDeviceImportTasksRouter = t.router({
  getWirelessDeviceImportTasks: t.procedure
    .input(
      z.object({
        maxResults: z
          .int()
          .min(0)
          .max(250)
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        nextToken: z.string().max(4096).exactOptional(),
      }),
    )
    .output(ListWirelessDeviceImportTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
