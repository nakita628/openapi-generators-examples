import { os } from '@orpc/server'
import * as z from 'zod'
import { FormattedApiStackRegionSchema, GetStackRegions200ResponseSchema } from '../components'

export const getStackRegions = os
  .route({ method: 'GET', path: '/stack-regions', tags: ['stack-regions'] })
  .input(
    z.object({
      countryCode: z.string().exactOptional(),
      direction: z.enum(['asc', 'desc']).exactOptional(),
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      idIn: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      labels: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      orderBy: z.enum(['id', 'createdAt', 'updatedAt', 'sortOrder']).exactOptional(),
      orgId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      provider: z.enum(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']).exactOptional(),
      providerRegion: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      slugIn: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(GetStackRegions200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStackRegionsClosest = os
  .route({ method: 'GET', path: '/stack-regions/closest', tags: ['stack-regions'] })
  .input(
    z.object({
      orgId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      provider: z.enum(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']).exactOptional(),
    }),
  )
  .output(FormattedApiStackRegionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
