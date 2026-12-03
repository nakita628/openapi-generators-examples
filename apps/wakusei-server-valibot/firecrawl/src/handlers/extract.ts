import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ExtractResponseSchema,
  ExtractStatusResponseSchema,
  ScrapeOptionsSchema,
  ThreatProtectionOverrideSchema,
} from '../components'

export const postExtract = os
  .route({
    method: 'POST',
    path: '/extract',
    tags: ['Extraction'],
    summary: 'Extract structured data from pages using LLMs',
    successDescription: 'Successful extraction',
  })
  .input(
    v.object({
      urls: v.array(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('The URLs to extract data from. URLs should be in glob format.'),
        ),
      ),
      prompt: v.optional(
        v.pipe(v.string(), v.description('Prompt to guide the extraction process')),
      ),
      schema: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'Schema to define the structure of the extracted data. Must conform to [JSON Schema](https://json-schema.org/).',
          ),
        ),
      ),
      enableWebSearch: v.pipe(
        v.optional(v.boolean(), false),
        v.description('When true, the extraction will use web search to find additional data'),
      ),
      ignoreSitemap: v.pipe(
        v.optional(v.boolean(), false),
        v.description('When true, sitemap.xml files will be ignored during website scanning'),
      ),
      includeSubdomains: v.pipe(
        v.optional(v.boolean(), true),
        v.description('When true, subdomains of the provided URLs will also be scanned'),
      ),
      showSources: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'When true, the sources used to extract the data will be included in the response as `sources` key',
        ),
      ),
      scrapeOptions: v.optional(ScrapeOptionsSchema),
      ignoreInvalidURLs: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, an extract using the remaining valid URLs will be performed, and the invalid URLs will be returned in the invalidURLs field of the response.',
        ),
      ),
      threatProtection: v.optional(ThreatProtectionOverrideSchema),
    }),
  )
  .output(ExtractResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExtractId = os
  .route({
    method: 'GET',
    path: '/extract/{id}',
    tags: ['Extraction'],
    summary: 'Get the status of an extract job',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ExtractStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
