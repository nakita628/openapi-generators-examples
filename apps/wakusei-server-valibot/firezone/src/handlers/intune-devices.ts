import { os } from '@orpc/server'
import * as v from 'valibot'
import { IntuneDeviceListResponseSchema, IntuneDeviceResponseSchema } from '../components'

export const getIntuneDevicesId = os
  .route({
    method: 'GET',
    path: '/intune_devices/{id}',
    tags: ['Intune Devices'],
    summary: 'Show a synced Intune device',
    successDescription: 'Intune device response',
  })
  .input(v.object({ id: v.string() }))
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
  .output(IntuneDeviceListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
