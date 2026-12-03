import { os } from '@orpc/server'
import * as v from 'valibot'

export const getHyponyms = os
  .route({
    method: 'GET',
    path: '/hyponyms',
    tags: ['Language Model Direct Access'],
    summary: 'List hyponyms',
    description:
      'Lists all hyponyms related to a family. A hyponym is a child concent. E.g. "truck" is a hypernym of "vehicle".',
    successDescription: 'response',
  })
  .input(
    v.object({
      family: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{family_id}'] }))),
      maxLevel: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['{max_number_of_levels}'] })),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
