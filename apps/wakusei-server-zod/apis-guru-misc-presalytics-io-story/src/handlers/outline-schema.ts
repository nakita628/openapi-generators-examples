import { os } from '@orpc/server'
import * as z from 'zod'

export const getOutlineSchemaSchemaVersionStoryOutlineJson = os
  .route({
    method: 'GET',
    path: '/outline-schema/{schema_version}/story-outline.json',
    tags: ['Schemas'],
    summary: 'Story Outline Schema',
    description: 'Json Schema for validating Story Outline objects',
    successDescription: 'Success',
  })
  .input(z.object({ schema_version: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
