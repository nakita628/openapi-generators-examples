import { os } from '@orpc/server'
import * as z from 'zod'
import { PointOfPresenceSchema } from '../components'

export const getPops = os
  .route({
    method: 'GET',
    path: '/pops',
    tags: ['pops'],
    description: 'List all PoPs',
    successDescription: 'List of: Point Of Presence',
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
      facility: z.string().exactOptional(),
      metro_area_network: z.string().exactOptional(),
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
    }),
  )
  .output(z.array(PointOfPresenceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPopsId = os
  .route({
    method: 'GET',
    path: '/pops/{id}',
    tags: ['pops'],
    description: 'Get a single point of presence',
    successDescription: 'Point Of Presence',
  })
  .input(z.object({ id: z.string().meta({ description: '' }) }))
  .output(PointOfPresenceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
