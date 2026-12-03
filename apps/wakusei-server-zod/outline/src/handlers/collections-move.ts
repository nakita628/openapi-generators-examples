import { os } from '@orpc/server'
import * as z from 'zod'

export const postCollectionsMove = os
  .route({
    method: 'POST',
    path: '/collections.move',
    tags: ['Collections'],
    summary: 'Move a collection',
    description:
      'Move a collection to a new position in the sidebar. Collections are ordered using a fractional index; provide the new index to reposition the collection relative to its siblings.',
  })
  .input(
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the collection.' }),
      index: z
        .string()
        .meta({
          description:
            'The fractional index to move the collection to, used for ordering in the sidebar.',
        }),
    }),
  )
  .output(
    z.object({
      success: z
        .boolean()
        .meta({ examples: [true] })
        .exactOptional(),
      data: z
        .object({
          index: z
            .string()
            .meta({ description: 'The fractional index the collection was moved to.' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
