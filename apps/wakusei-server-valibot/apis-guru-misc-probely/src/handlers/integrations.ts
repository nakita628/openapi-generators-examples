import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(JiraProjectSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsJiraCloudProjectsProjectIdIssueTypes = os
  .route({
    method: 'GET',
    path: '/integrations/jira-cloud/projects/{project_id}/issue_types/',
    tags: ['Jira Cloud Integration'],
    summary: 'Retrieve project issue types',
    successDescription: 'Jira issue types available in project',
  })
  .input(
    v.object({
      project_id: v.pipe(v.string(), v.metadata({ examples: ['10001'], readOnly: true })),
    }),
  )
  .output(v.array(JiraIssueTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPriorities = os
  .route({
    method: 'GET',
    path: '/integrations/jira-cloud/projects/{project_id}/issue_types/{issue_type_id}/priorities/',
    tags: ['Jira Cloud Integration'],
    summary: 'Retrieve issue priorities',
    successDescription: 'Jira issue priorities',
  })
  .input(
    v.object({
      project_id: v.pipe(v.string(), v.metadata({ examples: ['10001'], readOnly: true })),
      issue_type_id: v.pipe(v.string(), v.metadata({ examples: ['10003'], readOnly: true })),
    }),
  )
  .output(v.array(JiraIssuePrioritySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatus = os
  .route({
    method: 'GET',
    path: '/integrations/jira-cloud/projects/{project_id}/issue_types/{issue_type_id}/status/',
    tags: ['Jira Cloud Integration'],
    summary: 'Retrieve issue statuses',
    successDescription: 'Jira issue statuses',
  })
  .input(
    v.object({
      project_id: v.pipe(v.string(), v.metadata({ examples: ['10001'], readOnly: true })),
      issue_type_id: v.pipe(v.string(), v.metadata({ examples: ['10003'], readOnly: true })),
    }),
  )
  .output(v.array(JiraIssueStatusSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsJiraServerProjects = os
  .route({
    method: 'GET',
    path: '/integrations/jira-server/projects/',
    tags: ['Jira Server Integration'],
    summary: 'List Jira Projects',
    successDescription: 'Jira projects',
  })
  .output(v.array(JiraProjectSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsJiraServerProjectsProjectIdIssueTypes = os
  .route({
    method: 'GET',
    path: '/integrations/jira-server/projects/{project_id}/issue_types/',
    tags: ['Jira Server Integration'],
    summary: 'Retrieve project issue types',
    successDescription: 'Jira issue types available in project',
  })
  .input(
    v.object({
      project_id: v.pipe(v.string(), v.metadata({ examples: ['10001'], readOnly: true })),
    }),
  )
  .output(v.array(JiraIssueTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPriorities = os
  .route({
    method: 'GET',
    path: '/integrations/jira-server/projects/{project_id}/issue_types/{issue_type_id}/priorities/',
    tags: ['Jira Server Integration'],
    summary: 'Retrieve issue priorities',
    successDescription: 'Jira issue priorities',
  })
  .input(
    v.object({
      project_id: v.pipe(v.string(), v.metadata({ examples: ['10001'], readOnly: true })),
      issue_type_id: v.pipe(v.string(), v.metadata({ examples: ['10003'], readOnly: true })),
    }),
  )
  .output(v.array(JiraIssuePrioritySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatus = os
  .route({
    method: 'GET',
    path: '/integrations/jira-server/projects/{project_id}/issue_types/{issue_type_id}/status/',
    tags: ['Jira Server Integration'],
    summary: 'Retrieve issue statuses',
    successDescription: 'Jira issue statuses',
  })
  .input(
    v.object({
      project_id: v.pipe(v.string(), v.metadata({ examples: ['10001'], readOnly: true })),
      issue_type_id: v.pipe(v.string(), v.metadata({ examples: ['10003'], readOnly: true })),
    }),
  )
  .output(v.array(JiraIssueStatusSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
