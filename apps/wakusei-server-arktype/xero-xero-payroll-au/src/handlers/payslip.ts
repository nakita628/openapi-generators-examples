import { os } from '@orpc/server'
import { type } from 'arktype'
import { PayslipObjectSchema, PayslipsSchema } from '../components'

export const getPayslipPayslipID = os
  .route({
    method: 'GET',
    path: '/Payslip/{PayslipID}',
    tags: ['PayrollAu'],
    summary: 'Retrieves for a payslip by a unique payslip id',
    successDescription: 'search results matching criteria',
  })
  .input(type({ PayslipID: type('string.uuid') }))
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
  .input(type({ PayslipID: type('string.uuid') }))
  .output(PayslipsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
