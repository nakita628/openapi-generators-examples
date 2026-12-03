import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(
    v.object({
      deductionId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(DeductionObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
