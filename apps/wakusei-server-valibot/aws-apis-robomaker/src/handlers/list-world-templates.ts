import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListWorldTemplatesResponseSchema } from '../components'

export const postListWorldTemplates = os
  .route({
    method: 'POST',
    path: '/listWorldTemplates',
    description: 'Lists world templates.',
    successDescription: 'Success',
  })
  .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
  .output(ListWorldTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
