import { os } from '@orpc/server'
import { type } from 'arktype'

export const getContributor = os
  .route({
    method: 'GET',
    path: '/contributor',
    tags: ['Contributor'],
    summary: 'Contributor Collection',
    description: 'Return a collection of Contributors.',
  })
  .input(
    type({
      'updatedAfter?': type('string').and(/date-time/),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContributorContributorId = os
  .route({
    method: 'GET',
    path: '/contributor/{contributorId}',
    tags: ['Contributor'],
    summary: 'Contributor Detail',
    description: 'Return the content of the selected contributor.',
  })
  .input(
    type({
      contributorId: type('string'),
      'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
