import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(TagResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
