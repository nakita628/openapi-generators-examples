import { os } from '@orpc/server'
import { type } from 'arktype'

export const postVoice = os
  .route({ method: 'POST', path: '/voice', tags: ['voice'] })
  .input(
    type({
      to: type('string'),
      text: type('string').narrow(
        (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
      ),
      'xml?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('1 | 0'),
      'from?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
