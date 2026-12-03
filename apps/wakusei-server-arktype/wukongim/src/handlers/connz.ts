import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConnzResponseSchema } from '../components'

export const getConnz = os
  .route({
    method: 'GET',
    path: '/connz',
    tags: ['Monitoring'],
    summary: 'Get Connection Information',
    description: 'Get detailed information about connections',
    successDescription: 'Connection information',
  })
  .input(
    type({
      'sort?': type("'in_msgs' | 'out_msgs' | 'in_bytes' | 'out_bytes'"),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'uid?': type('string'),
      'node_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(ConnzResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
