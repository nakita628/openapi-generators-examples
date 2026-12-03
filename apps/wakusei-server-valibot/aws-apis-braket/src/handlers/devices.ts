import { os } from '@orpc/server'
import * as v from 'valibot'
import { SearchDevicesFilterSchema, SearchDevicesResponseSchema } from '../components'

export const postDevices = os
  .route({
    method: 'POST',
    path: '/devices',
    description: 'Searches for devices using the specified filters.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
