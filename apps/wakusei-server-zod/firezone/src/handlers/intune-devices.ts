import { os } from '@orpc/server'
import * as z from 'zod'
import { IntuneDeviceListResponseSchema, IntuneDeviceResponseSchema } from '../components'

export const getIntuneDevicesId = os
  .route({
    method: 'GET',
    path: '/intune_devices/{id}',
    tags: ['Intune Devices'],
    summary: 'Show a synced Intune device',
    successDescription: 'Intune device response',
  })
  .input(z.object({ id: z.string() }))
  .output(IntuneDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntuneDevices = os
  .route({
    method: 'GET',
    path: '/intune_devices',
    tags: ['Intune Devices'],
    summary: 'List synced Intune devices',
    successDescription: 'Intune device response',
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
  .output(IntuneDeviceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
