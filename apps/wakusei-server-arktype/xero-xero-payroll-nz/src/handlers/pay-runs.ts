import { os } from '@orpc/server'
import { type } from 'arktype'
import { PayRunObjectSchema, PayRunSchema, PayRunsSchema } from '../components'

export const getPayRuns = os
  .route({
    method: 'GET',
    path: '/PayRuns',
    tags: ['PayrollNz'],
    summary: 'Retrieves pay runs',
    successDescription: 'search results matching criteria',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': type("'Draft' | 'Posted'"),
    }),
  )
  .output(PayRunsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPayRuns = os
  .route({
    method: 'POST',
    path: '/PayRuns',
    tags: ['PayrollNz'],
    summary: 'Creates a pay run',
    successDescription: 'created payrun results',
  })
  .input(PayRunSchema)
  .output(PayRunObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPayRunsPayRunID = os
  .route({
    method: 'GET',
    path: '/PayRuns/{PayRunID}',
    tags: ['PayrollNz'],
    summary: 'Retrieves a specific pay run by using a unique pay run ID',
    successDescription: 'search results matching criteria',
  })
  .input(type({ PayRunID: type('string.uuid') }))
  .output(PayRunObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
