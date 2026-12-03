import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
      type({
        'searchTerms?': type('string'),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startIndex?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'spatial?': type('string'),
        'sortKeys?': type(
          "'score,,desc' | 'spatial_area,,asc' | 'spatial_area,,desc' | 'temporal_duration,,asc' | 'temporal_duration,,desc' | 'updated,,desc'",
        ),
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'facetFilters?': type('string'),
        'source?': type("'NSIDC' | 'ADE'"),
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
      type({
        'searchTerms?': type('string'),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startIndex?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'spatial?': type('string'),
        'sortKeys?': type(
          "'score,,desc' | 'spatial_area,,asc' | 'spatial_area,,desc' | 'temporal_duration,,asc' | 'temporal_duration,,desc' | 'updated,,desc'",
        ),
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'facetFilters?': type('string'),
        'source?': type("'NSIDC' | 'ADE'"),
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
    .input(type({ q: type('string'), source: type("'NSIDC' | 'ADE'") })),
}
