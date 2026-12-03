import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ActiveRegionsResponseSchema,
  AnnotationResponseSchema,
  AnnotationsMapResponseSchema,
  ApiKeyCreateRequestSchema,
  ApiKeyCreateResponseSchema,
  ApiKeyRevokeResponseSchema,
  ApiKeysListResponseItemSchema,
  BranchOperationsSchema,
  BranchResponseSchema,
  BranchSchemaCompareResponseSchema,
  BranchSchemaResponseSchema,
  BranchesCountResponseSchema,
  BranchesResponseSchema,
  ComputeUnitSchema,
  ConnectionURIResponseSchema,
  ConnectionURIsOptionalResponseSchema,
  ConnectionURIsResponseSchema,
  ConsumptionHistoryGranularitySchema,
  ConsumptionHistoryPerAccountResponseSchema,
  ConsumptionHistoryPerProjectResponseSchema,
  CurrentUserInfoResponseSchema,
  CursorPaginationResponseSchema,
  DatabaseOperationsSchema,
  DatabaseResponseSchema,
  DatabasesResponseSchema,
  DefaultEndpointSettingsSchema,
  EmptyResponseSchema,
  EndpointOperationsSchema,
  EndpointPoolerModeSchema,
  EndpointResponseSchema,
  EndpointSettingsDataSchema,
  EndpointTypeSchema,
  EndpointsResponseSchema,
  JWKSCreationOperationSchema,
  JWKSSchema,
  MemberRoleSchema,
  MemberSchema,
  OperationResponseSchema,
  OperationsResponseSchema,
  OrgApiKeyCreateResponseSchema,
  OrgApiKeyRevokeResponseSchema,
  OrgApiKeysListResponseItemSchema,
  OrganizationInvitationsResponseSchema,
  OrganizationInviteCreateRequestSchema,
  OrganizationMembersResponseSchema,
  OrganizationSchema,
  OrganizationsResponseSchema,
  PaginationResponseSchema,
  ProjectCreateRequestSchema,
  ProjectJWKSResponseSchema,
  ProjectPermissionSchema,
  ProjectPermissionsSchema,
  ProjectResponseSchema,
  ProjectSettingsDataSchema,
  ProjectsApplicationsMapResponseSchema,
  ProjectsIntegrationsMapResponseSchema,
  ProjectsResponseSchema,
  ProvisionerSchema,
  RoleOperationsSchema,
  RolePasswordResponseSchema,
  RoleResponseSchema,
  RolesResponseSchema,
  SuspendTimeoutSecondsSchema,
  TransferProjectsToOrganizationRequestSchema,
  VPCEndpointDetailsSchema,
  VPCEndpointsResponseSchema,
} from './components'

