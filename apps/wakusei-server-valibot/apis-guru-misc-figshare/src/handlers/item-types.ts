import { os } from '@orpc/server'
import * as v from 'valibot'
import { ItemTypeSchema } from '../components'

export const getItemTypes = os
  .route({
    method: 'GET',
    path: '/item_types',
    tags: ['other'],
    summary: 'Item Types',
    description:
      'Returns the list of Item Types of the requested group. If no user is authenticated, returns the item types available for Figshare.',
    successDescription: 'OK. An array of item types',
  })
  .input(
    v.object({
      group_id: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          '0',
        ),
      ),
    }),
  )
  .output(v.array(ItemTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
