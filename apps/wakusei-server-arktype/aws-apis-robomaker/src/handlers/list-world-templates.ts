import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListWorldTemplatesResponseSchema } from '../components'

export const postListWorldTemplates = os
  .route({
    method: 'POST',
    path: '/listWorldTemplates',
    description: 'Lists world templates.',
    successDescription: 'Success',
  })
  .input(type({ 'maxResults?': type('string'), 'nextToken?': type('string') }))
  .output(ListWorldTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