export const contract = {
  getApiKeys: oc
    .route({
      method: 'GET',
      path: '/api_keys',
      tags: ['API Key'],
      summary: 'Get a list of API keys',
      description:
        'Retrieves the API keys for your Neon account.\nThe response does not include API key tokens. A token is only provided when creating an API key.\nAPI keys can also be managed in the Neon Console.\nFor more information, see [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
      successDescription: 'Returned the API keys for the Neon account',
    })
    .output(
      v.pipe(
        v.array(ApiKeysListResponseItemSchema),
        v.metadata({
          examples: [
            [
              {
                id: 165432,
                name: 'mykey_1',
                created_at: '2022-11-15T20:13:35Z',
                created_by: {
                  id: '629982cc-de05-43db-ae16-28f2399c4910',
                  name: 'John Smith',
                  image: 'http://link.to.image',
                },
                last_used_at: '2022-11-15T20:22:51Z',
                last_used_from_addr: '192.0.2.255',
              },
              {
                id: 165433,
                name: 'mykey_2',
                created_at: '2022-11-15T20:12:36Z',
                created_by: {
                  id: '629982cc-de05-43db-ae16-28f2399c4910',
                  name: 'John Smith',
                  image: 'http://link.to.image',
                },
                last_used_at: '2022-11-15T20:15:04Z',
                last_used_from_addr: '192.0.2.255',
              },
            ],
          ],
        }),
      ),
    ),
  postApiKeys: oc
    .route({
      method: 'POST',
      path: '/api_keys',
      tags: ['API Key'],
      summary: 'Create an API key',
      description:
        'Creates an API key.\nThe `key_name` is a user-specified name for the key.\nThis method returns an `id` and `key`. The `key` is a randomly generated, 64-bit token required to access the Neon API.\nAPI keys can also be managed in the Neon Console.\nSee [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
      successDescription: 'Created an API key',
    })
    .input(ApiKeyCreateRequestSchema)
    .output(ApiKeyCreateResponseSchema),
  deleteApiKeysKeyId: oc
    .route({
      method: 'DELETE',
      path: '/api_keys/{key_id}',
      tags: ['API Key'],
      summary: 'Revoke an API key',
      description:
        'Revokes the specified API key.\nAn API key that is no longer needed can be revoked.\nThis action cannot be reversed.\nYou can obtain `key_id` values by listing the API keys for your Neon account.\nAPI keys can also be managed in the Neon Console.\nSee [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
      successDescription: 'Revoked the specified API key',
    })
    .input(
      v.object({
        key_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ApiKeyRevokeResponseSchema),
  getProjectsProjectIdOperationsOperationId: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/operations/{operation_id}',
      tags: ['Operation'],
      summary: 'Get operation details',
      description:
        'Retrieves details for the specified operation.\nAn operation is an action performed on a Neon project resource.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain a `operation_id` by listing operations for the project.\n',
      successDescription: 'Returned details for the specified operation',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        operation_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationResponseSchema),
  getProjects: oc
    .route({
      method: 'GET',
      path: '/projects',
      tags: ['Project'],
      summary: 'Get a list of projects',
      description:
        'Retrieves a list of projects for the Neon account.\nA project is the top-level object in the Neon object hierarchy.\nFor more information, see [Manage projects](https://neon.tech/docs/manage/projects/).\n',
      successDescription: 'Returned a list of projects for the Neon account',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 400 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(400),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
        org_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
        timeout: v.optional(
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
    .output(
      v.intersect([
        ProjectsResponseSchema,
        PaginationResponseSchema,
        ProjectsApplicationsMapResponseSchema,
        ProjectsIntegrationsMapResponseSchema,
      ]),
    ),
  postProjects: oc
    .route({
      method: 'POST',
      path: '/projects',
      tags: ['Project'],
      summary: 'Create a project',
      description:
        'Creates a Neon project.\nA project is the top-level object in the Neon object hierarchy.\nPlan limits define how many projects you can create.\nFor more information, see [Manage projects](https://neon.tech/docs/manage/projects/).\n\nYou can specify a region and Postgres version in the request body.\nNeon currently supports PostgreSQL 14, 15, 16, and 17.\nFor supported regions and `region_id` values, see [Regions](https://neon.tech/docs/introduction/regions/).\n',
      successStatus: 201,
      successDescription:
        'Created a project.\nThe project includes a connection URI with a database, password, and role.\nAt least one non-protected role is created with a password.\nWait until the operations are finished before attempting to connect to a project database.\n',
    })
    .input(ProjectCreateRequestSchema)
    .output(
      v.intersect([
        ProjectResponseSchema,
        ConnectionURIsResponseSchema,
        RolesResponseSchema,
        DatabasesResponseSchema,
        OperationsResponseSchema,
        BranchResponseSchema,
        EndpointsResponseSchema,
      ]),
    ),
  getProjectsShared: oc
    .route({
      method: 'GET',
      path: '/projects/shared',
      tags: ['Project'],
      summary: 'Get a list of shared projects',
      description:
        'Retrieves a list of shared projects for the Neon account.\nA project is the top-level object in the Neon object hierarchy.\nFor more information, see [Manage projects](https://neon.tech/docs/manage/projects/).\n',
      successDescription: 'Returned a list of shared projects for the Neon account',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 400 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(400),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        search: v.optional(v.string()),
      }),
    )
    .output(v.intersect([ProjectsResponseSchema, PaginationResponseSchema])),
  getProjectsProjectId: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}',
      tags: ['Project'],
      summary: 'Get project details',
      description:
        'Retrieves information about the specified project.\nA project is the top-level object in the Neon object hierarchy.\nYou can obtain a `project_id` by listing the projects for your Neon account.\n',
      successDescription: 'Returned information about the specified project',
    })
    .input(v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(ProjectResponseSchema),
  deleteProjectsProjectId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{project_id}',
      tags: ['Project'],
      summary: 'Delete a project',
      description:
        'Deletes the specified project.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nDeleting a project is a permanent action.\nDeleting a project also deletes endpoints, branches, databases, and users that belong to the project.\n',
      successDescription: 'Deleted the specified project',
    })
    .input(v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(ProjectResponseSchema),
  patchProjectsProjectId: oc
    .route({
      method: 'PATCH',
      path: '/projects/{project_id}',
      tags: ['Project'],
      summary: 'Update a project',
      description:
        'Updates the specified project.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nNeon permits updating the project name only.\n',
      successDescription: 'Updated the specified project',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        project: v.partial(
          v.object({
            settings: ProjectSettingsDataSchema,
            name: v.pipe(v.string(), v.description('The project name')),
            default_endpoint_settings: DefaultEndpointSettingsSchema,
            history_retention_seconds: v.pipe(
              v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(0),
                v.maxValue(2592000),
              ),
              v.description(
                'The number of seconds to retain the shared history for all branches in this project.\nThe default is 1 day (604800 seconds).\n',
              ),
            ),
          }),
        ),
      }),
    )
    .output(v.intersect([ProjectResponseSchema, OperationsResponseSchema])),
  getProjectsProjectIdOperations: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/operations',
      tags: ['Operation'],
      summary: 'Get a list of operations',
      description:
        'Retrieves a list of operations for the specified Neon project.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nThe number of operations returned can be large.\nTo paginate the response, issue an initial request with a `limit` value.\nThen, add the `cursor` value that was returned in the response to the next request.\n',
      successDescription: 'Returned a list of operations\n',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
      }),
    )
    .output(v.intersect([OperationsResponseSchema, PaginationResponseSchema])),
  getProjectsProjectIdPermissions: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/permissions',
      tags: ['Project'],
      summary: 'List project access',
      description:
        'Retrieves details about users who have access to the project, including the permission `id`, the granted-to email address, and the date project access was granted.',
      successDescription: 'Returned project access details',
    })
    .input(v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(ProjectPermissionsSchema),
  postProjectsProjectIdPermissions: oc
    .route({
      method: 'POST',
      path: '/projects/{project_id}/permissions',
      tags: ['Project'],
      summary: 'Grant project access',
      description:
        'Grants project access to the account associated with the specified email address',
      successDescription: 'Granted project access',
    })
    .input(
      v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)), email: v.string() }),
    )
    .output(ProjectPermissionSchema),
  deleteProjectsProjectIdPermissionsPermissionId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{project_id}/permissions/{permission_id}',
      tags: ['Project'],
      summary: 'Revoke project access',
      description:
        "Revokes project access from the user associted with the specified permisison `id`. You can retrieve a user's permission `id` by listing project access.",
      successDescription: 'Revoked project access',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        permission_id: v.string(),
      }),
    )
    .output(ProjectPermissionSchema),
  getProjectsProjectIdJwks: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/jwks',
      tags: ['Project'],
      summary: 'Returns all available JWKS URLs for a project',
      description:
        'Returns all the available JWKS URLs that can be used for verifying JWTs used as the authentication mechanism for the specified project.\n',
      successDescription: 'The JWKS URLs available for the project',
    })
    .input(v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(ProjectJWKSResponseSchema),
  postProjectsProjectIdJwks: oc
    .route({
      method: 'POST',
      path: '/projects/{project_id}/jwks',
      tags: ['Project'],
      summary: 'Adds a JWKS URL to a project',
      description:
        'Add a new JWKS URL to a project, such that it can be used for verifying JWTs used as the authentication mechanism for the specified project.\n\nThe URL must be a valid HTTPS URL that returns a JSON Web Key Set.\n\nThe `provider_name` field allows you to specify which authentication provider you\'re using (e.g., Clerk, Auth0, AWS Cognito, etc.).\n\nThe `branch_id` can be used to specify on which branches the JWKS URL will be accepted. If not specified, then it will work on any branch.\n\nThe `role_names` can be used to specify for which roles the JWKS URL will be accepted.\n\nThe `jwt_audience` can be used to specify which "aud" values should be accepted by Neon in the JWTs that are used for authentication.\n',
      successStatus: 201,
      successDescription: "The JWKS URL was added to the project's authentication connections",
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        jwks_url: v.pipe(v.string(), v.description('The URL that lists the JWKS')),
        provider_name: v.pipe(
          v.string(),
          v.description('The name of the authentication provider (e.g., Clerk, Stytch, Auth0)'),
        ),
        branch_id: v.optional(
          v.pipe(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)), v.description('Branch ID')),
        ),
        jwt_audience: v.optional(
          v.pipe(v.string(), v.description('The name of the required JWT Audience to be used')),
        ),
        role_names: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(10)),
          v.description('The roles the JWKS should be mapped to'),
        ),
      }),
    )
    .output(JWKSCreationOperationSchema),
  deleteProjectsProjectIdJwksJwksId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{project_id}/jwks/{jwks_id}',
      tags: ['Project'],
      summary: 'Delete a JWKS URL',
      description: 'Deletes a JWKS URL from the specified project',
      successDescription: 'Deleted a JWKS URL from the project',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        jwks_id: v.string(),
      }),
    )
    .output(JWKSSchema),
  getProjectsProjectIdConnectionUri: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/connection_uri',
      tags: ['Project'],
      summary: 'Get a connection URI',
      description:
        'Retrieves a connection URI for the specified database.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `database_name` by listing the databases for a branch.\nYou can obtain a `role_name` by listing the roles for a branch.\n',
      successDescription: 'Returned the connection URI',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
        endpoint_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
        database_name: v.string(),
        role_name: v.string(),
        pooled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ConnectionURIResponseSchema),
  getProjectsProjectIdBranches: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/branches',
      tags: ['Branch'],
      summary: 'Get a list of branches',
      description:
        'Retrieves a list of branches for the specified project.\nYou can obtain a `project_id` by listing the projects for your Neon account.\n\nEach Neon project has a root branch named `main`.\nA `branch_id` value has a `br-` prefix.\nA project may contain child branches that were branched from `main` or from another branch.\nA parent branch is identified by the `parent_id` value, which is the `id` of the parent branch.\nFor related information, see [Manage branches](https://neon.tech/docs/manage/branches/).\n',
      successDescription: 'Returned a list of branches for the specified project',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        search: v.optional(v.string()),
        sort_by: v.optional(
          v.optional(v.picklist(['name', 'created_at', 'updated_at']), 'updated_at'),
        ),
        cursor: v.optional(v.string()),
        sort_order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(10000),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        BranchesResponseSchema,
        AnnotationsMapResponseSchema,
        CursorPaginationResponseSchema,
      ]),
    ),
  postProjectsProjectIdBranches: oc
    .route({
      method: 'POST',
      path: '/projects/{project_id}/branches',
      tags: ['Branch'],
      summary: 'Create a branch',
      description:
        "Creates a branch in the specified project.\nYou can obtain a `project_id` by listing the projects for your Neon account.\n\nThis method does not require a request body, but you can specify one to create a compute endpoint for the branch or to select a non-default parent branch.\nThe default behavior is to create a branch from the project's default branch with no compute endpoint, and the branch name is auto-generated.\nThere is a maximum of one read-write endpoint per branch.\nA branch can have multiple read-only endpoints.\nFor related information, see [Manage branches](https://neon.tech/docs/manage/branches/).\n",
      successStatus: 201,
      successDescription:
        'Created a branch. An endpoint is only created if it was specified in the request.',
    })
    .input(v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(
      v.intersect([
        BranchResponseSchema,
        EndpointsResponseSchema,
        OperationsResponseSchema,
        RolesResponseSchema,
        DatabasesResponseSchema,
        ConnectionURIsOptionalResponseSchema,
      ]),
    ),
  getProjectsProjectIdBranchesCount: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/branches/count',
      tags: ['Branch'],
      summary: 'Get the total number of branches in a project',
      description:
        'Retrieves the total number of branches in the specified project.\nYou can obtain a `project_id` by listing the projects for your Neon account.\n',
      successDescription: 'Returned a count of branches for the specified project',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        search: v.optional(v.string()),
      }),
    )
    .output(BranchesCountResponseSchema),
  getProjectsProjectIdBranchesBranchId: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/branches/{branch_id}',
      tags: ['Branch'],
      summary: 'Get branch details',
      description:
        "Retrieves information about the specified branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain a `branch_id` by listing the project's branches.\nA `branch_id` value has a `br-` prefix.\n\nEach Neon project is initially created with a root and default branch named `main`.\nA project can contain one or more branches.\nA parent branch is identified by a `parent_id` value, which is the `id` of the parent branch.\nFor related information, see [Manage branches](https://neon.tech/docs/manage/branches/).\n",
      successDescription: 'Returned information about the specified branch',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(v.intersect([BranchResponseSchema, AnnotationResponseSchema])),
  deleteProjectsProjectIdBranchesBranchId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{project_id}/branches/{branch_id}',
      tags: ['Branch'],
      summary: 'Delete a branch',
      description:
        "Deletes the specified branch from a project, and places\nall compute endpoints into an idle state, breaking existing client connections.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain a `branch_id` by listing the project's branches.\nFor related information, see [Manage branches](https://neon.tech/docs/manage/branches/).\n\nWhen a successful response status is received, the compute endpoints are still active,\nand the branch is not yet deleted from storage.\nThe deletion occurs after all operations finish.\nYou cannot delete a project's root or default branch, and you cannot delete a branch that has a child branch.\nA project must have at least one branch.\n",
      successDescription: 'Deleted the specified branch',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(BranchOperationsSchema),
  patchProjectsProjectIdBranchesBranchId: oc
    .route({
      method: 'PATCH',
      path: '/projects/{project_id}/branches/{branch_id}',
      tags: ['Branch'],
      summary: 'Update a branch',
      description:
        "Updates the specified branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nFor more information, see [Manage branches](https://neon.tech/docs/manage/branches/).\n",
      successDescription: 'Updated the specified branch',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch: v.partial(v.object({ name: v.string(), protected: v.boolean() })),
      }),
    )
    .output(BranchOperationsSchema),
  postProjectsProjectIdBranchesBranchIdRestore: oc
    .route({
      method: 'POST',
      path: '/projects/{project_id}/branches/{branch_id}/restore',
      tags: ['Branch'],
      summary: 'Restore a branch',
      description: "Restores a branch to an earlier state in its own or another branch's history",
      successDescription: 'Updated the specified branch',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        source_branch_id: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
          v.description(
            "The `branch_id` of the restore source branch.\nIf `source_timestamp` and `source_lsn` are omitted, the branch will be restored to head.\nIf `source_branch_id` is equal to the branch's id, `source_timestamp` or `source_lsn` is required.\n",
          ),
        ),
        source_lsn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A Log Sequence Number (LSN) on the source branch. The branch will be restored with data from this LSN.\n',
            ),
          ),
        ),
        source_timestamp: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'A timestamp identifying a point in time on the source branch. The branch will be restored with data starting from this point in time.\nThe timestamp must be provided in ISO 8601 format; for example: `2024-02-26T12:00:00Z`.\n',
            ),
          ),
        ),
        preserve_under_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'If not empty, the previous state of the branch will be saved to a branch with this name.\nIf the branch has children or the `source_branch_id` is equal to the branch id, this field is required. All existing child branches will be moved to the newly created branch under the name `preserve_under_name`.\n',
            ),
          ),
        ),
      }),
    )
    .output(BranchOperationsSchema),
  getProjectsProjectIdBranchesBranchIdSchema: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/branches/{branch_id}/schema',
      tags: ['Branch'],
      summary: 'Get the database schema',
      description:
        "Retrieves the schema from the specified database. The `lsn` and `timestamp` values cannot be specified at the same time. If both are omitted, the database schema is retrieved from database's head.",
      successDescription: 'Schema definition',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        db_name: v.string(),
        lsn: v.optional(v.string()),
        timestamp: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2022-11-30T20:09:48Z'] }),
          ),
        ),
      }),
    )
    .output(BranchSchemaResponseSchema),
  getProjectsProjectIdBranchesBranchIdCompareSchema: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/branches/{branch_id}/compare_schema',
      tags: ['Branch'],
      summary: "Compare the database schema with another branch's schema",
      description:
        "Compares the schema from the specified database with another branch's schema. Hidden from the public spec.",
      successDescription: 'Difference between the schemas',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        base_branch_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
        db_name: v.string(),
        lsn: v.optional(v.string()),
        timestamp: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2022-11-30T20:09:48Z'] }),
          ),
        ),
        base_lsn: v.optional(v.string()),
        base_timestamp: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2022-11-30T20:09:48Z'] }),
          ),
        ),
      }),
    )
    .output(BranchSchemaCompareResponseSchema),
  postProjectsProjectIdBranchesBranchIdSetAsDefault: oc
    .route({
      method: 'POST',
      path: '/projects/{project_id}/branches/{branch_id}/set_as_default',
      tags: ['Branch'],
      summary: 'Set branch as default',
      description:
        "Sets the specified branch as the project's default branch.\nThe default designation is automatically removed from the previous default branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nFor more information, see [Manage branches](https://neon.tech/docs/manage/branches/).\n",
      successDescription: 'Updated the specified branch',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(BranchOperationsSchema),
  getProjectsProjectIdBranchesBranchIdEndpoints: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/branches/{branch_id}/endpoints',
      tags: ['Branch'],
      summary: 'Get a list of branch endpoints',
      description:
        "Retrieves a list of compute endpoints for the specified branch.\nNeon permits only one read-write compute endpoint per branch.\nA branch can have multiple read-only compute endpoints.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\n",
      successDescription: 'Returned a list of endpoints for the specified branch',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(EndpointsResponseSchema),
  getProjectsProjectIdBranchesBranchIdDatabases: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/branches/{branch_id}/databases',
      tags: ['Branch'],
      summary: 'Get a list of databases',
      description:
        "Retrieves a list of databases for the specified branch.\nA branch can have multiple databases.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nFor related information, see [Manage databases](https://neon.tech/docs/manage/databases/).\n",
      successDescription: 'Returned a list of databases of the specified branch',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(DatabasesResponseSchema),
  postProjectsProjectIdBranchesBranchIdDatabases: oc
    .route({
      method: 'POST',
      path: '/projects/{project_id}/branches/{branch_id}/databases',
      tags: ['Branch'],
      summary: 'Create a database',
      description:
        "Creates a database in the specified branch.\nA branch can have multiple databases.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nFor related information, see [Manage databases](https://neon.tech/docs/manage/databases/).\n",
      successStatus: 201,
      successDescription: 'Created a database in the specified branch',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        database: v.object({
          name: v.pipe(v.string(), v.description('The name of the datbase\n')),
          owner_name: v.pipe(
            v.string(),
            v.description('The name of the role that owns the database\n'),
          ),
        }),
      }),
    )
    .output(DatabaseOperationsSchema),
  getProjectsProjectIdBranchesBranchIdDatabasesDatabaseName: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/branches/{branch_id}/databases/{database_name}',
      tags: ['Branch'],
      summary: 'Get database details',
      description:
        "Retrieves information about the specified database.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` and `database_name` by listing the branch's databases.\nFor related information, see [Manage databases](https://neon.tech/docs/manage/databases/).\n",
      successDescription: 'Returned the database details',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        database_name: v.string(),
      }),
    )
    .output(DatabaseResponseSchema),
  deleteProjectsProjectIdBranchesBranchIdDatabasesDatabaseName: oc
    .route({
      method: 'DELETE',
      path: '/projects/{project_id}/branches/{branch_id}/databases/{database_name}',
      tags: ['Branch'],
      summary: 'Delete a database',
      description:
        "Deletes the specified database from the branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` and `database_name` by listing the branch's databases.\nFor related information, see [Manage databases](https://neon.tech/docs/manage/databases/).\n",
      successDescription: 'Deleted the specified database',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        database_name: v.string(),
      }),
    )
    .output(DatabaseOperationsSchema),
  patchProjectsProjectIdBranchesBranchIdDatabasesDatabaseName: oc
    .route({
      method: 'PATCH',
      path: '/projects/{project_id}/branches/{branch_id}/databases/{database_name}',
      tags: ['Branch'],
      summary: 'Update a database',
      description:
        "Updates the specified database in the branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` and `database_name` by listing the branch's databases.\nFor related information, see [Manage databases](https://neon.tech/docs/manage/databases/).\n",
      successDescription: 'Updated the database',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        database_name: v.string(),
        database: v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('The name of the database\n')),
            owner_name: v.pipe(
              v.string(),
              v.description('The name of the role that owns the database\n'),
            ),
          }),
        ),
      }),
    )
    .output(DatabaseOperationsSchema),
  getProjectsProjectIdBranchesBranchIdRoles: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/branches/{branch_id}/roles',
      tags: ['Branch'],
      summary: 'Get a list of roles',
      description:
        "Retrieves a list of Postgres roles from the specified branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nFor related information, see [Manage roles](https://neon.tech/docs/manage/roles/).\n",
      successDescription: 'Returned a list of roles from the specified branch.',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(RolesResponseSchema),
  postProjectsProjectIdBranchesBranchIdRoles: oc
    .route({
      method: 'POST',
      path: '/projects/{project_id}/branches/{branch_id}/roles',
      tags: ['Branch'],
      summary: 'Create a role',
      description:
        "Creates a Postgres role in the specified branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nFor related information, see [Manage roles](https://neon.tech/docs/manage/roles/).\n\nConnections established to the active compute endpoint will be dropped.\nIf the compute endpoint is idle, the endpoint becomes active for a short period of time and is suspended afterward.\n",
      successStatus: 201,
      successDescription: 'Created a role in the specified branch',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        role: v.object({
          name: v.pipe(
            v.string(),
            v.description('The role name. Cannot exceed 63 bytes in length.\n'),
          ),
        }),
      }),
    )
    .output(RoleOperationsSchema),
  getProjectsProjectIdBranchesBranchIdRolesRoleName: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/branches/{branch_id}/roles/{role_name}',
      tags: ['Branch'],
      summary: 'Get role details',
      description:
        'Retrieves details about the specified role.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project\'s branches.\nYou can obtain the `role_name` by listing the roles for a branch.\nIn Neon, the terms "role" and "user" are synonymous.\nFor related information, see [Manage roles](https://neon.tech/docs/manage/roles/).\n',
      successDescription: 'Returned details for the specified role',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        role_name: v.string(),
      }),
    )
    .output(RoleResponseSchema),
  deleteProjectsProjectIdBranchesBranchIdRolesRoleName: oc
    .route({
      method: 'DELETE',
      path: '/projects/{project_id}/branches/{branch_id}/roles/{role_name}',
      tags: ['Branch'],
      summary: 'Delete a role',
      description:
        "Deletes the specified Postgres role from the branch.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nYou can obtain the `role_name` by listing the roles for a branch.\nFor related information, see [Manage roles](https://neon.tech/docs/manage/roles/).\n",
      successDescription: 'Deleted the specified role from the branch',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        role_name: v.string(),
      }),
    )
    .output(RoleOperationsSchema),
  getProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPassword: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/branches/{branch_id}/roles/{role_name}/reveal_password',
      tags: ['Branch'],
      summary: 'Get role password',
      description:
        "Retrieves the password for the specified Postgres role, if possible.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nYou can obtain the `role_name` by listing the roles for a branch.\nFor related information, see [Manage roles](https://neon.tech/docs/manage/roles/).\n",
      successDescription: 'Returned password for the specified role',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        role_name: v.string(),
      }),
    )
    .output(RolePasswordResponseSchema),
  postProjectsProjectIdBranchesBranchIdRolesRoleNameResetPassword: oc
    .route({
      method: 'POST',
      path: '/projects/{project_id}/branches/{branch_id}/roles/{role_name}/reset_password',
      tags: ['Branch'],
      summary: 'Reset the role password',
      description:
        "Resets the password for the specified Postgres role.\nReturns a new password and operations. The new password is ready to use when the last operation finishes.\nThe old password remains valid until last operation finishes.\nConnections to the compute endpoint are dropped. If idle,\nthe compute endpoint becomes active for a short period of time.\n\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain the `branch_id` by listing the project's branches.\nYou can obtain the `role_name` by listing the roles for a branch.\nFor related information, see [Manage roles](https://neon.tech/docs/manage/roles/).\n",
      successDescription: 'Reset the passsword for the specified role',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        role_name: v.string(),
      }),
    )
    .output(RoleOperationsSchema),
  getProjectsProjectIdVpcEndpoints: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/vpc_endpoints',
      tags: ['Project'],
      summary: 'Get the list of VPC endpoint restrictions',
      description:
        'Retrieves the list of VPC endpoint restrictions for the specified project.\nThis endpoint is under active development and its semantics may change in the future.\n',
      successDescription:
        'The list of configured VPC endpoint restrictions for the specified project',
    })
    .input(v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(VPCEndpointsResponseSchema),
  postProjectsProjectIdVpcEndpointsVpcEndpointId: oc
    .route({
      method: 'POST',
      path: '/projects/{project_id}/vpc_endpoints/{vpc_endpoint_id}',
      tags: ['Project'],
      summary: 'Assign or update a VPC endpoint restriction',
      description:
        'Configures the specified VPC endpoint as restriction for the project,\nor updates the existing restriction. When a VPC endpoint is assigned\nas a restriction, only connections from this specific VPC are accepted.\nNote that a VPC endpoint can only used as a restriction on a project\nafter it has been assigned to the parent organization.\nThis endpoint is under active development and its semantics may change in the future.\n',
      successDescription:
        'Configured the specified VPC endpoint as a restriction for the specified project.',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        vpc_endpoint_id: v.string(),
        label: v.string(),
      }),
    ),
  deleteProjectsProjectIdVpcEndpointsVpcEndpointId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{project_id}/vpc_endpoints/{vpc_endpoint_id}',
      tags: ['Project'],
      summary: 'Delete a VPC endpoint',
      description:
        'Deletes the specified VPC endpoint restriction from the specified project.\nThis endpoint is under active development and its semantics may change in the future.\n',
      successDescription:
        'Deleted the specified VPC endpoint restriction from the specified project',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        vpc_endpoint_id: v.string(),
      }),
    ),
  getProjectsProjectIdEndpoints: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/endpoints',
      tags: ['Endpoint'],
      summary: 'Get a list of compute endpoints',
      description:
        'Retrieves a list of compute endpoints for the specified project.\nA compute endpoint is a Neon compute instance.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nFor information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n',
      successDescription: 'Returned a list of endpoints for the specified project',
    })
    .input(v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(EndpointsResponseSchema),
  postProjectsProjectIdEndpoints: oc
    .route({
      method: 'POST',
      path: '/projects/{project_id}/endpoints',
      tags: ['Endpoint'],
      summary: 'Create a compute endpoint',
      description:
        "Creates a compute endpoint for the specified branch.\nAn endpoint is a Neon compute instance.\nThere is a maximum of one read-write compute endpoint per branch.\nIf the specified branch already has a read-write compute endpoint, the operation fails.\nA branch can have multiple read-only compute endpoints.\n\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain `branch_id` by listing the project's branches.\nA `branch_id` has a `br-` prefix.\nFor supported regions and `region_id` values, see [Regions](https://neon.tech/docs/introduction/regions/).\nFor more information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n",
      successStatus: 201,
      successDescription: 'Created a compute endpoint',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        endpoint: v.object({
          branch_id: v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
            v.description('The ID of the branch the compute endpoint will be associated with\n'),
          ),
          region_id: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "The region where the compute endpoint will be created. Only the project's `region_id` is permitted.\n",
              ),
            ),
          ),
          type: EndpointTypeSchema,
          settings: v.optional(EndpointSettingsDataSchema),
          autoscaling_limit_min_cu: v.optional(
            v.pipe(
              ComputeUnitSchema,
              v.description(
                'The minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
              ),
            ),
          ),
          autoscaling_limit_max_cu: v.optional(
            v.pipe(
              ComputeUnitSchema,
              v.description(
                'The maximum number of Compute Units.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
              ),
            ),
          ),
          provisioner: v.optional(ProvisionerSchema),
          pooler_enabled: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Whether to enable connection pooling for the compute endpoint\n'),
              v.metadata({ deprecated: true }),
            ),
          ),
          pooler_mode: v.optional(EndpointPoolerModeSchema),
          disabled: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
              ),
            ),
          ),
          passwordless_access: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.\n',
              ),
            ),
          ),
          suspend_timeout_seconds: v.optional(SuspendTimeoutSecondsSchema),
        }),
      }),
    )
    .output(EndpointOperationsSchema),
  getProjectsProjectIdEndpointsEndpointId: oc
    .route({
      method: 'GET',
      path: '/projects/{project_id}/endpoints/{endpoint_id}',
      tags: ['Endpoint'],
      summary: 'Get a compute endpoint',
      description:
        "Retrieves information about the specified compute endpoint.\nA compute endpoint is a Neon compute instance.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain an `endpoint_id` by listing your project's compute endpoints.\nAn `endpoint_id` has an `ep-` prefix.\nFor information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n",
      successDescription: 'Returned information about the specified endpoint',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(EndpointResponseSchema),
  deleteProjectsProjectIdEndpointsEndpointId: oc
    .route({
      method: 'DELETE',
      path: '/projects/{project_id}/endpoints/{endpoint_id}',
      tags: ['Endpoint'],
      summary: 'Delete a compute endpoint',
      description:
        "Delete the specified compute endpoint.\nA compute endpoint is a Neon compute instance.\nDeleting a compute endpoint drops existing network connections to the compute endpoint.\nThe deletion is completed when last operation in the chain finishes successfully.\n\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain an `endpoint_id` by listing your project's compute endpoints.\nAn `endpoint_id` has an `ep-` prefix.\nFor information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n",
      successDescription: 'Deleted the specified compute endpoint',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(EndpointOperationsSchema),
  patchProjectsProjectIdEndpointsEndpointId: oc
    .route({
      method: 'PATCH',
      path: '/projects/{project_id}/endpoints/{endpoint_id}',
      tags: ['Endpoint'],
      summary: 'Update a compute endpoint',
      description:
        "Updates the specified compute endpoint.\n\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain an `endpoint_id` and `branch_id` by listing your project's compute endpoints.\nAn `endpoint_id` has an `ep-` prefix. A `branch_id` has a `br-` prefix.\n For more information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n\nIf the returned list of operations is not empty, the compute endpoint is not ready to use.\nThe client must wait for the last operation to finish before using the compute endpoint.\nIf the compute endpoint was idle before the update, it becomes active for a short period of time,\nand the control plane suspends it again after the update.\n",
      successDescription: 'Updated the specified compute endpoint',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        endpoint: v.partial(
          v.object({
            branch_id: v.pipe(
              v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
              v.description(
                'DEPRECATED: This field will be removed in a future release.\nThe destination branch ID. The destination branch must not have an exsiting read-write endpoint.\n',
              ),
              v.metadata({ deprecated: true }),
            ),
            autoscaling_limit_min_cu: v.pipe(
              ComputeUnitSchema,
              v.description(
                'The minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
              ),
            ),
            autoscaling_limit_max_cu: v.pipe(
              ComputeUnitSchema,
              v.description(
                'The maximum number of Compute Units.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
              ),
            ),
            provisioner: ProvisionerSchema,
            settings: EndpointSettingsDataSchema,
            pooler_enabled: v.pipe(
              v.boolean(),
              v.description('Whether to enable connection pooling for the compute endpoint\n'),
              v.metadata({ deprecated: true }),
            ),
            pooler_mode: EndpointPoolerModeSchema,
            disabled: v.pipe(
              v.boolean(),
              v.description(
                'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
              ),
            ),
            passwordless_access: v.pipe(
              v.boolean(),
              v.description(
                'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.\n',
              ),
            ),
            suspend_timeout_seconds: SuspendTimeoutSecondsSchema,
          }),
        ),
      }),
    )
    .output(EndpointOperationsSchema),
  postProjectsProjectIdEndpointsEndpointIdStart: oc
    .route({
      method: 'POST',
      path: '/projects/{project_id}/endpoints/{endpoint_id}/start',
      tags: ['Endpoint'],
      summary: 'Start a compute endpoint',
      description:
        "Starts a compute endpoint. The compute endpoint is ready to use\nafter the last operation in chain finishes successfully.\n\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain an `endpoint_id` by listing your project's compute endpoints.\nAn `endpoint_id` has an `ep-` prefix.\nFor information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n",
      successDescription: 'Started the specified compute endpoint',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(EndpointOperationsSchema),
  postProjectsProjectIdEndpointsEndpointIdSuspend: oc
    .route({
      method: 'POST',
      path: '/projects/{project_id}/endpoints/{endpoint_id}/suspend',
      tags: ['Endpoint'],
      summary: 'Suspend a compute endpoint',
      description:
        "Suspend the specified compute endpoint\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain an `endpoint_id` by listing your project's compute endpoints.\nAn `endpoint_id` has an `ep-` prefix.\nFor information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n",
      successDescription: 'Suspended the specified endpoint',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(EndpointOperationsSchema),
  postProjectsProjectIdEndpointsEndpointIdRestart: oc
    .route({
      method: 'POST',
      path: '/projects/{project_id}/endpoints/{endpoint_id}/restart',
      tags: ['Endpoint'],
      summary: 'Restart a compute endpoint',
      description:
        "Restart the specified compute endpoint: suspend immediately followed by start operations.\nYou can obtain a `project_id` by listing the projects for your Neon account.\nYou can obtain an `endpoint_id` by listing your project's compute endpoints.\nAn `endpoint_id` has an `ep-` prefix.\nFor information about compute endpoints, see [Manage computes](https://neon.tech/docs/manage/endpoints/).\n",
      successDescription: 'Restarted endpoint',
    })
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(EndpointOperationsSchema),
  getConsumptionHistoryAccount: oc
    .route({
      method: 'GET',
      path: '/consumption_history/account',
      tags: ['Consumption'],
      summary: 'Get account consumption metrics',
      description:
        'Retrieves consumption metrics for Scale and Business plan accounts. History begins at the time of upgrade.\nAvailable for Scale and Business plan users only.\n',
      successDescription: 'Returned consumption metrics for the Neon account',
    })
    .input(
      v.object({
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        granularity: ConsumptionHistoryGranularitySchema,
        org_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
        include_v1_metrics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ConsumptionHistoryPerAccountResponseSchema),
  getConsumptionHistoryProjects: oc
    .route({
      method: 'GET',
      path: '/consumption_history/projects',
      tags: ['Consumption'],
      summary: 'Get consumption metrics for each project',
      description:
        "Retrieves consumption metrics for Scale and Business plan projects. History begins at the time of upgrade.\nAvailable for Scale and Business plan users only.\nIssuing a call to this API does not wake a project's compute endpoint.\n",
      successDescription: 'Returned project consumption metrics for the Neon account',
    })
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        project_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.regex(/^([a-z0-9-]{1,60}(,[a-z0-9-]{1,60}){0,99})?$/))),
            v.minLength(0),
            v.maxLength(100),
          ),
        ),
        from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        to: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        granularity: ConsumptionHistoryGranularitySchema,
        org_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
        include_v1_metrics: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.intersect([ConsumptionHistoryPerProjectResponseSchema, PaginationResponseSchema])),
  getOrganizationsOrgId: oc
    .route({
      method: 'GET',
      path: '/organizations/{org_id}',
      tags: ['Organizations'],
      summary: 'Get organization details',
      description: 'Retrieves information about the specified organization.\n',
      successDescription: 'Returned information about the organization',
    })
    .input(v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(OrganizationSchema),
  getOrganizationsOrgIdApiKeys: oc
    .route({
      method: 'GET',
      path: '/organizations/{org_id}/api_keys',
      tags: ['Organizations'],
      summary: 'Get a list of organization API keys',
      description:
        'Retrieves the API keys for the specified organization.\nThe response does not include API key tokens. A token is only provided when creating an API key.\nAPI keys can also be managed in the Neon Console.\nFor more information, see [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
      successDescription: 'Returned the API keys for the specified organization',
    })
    .input(v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(
      v.pipe(
        v.array(OrgApiKeysListResponseItemSchema),
        v.metadata({
          examples: [
            [
              {
                id: 165432,
                name: 'orgkey_1',
                created_at: '2022-11-15T20:13:35Z',
                created_by: {
                  id: '629982cc-de05-43db-ae16-28f2399c4910',
                  name: 'John Smith',
                  image: 'http://link.to.image',
                },
                last_used_at: '2022-11-15T20:22:51Z',
                last_used_from_addr: '192.0.2.255',
              },
              {
                id: 165433,
                name: 'orgkey_2',
                created_at: '2022-11-15T20:12:36Z',
                created_by: {
                  id: '629982cc-de05-43db-ae16-28f2399c4910',
                  name: 'John Smith',
                  image: 'http://link.to.image',
                },
                last_used_at: '2022-11-15T20:15:04Z',
                last_used_from_addr: '192.0.2.255',
              },
            ],
          ],
        }),
      ),
    ),
  postOrganizationsOrgIdApiKeys: oc
    .route({
      method: 'POST',
      path: '/organizations/{org_id}/api_keys',
      tags: ['Organizations'],
      summary: 'Create an organization API key',
      description:
        'Creates an API key for the specified organization.\nThe `key_name` is a user-specified name for the key.\nThis method returns an `id` and `key`. The `key` is a randomly generated, 64-bit token required to access the Neon API.\nAPI keys can also be managed in the Neon Console.\nSee [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
      successDescription: 'Created an organization API key',
    })
    .input(v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(OrgApiKeyCreateResponseSchema),
  deleteOrganizationsOrgIdApiKeysKeyId: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{org_id}/api_keys/{key_id}',
      tags: ['Organizations'],
      summary: 'Revoke an organization API key',
      description:
        'Revokes the specified organization API key.\nAn API key that is no longer needed can be revoked.\nThis action cannot be reversed.\nYou can obtain `key_id` values by listing the API keys for an organization.\nAPI keys can also be managed in the Neon Console.\nSee [Manage API keys](https://neon.tech/docs/manage/api-keys/).\n',
      successDescription: 'Revoked the specified organization API key',
    })
    .input(
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        key_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(OrgApiKeyRevokeResponseSchema),
  getOrganizationsOrgIdMembers: oc
    .route({
      method: 'GET',
      path: '/organizations/{org_id}/members',
      tags: ['Organizations'],
      summary: 'Get organization members details',
      description: 'Retrieves information about the specified organization members.\n',
      successDescription: 'Returned information about organization members',
    })
    .input(v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(OrganizationMembersResponseSchema),
  getOrganizationsOrgIdMembersMemberId: oc
    .route({
      method: 'GET',
      path: '/organizations/{org_id}/members/{member_id}',
      tags: ['Organizations'],
      summary: 'Get organization member details',
      description: 'Retrieves information about the specified organization member.\n',
      successDescription: 'Returned information about the organization member',
    })
    .input(
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        member_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(MemberSchema),
  deleteOrganizationsOrgIdMembersMemberId: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{org_id}/members/{member_id}',
      tags: ['Organizations'],
      summary: 'Remove member from the organization',
      description:
        'Remove member from the organization.\nOnly an admin of the organization can perform this action.\nIf another admin is being removed, it will not be allows in case it is the only admin left in the organization.\n',
      successDescription: 'Removed organization member',
    })
    .input(
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        member_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(EmptyResponseSchema),
  patchOrganizationsOrgIdMembersMemberId: oc
    .route({
      method: 'PATCH',
      path: '/organizations/{org_id}/members/{member_id}',
      tags: ['Organizations'],
      summary: 'Update the role for an organization member',
      description: 'Only an admin can perform this action.\n',
      successDescription: 'The updated organization member',
    })
    .input(
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        member_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        role: MemberRoleSchema,
      }),
    )
    .output(MemberSchema),
  getOrganizationsOrgIdInvitations: oc
    .route({
      method: 'GET',
      path: '/organizations/{org_id}/invitations',
      tags: ['Organizations'],
      summary: 'Get organization invitation details',
      description:
        'Retrieves information about extended invitations for the specified organization\n',
      successDescription: 'Returned information about the organization invitations',
    })
    .input(v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(OrganizationInvitationsResponseSchema),
  postOrganizationsOrgIdInvitations: oc
    .route({
      method: 'POST',
      path: '/organizations/{org_id}/invitations',
      tags: ['Organizations'],
      summary: 'Create organization invitations',
      description:
        "Creates invitations for a specific organization.\nIf the invited user has an existing account, they automatically join as a member.\nIf they don't yet have an account, they are invited to create one, after which they become a member.\nEach invited user receives an email notification.\n",
      successDescription: 'The created organization invitation',
    })
    .input(
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        invitations: v.array(OrganizationInviteCreateRequestSchema),
      }),
    )
    .output(OrganizationInvitationsResponseSchema),
  getOrganizationsOrgIdVpcRegionRegionIdVpcEndpoints: oc
    .route({
      method: 'GET',
      path: '/organizations/{org_id}/vpc/region/{region_id}/vpc_endpoints',
      tags: ['Organizations'],
      summary: 'Get the list of VPC endpoints',
      description:
        'Retrieves the list of VPC endpoints for the specified organization.\nThis endpoint is under active development and its semantics may change in the future.\n',
      successDescription: 'The list of configured VPC endpoint IDs for the specified organization',
    })
    .input(
      v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)), region_id: v.string() }),
    )
    .output(VPCEndpointsResponseSchema),
  getOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId: oc
    .route({
      method: 'GET',
      path: '/organizations/{org_id}/vpc/region/{region_id}/vpc_endpoints/{vpc_endpoint_id}',
      tags: ['Organizations'],
      summary: 'Retrieve the state of a VPC endpoint configuration',
      description:
        'Retrieves detailed information about the VPC endpoint.\nThis endpoint is under active development and its semantics may change in the future.\n',
      successDescription: 'The detailed state of the VPC endpoint',
    })
    .input(
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        region_id: v.string(),
        vpc_endpoint_id: v.string(),
      }),
    )
    .output(VPCEndpointDetailsSchema),
  postOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId: oc
    .route({
      method: 'POST',
      path: '/organizations/{org_id}/vpc/region/{region_id}/vpc_endpoints/{vpc_endpoint_id}',
      tags: ['Organizations'],
      summary: 'Assign or update a VPC endpoint',
      description:
        'Assigns the specified VPC endpoint to the specified organization\nor updates the existing assignment.\nThis endpoint is under active development and its semantics may change in the future.\n',
      successDescription: 'Assigned the specified VPC endpoint to the specified organization',
    })
    .input(
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        region_id: v.string(),
        vpc_endpoint_id: v.string(),
        label: v.string(),
      }),
    ),
  deleteOrganizationsOrgIdVpcRegionRegionIdVpcEndpointsVpcEndpointId: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{org_id}/vpc/region/{region_id}/vpc_endpoints/{vpc_endpoint_id}',
      tags: ['Organizations'],
      summary: 'Delete a VPC endpoint',
      description:
        'Deletes the specified VPC endpoint from the specified organization.\nThis endpoint is under active development and its semantics may change in the future.\n',
      successDescription: 'Deleted the specified VPC endpoint from the specified organization',
    })
    .input(
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        region_id: v.string(),
        vpc_endpoint_id: v.string(),
      }),
    ),
  getRegions: oc
    .route({
      method: 'GET',
      path: '/regions',
      tags: ['Region'],
      summary: 'Get current active regions',
      description: 'Retrieves the list of supported Neon regions\n',
      successDescription: 'The list of active regions',
    })
    .output(ActiveRegionsResponseSchema),
  getUsersMe: oc
    .route({
      method: 'GET',
      path: '/users/me',
      tags: ['Users'],
      summary: 'Get current user details',
      description: 'Retrieves information about the current Neon user account.\n',
      successDescription: 'Returned information about the current user\n',
    })
    .output(CurrentUserInfoResponseSchema),
  getUsersMeOrganizations: oc
    .route({
      method: 'GET',
      path: '/users/me/organizations',
      tags: ['Users', 'Organizations'],
      summary: 'Get current user organizations list',
      description: "Retrieves information about the current Neon user's organizations\n",
      successDescription: 'Returned information about the current user organizations\n',
    })
    .output(OrganizationsResponseSchema),
  postUsersMeProjectsTransfer: oc
    .route({
      method: 'POST',
      path: '/users/me/projects/transfer',
      tags: ['Users'],
      summary: 'Transfer projects from your personal account to a specified destination account',
      description:
        'Transfers selected projects, identified by their IDs, from your personal account to a specified organization.\n',
      successDescription: 'Projects successfully transferred from personal account to organization',
    })
    .input(TransferProjectsToOrganizationRequestSchema)
    .output(EmptyResponseSchema),
}
