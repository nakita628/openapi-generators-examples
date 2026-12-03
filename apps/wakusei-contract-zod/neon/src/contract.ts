import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.array(ApiKeysListResponseItemSchema).meta({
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
    .input(z.object({ key_id: z.coerce.bigint().pipe(z.int64()) }))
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
    .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), operation_id: z.uuid() }))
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
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(400),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
        org_id: z
          .string()
          .regex(/^[a-z0-9-]{1,60}$/)
          .exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          z.intersection(ProjectsResponseSchema, PaginationResponseSchema),
          ProjectsApplicationsMapResponseSchema,
        ),
        ProjectsIntegrationsMapResponseSchema,
      ),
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
      z.intersection(
        z.intersection(
          z.intersection(
            z.intersection(
              z.intersection(
                z.intersection(ProjectResponseSchema, ConnectionURIsResponseSchema),
                RolesResponseSchema,
              ),
              DatabasesResponseSchema,
            ),
            OperationsResponseSchema,
          ),
          BranchResponseSchema,
        ),
        EndpointsResponseSchema,
      ),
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
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(400),
          )
          .default(10)
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(z.intersection(ProjectsResponseSchema, PaginationResponseSchema)),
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
    .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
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
    .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        project: z.object({
          settings: ProjectSettingsDataSchema.exactOptional(),
          name: z.string().meta({ description: 'The project name' }).exactOptional(),
          default_endpoint_settings: DefaultEndpointSettingsSchema.exactOptional(),
          history_retention_seconds: z
            .int32()
            .min(0)
            .max(2592000)
            .meta({
              description:
                'The number of seconds to retain the shared history for all branches in this project.\nThe default is 1 day (604800 seconds).\n',
            })
            .exactOptional(),
        }),
      }),
    )
    .output(z.intersection(ProjectResponseSchema, OperationsResponseSchema)),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
      }),
    )
    .output(z.intersection(OperationsResponseSchema, PaginationResponseSchema)),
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
    .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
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
    .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), email: z.string() }))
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
      z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), permission_id: z.string() }),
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
    .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        jwks_url: z.string().meta({ description: 'The URL that lists the JWKS' }),
        provider_name: z
          .string()
          .meta({
            description: 'The name of the authentication provider (e.g., Clerk, Stytch, Auth0)',
          }),
        branch_id: z
          .string()
          .regex(/^[a-z0-9-]{1,60}$/)
          .meta({ description: 'Branch ID' })
          .exactOptional(),
        jwt_audience: z
          .string()
          .meta({ description: 'The name of the required JWT Audience to be used' })
          .exactOptional(),
        role_names: z
          .array(z.string())
          .min(1)
          .max(10)
          .meta({ description: 'The roles the JWKS should be mapped to' }),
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
    .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), jwks_id: z.string() }))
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z
          .string()
          .regex(/^[a-z0-9-]{1,60}$/)
          .exactOptional(),
        endpoint_id: z
          .string()
          .regex(/^[a-z0-9-]{1,60}$/)
          .exactOptional(),
        database_name: z.string(),
        role_name: z.string(),
        pooled: z.stringbool().exactOptional(),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        search: z.string().exactOptional(),
        sort_by: z.enum(['name', 'created_at', 'updated_at']).default('updated_at').exactOptional(),
        cursor: z.string().exactOptional(),
        sort_order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(BranchesResponseSchema, AnnotationsMapResponseSchema),
        CursorPaginationResponseSchema,
      ),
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
    .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
    .output(
      z.intersection(
        z.intersection(
          z.intersection(
            z.intersection(
              z.intersection(BranchResponseSchema, EndpointsResponseSchema),
              OperationsResponseSchema,
            ),
            RolesResponseSchema,
          ),
          DatabasesResponseSchema,
        ),
        ConnectionURIsOptionalResponseSchema,
      ),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        search: z.string().exactOptional(),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(z.intersection(BranchResponseSchema, AnnotationResponseSchema)),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch: z.object({
          name: z.string().exactOptional(),
          protected: z.boolean().exactOptional(),
        }),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        source_branch_id: z
          .string()
          .regex(/^[a-z0-9-]{1,60}$/)
          .meta({
            description:
              "The `branch_id` of the restore source branch.\nIf `source_timestamp` and `source_lsn` are omitted, the branch will be restored to head.\nIf `source_branch_id` is equal to the branch's id, `source_timestamp` or `source_lsn` is required.\n",
          }),
        source_lsn: z
          .string()
          .meta({
            description:
              'A Log Sequence Number (LSN) on the source branch. The branch will be restored with data from this LSN.\n',
          })
          .exactOptional(),
        source_timestamp: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'A timestamp identifying a point in time on the source branch. The branch will be restored with data starting from this point in time.\nThe timestamp must be provided in ISO 8601 format; for example: `2024-02-26T12:00:00Z`.\n',
          })
          .exactOptional(),
        preserve_under_name: z
          .string()
          .meta({
            description:
              'If not empty, the previous state of the branch will be saved to a branch with this name.\nIf the branch has children or the `source_branch_id` is equal to the branch id, this field is required. All existing child branches will be moved to the newly created branch under the name `preserve_under_name`.\n',
          })
          .exactOptional(),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        db_name: z.string(),
        lsn: z.string().exactOptional(),
        timestamp: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2022-11-30T20:09:48Z'] })
          .exactOptional(),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        base_branch_id: z
          .string()
          .regex(/^[a-z0-9-]{1,60}$/)
          .exactOptional(),
        db_name: z.string(),
        lsn: z.string().exactOptional(),
        timestamp: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2022-11-30T20:09:48Z'] })
          .exactOptional(),
        base_lsn: z.string().exactOptional(),
        base_timestamp: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2022-11-30T20:09:48Z'] })
          .exactOptional(),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        database: z.object({
          name: z.string().meta({ description: 'The name of the datbase\n' }),
          owner_name: z
            .string()
            .meta({ description: 'The name of the role that owns the database\n' }),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        database_name: z.string(),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        database_name: z.string(),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        database_name: z.string(),
        database: z.object({
          name: z.string().meta({ description: 'The name of the database\n' }).exactOptional(),
          owner_name: z
            .string()
            .meta({ description: 'The name of the role that owns the database\n' })
            .exactOptional(),
        }),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        role: z.object({
          name: z
            .string()
            .meta({ description: 'The role name. Cannot exceed 63 bytes in length.\n' }),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        role_name: z.string(),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        role_name: z.string(),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        role_name: z.string(),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        role_name: z.string(),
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
    .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        vpc_endpoint_id: z.string(),
        label: z.string(),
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
      z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), vpc_endpoint_id: z.string() }),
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
    .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        endpoint: z.object({
          branch_id: z
            .string()
            .regex(/^[a-z0-9-]{1,60}$/)
            .meta({
              description: 'The ID of the branch the compute endpoint will be associated with\n',
            }),
          region_id: z
            .string()
            .meta({
              description:
                "The region where the compute endpoint will be created. Only the project's `region_id` is permitted.\n",
            })
            .exactOptional(),
          type: EndpointTypeSchema,
          settings: EndpointSettingsDataSchema.exactOptional(),
          autoscaling_limit_min_cu: ComputeUnitSchema.meta({
            description:
              'The minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
          }).exactOptional(),
          autoscaling_limit_max_cu: ComputeUnitSchema.meta({
            description:
              'The maximum number of Compute Units.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
          }).exactOptional(),
          provisioner: ProvisionerSchema.exactOptional(),
          pooler_enabled: z
            .boolean()
            .meta({
              description: 'Whether to enable connection pooling for the compute endpoint\n',
              deprecated: true,
            })
            .exactOptional(),
          pooler_mode: EndpointPoolerModeSchema.exactOptional(),
          disabled: z
            .boolean()
            .meta({
              description:
                'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
            })
            .exactOptional(),
          passwordless_access: z
            .boolean()
            .meta({
              description:
                'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.\n',
            })
            .exactOptional(),
          suspend_timeout_seconds: SuspendTimeoutSecondsSchema.exactOptional(),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        endpoint: z.object({
          branch_id: z
            .string()
            .regex(/^[a-z0-9-]{1,60}$/)
            .meta({
              description:
                'DEPRECATED: This field will be removed in a future release.\nThe destination branch ID. The destination branch must not have an exsiting read-write endpoint.\n',
              deprecated: true,
            })
            .exactOptional(),
          autoscaling_limit_min_cu: ComputeUnitSchema.meta({
            description:
              'The minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
          }).exactOptional(),
          autoscaling_limit_max_cu: ComputeUnitSchema.meta({
            description:
              'The maximum number of Compute Units.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
          }).exactOptional(),
          provisioner: ProvisionerSchema.exactOptional(),
          settings: EndpointSettingsDataSchema.exactOptional(),
          pooler_enabled: z
            .boolean()
            .meta({
              description: 'Whether to enable connection pooling for the compute endpoint\n',
              deprecated: true,
            })
            .exactOptional(),
          pooler_mode: EndpointPoolerModeSchema.exactOptional(),
          disabled: z
            .boolean()
            .meta({
              description:
                'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
            })
            .exactOptional(),
          passwordless_access: z
            .boolean()
            .meta({
              description:
                'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.\n',
            })
            .exactOptional(),
          suspend_timeout_seconds: SuspendTimeoutSecondsSchema.exactOptional(),
        }),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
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
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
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
      z.object({
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        granularity: ConsumptionHistoryGranularitySchema,
        org_id: z
          .string()
          .regex(/^[a-z0-9-]{1,60}$/)
          .exactOptional(),
        include_v1_metrics: z.stringbool().exactOptional(),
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
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        project_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.string().regex(/^([a-z0-9-]{1,60}(,[a-z0-9-]{1,60}){0,99})?$/))
              .min(0)
              .max(100),
          )
          .exactOptional(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
        granularity: ConsumptionHistoryGranularitySchema,
        org_id: z
          .string()
          .regex(/^[a-z0-9-]{1,60}$/)
          .exactOptional(),
        include_v1_metrics: z.stringbool().exactOptional(),
      }),
    )
    .output(z.intersection(ConsumptionHistoryPerProjectResponseSchema, PaginationResponseSchema)),
  getOrganizationsOrgId: oc
    .route({
      method: 'GET',
      path: '/organizations/{org_id}',
      tags: ['Organizations'],
      summary: 'Get organization details',
      description: 'Retrieves information about the specified organization.\n',
      successDescription: 'Returned information about the organization',
    })
    .input(z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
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
    .input(z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
    .output(
      z.array(OrgApiKeysListResponseItemSchema).meta({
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
    .input(z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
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
      z.object({
        org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        key_id: z.coerce.bigint().pipe(z.int64()),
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
    .input(z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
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
    .input(z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/), member_id: z.uuid() }))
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
    .input(z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/), member_id: z.uuid() }))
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
      z.object({
        org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        member_id: z.uuid(),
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
    .input(z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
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
      z.object({
        org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        invitations: z.array(OrganizationInviteCreateRequestSchema),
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
    .input(z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/), region_id: z.string() }))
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
      z.object({
        org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        region_id: z.string(),
        vpc_endpoint_id: z.string(),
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
      z.object({
        org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        region_id: z.string(),
        vpc_endpoint_id: z.string(),
        label: z.string(),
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
      z.object({
        org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        region_id: z.string(),
        vpc_endpoint_id: z.string(),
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
