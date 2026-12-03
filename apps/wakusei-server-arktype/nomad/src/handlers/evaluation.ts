import { os } from '@orpc/server'
import { type } from 'arktype'
import { AllocationListStubSchema, EvaluationSchema } from '../components'

export const getEvaluationEvalID = os
  .route({ method: 'GET', path: '/evaluation/{evalID}', tags: ['Evaluations'] })
  .input(
    type({
      evalID: type('string'),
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
  .output(EvaluationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvaluationEvalIDAllocations = os
  .route({ method: 'GET', path: '/evaluation/{evalID}/allocations', tags: ['Evaluations'] })
  .input(
    type({
      evalID: type('string'),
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
  .output(type(AllocationListStubSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
