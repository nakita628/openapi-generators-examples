import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDocsSearch = os
  .route({
    method: 'GET',
    path: '/docs/search',
    tags: ['documentation'],
    summary:
      'Full-text search across the entire Windmill documentation. Provide one or more keywords; returns the most relevant docs pages, each with its Source URL and short matching snippets. Use this FIRST to find relevant pages by their content (a flag, function, error message, config key or concept). If the snippets answer the question, answer directly; otherwise call readDocsPage with a returned Source URL to read more.',
    successDescription: 'matching documentation pages',
  })
  .input(v.object({ query: v.string() }))
  .output(
    v.object({
      text: v.pipe(v.string(), v.description('Model-ready rendering of the results')),
      results: v.array(
        v.object({
          url: v.string(),
          title: v.string(),
          score: v.pipe(v.number(), v.integer()),
          snippets: v.array(v.string()),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocsPage = os
  .route({
    method: 'GET',
    path: '/docs/page',
    tags: ['documentation'],
    summary:
      'Fetch the markdown of a single Windmill documentation page. Provide the `url` of a page found via searchDocs (its Source URL). If the page is large, this returns its list of section headings instead of the full content; call again with the `section` argument set to one of those headings to read that section.',
    successDescription: 'documentation page content',
  })
  .input(v.object({ url: v.string(), section: v.optional(v.string()) }))
  .output(v.object({ text: v.string(), source_url: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
