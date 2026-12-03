import { os } from '@orpc/server'
import { type } from 'arktype'
import { SearchDevicesFilterSchema, SearchDevicesResponseSchema } from '../components'

export const postDevices = os
  .route({
    method: 'POST',
    path: '/devices',
    description: 'Searches for devices using the specified filters.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      filters: type(type(SearchDevicesFilterSchema).array())
        .and(type('0 <= unknown[] <= 10'))
        .describe('The filter values to use to search for a device.'),
    }),
  )
  .output(SearchDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
