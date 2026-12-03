import { initTRPC } from '@trpc/server'
import { authorizeRouter } from './authorize'
import { oauth2Router } from './oauth2'
import { filesRouter } from './files'
import { fileRequestsRouter } from './file-requests'
import { foldersRouter } from './folders'
import { folderLocksRouter } from './folder-locks'
import { metadataTemplatesRouter } from './metadata-templates'
import { metadataCascadePoliciesRouter } from './metadata-cascade-policies'
import { metadataQueriesRouter } from './metadata-queries'
import { commentsRouter } from './comments'
import { collaborationsRouter } from './collaborations'
import { searchRouter } from './search'
import { tasksRouter } from './tasks'
import { taskAssignmentsRouter } from './task-assignments'
import { sharedItemsRouter } from './shared-items'
import { sharedItemsFoldersRouter } from './shared-items-folders'
import { webLinksRouter } from './web-links'
import { sharedItemsWebLinksRouter } from './shared-items-web-links'
import { sharedItemsAppItemsRouter } from './shared-items-app-items'
import { usersRouter } from './users'
import { invitesRouter } from './invites'
import { groupsRouter } from './groups'
import { groupMembershipsRouter } from './group-memberships'
import { webhooksRouter } from './webhooks'
import { skillInvocationsRouter } from './skill-invocations'
import { eventsRouter } from './events'
import { collectionsRouter } from './collections'
import { recentItemsRouter } from './recent-items'
import { retentionPoliciesRouter } from './retention-policies'
import { retentionPolicyAssignmentsRouter } from './retention-policy-assignments'
import { legalHoldPoliciesRouter } from './legal-hold-policies'
import { legalHoldPolicyAssignmentsRouter } from './legal-hold-policy-assignments'
import { fileVersionRetentionsRouter } from './file-version-retentions'
import { fileVersionLegalHoldsRouter } from './file-version-legal-holds'
import { shieldInformationBarriersRouter } from './shield-information-barriers'
import { shieldInformationBarrierReportsRouter } from './shield-information-barrier-reports'
import { shieldInformationBarrierSegmentsRouter } from './shield-information-barrier-segments'
import { shieldInformationBarrierSegmentMembersRouter } from './shield-information-barrier-segment-members'
import { shieldInformationBarrierSegmentRestrictionsRouter } from './shield-information-barrier-segment-restrictions'
import { devicePinnersRouter } from './device-pinners'
import { enterprisesRouter } from './enterprises'
import { termsOfServicesRouter } from './terms-of-services'
import { termsOfServiceUserStatusesRouter } from './terms-of-service-user-statuses'
import { collaborationWhitelistEntriesRouter } from './collaboration-whitelist-entries'
import { collaborationWhitelistExemptTargetsRouter } from './collaboration-whitelist-exempt-targets'
import { storagePoliciesRouter } from './storage-policies'
import { storagePolicyAssignmentsRouter } from './storage-policy-assignments'
import { zipDownloadsRouter } from './zip-downloads'
import { signRequestsRouter } from './sign-requests'
import { workflowsRouter } from './workflows'
import { signTemplatesRouter } from './sign-templates'
import { integrationMappingsRouter } from './integration-mappings'
import { aiRouter } from './ai'
import { aiAgentDefaultRouter } from './ai-agent-default'
import { aiAgentsRouter } from './ai-agents'
import { metadataTaxonomiesRouter } from './metadata-taxonomies'

const t = initTRPC.create()

export const appRouter = t.router({
  authorize: authorizeRouter,
  oauth2: oauth2Router,
  files: filesRouter,
  fileRequests: fileRequestsRouter,
  folders: foldersRouter,
  folderLocks: folderLocksRouter,
  metadataTemplates: metadataTemplatesRouter,
  metadataCascadePolicies: metadataCascadePoliciesRouter,
  metadataQueries: metadataQueriesRouter,
  comments: commentsRouter,
  collaborations: collaborationsRouter,
  search: searchRouter,
  tasks: tasksRouter,
  taskAssignments: taskAssignmentsRouter,
  sharedItems: sharedItemsRouter,
  sharedItemsFolders: sharedItemsFoldersRouter,
  webLinks: webLinksRouter,
  sharedItemsWebLinks: sharedItemsWebLinksRouter,
  sharedItemsAppItems: sharedItemsAppItemsRouter,
  users: usersRouter,
  invites: invitesRouter,
  groups: groupsRouter,
  groupMemberships: groupMembershipsRouter,
  webhooks: webhooksRouter,
  skillInvocations: skillInvocationsRouter,
  events: eventsRouter,
  collections: collectionsRouter,
  recentItems: recentItemsRouter,
  retentionPolicies: retentionPoliciesRouter,
  retentionPolicyAssignments: retentionPolicyAssignmentsRouter,
  legalHoldPolicies: legalHoldPoliciesRouter,
  legalHoldPolicyAssignments: legalHoldPolicyAssignmentsRouter,
  fileVersionRetentions: fileVersionRetentionsRouter,
  fileVersionLegalHolds: fileVersionLegalHoldsRouter,
  shieldInformationBarriers: shieldInformationBarriersRouter,
  shieldInformationBarrierReports: shieldInformationBarrierReportsRouter,
  shieldInformationBarrierSegments: shieldInformationBarrierSegmentsRouter,
  shieldInformationBarrierSegmentMembers: shieldInformationBarrierSegmentMembersRouter,
  shieldInformationBarrierSegmentRestrictions: shieldInformationBarrierSegmentRestrictionsRouter,
  devicePinners: devicePinnersRouter,
  enterprises: enterprisesRouter,
  termsOfServices: termsOfServicesRouter,
  termsOfServiceUserStatuses: termsOfServiceUserStatusesRouter,
  collaborationWhitelistEntries: collaborationWhitelistEntriesRouter,
  collaborationWhitelistExemptTargets: collaborationWhitelistExemptTargetsRouter,
  storagePolicies: storagePoliciesRouter,
  storagePolicyAssignments: storagePolicyAssignmentsRouter,
  zipDownloads: zipDownloadsRouter,
  signRequests: signRequestsRouter,
  workflows: workflowsRouter,
  signTemplates: signTemplatesRouter,
  integrationMappings: integrationMappingsRouter,
  ai: aiRouter,
  aiAgentDefault: aiAgentDefaultRouter,
  aiAgents: aiAgentsRouter,
  metadataTaxonomies: metadataTaxonomiesRouter,
})
