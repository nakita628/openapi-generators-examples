import { os } from '@orpc/server'
import { type } from 'arktype'
import { SshKeyDetailSchema } from '../components'

export const getSsh = os
  .route({
    method: 'GET',
    path: '/ssh',
    tags: ['SSH'],
    summary: 'Overview of SSH keys',
    successDescription: 'Success',
  })
  .input(
    type({
      'skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The number of items to skip in the resultset.'),
      'take?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe(
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        ),
    }),
  )
  .output(type(SshKeyDetailSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
