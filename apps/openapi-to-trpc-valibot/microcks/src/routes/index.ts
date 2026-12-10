import { initTRPC } from '@trpc/server'
import { servicesRouter } from './services'
import { testsRouter } from './tests'
import { jobsRouter } from './jobs'
import { artifactRouter } from './artifact'
import { secretsRouter } from './secrets'
import { keycloakRouter } from './keycloak'
import { resourcesRouter } from './resources'
import { featuresRouter } from './features'
import { importRouter } from './import'
import { exportRouter } from './export'
import { metricsRouter } from './metrics'

const t = initTRPC.create()

export const appRouter = t.router({
  services: servicesRouter,
  tests: testsRouter,
  jobs: jobsRouter,
  artifact: artifactRouter,
  secrets: secretsRouter,
  keycloak: keycloakRouter,
  resources: resourcesRouter,
  features: featuresRouter,
  import: importRouter,
  export: exportRouter,
  metrics: metricsRouter,
})
