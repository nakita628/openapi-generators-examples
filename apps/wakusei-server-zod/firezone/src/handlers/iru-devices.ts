import { os } from '@orpc/server'
import * as z from 'zod'
import { IruDeviceListResponseSchema, IruDeviceResponseSchema } from '../components'

export const getIruDevicesId = os
  .route({
    method: 'GET',
    path: '/iru_devices/{id}',
    tags: ['Iru Devices'],
    summary: 'Show a synced Iru device',
    successDescription: 'Iru device response',
  })
  .input(z.object({ id: z.string() }))
  .output(IruDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIruDevices = os
  .route({
    method: 'GET',
    path: '/iru_devices',
    tags: ['Iru Devices'],
    summary: 'List synced Iru devices',
    successDescription: 'Iru device response',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
    }),
  )
  .output(IruDeviceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
