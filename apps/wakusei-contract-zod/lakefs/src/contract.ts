import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ActionRunListSchema,
  ActionRunSchema,
  AuthenticationTokenSchema,
  BranchProtectionRuleSchema,
  CommPrefsInputSchema,
  CommitCreationSchema,
  CommitListSchema,
  CommitOverridesSchema,
  CommitSchema,
  ConfigSchema,
  CredentialsListSchema,
  CredentialsSchema,
  CredentialsWithSecretSchema,
  CurrentUserSchema,
  DiffListSchema,
  ExternalLoginInformationSchema,
  ExternalPrincipalListSchema,
  ExternalPrincipalSchema,
  FindMergeBaseResultSchema,
  GarbageCollectionConfigSchema,
  GarbageCollectionPrepareResponseSchema,
  GarbageCollectionRuleSchema,
  GarbageCollectionRulesSchema,
  GroupCreationSchema,
  GroupListSchema,
  GroupSchema,
  HookRunListSchema,
  ImportCreationResponseSchema,
  ImportLocationSchema,
  ImportStatusSchema,
  InstallationUsageReportSchema,
  LoginInformationSchema,
  MergeResultSchema,
  ObjectErrorListSchema,
  ObjectStatsListSchema,
  ObjectStatsSchema,
  ObjectUserMetadataSchema,
  PolicyListSchema,
  PolicySchema,
  PrepareGCUncommittedResponseSchema,
  PrepareGarbageCollectionCommitsStatusSchema,
  PresignMultipartUploadSchema,
  PullRequestCreationResponseSchema,
  PullRequestSchema,
  PullRequestsListSchema,
  RefListSchema,
  RefSchema,
  RefsDumpSchema,
  RepositoryDumpStatusSchema,
  RepositoryListSchema,
  RepositoryMetadataSchema,
  RepositoryRestoreStatusSchema,
  RepositorySchema,
  SetupSchema,
  SetupStateSchema,
  StagingLocationSchema,
  StatementSchema,
  StatsEventsListSchema,
  StorageConfigSchema,
  StorageURISchema,
  StsAuthRequestSchema,
  TaskCreationSchema,
  TaskInfoSchema,
  UnderlyingObjectPropertiesSchema,
  UploadPartSchema,
  UploadToSchema,
  UserCreationSchema,
  UserListSchema,
  UserSchema,
  VersionConfigSchema,
} from './components'

