import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AdminDefaultTemplateCreateRequestSchema,
  AdminDefaultTemplateSchema,
  AdminSandboxBuildListSchema,
  AdminSandboxBuildRestoreResultSchema,
  AdminSandboxBuildStatusGroupSchema,
  AdminSandboxOverviewSchema,
  AdminTeamBanResultSchema,
  AdminTeamListRequestSchema,
  AdminTeamListSchema,
  AdminTeamSchedulingLabelsSchema,
  AdminTeamSchema,
  AdminTeamsBanRequestSchema,
  AdminTeamsBanResultSchema,
  AdminTemplateAliasCreateRequestSchema,
  AdminTemplateAliasDeletedSchema,
  AdminTemplateAliasResolveRequestSchema,
  AdminTemplateAliasResolveResponseSchema,
  AdminTemplateAliasSchema,
  AdminTemplateAliasesSchema,
  AdminTemplateLookupSchema,
  BuildInfoSchema,
  BuildStatusSchema,
  BuildsListResponseSchema,
  BuildsStatusesResponseSchema,
  ClusterTeamCountListSchema,
  ClusterTeamListResponseSchema,
  ManagementClusterProjectsSchema,
  ManagementDecidedAtSchema,
  ManagementProjectMemberIdentitySchema,
  ManagementProjectSchema,
  OrderDirectionSchema,
  ProjectSettingsSchema,
  SandboxRecordSchema,
  TeamLimitsResponseSchema,
  TeamStatusResponseSchema,
  TelemetryNamesSchema,
  TemplateSearchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const unstableRouter = t.router({
  getUnstableTeamsTeamIDStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String })))
    .output(Schema.toStandardSchemaV1(TeamStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableTeamsTeamIDLimits: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String })))
    .output(Schema.toStandardSchemaV1(TeamLimitsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableSandboxesSandboxIDRecord: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })))
    .output(Schema.toStandardSchemaV1(SandboxRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableTemplatesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ),
          ),
          sort: Schema.Literals([
            'created_at_desc',
            'created_at_asc',
            'updated_at_desc',
            'updated_at_asc',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('created_at_desc'))),
          public: Schema.optionalKey(Schema.Boolean),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TemplateSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableBuilds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          build_id_or_template: Schema.optionalKey(Schema.String),
          statuses: Schema.optionalKey(Schema.Array(BuildStatusSchema)),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableBuildsStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          build_ids: Schema.Array(Schema.String.check(Schema.isUUID())).check(
            Schema.isMaxLength(100),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BuildsStatusesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableBuildsBuildID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ buildID: Schema.String })))
    .output(Schema.toStandardSchemaV1(BuildInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableAdminSandboxesSandboxIDOverview: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })))
    .output(Schema.toStandardSchemaV1(AdminSandboxOverviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableAdminSandboxesSandboxIDBuilds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxID: Schema.String,
          statusGroup: Schema.optionalKey(Schema.Array(AdminSandboxBuildStatusGroupSchema)),
          tag: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).pipe(Schema.withDecodingDefault(Effect.succeed('default'))),
          order: Schema.optionalKey(OrderDirectionSchema),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          offset: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminSandboxBuildListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnstableAdminSandboxesSandboxIDBuildsRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxID: Schema.String,
          buildID: Schema.String.check(Schema.isUUID()).annotate({
            description:
              "Build to make current. It must be ready and already assigned to the\nsandbox's snapshot template under the default tag.\n",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminSandboxBuildRestoreResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableManagementTelemetryNames: t.procedure
    .output(Schema.toStandardSchemaV1(TelemetryNamesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUnstableManagementClustersClusterID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUnstableManagementClustersClusterIDRegistration: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableManagementClustersClusterIDProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(ManagementClusterProjectsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableManagementClustersClusterIDDeletion: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableManagementClustersClusterIDDestroyReadiness: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ clusterID: Schema.String.check(Schema.isUUID()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableManagementProjectsProjectID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.String.check(Schema.isUUID()),
          cluster_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                "Remote cluster fixed at creation. Omit to create a local project or to preserve an existing project's cluster. A different cluster returns 409. The response reports the stored cluster; local projects omit it.",
            }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          slug: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 63, {
              expected: 'a string of at most 63 characters',
            }),
          ).annotate({
            description:
              'Changing it renames the project, and its template names follow: each name held under an earlier slug is also given under the new one, and the old names keep working. A name the new slug already holds is left as it is. A slug already held on this control plane is a 409, on a rename as much as on a create.',
          }),
          email: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'Contact address recorded on the project.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ManagementProjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUnstableManagementProjectsProjectID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ projectID: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableManagementProjectsProjectIDMembersUserID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.String.check(Schema.isUUID()),
          userID: Schema.String.check(Schema.isUUID()),
          revision: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            ),
          present: Schema.Boolean,
          is_default: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "Whether this membership is the user's default team. Omitted requests from older sources remain non-default.",
          }),
          role: Schema.optionalKey(
            Schema.Literals(['owner', 'member', 'viewer']).annotate({
              description:
                "The member's effective role on the project. A viewer may only read. An omitted role keeps the stored one, and a new member without one is stored as member.",
            }),
          ),
          identities: Schema.optionalKey(
            Schema.Array(ManagementProjectMemberIdentitySchema).check(Schema.isMaxLength(16)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableManagementProjectsProjectIDLimits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.String.check(Schema.isUUID()),
          revision: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
            .annotate({
              description:
                "The caller's version of this answer, raised whenever the limits it resolved for the project change. Delivery is over a network, so two pushes can be in flight at once and arrive in either order: this side stores the revision it accepted and drops a delivery at or below it, which is what keeps a delayed retry from putting the project back on limits it has already left.\n\nComparable only against earlier revisions for the same project.",
            }),
          concurrent_sandboxes: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
          ),
          max_sandbox_length_hours: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
          ),
          max_vcpu: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          max_ram_mb: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            ),
          disk_mb: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            ),
          concurrent_template_builds: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
          ),
          events_ttl_days: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          default_free_disk_size_mb: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({
              description:
                'The default free-space growth target when a template build request omits one. May sit anywhere at or below the maximum free-space growth target, and usually sits well below it; a delivery whose default exceeds the maximum is rejected.',
            }),
          max_free_disk_size_mb: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
              )
              .annotate({
                description:
                  'The most a template build may request as its free-space growth target.',
              }),
          ),
          max_disk_size_mb: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
              )
              .annotate({
                description:
                  'The same ceiling as max_free_disk_size_mb, under the name it was first published with. Kept until every deployed sender and receiver speaks the other name.',
              }),
          ),
          api_team_rps_list: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({
              description:
                'Requests per second a project may make to each list endpoint. Zero disables the limit.',
            }),
          api_team_rps_delete: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({
              description:
                'Requests per second a project may make to each delete endpoint. Zero disables the limit.',
            }),
          max_secrets: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
          ).annotate({ description: 'Live secrets the project may hold.' }),
          decided_at: Schema.optionalKey(ManagementDecidedAtSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableManagementProjectsProjectIDSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.String.check(Schema.isUUID()),
          revision: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
            .annotate({
              description:
                'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
            }),
          settings: ProjectSettingsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableManagementProjectsProjectIDBlock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.String.check(Schema.isUUID()),
          revision: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
            .annotate({
              description:
                'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
            }),
          blocked: Schema.Boolean.annotate({
            description: 'Whether the project is refused billable work.',
          }),
          reason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Reason included in blocked-request errors. Cleared when blocked is false.',
            }),
          ),
          decided_at: Schema.optionalKey(ManagementDecidedAtSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableManagementProjectsProjectIDBan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectID: Schema.String.check(Schema.isUUID()),
          revision: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
            )
            .annotate({
              description:
                'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
            }),
          banned: Schema.Boolean.annotate({
            description: 'Whether the project is refused at authentication.',
          }),
          decided_at: Schema.optionalKey(ManagementDecidedAtSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnstableAdminTeamsQuery: t.procedure
    .input(Schema.toStandardSchemaV1(AdminTeamListRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminTeamListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnstableAdminTeamsBans: t.procedure
    .input(Schema.toStandardSchemaV1(AdminTeamsBanRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminTeamsBanResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableAdminTeamsTeamID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(AdminTeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableAdminTeamsTeamIDSchedulingLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teamID: Schema.String.check(Schema.isUUID()),
          labels: Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 63, {
                expected: 'a string of at most 63 characters',
              }),
            ),
          )
            .check(Schema.isMaxLength(20))
            .annotate({
              description:
                "The team's full set of labels. A request's labels replace the current ones.",
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminTeamSchedulingLabelsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableAdminTeamsTeamIDBan: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(AdminTeamBanResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUnstableAdminTeamsTeamIDBan: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ teamID: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableAdminClustersTeamCounts: t.procedure
    .output(Schema.toStandardSchemaV1(ClusterTeamCountListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableAdminClustersClusterIDTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterID: Schema.String.check(Schema.isUUID()),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          offset: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          sortBy: Schema.Literals(['createdAt', 'name']).pipe(
            Schema.withDecodingDefault(Effect.succeed('createdAt')),
          ),
          sortOrder: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClusterTeamListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableAdminTemplatesAliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AdminTemplateAliasesSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnstableAdminTemplatesAliases: t.procedure
    .input(Schema.toStandardSchemaV1(AdminTemplateAliasCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminTemplateAliasSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnstableAdminTemplatesAliasesResolve: t.procedure
    .input(Schema.toStandardSchemaV1(AdminTemplateAliasResolveRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminTemplateAliasResolveResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUnstableAdminTemplatesAliasesAliasID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ aliasID: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(AdminTemplateAliasDeletedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnstableAdminTemplatesDefaults: t.procedure
    .input(Schema.toStandardSchemaV1(AdminDefaultTemplateCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(AdminDefaultTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUnstableAdminTemplatesDefaultsTemplateID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ templateID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUnstableAdminTemplatesDefaultsTemplateID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateID: Schema.String,
          description: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ).annotate({
            description: 'New description of the default template; null or blank clears it',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminDefaultTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableAdminTemplatesLookup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminTemplateLookupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
