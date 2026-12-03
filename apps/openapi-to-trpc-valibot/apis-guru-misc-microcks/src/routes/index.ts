import { initTRPC } from '@trpc/server'
import { artifactRouter } from './artifact'
import { exportRouter } from './export'
import { featuresRouter } from './features'
import { importRouter } from './import'
import { jobsRouter } from './jobs'
import { keycloakRouter } from './keycloak'
import { metricsRouter } from './metrics'
import { resourcesRouter } from './resources'
import { secretsRouter } from './secrets'
import { servicesRouter } from './services'
import { testsRouter } from './tests'

const t = initTRPC.create()

export const appRouter = t.router({
  artifact: artifactRouter,
  export: exportRouter,
  features: featuresRouter,
  import: importRouter,
  jobs: jobsRouter,
  keycloak: keycloakRouter,
  metrics: metricsRouter,
  resources: resourcesRouter,
  secrets: secretsRouter,
  services: servicesRouter,
  tests: testsRouter,
})
