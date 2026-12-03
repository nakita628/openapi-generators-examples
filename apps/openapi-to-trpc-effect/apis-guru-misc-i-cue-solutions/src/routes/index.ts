import { initTRPC } from '@trpc/server'
import { administrationRouter } from './administration'
import { forecastRouter } from './forecast'
import { hyperparameterRouter } from './hyperparameter'
import { inventoryRouter } from './inventory'
import { lifecycleRouter } from './lifecycle'
import { outlierRouter } from './outlier'
import { portfolioRouter } from './portfolio'
import { pricingRouter } from './pricing'
import { reportRouter } from './report'

const t = initTRPC.create()

export const appRouter = t.router({
  administration: administrationRouter,
  forecast: forecastRouter,
  hyperparameter: hyperparameterRouter,
  inventory: inventoryRouter,
  lifecycle: lifecycleRouter,
  outlier: outlierRouter,
  portfolio: portfolioRouter,
  pricing: pricingRouter,
  report: reportRouter,
})
