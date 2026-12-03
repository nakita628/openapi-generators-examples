import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ defender_device: v.string() }))
  .output(DefenderDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
