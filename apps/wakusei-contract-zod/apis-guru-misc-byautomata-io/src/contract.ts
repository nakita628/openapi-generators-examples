import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        terms: z
          .looseObject({
            link: z
              .string()
              .meta({
                description:
                  'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
              })
              .exactOptional(),
          })
          .refine((val) => ['terms'].every((key) => key in val)),
      }),
    )
    .output(
      z.object({
        calls_per_month: z.string().exactOptional(),
        count_remaining: z.string().exactOptional(),
        data: z
          .array(
            z.object({
              article: ArticleSchema.exactOptional(),
              company: ContentProCompanySchema.exactOptional(),
              snippets: ContentProSnippetsSchema.exactOptional(),
            }),
          )
          .exactOptional(),
        renewal_date: z.string().exactOptional(),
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
    .input(z.object({ text: z.string().meta({ description: 'Any piece of text' }) }))
    .output(
      z.object({
        calls_per_month: z.string().exactOptional(),
        count_remaining: z.string().exactOptional(),
        data: z
          .array(
            z.object({
              article: ArticleSchema.exactOptional(),
              company: ContentProCompanySchema.exactOptional(),
              snippets: ContentProSnippetsSchema.exactOptional(),
            }),
          )
          .exactOptional(),
        renewal_date: z.string().exactOptional(),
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
      z.object({
        terms: z
          .looseObject({
            link: z
              .string()
              .meta({
                description:
                  'Comma separated list of search terms. Ex. terms=cloud+computing,enterprise,security',
              })
              .exactOptional(),
          })
          .refine((val) => ['terms'].every((key) => key in val)),
        page: z
          .looseObject({
            link: z
              .string()
              .meta({
                description:
                  'Results are returned in batches of approximately 15 companies. Use the page parameter to page through results.',
              })
              .exactOptional(),
          })
          .refine((val) => ['page'].every((key) => key in val))
          .default('0')
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        calls_per_month: z.string().exactOptional(),
        companies: z.array(SimilarCompanySearchSchema).exactOptional(),
        count_remaining: z.string().exactOptional(),
        renewal_date: z.string().exactOptional(),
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
      z.object({
        link: z.object({
          link: z.string().meta({ description: 'Any company website. Ex. apple.com' }),
        }),
        page: z
          .looseObject({
            link: z
              .string()
              .meta({
                description:
                  'Results are returned in batches of approximately 10 companies. Use the page parameter to page through results.',
              })
              .exactOptional(),
          })
          .refine((val) => ['page'].every((key) => key in val))
          .default('0')
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        calls_per_month: z.string().exactOptional(),
        companies: z.array(SimilarCompanySchema).exactOptional(),
        count_remaining: z.string().exactOptional(),
        input_company: InputCompanySchema.exactOptional(),
        renewal_date: z.string().exactOptional(),
      }),
    ),
}
