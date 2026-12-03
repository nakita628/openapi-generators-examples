import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(DocumentBlockListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
