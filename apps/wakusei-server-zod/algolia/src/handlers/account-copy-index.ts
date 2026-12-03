import { os } from '@orpc/server'
import * as z from 'zod'

export const getAccountCopyIndex = os
  .route({
    method: 'GET',
    path: '/accountCopyIndex',
    tags: ['search'],
    summary:
      'Copies the given `sourceIndexName` records, rules and synonyms to an other Algolia application for the given `destinationIndexName`',
    description:
      'Copies the given `sourceIndexName` records, rules and synonyms to an other Algolia application for the given `destinationIndexName`.\n',
  })
  .input(
    z.object({
      sourceIndexName: z.string(),
      destinationAppID: z.string(),
      destinationApiKey: z.string(),
      destinationIndexName: z.string(),
      batchSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1000)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
