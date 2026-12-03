import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string.uuid').describe('Unique identifier for the collection to duplicate.'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          "An optional name for the new collection. If omitted, the original collection's name is reused.",
        ),
    }),
  )
  .output(type({ 'data?': CollectionSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
