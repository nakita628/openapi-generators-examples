import { os } from '@orpc/server'
import * as z from 'zod'
import { SantaDeviceListResponseSchema, SantaDeviceResponseSchema } from '../components'

export const getSantaDevices = os
  .route({
    method: 'GET',
    path: '/santa_devices',
    tags: ['Santa Devices'],
    summary: 'List synced Santa devices',
    successDescription: 'Santa device response',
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
  .output(SantaDeviceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSantaDevicesId = os
  .route({
    method: 'GET',
    path: '/santa_devices/{id}',
    tags: ['Santa Devices'],
    summary: 'Show a synced Santa device',
    successDescription: 'Santa device response',
  })
  .input(z.object({ id: z.string() }))
  .output(SantaDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
