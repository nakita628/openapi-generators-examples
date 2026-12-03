import { os } from '@orpc/server'
import * as v from 'valibot'
import { ArticleSchema } from '../components'

export const getContentJson = os
  .route({ method: 'GET', path: '/content.json', successDescription: 'An array of Articles' })
  .input(v.object({ url: v.string() }))
  .output(
    v.partial(
      v.object({
        copyright: v.string(),
        num_results: v.pipe(v.number(), v.integer()),
        results: v.array(ArticleSchema),
        status: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
