import { initTRPC } from '@trpc/server'
import { actionsRouter } from './actions'
import { addressesRouter } from './addresses'
import { daemonsRouter } from './daemons'
import { domainsRouter } from './domains'
import { inputsRouter } from './inputs'
import { integrationsRouter } from './integrations'
import { sendRouter } from './send'
import { triggersRouter } from './triggers'
import { userRouter } from './user'
import { verificationsRouter } from './verifications'
import { workflowsRouter } from './workflows'
import { workspacesRouter } from './workspaces'

const t = initTRPC.create()

export const appRouter = t.router({
  actions: actionsRouter,
  addresses: addressesRouter,
  daemons: daemonsRouter,
  domains: domainsRouter,
  inputs: inputsRouter,
  integrations: integrationsRouter,
  send: sendRouter,
  triggers: triggersRouter,
  user: userRouter,
  verifications: verificationsRouter,
  workflows: workflowsRouter,
  workspaces: workspacesRouter,
})
