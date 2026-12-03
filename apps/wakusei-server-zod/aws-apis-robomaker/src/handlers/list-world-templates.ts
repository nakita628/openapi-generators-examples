import { os } from '@orpc/server'
import * as z from 'zod'
import { ListWorldTemplatesResponseSchema } from '../components'

export const postListWorldTemplates = os
  .route({
    method: 'POST',
    path: '/listWorldTemplates',
    description: 'Lists world templates.',
    successDescription: 'Success',
  })
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
  .output(ListWorldTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
