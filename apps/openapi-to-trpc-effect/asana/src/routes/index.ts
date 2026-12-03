import { initTRPC } from '@trpc/server'
import { accessRequestsRouter } from './access-requests'
import { workspacesRouter } from './workspaces'
import { agentsRouter } from './agents'
import { allocationsRouter } from './allocations'
import { attachmentsRouter } from './attachments'
import { batchRouter } from './batch'
import { budgetsRouter } from './budgets'
import { commandRouter } from './command'
import { projectsRouter } from './projects'
import { portfoliosRouter } from './portfolios'
import { goalsRouter } from './goals'
import { teamsRouter } from './teams'
import { customFieldsRouter } from './custom-fields'
import { enumOptionsRouter } from './enum-options'
import { customTypesRouter } from './custom-types'
import { eventsRouter } from './events'
import { exportsRouter } from './exports'
import { goalRelationshipsRouter } from './goal-relationships'
import { jobsRouter } from './jobs'
import { membershipsRouter } from './memberships'
import { usersRouter } from './users'
import { oooEntriesRouter } from './ooo-entries'
import { organizationExportsRouter } from './organization-exports'
import { portfolioMembershipsRouter } from './portfolio-memberships'
import { projectBriefsRouter } from './project-briefs'
import { projectMembershipsRouter } from './project-memberships'
import { projectPortfolioSettingsRouter } from './project-portfolio-settings'
import { projectStatusesRouter } from './project-statuses'
import { projectTemplatesRouter } from './project-templates'
import { tasksRouter } from './tasks'
import { ratesRouter } from './rates'
import { reactionsRouter } from './reactions'
import { tablesRouter } from './tables'
import { recordsRouter } from './records'
import { rolesRouter } from './roles'
import { ruleTriggersRouter } from './rule-triggers'
import { sectionsRouter } from './sections'
import { statusUpdatesRouter } from './status-updates'
import { storiesRouter } from './stories'
import { tagsRouter } from './tags'
import { taskTemplatesRouter } from './task-templates'
import { userTaskListsRouter } from './user-task-lists'
import { teamMembershipsRouter } from './team-memberships'
import { timePeriodsRouter } from './time-periods'
import { timeTrackingCategoriesRouter } from './time-tracking-categories'
import { timeTrackingEntriesRouter } from './time-tracking-entries'
import { timesheetApprovalStatusesRouter } from './timesheet-approval-statuses'
import { webhooksRouter } from './webhooks'
import { workspaceMembershipsRouter } from './workspace-memberships'

const t = initTRPC.create()

export const appRouter = t.router({
  accessRequests: accessRequestsRouter,
  workspaces: workspacesRouter,
  agents: agentsRouter,
  allocations: allocationsRouter,
  attachments: attachmentsRouter,
  batch: batchRouter,
  budgets: budgetsRouter,
  command: commandRouter,
  projects: projectsRouter,
  portfolios: portfoliosRouter,
  goals: goalsRouter,
  teams: teamsRouter,
  customFields: customFieldsRouter,
  enumOptions: enumOptionsRouter,
  customTypes: customTypesRouter,
  events: eventsRouter,
  exports: exportsRouter,
  goalRelationships: goalRelationshipsRouter,
  jobs: jobsRouter,
  memberships: membershipsRouter,
  users: usersRouter,
  oooEntries: oooEntriesRouter,
  organizationExports: organizationExportsRouter,
  portfolioMemberships: portfolioMembershipsRouter,
  projectBriefs: projectBriefsRouter,
  projectMemberships: projectMembershipsRouter,
  projectPortfolioSettings: projectPortfolioSettingsRouter,
  projectStatuses: projectStatusesRouter,
  projectTemplates: projectTemplatesRouter,
  tasks: tasksRouter,
  rates: ratesRouter,
  reactions: reactionsRouter,
  tables: tablesRouter,
  records: recordsRouter,
  roles: rolesRouter,
  ruleTriggers: ruleTriggersRouter,
  sections: sectionsRouter,
  statusUpdates: statusUpdatesRouter,
  stories: storiesRouter,
  tags: tagsRouter,
  taskTemplates: taskTemplatesRouter,
  userTaskLists: userTaskListsRouter,
  teamMemberships: teamMembershipsRouter,
  timePeriods: timePeriodsRouter,
  timeTrackingCategories: timeTrackingCategoriesRouter,
  timeTrackingEntries: timeTrackingEntriesRouter,
  timesheetApprovalStatuses: timesheetApprovalStatusesRouter,
  webhooks: webhooksRouter,
  workspaceMemberships: workspaceMembershipsRouter,
})
