import { os } from '@orpc/server'
import * as v from 'valibot'
import { PinSchema, PolicySchema } from '../components'

export const postPinsInfo = os
  .route({
    method: 'POST',
    path: '/pins.info',
    tags: ['Pins'],
    summary: 'Retrieve a pin',
    description:
      'Retrieve the pin for a document, either within a collection or on the home screen.',
  })
  .input(
    v.object({
      documentId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Identifier for the pinned document.'),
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
          v.description('Identifier for the collection. Omit to retrieve the home screen pin.'),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: PinSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
