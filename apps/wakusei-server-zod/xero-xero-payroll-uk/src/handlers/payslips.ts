import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      PayRunID: z.uuid(),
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
  .input(z.object({ PayslipID: z.uuid() }))
  .output(PayslipObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
