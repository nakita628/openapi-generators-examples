import { os } from '@orpc/server'
import { type } from 'arktype'
import { PayItemSchema, PayItemsSchema } from '../components'

export const getPayItems = os
  .route({
    method: 'GET',
    path: '/PayItems',
    tags: ['PayrollAu'],
    summary: 'Retrieves pay items',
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
  .output(PayItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPayItems = os
  .route({
    method: 'POST',
    path: '/PayItems',
    tags: ['PayrollAu'],
    summary: 'Creates a pay item',
    successDescription: 'A successful request - currently returns empty array for JSON',
  })
  .input(PayItemSchema)
  .output(PayItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
