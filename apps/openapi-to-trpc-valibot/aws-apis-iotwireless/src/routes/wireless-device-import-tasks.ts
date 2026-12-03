import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListWirelessDeviceImportTasksResponseSchema } from '../components'

const t = initTRPC.create()

export const wirelessDeviceImportTasksRouter = t.router({
  getWirelessDeviceImportTasks: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(250)),
            v.description('The maximum number of results to return in this operation.'),
          ),
          nextToken: v.pipe(v.string(), v.maxCodePoints(4096)),
        }),
      ),
    )
    .output(ListWirelessDeviceImportTasksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
