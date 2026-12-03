import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        prefix: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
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
    .input(v.object({ userId: v.string() }))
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
    .input(v.object({ userId: v.string() })),
  getAuthGroups: oc
    .route({
      method: 'GET',
      path: '/auth/groups',
      tags: ['auth'],
      summary: 'list groups',
      successDescription: 'group list',
    })
    .input(
      v.object({
        prefix: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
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
    .input(v.object({ groupId: v.string() }))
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
    .input(v.object({ groupId: v.string() })),
  getAuthPolicies: oc
    .route({
      method: 'GET',
      path: '/auth/policies',
      tags: ['auth'],
      summary: 'list policies',
      successDescription: 'policy list',
    })
    .input(
      v.object({
        prefix: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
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
    .input(v.object({ policyId: v.string() }))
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
      v.object({
        policyId: v.string(),
        id: v.string(),
        creation_date: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Unix Epoch in seconds'),
          ),
        ),
        statement: v.pipe(v.array(StatementSchema), v.minLength(1)),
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
    .input(v.object({ policyId: v.string() })),
  getAuthGroupsGroupIdMembers: oc
    .route({
      method: 'GET',
      path: '/auth/groups/{groupId}/members',
      tags: ['auth'],
      summary: 'list group members',
      successDescription: 'group member list',
    })
    .input(
      v.object({
        groupId: v.string(),
        prefix: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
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
    .input(v.object({ groupId: v.string(), userId: v.string() })),
  deleteAuthGroupsGroupIdMembersUserId: oc
    .route({
      method: 'DELETE',
      path: '/auth/groups/{groupId}/members/{userId}',
      tags: ['auth'],
      summary: 'delete group membership',
      successStatus: 204,
      successDescription: 'membership deleted successfully',
    })
    .input(v.object({ groupId: v.string(), userId: v.string() })),
  getAuthUsersUserIdCredentials: oc
    .route({
      method: 'GET',
      path: '/auth/users/{userId}/credentials',
      tags: ['auth'],
      summary: 'list user credentials',
      successDescription: 'credential list',
    })
    .input(
      v.object({
        userId: v.string(),
        prefix: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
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
    .input(v.object({ userId: v.string() }))
    .output(CredentialsWithSecretSchema),
  getAuthUsersUserIdCredentialsAccessKeyId: oc
    .route({
      method: 'GET',
      path: '/auth/users/{userId}/credentials/{accessKeyId}',
      tags: ['auth'],
      summary: 'get credentials',
      successDescription: 'credentials',
    })
    .input(v.object({ userId: v.string(), accessKeyId: v.string() }))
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
    .input(v.object({ userId: v.string(), accessKeyId: v.string() })),
  getAuthUsersUserIdGroups: oc
    .route({
      method: 'GET',
      path: '/auth/users/{userId}/groups',
      tags: ['auth'],
      summary: 'list user groups',
      successDescription: 'group list',
    })
    .input(
      v.object({
        userId: v.string(),
        prefix: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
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
      v.object({
        userId: v.string(),
        prefix: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        effective: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ userId: v.string(), policyId: v.string() })),
  deleteAuthUsersUserIdPoliciesPolicyId: oc
    .route({
      method: 'DELETE',
      path: '/auth/users/{userId}/policies/{policyId}',
      tags: ['auth'],
      summary: 'detach policy from user',
      successStatus: 204,
      successDescription: 'policy detached successfully',
    })
    .input(v.object({ userId: v.string(), policyId: v.string() })),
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
      v.object({ userId: v.string(), principalId: v.string(), settings: v.optional(v.object({})) }),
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
    .input(v.object({ userId: v.string(), principalId: v.string() })),
  getAuthUsersUserIdExternalPrincipalsLs: oc
    .route({
      method: 'GET',
      path: '/auth/users/{userId}/external/principals/ls',
      tags: ['auth', 'external', 'experimental'],
      summary: 'list user external policies attached to a user',
      successDescription: 'external principals list',
    })
    .input(
      v.object({
        userId: v.string(),
        prefix: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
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
    .input(v.object({ principalId: v.string() }))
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
      v.object({
        groupId: v.string(),
        prefix: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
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
    .input(v.object({ groupId: v.string(), policyId: v.string() })),
  deleteAuthGroupsGroupIdPoliciesPolicyId: oc
    .route({
      method: 'DELETE',
      path: '/auth/groups/{groupId}/policies/{policyId}',
      tags: ['auth'],
      summary: 'detach policy from group',
      successStatus: 204,
      successDescription: 'policy detached successfully',
    })
    .input(v.object({ groupId: v.string(), policyId: v.string() })),
  getRepositories: oc
    .route({
      method: 'GET',
      path: '/repositories',
      tags: ['repositories'],
      summary: 'list repositories',
      successDescription: 'repository list',
    })
    .input(
      v.object({
        prefix: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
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
      v.object({
        bare: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        name: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{2,62}$/)),
        storage_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Unique identifier of the underlying data store. *EXPERIMENTAL*'),
          ),
        ),
        storage_namespace: v.pipe(
          v.pipe(v.string(), v.regex(/^(s3|gs|https?|mem|local|transient):\/\/.*$/)),
          v.description(
            'Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")',
          ),
          v.metadata({ examples: ['s3://example-bucket/'] }),
        ),
        default_branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['main'] }))),
        sample_data: v.optional(
          v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [true] })),
        ),
        read_only: v.optional(
          v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [true] })),
        ),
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
    .input(v.object({ repository: v.string() }))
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
      v.object({
        repository: v.string(),
        force: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
    .input(v.object({ repository: v.string() }))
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
    .input(v.object({ repository: v.string(), metadata: v.record(v.string(), v.string()) })),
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
      v.object({
        repository: v.string(),
        keys: v.array(v.pipe(v.string(), v.description('metadata key'))),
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
    .input(v.object({ repository: v.string() }))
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
      v.object({
        repository: v.string(),
        default_retention_days: v.pipe(v.number(), v.integer()),
        branches: v.array(GarbageCollectionRuleSchema),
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
    .input(v.object({ repository: v.string() })),
  getRepositoriesRepositorySettingsBranchProtection: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/settings/branch_protection',
      tags: ['repositories'],
      summary: 'get branch protection rules',
      successDescription: 'branch protection rules',
    })
    .input(v.object({ repository: v.string() }))
    .output(v.array(BranchProtectionRuleSchema)),
  putRepositoriesRepositorySettingsBranchProtection: oc
    .route({
      method: 'PUT',
      path: '/repositories/{repository}/settings/branch_protection',
      tags: ['repositories'],
      successStatus: 204,
      successDescription: 'branch protection rule created successfully',
    })
    .input(v.object({ repository: v.string() })),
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
    .input(v.object({ repository: v.string() }))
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
      v.object({
        repository: v.string(),
        commits_meta_range_id: v.string(),
        tags_meta_range_id: v.string(),
        branches_meta_range_id: v.string(),
        force: v.optional(v.optional(v.boolean(), false)),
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
    .input(v.object({ repository: v.string(), task_id: v.string() }))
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
    .input(v.object({ repository: v.string() }))
    .output(TaskInfoSchema),
  getRepositoriesRepositoryRestore: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/restore',
      tags: ['repositories'],
      summary: 'Status of a restore request',
      successDescription: 'restore task status',
    })
    .input(v.object({ repository: v.string(), task_id: v.string() }))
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
      v.object({
        repository: v.string(),
        commits_meta_range_id: v.string(),
        tags_meta_range_id: v.string(),
        branches_meta_range_id: v.string(),
        force: v.optional(v.optional(v.boolean(), false)),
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
      v.object({
        repository: v.string(),
        prefix: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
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
      v.object({
        repository: v.string(),
        id: v.pipe(v.string(), v.description('ID of tag to create')),
        ref: v.pipe(v.string(), v.description('the commit to tag')),
        force: v.optional(v.optional(v.boolean(), false)),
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
    .input(v.object({ repository: v.string(), tag: v.string() }))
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
      v.object({
        repository: v.string(),
        tag: v.string(),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        repository: v.string(),
        prefix: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        show_hidden: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description('When set - list all branches including hidden branches. *EXPERIMENTAL*'),
          ),
        ),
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
      v.object({
        repository: v.string(),
        name: v.string(),
        source: v.string(),
        force: v.optional(v.optional(v.boolean(), false)),
        hidden: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'When set, branch will not show up when listing branches by default. *EXPERIMENTAL*',
            ),
          ),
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
      v.object({
        repository: v.string(),
        ref: v.string(),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        objects: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        prefixes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        first_parent: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        stop_at: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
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
      v.object({
        repository: v.string(),
        branch: v.string(),
        source_metarange: v.optional(v.string()),
        message: v.string(),
        metadata: v.optional(v.record(v.string(), v.string())),
        date: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'set date to override creation date in the commit (Unix Epoch in seconds)',
            ),
          ),
        ),
        allow_empty: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('sets whether a commit can contain no changes'),
          ),
        ),
        force: v.optional(v.optional(v.boolean(), false)),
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
      v.object({
        repository: v.string(),
        commit_id: v.pipe(v.string(), v.description('id of the commit record')),
        version: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1)),
          v.description('version of the commit record'),
        ),
        committer: v.pipe(v.string(), v.description('committer of the commit record')),
        message: v.pipe(v.string(), v.description('message of the commit record')),
        metarange_id: v.pipe(v.string(), v.description('metarange_id of the commit record')),
        creation_date: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unix Epoch in seconds'),
        ),
        parents: v.pipe(v.array(v.string()), v.description('parents of the commit record')),
        metadata: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.description('metadata of the commit record')),
        ),
        generation: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('generation of the commit record'),
        ),
        force: v.optional(v.optional(v.boolean(), false)),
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
    .input(v.object({ repository: v.string(), branch: v.string() }))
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
      v.object({
        repository: v.string(),
        branch: v.string(),
        type: v.pipe(
          v.picklist(['object', 'common_prefix', 'reset']),
          v.description('What to reset according to path.'),
        ),
        path: v.optional(v.string()),
        force: v.optional(v.optional(v.boolean(), false)),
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
      v.object({
        repository: v.string(),
        branch: v.string(),
        force: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        repository: v.string(),
        branch: v.string(),
        ref: v.string(),
        force: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        repository: v.string(),
        branch: v.string(),
        ref: v.pipe(v.string(), v.description('the commit to revert, given by a ref')),
        commit_overrides: v.optional(CommitOverridesSchema),
        parent_number: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'when reverting a merge commit, the parent number (starting from 1) relative to which to perform the revert.',
          ),
        ),
        force: v.optional(v.optional(v.boolean(), false)),
        allow_empty: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('allow empty commit (revert without changes)'),
          ),
        ),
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
      v.object({
        repository: v.string(),
        branch: v.string(),
        ref: v.pipe(v.string(), v.description('the commit to cherry-pick, given by a ref')),
        parent_number: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When cherry-picking a merge commit, the parent number (starting from 1) with which to perform the diff.\nThe default branch is parent 1.\n',
            ),
          ),
        ),
        commit_overrides: v.optional(CommitOverridesSchema),
        force: v.optional(v.optional(v.boolean(), false)),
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
      v.object({ repository: v.string(), sourceRef: v.string(), destinationBranch: v.string() }),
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
      v.object({
        repository: v.string(),
        sourceRef: v.string(),
        destinationBranch: v.string(),
        message: v.optional(v.string()),
        metadata: v.optional(v.record(v.string(), v.string())),
        strategy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "In case of a merge conflict, this option will force the merge process to automatically favor changes from the dest branch ('dest-wins') or from the source branch('source-wins'). In case no selection is made, the merge process will fail in case of a conflict",
            ),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Allow merge into a read-only branch or into a branch with the same content',
            ),
          ),
        ),
        allow_empty: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Allow merge when the branches have the same content'),
          ),
        ),
        squash_merge: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "If set, set only the destination branch as a parent, which \"squashes\" the merge to\nappear as a single commit on the destination branch.  The source commit is no longer\na part of the merge commit; consider adding it to the 'metadata' or 'message'\nfields.  This behaves like a GitHub or GitLab \"squash merge\", or in Git terms 'git\nmerge --squash; git commit ...'.\n",
            ),
          ),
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
      v.object({
        repository: v.string(),
        branch: v.string(),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        prefix: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        delimiter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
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
      v.object({
        repository: v.string(),
        leftRef: v.string(),
        rightRef: v.string(),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        prefix: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        delimiter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        type: v.optional(v.optional(v.picklist(['two_dot', 'three_dot']), 'three_dot')),
        include_right_stats: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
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
    .input(v.object({ repository: v.string(), commitId: v.string() }))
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
      v.object({
        repository: v.string(),
        ref: v.string(),
        path: v.string(),
        presign: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        repository: v.string(),
        branch: v.string(),
        path: v.string(),
        parts: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        repository: v.string(),
        branch: v.string(),
        uploadId: v.string(),
        path: v.string(),
        physical_address: v.string(),
        parts: v.pipe(
          v.array(UploadPartSchema),
          v.description('List of uploaded parts, should be ordered by ascending part number'),
        ),
        user_metadata: v.optional(v.record(v.string(), v.string())),
        content_type: v.optional(v.pipe(v.string(), v.description('Object media type'))),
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
      v.object({
        repository: v.string(),
        branch: v.string(),
        uploadId: v.string(),
        path: v.string(),
        physical_address: v.string(),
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
      v.object({
        repository: v.string(),
        branch: v.string(),
        uploadId: v.string(),
        partNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10000),
        ),
        path: v.string(),
        physical_address: v.pipe(
          v.string(),
          v.description(
            'The physical address (of the entire intended object) returned from\ncreatePresignMultipartUpload.\n',
          ),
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
      v.object({
        repository: v.string(),
        branch: v.string(),
        uploadId: v.string(),
        partNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10000),
        ),
        path: v.string(),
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
      v.object({
        repository: v.string(),
        branch: v.string(),
        path: v.string(),
        presign: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        repository: v.string(),
        branch: v.string(),
        path: v.string(),
        staging: StagingLocationSchema,
        checksum: v.pipe(
          v.string(),
          v.description('unique identifier of object content on backing store (typically ETag)'),
        ),
        size_bytes: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_metadata: v.optional(v.record(v.string(), v.string())),
        content_type: v.optional(v.pipe(v.string(), v.description('Object media type'))),
        mtime: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Unix Epoch in seconds.  May be ignored by server.'),
          ),
        ),
        force: v.optional(v.optional(v.boolean(), false)),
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
    .input(v.object({ repository: v.string(), branch: v.string(), id: v.string() }))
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
      v.object({
        repository: v.string(),
        branch: v.string(),
        paths: v.array(ImportLocationSchema),
        commit: CommitCreationSchema,
        force: v.optional(v.optional(v.boolean(), false)),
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
    .input(v.object({ repository: v.string(), branch: v.string(), id: v.string() })),
  getRepositoriesRepositoryBranchesBranchObjectsStageAllowed: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/branches/{branch}/objects/stage_allowed',
      tags: ['internal'],
      successStatus: 204,
      successDescription:
        'User has permissions to upload this object. This does not guarantee that the upload will be successful or even possible. It indicates only the permission at the time of calling this endpoint',
    })
    .input(v.object({ repository: v.string(), branch: v.string(), path: v.string() })),
  postRepositoriesRepositoryBranchesBranchObjects: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/branches/{branch}/objects',
      tags: ['objects'],
      successStatus: 201,
      successDescription: 'object metadata',
    })
    .input(
      v.object({
        repository: v.string(),
        branch: v.string(),
        path: v.string(),
        storageClass: v.optional(v.string()),
        force: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        repository: v.string(),
        branch: v.string(),
        path: v.string(),
        physical_address: v.string(),
        checksum: v.string(),
        size_bytes: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        mtime: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Unix Epoch in seconds'),
          ),
        ),
        metadata: v.optional(ObjectUserMetadataSchema),
        content_type: v.optional(v.pipe(v.string(), v.description('Object media type'))),
        force: v.optional(v.optional(v.boolean(), false)),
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
      v.object({
        repository: v.string(),
        branch: v.string(),
        path: v.string(),
        force: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        no_tombstone: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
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
      v.object({
        repository: v.string(),
        branch: v.string(),
        force: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        no_tombstone: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        paths: v.array(v.pipe(v.string(), v.description('Object path'))),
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
      v.object({
        repository: v.string(),
        branch: v.string(),
        dest_path: v.string(),
        src_path: v.pipe(
          v.string(),
          v.description('path of the copied object relative to the ref'),
        ),
        src_ref: v.optional(
          v.pipe(
            v.string(),
            v.description('a reference, if empty uses the provided branch as ref'),
          ),
        ),
        force: v.optional(v.optional(v.boolean(), false)),
        shallow: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Create a shallow copy of the object (without copying the actual data). At the moment shallow copy only works for same repository and branch. \nPlease note that shallow copied objects might be in contention with garbage collection and branch retention policies - use with caution.\n',
            ),
          ),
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
      v.object({
        repository: v.string(),
        ref: v.string(),
        path: v.string(),
        user_metadata: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        presign: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        repository: v.string(),
        branch: v.string(),
        path: v.string(),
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
    .input(v.object({ repository: v.string(), ref: v.string(), path: v.string() }))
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
      v.object({
        repository: v.string(),
        ref: v.string(),
        user_metadata: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        presign: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        delimiter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        prefix: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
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
      v.object({ repository: v.string(), branch: v.string(), location: v.optional(v.string()) }),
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
      v.object({
        repository: v.string(),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        branch: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        commit: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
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
    .input(v.object({ repository: v.string(), run_id: v.string() }))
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
      v.object({
        repository: v.string(),
        run_id: v.string(),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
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
    .input(v.object({ repository: v.string(), run_id: v.string(), hook_run_id: v.string() })),
  getRepositoriesRepositoryMetadataObjectTypeObjectId: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/metadata/object/{type}/{object_id}',
      tags: ['internal'],
      summary: 'return a lakeFS metadata object by ID',
      successDescription: 'object content',
    })
    .input(
      v.object({
        repository: v.string(),
        object_id: v.string(),
        type: v.picklist(['range', 'meta_range']),
        presign: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
    .input(v.object({ repository: v.string(), meta_range: v.string() }))
    .output(StorageURISchema),
  getRepositoriesRepositoryMetadataRangeRange: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/metadata/range/{range}',
      tags: ['metadata'],
      summary: 'return URI to a range file',
      successDescription: 'range URI',
    })
    .input(v.object({ repository: v.string(), range: v.string() }))
    .output(StorageURISchema),
  getRepositoriesRepositoryGcRulesSetAllowed: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/gc/rules/set_allowed',
      tags: ['internal'],
      successStatus: 204,
      successDescription: 'User has permissions to set garbage collection rules on this repository',
    })
    .input(v.object({ repository: v.string() })),
  getRepositoriesRepositoryGcRules: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/gc/rules',
      tags: ['internal'],
      description: 'Deprecated; use getGCRules.',
      deprecated: true,
      successDescription: 'gc rule list',
    })
    .input(v.object({ repository: v.string() }))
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
      v.object({
        repository: v.string(),
        default_retention_days: v.pipe(v.number(), v.integer()),
        branches: v.array(GarbageCollectionRuleSchema),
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
    .input(v.object({ repository: v.string() })),
  postRepositoriesRepositoryGcPrepareCommits: oc
    .route({
      method: 'POST',
      path: '/repositories/{repository}/gc/prepare_commits',
      tags: ['internal'],
      summary: 'save lists of active commits for garbage collection',
      successStatus: 201,
      successDescription: 'paths to commit dataset',
    })
    .input(v.object({ repository: v.string() }))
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
    .input(v.object({ repository: v.string() }))
    .output(TaskCreationSchema),
  getRepositoriesRepositoryGcPrepareCommitsStatus: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/gc/prepare_commits/status',
      tags: ['internal'],
      summary: 'get status of prepare gc commits operation',
      successDescription: 'prepare GC commits task status',
    })
    .input(v.object({ repository: v.string(), id: v.string() }))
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
    .input(v.object({ repository: v.string(), continuation_token: v.optional(v.string()) }))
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
    .input(v.object({ repository: v.string() })),
  getRepositoriesRepositoryBranchProtection: oc
    .route({
      method: 'GET',
      path: '/repositories/{repository}/branch_protection',
      tags: ['internal'],
      summary: 'get branch protection rules',
      deprecated: true,
      successDescription: 'branch protection rules',
    })
    .input(v.object({ repository: v.string() }))
    .output(v.array(BranchProtectionRuleSchema)),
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
      v.object({
        repository: v.string(),
        pattern: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('fnmatch pattern for the branch name, supporting * and ? wildcards'),
          v.metadata({ examples: ['stable_*'] }),
        ),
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
    .input(v.object({ repository: v.string(), pattern: v.string() })),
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
      v.object({
        repository: v.string(),
        prefix: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        amount: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -1, maximum: 1000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-1),
                v.maxValue(1000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.optional(v.picklist(['open', 'closed', 'all']), 'all'),
            v.description('filter pull requests by status'),
          ),
        ),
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
      v.object({
        repository: v.string(),
        title: v.string(),
        description: v.optional(v.string()),
        source_branch: v.string(),
        destination_branch: v.string(),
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
    .input(v.object({ repository: v.string(), pull_request: v.string() }))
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
      v.object({
        repository: v.string(),
        pull_request: v.string(),
        status: v.optional(v.picklist(['open', 'closed', 'merged'])),
        title: v.optional(v.string()),
        description: v.optional(
          v.pipe(v.string(), v.description('Absent when listing pull requests.')),
        ),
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
    .input(v.object({ repository: v.string(), pull_request: v.string() }))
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
