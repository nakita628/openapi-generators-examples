import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DeductionLinesSchema,
  EarningsLinesSchema,
  GrossEarningsHistorySchema,
  LeaveAccrualLinesSchema,
  LeaveEarningsLinesSchema,
  PaySlipObjectSchema,
  PaySlipsSchema,
  PaymentLinesSchema,
  ReimbursementLinesSchema,
  StatutoryDeductionLinesSchema,
  SuperannuationLinesSchema,
  TaxLinesSchema,
  TaxSettingsSchema,
  TimesheetEarningsLinesSchema,
} from '../components'

export const getPaySlips = os
  .route({
    method: 'GET',
    path: '/PaySlips',
    tags: ['PayrollNz'],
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
  .output(PaySlipsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaySlipsPaySlipID = os
  .route({
    method: 'GET',
    path: '/PaySlips/{PaySlipID}',
    tags: ['PayrollNz'],
    summary: 'Retrieves a specific payslip by a unique pay slip ID',
    successDescription: 'search results matching criteria',
  })
  .input(z.object({ PaySlipID: z.uuid() }))
  .output(PaySlipObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPaySlipsPaySlipID = os
  .route({
    method: 'PUT',
    path: '/PaySlips/{PaySlipID}',
    tags: ['PayrollNz'],
    summary: 'Creates an employee pay slip',
    successDescription: 'search results matching criteria',
  })
  .input(
    z.object({
      PaySlipID: z.uuid(),
      paySlipID: z
        .uuid()
        .meta({ description: 'The Xero identifier for a PaySlip' })
        .exactOptional(),
      employeeID: z
        .uuid()
        .meta({ description: 'The Xero identifier for payroll employee' })
        .exactOptional(),
      payRunID: z
        .uuid()
        .meta({ description: 'The Xero identifier for the associated payrun' })
        .exactOptional(),
      lastEdited: z.iso
        .date()
        .meta({ description: 'The date payslip was last updated' })
        .exactOptional(),
      firstName: z.string().meta({ description: 'Employee first name' }).exactOptional(),
      lastName: z.string().meta({ description: 'Employee last name' }).exactOptional(),
      totalEarnings: z
        .number()
        .meta({
          description: 'Total earnings before any deductions. Same as gross earnings for NZ.',
        })
        .exactOptional(),
      grossEarnings: z
        .number()
        .meta({
          description: 'Total earnings before any deductions. Same as total earnings for NZ.',
        })
        .exactOptional(),
      totalPay: z.number().meta({ description: 'The employee net pay' }).exactOptional(),
      totalEmployerTaxes: z
        .number()
        .meta({ description: "The employer's tax obligation" })
        .exactOptional(),
      totalEmployeeTaxes: z
        .number()
        .meta({
          description: "The part of an employee's earnings that is deducted for tax purposes",
        })
        .exactOptional(),
      totalDeductions: z
        .number()
        .meta({
          description: "Total amount subtracted from an employee's earnings to reach total pay",
        })
        .exactOptional(),
      totalReimbursements: z
        .number()
        .meta({
          description:
            'Total reimbursements are nontaxable payments to an employee used to repay out-of-pocket expenses when the person incurs those expenses through employment',
        })
        .exactOptional(),
      totalStatutoryDeductions: z
        .number()
        .meta({
          description: "Total amounts required by law to subtract from the employee's earnings",
        })
        .exactOptional(),
      totalSuperannuation: z
        .number()
        .meta({
          description:
            'Benefits (also called fringe benefits, perquisites or perks) are various non-earnings compensations provided to employees in addition to their normal earnings or salaries',
        })
        .exactOptional(),
      bacsHash: z.string().meta({ description: 'BACS Service User Number' }).exactOptional(),
      paymentMethod: z
        .enum(['Cheque', 'Electronically', 'Manual'])
        .meta({ description: 'The payment method code' })
        .exactOptional(),
      earningsLines: EarningsLinesSchema.exactOptional(),
      leaveEarningsLines: LeaveEarningsLinesSchema.exactOptional(),
      timesheetEarningsLines: TimesheetEarningsLinesSchema.exactOptional(),
      deductionLines: DeductionLinesSchema.exactOptional(),
      reimbursementLines: ReimbursementLinesSchema.exactOptional(),
      leaveAccrualLines: LeaveAccrualLinesSchema.exactOptional(),
      superannuationLines: SuperannuationLinesSchema.exactOptional(),
      paymentLines: PaymentLinesSchema.exactOptional(),
      employeeTaxLines: TaxLinesSchema.exactOptional(),
      employerTaxLines: TaxLinesSchema.exactOptional(),
      statutoryDeductionLines: StatutoryDeductionLinesSchema.exactOptional(),
      taxSettings: TaxSettingsSchema.exactOptional(),
      grossEarningsHistory: GrossEarningsHistorySchema.exactOptional(),
    }),
  )
  .output(PaySlipObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
