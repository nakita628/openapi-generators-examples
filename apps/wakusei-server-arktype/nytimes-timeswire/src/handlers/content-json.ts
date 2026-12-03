import { os } from '@orpc/server'
import { type } from 'arktype'
import { ArticleSchema } from '../components'

export const getContentJson = os
  .route({ method: 'GET', path: '/content.json', successDescription: 'An array of Articles' })
  .input(type({ url: type('string') }))
  .output(
    type({
      'copyright?': 'string',
      'num_results?': 'number.integer',
      'results?': type(ArticleSchema).array(),
      'status?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
