import { os } from '@orpc/server'
import { type } from 'arktype'
import { PayRunSchema, PayRunsSchema } from '../components'

export const getPayRuns = os
  .route({
    method: 'GET',
    path: '/PayRuns',
    tags: ['PayrollAu'],
    summary: 'Retrieves pay runs',
    successDescription: 'search results matching criteria',
  })
  .input(
    type({
      'where?': type('string'),
      'order?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PayRunsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPayRuns = os
  .route({
    method: 'POST',
    path: '/PayRuns',
    tags: ['PayrollAu'],
    summary: 'Creates a pay run',
    successDescription: 'A successful request',
  })
  .input(type(PayRunSchema).array())
  .output(PayRunsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPayRunsPayRunID = os
  .route({
    method: 'GET',
    path: '/PayRuns/{PayRunID}',
    tags: ['PayrollAu'],
    summary: 'Retrieves a pay run by using a unique pay run id',
    successDescription: 'search results matching criteria',
  })
  .input(type({ PayRunID: type('string.uuid') }))
  .output(PayRunsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPayRunsPayRunID = os
  .route({
    method: 'POST',
    path: '/PayRuns/{PayRunID}',
    tags: ['PayrollAu'],
    summary: 'Updates a pay run',
    description: 'Update properties on a single PayRun',
    successDescription: 'A successful request',
  })
  .input(type({ PayRunID: type('string.uuid') }))
  .output(PayRunsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
