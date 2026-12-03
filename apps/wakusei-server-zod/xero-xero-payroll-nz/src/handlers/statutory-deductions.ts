import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
  .output(StatutoryDeductionObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
