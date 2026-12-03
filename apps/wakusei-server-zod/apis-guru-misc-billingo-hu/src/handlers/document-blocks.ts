import { os } from '@orpc/server'
import * as z from 'zod'
import { DocumentBlockListSchema } from '../components'

export const getDocumentBlocks = os
  .route({
    method: 'GET',
    path: '/document-blocks',
    tags: ['DocumentBlock'],
    summary: 'List all document blocks',
    description:
      'Returns a list of your document blocks. The document blocks are returned sorted by creation date, with the most recent document blocks appearing first.',
    successDescription: 'Success response',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(DocumentBlockListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
