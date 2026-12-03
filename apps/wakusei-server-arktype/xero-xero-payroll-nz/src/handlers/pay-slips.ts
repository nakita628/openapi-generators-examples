import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      PayRunID: type('string.uuid'),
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
  .input(type({ PaySlipID: type('string.uuid') }))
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
    type({
      PaySlipID: type('string.uuid'),
      'paySlipID?': type('string.uuid').describe('The Xero identifier for a PaySlip'),
      'employeeID?': type('string.uuid').describe('The Xero identifier for payroll employee'),
      'payRunID?': type('string.uuid').describe('The Xero identifier for the associated payrun'),
      'lastEdited?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ).describe('The date payslip was last updated'),
      'firstName?': type('string').describe('Employee first name'),
      'lastName?': type('string').describe('Employee last name'),
      'totalEarnings?': type('number').describe(
        'Total earnings before any deductions. Same as gross earnings for NZ.',
      ),
      'grossEarnings?': type('number').describe(
        'Total earnings before any deductions. Same as total earnings for NZ.',
      ),
      'totalPay?': type('number').describe('The employee net pay'),
      'totalEmployerTaxes?': type('number').describe("The employer's tax obligation"),
      'totalEmployeeTaxes?': type('number').describe(
        "The part of an employee's earnings that is deducted for tax purposes",
      ),
      'totalDeductions?': type('number').describe(
        "Total amount subtracted from an employee's earnings to reach total pay",
      ),
      'totalReimbursements?': type('number').describe(
        'Total reimbursements are nontaxable payments to an employee used to repay out-of-pocket expenses when the person incurs those expenses through employment',
      ),
      'totalStatutoryDeductions?': type('number').describe(
        "Total amounts required by law to subtract from the employee's earnings",
      ),
      'totalSuperannuation?': type('number').describe(
        'Benefits (also called fringe benefits, perquisites or perks) are various non-earnings compensations provided to employees in addition to their normal earnings or salaries',
      ),
      'bacsHash?': type('string').describe('BACS Service User Number'),
      'paymentMethod?': type("'Cheque' | 'Electronically' | 'Manual'").describe(
        'The payment method code',
      ),
      'earningsLines?': EarningsLinesSchema,
      'leaveEarningsLines?': LeaveEarningsLinesSchema,
      'timesheetEarningsLines?': TimesheetEarningsLinesSchema,
      'deductionLines?': DeductionLinesSchema,
      'reimbursementLines?': ReimbursementLinesSchema,
      'leaveAccrualLines?': LeaveAccrualLinesSchema,
      'superannuationLines?': SuperannuationLinesSchema,
      'paymentLines?': PaymentLinesSchema,
      'employeeTaxLines?': TaxLinesSchema,
      'employerTaxLines?': TaxLinesSchema,
      'statutoryDeductionLines?': StatutoryDeductionLinesSchema,
      'taxSettings?': TaxSettingsSchema,
      'grossEarningsHistory?': GrossEarningsHistorySchema,
    }),
  )
  .output(PaySlipObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
