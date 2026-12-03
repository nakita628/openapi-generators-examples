import { os } from '@orpc/server'
import * as v from 'valibot'
import { PortainerTagSchema, TagsTagCreatePayloadSchema } from '../components'

export const getTags = os
  .route({
    method: 'GET',
    path: '/tags',
    tags: ['tags'],
    summary: 'List tags',
    description: 'List tags.\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .output(v.array(PortainerTagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTags = os
  .route({
    method: 'POST',
    path: '/tags',
    tags: ['tags'],
    summary: 'Create a new tag',
    description: 'Create a new tag.\n**Access policy**: administrator',
    successDescription: 'Success',
  })
  .input(TagsTagCreatePayloadSchema)
  .output(PortainerTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsId = os
  .route({
    method: 'DELETE',
    path: '/tags/{id}',
    tags: ['tags'],
    summary: 'Remove a tag',
    description: 'Remove a tag.\n**Access policy**: administrator',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
