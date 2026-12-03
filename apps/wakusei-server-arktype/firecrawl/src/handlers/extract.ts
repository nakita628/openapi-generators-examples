import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      urls: type(
        type('string.url').describe(
          'The URLs to extract data from. URLs should be in glob format.',
        ),
      ).array(),
      'prompt?': type('string').describe('Prompt to guide the extraction process'),
      'schema?': type({}).describe(
        'Schema to define the structure of the extracted data. Must conform to [JSON Schema](https://json-schema.org/).',
      ),
      'enableWebSearch?': type('boolean').describe(
        'When true, the extraction will use web search to find additional data',
      ),
      'ignoreSitemap?': type('boolean').describe(
        'When true, sitemap.xml files will be ignored during website scanning',
      ),
      'includeSubdomains?': type('boolean').describe(
        'When true, subdomains of the provided URLs will also be scanned',
      ),
      'showSources?': type('boolean').describe(
        'When true, the sources used to extract the data will be included in the response as `sources` key',
      ),
      'scrapeOptions?': ScrapeOptionsSchema,
      'ignoreInvalidURLs?': type('boolean').describe(
        'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, an extract using the remaining valid URLs will be performed, and the invalid URLs will be returned in the invalidURLs field of the response.',
      ),
      'threatProtection?': ThreatProtectionOverrideSchema,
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
  .input(type({ id: type('string.uuid') }))
  .output(ExtractStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
