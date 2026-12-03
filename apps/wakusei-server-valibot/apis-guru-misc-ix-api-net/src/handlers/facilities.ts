import { os } from '@orpc/server'
import * as v from 'valibot'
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
      organisation_name: v.optional(v.string()),
      metro_area: v.optional(v.string()),
      metro_area_network: v.optional(v.string()),
      address_country: v.optional(v.string()),
      address_locality: v.optional(v.string()),
      postal_code: v.optional(v.string()),
    }),
  )
  .output(v.array(FacilitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFacilitiesId = os
  .route({
    method: 'GET',
    path: '/facilities/{id}',
    tags: ['facilities'],
    description: 'Retrieve a facility by id',
    successDescription: 'List of: Facility',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
  .output(v.array(FacilitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
