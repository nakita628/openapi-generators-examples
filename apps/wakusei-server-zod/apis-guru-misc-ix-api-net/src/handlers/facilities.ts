import { os } from '@orpc/server'
import * as z from 'zod'
import { FacilitySchema } from '../components'

export const getFacilities = os
  .route({
    method: 'GET',
    path: '/facilities',
    tags: ['facilities'],
    description: 'Get a (filtered) list of `facilities`.',
    successDescription: 'List of: Facility',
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
      organisation_name: z.string().exactOptional(),
      metro_area: z.string().exactOptional(),
      metro_area_network: z.string().exactOptional(),
      address_country: z.string().exactOptional(),
      address_locality: z.string().exactOptional(),
      postal_code: z.string().exactOptional(),
    }),
  )
  .output(z.array(FacilitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFacilitiesId = os
  .route({
    method: 'GET',
    path: '/facilities/{id}',
    tags: ['facilities'],
    description: 'Retrieve a facility by id',
    successDescription: 'List of: Facility',
  })
  .input(z.object({ id: z.string().meta({ description: '' }) }))
  .output(z.array(FacilitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
