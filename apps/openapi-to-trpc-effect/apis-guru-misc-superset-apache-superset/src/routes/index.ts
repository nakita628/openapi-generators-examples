import { initTRPC } from '@trpc/server'
import { annotationLayerRouter } from './annotation-layer'
import { asyncEventRouter } from './async-event'
import { cachekeyRouter } from './cachekey'
import { chartRouter } from './chart'
import { cssTemplateRouter } from './css-template'
import { dashboardRouter } from './dashboard'
import { databaseRouter } from './database'
import { datasetRouter } from './dataset'
import { logRouter } from './log'
import { menuRouter } from './menu'
import { openapiRouter } from './openapi'
import { queryRouter } from './query'
import { reportRouter } from './report'
import { savedQueryRouter } from './saved-query'
import { securityRouter } from './security'

const t = initTRPC.create()

export const appRouter = t.router({
  annotationLayer: annotationLayerRouter,
  asyncEvent: asyncEventRouter,
  cachekey: cachekeyRouter,
  chart: chartRouter,
  cssTemplate: cssTemplateRouter,
  dashboard: dashboardRouter,
  database: databaseRouter,
  dataset: datasetRouter,
  log: logRouter,
  menu: menuRouter,
  openapi: openapiRouter,
  query: queryRouter,
  report: reportRouter,
  savedQuery: savedQueryRouter,
  security: securityRouter,
})
