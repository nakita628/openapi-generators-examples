import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ConceptRelationSchema, ConceptSchema } from './components'

export const contract = {
  getNameConceptTypeSpecificConceptJson: oc
    .route({
      method: 'GET',
      path: '/name/{concept-type}/{specific-concept}.json',
      successDescription: 'An array of Concepts',
    })
    .input(
      z.object({
        'concept-type': z.enum(['nytd_geo', 'nytd_per', 'nytd_org', 'nytd_des']),
        'specific-concept': z.string(),
        fields: z
          .enum([
            'all',
            'pages',
            'ticker_symbol',
            'links',
            'taxonomy',
            'combinations',
            'geocodes',
            'article_list',
            'scope_notes',
            'search_api_query',
          ])
          .exactOptional(),
        query: z.string(),
      }),
    )
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        num_results: z.int().exactOptional(),
        results: z.array(ConceptSchema).exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
  getSearchJson: oc
    .route({ method: 'GET', path: '/search.json', successDescription: 'An array of Concepts' })
    .input(
      z.object({
        query: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        fields: z
          .enum([
            'all',
            'pages',
            'ticker_symbol',
            'links',
            'taxonomy',
            'combinations',
            'geocodes',
            'article_list',
            'scope_notes',
            'search_api_query',
          ])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        copyright: z.string().exactOptional(),
        num_results: z.int().exactOptional(),
        results: z.array(ConceptRelationSchema).exactOptional(),
        status: z.string().exactOptional(),
      }),
    ),
}