export const contract = {
  postSetupCommPrefs: oc
    .route({
      method: 'POST',
      path: '/setup_comm_prefs',
      tags: ['internal'],
      summary: 'setup communications preferences',
      successDescription: 'communication preferences saved successfully',
    })
    .input(CommPrefsInputSchema),
  getSetupLakefs: oc
    .route({
      method: 'GET',
      path: '/setup_lakefs',
      tags: ['internal'],
      summary: 'check if the lakeFS installation is already set up',
      successDescription: 'lakeFS setup state',
    })
    .output(SetupStateSchema),
  postSetupLakefs: oc
    .route({
      method: 'POST',
      path: '/setup_lakefs',
      tags: ['internal'],
      summary: 'setup lakeFS and create a first user',
      successDescription: 'user created successfully',
    })
    .input(SetupSchema)
    .output(CredentialsWithSecretSchema),
  getUser: oc
    .route({
      method: 'GET',
      path: '/user',
      tags: ['auth'],
      summary: 'get current user',
      successDescription: 'user',
    })
    .output(CurrentUserSchema),
  postAuthLogin: oc
    .route({
      method: 'POST',
      path: '/auth/login',
      tags: ['auth'],
      summary: 'perform a login',
      successDescription: 'successful login',
    })
    .input(LoginInformationSchema)
    .output(AuthenticationTokenSchema),
  postAuthExternalPrincipalLogin: oc
    .route({
      method: 'POST',
      path: '/auth/external/principal/login',
      tags: ['external', 'experimental', 'auth'],
      summary: 'perform a login using an external authenticator',
      successDescription: 'successful external login',
    })
    .input(ExternalLoginInformationSchema)
    .output(AuthenticationTokenSchema),
  postStsLogin: oc
    .route({
      method: 'POST',
      path: '/sts/login',
      tags: ['experimental'],
      summary: 'perform a login with STS',
      successDescription: 'successful STS login',
    })
    .input(StsAuthRequestSchema)
    .output(AuthenticationTokenSchema),
  getAuthUsers: oc
    .route({
      method: 'GET',
      path: '/auth/users',
      tags: ['auth'],
      summary: 'list users',
      successDescription: 'user list',
    })
    .input(
      z.object({
        prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    )
    .output(UserListSchema),
  postAuthUsers: oc
    .route({
      method: 'POST',
      path: '/auth/users',
      tags: ['auth'],
      summary: 'create user',
      successStatus: 201,
      successDescription: 'user',
    })
    .input(UserCreationSchema)
    .output(UserSchema),
  getAuthUsersUserId: oc
    .route({
      method: 'GET',
      path: '/auth/users/{userId}',
      tags: ['auth'],
      summary: 'get user',
      successDescription: 'user',
    })
    .input(z.object({ userId: z.string() }))
    .output(UserSchema),
  deleteAuthUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/auth/users/{userId}',
      tags: ['auth'],
      summary: 'delete user',
      successStatus: 204,
      successDescription: 'user deleted successfully',
    })
    .input(z.object({ userId: z.string() })),
  getAuthGroups: oc
    .route({
      method: 'GET',
      path: '/auth/groups',
      tags: ['auth'],
      summary: 'list groups',
      successDescription: 'group list',
    })
    .input(
      z.object({
        prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    )
    .output(GroupListSchema),
  postAuthGroups: oc
    .route({
      method: 'POST',
      path: '/auth/groups',
      tags: ['auth'],
      summary: 'create group',
      successStatus: 201,
      successDescription: 'group',
    })
    .input(GroupCreationSchema)
    .output(GroupSchema),
  getAuthGroupsGroupId: oc
    .route({
      method: 'GET',
      path: '/auth/groups/{groupId}',
      tags: ['auth'],
      summary: 'get group',
      successDescription: 'group',
    })
    .input(z.object({ groupId: z.string() }))
    .output(GroupSchema),
  deleteAuthGroupsGroupId: oc
    .route({
      method: 'DELETE',
      path: '/auth/groups/{groupId}',
      tags: ['auth'],
      summary: 'delete group',
      successStatus: 204,
      successDescription: 'group deleted successfully',
    })
    .input(z.object({ groupId: z.string() })),
  getAuthPolicies: oc
    .route({
      method: 'GET',
      path: '/auth/policies',
      tags: ['auth'],
      summary: 'list policies',
      successDescription: 'policy list',
    })
    .input(
      z.object({
        prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    )
    .output(PolicyListSchema),
  postAuthPolicies: oc
    .route({
      method: 'POST',
      path: '/auth/policies',
      tags: ['auth'],
      summary: 'create policy',
      successStatus: 201,
      successDescription: 'policy',
    })
    .input(PolicySchema)
    .output(PolicySchema),
  getAuthPoliciesPolicyId: oc
    .route({
      method: 'GET',
      path: '/auth/policies/{policyId}',
      tags: ['auth'],
      summary: 'get policy',
      successDescription: 'policy',
    })
    .input(z.object({ policyId: z.string() }))
    .output(PolicySchema),
  putAuthPoliciesPolicyId: oc
    .route({
      method: 'PUT',
      path: '/auth/policies/{policyId}',
      tags: ['auth'],
      summary: 'update policy',
      successDescription: 'policy',
    })
    .input(
      z.object({
        policyId: z.string(),
        id: z.string(),
        creation_date: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix Epoch in seconds' })
          .exactOptional(),
        statement: z.array(StatementSchema).min(1),
      }),
    )
    .output(PolicySchema),
  deleteAuthPoliciesPolicyId: oc
    .route({
      method: 'DELETE',
      path: '/auth/policies/{policyId}',
      tags: ['auth'],
      summary: 'delete policy',
      successStatus: 204,
      successDescription: 'policy deleted successfully',
    })
    .input(z.object({ policyId: z.string() })),
  getAuthGroupsGroupIdMembers: oc
    .route({
      method: 'GET',
      path: '/auth/groups/{groupId}/members',
      tags: ['auth'],
      summary: 'list group members',
      successDescription: 'group member list',
    })
    .input(
      z.object({
        groupId: z.string(),
        prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    )
    .output(UserListSchema),
  putAuthGroupsGroupIdMembersUserId: oc
    .route({
      method: 'PUT',
      path: '/auth/groups/{groupId}/members/{userId}',
      tags: ['auth'],
      summary: 'add group membership',
      successStatus: 201,
      successDescription: 'membership added successfully',
    })
    .input(z.object({ groupId: z.string(), userId: z.string() })),
  deleteAuthGroupsGroupIdMembersUserId: oc
    .route({
      method: 'DELETE',
      path: '/auth/groups/{groupId}/members/{userId}',
      tags: ['auth'],
      summary: 'delete group membership',
      successStatus: 204,
      successDescription: 'membership deleted successfully',
    })
    .input(z.object({ groupId: z.string(), userId: z.string() })),
  getAuthUsersUserIdCredentials: oc
    .route({
      method: 'GET',
      path: '/auth/users/{userId}/credentials',
      tags: ['auth'],
      summary: 'list user credentials',
      successDescription: 'credential list',
    })
    .input(
      z.object({
        userId: z.string(),
        prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    )
    .output(CredentialsListSchema),
  postAuthUsersUserIdCredentials: oc
    .route({
      method: 'POST',
      path: '/auth/users/{userId}/credentials',
      tags: ['auth'],
      summary: 'create credentials',
      successStatus: 201,
      successDescription: 'credentials',
    })
    .input(z.object({ userId: z.string() }))
    .output(CredentialsWithSecretSchema),
  getAuthUsersUserIdCredentialsAccessKeyId: oc
    .route({
      method: 'GET',
      path: '/auth/users/{userId}/credentials/{accessKeyId}',
      tags: ['auth'],
      summary: 'get credentials',
      successDescription: 'credentials',
    })
    .input(z.object({ userId: z.string(), accessKeyId: z.string() }))
    .output(CredentialsSchema),
  deleteAuthUsersUserIdCredentialsAccessKeyId: oc
    .route({
      method: 'DELETE',
      path: '/auth/users/{userId}/credentials/{accessKeyId}',
      tags: ['auth'],
      summary: 'delete credentials',
      successStatus: 204,
      successDescription: 'credentials deleted successfully',
    })
    .input(z.object({ userId: z.string(), accessKeyId: z.string() })),
  getAuthUsersUserIdGroups: oc
    .route({
      method: 'GET',
      path: '/auth/users/{userId}/groups',
      tags: ['auth'],
      summary: 'list user groups',
      successDescription: 'group list',
    })
    .input(
      z.object({
        userId: z.string(),
        prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    )
    .output(GroupListSchema),
  getAuthUsersUserIdPolicies: oc
    .route({
      method: 'GET',
      path: '/auth/users/{userId}/policies',
      tags: ['auth'],
      summary: 'list user policies',
      successDescription: 'policy list',
    })
    .input(
      z.object({
        userId: z.string(),
        prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
        effective: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(PolicyListSchema),
  putAuthUsersUserIdPoliciesPolicyId: oc
    .route({
      method: 'PUT',
      path: '/auth/users/{userId}/policies/{policyId}',
      tags: ['auth'],
      summary: 'attach policy to user',
      successStatus: 201,
      successDescription: 'policy attached successfully',
    })
    .input(z.object({ userId: z.string(), policyId: z.string() })),
  deleteAuthUsersUserIdPoliciesPolicyId: oc
    .route({
      method: 'DELETE',
      path: '/auth/users/{userId}/policies/{policyId}',
      tags: ['auth'],
      summary: 'detach policy from user',
      successStatus: 204,
      successDescription: 'policy detached successfully',
    })
    .input(z.object({ userId: z.string(), policyId: z.string() })),
  postAuthUsersUserIdExternalPrincipals: oc
    .route({
      method: 'POST',
      path: '/auth/users/{userId}/external/principals',
      tags: ['auth', 'external', 'experimental'],
      summary: 'attach external principal to user',
      successStatus: 201,
      successDescription: 'external principal attached successfully',
    })
    .input(
      z.object({
        userId: z.string(),
        principalId: z.string(),
        settings: z.object({}).exactOptional(),
      }),
    ),
  deleteAuthUsersUserIdExternalPrincipals: oc
    .route({
      method: 'DELETE',
      path: '/auth/users/{userId}/external/principals',
      tags: ['auth', 'external', 'experimental'],
      summary: 'delete external principal from user',
      successStatus: 204,
      successDescription: 'external principal detached successfully',
    })
    .input(z.object({ userId: z.string(), principalId: z.string() })),
  getAuthUsersUserIdExternalPrincipalsLs: oc
    .route({
      method: 'GET',
      path: '/auth/users/{userId}/external/principals/ls',
      tags: ['auth', 'external', 'experimental'],
      summary: 'list user external policies attached to a user',
      successDescription: 'external principals list',
    })
    .input(
      z.object({
        userId: z.string(),
        prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    )
    .output(ExternalPrincipalListSchema),
  getAuthExternalPrincipals: oc
    .route({
      method: 'GET',
      path: '/auth/external/principals',
      tags: ['auth', 'external', 'experimental'],
      summary: 'describe external principal by id',
      successDescription: 'external principal',
    })
    .input(z.object({ principalId: z.string() }))
    .output(ExternalPrincipalSchema),
  getAuthGroupsGroupIdPolicies: oc
    .route({
      method: 'GET',
      path: '/auth/groups/{groupId}/policies',
      tags: ['auth'],
      summary: 'list group policies',
      successDescription: 'policy list',
    })
    .input(
      z.object({
        groupId: z.string(),
        prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    )
    .output(PolicyListSchema),
  putAuthGroupsGroupIdPoliciesPolicyId: oc
    .route({
      method: 'PUT',
      path: '/auth/groups/{groupId}/policies/{policyId}',
      tags: ['auth'],
      summary: 'attach policy to group',
      successStatus: 201,
      successDescription: 'policy attached successfully',
    })
    .input(z.object({ groupId: z.string(), policyId: z.string() })),
  deleteAuthGroupsGroupIdPoliciesPolicyId: oc
    .route({
      method: 'DELETE',
      path: '/auth/groups/{groupId}/policies/{policyId}',
      tags: ['auth'],
      summary: 'detach policy from group',
      successStatus: 204,
      successDescription: 'policy detached successfully',
    })
    .input(z.object({ groupId: z.string(), policyId: z.string() })),
  getRepositories: oc
    .route({
      method: 'GET',
      path: '/repositories',
      tags: ['repositories'],
      summary: 'list repositories',
      successDescription: 'repository list',
    })
    .input(
      z.object({
        prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
        search: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      }),
    )
    .output(RepositoryListSchema),
  postRepositories: oc
    .route({
      method: 'POST',
      path: '/repositories',
      tags: ['repositories'],
      summary: 'create repository',
      successStatus: 201,
      successDescription: 'repository',
    })
    .input(
      z.object({
        bare: z.stringbool().default(false).exactOptional(),
        name: z.string().regex(/^[a-z0-9][a-z0-9-]{2,62}$/),
        storage_id: z
          .string()
          .meta({ description: 'Unique identifier of the underlying data store. *EXPERIMENTAL*' })
          .exactOptional(),
        storage_namespace: z
          .string()
          .regex(/^(s3|gs|https?|mem|local|transient):\/\/.*$/)
          .meta({
            description:
              'Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")',
            examples: ['s3://example-bucket/'],
          }),
        default_branch: z
          .string()
          .meta({ examples: ['main'] })
          .exactOptional(),
        sample_data: z
          .boolean()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
        read_only: z
          .boolean()
          .default(false)
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .output(RepositorySchema),
  getRepositoriesRepository: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}',
      tags: ['repositories'],
      summary: 'get repository',
      successDescription: 'repository',
    })
    .input(z.object({ repository: z.string() }))
    .output(RepositorySchema),
  deleteRepositoriesRepository: oc
    .route({
      method: 'DELETE',
      path: '/repositories/{repository}',
      tags: ['repositories'],
      summary: 'delete repository',
      successStatus: 204,
      successDescription: 'repository deleted successfully',
    })
    .input(
      z.object({ repository: z.string(), force: z.stringbool().default(false).exactOptional() }),
    ),
  getRepositoriesRepositoryMetadata: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/metadata',
      tags: ['repositories'],
      summary: 'get repository metadata',
      successDescription: 'repository metadata',
    })
    .input(z.object({ repository: z.string() }))
    .output(RepositoryMetadataSchema),
  postRepositoriesRepositoryMetadata: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/metadata',
      tags: ['internal'],
      summary: 'set repository metadata',
      description:
        'Set repository metadata. This will only add or update the provided keys, and will not remove any existing keys.\n',
      successStatus: 204,
      successDescription: 'repository metadata set successfully',
    })
    .input(z.object({ repository: z.string(), metadata: z.record(z.string(), z.string()) })),
  deleteRepositoriesRepositoryMetadata: oc
    .route({
      method: 'DELETE',
      path: '/repositories/{repository}/metadata',
      tags: ['internal'],
      summary: 'delete repository metadata',
      description: "Delete specified keys from the repository's metadata.\n",
      successStatus: 204,
      successDescription: 'repository metadata keys deleted successfully',
    })
    .input(
      z.object({
        repository: z.string(),
        keys: z.array(z.string().meta({ description: 'metadata key' })),
      }),
    ),
  getRepositoriesRepositorySettingsGcRules: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/settings/gc_rules',
      tags: ['repositories'],
      summary: 'get repository GC rules',
      successDescription: 'repository GC rules',
    })
    .input(z.object({ repository: z.string() }))
    .output(GarbageCollectionRulesSchema),
  putRepositoriesRepositorySettingsGcRules: oc
    .route({
      method: 'PUT',
      path: '/repositories/{repository}/settings/gc_rules',
      tags: ['repositories'],
      successStatus: 204,
      successDescription: 'set garbage collection rules successfully',
    })
    .input(
      z.object({
        repository: z.string(),
        default_retention_days: z.int(),
        branches: z.array(GarbageCollectionRuleSchema),
      }),
    ),
  deleteRepositoriesRepositorySettingsGcRules: oc
    .route({
      method: 'DELETE',
      path: '/repositories/{repository}/settings/gc_rules',
      tags: ['repositories'],
      successStatus: 204,
      successDescription: 'deleted garbage collection rules successfully',
    })
    .input(z.object({ repository: z.string() })),
  getRepositoriesRepositorySettingsBranchProtection: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/settings/branch_protection',
      tags: ['repositories'],
      summary: 'get branch protection rules',
      successDescription: 'branch protection rules',
    })
    .input(z.object({ repository: z.string() }))
    .output(z.array(BranchProtectionRuleSchema)),
  putRepositoriesRepositorySettingsBranchProtection: oc
    .route({
      method: 'PUT',
      path: '/repositories/{repository}/settings/branch_protection',
      tags: ['repositories'],
      successStatus: 204,
      successDescription: 'branch protection rule created successfully',
    })
    .input(z.object({ repository: z.string() })),
  putRepositoriesRepositoryRefsDump: oc
    .route({
      method: 'PUT',
      path: '/repositories/{repository}/refs/dump',
      tags: ['internal'],
      summary:
        'Dump repository refs (tags, commits, branches) to object store\nDeprecated: a new API will introduce long running operations\n',
      successStatus: 201,
      successDescription: 'refs dump',
    })
    .input(z.object({ repository: z.string() }))
    .output(RefsDumpSchema),
  putRepositoriesRepositoryRefsRestore: oc
    .route({
      method: 'PUT',
      path: '/repositories/{repository}/refs/restore',
      tags: ['internal'],
      summary:
        'Restore repository refs (tags, commits, branches) from object store.\nDeprecated: a new API will introduce long running operations\n',
      successDescription: 'refs successfully loaded',
    })
    .input(
      z.object({
        repository: z.string(),
        commits_meta_range_id: z.string(),
        tags_meta_range_id: z.string(),
        branches_meta_range_id: z.string(),
        force: z.boolean().default(false).exactOptional(),
      }),
    ),
  getRepositoriesRepositoryDump: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/dump',
      tags: ['repositories'],
      summary: 'Status of a repository dump task',
      successDescription: 'dump task status',
    })
    .input(z.object({ repository: z.string(), task_id: z.string() }))
    .output(RepositoryDumpStatusSchema),
  postRepositoriesRepositoryDump: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/dump',
      tags: ['repositories'],
      summary:
        'Backup the repository metadata (tags, commits, branches) and save the backup to the object store.',
      successStatus: 202,
      successDescription: 'dump task information',
    })
    .input(z.object({ repository: z.string() }))
    .output(TaskInfoSchema),
  getRepositoriesRepositoryRestore: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/restore',
      tags: ['repositories'],
      summary: 'Status of a restore request',
      successDescription: 'restore task status',
    })
    .input(z.object({ repository: z.string(), task_id: z.string() }))
    .output(RepositoryRestoreStatusSchema),
  postRepositoriesRepositoryRestore: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/restore',
      tags: ['repositories'],
      summary: 'Restore repository from a dump in the object store',
      successStatus: 202,
      successDescription: 'restore task created',
    })
    .input(
      z.object({
        repository: z.string(),
        commits_meta_range_id: z.string(),
        tags_meta_range_id: z.string(),
        branches_meta_range_id: z.string(),
        force: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TaskInfoSchema),
  getRepositoriesRepositoryTags: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/tags',
      tags: ['tags'],
      summary: 'list tags',
      successDescription: 'tag list',
    })
    .input(
      z.object({
        repository: z.string(),
        prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    )
    .output(RefListSchema),
  postRepositoriesRepositoryTags: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/tags',
      tags: ['tags'],
      summary: 'create tag',
      successStatus: 201,
      successDescription: 'tag',
    })
    .input(
      z.object({
        repository: z.string(),
        id: z.string().meta({ description: 'ID of tag to create' }),
        ref: z.string().meta({ description: 'the commit to tag' }),
        force: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(RefSchema),
  getRepositoriesRepositoryTagsTag: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/tags/{tag}',
      tags: ['tags'],
      summary: 'get tag',
      successDescription: 'tag',
    })
    .input(z.object({ repository: z.string(), tag: z.string() }))
    .output(RefSchema),
  deleteRepositoriesRepositoryTagsTag: oc
    .route({
      method: 'DELETE',
      path: '/repositories/{repository}/tags/{tag}',
      tags: ['tags'],
      summary: 'delete tag',
      successStatus: 204,
      successDescription: 'tag deleted successfully',
    })
    .input(
      z.object({ repository: z.string(), tag: z.string(), force: z.stringbool().exactOptional() }),
    ),
  getRepositoriesRepositoryBranches: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/branches',
      tags: ['branches'],
      summary: 'list branches',
      successDescription: 'branch list',
    })
    .input(
      z.object({
        repository: z.string(),
        prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
        show_hidden: z
          .stringbool()
          .default(false)
          .meta({
            description: 'When set - list all branches including hidden branches. *EXPERIMENTAL*',
          })
          .exactOptional(),
      }),
    )
    .output(RefListSchema),
  postRepositoriesRepositoryBranches: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/branches',
      tags: ['branches'],
      summary: 'create branch',
      successStatus: 201,
      successDescription: 'reference',
    })
    .input(
      z.object({
        repository: z.string(),
        name: z.string(),
        source: z.string(),
        force: z.boolean().default(false).exactOptional(),
        hidden: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When set, branch will not show up when listing branches by default. *EXPERIMENTAL*',
          })
          .exactOptional(),
      }),
    ),
  getRepositoriesRepositoryRefsRefCommits: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/refs/{ref}/commits',
      tags: ['refs'],
      summary:
        'get commit log from ref. If both objects and prefixes are empty, return all commits.',
      successDescription: 'commit log',
    })
    .input(
      z.object({
        repository: z.string(),
        ref: z.string(),
        after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
        objects: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        prefixes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        limit: z.stringbool().exactOptional(),
        first_parent: z.stringbool().exactOptional(),
        since: z
          .preprocess((val) => (val === '' ? undefined : val), z.iso.datetime({ offset: true }))
          .exactOptional(),
        stop_at: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      }),
    )
    .output(CommitListSchema),
  postRepositoriesRepositoryBranchesBranchCommits: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/branches/{branch}/commits',
      tags: ['commits'],
      summary: 'create commit',
      successStatus: 201,
      successDescription: 'commit',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        source_metarange: z.string().exactOptional(),
        message: z.string(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
        date: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'set date to override creation date in the commit (Unix Epoch in seconds)',
          })
          .exactOptional(),
        allow_empty: z
          .boolean()
          .default(false)
          .meta({ description: 'sets whether a commit can contain no changes' })
          .exactOptional(),
        force: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(CommitSchema),
  postRepositoriesRepositoryCommits: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/commits',
      tags: ['internal'],
      summary: 'create commit record',
      successStatus: 204,
      successDescription: 'commit record created',
    })
    .input(
      z.object({
        repository: z.string(),
        commit_id: z.string().meta({ description: 'id of the commit record' }),
        version: z.int().min(0).max(1).meta({ description: 'version of the commit record' }),
        committer: z.string().meta({ description: 'committer of the commit record' }),
        message: z.string().meta({ description: 'message of the commit record' }),
        metarange_id: z.string().meta({ description: 'metarange_id of the commit record' }),
        creation_date: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix Epoch in seconds' }),
        parents: z.array(z.string()).meta({ description: 'parents of the commit record' }),
        metadata: z
          .record(z.string(), z.string())
          .meta({ description: 'metadata of the commit record' })
          .exactOptional(),
        generation: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'generation of the commit record' }),
        force: z.boolean().default(false).exactOptional(),
      }),
    ),
  getRepositoriesRepositoryBranchesBranch: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/branches/{branch}',
      tags: ['branches'],
      summary: 'get branch',
      successDescription: 'branch',
    })
    .input(z.object({ repository: z.string(), branch: z.string() }))
    .output(RefSchema),
  putRepositoriesRepositoryBranchesBranch: oc
    .route({
      method: 'PUT',
      path: '/repositories/{repository}/branches/{branch}',
      tags: ['branches'],
      summary: 'reset branch',
      successStatus: 204,
      successDescription: 'reset successful',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        type: z
          .enum(['object', 'common_prefix', 'reset'])
          .meta({ description: 'What to reset according to path.' }),
        path: z.string().exactOptional(),
        force: z.boolean().default(false).exactOptional(),
      }),
    ),
  deleteRepositoriesRepositoryBranchesBranch: oc
    .route({
      method: 'DELETE',
      path: '/repositories/{repository}/branches/{branch}',
      tags: ['branches'],
      summary: 'delete branch',
      successStatus: 204,
      successDescription: 'branch deleted successfully',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        force: z.stringbool().default(false).exactOptional(),
      }),
    ),
  putRepositoriesRepositoryBranchesBranchHardReset: oc
    .route({
      method: 'PUT',
      path: '/repositories/{repository}/branches/{branch}/hard_reset',
      tags: ['experimental'],
      summary: 'hard reset branch',
      description: 'Relocate branch to refer to ref.  Branch must not contain uncommitted data.',
      successStatus: 204,
      successDescription: 'reset successful',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        ref: z.string(),
        force: z.stringbool().default(false).exactOptional(),
      }),
    ),
  postRepositoriesRepositoryBranchesBranchRevert: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/branches/{branch}/revert',
      tags: ['branches'],
      summary: 'revert',
      successStatus: 204,
      successDescription: 'revert successful',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        ref: z.string().meta({ description: 'the commit to revert, given by a ref' }),
        commit_overrides: CommitOverridesSchema.exactOptional(),
        parent_number: z
          .int()
          .meta({
            description:
              'when reverting a merge commit, the parent number (starting from 1) relative to which to perform the revert.',
          }),
        force: z.boolean().default(false).exactOptional(),
        allow_empty: z
          .boolean()
          .default(false)
          .meta({ description: 'allow empty commit (revert without changes)' })
          .exactOptional(),
      }),
    ),
  postRepositoriesRepositoryBranchesBranchCherryPick: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/branches/{branch}/cherry-pick',
      tags: ['branches'],
      summary: 'Replay the changes from the given commit on the branch',
      successStatus: 201,
      successDescription: 'the cherry-pick commit',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        ref: z.string().meta({ description: 'the commit to cherry-pick, given by a ref' }),
        parent_number: z
          .int()
          .meta({
            description:
              'When cherry-picking a merge commit, the parent number (starting from 1) with which to perform the diff.\nThe default branch is parent 1.\n',
          })
          .exactOptional(),
        commit_overrides: CommitOverridesSchema.exactOptional(),
        force: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(CommitSchema),
  getRepositoriesRepositoryRefsSourceRefMergeDestinationBranch: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/refs/{sourceRef}/merge/{destinationBranch}',
      tags: ['refs'],
      summary: 'find the merge base for 2 references',
      successDescription: 'Found the merge base',
    })
    .input(
      z.object({ repository: z.string(), sourceRef: z.string(), destinationBranch: z.string() }),
    )
    .output(FindMergeBaseResultSchema),
  postRepositoriesRepositoryRefsSourceRefMergeDestinationBranch: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/refs/{sourceRef}/merge/{destinationBranch}',
      tags: ['refs'],
      summary: 'merge references',
      successDescription: 'merge completed',
    })
    .input(
      z.object({
        repository: z.string(),
        sourceRef: z.string(),
        destinationBranch: z.string(),
        message: z.string().exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
        strategy: z
          .string()
          .meta({
            description:
              "In case of a merge conflict, this option will force the merge process to automatically favor changes from the dest branch ('dest-wins') or from the source branch('source-wins'). In case no selection is made, the merge process will fail in case of a conflict",
          })
          .exactOptional(),
        force: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Allow merge into a read-only branch or into a branch with the same content',
          })
          .exactOptional(),
        allow_empty: z
          .boolean()
          .default(false)
          .meta({ description: 'Allow merge when the branches have the same content' })
          .exactOptional(),
        squash_merge: z
          .boolean()
          .default(false)
          .meta({
            description:
              "If set, set only the destination branch as a parent, which \"squashes\" the merge to\nappear as a single commit on the destination branch.  The source commit is no longer\na part of the merge commit; consider adding it to the 'metadata' or 'message'\nfields.  This behaves like a GitHub or GitLab \"squash merge\", or in Git terms 'git\nmerge --squash; git commit ...'.\n",
          })
          .exactOptional(),
      }),
    )
    .output(MergeResultSchema),
  getRepositoriesRepositoryBranchesBranchDiff: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/branches/{branch}/diff',
      tags: ['branches'],
      summary: 'diff branch',
      successDescription: 'diff of branch uncommitted changes',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
        prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        delimiter: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
      }),
    )
    .output(DiffListSchema),
  getRepositoriesRepositoryRefsLeftRefDiffRightRef: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/refs/{leftRef}/diff/{rightRef}',
      tags: ['refs'],
      summary: 'diff references',
      successDescription: 'diff between refs',
    })
    .input(
      z.object({
        repository: z.string(),
        leftRef: z.string(),
        rightRef: z.string(),
        after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
        prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        delimiter: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        type: z.enum(['two_dot', 'three_dot']).default('three_dot').exactOptional(),
        include_right_stats: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(DiffListSchema),
  getRepositoriesRepositoryCommitsCommitId: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/commits/{commitId}',
      tags: ['commits'],
      summary: 'get commit',
      successDescription: 'commit',
    })
    .input(z.object({ repository: z.string(), commitId: z.string() }))
    .output(CommitSchema),
  getRepositoriesRepositoryRefsRefObjects: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/refs/{ref}/objects',
      tags: ['objects'],
      summary: 'get object content',
      successDescription: 'object content',
    })
    .input(
      z.object({
        repository: z.string(),
        ref: z.string(),
        path: z.string(),
        presign: z.stringbool().exactOptional(),
      }),
    ),
  postRepositoriesRepositoryBranchesBranchStagingPmpu: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/branches/{branch}/staging/pmpu',
      tags: ['experimental'],
      summary: 'Initiate a multipart upload',
      description:
        'Initiates a multipart upload and returns an upload ID with presigned URLs for each part (optional).\nPart numbers starts with 1. Each part except the last one has minimum size depends on the underlying blockstore implementation.\nFor example working with S3 blockstore, minimum size is 5MB (excluding the last part).\n',
      successStatus: 201,
      successDescription: 'Presign multipart upload initiated',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        path: z.string(),
        parts: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(PresignMultipartUploadSchema),
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadId: oc
    .route({
      method: 'PUT',
      path: '/repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}',
      tags: ['experimental'],
      summary: 'Complete a presign multipart upload request',
      description: 'Completes a presign multipart upload by assembling the uploaded parts.',
      successDescription: 'Presign multipart upload completed',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        uploadId: z.string(),
        path: z.string(),
        physical_address: z.string(),
        parts: z
          .array(UploadPartSchema)
          .meta({
            description: 'List of uploaded parts, should be ordered by ascending part number',
          }),
        user_metadata: z.record(z.string(), z.string()).exactOptional(),
        content_type: z.string().meta({ description: 'Object media type' }).exactOptional(),
      }),
    )
    .output(ObjectStatsSchema),
  deleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadId: oc
    .route({
      method: 'DELETE',
      path: '/repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}',
      tags: ['experimental'],
      summary: 'Abort a presign multipart upload',
      description: 'Aborts a presign multipart upload.',
      successStatus: 204,
      successDescription: 'Presign multipart upload aborted',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        uploadId: z.string(),
        path: z.string(),
        physical_address: z.string(),
      }),
    ),
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumber: oc
    .route({
      method: 'PUT',
      path: '/repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}/parts/{partNumber}',
      tags: ['experimental'],
      description: 'Return a presigned URL to upload into a presigned multipart upload.',
      successDescription: 'presigned URL to use for upload',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        uploadId: z.string(),
        partNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10000),
        ),
        path: z.string(),
        physical_address: z
          .string()
          .meta({
            description:
              'The physical address (of the entire intended object) returned from\ncreatePresignMultipartUpload.\n',
          }),
      }),
    )
    .output(UploadToSchema),
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopy: oc
    .route({
      method: 'PUT',
      path: '/repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}/parts/{partNumber}/copy',
      tags: ['experimental'],
      description: 'Upload a part by copying part of another object.',
      successStatus: 204,
      successDescription: 'part copied',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        uploadId: z.string(),
        partNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10000),
        ),
        path: z.string(),
      }),
    ),
  getRepositoriesRepositoryBranchesBranchStagingBacking: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/branches/{branch}/staging/backing',
      tags: ['staging'],
      summary: 'generate an address to which the client can upload an object',
      successDescription: 'physical address for staging area',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        path: z.string(),
        presign: z.stringbool().exactOptional(),
      }),
    )
    .output(StagingLocationSchema),
  putRepositoriesRepositoryBranchesBranchStagingBacking: oc
    .route({
      method: 'PUT',
      path: '/repositories/{repository}/branches/{branch}/staging/backing',
      tags: ['staging'],
      summary: 'associate staging on this physical address with a path',
      description:
        "Link the physical address with the path in lakeFS, creating an uncommitted change.\nThe given address can be one generated by getPhysicalAddress, or an address outside the repository's storage namespace.\n",
      successDescription: 'object metadata',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        path: z.string(),
        staging: StagingLocationSchema,
        checksum: z
          .string()
          .meta({
            description: 'unique identifier of object content on backing store (typically ETag)',
          }),
        size_bytes: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user_metadata: z.record(z.string(), z.string()).exactOptional(),
        content_type: z.string().meta({ description: 'Object media type' }).exactOptional(),
        mtime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix Epoch in seconds.  May be ignored by server.' })
          .exactOptional(),
        force: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ObjectStatsSchema),
  getRepositoriesRepositoryBranchesBranchImport: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/branches/{branch}/import',
      tags: ['import'],
      summary: 'get import status',
      successDescription: 'import status',
    })
    .input(z.object({ repository: z.string(), branch: z.string(), id: z.string() }))
    .output(ImportStatusSchema),
  postRepositoriesRepositoryBranchesBranchImport: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/branches/{branch}/import',
      tags: ['import'],
      summary: 'import data from object store',
      successStatus: 202,
      successDescription: 'Import started',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        paths: z.array(ImportLocationSchema),
        commit: CommitCreationSchema,
        force: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ImportCreationResponseSchema),
  deleteRepositoriesRepositoryBranchesBranchImport: oc
    .route({
      method: 'DELETE',
      path: '/repositories/{repository}/branches/{branch}/import',
      tags: ['import'],
      summary: 'cancel ongoing import',
      successStatus: 204,
      successDescription: 'import canceled successfully',
    })
    .input(z.object({ repository: z.string(), branch: z.string(), id: z.string() })),
  getRepositoriesRepositoryBranchesBranchObjectsStageAllowed: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/branches/{branch}/objects/stage_allowed',
      tags: ['internal'],
      successStatus: 204,
      successDescription:
        'User has permissions to upload this object. This does not guarantee that the upload will be successful or even possible. It indicates only the permission at the time of calling this endpoint',
    })
    .input(z.object({ repository: z.string(), branch: z.string(), path: z.string() })),
  postRepositoriesRepositoryBranchesBranchObjects: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/branches/{branch}/objects',
      tags: ['objects'],
      successStatus: 201,
      successDescription: 'object metadata',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        path: z.string(),
        storageClass: z.string().exactOptional(),
        force: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(ObjectStatsSchema),
  putRepositoriesRepositoryBranchesBranchObjects: oc
    .route({
      method: 'PUT',
      path: '/repositories/{repository}/branches/{branch}/objects',
      tags: ['internal'],
      summary: "stage an object's metadata for the given branch",
      deprecated: true,
      successStatus: 201,
      successDescription: 'object metadata',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        path: z.string(),
        physical_address: z.string(),
        checksum: z.string(),
        size_bytes: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        mtime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix Epoch in seconds' })
          .exactOptional(),
        metadata: ObjectUserMetadataSchema.exactOptional(),
        content_type: z.string().meta({ description: 'Object media type' }).exactOptional(),
        force: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ObjectStatsSchema),
  deleteRepositoriesRepositoryBranchesBranchObjects: oc
    .route({
      method: 'DELETE',
      path: '/repositories/{repository}/branches/{branch}/objects',
      tags: ['objects'],
      summary: 'delete object. Missing objects will not return a NotFound error.',
      successStatus: 204,
      successDescription: 'object deleted successfully',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        path: z.string(),
        force: z.stringbool().default(false).exactOptional(),
        no_tombstone: z.stringbool().default(false).exactOptional(),
      }),
    ),
  postRepositoriesRepositoryBranchesBranchObjectsDelete: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/branches/{branch}/objects/delete',
      tags: ['objects'],
      summary: 'delete objects. Missing objects will not return a NotFound error.',
      successDescription: 'Delete objects response',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        force: z.stringbool().default(false).exactOptional(),
        no_tombstone: z.stringbool().default(false).exactOptional(),
        paths: z.array(z.string().meta({ description: 'Object path' })),
      }),
    )
    .output(ObjectErrorListSchema),
  postRepositoriesRepositoryBranchesBranchObjectsCopy: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/branches/{branch}/objects/copy',
      tags: ['objects'],
      summary: 'create a copy of an object',
      successStatus: 201,
      successDescription: 'Copy object response',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        dest_path: z.string(),
        src_path: z.string().meta({ description: 'path of the copied object relative to the ref' }),
        src_ref: z
          .string()
          .meta({ description: 'a reference, if empty uses the provided branch as ref' })
          .exactOptional(),
        force: z.boolean().default(false).exactOptional(),
        shallow: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Create a shallow copy of the object (without copying the actual data). At the moment shallow copy only works for same repository and branch. \nPlease note that shallow copied objects might be in contention with garbage collection and branch retention policies - use with caution.\n',
          })
          .exactOptional(),
      }),
    )
    .output(ObjectStatsSchema),
  getRepositoriesRepositoryRefsRefObjectsStat: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/refs/{ref}/objects/stat',
      tags: ['objects'],
      summary: 'get object metadata',
      successDescription: 'object metadata',
    })
    .input(
      z.object({
        repository: z.string(),
        ref: z.string(),
        path: z.string(),
        user_metadata: z.stringbool().default(true).exactOptional(),
        presign: z.stringbool().exactOptional(),
      }),
    )
    .output(ObjectStatsSchema),
  putRepositoriesRepositoryBranchesBranchObjectsStatUserMetadata: oc
    .route({
      method: 'PUT',
      path: '/repositories/{repository}/branches/{branch}/objects/stat/user_metadata',
      tags: ['objects', 'experimental'],
      summary: 'rewrite (all) object metadata',
      successStatus: 201,
      successDescription: 'User metadata updated',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        path: z.string(),
        set: ObjectUserMetadataSchema,
      }),
    ),
  getRepositoriesRepositoryRefsRefObjectsUnderlyingProperties: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/refs/{ref}/objects/underlyingProperties',
      tags: ['objects'],
      summary: 'get object properties on underlying storage',
      successDescription: 'object metadata on underlying storage',
    })
    .input(z.object({ repository: z.string(), ref: z.string(), path: z.string() }))
    .output(UnderlyingObjectPropertiesSchema),
  getRepositoriesRepositoryRefsRefObjectsLs: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/refs/{ref}/objects/ls',
      tags: ['objects'],
      summary: 'list objects under a given prefix',
      successDescription: 'object listing',
    })
    .input(
      z.object({
        repository: z.string(),
        ref: z.string(),
        user_metadata: z.stringbool().default(true).exactOptional(),
        presign: z.stringbool().exactOptional(),
        after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
        delimiter: z
          .preprocess((val) => (val === '' ? undefined : val), z.string())
          .exactOptional(),
        prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      }),
    )
    .output(ObjectStatsListSchema),
  postRepositoriesRepositoryRefsBranchSymlink: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/refs/{branch}/symlink',
      tags: ['internal'],
      summary: 'creates symlink files corresponding to the given directory',
      successStatus: 201,
      successDescription: 'location created',
    })
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        location: z.string().exactOptional(),
      }),
    )
    .output(StorageURISchema),
  getRepositoriesRepositoryActionsRuns: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/actions/runs',
      tags: ['actions'],
      summary: 'list runs',
      successDescription: 'list action runs',
    })
    .input(
      z.object({
        repository: z.string(),
        after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
        branch: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        commit: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      }),
    )
    .output(ActionRunListSchema),
  getRepositoriesRepositoryActionsRunsRunId: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/actions/runs/{run_id}',
      tags: ['actions'],
      summary: 'get a run',
      successDescription: 'action run result',
    })
    .input(z.object({ repository: z.string(), run_id: z.string() }))
    .output(ActionRunSchema),
  getRepositoriesRepositoryActionsRunsRunIdHooks: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/actions/runs/{run_id}/hooks',
      tags: ['actions'],
      summary: 'list run hooks',
      successDescription: 'list specific run hooks',
    })
    .input(
      z.object({
        repository: z.string(),
        run_id: z.string(),
        after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
      }),
    )
    .output(HookRunListSchema),
  getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutput: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/actions/runs/{run_id}/hooks/{hook_run_id}/output',
      tags: ['actions'],
      summary: 'get run hook output',
      successDescription: 'run hook output',
    })
    .input(z.object({ repository: z.string(), run_id: z.string(), hook_run_id: z.string() })),
  getRepositoriesRepositoryMetadataObjectTypeObjectId: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/metadata/object/{type}/{object_id}',
      tags: ['internal'],
      summary: 'return a lakeFS metadata object by ID',
      successDescription: 'object content',
    })
    .input(
      z.object({
        repository: z.string(),
        object_id: z.string(),
        type: z.enum(['range', 'meta_range']),
        presign: z.stringbool().exactOptional(),
      }),
    ),
  getRepositoriesRepositoryMetadataMetaRangeMetaRange: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/metadata/meta_range/{meta_range}',
      tags: ['metadata'],
      summary: 'return URI to a meta-range file',
      successDescription: 'meta-range URI',
    })
    .input(z.object({ repository: z.string(), meta_range: z.string() }))
    .output(StorageURISchema),
  getRepositoriesRepositoryMetadataRangeRange: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/metadata/range/{range}',
      tags: ['metadata'],
      summary: 'return URI to a range file',
      successDescription: 'range URI',
    })
    .input(z.object({ repository: z.string(), range: z.string() }))
    .output(StorageURISchema),
  getRepositoriesRepositoryGcRulesSetAllowed: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/gc/rules/set_allowed',
      tags: ['internal'],
      successStatus: 204,
      successDescription: 'User has permissions to set garbage collection rules on this repository',
    })
    .input(z.object({ repository: z.string() })),
  getRepositoriesRepositoryGcRules: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/gc/rules',
      tags: ['internal'],
      description: 'Deprecated; use getGCRules.',
      deprecated: true,
      successDescription: 'gc rule list',
    })
    .input(z.object({ repository: z.string() }))
    .output(GarbageCollectionRulesSchema),
  postRepositoriesRepositoryGcRules: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/gc/rules',
      tags: ['internal'],
      description: 'Deprecated; use setGCRules.',
      deprecated: true,
      successStatus: 204,
      successDescription: 'set garbage collection rules successfully',
    })
    .input(
      z.object({
        repository: z.string(),
        default_retention_days: z.int(),
        branches: z.array(GarbageCollectionRuleSchema),
      }),
    ),
  deleteRepositoriesRepositoryGcRules: oc
    .route({
      method: 'DELETE',
      path: '/repositories/{repository}/gc/rules',
      tags: ['internal'],
      description: 'Deprecated; use deleteGCRules.',
      deprecated: true,
      successStatus: 204,
      successDescription: 'deleted garbage collection rules successfully',
    })
    .input(z.object({ repository: z.string() })),
  postRepositoriesRepositoryGcPrepareCommits: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/gc/prepare_commits',
      tags: ['internal'],
      summary: 'save lists of active commits for garbage collection',
      successStatus: 201,
      successDescription: 'paths to commit dataset',
    })
    .input(z.object({ repository: z.string() }))
    .output(GarbageCollectionPrepareResponseSchema),
  postRepositoriesRepositoryGcPrepareCommitsAsync: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/gc/prepare_commits/async',
      tags: ['internal'],
      summary: 'prepare gc commits',
      successStatus: 202,
      successDescription: 'GC prepare task started',
    })
    .input(z.object({ repository: z.string() }))
    .output(TaskCreationSchema),
  getRepositoriesRepositoryGcPrepareCommitsStatus: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/gc/prepare_commits/status',
      tags: ['internal'],
      summary: 'get status of prepare gc commits operation',
      successDescription: 'prepare GC commits task status',
    })
    .input(z.object({ repository: z.string(), id: z.string() }))
    .output(PrepareGarbageCollectionCommitsStatusSchema),
  postRepositoriesRepositoryGcPrepareUncommited: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/gc/prepare_uncommited',
      tags: ['internal'],
      summary: 'save repository uncommitted metadata for garbage collection',
      successStatus: 201,
      successDescription: 'paths to commit dataset',
    })
    .input(z.object({ repository: z.string(), continuation_token: z.string().exactOptional() }))
    .output(PrepareGCUncommittedResponseSchema),
  getRepositoriesRepositoryBranchProtectionSetAllowed: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/branch_protection/set_allowed',
      tags: ['internal'],
      successStatus: 204,
      successDescription:
        'User has permissions to create a branch protection rule in this repository',
    })
    .input(z.object({ repository: z.string() })),
  getRepositoriesRepositoryBranchProtection: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/branch_protection',
      tags: ['internal'],
      summary: 'get branch protection rules',
      deprecated: true,
      successDescription: 'branch protection rules',
    })
    .input(z.object({ repository: z.string() }))
    .output(z.array(BranchProtectionRuleSchema)),
  postRepositoriesRepositoryBranchProtection: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/branch_protection',
      tags: ['internal'],
      deprecated: true,
      successStatus: 204,
      successDescription: 'branch protection rule created successfully',
    })
    .input(
      z.object({
        repository: z.string(),
        pattern: z
          .string()
          .min(1)
          .meta({
            description: 'fnmatch pattern for the branch name, supporting * and ? wildcards',
            examples: ['stable_*'],
          }),
      }),
    ),
  deleteRepositoriesRepositoryBranchProtection: oc
    .route({
      method: 'DELETE',
      path: '/repositories/{repository}/branch_protection',
      tags: ['internal'],
      deprecated: true,
      successStatus: 204,
      successDescription: 'branch protection rule deleted successfully',
    })
    .input(z.object({ repository: z.string(), pattern: z.string() })),
  getRepositoriesRepositoryPulls: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/pulls',
      tags: ['pulls', 'experimental'],
      summary: 'list pull requests',
      description:
        'Listed pull requests carry no description. Get a single pull request to read it.\n',
      successDescription: 'list of pull requests',
    })
    .input(
      z.object({
        repository: z.string(),
        prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1).max(1000),
          )
          .default(100)
          .exactOptional(),
        status: z
          .enum(['open', 'closed', 'all'])
          .default('all')
          .meta({ description: 'filter pull requests by status' })
          .exactOptional(),
      }),
    )
    .output(PullRequestsListSchema),
  postRepositoriesRepositoryPulls: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/pulls',
      tags: ['pulls', 'experimental'],
      summary: 'create pull request',
      successStatus: 201,
      successDescription: 'pull request created',
    })
    .input(
      z.object({
        repository: z.string(),
        title: z.string(),
        description: z.string().exactOptional(),
        source_branch: z.string(),
        destination_branch: z.string(),
      }),
    )
    .output(PullRequestCreationResponseSchema),
  getRepositoriesRepositoryPullsPullRequest: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/pulls/{pull_request}',
      tags: ['pulls', 'experimental'],
      summary: 'get pull request',
      successDescription: 'pull request',
    })
    .input(z.object({ repository: z.string(), pull_request: z.string() }))
    .output(PullRequestSchema),
  patchRepositoriesRepositoryPullsPullRequest: oc
    .route({
      method: 'PATCH',
      path: '/repositories/{repository}/pulls/{pull_request}',
      tags: ['pulls', 'experimental'],
      summary: 'update pull request',
      successDescription: 'pull request updated successfully',
    })
    .input(
      z.object({
        repository: z.string(),
        pull_request: z.string(),
        status: z.enum(['open', 'closed', 'merged']).exactOptional(),
        title: z.string().exactOptional(),
        description: z
          .string()
          .meta({ description: 'Absent when listing pull requests.' })
          .exactOptional(),
      }),
    ),
  putRepositoriesRepositoryPullsPullRequestMerge: oc
    .route({
      method: 'PUT',
      path: '/repositories/{repository}/pulls/{pull_request}/merge',
      tags: ['pulls', 'experimental'],
      summary: 'merge pull request',
      successDescription: 'merge completed',
    })
    .input(z.object({ repository: z.string(), pull_request: z.string() }))
    .output(MergeResultSchema),
  getHealthcheck: oc.route({
    method: 'GET',
    path: '/healthcheck',
    tags: ['healthCheck'],
    description: 'check that the API server is up and running',
    successStatus: 204,
    successDescription: 'NoContent',
  }),
  getConfig: oc
    .route({
      method: 'GET',
      path: '/config',
      tags: ['config'],
      description: 'retrieve lakeFS configuration',
      successDescription: 'lakeFS configuration',
    })
    .output(ConfigSchema),
  getConfigVersion: oc
    .route({
      method: 'GET',
      path: '/config/version',
      tags: ['internal'],
      description: 'get version of lakeFS server',
      deprecated: true,
      successDescription: 'lakeFS version',
    })
    .output(VersionConfigSchema),
  getConfigStorage: oc
    .route({
      method: 'GET',
      path: '/config/storage',
      tags: ['internal'],
      description: 'retrieve lakeFS storage configuration',
      deprecated: true,
      successDescription: 'lakeFS storage configuration',
    })
    .output(StorageConfigSchema),
  getConfigGarbageCollection: oc
    .route({
      method: 'GET',
      path: '/config/garbage-collection',
      tags: ['internal'],
      description: 'get information of gc settings',
      successDescription: 'lakeFS garbage collection config',
    })
    .output(GarbageCollectionConfigSchema),
  postStatistics: oc
    .route({
      method: 'POST',
      path: '/statistics',
      tags: ['internal'],
      summary: 'post stats events, this endpoint is meant for internal use only',
      successStatus: 204,
      successDescription: 'reported successfully',
    })
    .input(StatsEventsListSchema),
  getUsageReportSummary: oc
    .route({
      method: 'GET',
      path: '/usage-report/summary',
      tags: ['internal'],
      summary: 'get usage report summary',
      successDescription: 'Usage report',
    })
    .output(InstallationUsageReportSchema),
}
