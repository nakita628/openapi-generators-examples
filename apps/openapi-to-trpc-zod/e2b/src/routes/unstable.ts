import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ teamID: z.string() }))
    .output(TeamStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableTeamsTeamIDLimits: t.procedure
    .input(z.object({ teamID: z.string() }))
    .output(TeamLimitsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableSandboxesSandboxIDRecord: t.procedure
    .input(z.object({ sandboxID: z.string() }))
    .output(SandboxRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableTemplatesSearch: t.procedure
    .input(
      z.object({
        search: z.string().max(256).exactOptional(),
        sort: z
          .enum(['created_at_desc', 'created_at_asc', 'updated_at_desc', 'updated_at_asc'])
          .default('created_at_desc')
          .exactOptional(),
        public: z.boolean().exactOptional(),
        limit: z.int32().min(1).max(100).default(50).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(TemplateSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableBuilds: t.procedure
    .input(
      z.object({
        build_id_or_template: z.string().exactOptional(),
        statuses: z.array(BuildStatusSchema).exactOptional(),
        limit: z.int32().min(1).max(100).default(50).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(BuildsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableBuildsStatuses: t.procedure
    .input(z.object({ build_ids: z.array(z.uuid()).max(100) }))
    .output(BuildsStatusesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableBuildsBuildID: t.procedure
    .input(z.object({ buildID: z.string() }))
    .output(BuildInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableAdminSandboxesSandboxIDOverview: t.procedure
    .input(z.object({ sandboxID: z.string() }))
    .output(AdminSandboxOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableAdminSandboxesSandboxIDBuilds: t.procedure
    .input(
      z.object({
        sandboxID: z.string(),
        statusGroup: z.array(AdminSandboxBuildStatusGroupSchema).exactOptional(),
        tag: z.string().min(1).default('default').exactOptional(),
        order: OrderDirectionSchema.exactOptional(),
        limit: z.int32().min(1).max(100).default(50).exactOptional(),
        offset: z.int32().min(0).default(0).exactOptional(),
      }),
    )
    .output(AdminSandboxBuildListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnstableAdminSandboxesSandboxIDBuildsRestore: t.procedure
    .input(
      z.object({
        sandboxID: z.string(),
        buildID: z
          .uuid()
          .meta({
            description:
              "Build to make current. It must be ready and already assigned to the\nsandbox's snapshot template under the default tag.\n",
          }),
      }),
    )
    .output(AdminSandboxBuildRestoreResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableManagementTelemetryNames: t.procedure.output(TelemetryNamesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUnstableManagementClustersClusterID: t.procedure
    .input(z.object({ clusterID: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUnstableManagementClustersClusterIDRegistration: t.procedure
    .input(z.object({ clusterID: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableManagementClustersClusterIDProjects: t.procedure
    .input(z.object({ clusterID: z.uuid() }))
    .output(ManagementClusterProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableManagementClustersClusterIDDeletion: t.procedure
    .input(z.object({ clusterID: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableManagementClustersClusterIDDestroyReadiness: t.procedure
    .input(z.object({ clusterID: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableManagementProjectsProjectID: t.procedure
    .input(
      z.object({
        projectID: z.uuid(),
        cluster_id: z
          .uuid()
          .meta({
            description:
              "Remote cluster fixed at creation. Omit to create a local project or to preserve an existing project's cluster. A different cluster returns 409. The response reports the stored cluster; local projects omit it.",
          })
          .exactOptional(),
        name: z.string().min(1).max(255),
        slug: z
          .string()
          .min(1)
          .max(63)
          .meta({
            description:
              'Changing it renames the project, and its template names follow: each name held under an earlier slug is also given under the new one, and the old names keep working. A name the new slug already holds is left as it is. A slug already held on this control plane is a 409, on a rename as much as on a create.',
          }),
        email: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Contact address recorded on the project.' }),
      }),
    )
    .output(ManagementProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUnstableManagementProjectsProjectID: t.procedure
    .input(z.object({ projectID: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableManagementProjectsProjectIDMembersUserID: t.procedure
    .input(
      z.object({
        projectID: z.uuid(),
        userID: z.uuid(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        present: z.boolean(),
        is_default: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Whether this membership is the user's default team. Omitted requests from older sources remain non-default.",
          })
          .exactOptional(),
        role: z
          .enum(['owner', 'member', 'viewer'])
          .meta({
            description:
              "The member's effective role on the project. A viewer may only read. An omitted role keeps the stored one, and a new member without one is stored as member.",
          })
          .exactOptional(),
        identities: z.array(ManagementProjectMemberIdentitySchema).max(16).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableManagementProjectsProjectIDLimits: t.procedure
    .input(
      z.object({
        projectID: z.uuid(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({
            description:
              "The caller's version of this answer, raised whenever the limits it resolved for the project change. Delivery is over a network, so two pushes can be in flight at once and arrive in either order: this side stores the revision it accepted and drops a delivery at or below it, which is what keeps a delayed retry from putting the project back on limits it has already left.\n\nComparable only against earlier revisions for the same project.",
          }),
        concurrent_sandboxes: z.int32().min(1),
        max_sandbox_length_hours: z.int32().min(1),
        max_vcpu: z.int32().min(1),
        max_ram_mb: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        disk_mb: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n)),
        concurrent_template_builds: z.int32().min(1),
        events_ttl_days: z.int32().min(1),
        default_free_disk_size_mb: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({
            description:
              'The default free-space growth target when a template build request omits one. May sit anywhere at or below the maximum free-space growth target, and usually sits well below it; a delivery whose default exceeds the maximum is rejected.',
          }),
        max_free_disk_size_mb: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({
            description: 'The most a template build may request as its free-space growth target.',
          })
          .exactOptional(),
        max_disk_size_mb: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({
            description:
              'The same ceiling as max_free_disk_size_mb, under the name it was first published with. Kept until every deployed sender and receiver speaks the other name.',
          })
          .exactOptional(),
        api_team_rps_list: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({
            description:
              'Requests per second a project may make to each list endpoint. Zero disables the limit.',
          }),
        api_team_rps_delete: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .meta({
            description:
              'Requests per second a project may make to each delete endpoint. Zero disables the limit.',
          }),
        max_secrets: z.int32().min(1).meta({ description: 'Live secrets the project may hold.' }),
        decided_at: ManagementDecidedAtSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableManagementProjectsProjectIDSettings: t.procedure
    .input(
      z.object({
        projectID: z.uuid(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({
            description:
              'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
          }),
        settings: ProjectSettingsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableManagementProjectsProjectIDBlock: t.procedure
    .input(
      z.object({
        projectID: z.uuid(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({
            description:
              'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
          }),
        blocked: z.boolean().meta({ description: 'Whether the project is refused billable work.' }),
        reason: z
          .string()
          .meta({
            description:
              'Reason included in blocked-request errors. Cleared when blocked is false.',
          })
          .exactOptional(),
        decided_at: ManagementDecidedAtSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableManagementProjectsProjectIDBan: t.procedure
    .input(
      z.object({
        projectID: z.uuid(),
        revision: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .meta({
            description:
              'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
          }),
        banned: z
          .boolean()
          .meta({ description: 'Whether the project is refused at authentication.' }),
        decided_at: ManagementDecidedAtSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnstableAdminTeamsQuery: t.procedure
    .input(AdminTeamListRequestSchema)
    .output(AdminTeamListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnstableAdminTeamsBans: t.procedure
    .input(AdminTeamsBanRequestSchema)
    .output(AdminTeamsBanResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableAdminTeamsTeamID: t.procedure
    .input(z.object({ teamID: z.uuid() }))
    .output(AdminTeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableAdminTeamsTeamIDSchedulingLabels: t.procedure
    .input(
      z.object({
        teamID: z.uuid(),
        labels: z
          .array(
            z
              .string()
              .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
              .min(1)
              .max(63),
          )
          .max(20)
          .meta({
            description:
              "The team's full set of labels. A request's labels replace the current ones.",
          }),
      }),
    )
    .output(AdminTeamSchedulingLabelsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUnstableAdminTeamsTeamIDBan: t.procedure
    .input(z.object({ teamID: z.uuid() }))
    .output(AdminTeamBanResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUnstableAdminTeamsTeamIDBan: t.procedure
    .input(z.object({ teamID: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableAdminClustersTeamCounts: t.procedure.output(ClusterTeamCountListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUnstableAdminClustersClusterIDTeams: t.procedure
    .input(
      z.object({
        clusterID: z.uuid(),
        limit: z.int32().min(1).max(100).default(50).exactOptional(),
        offset: z.int32().min(0).default(0).exactOptional(),
        sortBy: z.enum(['createdAt', 'name']).default('createdAt').exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(ClusterTeamListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableAdminTemplatesAliases: t.procedure
    .input(
      z.object({
        search: z.string().min(1),
        nextToken: z.string().exactOptional(),
        limit: z.int32().min(1).max(100).default(100).exactOptional(),
      }),
    )
    .output(z.array(AdminTemplateAliasesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnstableAdminTemplatesAliases: t.procedure
    .input(AdminTemplateAliasCreateRequestSchema)
    .output(AdminTemplateAliasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnstableAdminTemplatesAliasesResolve: t.procedure
    .input(AdminTemplateAliasResolveRequestSchema)
    .output(AdminTemplateAliasResolveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUnstableAdminTemplatesAliasesAliasID: t.procedure
    .input(z.object({ aliasID: z.uuid() }))
    .output(AdminTemplateAliasDeletedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUnstableAdminTemplatesDefaults: t.procedure
    .input(AdminDefaultTemplateCreateRequestSchema)
    .output(AdminDefaultTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUnstableAdminTemplatesDefaultsTemplateID: t.procedure
    .input(z.object({ templateID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUnstableAdminTemplatesDefaultsTemplateID: t.procedure
    .input(
      z.object({
        templateID: z.string(),
        description: z
          .string()
          .max(1000)
          .nullable()
          .meta({
            description: 'New description of the default template; null or blank clears it',
          }),
      }),
    )
    .output(AdminDefaultTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUnstableAdminTemplatesLookup: t.procedure
    .input(z.object({ query: z.string().min(1) }))
    .output(AdminTemplateLookupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
