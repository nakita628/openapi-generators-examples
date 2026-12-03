import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: ['id1,id2,id3'] }),
        ),
      ),
      name: v.optional(v.string()),
      capability_media_type: v.optional(v.string()),
      capability_speed: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      capability_speed__lt: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      capability_speed__lte: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      capability_speed__gt: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      capability_speed__gte: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      facility: v.optional(v.string()),
      pop: v.optional(v.string()),
      metro_area_network: v.optional(v.string()),
    }),
  )
  .output(v.array(DeviceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesId = os
  .route({
    method: 'GET',
    path: '/devices/{id}',
    tags: ['devices'],
    description: 'Get a specific device identified by id',
    successDescription: 'Device',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(DeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
