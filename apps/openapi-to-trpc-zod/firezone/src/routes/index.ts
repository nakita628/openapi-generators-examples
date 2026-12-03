import { initTRPC } from '@trpc/server'
import { groupsRouter } from './groups'
import { actorsRouter } from './actors'
import { clientsRouter } from './clients'
import { sitesRouter } from './sites'
import { santaPostureProvidersRouter } from './santa-posture-providers'
import { githubAuthProvidersRouter } from './github-auth-providers'
import { postureFieldsRouter } from './posture-fields'
import { oidcAuthProvidersRouter } from './oidc-auth-providers'
import { sentinelonePostureProvidersRouter } from './sentinelone-posture-providers'
import { emailOtpAuthProvidersRouter } from './email-otp-auth-providers'
import { entraAuthProvidersRouter } from './entra-auth-providers'
import { iruPostureProvidersRouter } from './iru-posture-providers'
import { googleAuthProvidersRouter } from './google-auth-providers'
import { policiesRouter } from './policies'
import { intunePostureProvidersRouter } from './intune-posture-providers'
import { x509AuthProviderRouter } from './x509-auth-provider'
import { resourcesRouter } from './resources'
import { sentineloneDevicesRouter } from './sentinelone-devices'
import { oktaAuthProvidersRouter } from './okta-auth-providers'
import { intuneDevicesRouter } from './intune-devices'
import { sophosPostureProvidersRouter } from './sophos-posture-providers'
import { defenderPostureProvidersRouter } from './defender-posture-providers'
import { googleDirectoriesRouter } from './google-directories'
import { santaDevicesRouter } from './santa-devices'
import { entraDirectoriesRouter } from './entra-directories'
import { accountRouter } from './account'
import { sophosDevicesRouter } from './sophos-devices'
import { iruDevicesRouter } from './iru-devices'
import { oktaDirectoriesRouter } from './okta-directories'
import { logsRouter } from './logs'
import { defenderDevicesRouter } from './defender-devices'

const t = initTRPC.create()

export const appRouter = t.router({
  groups: groupsRouter,
  actors: actorsRouter,
  clients: clientsRouter,
  sites: sitesRouter,
  santaPostureProviders: santaPostureProvidersRouter,
  githubAuthProviders: githubAuthProvidersRouter,
  postureFields: postureFieldsRouter,
  oidcAuthProviders: oidcAuthProvidersRouter,
  sentinelonePostureProviders: sentinelonePostureProvidersRouter,
  emailOtpAuthProviders: emailOtpAuthProvidersRouter,
  entraAuthProviders: entraAuthProvidersRouter,
  iruPostureProviders: iruPostureProvidersRouter,
  googleAuthProviders: googleAuthProvidersRouter,
  policies: policiesRouter,
  intunePostureProviders: intunePostureProvidersRouter,
  x509AuthProvider: x509AuthProviderRouter,
  resources: resourcesRouter,
  sentineloneDevices: sentineloneDevicesRouter,
  oktaAuthProviders: oktaAuthProvidersRouter,
  intuneDevices: intuneDevicesRouter,
  sophosPostureProviders: sophosPostureProvidersRouter,
  defenderPostureProviders: defenderPostureProvidersRouter,
  googleDirectories: googleDirectoriesRouter,
  santaDevices: santaDevicesRouter,
  entraDirectories: entraDirectoriesRouter,
  account: accountRouter,
  sophosDevices: sophosDevicesRouter,
  iruDevices: iruDevicesRouter,
  oktaDirectories: oktaDirectoriesRouter,
  logs: logsRouter,
  defenderDevices: defenderDevicesRouter,
})
