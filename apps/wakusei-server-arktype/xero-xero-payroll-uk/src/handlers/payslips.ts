import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      PayRunID: type('string.uuid'),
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
  .input(type({ PayslipID: type('string.uuid') }))
  .output(PayslipObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
