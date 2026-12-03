import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListWirelessDeviceImportTasksResponseSchema } from '../components'

export const getWirelessDeviceImportTasks = os
  .route({
    method: 'GET',
    path: '/wireless_device_import_tasks',
    description: 'List wireless devices that have been added to an import task.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 250')
        .describe('The maximum number of results to return in this operation.'),
      'nextToken?': type('string').narrow(
        (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
      ),
    }),
  )
  .output(ListWirelessDeviceImportTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
