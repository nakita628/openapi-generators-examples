import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListWirelessDeviceImportTasksResponseSchema } from '../components'

export const getWirelessDeviceImportTasks = os
  .route({
    method: 'GET',
    path: '/wireless_device_import_tasks',
    description: 'List wireless devices that have been added to an import task.',
    successDescription: 'Success',
  })
  .input(
    v.object({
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
    }),
  )
  .output(ListWirelessDeviceImportTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
