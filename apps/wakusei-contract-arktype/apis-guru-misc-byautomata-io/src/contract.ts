import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ArticleSchema,
  ContentProCompanySchema,
  ContentProSnippetsSchema,
  InputCompanySchema,
  SimilarCompanySchema,
  SimilarCompanySearchSchema,
} from './components'

export const contract = {
  getContentproSearch: oc
    .route({
      method: 'GET',
      path: '/contentpro-search',
      tags: ['contentpro-search'],
      summary: 'Send search terms to receive the most relevant articles and companies.',
      successDescription: 'A successful operation',
    })
    .input(
      type({
        terms: type({
          'link?': type('string').describe(
            'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
          ),
          terms: 'unknown',
        }),
      }),
    )
    .output(
      type({
        'calls_per_month?': 'string',
        'count_remaining?': 'string',
        'data?': type(
          type({
            'article?': ArticleSchema,
            'company?': ContentProCompanySchema,
            'snippets?': ContentProSnippetsSchema,
          }),
        ).array(),
        'renewal_date?': 'string',
      }),
    ),
  postContentproSimilarText: oc
    .route({
      method: 'POST',
      path: '/contentpro-similar-text',
      tags: ['contentpro-similar-text'],
      summary:
        'The /contentpro-similar-text endpoint accepts and arbitrary piece of text and returns similar articles and blogs written by companies.',
      successDescription: 'A successful operation',
    })
    .input(type({ text: type('string').describe('Any piece of text') }))
    .output(
      type({
        'calls_per_month?': 'string',
        'count_remaining?': 'string',
        'data?': type(
          type({
            'article?': ArticleSchema,
            'company?': ContentProCompanySchema,
            'snippets?': ContentProSnippetsSchema,
          }),
        ).array(),
        'renewal_date?': 'string',
      }),
    ),
  getSearch: oc
    .route({
      method: 'GET',
      path: '/search',
      tags: ['search'],
      summary: 'Send search terms to receive the most relevant companies along with text snippets.',
      successDescription: 'A successful operation',
    })
    .input(
      type({
        terms: type({
          'link?': type('string').describe(
            'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
          ),
          terms: 'unknown',
        }),
        'page?': type({
          'link?': type('string').describe(
            'Results are returned in batches of approximately 15 companies. Use the page parameter to page through results.',
          ),
          page: 'unknown',
        }),
      }),
    )
    .output(
      type({
        'calls_per_month?': 'string',
        'companies?': type(SimilarCompanySearchSchema).array(),
        'count_remaining?': 'string',
        'renewal_date?': 'string',
      }),
    ),
  getSimilar: oc
    .route({
      method: 'GET',
      path: '/similar',
      tags: ['similar'],
      summary: 'Send a company website to receive a list of companies related to them.',
      successDescription: 'A successful operation',
    })
    .input(
      type({
        link: type({ link: type('string').describe('Any company website. Ex. apple.com') }),
        'page?': type({
          'link?': type('string').describe(
            'Results are returned in batches of approximately 10 companies. Use the page parameter to page through results.',
          ),
          page: 'unknown',
        }),
      }),
    )
    .output(
      type({
        'calls_per_month?': 'string',
        'companies?': type(SimilarCompanySchema).array(),
        'count_remaining?': 'string',
        'input_company?': InputCompanySchema,
        'renewal_date?': 'string',
      }),
    ),
}
