import { initTRPC } from '@trpc/server'
import { EmployeesRouter } from './employees'
import { DeductionsRouter } from './deductions'
import { StatutoryDeductionsRouter } from './statutory-deductions'
import { SuperannuationsRouter } from './superannuations'
import { EarningsRatesRouter } from './earnings-rates'
import { LeaveTypesRouter } from './leave-types'
import { ReimbursementsRouter } from './reimbursements'
import { TimesheetsRouter } from './timesheets'
import { PayRunCalendarsRouter } from './pay-run-calendars'
import { PayRunsRouter } from './pay-runs'
import { PaySlipsRouter } from './pay-slips'
import { SettingsRouter } from './settings'

const t = initTRPC.create()

export const appRouter = t.router({
  Employees: EmployeesRouter,
  Deductions: DeductionsRouter,
  StatutoryDeductions: StatutoryDeductionsRouter,
  Superannuations: SuperannuationsRouter,
  EarningsRates: EarningsRatesRouter,
  LeaveTypes: LeaveTypesRouter,
  Reimbursements: ReimbursementsRouter,
  Timesheets: TimesheetsRouter,
  PayRunCalendars: PayRunCalendarsRouter,
  PayRuns: PayRunsRouter,
  PaySlips: PaySlipsRouter,
  Settings: SettingsRouter,
})
