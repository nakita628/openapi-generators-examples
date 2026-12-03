import { initTRPC } from '@trpc/server'
import { authenticatorsRouter } from './authenticators'
import { authnAzureRouter } from './authn-azure'
import { authnGcpRouter } from './authn-gcp'
import { authnIamRouter } from './authn-iam'
import { authnJwtRouter } from './authn-jwt'
import { authnK8sRouter } from './authn-k8s'
import { authnLdapRouter } from './authn-ldap'
import { authnOidcRouter } from './authn-oidc'
import { authnRouter } from './authn'
import { caRouter } from './ca'
import { healthRouter } from './health'
import { hostFactoriesRouter } from './host-factories'
import { hostFactoryTokensRouter } from './host-factory-tokens'
import { infoRouter } from './info'
import { policiesRouter } from './policies'
import { publicKeysRouter } from './public-keys'
import { remoteHealthRouter } from './remote-health'
import { resourcesRouter } from './resources'
import { rolesRouter } from './roles'
import { secretsRouter } from './secrets'
import { whoamiRouter } from './whoami'
import { rootRouter } from './root'

const t = initTRPC.create()

export const appRouter = t.router({
  authenticators: authenticatorsRouter,
  authnAzure: authnAzureRouter,
  authnGcp: authnGcpRouter,
  authnIam: authnIamRouter,
  authnJwt: authnJwtRouter,
  authnK8s: authnK8sRouter,
  authnLdap: authnLdapRouter,
  authnOidc: authnOidcRouter,
  authn: authnRouter,
  ca: caRouter,
  health: healthRouter,
  hostFactories: hostFactoriesRouter,
  hostFactoryTokens: hostFactoryTokensRouter,
  info: infoRouter,
  policies: policiesRouter,
  publicKeys: publicKeysRouter,
  remoteHealth: remoteHealthRouter,
  resources: resourcesRouter,
  roles: rolesRouter,
  secrets: secretsRouter,
  whoami: whoamiRouter,
  root: rootRouter,
})
