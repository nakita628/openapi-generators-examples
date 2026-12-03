import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListDevicesForWirelessDeviceImportTaskResponseSchema } from '../components'

export const getWirelessDeviceImportTaskId = os
  .route({
    method: 'GET',
    path: '/wireless_device_import_task#id',
    description: 'List the Sidewalk devices in an import task and their onboarding status.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.maxCodePoints(256)),
      maxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(250),
          ),
          v.description('The maximum number of results to return in this operation.'),
        ),
      ),
      nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
      status: v.optional(v.picklist(['INITIALIZED', 'PENDING', 'ONBOARDED', 'FAILED'])),
    }),
  )
  .output(ListDevicesForWirelessDeviceImportTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
