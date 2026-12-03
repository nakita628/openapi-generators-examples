import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      sourceIndexName: v.string(),
      destinationAppID: v.string(),
      destinationApiKey: v.string(),
      destinationIndexName: v.string(),
      batchSize: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
