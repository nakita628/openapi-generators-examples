import { initTRPC } from '@trpc/server'
import { assetsRouter } from './assets'
import { timeseriesRouter } from './timeseries'
import { projectsRouter } from './projects'
import { propertiesRouter } from './properties'
import { accessPoliciesRouter } from './access-policies'
import { assetModelsRouter } from './asset-models'
import { jobsRouter } from './jobs'
import { dashboardsRouter } from './dashboards'
import { _20200301Router } from './20200301'
import { portalsRouter } from './portals'
import { configurationRouter } from './configuration'
import { loggingRouter } from './logging'
import { dashboardsProjectIdRouter } from './dashboards-project-id'
import { projectsPortalIdRouter } from './projects-portal-id'
import { tagsResourceArnRouter } from './tags-resource-arn'
import { tagsResourceArnTagKeysRouter } from './tags-resource-arn-tag-keys'

const t = initTRPC.create()

export const appRouter = t.router({
  assets: assetsRouter,
  timeseries: timeseriesRouter,
  projects: projectsRouter,
  properties: propertiesRouter,
  accessPolicies: accessPoliciesRouter,
  assetModels: assetModelsRouter,
  jobs: jobsRouter,
  dashboards: dashboardsRouter,
  _20200301: _20200301Router,
  portals: portalsRouter,
  configuration: configurationRouter,
  logging: loggingRouter,
  dashboardsProjectId: dashboardsProjectIdRouter,
  projectsPortalId: projectsPortalIdRouter,
  tagsResourceArn: tagsResourceArnRouter,
  tagsResourceArnTagKeys: tagsResourceArnTagKeysRouter,
})
