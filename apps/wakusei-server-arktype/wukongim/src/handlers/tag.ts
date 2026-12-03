import { os } from '@orpc/server'
import { type } from 'arktype'
import { SuccessResponseSchema, TagRemoveRequestSchema, TagResponseSchema } from '../components'

export const getTag = os
  .route({
    method: 'GET',
    path: '/tag',
    tags: ['Tag'],
    summary: 'Get Tag',
    description: 'Get tag information',
    successDescription: 'Tag information',
  })
  .input(type({ tag: type('string') }))
  .output(TagResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTagRemove = os
  .route({
    method: 'POST',
    path: '/tag/remove',
    tags: ['Tag'],
    summary: 'Remove Tag',
    description: 'Remove a tag',
    successDescription: 'Tag removed successfully',
  })
  .input(TagRemoveRequestSchema)
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
