import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AnnotationCreateValueRequestSchema,
  AnnotationResponseSchema,
  AnnotationsMapResponseSchema,
  BranchCreateRequestSchema,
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

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjectsProjectIdOperationsOperationId: t.procedure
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
    .output(OperationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjects: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(400)), 10),
        search: v.optional(v.string()),
        org_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
        timeout: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.intersect([
        ProjectsResponseSchema,
        PaginationResponseSchema,
        ProjectsApplicationsMapResponseSchema,
        ProjectsIntegrationsMapResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsShared: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(400)), 10),
        search: v.optional(v.string()),
      }),
    )
    .output(v.intersect([ProjectsResponseSchema, PaginationResponseSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectId: t.procedure
    .input(v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(ProjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectId: t.procedure
    .input(v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(ProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectId: t.procedure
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
    .output(v.intersect([ProjectResponseSchema, OperationsResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdOperations: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(v.intersect([OperationsResponseSchema, PaginationResponseSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdPermissions: t.procedure
    .input(v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(ProjectPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdPermissions: t.procedure
    .input(
      v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)), email: v.string() }),
    )
    .output(ProjectPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdPermissionsPermissionId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        permission_id: v.string(),
      }),
    )
    .output(ProjectPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdJwks: t.procedure
    .input(v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(ProjectJWKSResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdJwks: t.procedure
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
    .output(JWKSCreationOperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdJwksJwksId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        jwks_id: v.string(),
      }),
    )
    .output(JWKSSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdConnectionUri: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
        endpoint_id: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/))),
        database_name: v.string(),
        role_name: v.string(),
        pooled: v.optional(v.boolean()),
      }),
    )
    .output(ConnectionURIResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranches: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        search: v.optional(v.string()),
        sort_by: v.optional(v.picklist(['name', 'created_at', 'updated_at']), 'updated_at'),
        cursor: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000))),
      }),
    )
    .output(
      v.intersect([
        BranchesResponseSchema,
        AnnotationsMapResponseSchema,
        CursorPaginationResponseSchema,
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranches: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        body: v.intersect([BranchCreateRequestSchema, AnnotationCreateValueRequestSchema]),
      }),
    )
    .output(
      v.intersect([
        BranchResponseSchema,
        EndpointsResponseSchema,
        OperationsResponseSchema,
        RolesResponseSchema,
        DatabasesResponseSchema,
        ConnectionURIsOptionalResponseSchema,
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesCount: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        search: v.optional(v.string()),
      }),
    )
    .output(BranchesCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(v.intersect([BranchResponseSchema, AnnotationResponseSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdBranchesBranchId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(BranchOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdBranchesBranchId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch: v.partial(v.object({ name: v.string(), protected: v.boolean() })),
      }),
    )
    .output(BranchOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranchesBranchIdRestore: t.procedure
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
    .output(BranchOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdSchema: t.procedure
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
    .output(BranchSchemaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdCompareSchema: t.procedure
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
    .output(BranchSchemaCompareResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranchesBranchIdSetAsDefault: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(BranchOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdEndpoints: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(EndpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdDatabases: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(DatabasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranchesBranchIdDatabases: t.procedure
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
    .output(DatabaseOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdDatabasesDatabaseName: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        database_name: v.string(),
      }),
    )
    .output(DatabaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdBranchesBranchIdDatabasesDatabaseName: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        database_name: v.string(),
      }),
    )
    .output(DatabaseOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdBranchesBranchIdDatabasesDatabaseName: t.procedure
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
    .output(DatabaseOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdRoles: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(RolesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranchesBranchIdRoles: t.procedure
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
    .output(RoleOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdRolesRoleName: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        role_name: v.string(),
      }),
    )
    .output(RoleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdBranchesBranchIdRolesRoleName: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        role_name: v.string(),
      }),
    )
    .output(RoleOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPassword: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        role_name: v.string(),
      }),
    )
    .output(RolePasswordResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranchesBranchIdRolesRoleNameResetPassword: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        branch_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        role_name: v.string(),
      }),
    )
    .output(RoleOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdVpcEndpoints: t.procedure
    .input(v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(VPCEndpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdVpcEndpointsVpcEndpointId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        vpc_endpoint_id: v.string(),
        label: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdVpcEndpointsVpcEndpointId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        vpc_endpoint_id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdEndpoints: t.procedure
    .input(v.object({ project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) }))
    .output(EndpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdEndpoints: t.procedure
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
    .output(EndpointOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdEndpointsEndpointId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(EndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdEndpointsEndpointId: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(EndpointOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdEndpointsEndpointId: t.procedure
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
    .output(EndpointOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdEndpointsEndpointIdStart: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(EndpointOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdEndpointsEndpointIdSuspend: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(EndpointOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdEndpointsEndpointIdRestart: t.procedure
    .input(
      v.object({
        project_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        endpoint_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
      }),
    )
    .output(EndpointOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
