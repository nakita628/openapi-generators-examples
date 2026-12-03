import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { ConceptRelationSchema, ConceptSchema } from './components'

export const contract = {
  getNameConceptTypeSpecificConceptJson: oc
    .route({
      method: 'GET',
      path: '/name/{concept-type}/{specific-concept}.json',
      successDescription: 'An array of Concepts',
    })
    .input(
      v.object({
        'concept-type': v.picklist(['nytd_geo', 'nytd_per', 'nytd_org', 'nytd_des']),
        'specific-concept': v.string(),
        fields: v.optional(
          v.picklist([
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
          ]),
        ),
        query: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          num_results: v.pipe(v.number(), v.integer()),
          results: v.array(ConceptSchema),
          status: v.string(),
        }),
      ),
    ),
  getSearchJson: oc
    .route({ method: 'GET', path: '/search.json', successDescription: 'An array of Concepts' })
    .input(
      v.object({
        query: v.string(),
        offset: v.optional(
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
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        fields: v.optional(
          v.picklist([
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
          ]),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          copyright: v.string(),
          num_results: v.pipe(v.number(), v.integer()),
          results: v.array(ConceptRelationSchema),
          status: v.string(),
        }),
      ),
    ),
}
