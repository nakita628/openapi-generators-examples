import { os } from '@orpc/server'
import * as z from 'zod'
import { BlogArticleListSchema } from '../components'

export const getBlogs = os
  .route({
    method: 'GET',
    path: '/blogs',
    tags: ['Blog'],
    summary: 'Get blog posts - ordered by created desc by default',
    successDescription: 'List of blog articles',
  })
  .input(
    z.object({
      locale: z.string().exactOptional(),
      fallback: z.stringbool().exactOptional(),
      page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      per_page: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    }),
  )
  .output(BlogArticleListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
