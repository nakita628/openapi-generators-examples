import { os } from '@orpc/server'
import * as z from 'zod'
import { SearchDevicesFilterSchema, SearchDevicesResponseSchema } from '../components'

export const postDevices = os
  .route({
    method: 'POST',
    path: '/devices',
    description: 'Searches for devices using the specified filters.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
