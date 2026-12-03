import { os } from '@orpc/server'
import * as z from 'zod'
import { CollectionSchema, PolicySchema } from '../components'

export const postCollectionsDuplicate = os
  .route({
    method: 'POST',
    path: '/collections.duplicate',
    tags: ['Collections'],
    summary: 'Duplicate a collection',
    description:
      "Duplicate an existing collection along with its published documents. The\noriginal collection's settings – icon, color, permission, sharing, and\nsorting – are preserved on the copy. Draft and archived documents are\nnot duplicated. Document duplication runs asynchronously in the\nbackground, so the copy may initially be returned before all of its\ndocuments have been created.\n",
  })
  .input(
    z.object({
      id: z.uuid().meta({ description: 'Unique identifier for the collection to duplicate.' }),
      name: z
        .string()
        .max(100)
        .meta({
          description:
            "An optional name for the new collection. If omitted, the original collection's name is reused.",
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: CollectionSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
