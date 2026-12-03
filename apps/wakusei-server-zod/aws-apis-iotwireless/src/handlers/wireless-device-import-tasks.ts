import { os } from '@orpc/server'
import * as z from 'zod'
import { ListWirelessDeviceImportTasksResponseSchema } from '../components'

export const getWirelessDeviceImportTasks = os
  .route({
    method: 'GET',
    path: '/wireless_device_import_tasks',
    description: 'List wireless devices that have been added to an import task.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(250),
        )
        .meta({ description: 'The maximum number of results to return in this operation.' })
        .exactOptional(),
      nextToken: z.string().max(4096).exactOptional(),
    }),
  )
  .output(ListWirelessDeviceImportTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
