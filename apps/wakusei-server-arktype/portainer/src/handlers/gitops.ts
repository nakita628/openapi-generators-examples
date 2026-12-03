import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GitopsFileResponseSchema,
  GitopsRepositoryFilePreviewPayloadSchema,
  PortainerSourceSchema,
  SourcesConnectionTestResultSchema,
  SourcesGitAuthenticationUpdatePayloadSchema,
  SourcesGitSourceCreatePayloadSchema,
  SourcesSourceDetailSchema,
  SourcesSourceSchema,
  SourcesWorkflowSchema,
  WorkflowsStatusSummarySchema,
  WorkflowsWorkflowSchema,
} from '../components'

export const postGitopsRepoFilePreview = os
  .route({
    method: 'POST',
    path: '/gitops/repo/file/preview',
    tags: ['gitops'],
    summary: 'preview the content of target file in the git repository',
    description:
      'Retrieve the compose file content based on git repository configuration\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(GitopsRepositoryFilePreviewPayloadSchema)
  .output(GitopsFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGitopsSources = os
  .route({
    method: 'GET',
    path: '/gitops/sources',
    tags: ['gitops'],
    summary: 'List all GitOps sources',
    description:
      'Returns a deduplicated list of git repositories used across all GitOps workflows.\n**Access policy**: authenticated',
  })
  .input(
    type({
      'search?': type('string'),
      'sort?': type('string'),
      'order?': type('string'),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': type('string'),
      'type?': type("'git' | 'helm' | 'oci'"),
    }),
  )
  .output(type(SourcesSourceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGitopsSourcesId = os
  .route({
    method: 'GET',
    path: '/gitops/sources/{id}',
    tags: ['gitops'],
    summary: 'Get a GitOps source by ID',
    description:
      'Returns a single GitOps source with its connection settings and access rules.\n**Access policy**: authenticated',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(SourcesSourceDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGitopsSourcesId = os
  .route({
    method: 'PUT',
    path: '/gitops/sources/{id}',
    tags: ['gitops'],
    summary: 'Update a Git source',
    description:
      'Updates an existing GitOps source backed by a Git repository.\n**Access policy**: authenticated',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'authentication?': SourcesGitAuthenticationUpdatePayloadSchema,
      'interval?': type('string'),
      'name?': type('string'),
      'tlsSkipVerify?': type('boolean'),
      'url?': type('string'),
    }),
  )
  .output(PortainerSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGitopsSourcesId = os
  .route({
    method: 'DELETE',
    path: '/gitops/sources/{id}',
    tags: ['gitops'],
    summary: 'Delete a source',
    description:
      'Deletes an existing GitOps source. Returns 409 if the source is referenced by any workflow or custom template.\n**Access policy**: authenticated',
    successStatus: 204,
    successDescription: 'Source deleted',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGitopsSourcesIdAccess = os
  .route({
    method: 'PUT',
    path: '/gitops/sources/{id}/access',
    tags: ['gitops'],
    summary: "Update a GitOps source's access control",
    description:
      'Updates the access control settings for an existing GitOps source.\n**Access policy**: administrator',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'public?': type('boolean'),
      'teams?': type('number.integer[]'),
      'users?': type('number.integer[]'),
    }),
  )
  .output(PortainerSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGitopsSourcesIdTest = os
  .route({
    method: 'POST',
    path: '/gitops/sources/{id}/test',
    tags: ['gitops'],
    summary: 'Test the connection of a stored source',
    description:
      'Tests connectivity for a GitOps source, applying optional overrides to the stored configuration.\nThe test ignores the name and interval fields. To send any other field, the user must be the owner of the source or an administrator. Other users can only test the stored settings.\n**Access policy**: authenticated',
    successDescription: 'Connection test result',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'authentication?': SourcesGitAuthenticationUpdatePayloadSchema,
      'interval?': type('string'),
      'name?': type('string'),
      'tlsSkipVerify?': type('boolean'),
      'url?': type('string'),
    }),
  )
  .output(SourcesConnectionTestResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGitopsSourcesIdWorkflows = os
  .route({
    method: 'GET',
    path: '/gitops/sources/{id}/workflows',
    tags: ['gitops'],
    summary: 'List the workflows using a GitOps source',
    description:
      'Returns the workflows (stacks or edge stacks) currently deployed from this source.\n**Access policy**: authenticated',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(SourcesWorkflowSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGitopsSourcesGit = os
  .route({
    method: 'POST',
    path: '/gitops/sources/git',
    tags: ['gitops'],
    summary: 'Create a Git source',
    description:
      'Creates a new GitOps source backed by a Git repository.\n**Access policy**: authenticated',
    successStatus: 201,
  })
  .input(SourcesGitSourceCreatePayloadSchema)
  .output(PortainerSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGitopsSourcesSummary = os
  .route({
    method: 'GET',
    path: '/gitops/sources/summary',
    tags: ['gitops'],
    summary: 'Summarize GitOps source status counts',
    description: 'Returns a count of sources per status.\n**Access policy**: authenticated',
  })
  .output(WorkflowsStatusSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGitopsSourcesTest = os
  .route({
    method: 'POST',
    path: '/gitops/sources/test',
    tags: ['gitops'],
    summary: 'Test a Git source connection',
    description:
      'Tests connectivity for Git connection details that have not been persisted yet.\n**Access policy**: authenticated',
    successDescription: 'Connection test result',
  })
  .input(SourcesGitSourceCreatePayloadSchema)
  .output(SourcesConnectionTestResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGitopsWorkflows = os
  .route({
    method: 'GET',
    path: '/gitops/workflows',
    tags: ['gitops'],
    summary: 'List all GitOps workflows',
    description:
      'Returns a list of GitOps workflows, each with its aggregated status and the artifacts it contains.\n**Access policy**: authenticated',
  })
  .input(
    type({
      'search?': type('string'),
      'sort?': type("'name' | 'status' | 'creationDate' | 'lastSyncDate'"),
      'order?': type("'asc' | 'desc'"),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'endpointIds?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      ),
      'status?': type("'healthy' | 'syncing' | 'error' | 'paused' | 'unknown'"),
      'type?': type("'stack'"),
      'platform?': type("'dockerStandalone' | 'dockerSwarm' | 'kubernetes'"),
    }),
  )
  .output(type(WorkflowsWorkflowSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGitopsWorkflowsId = os
  .route({
    method: 'GET',
    path: '/gitops/workflows/{id}',
    tags: ['gitops'],
    summary: 'Get a GitOps workflow by ID',
    description:
      'Returns the detail view of a single GitOps workflow, with one entry per backing\nstack or edge stack artifact.\n**Access policy**: authenticated',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(WorkflowsWorkflowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGitopsWorkflowsSummary = os
  .route({
    method: 'GET',
    path: '/gitops/workflows/summary',
    tags: ['gitops'],
    summary: 'Summarize GitOps workflow status counts',
    description:
      'Returns a count of workflows per status across all environments.\n**Access policy**: authenticated',
  })
  .output(WorkflowsStatusSummarySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
