import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      sourceIndexName: type('string'),
      destinationAppID: type('string'),
      destinationApiKey: type('string'),
      destinationIndexName: type('string'),
      'batchSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
