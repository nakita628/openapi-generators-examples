import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeductionObjectSchema, DeductionSchema, DeductionsSchema } from '../components'

export const getDeductions = os
  .route({
    method: 'GET',
    path: '/Deductions',
    tags: ['PayrollNz'],
    summary: 'Retrieves deductions for a specific employee',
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
  .output(DeductionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeductions = os
  .route({
    method: 'POST',
    path: '/Deductions',
    tags: ['PayrollNz'],
    summary: 'Creates a new deduction for a specific employee',
    successDescription: 'search results matching criteria',
  })
  .input(DeductionSchema)
  .output(DeductionObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDeductionsDeductionId = os
  .route({
    method: 'GET',
    path: '/Deductions/{deductionId}',
    tags: ['PayrollNz'],
    summary: 'Retrieves a single deduction by using a unique deduction ID',
    successDescription: 'search results matching criteria',
  })
  .input(type({ deductionId: type('string.uuid') }))
  .output(DeductionObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
