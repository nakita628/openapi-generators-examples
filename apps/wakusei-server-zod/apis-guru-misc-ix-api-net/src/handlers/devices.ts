import { os } from '@orpc/server'
import * as z from 'zod'
import { DeviceSchema } from '../components'

export const getDevices = os
  .route({
    method: 'GET',
    path: '/devices',
    tags: ['devices'],
    description: 'List available devices',
    successDescription: 'List of: Device',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            )
            .meta({ examples: ['id1,id2,id3'] }),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      capability_media_type: z.string().exactOptional(),
      capability_speed: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      capability_speed__lt: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      capability_speed__lte: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      capability_speed__gt: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      capability_speed__gte: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      facility: z.string().exactOptional(),
      pop: z.string().exactOptional(),
      metro_area_network: z.string().exactOptional(),
    }),
  )
  .output(z.array(DeviceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesId = os
  .route({
    method: 'GET',
    path: '/devices/{id}',
    tags: ['devices'],
    description: 'Get a specific device identified by id',
    successDescription: 'Device',
  })
  .input(z.object({ id: z.string().meta({ description: '' }) }))
  .output(DeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
