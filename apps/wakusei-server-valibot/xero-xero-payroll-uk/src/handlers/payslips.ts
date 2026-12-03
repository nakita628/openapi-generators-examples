import { os } from '@orpc/server'
import * as v from 'valibot'
import { PayslipObjectSchema, PayslipsSchema } from '../components'

export const getPayslips = os
  .route({
    method: 'GET',
    path: '/Payslips',
    tags: ['PayrollUk'],
    summary: 'Retrieves payslips',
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
      PayRunID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(PayslipsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPayslipsPayslipID = os
  .route({
    method: 'GET',
    path: '/Payslips/{PayslipID}',
    tags: ['PayrollUk'],
    summary: 'Retrieves a specific payslip by using a unique payslip ID',
    successDescription: 'search results matching criteria',
  })
  .input(
    v.object({
      PayslipID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(PayslipObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
