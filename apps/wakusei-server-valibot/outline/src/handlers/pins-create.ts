import { os } from '@orpc/server'
import * as v from 'valibot'
import { PinSchema, PolicySchema } from '../components'

export const postPinsCreate = os
  .route({
    method: 'POST',
    path: '/pins.create',
    tags: ['Pins'],
    summary: 'Pin a document',
    description:
      'Pin a document to the top of a collection or to the home screen. Pinned documents are visible to all members of the workspace. Provide a `collectionId` to pin within a collection, or omit it to pin to the home screen.',
  })
  .input(
    v.object({
      documentId: v.pipe(
        v.string(),
        v.description(
          'Identifier for the document to pin. Either the UUID or the urlId is acceptable.',
        ),
      ),
      collectionId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Identifier for the collection to pin the document to. Omit to pin to the home screen.',
          ),
        ),
      ),
      index: v.optional(
        v.pipe(
          v.string(),
          v.description('An optional fractional index to control the position of the pin.'),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: PinSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
