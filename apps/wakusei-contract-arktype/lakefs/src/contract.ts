import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'prefix?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'after?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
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
    .input(type({ userId: type('string') }))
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
    .input(type({ userId: type('string') })),
  getAuthGroups: oc
    .route({
      method: 'GET',
      path: '/auth/groups',
      tags: ['auth'],
      summary: 'list groups',
      successDescription: 'group list',
    })
    .input(
      type({
        'prefix?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'after?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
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
    .input(type({ groupId: type('string') }))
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
    .input(type({ groupId: type('string') })),
  getAuthPolicies: oc
    .route({
      method: 'GET',
      path: '/auth/policies',
      tags: ['auth'],
      summary: 'list policies',
      successDescription: 'policy list',
    })
    .input(
      type({
        'prefix?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'after?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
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
    .input(type({ policyId: type('string') }))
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
      type({
        policyId: type('string'),
        id: type('string'),
        'creation_date?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix Epoch in seconds'),
        statement: type(type(StatementSchema).array()).and(type('unknown[] >= 1')),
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
    .input(type({ policyId: type('string') })),
  getAuthGroupsGroupIdMembers: oc
    .route({
      method: 'GET',
      path: '/auth/groups/{groupId}/members',
      tags: ['auth'],
      summary: 'list group members',
      successDescription: 'group member list',
    })
    .input(
      type({
        groupId: type('string'),
        'prefix?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'after?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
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
    .input(type({ groupId: type('string'), userId: type('string') })),
  deleteAuthGroupsGroupIdMembersUserId: oc
    .route({
      method: 'DELETE',
      path: '/auth/groups/{groupId}/members/{userId}',
      tags: ['auth'],
      summary: 'delete group membership',
      successStatus: 204,
      successDescription: 'membership deleted successfully',
    })
    .input(type({ groupId: type('string'), userId: type('string') })),
  getAuthUsersUserIdCredentials: oc
    .route({
      method: 'GET',
      path: '/auth/users/{userId}/credentials',
      tags: ['auth'],
      summary: 'list user credentials',
      successDescription: 'credential list',
    })
    .input(
      type({
        userId: type('string'),
        'prefix?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'after?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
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
    .input(type({ userId: type('string') }))
    .output(CredentialsWithSecretSchema),
  getAuthUsersUserIdCredentialsAccessKeyId: oc
    .route({
      method: 'GET',
      path: '/auth/users/{userId}/credentials/{accessKeyId}',
      tags: ['auth'],
      summary: 'get credentials',
      successDescription: 'credentials',
    })
    .input(type({ userId: type('string'), accessKeyId: type('string') }))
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
    .input(type({ userId: type('string'), accessKeyId: type('string') })),
  getAuthUsersUserIdGroups: oc
    .route({
      method: 'GET',
      path: '/auth/users/{userId}/groups',
      tags: ['auth'],
      summary: 'list user groups',
      successDescription: 'group list',
    })
    .input(
      type({
        userId: type('string'),
        'prefix?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'after?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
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
      type({
        userId: type('string'),
        'prefix?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'after?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
        'effective?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .input(type({ userId: type('string'), policyId: type('string') })),
  deleteAuthUsersUserIdPoliciesPolicyId: oc
    .route({
      method: 'DELETE',
      path: '/auth/users/{userId}/policies/{policyId}',
      tags: ['auth'],
      summary: 'detach policy from user',
      successStatus: 204,
      successDescription: 'policy detached successfully',
    })
    .input(type({ userId: type('string'), policyId: type('string') })),
  postAuthUsersUserIdExternalPrincipals: oc
    .route({
      method: 'POST',
      path: '/auth/users/{userId}/external/principals',
      tags: ['auth', 'external', 'experimental'],
      summary: 'attach external principal to user',
      successStatus: 201,
      successDescription: 'external principal attached successfully',
    })
    .input(type({ userId: type('string'), principalId: type('string'), 'settings?': type({}) })),
  deleteAuthUsersUserIdExternalPrincipals: oc
    .route({
      method: 'DELETE',
      path: '/auth/users/{userId}/external/principals',
      tags: ['auth', 'external', 'experimental'],
      summary: 'delete external principal from user',
      successStatus: 204,
      successDescription: 'external principal detached successfully',
    })
    .input(type({ userId: type('string'), principalId: type('string') })),
  getAuthUsersUserIdExternalPrincipalsLs: oc
    .route({
      method: 'GET',
      path: '/auth/users/{userId}/external/principals/ls',
      tags: ['auth', 'external', 'experimental'],
      summary: 'list user external policies attached to a user',
      successDescription: 'external principals list',
    })
    .input(
      type({
        userId: type('string'),
        'prefix?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'after?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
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
    .input(type({ principalId: type('string') }))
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
      type({
        groupId: type('string'),
        'prefix?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'after?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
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
    .input(type({ groupId: type('string'), policyId: type('string') })),
  deleteAuthGroupsGroupIdPoliciesPolicyId: oc
    .route({
      method: 'DELETE',
      path: '/auth/groups/{groupId}/policies/{policyId}',
      tags: ['auth'],
      summary: 'detach policy from group',
      successStatus: 204,
      successDescription: 'policy detached successfully',
    })
    .input(type({ groupId: type('string'), policyId: type('string') })),
  getRepositories: oc
    .route({
      method: 'GET',
      path: '/repositories',
      tags: ['repositories'],
      summary: 'list repositories',
      successDescription: 'repository list',
    })
    .input(
      type({
        'prefix?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'after?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
        'search?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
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
      type({
        'bare?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        name: type('string').and(/^[a-z0-9][a-z0-9-]{2,62}$/),
        'storage_id?': type('string').describe(
          'Unique identifier of the underlying data store. *EXPERIMENTAL*',
        ),
        storage_namespace: type('string')
          .and(/^(s3|gs|https?|mem|local|transient):\/\/.*$/)
          .describe(
            'Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")',
          ),
        'default_branch?': type('string'),
        'sample_data?': type('boolean'),
        'read_only?': type('boolean'),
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
    .input(type({ repository: type('string') }))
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
      type({
        repository: type('string'),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getRepositoriesRepositoryMetadata: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/metadata',
      tags: ['repositories'],
      summary: 'get repository metadata',
      successDescription: 'repository metadata',
    })
    .input(type({ repository: type('string') }))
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
    .input(type({ repository: type('string'), metadata: type({ '[string]': 'string' }) })),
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
      type({
        repository: type('string'),
        keys: type(type('string').describe('metadata key')).array(),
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
    .input(type({ repository: type('string') }))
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
      type({
        repository: type('string'),
        default_retention_days: type('number.integer'),
        branches: type(GarbageCollectionRuleSchema).array(),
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
    .input(type({ repository: type('string') })),
  getRepositoriesRepositorySettingsBranchProtection: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/settings/branch_protection',
      tags: ['repositories'],
      summary: 'get branch protection rules',
      successDescription: 'branch protection rules',
    })
    .input(type({ repository: type('string') }))
    .output(type(BranchProtectionRuleSchema).array()),
  putRepositoriesRepositorySettingsBranchProtection: oc
    .route({
      method: 'PUT',
      path: '/repositories/{repository}/settings/branch_protection',
      tags: ['repositories'],
      successStatus: 204,
      successDescription: 'branch protection rule created successfully',
    })
    .input(type({ repository: type('string') })),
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
    .input(type({ repository: type('string') }))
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
      type({
        repository: type('string'),
        commits_meta_range_id: type('string'),
        tags_meta_range_id: type('string'),
        branches_meta_range_id: type('string'),
        'force?': type('boolean'),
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
    .input(type({ repository: type('string'), task_id: type('string') }))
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
    .input(type({ repository: type('string') }))
    .output(TaskInfoSchema),
  getRepositoriesRepositoryRestore: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/restore',
      tags: ['repositories'],
      summary: 'Status of a restore request',
      successDescription: 'restore task status',
    })
    .input(type({ repository: type('string'), task_id: type('string') }))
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
      type({
        repository: type('string'),
        commits_meta_range_id: type('string'),
        tags_meta_range_id: type('string'),
        branches_meta_range_id: type('string'),
        'force?': type('boolean'),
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
      type({
        repository: type('string'),
        'prefix?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'after?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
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
      type({
        repository: type('string'),
        id: type('string').describe('ID of tag to create'),
        ref: type('string').describe('the commit to tag'),
        'force?': type('boolean'),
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
    .input(type({ repository: type('string'), tag: type('string') }))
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
      type({
        repository: type('string'),
        tag: type('string'),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
      type({
        repository: type('string'),
        'prefix?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'after?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
        'show_hidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('When set - list all branches including hidden branches. *EXPERIMENTAL*'),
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
      type({
        repository: type('string'),
        name: type('string'),
        source: type('string'),
        'force?': type('boolean'),
        'hidden?': type('boolean').describe(
          'When set, branch will not show up when listing branches by default. *EXPERIMENTAL*',
        ),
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
      type({
        repository: type('string'),
        ref: type('string'),
        'after?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
        'objects?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'prefixes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'first_parent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'since?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        'stop_at?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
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
      type({
        repository: type('string'),
        branch: type('string'),
        'source_metarange?': type('string'),
        message: type('string'),
        'metadata?': type({ '[string]': 'string' }),
        'date?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('set date to override creation date in the commit (Unix Epoch in seconds)'),
        'allow_empty?': type('boolean').describe('sets whether a commit can contain no changes'),
        'force?': type('boolean'),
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
      type({
        repository: type('string'),
        commit_id: type('string').describe('id of the commit record'),
        version: type('number.integer >= 0 & number.integer <= 1').describe(
          'version of the commit record',
        ),
        committer: type('string').describe('committer of the commit record'),
        message: type('string').describe('message of the commit record'),
        metarange_id: type('string').describe('metarange_id of the commit record'),
        creation_date: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix Epoch in seconds'),
        parents: type('string[]').describe('parents of the commit record'),
        'metadata?': type({ '[string]': 'string' }).describe('metadata of the commit record'),
        generation: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('generation of the commit record'),
        'force?': type('boolean'),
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
    .input(type({ repository: type('string'), branch: type('string') }))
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
      type({
        repository: type('string'),
        branch: type('string'),
        type: type("'object' | 'common_prefix' | 'reset'").describe(
          'What to reset according to path.',
        ),
        'path?': type('string'),
        'force?': type('boolean'),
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
      type({
        repository: type('string'),
        branch: type('string'),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        repository: type('string'),
        branch: type('string'),
        ref: type('string'),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        repository: type('string'),
        branch: type('string'),
        ref: type('string').describe('the commit to revert, given by a ref'),
        'commit_overrides?': CommitOverridesSchema,
        parent_number: type('number.integer').describe(
          'when reverting a merge commit, the parent number (starting from 1) relative to which to perform the revert.',
        ),
        'force?': type('boolean'),
        'allow_empty?': type('boolean').describe('allow empty commit (revert without changes)'),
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
      type({
        repository: type('string'),
        branch: type('string'),
        ref: type('string').describe('the commit to cherry-pick, given by a ref'),
        'parent_number?': type('number.integer').describe(
          'When cherry-picking a merge commit, the parent number (starting from 1) with which to perform the diff.\nThe default branch is parent 1.\n',
        ),
        'commit_overrides?': CommitOverridesSchema,
        'force?': type('boolean'),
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
      type({
        repository: type('string'),
        sourceRef: type('string'),
        destinationBranch: type('string'),
      }),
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
      type({
        repository: type('string'),
        sourceRef: type('string'),
        destinationBranch: type('string'),
        'message?': type('string'),
        'metadata?': type({ '[string]': 'string' }),
        'strategy?': type('string').describe(
          "In case of a merge conflict, this option will force the merge process to automatically favor changes from the dest branch ('dest-wins') or from the source branch('source-wins'). In case no selection is made, the merge process will fail in case of a conflict",
        ),
        'force?': type('boolean').describe(
          'Allow merge into a read-only branch or into a branch with the same content',
        ),
        'allow_empty?': type('boolean').describe(
          'Allow merge when the branches have the same content',
        ),
        'squash_merge?': type('boolean').describe(
          "If set, set only the destination branch as a parent, which \"squashes\" the merge to\nappear as a single commit on the destination branch.  The source commit is no longer\na part of the merge commit; consider adding it to the 'metadata' or 'message'\nfields.  This behaves like a GitHub or GitLab \"squash merge\", or in Git terms 'git\nmerge --squash; git commit ...'.\n",
        ),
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
      type({
        repository: type('string'),
        branch: type('string'),
        'after?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
        'prefix?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'delimiter?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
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
      type({
        repository: type('string'),
        leftRef: type('string'),
        rightRef: type('string'),
        'after?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
        'prefix?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'delimiter?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'type?': type("'two_dot' | 'three_dot'"),
        'include_right_stats?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .input(type({ repository: type('string'), commitId: type('string') }))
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
      type({
        repository: type('string'),
        ref: type('string'),
        path: type('string'),
        'presign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        repository: type('string'),
        branch: type('string'),
        path: type('string'),
        'parts?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        repository: type('string'),
        branch: type('string'),
        uploadId: type('string'),
        path: type('string'),
        physical_address: type('string'),
        parts: type(UploadPartSchema)
          .array()
          .describe('List of uploaded parts, should be ordered by ascending part number'),
        'user_metadata?': type({ '[string]': 'string' }),
        'content_type?': type('string').describe('Object media type'),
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
      type({
        repository: type('string'),
        branch: type('string'),
        uploadId: type('string'),
        path: type('string'),
        physical_address: type('string'),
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
      type({
        repository: type('string'),
        branch: type('string'),
        uploadId: type('string'),
        partNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        path: type('string'),
        physical_address: type('string').describe(
          'The physical address (of the entire intended object) returned from\ncreatePresignMultipartUpload.\n',
        ),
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
      type({
        repository: type('string'),
        branch: type('string'),
        uploadId: type('string'),
        partNumber: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        path: type('string'),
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
      type({
        repository: type('string'),
        branch: type('string'),
        path: type('string'),
        'presign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        repository: type('string'),
        branch: type('string'),
        path: type('string'),
        staging: StagingLocationSchema,
        checksum: type('string').describe(
          'unique identifier of object content on backing store (typically ETag)',
        ),
        size_bytes: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'user_metadata?': type({ '[string]': 'string' }),
        'content_type?': type('string').describe('Object media type'),
        'mtime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix Epoch in seconds.  May be ignored by server.'),
        'force?': type('boolean'),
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
    .input(type({ repository: type('string'), branch: type('string'), id: type('string') }))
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
      type({
        repository: type('string'),
        branch: type('string'),
        paths: type(ImportLocationSchema).array(),
        commit: CommitCreationSchema,
        'force?': type('boolean'),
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
    .input(type({ repository: type('string'), branch: type('string'), id: type('string') })),
  getRepositoriesRepositoryBranchesBranchObjectsStageAllowed: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/branches/{branch}/objects/stage_allowed',
      tags: ['internal'],
      successStatus: 204,
      successDescription:
        'User has permissions to upload this object. This does not guarantee that the upload will be successful or even possible. It indicates only the permission at the time of calling this endpoint',
    })
    .input(type({ repository: type('string'), branch: type('string'), path: type('string') })),
  postRepositoriesRepositoryBranchesBranchObjects: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/branches/{branch}/objects',
      tags: ['objects'],
      successStatus: 201,
      successDescription: 'object metadata',
    })
    .input(
      type({
        repository: type('string'),
        branch: type('string'),
        path: type('string'),
        'storageClass?': type('string'),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        repository: type('string'),
        branch: type('string'),
        path: type('string'),
        physical_address: type('string'),
        checksum: type('string'),
        size_bytes: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'mtime?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix Epoch in seconds'),
        'metadata?': ObjectUserMetadataSchema,
        'content_type?': type('string').describe('Object media type'),
        'force?': type('boolean'),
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
      type({
        repository: type('string'),
        branch: type('string'),
        path: type('string'),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'no_tombstone?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        repository: type('string'),
        branch: type('string'),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'no_tombstone?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        paths: type(type('string').describe('Object path')).array(),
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
      type({
        repository: type('string'),
        branch: type('string'),
        dest_path: type('string'),
        src_path: type('string').describe('path of the copied object relative to the ref'),
        'src_ref?': type('string').describe(
          'a reference, if empty uses the provided branch as ref',
        ),
        'force?': type('boolean'),
        'shallow?': type('boolean').describe(
          'Create a shallow copy of the object (without copying the actual data). At the moment shallow copy only works for same repository and branch. \nPlease note that shallow copied objects might be in contention with garbage collection and branch retention policies - use with caution.\n',
        ),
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
      type({
        repository: type('string'),
        ref: type('string'),
        path: type('string'),
        'user_metadata?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'presign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        repository: type('string'),
        branch: type('string'),
        path: type('string'),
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
    .input(type({ repository: type('string'), ref: type('string'), path: type('string') }))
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
      type({
        repository: type('string'),
        ref: type('string'),
        'user_metadata?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'presign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'after?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
        'delimiter?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'prefix?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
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
      type({ repository: type('string'), branch: type('string'), 'location?': type('string') }),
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
      type({
        repository: type('string'),
        'after?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
        'branch?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'commit?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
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
    .input(type({ repository: type('string'), run_id: type('string') }))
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
      type({
        repository: type('string'),
        run_id: type('string'),
        'after?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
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
    .input(
      type({ repository: type('string'), run_id: type('string'), hook_run_id: type('string') }),
    ),
  getRepositoriesRepositoryMetadataObjectTypeObjectId: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/metadata/object/{type}/{object_id}',
      tags: ['internal'],
      summary: 'return a lakeFS metadata object by ID',
      successDescription: 'object content',
    })
    .input(
      type({
        repository: type('string'),
        object_id: type('string'),
        type: type("'range' | 'meta_range'"),
        'presign?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    .input(type({ repository: type('string'), meta_range: type('string') }))
    .output(StorageURISchema),
  getRepositoriesRepositoryMetadataRangeRange: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/metadata/range/{range}',
      tags: ['metadata'],
      summary: 'return URI to a range file',
      successDescription: 'range URI',
    })
    .input(type({ repository: type('string'), range: type('string') }))
    .output(StorageURISchema),
  getRepositoriesRepositoryGcRulesSetAllowed: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/gc/rules/set_allowed',
      tags: ['internal'],
      successStatus: 204,
      successDescription: 'User has permissions to set garbage collection rules on this repository',
    })
    .input(type({ repository: type('string') })),
  getRepositoriesRepositoryGcRules: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/gc/rules',
      tags: ['internal'],
      description: 'Deprecated; use getGCRules.',
      deprecated: true,
      successDescription: 'gc rule list',
    })
    .input(type({ repository: type('string') }))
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
      type({
        repository: type('string'),
        default_retention_days: type('number.integer'),
        branches: type(GarbageCollectionRuleSchema).array(),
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
    .input(type({ repository: type('string') })),
  postRepositoriesRepositoryGcPrepareCommits: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/gc/prepare_commits',
      tags: ['internal'],
      summary: 'save lists of active commits for garbage collection',
      successStatus: 201,
      successDescription: 'paths to commit dataset',
    })
    .input(type({ repository: type('string') }))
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
    .input(type({ repository: type('string') }))
    .output(TaskCreationSchema),
  getRepositoriesRepositoryGcPrepareCommitsStatus: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/gc/prepare_commits/status',
      tags: ['internal'],
      summary: 'get status of prepare gc commits operation',
      successDescription: 'prepare GC commits task status',
    })
    .input(type({ repository: type('string'), id: type('string') }))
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
    .input(type({ repository: type('string'), 'continuation_token?': type('string') }))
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
    .input(type({ repository: type('string') })),
  getRepositoriesRepositoryBranchProtection: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/branch_protection',
      tags: ['internal'],
      summary: 'get branch protection rules',
      deprecated: true,
      successDescription: 'branch protection rules',
    })
    .input(type({ repository: type('string') }))
    .output(type(BranchProtectionRuleSchema).array()),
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
      type({
        repository: type('string'),
        pattern: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('fnmatch pattern for the branch name, supporting * and ? wildcards'),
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
    .input(type({ repository: type('string'), pattern: type('string') })),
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
      type({
        repository: type('string'),
        'prefix?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'after?': type('unknown')
          .pipe((data) => (data === '' ? undefined : data))
          .to('string'),
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
        'status?': type("'open' | 'closed' | 'all'").describe('filter pull requests by status'),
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
      type({
        repository: type('string'),
        title: type('string'),
        'description?': type('string'),
        source_branch: type('string'),
        destination_branch: type('string'),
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
    .input(type({ repository: type('string'), pull_request: type('string') }))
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
      type({
        repository: type('string'),
        pull_request: type('string'),
        'status?': type("'open' | 'closed' | 'merged'"),
        'title?': type('string'),
        'description?': type('string').describe('Absent when listing pull requests.'),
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
    .input(type({ repository: type('string'), pull_request: type('string') }))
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
