import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), operation_id: z.uuid() }))
    .output(OperationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjects: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z.int().min(1).max(400).default(10).exactOptional(),
        search: z.string().exactOptional(),
        org_id: z
          .string()
          .regex(/^[a-z0-9-]{1,60}$/)
          .exactOptional(),
        timeout: z.int().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsShared: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z.int().min(1).max(400).default(10).exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(z.intersection(ProjectsResponseSchema, PaginationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectId: t.procedure
    .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
    .output(ProjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectId: t.procedure
    .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
    .output(ProjectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdOperations: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z.int().min(1).max(1000).exactOptional(),
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(z.intersection(OperationsResponseSchema, PaginationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdPermissions: t.procedure
    .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
    .output(ProjectPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdPermissions: t.procedure
    .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), email: z.string() }))
    .output(ProjectPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdPermissionsPermissionId: t.procedure
    .input(
      z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), permission_id: z.string() }),
    )
    .output(ProjectPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdJwks: t.procedure
    .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
    .output(ProjectJWKSResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdJwks: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdJwksJwksId: t.procedure
    .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), jwks_id: z.string() }))
    .output(JWKSSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdConnectionUri: t.procedure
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
        pooled: z.boolean().exactOptional(),
      }),
    )
    .output(ConnectionURIResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranches: t.procedure
    .input(
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        search: z.string().exactOptional(),
        sort_by: z.enum(['name', 'created_at', 'updated_at']).default('updated_at').exactOptional(),
        cursor: z.string().exactOptional(),
        sort_order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        limit: z.int().min(1).max(10000).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(BranchesResponseSchema, AnnotationsMapResponseSchema),
        CursorPaginationResponseSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranches: t.procedure
    .input(
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        body: z.intersection(BranchCreateRequestSchema, AnnotationCreateValueRequestSchema),
      }),
    )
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesCount: t.procedure
    .input(
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        search: z.string().exactOptional(),
      }),
    )
    .output(BranchesCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchId: t.procedure
    .input(
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(z.intersection(BranchResponseSchema, AnnotationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdBranchesBranchId: t.procedure
    .input(
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(BranchOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdBranchesBranchId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranchesBranchIdRestore: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdSchema: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdCompareSchema: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranchesBranchIdSetAsDefault: t.procedure
    .input(
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(BranchOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdEndpoints: t.procedure
    .input(
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(EndpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdDatabases: t.procedure
    .input(
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(DatabasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranchesBranchIdDatabases: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdDatabasesDatabaseName: t.procedure
    .input(
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        database_name: z.string(),
      }),
    )
    .output(DatabaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdBranchesBranchIdDatabasesDatabaseName: t.procedure
    .input(
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        database_name: z.string(),
      }),
    )
    .output(DatabaseOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdBranchesBranchIdDatabasesDatabaseName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdRoles: t.procedure
    .input(
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(RolesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranchesBranchIdRoles: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdRolesRoleName: t.procedure
    .input(
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        role_name: z.string(),
      }),
    )
    .output(RoleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdBranchesBranchIdRolesRoleName: t.procedure
    .input(
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        role_name: z.string(),
      }),
    )
    .output(RoleOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPassword: t.procedure
    .input(
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        role_name: z.string(),
      }),
    )
    .output(RolePasswordResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranchesBranchIdRolesRoleNameResetPassword: t.procedure
    .input(
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        branch_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        role_name: z.string(),
      }),
    )
    .output(RoleOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdVpcEndpoints: t.procedure
    .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
    .output(VPCEndpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdVpcEndpointsVpcEndpointId: t.procedure
    .input(
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        vpc_endpoint_id: z.string(),
        label: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdVpcEndpointsVpcEndpointId: t.procedure
    .input(
      z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/), vpc_endpoint_id: z.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdEndpoints: t.procedure
    .input(z.object({ project_id: z.string().regex(/^[a-z0-9-]{1,60}$/) }))
    .output(EndpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdEndpoints: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdEndpointsEndpointId: t.procedure
    .input(
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(EndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdEndpointsEndpointId: t.procedure
    .input(
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(EndpointOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdEndpointsEndpointId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdEndpointsEndpointIdStart: t.procedure
    .input(
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(EndpointOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdEndpointsEndpointIdSuspend: t.procedure
    .input(
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(EndpointOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdEndpointsEndpointIdRestart: t.procedure
    .input(
      z.object({
        project_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        endpoint_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
      }),
    )
    .output(EndpointOperationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
