import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      family: z
        .string()
        .meta({ examples: ['{family_id}'] })
        .exactOptional(),
      maxLevel: z
        .string()
        .meta({ examples: ['{max_number_of_levels}'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
