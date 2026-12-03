import { os } from '@orpc/server'
import * as z from 'zod'
import { SophosDeviceListResponseSchema, SophosDeviceResponseSchema } from '../components'

export const getSophosDevicesId = os
  .route({
    method: 'GET',
    path: '/sophos_devices/{id}',
    tags: ['Sophos Devices'],
    summary: 'Show a synced Sophos device',
    successDescription: 'Sophos device response',
  })
  .input(z.object({ id: z.string() }))
  .output(SophosDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSophosDevices = os
  .route({
    method: 'GET',
    path: '/sophos_devices',
    tags: ['Sophos Devices'],
    summary: 'List synced Sophos devices',
    successDescription: 'Sophos device response',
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
  .output(SophosDeviceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
