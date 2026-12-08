import { initTRPC } from '@trpc/server'
import { authnRouter } from './authn'
import { authnK8sRouter } from './authn-k8s'
import { authnLdapRouter } from './authn-ldap'
import { authnIamRouter } from './authn-iam'
import { authnAzureRouter } from './authn-azure'
import { authnGcpRouter } from './authn-gcp'
import { authnOidcRouter } from './authn-oidc'
import { authnJwtRouter } from './authn-jwt'
import { rootRouter } from './root'
import { whoamiRouter } from './whoami'
import { authenticatorsRouter } from './authenticators'
import { healthRouter } from './health'
import { remoteHealthRouter } from './remote-health'
import { infoRouter } from './info'
import { secretsRouter } from './secrets'
import { policiesRouter } from './policies'
import { rolesRouter } from './roles'
import { resourcesRouter } from './resources'
import { hostFactoryTokensRouter } from './host-factory-tokens'
import { hostFactoriesRouter } from './host-factories'
import { publicKeysRouter } from './public-keys'
import { caRouter } from './ca'

const t = initTRPC.create()

export const appRouter = t.router({
  authn: authnRouter,
  authnK8s: authnK8sRouter,
  authnLdap: authnLdapRouter,
  authnIam: authnIamRouter,
  authnAzure: authnAzureRouter,
  authnGcp: authnGcpRouter,
  authnOidc: authnOidcRouter,
  authnJwt: authnJwtRouter,
  root: rootRouter,
  whoami: whoamiRouter,
  authenticators: authenticatorsRouter,
  health: healthRouter,
  remoteHealth: remoteHealthRouter,
  info: infoRouter,
  secrets: secretsRouter,
  policies: policiesRouter,
  roles: rolesRouter,
  resources: resourcesRouter,
  hostFactoryTokens: hostFactoryTokensRouter,
  hostFactories: hostFactoriesRouter,
  publicKeys: publicKeysRouter,
  ca: caRouter,
})
