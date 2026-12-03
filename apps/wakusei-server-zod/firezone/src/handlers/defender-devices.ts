import { os } from '@orpc/server'
import * as z from 'zod'
import { DefenderDeviceListResponseSchema, DefenderDeviceResponseSchema } from '../components'

export const getDefenderDevices = os
  .route({
    method: 'GET',
    path: '/defender_devices',
    tags: ['Defender Devices'],
    summary: 'List synced Defender devices',
    successDescription: 'Defender device response',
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
  .output(DefenderDeviceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDefenderDevicesDefenderDevice = os
  .route({
    method: 'GET',
    path: '/defender_devices/{defender_device}',
    tags: ['Defender Devices'],
    summary: 'Show a synced Defender device',
    successDescription: 'Defender device response',
  })
  .input(z.object({ defender_device: z.string() }))
  .output(DefenderDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
