import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CodeCompilationConfigSchema,
  CommitAuthorSchema,
  CompilationErrorSchema,
  CompilationResultSchema,
  EmptySchema,
  FetchFileDiffResponseSchema,
  FetchFileGitStatusesResponseSchema,
  FetchGitAheadBehindResponseSchema,
  FetchRemoteBranchesResponseSchema,
  GitRemoteSettingsSchema,
  InstallNpmPackagesResponseSchema,
  IntervalSchema,
  InvocationConfigSchema,
  ListCompilationResultsResponseSchema,
  ListLocationsResponseSchema,
  ListReleaseConfigsResponseSchema,
  ListRepositoriesResponseSchema,
  ListWorkflowConfigsResponseSchema,
  ListWorkflowInvocationsResponseSchema,
  ListWorkspacesResponseSchema,
  MakeDirectoryResponseSchema,
  MoveDirectoryResponseSchema,
  MoveFileResponseSchema,
  PolicySchema,
  QueryDirectoryContentsResponseSchema,
  QueryWorkflowInvocationActionsResponseSchema,
  ReadFileResponseSchema,
  ReleaseConfigSchema,
  RepositorySchema,
  ScheduledExecutionRecordSchema,
  ScheduledReleaseRecordSchema,
  TestIamPermissionsResponseSchema,
  WorkflowConfigSchema,
  WorkflowInvocationSchema,
  WorkspaceCompilationOverridesSchema,
  WorkspaceSchema,
  WriteFileResponseSchema,
} from '../components'

