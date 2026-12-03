import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(PortainerTagSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
