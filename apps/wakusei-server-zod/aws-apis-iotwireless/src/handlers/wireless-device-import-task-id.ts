import { os } from '@orpc/server'
import * as z from 'zod'
import { ListDevicesForWirelessDeviceImportTaskResponseSchema } from '../components'

export const getWirelessDeviceImportTaskId = os
  .route({
    method: 'GET',
    path: '/wireless_device_import_task#id',
    description: 'List the Sidewalk devices in an import task and their onboarding status.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.string().max(256),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(250),
        )
        .meta({ description: 'The maximum number of results to return in this operation.' })
        .exactOptional(),
      nextToken: z.string().max(4096).exactOptional(),
      status: z.enum(['INITIALIZED', 'PENDING', 'ONBOARDED', 'FAILED']).exactOptional(),
    }),
  )
  .output(ListDevicesForWirelessDeviceImportTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
