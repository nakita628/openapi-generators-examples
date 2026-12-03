import { os } from '@orpc/server'
import { type } from 'arktype'
import { ScrapeResponseSchema } from '../components'

export const postParse = os
  .route({
    method: 'POST',
    path: '/parse',
    tags: ['Scraping'],
    summary: 'Upload and parse a file',
    successDescription: 'Successful response',
  })
  .output(ScrapeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getParseFormats = os
  .route({
    method: 'GET',
    path: '/parse/formats',
    tags: ['Scraping'],
    summary: 'List file formats supported by /parse',
    successDescription:
      'Supported formats. Responses can be cached for up to an hour (`Cache-Control: private, max-age=3600`).',
  })
  .output(
    type({
      'success?': 'boolean',
      'data?': type({
        'formats?': type(
          type({
            'format?': type('string').describe(
              'Short name of the format, the canonical extension without the dot.',
            ),
            'kind?': type("'document' | 'image'").describe(
              "Whether the format is parsed as a document or OCR'd as an image.",
            ),
            'extensions?': type('string[]').describe(
              'File extensions accepted for this format, canonical first.',
            ),
            'mimeTypes?': type('string[]').describe('MIME types accepted for this format.'),
            'available?': type('boolean').describe(
              'Whether `/parse` accepts this format for your requests right now. Always `true` for documents; image formats are `false` where image OCR is not enabled.',
            ),
          }),
        ).array(),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
