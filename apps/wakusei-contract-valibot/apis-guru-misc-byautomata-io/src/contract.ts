import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        terms: v.pipe(
          v.looseObject({
            link: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
                ),
              ),
            ),
          }),
          v.check((input) => ['terms'].every((key) => key in input)),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          calls_per_month: v.string(),
          count_remaining: v.string(),
          data: v.array(
            v.partial(
              v.object({
                article: ArticleSchema,
                company: ContentProCompanySchema,
                snippets: ContentProSnippetsSchema,
              }),
            ),
          ),
          renewal_date: v.string(),
        }),
      ),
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
    .input(v.object({ text: v.pipe(v.string(), v.description('Any piece of text')) }))
    .output(
      v.partial(
        v.object({
          calls_per_month: v.string(),
          count_remaining: v.string(),
          data: v.array(
            v.partial(
              v.object({
                article: ArticleSchema,
                company: ContentProCompanySchema,
                snippets: ContentProSnippetsSchema,
              }),
            ),
          ),
          renewal_date: v.string(),
        }),
      ),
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
      v.object({
        terms: v.pipe(
          v.looseObject({
            link: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
                ),
              ),
            ),
          }),
          v.check((input) => ['terms'].every((key) => key in input)),
        ),
        page: v.optional(
          v.optional(
            v.pipe(
              v.looseObject({
                link: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Results are returned in batches of approximately 15 companies. Use the page parameter to page through results.',
                    ),
                  ),
                ),
              }),
              v.check((input) => ['page'].every((key) => key in input)),
            ),
            '0',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          calls_per_month: v.string(),
          companies: v.array(SimilarCompanySearchSchema),
          count_remaining: v.string(),
          renewal_date: v.string(),
        }),
      ),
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
      v.object({
        link: v.object({
          link: v.pipe(v.string(), v.description('Any company website. Ex. apple.com')),
        }),
        page: v.optional(
          v.optional(
            v.pipe(
              v.looseObject({
                link: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Results are returned in batches of approximately 10 companies. Use the page parameter to page through results.',
                    ),
                  ),
                ),
              }),
              v.check((input) => ['page'].every((key) => key in input)),
            ),
            '0',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          calls_per_month: v.string(),
          companies: v.array(SimilarCompanySchema),
          count_remaining: v.string(),
          input_company: InputCompanySchema,
          renewal_date: v.string(),
        }),
      ),
    ),
}
