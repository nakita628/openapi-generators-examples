import { initTRPC } from '@trpc/server'
import { accountingRouter } from './accounting'
import { browserRouter } from './browser'
import { customersRouter } from './customers'
import { dictionariesRouter } from './dictionaries'
import { filesRouter } from './files'
import { jobsRouter } from './jobs'
import { licenseRouter } from './license'
import { macrosRouter } from './macros'
import { projectsRouter } from './projects'
import { providersRouter } from './providers'
import { quotesRouter } from './quotes'
import { reportsRouter } from './reports'
import { servicesRouter } from './services'
import { subscriptionRouter } from './subscription'
import { tasksRouter } from './tasks'
import { usersRouter } from './users'
import { v2Router } from './v2'

const t = initTRPC.create()

export const appRouter = t.router({
  accounting: accountingRouter,
  browser: browserRouter,
  customers: customersRouter,
  dictionaries: dictionariesRouter,
  files: filesRouter,
  jobs: jobsRouter,
  license: licenseRouter,
  macros: macrosRouter,
  projects: projectsRouter,
  providers: providersRouter,
  quotes: quotesRouter,
  reports: reportsRouter,
  services: servicesRouter,
  subscription: subscriptionRouter,
  tasks: tasksRouter,
  users: usersRouter,
  v2: v2Router,
})
