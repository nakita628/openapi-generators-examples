import { initTRPC } from '@trpc/server'
import { instanceRouter } from './instance'
import { defaultVocabularyRouter } from './default-vocabulary'
import { phoneNumberRouter } from './phone-number'
import { queuesRouter } from './queues'
import { routingProfilesRouter } from './routing-profiles'
import { agentStatusRouter } from './agent-status'
import { contactFlowsRouter } from './contact-flows'
import { contactFlowModulesRouter } from './contact-flow-modules'
import { hoursOfOperationsRouter } from './hours-of-operations'
import { contactRouter } from './contact'
import { quickConnectsRouter } from './quick-connects'
import { rulesRouter } from './rules'
import { securityProfilesRouter } from './security-profiles'
import { trafficDistributionGroupRouter } from './traffic-distribution-group'
import { usersRouter } from './users'
import { userHierarchyGroupsRouter } from './user-hierarchy-groups'
import { vocabularyRouter } from './vocabulary'
import { vocabularyRemoveRouter } from './vocabulary-remove'
import { contactsRouter } from './contacts'
import { userHierarchyStructureRouter } from './user-hierarchy-structure'
import { metricsRouter } from './metrics'
import { userRouter } from './user'
import { trafficDistributionRouter } from './traffic-distribution'
import { contactFlowModulesSummaryRouter } from './contact-flow-modules-summary'
import { contactFlowsSummaryRouter } from './contact-flows-summary'
import { defaultVocabularySummaryRouter } from './default-vocabulary-summary'
import { hoursOfOperationsSummaryRouter } from './hours-of-operations-summary'
import { phoneNumbersSummaryRouter } from './phone-numbers-summary'
import { promptsSummaryRouter } from './prompts-summary'
import { queuesSummaryRouter } from './queues-summary'
import { routingProfilesSummaryRouter } from './routing-profiles-summary'
import { securityProfilesPermissionsRouter } from './security-profiles-permissions'
import { securityProfilesSummaryRouter } from './security-profiles-summary'
import { tagsRouter } from './tags'
import { trafficDistributionGroupsRouter } from './traffic-distribution-groups'
import { userHierarchyGroupsSummaryRouter } from './user-hierarchy-groups-summary'
import { usersSummaryRouter } from './users-summary'
import { searchQueuesRouter } from './search-queues'
import { searchRoutingProfilesRouter } from './search-routing-profiles'
import { searchSecurityProfilesRouter } from './search-security-profiles'
import { searchUsersRouter } from './search-users'
import { vocabularySummaryRouter } from './vocabulary-summary'

const t = initTRPC.create()

export const appRouter = t.router({
  instance: instanceRouter,
  defaultVocabulary: defaultVocabularyRouter,
  phoneNumber: phoneNumberRouter,
  queues: queuesRouter,
  routingProfiles: routingProfilesRouter,
  agentStatus: agentStatusRouter,
  contactFlows: contactFlowsRouter,
  contactFlowModules: contactFlowModulesRouter,
  hoursOfOperations: hoursOfOperationsRouter,
  contact: contactRouter,
  quickConnects: quickConnectsRouter,
  rules: rulesRouter,
  securityProfiles: securityProfilesRouter,
  trafficDistributionGroup: trafficDistributionGroupRouter,
  users: usersRouter,
  userHierarchyGroups: userHierarchyGroupsRouter,
  vocabulary: vocabularyRouter,
  vocabularyRemove: vocabularyRemoveRouter,
  contacts: contactsRouter,
  userHierarchyStructure: userHierarchyStructureRouter,
  metrics: metricsRouter,
  user: userRouter,
  trafficDistribution: trafficDistributionRouter,
  contactFlowModulesSummary: contactFlowModulesSummaryRouter,
  contactFlowsSummary: contactFlowsSummaryRouter,
  defaultVocabularySummary: defaultVocabularySummaryRouter,
  hoursOfOperationsSummary: hoursOfOperationsSummaryRouter,
  phoneNumbersSummary: phoneNumbersSummaryRouter,
  promptsSummary: promptsSummaryRouter,
  queuesSummary: queuesSummaryRouter,
  routingProfilesSummary: routingProfilesSummaryRouter,
  securityProfilesPermissions: securityProfilesPermissionsRouter,
  securityProfilesSummary: securityProfilesSummaryRouter,
  tags: tagsRouter,
  trafficDistributionGroups: trafficDistributionGroupsRouter,
  userHierarchyGroupsSummary: userHierarchyGroupsSummaryRouter,
  usersSummary: usersSummaryRouter,
  searchQueues: searchQueuesRouter,
  searchRoutingProfiles: searchRoutingProfilesRouter,
  searchSecurityProfiles: searchSecurityProfilesRouter,
  searchUsers: searchUsersRouter,
  vocabularySummary: vocabularySummaryRouter,
})
