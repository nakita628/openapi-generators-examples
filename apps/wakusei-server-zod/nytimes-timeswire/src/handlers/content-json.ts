import { os } from '@orpc/server'
import * as z from 'zod'
import { ArticleSchema } from '../components'

export const getContentJson = os
  .route({ method: 'GET', path: '/content.json', successDescription: 'An array of Articles' })
  .input(z.object({ url: z.string() }))
  .output(
    z.object({
      copyright: z.string().exactOptional(),
      num_results: z.int().exactOptional(),
      results: z.array(ArticleSchema).exactOptional(),
      status: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
