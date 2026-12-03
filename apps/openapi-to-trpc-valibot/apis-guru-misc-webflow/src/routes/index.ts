import { initTRPC } from '@trpc/server'
import { appClientsRouter } from './app-clients'
import { assetsRouter } from './assets'
import { datasetsRouter } from './datasets'
import { deploymentEnvironmentsRouter } from './deployment-environments'
import { documentsRouter } from './documents'
import { logsRouter } from './logs'
import { modelsRouter } from './models'
import { organizationsRouter } from './organizations'
import { paymentMethodsRouter } from './payment-methods'
import { plansRouter } from './plans'
import { predictionsRouter } from './predictions'
import { profilesRouter } from './profiles'
import { secretsRouter } from './secrets'
import { signupRouter } from './signup'
import { transitionsRouter } from './transitions'
import { usersRouter } from './users'
import { workflowsRouter } from './workflows'

const t = initTRPC.create()

export const appRouter = t.router({
  appClients: appClientsRouter,
  assets: assetsRouter,
  datasets: datasetsRouter,
  deploymentEnvironments: deploymentEnvironmentsRouter,
  documents: documentsRouter,
  logs: logsRouter,
  models: modelsRouter,
  organizations: organizationsRouter,
  paymentMethods: paymentMethodsRouter,
  plans: plansRouter,
  predictions: predictionsRouter,
  profiles: profilesRouter,
  secrets: secretsRouter,
  signup: signupRouter,
  transitions: transitionsRouter,
  users: usersRouter,
  workflows: workflowsRouter,
})