export const getV1beta1Name = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description: 'Fetches a single Workspace.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(WorkspaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1beta1Name = os
  .route({
    method: 'DELETE',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description: 'Deletes a single Workspace.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      force: z.stringbool().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1beta1Name = os
  .route({
    method: 'PATCH',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description: 'Updates a single WorkflowConfig.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      updateMask: z.string().exactOptional(),
      cronSchedule: z
        .string()
        .meta({
          description:
            'Optional. Optional schedule (in cron format) for automatic execution of this workflow config.',
        })
        .exactOptional(),
      invocationConfig: InvocationConfigSchema.exactOptional(),
      recentScheduledExecutionRecords: z
        .array(ScheduledExecutionRecordSchema)
        .meta({
          description:
            'Output only. Records of the 10 most recent scheduled execution attempts, ordered in in descending order of `execution_time`. Updated whenever automatic creation of a workflow invocation is triggered by cron_schedule.',
          readOnly: true,
        })
        .exactOptional(),
      releaseConfig: z
        .string()
        .meta({
          description:
            'Required. The name of the release config whose release_compilation_result should be executed. Must be in the format `projects/*/locations/*/repositories/*/releaseConfigs/*`.',
        })
        .exactOptional(),
      timeZone: z
        .string()
        .meta({
          description:
            'Optional. Specifies the time zone to be used when interpreting cron_schedule. Must be a time zone name from the time zone database (https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). If left unspecified, the default is UTC.',
        })
        .exactOptional(),
    }),
  )
  .output(WorkflowConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1NameLocations = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}/locations',
    tags: ['projects'],
    description: 'Lists information about the supported locations for this service.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameCancel = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:cancel',
    tags: ['projects'],
    description: 'Requests cancellation of a running WorkflowInvocation.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameCommit = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:commit',
    tags: ['projects'],
    description: 'Applies a Git commit for uncommitted files in a Workspace.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      author: CommitAuthorSchema.exactOptional(),
      commitMessage: z
        .string()
        .meta({ description: "Optional. The commit's message." })
        .exactOptional(),
      paths: z
        .array(z.string())
        .meta({
          description:
            'Optional. Full file paths to commit including filename, rooted at workspace root. If left empty, all files will be committed.',
        })
        .exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1NameFetchFileGitStatuses = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}:fetchFileGitStatuses',
    tags: ['projects'],
    description: 'Fetches Git statuses for the files in a Workspace.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(FetchFileGitStatusesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1NameFetchGitAheadBehind = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}:fetchGitAheadBehind',
    tags: ['projects'],
    description: 'Fetches Git ahead/behind against a remote branch.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      remoteBranch: z.string().exactOptional(),
    }),
  )
  .output(FetchGitAheadBehindResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1NameFetchRemoteBranches = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}:fetchRemoteBranches',
    tags: ['projects'],
    description: "Fetches a Repository's remote branches.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(FetchRemoteBranchesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NamePull = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:pull',
    tags: ['projects'],
    description: "Pulls Git commits from the Repository's remote into a Workspace.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      author: CommitAuthorSchema.exactOptional(),
      remoteBranch: z
        .string()
        .meta({
          description:
            "Optional. The name of the branch in the Git remote from which to pull commits. If left unset, the repository's default branch name will be used.",
        })
        .exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NamePush = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:push',
    tags: ['projects'],
    description: "Pushes Git commits from a Workspace to the Repository's remote.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      remoteBranch: z
        .string()
        .meta({
          description:
            "Optional. The name of the branch in the Git remote to which commits should be pushed. If left unset, the repository's default branch name will be used.",
        })
        .exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1NameQuery = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}:query',
    tags: ['projects'],
    description: 'Returns WorkflowInvocationActions in a given WorkflowInvocation.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(QueryWorkflowInvocationActionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameReset = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:reset',
    tags: ['projects'],
    description: 'Performs a Git reset for uncommitted files in a Workspace.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      clean: z
        .boolean()
        .meta({ description: 'Optional. If set to true, untracked files will be deleted.' })
        .exactOptional(),
      paths: z
        .array(z.string())
        .meta({
          description:
            'Optional. Full file paths to reset back to their committed state including filename, rooted at workspace root. If left empty, all files will be reset.',
        })
        .exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentCompilationResults = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/compilationResults',
    tags: ['projects'],
    description: 'Lists CompilationResults in a given Repository.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListCompilationResultsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentCompilationResults = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/compilationResults',
    tags: ['projects'],
    description: 'Creates a new CompilationResult in a given project and location.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      codeCompilationConfig: CodeCompilationConfigSchema.exactOptional(),
      compilationErrors: z
        .array(CompilationErrorSchema)
        .meta({
          description: 'Output only. Errors encountered during project compilation.',
          readOnly: true,
        })
        .exactOptional(),
      dataformCoreVersion: z
        .string()
        .meta({
          description:
            'Output only. The version of `@dataform/core` that was used for compilation.',
          readOnly: true,
        })
        .exactOptional(),
      gitCommitish: z
        .string()
        .meta({
          description:
            'Immutable. Git commit/tag/branch name at which the repository should be compiled. Must exist in the remote repository. Examples: - a commit SHA: `12ade345` - a tag: `tag1` - a branch name: `branch1`',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: "Output only. The compilation result's name.", readOnly: true })
        .exactOptional(),
      releaseConfig: z
        .string()
        .meta({
          description:
            "Immutable. The name of the release config to compile. The release config's 'current_compilation_result' field will be updated to this compilation result. Must be in the format `projects/*/locations/*/repositories/*/releaseConfigs/*`.",
        })
        .exactOptional(),
      resolvedGitCommitSha: z
        .string()
        .meta({
          description:
            'Output only. The fully resolved Git commit SHA of the code that was compiled. Not set for compilation results whose source is a workspace.',
          readOnly: true,
        })
        .exactOptional(),
      workspace: z
        .string()
        .meta({
          description:
            'Immutable. The name of the workspace to compile. Must be in the format `projects/*/locations/*/repositories/*/workspaces/*`.',
        })
        .exactOptional(),
    }),
  )
  .output(CompilationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentReleaseConfigs = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/releaseConfigs',
    tags: ['projects'],
    description: 'Lists ReleaseConfigs in a given Repository.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListReleaseConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentReleaseConfigs = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/releaseConfigs',
    tags: ['projects'],
    description: 'Creates a new ReleaseConfig in a given Repository.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      releaseConfigId: z.string().exactOptional(),
      codeCompilationConfig: CodeCompilationConfigSchema.exactOptional(),
      cronSchedule: z
        .string()
        .meta({
          description:
            'Optional. Optional schedule (in cron format) for automatic creation of compilation results.',
        })
        .exactOptional(),
      gitCommitish: z
        .string()
        .meta({
          description:
            'Required. Git commit/tag/branch name at which the repository should be compiled. Must exist in the remote repository. Examples: - a commit SHA: `12ade345` - a tag: `tag1` - a branch name: `branch1`',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: "Output only. The release config's name.", readOnly: true })
        .exactOptional(),
      recentScheduledReleaseRecords: z
        .array(ScheduledReleaseRecordSchema)
        .meta({
          description:
            'Output only. Records of the 10 most recent scheduled release attempts, ordered in in descending order of `release_time`. Updated whenever automatic creation of a compilation result is triggered by cron_schedule.',
          readOnly: true,
        })
        .exactOptional(),
      releaseCompilationResult: z
        .string()
        .meta({
          description:
            'Optional. The name of the currently released compilation result for this release config. This value is updated when a compilation result is created from this release config, or when this resource is updated by API call (perhaps to roll back to an earlier release). The compilation result must have been created using this release config. Must be in the format `projects/*/locations/*/repositories/*/compilationResults/*`.',
        })
        .exactOptional(),
      timeZone: z
        .string()
        .meta({
          description:
            'Optional. Specifies the time zone to be used when interpreting cron_schedule. Must be a time zone name from the time zone database (https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). If left unspecified, the default is UTC.',
        })
        .exactOptional(),
    }),
  )
  .output(ReleaseConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentRepositories = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/repositories',
    tags: ['projects'],
    description: 'Lists Repositories in a given project and location.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListRepositoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentRepositories = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/repositories',
    tags: ['projects'],
    description: 'Creates a new Repository in a given project and location.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      repositoryId: z.string().exactOptional(),
      gitRemoteSettings: GitRemoteSettingsSchema.exactOptional(),
      name: z
        .string()
        .meta({ description: "Output only. The repository's name.", readOnly: true })
        .exactOptional(),
      npmrcEnvironmentVariablesSecretVersion: z
        .string()
        .meta({
          description:
            'Optional. The name of the Secret Manager secret version to be used to interpolate variables into the .npmrc file for package installation operations. Must be in the format `projects/*/secrets/*/versions/*`. The file itself must be in a JSON format.',
        })
        .exactOptional(),
      workspaceCompilationOverrides: WorkspaceCompilationOverridesSchema.exactOptional(),
    }),
  )
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentWorkflowConfigs = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/workflowConfigs',
    tags: ['projects'],
    description: 'Lists WorkflowConfigs in a given Repository.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListWorkflowConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentWorkflowConfigs = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/workflowConfigs',
    tags: ['projects'],
    description: 'Creates a new WorkflowConfig in a given Repository.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      workflowConfigId: z.string().exactOptional(),
      cronSchedule: z
        .string()
        .meta({
          description:
            'Optional. Optional schedule (in cron format) for automatic execution of this workflow config.',
        })
        .exactOptional(),
      invocationConfig: InvocationConfigSchema.exactOptional(),
      name: z
        .string()
        .meta({ description: "Output only. The workflow config's name.", readOnly: true })
        .exactOptional(),
      recentScheduledExecutionRecords: z
        .array(ScheduledExecutionRecordSchema)
        .meta({
          description:
            'Output only. Records of the 10 most recent scheduled execution attempts, ordered in in descending order of `execution_time`. Updated whenever automatic creation of a workflow invocation is triggered by cron_schedule.',
          readOnly: true,
        })
        .exactOptional(),
      releaseConfig: z
        .string()
        .meta({
          description:
            'Required. The name of the release config whose release_compilation_result should be executed. Must be in the format `projects/*/locations/*/repositories/*/releaseConfigs/*`.',
        })
        .exactOptional(),
      timeZone: z
        .string()
        .meta({
          description:
            'Optional. Specifies the time zone to be used when interpreting cron_schedule. Must be a time zone name from the time zone database (https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). If left unspecified, the default is UTC.',
        })
        .exactOptional(),
    }),
  )
  .output(WorkflowConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentWorkflowInvocations = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/workflowInvocations',
    tags: ['projects'],
    description: 'Lists WorkflowInvocations in a given Repository.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListWorkflowInvocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentWorkflowInvocations = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/workflowInvocations',
    tags: ['projects'],
    description: 'Creates a new WorkflowInvocation in a given Repository.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      compilationResult: z
        .string()
        .meta({
          description:
            'Immutable. The name of the compilation result to compile. Must be in the format `projects/*/locations/*/repositories/*/compilationResults/*`.',
        })
        .exactOptional(),
      invocationConfig: InvocationConfigSchema.exactOptional(),
      invocationTiming: IntervalSchema.exactOptional(),
      name: z
        .string()
        .meta({ description: "Output only. The workflow invocation's name.", readOnly: true })
        .exactOptional(),
      state: z
        .enum(['STATE_UNSPECIFIED', 'RUNNING', 'SUCCEEDED', 'CANCELLED', 'FAILED', 'CANCELING'])
        .meta({
          description: "Output only. This workflow invocation's current state.",
          readOnly: true,
        })
        .exactOptional(),
      workflowConfig: z
        .string()
        .meta({
          description:
            'Immutable. The name of the workflow config to invoke. Must be in the format `projects/*/locations/*/repositories/*/workflowConfigs/*`.',
        })
        .exactOptional(),
    }),
  )
  .output(WorkflowInvocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentWorkspaces = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/workspaces',
    tags: ['projects'],
    description: 'Lists Workspaces in a given Repository.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      orderBy: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListWorkspacesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentWorkspaces = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/workspaces',
    tags: ['projects'],
    description: 'Creates a new Workspace in a given Repository.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      workspaceId: z.string().exactOptional(),
      name: z
        .string()
        .meta({ description: "Output only. The workspace's name.", readOnly: true })
        .exactOptional(),
    }),
  )
  .output(WorkspaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ResourceGetIamPolicy = os
  .route({
    method: 'GET',
    path: '/v1beta1/{resource}:getIamPolicy',
    tags: ['projects'],
    description:
      'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      resource: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      'options.requestedPolicyVersion': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ResourceSetIamPolicy = os
  .route({
    method: 'POST',
    path: '/v1beta1/{resource}:setIamPolicy',
    tags: ['projects'],
    description:
      'Sets the access control policy on the specified resource. Replaces any existing policy. Can return `NOT_FOUND`, `INVALID_ARGUMENT`, and `PERMISSION_DENIED` errors.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      resource: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      policy: PolicySchema.exactOptional(),
    }),
  )
  .output(PolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ResourceTestIamPermissions = os
  .route({
    method: 'POST',
    path: '/v1beta1/{resource}:testIamPermissions',
    tags: ['projects'],
    description:
      'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      resource: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      permissions: z
        .array(z.string())
        .meta({
          description:
            'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        })
        .exactOptional(),
    }),
  )
  .output(TestIamPermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1WorkspaceFetchFileDiff = os
  .route({
    method: 'GET',
    path: '/v1beta1/{workspace}:fetchFileDiff',
    tags: ['projects'],
    description: 'Fetches Git diff for an uncommitted file in a Workspace.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      workspace: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      path: z.string().exactOptional(),
    }),
  )
  .output(FetchFileDiffResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1WorkspaceInstallNpmPackages = os
  .route({
    method: 'POST',
    path: '/v1beta1/{workspace}:installNpmPackages',
    tags: ['projects'],
    description: 'Installs dependency NPM packages (inside a Workspace).',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      workspace: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(InstallNpmPackagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1WorkspaceMakeDirectory = os
  .route({
    method: 'POST',
    path: '/v1beta1/{workspace}:makeDirectory',
    tags: ['projects'],
    description: 'Creates a directory inside a Workspace.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      workspace: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      path: z
        .string()
        .meta({
          description:
            "Required. The directory's full path including directory name, relative to the workspace root.",
        })
        .exactOptional(),
    }),
  )
  .output(MakeDirectoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1WorkspaceMoveDirectory = os
  .route({
    method: 'POST',
    path: '/v1beta1/{workspace}:moveDirectory',
    tags: ['projects'],
    description:
      'Moves a directory (inside a Workspace), and all of its contents, to a new location.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      workspace: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      newPath: z
        .string()
        .meta({
          description:
            'Required. The new path for the directory including directory name, rooted at workspace root.',
        })
        .exactOptional(),
      path: z
        .string()
        .meta({
          description:
            "Required. The directory's full path including directory name, relative to the workspace root.",
        })
        .exactOptional(),
    }),
  )
  .output(MoveDirectoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1WorkspaceMoveFile = os
  .route({
    method: 'POST',
    path: '/v1beta1/{workspace}:moveFile',
    tags: ['projects'],
    description: 'Moves a file (inside a Workspace) to a new location.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      workspace: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      newPath: z
        .string()
        .meta({
          description:
            "Required. The file's new path including filename, relative to the workspace root.",
        })
        .exactOptional(),
      path: z
        .string()
        .meta({
          description:
            "Required. The file's full path including filename, relative to the workspace root.",
        })
        .exactOptional(),
    }),
  )
  .output(MoveFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1WorkspaceQueryDirectoryContents = os
  .route({
    method: 'GET',
    path: '/v1beta1/{workspace}:queryDirectoryContents',
    tags: ['projects'],
    description: 'Returns the contents of a given Workspace directory.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      workspace: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      path: z.string().exactOptional(),
    }),
  )
  .output(QueryDirectoryContentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1WorkspaceReadFile = os
  .route({
    method: 'GET',
    path: '/v1beta1/{workspace}:readFile',
    tags: ['projects'],
    description: 'Returns the contents of a file (inside a Workspace).',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      workspace: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      path: z.string().exactOptional(),
    }),
  )
  .output(ReadFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1WorkspaceRemoveDirectory = os
  .route({
    method: 'POST',
    path: '/v1beta1/{workspace}:removeDirectory',
    tags: ['projects'],
    description: 'Deletes a directory (inside a Workspace) and all of its contents.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      workspace: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      path: z
        .string()
        .meta({
          description:
            "Required. The directory's full path including directory name, relative to the workspace root.",
        })
        .exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1WorkspaceRemoveFile = os
  .route({
    method: 'POST',
    path: '/v1beta1/{workspace}:removeFile',
    tags: ['projects'],
    description: 'Deletes a file (inside a Workspace).',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      workspace: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      path: z
        .string()
        .meta({
          description:
            "Required. The file's full path including filename, relative to the workspace root.",
        })
        .exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1WorkspaceWriteFile = os
  .route({
    method: 'POST',
    path: '/v1beta1/{workspace}:writeFile',
    tags: ['projects'],
    description: 'Writes to a file (inside a Workspace).',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      workspace: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      contents: z.string().meta({ description: "Required. The file's contents." }).exactOptional(),
      path: z.string().meta({ description: 'Required. The file.' }).exactOptional(),
    }),
  )
  .output(WriteFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
