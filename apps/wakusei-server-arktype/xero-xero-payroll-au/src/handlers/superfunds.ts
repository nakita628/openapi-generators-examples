import { os } from '@orpc/server'
import { type } from 'arktype'
import { SuperFundSchema, SuperFundsSchema } from '../components'

export const getSuperfunds = os
  .route({
    method: 'GET',
    path: '/Superfunds',
    tags: ['PayrollAu'],
    summary: 'Retrieves superfunds',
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
  .output(SuperFundsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSuperfunds = os
  .route({
    method: 'POST',
    path: '/Superfunds',
    tags: ['PayrollAu'],
    summary: 'Creates a superfund',
    successDescription: 'A successful request',
  })
  .input(type(SuperFundSchema).array())
  .output(SuperFundsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSuperfundsSuperFundID = os
  .route({
    method: 'GET',
    path: '/Superfunds/{SuperFundID}',
    tags: ['PayrollAu'],
    summary: 'Retrieves a superfund by using a unique superfund ID',
    successDescription: 'search results matching criteria',
  })
  .input(type({ SuperFundID: type('string.uuid') }))
  .output(SuperFundsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSuperfundsSuperFundID = os
  .route({
    method: 'POST',
    path: '/Superfunds/{SuperFundID}',
    tags: ['PayrollAu'],
    summary: 'Updates a superfund',
    description: 'Update properties on a single Superfund',
    successDescription: 'A successful request',
  })
  .input(type({ SuperFundID: type('string.uuid') }))
  .output(SuperFundsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
