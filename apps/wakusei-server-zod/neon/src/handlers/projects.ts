import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AnnotationResponseSchema,
  AnnotationsMapResponseSchema,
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
  CursorPaginationResponseSchema,
  DatabaseOperationsSchema,
  DatabaseResponseSchema,
  DatabasesResponseSchema,
  DefaultEndpointSettingsSchema,
  EndpointOperationsSchema,
  EndpointPoolerModeSchema,
  EndpointResponseSchema,
  EndpointSettingsDataSchema,
  EndpointTypeSchema,
  EndpointsResponseSchema,
  JWKSCreationOperationSchema,
  JWKSSchema,
  OperationResponseSchema,
  OperationsResponseSchema,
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
  VPCEndpointsResponseSchema,
} from '../components'

export const getProjectsProjectIdOperationsOperationId = os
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
  .output(OperationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjects = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjects = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsShared = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(400),
        )
        .default(10)
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(z.intersection(ProjectsResponseSchema, PaginationResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectId = os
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
  .output(ProjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectId = os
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
  .output(ProjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProjectsProjectId = os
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
  .output(z.intersection(ProjectResponseSchema, OperationsResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdOperations = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
    }),
  )
  .output(z.intersection(OperationsResponseSchema, PaginationResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdPermissions = os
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
  .output(ProjectPermissionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdPermissions = os
  .route({
    method: 'POST',
    path: '/projects/{project_id}/permissions',
    tags: ['Project'],
    summary: 'Grant project access',
    description: 'Grants project access to the account associated with the specified email address',
    successDescription: 'Granted project access',
  })
  .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), email: z.string() }))
  .output(ProjectPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdPermissionsPermissionId = os
  .route({
    method: 'DELETE',
    path: '/projects/{project_id}/permissions/{permission_id}',
    tags: ['Project'],
    summary: 'Revoke project access',
    description:
      "Revokes project access from the user associted with the specified permisison `id`. You can retrieve a user's permission `id` by listing project access.",
    successDescription: 'Revoked project access',
  })
  .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), permission_id: z.string() }))
  .output(ProjectPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdJwks = os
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
  .output(ProjectJWKSResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdJwks = os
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
  .output(JWKSCreationOperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdJwksJwksId = os
  .route({
    method: 'DELETE',
    path: '/projects/{project_id}/jwks/{jwks_id}',
    tags: ['Project'],
    summary: 'Delete a JWKS URL',
    description: 'Deletes a JWKS URL from the specified project',
    successDescription: 'Deleted a JWKS URL from the project',
  })
  .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), jwks_id: z.string() }))
  .output(JWKSSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdConnectionUri = os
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
  .output(ConnectionURIResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdBranches = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdBranches = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdBranchesCount = os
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
  .output(BranchesCountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdBranchesBranchId = os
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
  .output(z.intersection(BranchResponseSchema, AnnotationResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdBranchesBranchId = os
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
  .output(BranchOperationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProjectsProjectIdBranchesBranchId = os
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
  .output(BranchOperationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdBranchesBranchIdRestore = os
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
  .output(BranchOperationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdBranchesBranchIdSchema = os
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
  .output(BranchSchemaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdBranchesBranchIdCompareSchema = os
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
  .output(BranchSchemaCompareResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdBranchesBranchIdSetAsDefault = os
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
  .output(BranchOperationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdBranchesBranchIdEndpoints = os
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
  .output(EndpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdBranchesBranchIdDatabases = os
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
  .output(DatabasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdBranchesBranchIdDatabases = os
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
  .output(DatabaseOperationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdBranchesBranchIdDatabasesDatabaseName = os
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
  .output(DatabaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdBranchesBranchIdDatabasesDatabaseName = os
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
  .output(DatabaseOperationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProjectsProjectIdBranchesBranchIdDatabasesDatabaseName = os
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
  .output(DatabaseOperationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdBranchesBranchIdRoles = os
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
  .output(RolesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdBranchesBranchIdRoles = os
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
  .output(RoleOperationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdBranchesBranchIdRolesRoleName = os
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
  .output(RoleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdBranchesBranchIdRolesRoleName = os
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
  .output(RoleOperationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPassword = os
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
  .output(RolePasswordResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdBranchesBranchIdRolesRoleNameResetPassword = os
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
  .output(RoleOperationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdVpcEndpoints = os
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
  .output(VPCEndpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdVpcEndpointsVpcEndpointId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdVpcEndpointsVpcEndpointId = os
  .route({
    method: 'DELETE',
    path: '/projects/{project_id}/vpc_endpoints/{vpc_endpoint_id}',
    tags: ['Project'],
    summary: 'Delete a VPC endpoint',
    description:
      'Deletes the specified VPC endpoint restriction from the specified project.\nThis endpoint is under active development and its semantics may change in the future.\n',
    successDescription: 'Deleted the specified VPC endpoint restriction from the specified project',
  })
  .input(
    z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), vpc_endpoint_id: z.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdEndpoints = os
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
  .output(EndpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdEndpoints = os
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
  .output(EndpointOperationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsProjectIdEndpointsEndpointId = os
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
  .output(EndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsProjectIdEndpointsEndpointId = os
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
  .output(EndpointOperationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProjectsProjectIdEndpointsEndpointId = os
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
  .output(EndpointOperationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdEndpointsEndpointIdStart = os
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
  .output(EndpointOperationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdEndpointsEndpointIdSuspend = os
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
  .output(EndpointOperationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsProjectIdEndpointsEndpointIdRestart = os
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
  .output(EndpointOperationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
