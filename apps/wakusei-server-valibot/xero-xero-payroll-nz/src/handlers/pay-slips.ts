import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      PaySlipID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      PaySlipID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      paySlipID: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The Xero identifier for a PaySlip'),
        ),
      ),
      employeeID: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The Xero identifier for payroll employee'),
        ),
      ),
      payRunID: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The Xero identifier for the associated payrun'),
        ),
      ),
      lastEdited: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('The date payslip was last updated'),
        ),
      ),
      firstName: v.optional(v.pipe(v.string(), v.description('Employee first name'))),
      lastName: v.optional(v.pipe(v.string(), v.description('Employee last name'))),
      totalEarnings: v.optional(
        v.pipe(
          v.number(),
          v.description('Total earnings before any deductions. Same as gross earnings for NZ.'),
        ),
      ),
      grossEarnings: v.optional(
        v.pipe(
          v.number(),
          v.description('Total earnings before any deductions. Same as total earnings for NZ.'),
        ),
      ),
      totalPay: v.optional(v.pipe(v.number(), v.description('The employee net pay'))),
      totalEmployerTaxes: v.optional(
        v.pipe(v.number(), v.description("The employer's tax obligation")),
      ),
      totalEmployeeTaxes: v.optional(
        v.pipe(
          v.number(),
          v.description("The part of an employee's earnings that is deducted for tax purposes"),
        ),
      ),
      totalDeductions: v.optional(
        v.pipe(
          v.number(),
          v.description("Total amount subtracted from an employee's earnings to reach total pay"),
        ),
      ),
      totalReimbursements: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Total reimbursements are nontaxable payments to an employee used to repay out-of-pocket expenses when the person incurs those expenses through employment',
          ),
        ),
      ),
      totalStatutoryDeductions: v.optional(
        v.pipe(
          v.number(),
          v.description("Total amounts required by law to subtract from the employee's earnings"),
        ),
      ),
      totalSuperannuation: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'Benefits (also called fringe benefits, perquisites or perks) are various non-earnings compensations provided to employees in addition to their normal earnings or salaries',
          ),
        ),
      ),
      bacsHash: v.optional(v.pipe(v.string(), v.description('BACS Service User Number'))),
      paymentMethod: v.optional(
        v.pipe(
          v.picklist(['Cheque', 'Electronically', 'Manual']),
          v.description('The payment method code'),
        ),
      ),
      earningsLines: v.optional(EarningsLinesSchema),
      leaveEarningsLines: v.optional(LeaveEarningsLinesSchema),
      timesheetEarningsLines: v.optional(TimesheetEarningsLinesSchema),
      deductionLines: v.optional(DeductionLinesSchema),
      reimbursementLines: v.optional(ReimbursementLinesSchema),
      leaveAccrualLines: v.optional(LeaveAccrualLinesSchema),
      superannuationLines: v.optional(SuperannuationLinesSchema),
      paymentLines: v.optional(PaymentLinesSchema),
      employeeTaxLines: v.optional(TaxLinesSchema),
      employerTaxLines: v.optional(TaxLinesSchema),
      statutoryDeductionLines: v.optional(StatutoryDeductionLinesSchema),
      taxSettings: v.optional(TaxSettingsSchema),
      grossEarningsHistory: v.optional(GrossEarningsHistorySchema),
    }),
  )
  .output(PaySlipObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
