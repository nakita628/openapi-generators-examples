import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListDevicesForWirelessDeviceImportTaskResponseSchema } from '../components'

export const getWirelessDeviceImportTaskId = os
  .route({
    method: 'GET',
    path: '/wireless_device_import_task#id',
    description: 'List the Sidewalk devices in an import task and their onboarding status.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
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
      'status?': type("'INITIALIZED' | 'PENDING' | 'ONBOARDED' | 'FAILED'"),
    }),
  )
  .output(ListDevicesForWirelessDeviceImportTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
