import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      data: z
        .object({
          formats: z
            .array(
              z.object({
                format: z
                  .string()
                  .meta({
                    description:
                      'Short name of the format, the canonical extension without the dot.',
                    examples: ['docx'],
                  })
                  .exactOptional(),
                kind: z
                  .enum(['document', 'image'])
                  .meta({
                    description: "Whether the format is parsed as a document or OCR'd as an image.",
                    examples: ['document'],
                  })
                  .exactOptional(),
                extensions: z
                  .array(z.string())
                  .meta({
                    description: 'File extensions accepted for this format, canonical first.',
                    examples: [['.docx']],
                  })
                  .exactOptional(),
                mimeTypes: z
                  .array(z.string())
                  .meta({
                    description: 'MIME types accepted for this format.',
                    examples: [
                      ['application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
                    ],
                  })
                  .exactOptional(),
                available: z
                  .boolean()
                  .meta({
                    description:
                      'Whether `/parse` accepts this format for your requests right now. Always `true` for documents; image formats are `false` where image OCR is not enabled.',
                    examples: [true],
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
