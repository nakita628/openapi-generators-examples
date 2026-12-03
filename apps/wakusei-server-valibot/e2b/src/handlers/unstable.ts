import { os } from '@orpc/server'
import * as v from 'valibot'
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

export const getUnstableTeamsTeamIDStatus = os
  .route({
    method: 'GET',
    path: '/unstable/teams/{teamID}/status',
    tags: ['auth'],
    summary: 'Team access status',
    description:
      'Returns whether the team is banned or blocked, and why it is blocked. A team-authenticated request may read only its own team.',
    successDescription: 'Successfully returned the team access status',
  })
  .input(v.object({ teamID: v.string() }))
  .output(TeamStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUnstableTeamsTeamIDLimits = os
  .route({
    method: 'GET',
    path: '/unstable/teams/{teamID}/limits',
    tags: ['auth'],
    summary: 'Team limits',
    description:
      "Returns the team's effective resource limits. A team-authenticated request may read only its own team.",
    successDescription: 'Successfully returned the team limits',
  })
  .input(v.object({ teamID: v.string() }))
  .output(TeamLimitsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUnstableSandboxesSandboxIDRecord = os
  .route({
    method: 'GET',
    path: '/unstable/sandboxes/{sandboxID}/record',
    tags: ['sandboxes'],
    summary: 'Sandbox record',
    description:
      "Returns the team's latest recorded run of the sandbox, including runs that have already ended, and whether its monitoring, logs and events data are still retained. Returns 404 when the team has no recorded run of the sandbox.",
    successDescription: 'Successfully returned the sandbox record',
  })
  .input(v.object({ sandboxID: v.string() }))
  .output(SandboxRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUnstableTemplatesSearch = os
  .route({
    method: 'GET',
    path: '/unstable/templates/search',
    tags: ['unstable'],
    summary: 'Search templates',
    description:
      "Lists the team's templates together with the platform's public default templates, which carry `isDefault: true`, with search, a visibility filter and sorts. Default templates are not listed to teams on a dedicated cluster, and those owned by another team carry zero or null usage fields. Results are newest first unless `sort` says otherwise; `nextCursor` continues the listing and is only valid with the same `sort`. For E2B's own clients: it may change or disappear without notice.\n",
    successDescription: 'Successfully returned the templates',
  })
  .input(
    v.object({
      search: v.optional(v.pipe(v.string(), v.maxCodePoints(256))),
      sort: v.optional(
        v.optional(
          v.picklist(['created_at_desc', 'created_at_asc', 'updated_at_desc', 'updated_at_asc']),
          'created_at_desc',
        ),
      ),
      public: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      cursor: v.optional(v.string()),
    }),
  )
  .output(TemplateSearchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUnstableBuilds = os
  .route({
    method: 'GET',
    path: '/unstable/builds',
    tags: ['unstable'],
    summary: 'List team builds',
    description:
      "Lists the team's builds, newest first, with an optional filter by build ID, template ID or template alias and by status. `nextCursor` continues the listing. For E2B's own clients: it may change or disappear without notice.\n",
    successDescription: 'Successfully returned paginated builds.',
  })
  .input(
    v.object({
      build_id_or_template: v.optional(v.string()),
      statuses: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(BuildStatusSchema),
        ),
      ),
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
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      cursor: v.optional(v.string()),
    }),
  )
  .output(BuildsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUnstableBuildsStatuses = os
  .route({
    method: 'GET',
    path: '/unstable/builds/statuses',
    tags: ['unstable'],
    summary: 'Build statuses',
    description:
      "Returns the statuses of the team's builds with the given IDs; IDs of other teams' builds are left out. For E2B's own clients: it may change or disappear without notice.\n",
    successDescription: 'Successfully returned build statuses',
  })
  .input(
    v.object({
      build_ids: v.pipe(
        v.unknown(),
        v.transform((input) => {
          if (typeof input !== 'string') return input
          const text = input
          return text === '' ? [] : text.split(',')
        }),
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.maxLength(100),
      ),
    }),
  )
  .output(BuildsStatusesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUnstableBuildsBuildID = os
  .route({
    method: 'GET',
    path: '/unstable/builds/{buildID}',
    tags: ['unstable'],
    summary: 'Build details',
    description:
      "Returns a build of the team with the names of its template. For E2B's own clients: it may change or disappear without notice.\n",
    successDescription: 'Successfully returned build details.',
  })
  .input(v.object({ buildID: v.string() }))
  .output(BuildInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUnstableAdminSandboxesSandboxIDOverview = os
  .route({
    method: 'GET',
    path: '/unstable/admin/sandboxes/{sandboxID}/overview',
    tags: ['admin'],
    summary: 'Sandbox overview',
    description:
      "Reads a sandbox's team, snapshot template, most recent pause and newest\ndefault-tag build from the database. The team comes from the\nstopped-sandbox log, or from the snapshot when the sandbox has not\nstopped. Returns 404 when neither knows the sandbox. A sandbox without\na snapshot returns null `snapshotTemplateId`, `lastPause` and\n`latestBuild`.\n",
    successDescription: 'The sandbox overview',
  })
  .input(v.object({ sandboxID: v.string() }))
  .output(AdminSandboxOverviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUnstableAdminSandboxesSandboxIDBuilds = os
  .route({
    method: 'GET',
    path: '/unstable/admin/sandboxes/{sandboxID}/builds',
    tags: ['admin'],
    summary: "List the builds of a sandbox's snapshot template",
    description:
      "Lists the build assignments of the template that holds the sandbox's\nsnapshot under one tag. Assignments without a creation time are left\nout. A sandbox without a snapshot returns no items and a null\n`snapshotTemplateID`; this route does not report whether the sandbox\nexists.\n",
    successDescription: "A page of the snapshot template's build assignments",
  })
  .input(
    v.object({
      sandboxID: v.string(),
      statusGroup: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AdminSandboxBuildStatusGroupSchema),
        ),
      ),
      tag: v.optional(v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'default')),
      order: v.optional(OrderDirectionSchema),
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
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(AdminSandboxBuildListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUnstableAdminSandboxesSandboxIDBuildsRestore = os
  .route({
    method: 'POST',
    path: '/unstable/admin/sandboxes/{sandboxID}/builds/restore',
    tags: ['admin'],
    summary: "Make a build the current build of a sandbox's snapshot",
    description:
      "Assigns a ready build of the sandbox's snapshot template to the template\nagain under the default tag, so the sandbox resumes from that build.\nThe snapshot takes the restored build's kind, filesystem-only or\nmemory.\nAnswers 404 when the sandbox has no snapshot, its snapshot template is\ndeleted, or the build is not assigned to that template under the\ndefault tag, and 409 when the build is not ready or is already the\ncurrent build.\n",
    successDescription: "The build is now the snapshot template's current default build",
  })
  .input(
    v.object({
      sandboxID: v.string(),
      buildID: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          "Build to make current. It must be ready and already assigned to the\nsandbox's snapshot template under the default tag.\n",
        ),
      ),
    }),
  )
  .output(AdminSandboxBuildRestoreResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUnstableManagementTelemetryNames = os
  .route({
    method: 'GET',
    path: '/unstable/management/telemetry/names',
    tags: ['admin'],
    summary: 'Read team and cluster names for telemetry.',
    description:
      'Requires a direct mutual TLS connection from the configured telemetry reader service identity. Bearer tokens and forwarded identity headers are not accepted. Returns regional team and cluster names without connection credentials. Deleted projects and clusters being deleted are omitted.',
    successDescription: 'Current regional names.',
  })
  .output(TelemetryNamesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUnstableManagementClustersClusterID = os
  .route({
    method: 'DELETE',
    path: '/unstable/management/clusters/{clusterID}',
    tags: ['admin'],
    summary: 'Delete a cluster and its environments.',
    description:
      "Deletes a cluster after all team assignments are detached. Deletion protection on the cluster rejects the deletion, and so does a live team assignment, before anything changes. In one transaction, which no team assignment can interleave with, it then soft-deletes every live template, snapshot template and paused sandbox snapshot on the cluster, releases their aliases, and releases all environment references while preserving environment and build history; the cluster service records the deletion and then deletes the cluster. An assignment requested meanwhile waits and is then refused. If the cluster service does not delete the cluster, nothing is soft-deleted and the cluster stays recorded as being deleted. Deleting an absent cluster still releases its templates, and is refused while a live team is assigned to it. The local cluster's nil ID is rejected. Repeating a completed deletion succeeds.",
    successStatus: 204,
    successDescription: 'Cluster is absent.',
  })
  .input(
    v.object({
      clusterID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUnstableManagementClustersClusterIDRegistration = os
  .route({
    method: 'DELETE',
    path: '/unstable/management/clusters/{clusterID}/registration',
    tags: ['admin'],
    summary: 'Remove a cluster and leave surviving projects without a runtime.',
    successStatus: 204,
    successDescription:
      'Surviving projects keep their original cluster and lose runtime access. To run on another cluster, create a project with a new ID. Deleting the old project releases its slug but does not transfer its templates or API keys.',
  })
  .input(
    v.object({
      clusterID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUnstableManagementClustersClusterIDProjects = os
  .route({
    method: 'GET',
    path: '/unstable/management/clusters/{clusterID}/projects',
    tags: ['admin'],
    summary: 'List the projects assigned to a cluster.',
    description:
      'Returns the ID of every project whose team is assigned to the cluster, whichever way it was assigned. A deleted project is never assigned. An absent cluster has no projects.',
    successDescription: 'The projects assigned to the cluster.',
  })
  .input(
    v.object({
      clusterID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ManagementClusterProjectsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUnstableManagementClustersClusterIDDeletion = os
  .route({
    method: 'PUT',
    path: '/unstable/management/clusters/{clusterID}/deletion',
    tags: ['admin'],
    summary: 'Record that a cluster is being deleted.',
    description:
      "Records that the caller is deleting the cluster, for a caller that deletes the cluster's teams before the cluster itself. Refused while the cluster has deletion protection turned on; a protection change in flight commits before or after the check, never between. Once recorded, deletion protection cannot be turned on, so the cluster delete that follows is not refused for protection, and no team can be newly assigned to the cluster. An assignment either commits before this request returns, where the caller's next project listing finds it, or is refused with a conflict. Succeeds when the cluster is absent. Repeating the request succeeds. The local cluster's nil ID is rejected.",
    successStatus: 204,
    successDescription: 'The deletion is recorded, or the cluster is absent.',
  })
  .input(
    v.object({
      clusterID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUnstableManagementClustersClusterIDDestroyReadiness = os
  .route({
    method: 'GET',
    path: '/unstable/management/clusters/{clusterID}/destroy-readiness',
    tags: ['admin'],
    summary: 'Check cluster destroy readiness.',
    description:
      "Checks whether the cluster has deletion protection turned on, or more than one team uses this exact cluster, either as an assigned team or as the owner of active templates or snapshots on it. One team's own templates and snapshots do not block this check, because deleting the cluster soft-deletes them. Soft-deleted history does not count. Returns success if the cluster is absent. This read does not change resources or prevent later assignments or template creation.",
    successStatus: 204,
    successDescription: 'At most one team uses the cluster.',
  })
  .input(
    v.object({
      clusterID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUnstableManagementProjectsProjectID = os
  .route({
    method: 'PUT',
    path: '/unstable/management/projects/{projectID}',
    tags: ['admin'],
    summary: 'Create or reconcile a project.',
    successDescription: 'Existing project reconciled.',
  })
  .input(
    v.object({
      projectID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      cluster_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            "Remote cluster fixed at creation. Omit to create a local project or to preserve an existing project's cluster. A different cluster returns 409. The response reports the stored cluster; local projects omit it.",
          ),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      slug: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(63)),
        v.description(
          'Changing it renames the project, and its template names follow: each name held under an earlier slug is also given under the new one, and the old names keep working. A name the new slug already holds is left as it is. A slug already held on this control plane is a 409, on a rename as much as on a create.',
        ),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Contact address recorded on the project.'),
      ),
    }),
  )
  .output(ManagementProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUnstableManagementProjectsProjectID = os
  .route({
    method: 'DELETE',
    path: '/unstable/management/projects/{projectID}',
    tags: ['admin'],
    summary: 'Soft-delete a project.',
    description:
      "Marks the project deleted and blocked, releases its cluster assignment, scrubs its name and email to DELETED and its slug to deleted-<project ID>, which releases the old slug for reuse, deletes its memberships and API keys, soft-deletes its templates and snapshots, and enqueues the teardown of its running sandboxes, all in one transaction. The project row remains. Afterwards the project answers 404 to other management writes. Repeating the call answers 204 and repeats every step except the deletion time: it re-blocks and re-scrubs the project, clears a cluster assignment written since, deletes any memberships, keys, templates or snapshots created since, and enqueues the teardown again. When webhooks are configured, the deletion transaction also queues retirement of the project's subscriptions.",
    successStatus: 204,
    successDescription:
      'Project is deleted and cleanup is durably queued. Webhook retirement may still be pending.',
  })
  .input(
    v.object({
      projectID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUnstableManagementProjectsProjectIDMembersUserID = os
  .route({
    method: 'PUT',
    path: '/unstable/management/projects/{projectID}/members/{userID}',
    tags: ['admin'],
    summary: 'Apply one versioned project member projection.',
    description:
      'Applies the newest desired presence for one project member. An older or duplicate revision is accepted without changing target state.',
    successStatus: 204,
    successDescription: 'Membership projection is applied or already superseded.',
  })
  .input(
    v.object({
      projectID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      userID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      revision: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      present: v.boolean(),
      is_default: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Whether this membership is the user's default team. Omitted requests from older sources remain non-default.",
          ),
        ),
      ),
      role: v.optional(
        v.pipe(
          v.picklist(['owner', 'member', 'viewer']),
          v.description(
            "The member's effective role on the project. A viewer may only read. An omitted role keeps the stored one, and a new member without one is stored as member.",
          ),
        ),
      ),
      identities: v.optional(
        v.pipe(v.array(ManagementProjectMemberIdentitySchema), v.maxLength(16)),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUnstableManagementProjectsProjectIDLimits = os
  .route({
    method: 'PUT',
    path: '/unstable/management/projects/{projectID}/limits',
    tags: ['admin'],
    summary: 'Reconcile effective limits for a project.',
    successStatus: 204,
    successDescription: 'Effective limits are synchronized.',
  })
  .input(
    v.object({
      projectID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      revision: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        v.description(
          "The caller's version of this answer, raised whenever the limits it resolved for the project change. Delivery is over a network, so two pushes can be in flight at once and arrive in either order: this side stores the revision it accepted and drops a delivery at or below it, which is what keeps a delayed retry from putting the project back on limits it has already left.\n\nComparable only against earlier revisions for the same project.",
        ),
      ),
      concurrent_sandboxes: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      max_sandbox_length_hours: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      max_vcpu: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      max_ram_mb: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      disk_mb: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      concurrent_template_builds: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      events_ttl_days: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      default_free_disk_size_mb: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description(
          'The default free-space growth target when a template build request omits one. May sit anywhere at or below the maximum free-space growth target, and usually sits well below it; a delivery whose default exceeds the maximum is rejected.',
        ),
      ),
      max_free_disk_size_mb: v.optional(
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
            v.minValue(1n),
          ),
          v.description('The most a template build may request as its free-space growth target.'),
        ),
      ),
      max_disk_size_mb: v.optional(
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
            v.minValue(1n),
          ),
          v.description(
            'The same ceiling as max_free_disk_size_mb, under the name it was first published with. Kept until every deployed sender and receiver speaks the other name.',
          ),
        ),
      ),
      api_team_rps_list: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description(
          'Requests per second a project may make to each list endpoint. Zero disables the limit.',
        ),
      ),
      api_team_rps_delete: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        v.description(
          'Requests per second a project may make to each delete endpoint. Zero disables the limit.',
        ),
      ),
      max_secrets: v.pipe(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
        v.description('Live secrets the project may hold.'),
      ),
      decided_at: v.optional(ManagementDecidedAtSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUnstableManagementProjectsProjectIDSettings = os
  .route({
    method: 'PUT',
    path: '/unstable/management/projects/{projectID}/settings',
    tags: ['admin'],
    summary: "Apply a project's settings revision.",
    description:
      'Replaces the complete project settings document when the revision is newer than the stored revision. Omitted settings are removed. Older and duplicate revisions leave the stored document unchanged. Every successful delivery invalidates the cached team. Answers 404 when the project is missing or deleted.',
    successStatus: 204,
    successDescription: 'Project settings are applied or already superseded.',
  })
  .input(
    v.object({
      projectID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      revision: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        v.description(
          'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
        ),
      ),
      settings: ProjectSettingsSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUnstableManagementProjectsProjectIDBlock = os
  .route({
    method: 'PUT',
    path: '/unstable/management/projects/{projectID}/block',
    tags: ['admin'],
    summary: "Apply a project's block state.",
    description:
      'Records whether the project is refused billable work, which the auth path reads before it lets a sandbox start. An older or duplicate revision is accepted without changing target state. Answers 404 when the project is missing or deleted.',
    successStatus: 204,
    successDescription: 'Block state is applied or already superseded.',
  })
  .input(
    v.object({
      projectID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      revision: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        v.description(
          'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
        ),
      ),
      blocked: v.pipe(v.boolean(), v.description('Whether the project is refused billable work.')),
      reason: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Reason included in blocked-request errors. Cleared when blocked is false.',
          ),
        ),
      ),
      decided_at: v.optional(ManagementDecidedAtSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUnstableManagementProjectsProjectIDBan = os
  .route({
    method: 'PUT',
    path: '/unstable/management/projects/{projectID}/ban',
    tags: ['admin'],
    summary: "Apply a project's ban state.",
    description:
      "Records whether the project is banned. Authentication refuses a banned project's API keys and members. A revision that turns the ban on also kills the project's running sandboxes and cancels its builds in the background, and retries while the project stays banned and any of them remain. The newest revision wins: an older or duplicate revision is accepted without changing target state. Answers 404 when the project is missing or deleted.",
    successStatus: 204,
    successDescription: 'Ban state is applied or already superseded.',
  })
  .input(
    v.object({
      projectID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      revision: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
        ),
        v.description(
          'Monotonic per-project revision. Older or duplicate revisions succeed without changing stored state.',
        ),
      ),
      banned: v.pipe(
        v.boolean(),
        v.description('Whether the project is refused at authentication.'),
      ),
      decided_at: v.optional(ManagementDecidedAtSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUnstableAdminTeamsQuery = os
  .route({
    method: 'POST',
    path: '/unstable/admin/teams/query',
    tags: ['admin'],
    summary: 'List teams as admin',
    description:
      "Lists teams matching the filters in the request body, with each team's\nmember count, and its running sandbox count when sorted by running\nsandboxes. A read despite the POST: the body carries a project ID list\ntoo long for a query string.\n",
    successDescription: 'The page of matching teams and the number of all matching teams',
  })
  .input(AdminTeamListRequestSchema)
  .output(AdminTeamListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUnstableAdminTeamsBans = os
  .route({
    method: 'POST',
    path: '/unstable/admin/teams/bans',
    tags: ['admin'],
    summary: 'Ban teams',
    description:
      "Bans up to 100 teams at once, as\n`PUT /unstable/admin/teams/{teamID}/ban` does, except that every\nteam's ban is stored before any team's sandboxes are killed or builds\ncancelled, and the kills and cancellations of all teams share one time\nbudget. One team's failure does not stop the others; the response sorts\nevery requested team into banned, not found or failed. The work\ncontinues if the caller disconnects.\n",
    successDescription: 'The outcome for every requested team',
  })
  .input(AdminTeamsBanRequestSchema)
  .output(AdminTeamsBanResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUnstableAdminTeamsTeamID = os
  .route({
    method: 'GET',
    path: '/unstable/admin/teams/{teamID}',
    tags: ['admin'],
    summary: 'Team as admin',
    description:
      'Returns a team with its sandbox scheduling labels and cluster. It also answers for a banned or blocked team.',
    successDescription: 'The team',
  })
  .input(
    v.object({
      teamID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AdminTeamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUnstableAdminTeamsTeamIDSchedulingLabels = os
  .route({
    method: 'PUT',
    path: '/unstable/admin/teams/{teamID}/scheduling-labels',
    tags: ['admin'],
    summary: "Replace a team's sandbox scheduling labels",
    description:
      "Replaces the labels that place the team's new sandboxes on matching\nnodes. Labels are deduplicated, keeping the first occurrence of each.\n",
    successDescription: 'The labels as written',
  })
  .input(
    v.object({
      teamID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      labels: v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/),
              v.minCodePoints(1),
              v.maxCodePoints(63),
            ),
          ),
          v.maxLength(20),
        ),
        v.description(
          "The team's full set of labels. A request's labels replace the current ones.",
        ),
      ),
    }),
  )
  .output(AdminTeamSchedulingLabelsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUnstableAdminTeamsTeamIDBan = os
  .route({
    method: 'PUT',
    path: '/unstable/admin/teams/{teamID}/ban',
    tags: ['admin'],
    summary: 'Ban a team',
    description:
      'Marks the team as banned so its API keys stop authenticating, then\nkills its sandboxes and cancels its builds. The ban is stored first:\na failure to kill or cancel is reported in the result and does not\nundo it. Killing and cancelling stop after a fixed time budget, and a\nstep cut short is reported as failed. Banning an already banned team\nrepeats the kill and cancel. The work continues if the caller\ndisconnects.\n',
    successDescription: 'The team is banned',
  })
  .input(
    v.object({
      teamID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AdminTeamBanResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUnstableAdminTeamsTeamIDBan = os
  .route({
    method: 'DELETE',
    path: '/unstable/admin/teams/{teamID}/ban',
    tags: ['admin'],
    summary: 'Unban a team',
    description: "Clears the team's ban. Idempotent.",
    successStatus: 204,
    successDescription: 'The team is not banned',
  })
  .input(
    v.object({
      teamID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUnstableAdminClustersTeamCounts = os
  .route({
    method: 'GET',
    path: '/unstable/admin/clusters/team-counts',
    tags: ['admin'],
    summary: "Count each cluster's teams as admin",
    description:
      'Returns the number of live teams assigned to each remote cluster. A cluster no live team is assigned to is absent. It reads only the teams, so it answers without a cluster service.',
    successDescription: 'The team count of every cluster a live team is assigned to',
  })
  .output(ClusterTeamCountListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUnstableAdminClustersClusterIDTeams = os
  .route({
    method: 'GET',
    path: '/unstable/admin/clusters/{clusterID}/teams',
    tags: ['admin'],
    summary: "List a cluster's teams as admin",
    description: 'Lists the teams assigned to the cluster.',
    successDescription: 'The page of teams assigned to the cluster',
  })
  .input(
    v.object({
      clusterID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sortBy: v.optional(v.optional(v.picklist(['createdAt', 'name']), 'createdAt')),
      sortOrder: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
    }),
  )
  .output(ClusterTeamListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUnstableAdminTemplatesAliases = os
  .route({
    method: 'GET',
    path: '/unstable/admin/templates/aliases',
    tags: ['admin'],
    summary: 'Search template aliases as admin',
    description:
      "Finds the templates whose ID equals `search`, or that own an alias equal to `search` in any namespace, with their owning team and all their aliases. Deleted templates are left out. Results are ordered by template ID; the next page's token is returned in `X-Next-Token`.\n",
    successDescription: 'Successfully returned the matching templates',
  })
  .input(
    v.object({
      search: v.pipe(v.string(), v.minCodePoints(1)),
      nextToken: v.optional(v.string()),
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
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(v.array(AdminTemplateAliasesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUnstableAdminTemplatesAliases = os
  .route({
    method: 'POST',
    path: '/unstable/admin/templates/aliases',
    tags: ['admin'],
    summary: 'Add a template alias without a namespace as admin',
    description:
      'Adds an alias without a namespace to a template, so the template resolves by that name for every team. The alias follows the rules of template names (lowercase letters, digits, `-` and `_`) and cannot equal a template ID. Returns 404 when the template does not exist and 409 when the alias is taken.\n',
    successStatus: 201,
    successDescription: 'The alias was added',
  })
  .input(AdminTemplateAliasCreateRequestSchema)
  .output(AdminTemplateAliasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUnstableAdminTemplatesAliasesResolve = os
  .route({
    method: 'POST',
    path: '/unstable/admin/templates/aliases/resolve',
    tags: ['admin'],
    summary: 'Resolve template names as admin',
    description:
      'For each name, reports the template that holds it as an alias without a namespace and the template that holds it in `namespace`, each with whether the template is public. A name no template holds in that place answers null there. Each template found also lists every alias it has, in any namespace. Deleted templates are left out. Names are matched exactly and answered in the order given.\n',
    successDescription: 'Successfully resolved the names',
  })
  .input(AdminTemplateAliasResolveRequestSchema)
  .output(AdminTemplateAliasResolveResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUnstableAdminTemplatesAliasesAliasID = os
  .route({
    method: 'DELETE',
    path: '/unstable/admin/templates/aliases/{aliasID}',
    tags: ['admin'],
    summary: 'Remove a template alias without a namespace as admin',
    description:
      'Removes an alias without a namespace. A namespaced alias is not removed and answers 404.\n',
    successDescription: 'The alias was removed',
  })
  .input(
    v.object({
      aliasID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AdminTemplateAliasDeletedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUnstableAdminTemplatesDefaults = os
  .route({
    method: 'POST',
    path: '/unstable/admin/templates/defaults',
    tags: ['admin'],
    summary: 'Add a default template as admin',
    description:
      "Makes a template one of the platform's default templates. Returns 404 when the template does not exist and 409 when it is already a default template.\n",
    successStatus: 201,
    successDescription: 'The template is now a default template',
  })
  .input(AdminDefaultTemplateCreateRequestSchema)
  .output(AdminDefaultTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUnstableAdminTemplatesDefaultsTemplateID = os
  .route({
    method: 'DELETE',
    path: '/unstable/admin/templates/defaults/{templateID}',
    tags: ['admin'],
    summary: 'Remove a default template as admin',
    description:
      "Stops a template being one of the platform's default templates. The template itself is not changed. Returns 404 when the template is not a default template.\n",
    successStatus: 204,
    successDescription: 'The template is no longer a default template',
  })
  .input(v.object({ templateID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUnstableAdminTemplatesDefaultsTemplateID = os
  .route({
    method: 'PATCH',
    path: '/unstable/admin/templates/defaults/{templateID}',
    tags: ['admin'],
    summary: 'Update a default template as admin',
    description:
      'Updates the description of a default template. Returns 404 when the template is not a default template.',
    successDescription: 'The default template was updated',
  })
  .input(
    v.object({
      templateID: v.string(),
      description: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
        v.description('New description of the default template; null or blank clears it'),
      ),
    }),
  )
  .output(AdminDefaultTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUnstableAdminTemplatesLookup = os
  .route({
    method: 'GET',
    path: '/unstable/admin/templates/lookup',
    tags: ['admin'],
    summary: 'Look up a template as admin',
    description:
      "Resolves `query` as, in order: a build ID (a UUID, matched to the template of the build's newest assignment, with no fallback), a template ID, or a template name (`namespace/alias`, or an alias without a namespace). Returns the template with its owning team, its aliases and its newest builds. Deleted templates are not found.\n",
    successDescription: 'Successfully resolved the template',
  })
  .input(v.object({ query: v.pipe(v.string(), v.minCodePoints(1)) }))
  .output(AdminTemplateLookupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
