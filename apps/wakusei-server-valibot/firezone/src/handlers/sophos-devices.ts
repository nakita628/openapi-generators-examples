import { os } from '@orpc/server'
import * as v from 'valibot'
import { SophosDeviceListResponseSchema, SophosDeviceResponseSchema } from '../components'

export const getSophosDevicesId = os
  .route({
    method: 'GET',
    path: '/sophos_devices/{id}',
    tags: ['Sophos Devices'],
    summary: 'Show a synced Sophos device',
    successDescription: 'Sophos device response',
  })
  .input(v.object({ id: v.string() }))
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
  .output(SophosDeviceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
