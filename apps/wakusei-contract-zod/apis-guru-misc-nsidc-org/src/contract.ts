import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getFacets: oc
    .route({
      method: 'GET',
      path: '/Facets',
      tags: ['SwaggerDocs'],
      summary: 'View the facet information corresponding to a search',
      description:
        'In the NSIDC Search and Arctic Data Explorer interfaces, this endpoint is used in conjunction with /OpenSearch whenever a user submits a new search. Consequently, it has the same parameters as /OpenSearch.',
    })
    .input(
      z.object({
        searchTerms: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(25)
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  getOpenSearch: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(25)
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    ),
  getOpenSearchDescription: oc.route({
    method: 'GET',
    path: '/OpenSearchDescription',
    tags: ['SwaggerDocs'],
    summary: "Describes the web interface of NSIDC's data search engine",
    successDescription: 'Success',
  }),
  getSuggest: oc
    .route({
      method: 'GET',
      path: '/suggest',
      tags: ['SwaggerDocs'],
      summary: 'Suggest search terms based on a partial query',
      description:
        'In NSIDC Search and the Arctic Data Explorer, this endpoint is queried whenever the user types into the search terms box, and the returned suggestions are displayed in a dropdown beneath the search terms box. The q parameter and returned JSON follow the specifications of the OpenSearch Suggestions 1.0 extension.',
    })
    .input(z.object({ q: z.string(), source: z.enum(['NSIDC', 'ADE']).default('NSIDC') })),
}
