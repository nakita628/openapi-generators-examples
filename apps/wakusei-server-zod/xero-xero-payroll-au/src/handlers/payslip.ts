import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({ PayslipID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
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
    z.object({ PayslipID: z.uuid().meta({ examples: ['4ff1e5cc-9835-40d5-bb18-09fdb118db9c'] }) }),
  )
  .output(PayslipsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
