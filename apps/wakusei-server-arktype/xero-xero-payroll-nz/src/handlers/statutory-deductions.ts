import { os } from '@orpc/server'
import { type } from 'arktype'
import { StatutoryDeductionObjectSchema, StatutoryDeductionsSchema } from '../components'

export const getStatutoryDeductions = os
  .route({
    method: 'GET',
    path: '/StatutoryDeductions',
    tags: ['PayrollNz'],
    summary: 'Retrieves statutory deductions',
    successDescription: 'search results matching criteria',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(StatutoryDeductionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatutoryDeductionsId = os
  .route({
    method: 'GET',
    path: '/StatutoryDeductions/{id}',
    tags: ['PayrollNz'],
    summary: 'Retrieves a specific statutory deduction by using a unique statutory deductions id',
    successDescription: 'search results matching criteria',
  })
  .input(type({ id: type('string.uuid') }))
  .output(StatutoryDeductionObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
