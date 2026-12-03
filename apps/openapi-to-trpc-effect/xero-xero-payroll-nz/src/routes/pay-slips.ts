import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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

const t = initTRPC.create()

export const PaySlipsRouter = t.router({
  getPaySlips: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          PayRunID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaySlipsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaySlipsPaySlipID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ PaySlipID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(PaySlipObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPaySlipsPaySlipID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PaySlipID: Schema.String.check(Schema.isUUID()),
          paySlipID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The Xero identifier for a PaySlip',
            }),
          ),
          employeeID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The Xero identifier for payroll employee',
            }),
          ),
          payRunID: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'The Xero identifier for the associated payrun',
            }),
          ),
          lastEdited: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'The date payslip was last updated' }),
          ),
          firstName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Employee first name' }),
          ),
          lastName: Schema.optionalKey(
            Schema.String.annotate({ description: 'Employee last name' }),
          ),
          totalEarnings: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Total earnings before any deductions. Same as gross earnings for NZ.',
            }),
          ),
          grossEarnings: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Total earnings before any deductions. Same as total earnings for NZ.',
            }),
          ),
          totalPay: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The employee net pay' }),
          ),
          totalEmployerTaxes: Schema.optionalKey(
            Schema.Number.annotate({ description: "The employer's tax obligation" }),
          ),
          totalEmployeeTaxes: Schema.optionalKey(
            Schema.Number.annotate({
              description: "The part of an employee's earnings that is deducted for tax purposes",
            }),
          ),
          totalDeductions: Schema.optionalKey(
            Schema.Number.annotate({
              description: "Total amount subtracted from an employee's earnings to reach total pay",
            }),
          ),
          totalReimbursements: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Total reimbursements are nontaxable payments to an employee used to repay out-of-pocket expenses when the person incurs those expenses through employment',
            }),
          ),
          totalStatutoryDeductions: Schema.optionalKey(
            Schema.Number.annotate({
              description: "Total amounts required by law to subtract from the employee's earnings",
            }),
          ),
          totalSuperannuation: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Benefits (also called fringe benefits, perquisites or perks) are various non-earnings compensations provided to employees in addition to their normal earnings or salaries',
            }),
          ),
          bacsHash: Schema.optionalKey(
            Schema.String.annotate({ description: 'BACS Service User Number' }),
          ),
          paymentMethod: Schema.optionalKey(
            Schema.Literals(['Cheque', 'Electronically', 'Manual']).annotate({
              description: 'The payment method code',
            }),
          ),
          earningsLines: Schema.optionalKey(EarningsLinesSchema),
          leaveEarningsLines: Schema.optionalKey(LeaveEarningsLinesSchema),
          timesheetEarningsLines: Schema.optionalKey(TimesheetEarningsLinesSchema),
          deductionLines: Schema.optionalKey(DeductionLinesSchema),
          reimbursementLines: Schema.optionalKey(ReimbursementLinesSchema),
          leaveAccrualLines: Schema.optionalKey(LeaveAccrualLinesSchema),
          superannuationLines: Schema.optionalKey(SuperannuationLinesSchema),
          paymentLines: Schema.optionalKey(PaymentLinesSchema),
          employeeTaxLines: Schema.optionalKey(TaxLinesSchema),
          employerTaxLines: Schema.optionalKey(TaxLinesSchema),
          statutoryDeductionLines: Schema.optionalKey(StatutoryDeductionLinesSchema),
          taxSettings: Schema.optionalKey(TaxSettingsSchema),
          grossEarningsHistory: Schema.optionalKey(GrossEarningsHistorySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaySlipObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
