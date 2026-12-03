import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SearchDevicesFilterSchema, SearchDevicesResponseSchema } from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  postDevices: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .array(SearchDevicesFilterSchema)
          .min(0)
          .max(10)
          .meta({ description: 'The filter values to use to search for a device.' }),
      }),
    )
    .output(SearchDevicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
