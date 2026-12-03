import { initTRPC } from '@trpc/server'
import { reportDefinitionRouter } from './report-definition'
import { importApplicationUsageRouter } from './import-application-usage'

const t = initTRPC.create()

export const appRouter = t.router({
  reportDefinition: reportDefinitionRouter,
  importApplicationUsage: importApplicationUsageRouter,
})
