import { initTRPC } from '@trpc/server'
import { rootRouter } from './root'
import { abilitiesRouter } from './abilities'
import { addonsRouter } from './addons'
import { alertGroupingSettingsRouter } from './alert-grouping-settings'
import { analyticsRouter } from './analytics'
import { auditRouter } from './audit'
import { automationActionsRouter } from './automation-actions'
import { businessServicesRouter } from './business-services'
import { changeEventsRouter } from './change-events'
import { enrichmentRouter } from './enrichment'
import { escalationPoliciesRouter } from './escalation-policies'
import { eventOrchestrationsRouter } from './event-orchestrations'
import { extensionSchemasRouter } from './extension-schemas'
import { extensionsRouter } from './extensions'
import { incidentWorkflowsRouter } from './incident-workflows'
import { incidentsRouter } from './incidents'
import { ipAllowListsRouter } from './ip-allow-lists'
import { licenseAllocationsRouter } from './license-allocations'
import { licensesRouter } from './licenses'
import { logEntriesRouter } from './log-entries'
import { maintenanceWindowsRouter } from './maintenance-windows'
import { notificationsRouter } from './notifications'
import { oauthDelegationsRouter } from './oauth-delegations'
import { oncallsRouter } from './oncalls'
import { pausedIncidentReportsRouter } from './paused-incident-reports'
import { prioritiesRouter } from './priorities'
import { rulesetsRouter } from './rulesets'
import { schedulesRouter } from './schedules'
import { serviceDependenciesRouter } from './service-dependencies'
import { servicesRouter } from './services'
import { sessionConfigurationsRouter } from './session-configurations'
import { standardsRouter } from './standards'
import { statusDashboardsRouter } from './status-dashboards'
import { statusPagesRouter } from './status-pages'
import { sreAgentRouter } from './sre-agent'
import { tagsRouter } from './tags'
import { teamsRouter } from './teams'
import { templatesRouter } from './templates'
import { usersRouter } from './users'
import { vendorsRouter } from './vendors'
import { v3Router } from './v3'
import { webhookSubscriptionsRouter } from './webhook-subscriptions'
import { workflowsRouter } from './workflows'
import { recommendationsRouter } from './recommendations'

const t = initTRPC.create()

export const appRouter = t.router({
  root: rootRouter,
  abilities: abilitiesRouter,
  addons: addonsRouter,
  alertGroupingSettings: alertGroupingSettingsRouter,
  analytics: analyticsRouter,
  audit: auditRouter,
  automationActions: automationActionsRouter,
  businessServices: businessServicesRouter,
  changeEvents: changeEventsRouter,
  enrichment: enrichmentRouter,
  escalationPolicies: escalationPoliciesRouter,
  eventOrchestrations: eventOrchestrationsRouter,
  extensionSchemas: extensionSchemasRouter,
  extensions: extensionsRouter,
  incidentWorkflows: incidentWorkflowsRouter,
  incidents: incidentsRouter,
  ipAllowLists: ipAllowListsRouter,
  licenseAllocations: licenseAllocationsRouter,
  licenses: licensesRouter,
  logEntries: logEntriesRouter,
  maintenanceWindows: maintenanceWindowsRouter,
  notifications: notificationsRouter,
  oauthDelegations: oauthDelegationsRouter,
  oncalls: oncallsRouter,
  pausedIncidentReports: pausedIncidentReportsRouter,
  priorities: prioritiesRouter,
  rulesets: rulesetsRouter,
  schedules: schedulesRouter,
  serviceDependencies: serviceDependenciesRouter,
  services: servicesRouter,
  sessionConfigurations: sessionConfigurationsRouter,
  standards: standardsRouter,
  statusDashboards: statusDashboardsRouter,
  statusPages: statusPagesRouter,
  sreAgent: sreAgentRouter,
  tags: tagsRouter,
  teams: teamsRouter,
  templates: templatesRouter,
  users: usersRouter,
  vendors: vendorsRouter,
  v3: v3Router,
  webhookSubscriptions: webhookSubscriptionsRouter,
  workflows: workflowsRouter,
  recommendations: recommendationsRouter,
})
