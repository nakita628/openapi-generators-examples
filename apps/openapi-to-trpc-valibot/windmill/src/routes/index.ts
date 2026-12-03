import { initTRPC } from '@trpc/server'
import { versionRouter } from './version'
import { clientIpRouter } from './client-ip'
import { healthRouter } from './health'
import { uptodateRouter } from './uptodate'
import { eeLicenseRouter } from './ee-license'
import { docsRouter } from './docs'
import { openapiYamlRouter } from './openapi-yaml'
import { wRouter } from './w'
import { authRouter } from './auth'
import { usersRouter } from './users'
import { githubAppRouter } from './github-app'
import { workspacesRouter } from './workspaces'
import { settingsRouter } from './settings'
import { settingsURouter } from './settings-u'
import { samlRouter } from './saml'
import { minKeepAliveVersionRouter } from './min-keep-alive-version'
import { wellKnownRouter } from './well-known'
import { tokensRouter } from './tokens'
import { oidcRouter } from './oidc'
import { oauthRouter } from './oauth'
import { teamsRouter } from './teams'
import { integrationsRouter } from './integrations'
import { flowsRouter } from './flows'
import { appsRouter } from './apps'
import { appsURouter } from './apps-u'
import { scriptsRouter } from './scripts'
import { embeddingsRouter } from './embeddings'
import { workersRouter } from './workers'
import { scriptsURouter } from './scripts-u'
import { jobsRouter } from './jobs'
import { schedulesRouter } from './schedules'
import { nativeTriggersRouter } from './native-triggers'
import { groupsRouter } from './groups'
import { configsRouter } from './configs'
import { agentWorkersRouter } from './agent-workers'
import { serviceLogsRouter } from './service-logs'
import { concurrencyGroupsRouter } from './concurrency-groups'
import { srchRouter } from './srch'
import { indexerRouter } from './indexer'
import { mcpRouter } from './mcp'

const t = initTRPC.create()

export const appRouter = t.router({
  version: versionRouter,
  clientIp: clientIpRouter,
  health: healthRouter,
  uptodate: uptodateRouter,
  eeLicense: eeLicenseRouter,
  docs: docsRouter,
  openapiYaml: openapiYamlRouter,
  w: wRouter,
  auth: authRouter,
  users: usersRouter,
  githubApp: githubAppRouter,
  workspaces: workspacesRouter,
  settings: settingsRouter,
  settingsU: settingsURouter,
  saml: samlRouter,
  minKeepAliveVersion: minKeepAliveVersionRouter,
  wellKnown: wellKnownRouter,
  tokens: tokensRouter,
  oidc: oidcRouter,
  oauth: oauthRouter,
  teams: teamsRouter,
  integrations: integrationsRouter,
  flows: flowsRouter,
  apps: appsRouter,
  appsU: appsURouter,
  scripts: scriptsRouter,
  embeddings: embeddingsRouter,
  workers: workersRouter,
  scriptsU: scriptsURouter,
  jobs: jobsRouter,
  schedules: schedulesRouter,
  nativeTriggers: nativeTriggersRouter,
  groups: groupsRouter,
  configs: configsRouter,
  agentWorkers: agentWorkersRouter,
  serviceLogs: serviceLogsRouter,
  concurrencyGroups: concurrencyGroupsRouter,
  srch: srchRouter,
  indexer: indexerRouter,
  mcp: mcpRouter,
})
