import { os } from '@orpc/server'
import * as v from 'valibot'
import { IruDeviceListResponseSchema, IruDeviceResponseSchema } from '../components'

export const getIruDevicesId = os
  .route({
    method: 'GET',
    path: '/iru_devices/{id}',
    tags: ['Iru Devices'],
    summary: 'Show a synced Iru device',
    successDescription: 'Iru device response',
  })
  .input(v.object({ id: v.string() }))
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
  .output(IruDeviceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
