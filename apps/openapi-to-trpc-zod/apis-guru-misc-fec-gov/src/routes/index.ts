import { initTRPC } from '@trpc/server'
import { auditCaseRouter } from './audit-case'
import { auditCategoryRouter } from './audit-category'
import { auditPrimaryCategoryRouter } from './audit-primary-category'
import { calendarDatesRouter } from './calendar-dates'
import { candidateRouter } from './candidate'
import { candidatesRouter } from './candidates'
import { committeeRouter } from './committee'
import { committeesRouter } from './committees'
import { communicationCostsRouter } from './communication-costs'
import { efileRouter } from './efile'
import { electionDatesRouter } from './election-dates'
import { electioneeringRouter } from './electioneering'
import { electionsRouter } from './elections'
import { filingsRouter } from './filings'
import { legalRouter } from './legal'
import { namesRouter } from './names'
import { operationsLogRouter } from './operations-log'
import { presidentialRouter } from './presidential'
import { radAnalystRouter } from './rad-analyst'
import { reportingDatesRouter } from './reporting-dates'
import { reportsRouter } from './reports'
import { schedulesRouter } from './schedules'
import { stateElectionOfficeRouter } from './state-election-office'
import { totalsRouter } from './totals'

const t = initTRPC.create()

export const appRouter = t.router({
  auditCase: auditCaseRouter,
  auditCategory: auditCategoryRouter,
  auditPrimaryCategory: auditPrimaryCategoryRouter,
  calendarDates: calendarDatesRouter,
  candidate: candidateRouter,
  candidates: candidatesRouter,
  committee: committeeRouter,
  committees: committeesRouter,
  communicationCosts: communicationCostsRouter,
  efile: efileRouter,
  electionDates: electionDatesRouter,
  electioneering: electioneeringRouter,
  elections: electionsRouter,
  filings: filingsRouter,
  legal: legalRouter,
  names: namesRouter,
  operationsLog: operationsLogRouter,
  presidential: presidentialRouter,
  radAnalyst: radAnalystRouter,
  reportingDates: reportingDatesRouter,
  reports: reportsRouter,
  schedules: schedulesRouter,
  stateElectionOffice: stateElectionOfficeRouter,
  totals: totalsRouter,
})
