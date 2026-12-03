import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IntegrationsSchema,
  JiraIssuePrioritySchema,
  JiraIssueStatusSchema,
  JiraIssueTypeSchema,
  JiraProjectSchema,
} from '../components'

export const getIntegrations = os
  .route({
    method: 'GET',
    path: '/integrations/',
    tags: ['Integrations'],
    summary: 'Integrations available and installed in the account',
    successDescription: 'Available and installed integrations in the account',
  })
  .output(IntegrationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsJiraCloudProjects = os
  .route({
    method: 'GET',
    path: '/integrations/jira-cloud/projects/',
    tags: ['Jira Cloud Integration'],
    summary: 'List Jira Projects',
    successDescription: 'Jira projects',
  })
  .output(type(JiraProjectSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsJiraCloudProjectsProjectIdIssueTypes = os
  .route({
    method: 'GET',
    path: '/integrations/jira-cloud/projects/{project_id}/issue_types/',
    tags: ['Jira Cloud Integration'],
    summary: 'Retrieve project issue types',
    successDescription: 'Jira issue types available in project',
  })
  .input(type({ project_id: type('string') }))
  .output(type(JiraIssueTypeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPriorities = os
  .route({
    method: 'GET',
    path: '/integrations/jira-cloud/projects/{project_id}/issue_types/{issue_type_id}/priorities/',
    tags: ['Jira Cloud Integration'],
    summary: 'Retrieve issue priorities',
    successDescription: 'Jira issue priorities',
  })
  .input(type({ project_id: type('string'), issue_type_id: type('string') }))
  .output(type(JiraIssuePrioritySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatus = os
  .route({
    method: 'GET',
    path: '/integrations/jira-cloud/projects/{project_id}/issue_types/{issue_type_id}/status/',
    tags: ['Jira Cloud Integration'],
    summary: 'Retrieve issue statuses',
    successDescription: 'Jira issue statuses',
  })
  .input(type({ project_id: type('string'), issue_type_id: type('string') }))
  .output(type(JiraIssueStatusSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsJiraServerProjects = os
  .route({
    method: 'GET',
    path: '/integrations/jira-server/projects/',
    tags: ['Jira Server Integration'],
    summary: 'List Jira Projects',
    successDescription: 'Jira projects',
  })
  .output(type(JiraProjectSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsJiraServerProjectsProjectIdIssueTypes = os
  .route({
    method: 'GET',
    path: '/integrations/jira-server/projects/{project_id}/issue_types/',
    tags: ['Jira Server Integration'],
    summary: 'Retrieve project issue types',
    successDescription: 'Jira issue types available in project',
  })
  .input(type({ project_id: type('string') }))
  .output(type(JiraIssueTypeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPriorities = os
  .route({
    method: 'GET',
    path: '/integrations/jira-server/projects/{project_id}/issue_types/{issue_type_id}/priorities/',
    tags: ['Jira Server Integration'],
    summary: 'Retrieve issue priorities',
    successDescription: 'Jira issue priorities',
  })
  .input(type({ project_id: type('string'), issue_type_id: type('string') }))
  .output(type(JiraIssuePrioritySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatus = os
  .route({
    method: 'GET',
    path: '/integrations/jira-server/projects/{project_id}/issue_types/{issue_type_id}/status/',
    tags: ['Jira Server Integration'],
    summary: 'Retrieve issue statuses',
    successDescription: 'Jira issue statuses',
  })
  .input(type({ project_id: type('string'), issue_type_id: type('string') }))
  .output(type(JiraIssueStatusSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
