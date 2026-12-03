import { os } from '@orpc/server'
import * as v from 'valibot'
import { PayslipObjectSchema, PayslipsSchema } from '../components'

export const getPayslipPayslipID = os
  .route({
    method: 'GET',
    path: '/Payslip/{PayslipID}',
    tags: ['PayrollAu'],
    summary: 'Retrieves for a payslip by a unique payslip id',
    successDescription: 'search results matching criteria',
  })
  .input(
    v.object({
      PayslipID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
    }),
  )
  .output(PayslipObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPayslipPayslipID = os
  .route({
    method: 'POST',
    path: '/Payslip/{PayslipID}',
    tags: ['PayrollAu'],
    summary: 'Updates a payslip',
    description: 'Update lines on a single payslips',
    successDescription: 'A successful request - currently returns empty array for JSON',
  })
  .input(
    v.object({
      PayslipID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }),
      ),
    }),
  )
  .output(PayslipsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
