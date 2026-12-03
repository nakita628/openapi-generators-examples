import { initTRPC } from '@trpc/server'
import { blueprintsRouter } from './blueprints'
import { ownersRouter } from './owners'
import { dedicatedIpsRouter } from './dedicated-ips'
import { disksRouter } from './disks'
import { usersRouter } from './users'
import { organizationsRouter } from './organizations'
import { notificationSettingsRouter } from './notification-settings'
import { registrycredentialsRouter } from './registrycredentials'
import { servicesRouter } from './services'
import { cronJobsRouter } from './cron-jobs'
import { eventsRouter } from './events'
import { logsRouter } from './logs'
import { metricsStreamRouter } from './metrics-stream'
import { metricsRouter } from './metrics'
import { keyValueRouter } from './key-value'
import { redisRouter } from './redis'
import { postgresRouter } from './postgres'
import { projectsRouter } from './projects'
import { environmentsRouter } from './environments'
import { envGroupsRouter } from './env-groups'
import { maintenanceRouter } from './maintenance'
import { buildSourcesRouter } from './build-sources'
import { webhooksRouter } from './webhooks'
import { workflowsRouter } from './workflows'
import { workflowversionsRouter } from './workflowversions'
import { tasksRouter } from './tasks'
import { taskRunsRouter } from './task-runs'
import { flowsRouter } from './flows'
import { flowRunsRouter } from './flow-runs'
import { sandboxesRouter } from './sandboxes'
import { sandboxGroupsRouter } from './sandbox-groups'

const t = initTRPC.create()

export const appRouter = t.router({
  blueprints: blueprintsRouter,
  owners: ownersRouter,
  dedicatedIps: dedicatedIpsRouter,
  disks: disksRouter,
  users: usersRouter,
  organizations: organizationsRouter,
  notificationSettings: notificationSettingsRouter,
  registrycredentials: registrycredentialsRouter,
  services: servicesRouter,
  cronJobs: cronJobsRouter,
  events: eventsRouter,
  logs: logsRouter,
  metricsStream: metricsStreamRouter,
  metrics: metricsRouter,
  keyValue: keyValueRouter,
  redis: redisRouter,
  postgres: postgresRouter,
  projects: projectsRouter,
  environments: environmentsRouter,
  envGroups: envGroupsRouter,
  maintenance: maintenanceRouter,
  buildSources: buildSourcesRouter,
  webhooks: webhooksRouter,
  workflows: workflowsRouter,
  workflowversions: workflowversionsRouter,
  tasks: tasksRouter,
  taskRuns: taskRunsRouter,
  flows: flowsRouter,
  flowRuns: flowRunsRouter,
  sandboxes: sandboxesRouter,
  sandboxGroups: sandboxGroupsRouter,
})
