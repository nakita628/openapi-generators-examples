import { os } from '@orpc/server'
import { type } from 'arktype'
import { EcSchema } from '../components'

export const getEc = os
  .route({
    method: 'GET',
    path: '/ec',
    summary:
      'The entropy calculator - alias ec -, analyzes a password and calculates its entropy.\n\nEntropy calculator requests are billed.\n',
    successDescription: 'The password analysis, including the calculated entropy.',
  })
  .input(
    type({
      password: type('string'),
      'outputFormat?': type('string'),
      'penalty?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'reqId?': type('string'),
    }),
  )
  .output(EcSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
