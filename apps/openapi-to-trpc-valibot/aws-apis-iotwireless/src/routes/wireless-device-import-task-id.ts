import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListDevicesForWirelessDeviceImportTaskResponseSchema } from '../components'

const t = initTRPC.create()

export const wirelessDeviceImportTaskIdRouter = t.router({
  getWirelessDeviceImportTaskId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.maxCodePoints(256)),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(250)),
            v.description('The maximum number of results to return in this operation.'),
          ),
        ),
        nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
        status: v.optional(v.picklist(['INITIALIZED', 'PENDING', 'ONBOARDED', 'FAILED'])),
      }),
    )
    .output(ListDevicesForWirelessDeviceImportTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
