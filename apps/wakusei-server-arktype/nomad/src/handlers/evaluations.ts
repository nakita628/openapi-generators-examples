import { os } from '@orpc/server'
import { type } from 'arktype'
import { EvaluationSchema } from '../components'

export const getEvaluations = os
  .route({ method: 'GET', path: '/evaluations', tags: ['Evaluations'] })
  .input(
    type({
      'region?': type('string'),
      'namespace?': type('string'),
      'wait?': type('string'),
      'stale?': type('string'),
      'prefix?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'next_token?': type('string'),
    }),
  )
  .output(type(EvaluationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
