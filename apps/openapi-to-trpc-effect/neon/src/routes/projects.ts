import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          operation_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(400),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
          org_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/))),
          timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = ProjectsResponseSchema
          const M1 = PaginationResponseSchema
          const M2 = ProjectsApplicationsMapResponseSchema
          const M3 = ProjectsIntegrationsMapResponseSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
            Schema.is(M0)(input) &&
            Schema.is(M1)(input) &&
            Schema.is(M2)(input) &&
            Schema.is(M3)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                  Schema.decodeUnknownEffect(M3)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
    .input(Schema.toStandardSchemaV1(ProjectCreateRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = ProjectResponseSchema
          const M1 = ConnectionURIsResponseSchema
          const M2 = RolesResponseSchema
          const M3 = DatabasesResponseSchema
          const M4 = OperationsResponseSchema
          const M5 = BranchResponseSchema
          const M6 = EndpointsResponseSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type &
            typeof M1.Type &
            typeof M2.Type &
            typeof M3.Type &
            typeof M4.Type &
            typeof M5.Type &
            typeof M6.Type =>
            Schema.is(M0)(input) &&
            Schema.is(M1)(input) &&
            Schema.is(M2)(input) &&
            Schema.is(M3)(input) &&
            Schema.is(M4)(input) &&
            Schema.is(M5)(input) &&
            Schema.is(M6)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                  Schema.decodeUnknownEffect(M3)(input),
                  Schema.decodeUnknownEffect(M4)(input),
                  Schema.decodeUnknownEffect(M5)(input),
                  Schema.decodeUnknownEffect(M6)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsShared: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(400),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = ProjectsResponseSchema
          const M1 = PaginationResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          project: Schema.Struct({
            settings: Schema.optionalKey(ProjectSettingsDataSchema),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'The project name' })),
            default_endpoint_settings: Schema.optionalKey(DefaultEndpointSettingsSchema),
            history_retention_seconds: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(2592000),
              ).annotate({
                description:
                  'The number of seconds to retain the shared history for all branches in this project.\nThe default is 1 day (604800 seconds).\n',
              }),
            ),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = ProjectResponseSchema
          const M1 = OperationsResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdOperations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = OperationsResponseSchema
          const M1 = PaginationResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectPermissionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          email: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectPermissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdPermissionsPermissionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          permission_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectPermissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdJwks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectJWKSResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdJwks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          jwks_url: Schema.String.annotate({ description: 'The URL that lists the JWKS' }),
          provider_name: Schema.String.annotate({
            description: 'The name of the authentication provider (e.g., Clerk, Stytch, Auth0)',
          }),
          branch_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
              description: 'Branch ID',
            }),
          ),
          jwt_audience: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the required JWT Audience to be used',
            }),
          ),
          role_names: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1), Schema.isMaxLength(10))
            .annotate({ description: 'The roles the JWKS should be mapped to' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JWKSCreationOperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdJwksJwksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          jwks_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JWKSSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdConnectionUri: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/))),
          endpoint_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          ),
          database_name: Schema.String,
          role_name: Schema.String,
          pooled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectionURIResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          search: Schema.optionalKey(Schema.String),
          sort_by: Schema.Literals(['name', 'created_at', 'updated_at']).pipe(
            Schema.withDecodingDefault(Effect.succeed('updated_at')),
          ),
          cursor: Schema.optionalKey(Schema.String),
          sort_order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10000),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BranchesResponseSchema
          const M1 = AnnotationsMapResponseSchema
          const M2 = CursorPaginationResponseSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          body: (() => {
            const M0 = BranchCreateRequestSchema
            const M1 = AnnotationCreateValueRequestSchema
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BranchResponseSchema
          const M1 = EndpointsResponseSchema
          const M2 = OperationsResponseSchema
          const M3 = RolesResponseSchema
          const M4 = DatabasesResponseSchema
          const M5 = ConnectionURIsOptionalResponseSchema
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type &
            typeof M1.Type &
            typeof M2.Type &
            typeof M3.Type &
            typeof M4.Type &
            typeof M5.Type =>
            Schema.is(M0)(input) &&
            Schema.is(M1)(input) &&
            Schema.is(M2)(input) &&
            Schema.is(M3)(input) &&
            Schema.is(M4)(input) &&
            Schema.is(M5)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                  Schema.decodeUnknownEffect(M3)(input),
                  Schema.decodeUnknownEffect(M4)(input),
                  Schema.decodeUnknownEffect(M5)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchesCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = BranchResponseSchema
          const M1 = AnnotationResponseSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdBranchesBranchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchOperationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdBranchesBranchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            protected: Schema.optionalKey(Schema.Boolean),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchOperationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranchesBranchIdRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          source_branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
            description:
              "The `branch_id` of the restore source branch.\nIf `source_timestamp` and `source_lsn` are omitted, the branch will be restored to head.\nIf `source_branch_id` is equal to the branch's id, `source_timestamp` or `source_lsn` is required.\n",
          }),
          source_lsn: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A Log Sequence Number (LSN) on the source branch. The branch will be restored with data from this LSN.\n',
            }),
          ),
          source_timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'A timestamp identifying a point in time on the source branch. The branch will be restored with data starting from this point in time.\nThe timestamp must be provided in ISO 8601 format; for example: `2024-02-26T12:00:00Z`.\n',
            }),
          ),
          preserve_under_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If not empty, the previous state of the branch will be saved to a branch with this name.\nIf the branch has children or the `source_branch_id` is equal to the branch id, this field is required. All existing child branches will be moved to the newly created branch under the name `preserve_under_name`.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchOperationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdSchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          db_name: Schema.String,
          lsn: Schema.optionalKey(Schema.String),
          timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-11-30T20:09:48Z'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchSchemaResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdCompareSchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          base_branch_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          ),
          db_name: Schema.String,
          lsn: Schema.optionalKey(Schema.String),
          timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-11-30T20:09:48Z'] }),
          ),
          base_lsn: Schema.optionalKey(Schema.String),
          base_timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2022-11-30T20:09:48Z'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchSchemaCompareResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranchesBranchIdSetAsDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchOperationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdDatabases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatabasesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranchesBranchIdDatabases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          database: Schema.Struct({
            name: Schema.String.annotate({ description: 'The name of the datbase\n' }),
            owner_name: Schema.String.annotate({
              description: 'The name of the role that owns the database\n',
            }),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatabaseOperationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdDatabasesDatabaseName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          database_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatabaseResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdBranchesBranchIdDatabasesDatabaseName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          database_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatabaseOperationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdBranchesBranchIdDatabasesDatabaseName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          database_name: Schema.String,
          database: Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'The name of the database\n' }),
            ),
            owner_name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the role that owns the database\n',
              }),
            ),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatabaseOperationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RolesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranchesBranchIdRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          role: Schema.Struct({
            name: Schema.String.annotate({
              description: 'The role name. Cannot exceed 63 bytes in length.\n',
            }),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleOperationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdRolesRoleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          role_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdBranchesBranchIdRolesRoleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          role_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleOperationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdBranchesBranchIdRolesRoleNameRevealPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          role_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RolePasswordResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdBranchesBranchIdRolesRoleNameResetPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          role_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleOperationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdVpcEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VPCEndpointsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdVpcEndpointsVpcEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          vpc_endpoint_id: Schema.String,
          label: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdVpcEndpointsVpcEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          vpc_endpoint_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          endpoint: Schema.Struct({
            branch_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
              description: 'The ID of the branch the compute endpoint will be associated with\n',
            }),
            region_id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The region where the compute endpoint will be created. Only the project's `region_id` is permitted.\n",
              }),
            ),
            type: EndpointTypeSchema,
            settings: Schema.optionalKey(EndpointSettingsDataSchema),
            autoscaling_limit_min_cu: Schema.optionalKey(
              ComputeUnitSchema.annotate({
                description:
                  'The minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
              }),
            ),
            autoscaling_limit_max_cu: Schema.optionalKey(
              ComputeUnitSchema.annotate({
                description:
                  'The maximum number of Compute Units.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
              }),
            ),
            provisioner: Schema.optionalKey(ProvisionerSchema),
            pooler_enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether to enable connection pooling for the compute endpoint\n',
                jsonSchemaDeprecated: true,
              }),
            ),
            pooler_mode: Schema.optionalKey(EndpointPoolerModeSchema),
            disabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
              }),
            ),
            passwordless_access: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.\n',
              }),
            ),
            suspend_timeout_seconds: Schema.optionalKey(SuspendTimeoutSecondsSchema),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointOperationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdEndpointsEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdEndpointsEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointOperationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectIdEndpointsEndpointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          endpoint: Schema.Struct({
            branch_id: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)).annotate({
                description:
                  'DEPRECATED: This field will be removed in a future release.\nThe destination branch ID. The destination branch must not have an exsiting read-write endpoint.\n',
                jsonSchemaDeprecated: true,
              }),
            ),
            autoscaling_limit_min_cu: Schema.optionalKey(
              ComputeUnitSchema.annotate({
                description:
                  'The minimum number of Compute Units. The minimum value is `0.25`.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
              }),
            ),
            autoscaling_limit_max_cu: Schema.optionalKey(
              ComputeUnitSchema.annotate({
                description:
                  'The maximum number of Compute Units.\nSee [Compute size and Autoscaling configuration](https://neon.tech/docs/manage/endpoints#compute-size-and-autoscaling-configuration)\nfor more information.\n',
              }),
            ),
            provisioner: Schema.optionalKey(ProvisionerSchema),
            settings: Schema.optionalKey(EndpointSettingsDataSchema),
            pooler_enabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether to enable connection pooling for the compute endpoint\n',
                jsonSchemaDeprecated: true,
              }),
            ),
            pooler_mode: Schema.optionalKey(EndpointPoolerModeSchema),
            disabled: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether to restrict connections to the compute endpoint.\nEnabling this option schedules a suspend compute operation.\nA disabled compute endpoint cannot be enabled by a connection or\nconsole action. However, the compute endpoint is periodically\nenabled by check_availability operations.\n',
              }),
            ),
            passwordless_access: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'NOT YET IMPLEMENTED. Whether to permit passwordless access to the compute endpoint.\n',
              }),
            ),
            suspend_timeout_seconds: Schema.optionalKey(SuspendTimeoutSecondsSchema),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointOperationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdEndpointsEndpointIdStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointOperationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdEndpointsEndpointIdSuspend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointOperationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdEndpointsEndpointIdRestart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          endpoint_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointOperationsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
