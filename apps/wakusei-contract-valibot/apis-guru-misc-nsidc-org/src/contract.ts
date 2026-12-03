import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        searchTerms: v.optional(v.string()),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        startIndex: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        spatial: v.optional(v.optional(v.string(), '-180.0,-90.0,180.0,90.0')),
        sortKeys: v.optional(
          v.optional(
            v.picklist([
              'score,,desc',
              'spatial_area,,asc',
              'spatial_area,,desc',
              'temporal_duration,,asc',
              'temporal_duration,,desc',
              'updated,,desc',
            ]),
            'score,,desc',
          ),
        ),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        facetFilters: v.optional(v.string()),
        source: v.optional(v.optional(v.picklist(['NSIDC', 'ADE']), 'NSIDC')),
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
      v.object({
        searchTerms: v.optional(v.string()),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        startIndex: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        spatial: v.optional(v.optional(v.string(), '-180.0,-90.0,180.0,90.0')),
        sortKeys: v.optional(
          v.optional(
            v.picklist([
              'score,,desc',
              'spatial_area,,asc',
              'spatial_area,,desc',
              'temporal_duration,,asc',
              'temporal_duration,,desc',
              'updated,,desc',
            ]),
            'score,,desc',
          ),
        ),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        facetFilters: v.optional(v.string()),
        source: v.optional(v.optional(v.picklist(['NSIDC', 'ADE']), 'NSIDC')),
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
    .input(v.object({ q: v.string(), source: v.optional(v.picklist(['NSIDC', 'ADE']), 'NSIDC') })),
}
