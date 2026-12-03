import { os } from '@orpc/server'
import * as v from 'valibot'
import { FormattedApiStackRegionSchema, GetStackRegions200ResponseSchema } from '../components'

export const getStackRegions = os
  .route({ method: 'GET', path: '/stack-regions', tags: ['stack-regions'] })
  .input(
    v.object({
      countryCode: v.optional(v.string()),
      direction: v.optional(v.picklist(['asc', 'desc'])),
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      idIn: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      labels: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      orderBy: v.optional(v.picklist(['id', 'createdAt', 'updatedAt', 'sortOrder'])),
      orgId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      provider: v.optional(v.picklist(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal'])),
      providerRegion: v.optional(v.string()),
      slug: v.optional(v.string()),
      slugIn: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(GetStackRegions200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStackRegionsClosest = os
  .route({ method: 'GET', path: '/stack-regions/closest', tags: ['stack-regions'] })
  .input(
    v.object({
      orgId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      provider: v.optional(v.picklist(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal'])),
    }),
  )
  .output(FormattedApiStackRegionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
