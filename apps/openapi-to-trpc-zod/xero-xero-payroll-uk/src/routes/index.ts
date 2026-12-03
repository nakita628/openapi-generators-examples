import { initTRPC } from '@trpc/server'
import { EmployeesRouter } from './employees'
import { StatutoryLeavesRouter } from './statutory-leaves'
import { BenefitsRouter } from './benefits'
import { DeductionsRouter } from './deductions'
import { EarningsOrdersRouter } from './earnings-orders'
import { EarningsRatesRouter } from './earnings-rates'
import { LeaveTypesRouter } from './leave-types'
import { ReimbursementsRouter } from './reimbursements'
import { TimesheetsRouter } from './timesheets'
import { PayRunCalendarsRouter } from './pay-run-calendars'
import { PayRunsRouter } from './pay-runs'
import { PayslipsRouter } from './payslips'
import { SettingsRouter } from './settings'

const t = initTRPC.create()

export const appRouter = t.router({
  Employees: EmployeesRouter,
  StatutoryLeaves: StatutoryLeavesRouter,
  Benefits: BenefitsRouter,
  Deductions: DeductionsRouter,
  EarningsOrders: EarningsOrdersRouter,
  EarningsRates: EarningsRatesRouter,
  LeaveTypes: LeaveTypesRouter,
  Reimbursements: ReimbursementsRouter,
  Timesheets: TimesheetsRouter,
  PayRunCalendars: PayRunCalendarsRouter,
  PayRuns: PayRunsRouter,
  Payslips: PayslipsRouter,
  Settings: SettingsRouter,
})
