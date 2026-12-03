import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SearchDevicesFilterSchema, SearchDevicesResponseSchema } from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  postDevices: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        filters: v.pipe(
          v.pipe(v.array(SearchDevicesFilterSchema), v.minLength(0), v.maxLength(10)),
          v.description('The filter values to use to search for a device.'),
        ),
      }),
    )
    .output(SearchDevicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
