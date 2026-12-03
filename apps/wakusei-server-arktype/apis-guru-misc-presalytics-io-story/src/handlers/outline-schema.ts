import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOutlineSchemaSchemaVersionStoryOutlineJson = os
  .route({
    method: 'GET',
    path: '/outline-schema/{schema_version}/story-outline.json',
    tags: ['Schemas'],
    summary: 'Story Outline Schema',
    description: 'Json Schema for validating Story Outline objects',
    successDescription: 'Success',
  })
  .input(type({ schema_version: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
