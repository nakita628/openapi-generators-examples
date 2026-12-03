import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListAccessPreviewsResponseSchema } from '../components'

export const getAccessPreviewAnalyzerArn = os
  .route({
    method: 'GET',
    path: '/access-preview#analyzerArn',
    description: 'Retrieves a list of access previews for the specified analyzer.',
    successDescription: 'Success',
  })
  .input(
    type({
      analyzerArn: type('string').and(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
      'nextToken?': type('string'),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ListAccessPreviewsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
