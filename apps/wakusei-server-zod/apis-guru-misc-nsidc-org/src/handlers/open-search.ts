import { os } from '@orpc/server'
import * as z from 'zod'

export const getOpenSearch = os
  .route({
    method: 'GET',
    path: '/OpenSearch',
    tags: ['SwaggerDocs'],
    summary: 'Search documents using the OpenSearch 1.1 Specification',
    description:
      'This endpoint uses parameters from the OpenSearch 1.1 specification, as well as parameters from the OpenSearch Geo (1.0) and SRU (1.0) extensions.',
  })
  .input(
    z.object({
      searchTerms: z.string().exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(25)
        .exactOptional(),
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      spatial: z.string().default('-180.0,-90.0,180.0,90.0').exactOptional(),
      sortKeys: z
        .enum([
          'score,,desc',
          'spatial_area,,asc',
          'spatial_area,,desc',
          'temporal_duration,,asc',
          'temporal_duration,,desc',
          'updated,,desc',
        ])
        .default('score,,desc')
        .exactOptional(),
      startDate: z.iso.date().exactOptional(),
      endDate: z.iso.date().exactOptional(),
      facetFilters: z.string().exactOptional(),
      source: z.enum(['NSIDC', 'ADE']).default('NSIDC').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
