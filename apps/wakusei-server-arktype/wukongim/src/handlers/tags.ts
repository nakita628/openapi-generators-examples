import { os } from '@orpc/server'
import { type } from 'arktype'
import { TagResponseSchema } from '../components'

export const getTags = os
  .route({
    method: 'GET',
    path: '/tags',
    tags: ['Tag'],
    summary: 'List Tags',
    description: 'Get list of all tags',
    successDescription: 'List of tags',
  })
  .output(type(TagResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
