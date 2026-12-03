import { os } from '@orpc/server'
import * as v from 'valibot'
import { PaginationSchema, PinSchema, PolicySchema } from '../components'

export const postPinsList = os
  .route({
    method: 'POST',
    path: '/pins.list',
    tags: ['Pins'],
    summary: 'List pins',
    description:
      'List the pinned documents for a collection, or for the home screen when no `collectionId` is provided.',
  })
  .input(
    v.intersect([
      PaginationSchema,
      v.partial(
        v.object({
          collectionId: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description('The collection to list pins for. Omit to list home screen pins.'),
          ),
        }),
      ),
    ]),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(PinSchema),
        pagination: PaginationSchema,
        policies: v.array(PolicySchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
