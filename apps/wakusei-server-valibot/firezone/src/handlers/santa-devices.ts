import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      page_cursor: v.optional(v.string()),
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
  .input(v.object({ id: v.string() }))
  .output(SantaDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
