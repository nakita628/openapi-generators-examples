import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(StatutoryDeductionObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
