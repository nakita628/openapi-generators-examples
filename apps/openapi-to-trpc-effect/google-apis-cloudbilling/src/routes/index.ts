import { initTRPC } from '@trpc/server'
import { v1betaRouter } from './v1beta'
import { v1betaEstimateCostScenarioRouter } from './v1beta-estimate-cost-scenario'

const t = initTRPC.create()

export const appRouter = t.router({
  v1beta: v1betaRouter,
  v1betaEstimateCostScenario: v1betaEstimateCostScenarioRouter,
})
