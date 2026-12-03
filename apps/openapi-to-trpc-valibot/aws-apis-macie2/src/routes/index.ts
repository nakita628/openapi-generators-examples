import { initTRPC } from '@trpc/server'
import { invitationsRouter } from './invitations'
import { customDataIdentifiersRouter } from './custom-data-identifiers'
import { allowListsRouter } from './allow-lists'
import { jobsRouter } from './jobs'
import { findingsfiltersRouter } from './findingsfilters'
import { membersRouter } from './members'
import { findingsRouter } from './findings'
import { datasourcesRouter } from './datasources'
import { adminRouter } from './admin'
import { macieRouter } from './macie'
import { adminAdminAccountIdRouter } from './admin-admin-account-id'
import { administratorRouter } from './administrator'
import { masterRouter } from './master'
import { automatedDiscoveryRouter } from './automated-discovery'
import { classificationExportConfigurationRouter } from './classification-export-configuration'
import { classificationScopesRouter } from './classification-scopes'
import { findingsPublicationConfigurationRouter } from './findings-publication-configuration'
import { resourceProfilesResourceArnRouter } from './resource-profiles-resource-arn'
import { revealConfigurationRouter } from './reveal-configuration'
import { templatesRouter } from './templates'
import { usageRouter } from './usage'
import { managedDataIdentifiersRouter } from './managed-data-identifiers'
import { resourceProfilesRouter } from './resource-profiles'
import { tagsRouter } from './tags'

const t = initTRPC.create()

export const appRouter = t.router({
  invitations: invitationsRouter,
  customDataIdentifiers: customDataIdentifiersRouter,
  allowLists: allowListsRouter,
  jobs: jobsRouter,
  findingsfilters: findingsfiltersRouter,
  members: membersRouter,
  findings: findingsRouter,
  datasources: datasourcesRouter,
  admin: adminRouter,
  macie: macieRouter,
  adminAdminAccountId: adminAdminAccountIdRouter,
  administrator: administratorRouter,
  master: masterRouter,
  automatedDiscovery: automatedDiscoveryRouter,
  classificationExportConfiguration: classificationExportConfigurationRouter,
  classificationScopes: classificationScopesRouter,
  findingsPublicationConfiguration: findingsPublicationConfigurationRouter,
  resourceProfilesResourceArn: resourceProfilesResourceArnRouter,
  revealConfiguration: revealConfigurationRouter,
  templates: templatesRouter,
  usage: usageRouter,
  managedDataIdentifiers: managedDataIdentifiersRouter,
  resourceProfiles: resourceProfilesRouter,
  tags: tagsRouter,
})
