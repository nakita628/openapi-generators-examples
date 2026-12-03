import { initTRPC } from '@trpc/server'
import { publicRouter } from './public'
import { jwksRouter } from './jwks'
import { clientsRouter } from './clients'
import { emailAddressesRouter } from './email-addresses'
import { usersRouter } from './users'
import { phoneNumbersRouter } from './phone-numbers'
import { sessionsRouter } from './sessions'
import { templatesRouter } from './templates'
import { invitationsRouter } from './invitations'
import { organizationInvitationsRouter } from './organization-invitations'
import { allowlistIdentifiersRouter } from './allowlist-identifiers'
import { blocklistIdentifiersRouter } from './blocklist-identifiers'
import { betaFeaturesRouter } from './beta-features'
import { actorTokensRouter } from './actor-tokens'
import { domainsRouter } from './domains'
import { instanceRouter } from './instance'
import { webhooksRouter } from './webhooks'
import { jwtTemplatesRouter } from './jwt-templates'
import { machinesRouter } from './machines'
import { organizationsRouter } from './organizations'
import { organizationRolesRouter } from './organization-roles'
import { organizationDomainsRouter } from './organization-domains'
import { proxyChecksRouter } from './proxy-checks'
import { redirectUrlsRouter } from './redirect-urls'
import { signInTokensRouter } from './sign-in-tokens'
import { signUpsRouter } from './sign-ups'
import { oauthApplicationsRouter } from './oauth-applications'
import { samlConnectionsRouter } from './saml-connections'
import { enterpriseConnectionsRouter } from './enterprise-connections'
import { testingTokensRouter } from './testing-tokens'
import { organizationMembershipsRouter } from './organization-memberships'
import { waitlistEntriesRouter } from './waitlist-entries'
import { commerceRouter } from './commerce'
import { billingRouter } from './billing'
import { organizationPermissionsRouter } from './organization-permissions'
import { roleSetsRouter } from './role-sets'
import { logsRouter } from './logs'
import { adminPortalLinkTokensRouter } from './admin-portal-link-tokens'
import { apiKeysRouter } from './api-keys'
import { m2mTokensRouter } from './m2m-tokens'

const t = initTRPC.create()

export const appRouter = t.router({
  public: publicRouter,
  jwks: jwksRouter,
  clients: clientsRouter,
  emailAddresses: emailAddressesRouter,
  users: usersRouter,
  phoneNumbers: phoneNumbersRouter,
  sessions: sessionsRouter,
  templates: templatesRouter,
  invitations: invitationsRouter,
  organizationInvitations: organizationInvitationsRouter,
  allowlistIdentifiers: allowlistIdentifiersRouter,
  blocklistIdentifiers: blocklistIdentifiersRouter,
  betaFeatures: betaFeaturesRouter,
  actorTokens: actorTokensRouter,
  domains: domainsRouter,
  instance: instanceRouter,
  webhooks: webhooksRouter,
  jwtTemplates: jwtTemplatesRouter,
  machines: machinesRouter,
  organizations: organizationsRouter,
  organizationRoles: organizationRolesRouter,
  organizationDomains: organizationDomainsRouter,
  proxyChecks: proxyChecksRouter,
  redirectUrls: redirectUrlsRouter,
  signInTokens: signInTokensRouter,
  signUps: signUpsRouter,
  oauthApplications: oauthApplicationsRouter,
  samlConnections: samlConnectionsRouter,
  enterpriseConnections: enterpriseConnectionsRouter,
  testingTokens: testingTokensRouter,
  organizationMemberships: organizationMembershipsRouter,
  waitlistEntries: waitlistEntriesRouter,
  commerce: commerceRouter,
  billing: billingRouter,
  organizationPermissions: organizationPermissionsRouter,
  roleSets: roleSetsRouter,
  logs: logsRouter,
  adminPortalLinkTokens: adminPortalLinkTokensRouter,
  apiKeys: apiKeysRouter,
  m2mTokens: m2mTokensRouter,
})
