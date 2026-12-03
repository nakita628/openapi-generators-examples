import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AdminBuildCancelResultSchema,
  AdminDefaultTemplateCreateRequestSchema,
  AdminDefaultTemplateSchema,
  AdminSandboxBuildListSchema,
  AdminSandboxBuildRestoreResultSchema,
  AdminSandboxBuildStatusGroupSchema,
  AdminSandboxKillResultSchema,
  AdminSandboxOverviewSchema,
  AdminSandboxSchema,
  AdminTeamBanResultSchema,
  AdminTeamListRequestSchema,
  AdminTeamListSchema,
  AdminTeamRunningSandboxCountsSchema,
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
  AssignTemplateTagsRequestSchema,
  AssignedTemplateTagsSchema,
  BuildInfoSchema,
  BuildStatusSchema,
  BuildsListResponseSchema,
  BuildsStatusesResponseSchema,
  CPUCountSchema,
  ClusterTeamCountListSchema,
  ClusterTeamListResponseSchema,
  CreatedTeamAPIKeySchema,
  DeleteTemplateTagsRequestSchema,
  FromImageRegistrySchema,
  ListedSandboxSchema,
  LogLevelSchema,
  LogsDirectionSchema,
  LogsSourceSchema,
  ManagementClusterProjectsSchema,
  ManagementDecidedAtSchema,
  ManagementProjectMemberIdentitySchema,
  ManagementProjectSchema,
  MaxTeamMetricSchema,
  MemoryMBSchema,
  NewSandboxSchema,
  NewSandboxV2Schema,
  NewSecretSchema,
  NewTeamAPIKeySchema,
  NewVolumeSchema,
  NodeDetailSchema,
  NodeSandboxesSchema,
  NodeSchema,
  NodeStatusSchema,
  OrderDirectionSchema,
  ProjectSettingsSchema,
  RigErrorSchema,
  RigInstanceSchema,
  RigSchema,
  SandboxDetailSchema,
  SandboxEgressProxyConfigSchema,
  SandboxEventSchema,
  SandboxForkResultSchema,
  SandboxLogsSchema,
  SandboxLogsV2ResponseSchema,
  SandboxMetricSchema,
  SandboxNetworkRuleSchema,
  SandboxPausedRetentionSecondsSchema,
  SandboxRecordSchema,
  SandboxSchema,
  SandboxStateSchema,
  SandboxesWithMetricsSchema,
  SecretMetadataSchema,
  SecretSchema,
  SnapshotInfoSchema,
  TeamAPIKeySchema,
  TeamLimitsResponseSchema,
  TeamMetricSchema,
  TeamStatusResponseSchema,
  TelemetryNamesSchema,
  TemplateAliasResponseSchema,
  TemplateBuildFileUploadSchema,
  TemplateBuildInfoSchema,
  TemplateBuildLogsResponseSchema,
  TemplateBuildRequestV3Schema,
  TemplateBuildStatusSchema,
  TemplateBuildWithTagsSchema,
  TemplateRequestResponseV3Schema,
  TemplateSchema,
  TemplateSearchResponseSchema,
  TemplateStepSchema,
  TemplateTagAssignmentsResponseSchema,
  TemplateTagExistsResponseSchema,
  TemplateTagGroupsResponseSchema,
  TemplateTagSchema,
  TemplateTagsCountResponseSchema,
  TemplateUpdateResponseSchema,
  TemplateV2Schema,
  TemplateWithBuildsSchema,
  VolumeAndTokenSchema,
  VolumeSchema,
  WebhookCreateSchema,
  WebhookCreationSchema,
  WebhookDeliveriesListPayloadSchema,
  WebhookDeliveryStatsSchema,
  WebhookDetailSchema,
} from './components'

export const contract = {
  getHealth: oc.route({
    method: 'GET',
    path: '/health',
    summary: 'Health check',
    description: 'Health check',
    successDescription: 'The service is healthy',
  }),
  getTeamsTeamIDMetrics: oc
    .route({
      method: 'GET',
      path: '/teams/{teamID}/metrics',
      tags: ['auth'],
      summary: 'Team metrics',
      description: 'Get metrics for the team',
      successDescription: 'Successfully returned the team metrics',
    })
    .input(
      z.object({
        teamID: z.string(),
        start: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        end: z.coerce
          .bigint()
          .pipe(z.int64().min(0n))
          .meta({
            description:
              'Unix timestamp for the end of the interval, in seconds, for which the metrics',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(TeamMetricSchema)),
  getTeamsTeamIDMetricsMax: oc
    .route({
      method: 'GET',
      path: '/teams/{teamID}/metrics/max',
      tags: ['auth'],
      summary: 'Maximum team metrics',
      description: 'Get the maximum metrics for the team in the given interval',
      successDescription: 'Successfully returned the team metrics',
    })
    .input(
      z.object({
        teamID: z.string(),
        start: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        end: z.coerce
          .bigint()
          .pipe(z.int64().min(0n))
          .meta({
            description:
              'Unix timestamp for the end of the interval, in seconds, for which the metrics',
          })
          .exactOptional(),
        metric: z.enum(['concurrent_sandboxes', 'sandbox_start_rate']),
      }),
    )
    .output(MaxTeamMetricSchema),
  getUnstableTeamsTeamIDStatus: oc
    .route({
      method: 'GET',
      path: '/unstable/teams/{teamID}/status',
      tags: ['auth'],
      summary: 'Team access status',
      description:
        'Returns whether the team is banned or blocked, and why it is blocked. A team-authenticated request may read only its own team.',
      successDescription: 'Successfully returned the team access status',
    })
    .input(z.object({ teamID: z.string() }))
    .output(TeamStatusResponseSchema),
  getUnstableTeamsTeamIDLimits: oc
    .route({
      method: 'GET',
      path: '/unstable/teams/{teamID}/limits',
      tags: ['auth'],
      summary: 'Team limits',
      description:
        "Returns the team's effective resource limits. A team-authenticated request may read only its own team.",
      successDescription: 'Successfully returned the team limits',
    })
    .input(z.object({ teamID: z.string() }))
    .output(TeamLimitsResponseSchema),
  getSandboxes: oc
    .route({
      method: 'GET',
      path: '/sandboxes',
      tags: ['sandboxes'],
      summary: 'List running sandboxes',
      description:
        'List all running sandboxes. Returns 400 when more than 5000 running sandboxes match; use GET /v2/sandboxes to page through them.',
      deprecated: true,
      successDescription: 'Successfully returned all running sandboxes',
    })
    .input(z.object({ metadata: z.string().exactOptional() }))
    .output(z.array(ListedSandboxSchema)),
  postSandboxes: oc
    .route({
      method: 'POST',
      path: '/sandboxes',
      tags: ['sandboxes'],
      summary: 'Create sandbox',
      description:
        'Create a sandbox from the template. All system communication with the sandbox is secured. Use POST /v2/sandboxes instead.',
      deprecated: true,
      successStatus: 201,
      successDescription: 'The sandbox was created successfully',
    })
    .input(NewSandboxSchema)
    .output(SandboxSchema),
  getV2Sandboxes: oc
    .route({
      method: 'GET',
      path: '/v2/sandboxes',
      tags: ['sandboxes'],
      summary: 'List sandboxes (v2)',
      description: 'List all sandboxes',
      successDescription: 'Successfully returned all running sandboxes',
    })
    .input(
      z.object({
        metadata: z.string().exactOptional(),
        state: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(SandboxStateSchema),
            ),
          )
          .exactOptional(),
        order: OrderDirectionSchema.exactOptional(),
        startedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        template: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    )
    .output(z.array(ListedSandboxSchema)),
  postV2Sandboxes: oc
    .route({
      method: 'POST',
      path: '/v2/sandboxes',
      tags: ['sandboxes'],
      summary: 'Create sandbox (v2)',
      description:
        'Create a sandbox from the template. All system communication with the sandbox is secured.',
      successStatus: 201,
      successDescription: 'The sandbox was created successfully',
    })
    .input(NewSandboxV2Schema)
    .output(SandboxSchema),
  getSandboxesMetrics: oc
    .route({
      method: 'GET',
      path: '/sandboxes/metrics',
      tags: ['sandboxes'],
      summary: 'List sandbox metrics',
      description: 'List metrics for given sandboxes',
      successDescription: 'Successfully returned all running sandboxes with metrics',
    })
    .input(
      z.object({
        sandbox_ids: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.string())
              .max(100)
              .refine((val) => new Set(val).size === val.length),
          ),
        ),
      }),
    )
    .output(SandboxesWithMetricsSchema),
  getSandboxesSandboxIDLogs: oc
    .route({
      method: 'GET',
      path: '/sandboxes/{sandboxID}/logs',
      tags: ['sandboxes'],
      summary: 'Sandbox logs',
      description: 'Get sandbox logs. Use /v2/sandboxes/{sandboxID}/logs instead.',
      deprecated: true,
      successDescription: 'Successfully returned the sandbox logs',
    })
    .input(
      z.object({
        sandboxID: z.string(),
        start: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(1000)
          .exactOptional(),
      }),
    )
    .output(SandboxLogsSchema),
  getV2SandboxesSandboxIDLogs: oc
    .route({
      method: 'GET',
      path: '/v2/sandboxes/{sandboxID}/logs',
      tags: ['sandboxes'],
      summary: 'Sandbox logs (v2)',
      description: 'Get sandbox logs',
      successDescription: 'Successfully returned the sandbox logs',
    })
    .input(
      z.object({
        sandboxID: z.string(),
        cursor: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(1000),
          )
          .default(1000)
          .exactOptional(),
        direction: LogsDirectionSchema.exactOptional(),
        level: LogLevelSchema.exactOptional(),
        search: z.string().max(256).exactOptional(),
      }),
    )
    .output(SandboxLogsV2ResponseSchema),
  getSandboxesSandboxID: oc
    .route({
      method: 'GET',
      path: '/sandboxes/{sandboxID}',
      tags: ['sandboxes'],
      summary: 'Sandbox',
      description: 'Get a sandbox by id',
      successDescription: 'Successfully returned the sandbox',
    })
    .input(z.object({ sandboxID: z.string() }))
    .output(SandboxDetailSchema),
  deleteSandboxesSandboxID: oc
    .route({
      method: 'DELETE',
      path: '/sandboxes/{sandboxID}',
      tags: ['sandboxes'],
      summary: 'Kill sandbox',
      description: 'Kill a sandbox',
      successStatus: 204,
      successDescription: 'The sandbox was killed successfully',
    })
    .input(z.object({ sandboxID: z.string() })),
  getSandboxesSandboxIDMetrics: oc
    .route({
      method: 'GET',
      path: '/sandboxes/{sandboxID}/metrics',
      tags: ['sandboxes'],
      summary: 'Sandbox metrics',
      description: 'Get sandbox metrics',
      successDescription: 'Successfully returned the sandbox metrics',
    })
    .input(
      z.object({
        sandboxID: z.string(),
        start: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        end: z.coerce
          .bigint()
          .pipe(z.int64().min(0n))
          .meta({
            description:
              'Unix timestamp for the end of the interval, in seconds, for which the metrics',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(SandboxMetricSchema)),
  getUnstableSandboxesSandboxIDRecord: oc
    .route({
      method: 'GET',
      path: '/unstable/sandboxes/{sandboxID}/record',
      tags: ['sandboxes'],
      summary: 'Sandbox record',
      description:
        "Returns the team's latest recorded run of the sandbox, including runs that have already ended, and whether its monitoring, logs and events data are still retained. Returns 404 when the team has no recorded run of the sandbox.",
      successDescription: 'Successfully returned the sandbox record',
    })
    .input(z.object({ sandboxID: z.string() }))
    .output(SandboxRecordSchema),
  postSandboxesSandboxIDPause: oc
    .route({
      method: 'POST',
      path: '/sandboxes/{sandboxID}/pause',
      tags: ['sandboxes'],
      summary: 'Pause sandbox',
      description:
        'Pause the sandbox. Answers 503 and leaves the sandbox running when it cannot be paused right now: its node is busy, it is being snapshotted, or `requireHealthyGuest` was set and the sandbox guest agent is not responding; retry later.',
      successStatus: 204,
      successDescription: 'The sandbox was paused successfully and can be resumed',
    })
    .input(
      z.object({
        sandboxID: z.string(),
        memory: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Whether to capture a full memory snapshot. When false, only the filesystem is persisted and resuming the sandbox cold-boots (reboots) it from disk, losing in-memory state, running processes, and open connections. Resume it with an explicit request (connect or resume); auto-resume, which can be triggered by arbitrary traffic, refuses such a sandbox. Defaults to true.',
          })
          .exactOptional(),
        requireHealthyGuest: z
          .boolean()
          .default(false)
          .meta({
            description:
              'The pause checks that the sandbox guest agent answers before it takes the snapshot. By default an unresponsive agent is recorded on the snapshot and the pause proceeds; the sandbox then shows `envdUnresponsiveAtPause` and a later resume must ask for `memory: false`, since restoring that memory would bring the unresponsive agent back. With this true, the pause is instead refused with 503 while the agent does not answer, and the sandbox keeps running. A filesystem-only pause (`memory: false`) is always refused while the agent does not answer, whatever this says.',
          })
          .exactOptional(),
      }),
    ),
  postSandboxesSandboxIDResume: oc
    .route({
      method: 'POST',
      path: '/sandboxes/{sandboxID}/resume',
      tags: ['sandboxes'],
      summary: 'Resume sandbox',
      description:
        'Resume the sandbox. Answers 409 when the sandbox is already running, or when its snapshot was taken while the sandbox guest agent was not responding and a plain resume would restore that memory (error_code sandbox_snapshot_guest_agent_unresponsive); resume such a sandbox without memory (`memory: false`).',
      deprecated: true,
      successStatus: 201,
      successDescription: 'The sandbox was resumed successfully',
    })
    .input(
      z.object({
        sandboxID: z.string(),
        timeout: z
          .int32()
          .min(0)
          .default(15)
          .meta({ description: 'Time to live for the sandbox in seconds.' })
          .exactOptional(),
        cpuCount: CPUCountSchema.meta({
          description:
            "Online vCPU target for the resumed sandbox. Defaults to the snapshot's cpuCount; at most the template's maxCpuCount (fixed-size templates accept only their cpuCount).",
        }).exactOptional(),
        memoryMB: MemoryMBSchema.meta({
          description:
            "Memory for the resumed sandbox in MiB. Defaults to the memory the sandbox had when it was paused; at least that, and at most the template's maxMemoryMB, in steps of 128 MiB above its memoryMB.",
        }).exactOptional(),
        autoPause: z
          .boolean()
          .meta({
            description: 'Automatically pauses the sandbox after the timeout',
            deprecated: true,
          })
          .exactOptional(),
        memory: z
          .boolean()
          .meta({
            description:
              'Defaults to true. When false, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
          })
          .exactOptional(),
      }),
    )
    .output(SandboxSchema),
  postSandboxesSandboxIDFork: oc
    .route({
      method: 'POST',
      path: '/sandboxes/{sandboxID}/fork',
      tags: ['sandboxes'],
      summary: 'Fork sandbox',
      description:
        'Fork the sandbox: checkpoint the running sandbox in place (it is briefly paused, snapshotted with its full memory state, and resumed on its node, keeping its ID and expiration untouched) and create count new sandboxes from that snapshot. Returns one result per requested fork, each carrying either the created sandbox or the error that prevented it from starting. A non-201 status means the request failed before any fork was attempted.',
      successStatus: 201,
      successDescription:
        "The sandbox was snapshotted and the forks were attempted; each entry reports one fork's outcome",
    })
    .input(
      z.object({
        sandboxID: z.string(),
        timeout: z
          .int32()
          .min(0)
          .default(15)
          .meta({ description: 'Time to live for the new forked sandboxes in seconds.' })
          .exactOptional(),
        count: z
          .int32()
          .min(1)
          .max(100)
          .default(1)
          .meta({
            description:
              'Number of forked sandboxes to create. All forks boot from the same snapshot, so the snapshot is captured once regardless of count. Each fork succeeds or fails independently; the outcome of each is reported in its entry of the response list.',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(SandboxForkResultSchema)),
  postSandboxesSandboxIDConnect: oc
    .route({
      method: 'POST',
      path: '/sandboxes/{sandboxID}/connect',
      tags: ['sandboxes'],
      summary: 'Connect sandbox',
      description:
        "Returns sandbox details. If the sandbox is paused, it will be resumed. TTL is only extended. Use POST /v2/sandboxes/{sandboxID}/connect instead. Answers 409 with error_code sandbox_snapshot_guest_agent_unresponsive when the paused sandbox's snapshot was taken while its guest agent was not responding and the request did not ask for `memory: false`.",
      deprecated: true,
      successDescription: 'The sandbox was already running',
    })
    .input(
      z.object({
        sandboxID: z.string(),
        timeout: z
          .int32()
          .min(0)
          .meta({
            description:
              'Timeout in seconds from the current time after which the sandbox should expire',
          }),
        memory: z
          .boolean()
          .meta({
            description:
              'Defaults to true. When false and the sandbox is paused, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
          })
          .exactOptional(),
      }),
    )
    .output(SandboxSchema),
  postV2SandboxesSandboxIDConnect: oc
    .route({
      method: 'POST',
      path: '/v2/sandboxes/{sandboxID}/connect',
      tags: ['sandboxes'],
      summary: 'Connect sandbox (v2)',
      description:
        "Returns sandbox details. If the sandbox is paused, it will be resumed. TTL is only extended. The request body is optional; an omitted timeout defaults to 300 seconds. Answers 409 with error_code sandbox_snapshot_guest_agent_unresponsive when the paused sandbox's snapshot was taken while its guest agent was not responding and the request did not ask for `memory: false`.",
      successDescription: 'The sandbox was already running',
    })
    .input(
      z.object({
        sandboxID: z.string(),
        timeout: z
          .int32()
          .min(1)
          .default(300)
          .meta({
            description:
              'Timeout in seconds from the current time after which the sandbox should expire',
          })
          .exactOptional(),
        memory: z
          .boolean()
          .meta({
            description:
              'Defaults to true. When false and the sandbox is paused, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
          })
          .exactOptional(),
        memoryMB: MemoryMBSchema.meta({
          description:
            "Memory for the sandbox in MiB when this connect resumes it, from its memory snapshot or by cold-booting (memory false). Defaults to the memory the sandbox had when it was paused; at least that, and at most the template's maxMemoryMB, in steps of 128 MiB above its memoryMB. A sandbox that is already running keeps its size and the field is ignored. For a paused sandbox, a size the snapshot or the team cannot take is refused with 400; a size it can take applies only when this connect resumes the sandbox, and is ignored when another request is already resuming it. The response's memoryMB reports the size the sandbox runs with.",
        }).exactOptional(),
        cpuCount: CPUCountSchema.meta({
          description:
            "Online vCPU target for the sandbox when this connect resumes it, from its memory snapshot or by cold-booting (memory false). Defaults to the snapshot's cpuCount; for a resizable template (one with maxCpuCount) that count is lowered to the team's vCPU limit when above it. A requested count is at most the template's maxCpuCount (fixed-size templates accept only their cpuCount) and the team's vCPU limit, and is refused when resizable templates are not enabled for the team. Like memoryMB: a sandbox that is already running keeps its count and the field is ignored. For a paused sandbox, a count the snapshot or the team cannot take is refused with 400; a count it can take applies only when this connect resumes the sandbox, and is ignored when another request is already resuming it. The response's cpuCount reports the count the sandbox runs with.",
        }).exactOptional(),
      }),
    )
    .output(SandboxSchema),
  postSandboxesSandboxIDTimeout: oc
    .route({
      method: 'POST',
      path: '/sandboxes/{sandboxID}/timeout',
      tags: ['sandboxes'],
      summary: 'Set sandbox timeout',
      description:
        'Set the timeout for the sandbox. The sandbox will expire x seconds from the time of the request. Calling this method multiple times overwrites the TTL, each time using the current timestamp as the starting point to measure the timeout duration.',
      successStatus: 204,
      successDescription: 'Successfully set the sandbox timeout',
    })
    .input(
      z.object({
        sandboxID: z.string(),
        timeout: z
          .int32()
          .min(0)
          .meta({
            description:
              'Timeout in seconds from the current time after which the sandbox should expire',
          }),
      }),
    ),
  putSandboxesSandboxIDPausedRetention: oc
    .route({
      method: 'PUT',
      path: '/sandboxes/{sandboxID}/paused-retention',
      tags: ['sandboxes'],
      summary: 'Set the paused sandbox retention',
      description:
        "Replace the sandbox's paused retention (pausedRetentionSeconds); null removes it. For a paused sandbox the clock restarts: expiresAt becomes the time of the request plus the new retention, or null when the retention is removed. A running sandbox keeps the new retention for when its current run ends.",
      successStatus: 204,
      successDescription: 'Successfully set the paused sandbox retention',
    })
    .input(
      z.object({
        sandboxID: z.string(),
        pausedRetentionSeconds: SandboxPausedRetentionSecondsSchema,
      }),
    ),
  putSandboxesSandboxIDNetwork: oc
    .route({
      method: 'PUT',
      path: '/sandboxes/{sandboxID}/network',
      tags: ['sandboxes'],
      summary: 'Update sandbox network',
      description:
        'Update the network configuration for a running sandbox. Replaces the current egress rules with the provided configuration. Omitting field clears it.',
      successStatus: 204,
      successDescription: 'Successfully updated the sandbox network configuration',
    })
    .input(
      z.object({
        sandboxID: z.string(),
        allowOut: z
          .array(z.string())
          .meta({
            description:
              'List of allowed destinations for egress traffic. Each entry can be a CIDR block (e.g. "8.8.8.8/32"), a bare IP address (e.g. "8.8.8.8"), or a domain name (e.g. "example.com", "*.example.com"). Allowed entries always take precedence over denied entries. When allowOut contains a domain, the servers in dnsServers (8.8.8.8 by default) are also allowed.',
          })
          .exactOptional(),
        denyOut: z
          .array(z.string())
          .meta({
            description:
              'List of denied CIDR blocks or IP addresses for egress traffic. Domain names are not supported for deny rules.',
          })
          .exactOptional(),
        dnsServers: z
          .array(z.string())
          .max(10)
          .meta({
            description:
              "DNS servers the sandbox can reach when allowOut contains a domain. Each entry must be an IPv4 address, and all traffic to it is allowed. Omit it to reset to the default nameserver 8.8.8.8, or pass an empty list to allow none. This does not change the sandbox's /etc/resolv.conf.",
          })
          .exactOptional(),
        egressProxy: SandboxEgressProxyConfigSchema.exactOptional(),
        rules: z
          .record(z.string(), z.array(SandboxNetworkRuleSchema))
          .meta({
            description:
              'Per-domain transform rules applied to matching outbound HTTPS requests. Replaces all existing rules when provided. Keys may be exact DNS names or a single leading wildcard (for example, "*.example.com"), and are normalized to lowercase on write. Wildcards match subdomains at any depth but not the apex domain; a bare "*" is invalid. Exact rules take precedence, followed by the longest matching wildcard suffix, and matching rule sets are not merged. Broad wildcards such as "*.com" are allowed and may expose transformed credentials to every matching destination the sandbox contacts. Rules do not grant network access; configure allowOut separately to permit the destination.\n',
          })
          .exactOptional(),
        allow_internet_access: z
          .boolean()
          .meta({
            description:
              'Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.',
          })
          .exactOptional(),
      }),
    ),
  postSandboxesSandboxIDRefreshes: oc
    .route({
      method: 'POST',
      path: '/sandboxes/{sandboxID}/refreshes',
      tags: ['sandboxes'],
      summary: 'Refresh sandbox',
      description: 'Refresh the sandbox extending its time to live',
      successStatus: 204,
      successDescription: 'Successfully refreshed the sandbox',
    })
    .input(
      z.object({
        sandboxID: z.string(),
        duration: z
          .int()
          .min(0)
          .max(3600)
          .meta({ description: 'Duration for which the sandbox should be kept alive in seconds' })
          .exactOptional(),
      }),
    ),
  postSandboxesSandboxIDSnapshots: oc
    .route({
      method: 'POST',
      path: '/sandboxes/{sandboxID}/snapshots',
      tags: ['sandboxes'],
      summary: 'Create snapshot',
      description:
        "Create a persistent snapshot from the sandbox's current state. Snapshots can be used to create new sandboxes and persist beyond the original sandbox's lifetime.",
      successStatus: 201,
      successDescription: 'Snapshot created successfully',
    })
    .input(
      z.object({
        sandboxID: z.string(),
        name: z
          .string()
          .meta({
            description:
              'Optional name for the snapshot template. If a snapshot template with this name already exists, a new build will be assigned to the existing template instead of creating a new one.',
          })
          .exactOptional(),
        memory: z
          .boolean()
          .meta({
            description:
              "Whether to capture a full memory snapshot. When false, only the filesystem is persisted: the snapshot is smaller and faster to take, and sandboxes created from it cold-boot (start fresh from disk) instead of restoring memory, so they begin without the source sandbox's running processes, in-memory state, and open connections. The source sandbox keeps running in both cases. Defaults to true.",
          })
          .exactOptional(),
      }),
    )
    .output(SnapshotInfoSchema),
  getSnapshots: oc
    .route({
      method: 'GET',
      path: '/snapshots',
      tags: ['snapshots'],
      summary: 'List snapshots',
      description: 'List all snapshots for the team',
      successDescription: 'Successfully returned snapshots',
    })
    .input(
      z.object({
        sandboxID: z
          .string()
          .meta({ description: 'Filter snapshots by source sandbox ID' })
          .exactOptional(),
        name: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(z.array(SnapshotInfoSchema)),
  postV3Templates: oc
    .route({
      method: 'POST',
      path: '/v3/templates',
      tags: ['templates'],
      summary: 'Create template (v3)',
      description: 'Create a new template.',
      successStatus: 202,
      successDescription: 'The build was requested successfully',
    })
    .input(TemplateBuildRequestV3Schema)
    .output(TemplateRequestResponseV3Schema),
  getV2Templates: oc
    .route({
      method: 'GET',
      path: '/v2/templates',
      tags: ['templates'],
      summary: 'List templates (v2)',
      description: 'List all templates',
      successDescription: 'Successfully returned all templates',
    })
    .input(
      z.object({
        teamID: z
          .string()
          .meta({
            description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
          })
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    )
    .output(z.array(TemplateSchema)),
  getTemplatesTemplateIDFilesHash: oc
    .route({
      method: 'GET',
      path: '/templates/{templateID}/files/{hash}',
      tags: ['templates'],
      summary: 'Template build file upload URL',
      description: 'Get an upload link for a tar file containing build layer files',
      successStatus: 201,
      successDescription: 'The upload link where to upload the tar file',
    })
    .input(
      z.object({
        templateID: z.string(),
        hash: z
          .string()
          .regex(/^[0-9a-f]{64}$/)
          .meta({ description: 'Hash of the files (lowercase hex SHA-256)' }),
      }),
    )
    .output(TemplateBuildFileUploadSchema),
  getTemplates: oc
    .route({
      method: 'GET',
      path: '/templates',
      tags: ['templates'],
      summary: 'List templates',
      description:
        'List all templates. Returns 400 when the team has more than 5000 templates; use /v2/templates to page through them.',
      deprecated: true,
      successDescription: 'Successfully returned all templates',
    })
    .input(
      z.object({
        teamID: z
          .string()
          .meta({
            description: 'Identifier of the team, as its UUID or its public project ID (prj_)',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(TemplateSchema)),
  getDefaultTemplates: oc
    .route({
      method: 'GET',
      path: '/default-templates',
      tags: ['templates'],
      summary: 'List default templates',
      description:
        "Lists the platform's default templates, ordered by template ID. Deleted templates are left out. Templates that are not public are listed only to their own team and to admin callers. The build, resources and envd version are those of the newest ready build tagged `default`, the one a sandbox started from the template runs, and are zero or empty when there is none; `buildStatus` describes the newest build tagged `default` in any state. Usage fields (`spawnCount`, `buildCount`, `lastSpawnedAt`, `createdBy`) are reported only for the caller's own templates and to admin callers.\n",
      successDescription: 'Successfully returned the default templates',
    })
    .output(z.array(TemplateSchema)),
  getUnstableTemplatesSearch: oc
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
      z.object({
        search: z.string().max(256).exactOptional(),
        sort: z
          .enum(['created_at_desc', 'created_at_asc', 'updated_at_desc', 'updated_at_asc'])
          .default('created_at_desc')
          .exactOptional(),
        public: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(TemplateSearchResponseSchema),
  getUnstableBuilds: oc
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
      z.object({
        build_id_or_template: z.string().exactOptional(),
        statuses: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(BuildStatusSchema),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(BuildsListResponseSchema),
  getUnstableBuildsStatuses: oc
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
      z.object({
        build_ids: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()).max(100),
          ),
        ),
      }),
    )
    .output(BuildsStatusesResponseSchema),
  getUnstableBuildsBuildID: oc
    .route({
      method: 'GET',
      path: '/unstable/builds/{buildID}',
      tags: ['unstable'],
      summary: 'Build details',
      description:
        "Returns a build of the team with the names of its template. For E2B's own clients: it may change or disappear without notice.\n",
      successDescription: 'Successfully returned build details.',
    })
    .input(z.object({ buildID: z.string() }))
    .output(BuildInfoSchema),
  getTemplatesTemplateID: oc
    .route({
      method: 'GET',
      path: '/templates/{templateID}',
      tags: ['templates'],
      summary: 'List template builds',
      description: 'List all builds for a template',
      successDescription: 'Successfully returned the template with its builds',
    })
    .input(
      z.object({
        templateID: z.string(),
        nextToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    )
    .output(TemplateWithBuildsSchema),
  deleteTemplatesTemplateID: oc
    .route({
      method: 'DELETE',
      path: '/templates/{templateID}',
      tags: ['templates'],
      summary: 'Delete template',
      description: 'Delete a template',
      successStatus: 204,
      successDescription: 'The template was deleted successfully',
    })
    .input(z.object({ templateID: z.string() })),
  patchTemplatesTemplateID: oc
    .route({
      method: 'PATCH',
      path: '/templates/{templateID}',
      tags: ['templates'],
      summary: 'Update template',
      description: 'Update template',
      deprecated: true,
      successDescription: 'The template was updated successfully',
    })
    .input(
      z.object({
        templateID: z.string(),
        public: z
          .boolean()
          .meta({ description: 'Whether the template is public or only accessible by the team' })
          .exactOptional(),
      }),
    ),
  getTemplatesTemplateIDBuilds: oc
    .route({
      method: 'GET',
      path: '/templates/{templateID}/builds',
      tags: ['templates'],
      summary: "List a template's builds",
      description:
        'List the builds of a template, newest first. The template is given by its ID or name. A template named `aliases` is given by its ID or by its name with the team prefix.',
      successDescription: 'Successfully returned the template builds',
    })
    .input(
      z.object({
        templateID: z.string(),
        nextToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
        statuses: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(TemplateBuildStatusSchema).refine((val) => new Set(val).size === val.length),
            ),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()).max(100),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TemplateBuildWithTagsSchema)),
  postV2TemplatesTemplateIDBuildsBuildID: oc
    .route({
      method: 'POST',
      path: '/v2/templates/{templateID}/builds/{buildID}',
      tags: ['templates'],
      summary: 'Start template build (v2)',
      description:
        'Start the build. With an Idempotency-Key, replays continue to work after the build has left the waiting state.',
      successStatus: 202,
      successDescription: 'The build has started',
    })
    .input(
      z.object({
        templateID: z.string(),
        buildID: z.string(),
        fromImage: z
          .string()
          .min(1)
          .meta({ description: 'Image to use as a base for the template build' })
          .exactOptional(),
        fromTemplate: z
          .string()
          .min(1)
          .meta({ description: 'Template to use as a base for the template build' })
          .exactOptional(),
        fromImageRegistry: FromImageRegistrySchema.exactOptional(),
        force: z
          .boolean()
          .default(false)
          .meta({
            description: 'Whether the whole build should be forced to run regardless of the cache',
          })
          .exactOptional(),
        steps: z
          .array(TemplateStepSchema)
          .default([])
          .meta({ description: 'List of steps to execute in the template build' })
          .exactOptional(),
        startCmd: z
          .string()
          .meta({ description: 'Start command to execute in the template after the build' })
          .exactOptional(),
        readyCmd: z
          .string()
          .meta({ description: 'Ready check command to execute in the template after the build' })
          .exactOptional(),
      }),
    ),
  getV2TemplatesTemplateID: oc
    .route({
      method: 'GET',
      path: '/v2/templates/{templateID}',
      tags: ['templates'],
      summary: 'Template info (v2)',
      description:
        'Get a template by its ID or name, with its default build and without its other builds.',
      successDescription: 'Successfully returned the template',
    })
    .input(z.object({ templateID: z.string() }))
    .output(TemplateV2Schema),
  patchV2TemplatesTemplateID: oc
    .route({
      method: 'PATCH',
      path: '/v2/templates/{templateID}',
      tags: ['templates'],
      summary: 'Update template (v2)',
      description: 'Update template',
      successDescription: 'The template was updated successfully',
    })
    .input(
      z.object({
        templateID: z.string(),
        public: z
          .boolean()
          .meta({ description: 'Whether the template is public or only accessible by the team' })
          .exactOptional(),
      }),
    )
    .output(TemplateUpdateResponseSchema),
  getTemplatesTemplateIDBuildsBuildIDStatus: oc
    .route({
      method: 'GET',
      path: '/templates/{templateID}/builds/{buildID}/status',
      tags: ['templates'],
      summary: 'Template build status',
      description: 'Get template build info',
      successDescription: 'Successfully returned the template',
    })
    .input(
      z.object({
        templateID: z.string(),
        buildID: z.string(),
        logsOffset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(100),
          )
          .default(100)
          .exactOptional(),
        level: LogLevelSchema.exactOptional(),
      }),
    )
    .output(TemplateBuildInfoSchema),
  getTemplatesTemplateIDBuildsBuildIDLogs: oc
    .route({
      method: 'GET',
      path: '/templates/{templateID}/builds/{buildID}/logs',
      tags: ['templates'],
      summary: 'Template build logs',
      description: 'Get template build logs',
      successDescription: 'Successfully returned the template build logs',
    })
    .input(
      z.object({
        templateID: z.string(),
        buildID: z.string(),
        cursor: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0).max(100),
          )
          .default(100)
          .exactOptional(),
        direction: LogsDirectionSchema.exactOptional(),
        level: LogLevelSchema.exactOptional(),
        source: LogsSourceSchema.exactOptional(),
      }),
    )
    .output(TemplateBuildLogsResponseSchema),
  postTemplatesTags: oc
    .route({
      method: 'POST',
      path: '/templates/tags',
      tags: ['tags'],
      summary: 'Assign template tags',
      description: 'Assign tag(s) to a template build.',
      successStatus: 201,
      successDescription: 'Tag assigned successfully',
    })
    .input(AssignTemplateTagsRequestSchema)
    .output(AssignedTemplateTagsSchema),
  deleteTemplatesTags: oc
    .route({
      method: 'DELETE',
      path: '/templates/tags',
      tags: ['tags'],
      summary: 'Delete template tags',
      description: 'Delete multiple tags from templates',
      successStatus: 204,
      successDescription: 'Tags deleted successfully',
    })
    .input(DeleteTemplateTagsRequestSchema),
  getTemplatesTemplateIDTags: oc
    .route({
      method: 'GET',
      path: '/templates/{templateID}/tags',
      tags: ['tags'],
      summary: 'List template tags',
      description: 'List all tags for a template',
      successDescription: 'Successfully returned the template tags',
    })
    .input(z.object({ templateID: z.string() }))
    .output(z.array(TemplateTagSchema)),
  getTemplatesTemplateIDTagsGroups: oc
    .route({
      method: 'GET',
      path: '/templates/{templateID}/tags/groups',
      tags: ['tags'],
      summary: 'List template tag groups',
      description:
        "Lists the template's tags that have at least one ready build, each with its most recent ready assignments, paginated over tags with a keyset cursor. Returns 404 when the template does not exist or belongs to another team.\n",
      successDescription: 'Successfully returned template tag groups',
    })
    .input(
      z.object({
        templateID: z.string(),
        assignmentLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(25),
          )
          .default(6)
          .exactOptional(),
        tagsLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        tagsCursor: z.string().exactOptional(),
        search: z
          .string()
          .regex(/^[a-z0-9._-]*$/)
          .max(64)
          .exactOptional(),
        sort: z
          .enum(['latest_desc', 'latest_asc', 'name_asc', 'name_desc'])
          .default('latest_desc')
          .exactOptional(),
      }),
    )
    .output(TemplateTagGroupsResponseSchema),
  getTemplatesTemplateIDTagsCount: oc
    .route({
      method: 'GET',
      path: '/templates/{templateID}/tags/count',
      tags: ['tags'],
      summary: 'Count template tags',
      description:
        'Returns the number of distinct tags of the template that have at least one ready build. Returns 404 when the template does not exist or belongs to another team.\n',
      successDescription: 'Successfully returned the tag count',
    })
    .input(z.object({ templateID: z.string() }))
    .output(TemplateTagsCountResponseSchema),
  getTemplatesTemplateIDTagsExists: oc
    .route({
      method: 'GET',
      path: '/templates/{templateID}/tags/exists',
      tags: ['tags'],
      summary: 'Check template tag',
      description:
        'Checks whether a tag of the template has at least one ready build. Returns 404 when the template does not exist or belongs to another team.\n',
      successDescription: 'Successfully checked the tag',
    })
    .input(z.object({ templateID: z.string(), tag: z.string().min(1) }))
    .output(TemplateTagExistsResponseSchema),
  getTemplatesTemplateIDTagsTagAssignments: oc
    .route({
      method: 'GET',
      path: '/templates/{templateID}/tags/{tag}/assignments',
      tags: ['tags'],
      summary: 'List template tag assignments',
      description:
        'Lists the ready assignments of one tag of the template, newest first, with keyset cursor pagination. Returns 404 when the template does not exist or belongs to another team.\n',
      successDescription: 'Successfully returned the tag assignments',
    })
    .input(
      z.object({
        templateID: z.string(),
        tag: z.string().meta({ description: 'Tag name' }),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
      }),
    )
    .output(TemplateTagAssignmentsResponseSchema),
  getTemplatesAliasesAlias: oc
    .route({
      method: 'GET',
      path: '/templates/aliases/{alias}',
      tags: ['templates'],
      summary: 'Check template alias',
      description: 'Check if template with given alias exists',
      successDescription: 'Successfully queried template by alias',
    })
    .input(z.object({ alias: z.string().meta({ description: 'Template alias' }) }))
    .output(TemplateAliasResponseSchema),
  getNodes: oc
    .route({
      method: 'GET',
      path: '/nodes',
      tags: ['admin'],
      summary: 'List nodes',
      description: 'List all nodes',
      successDescription: 'Successfully returned all nodes',
    })
    .input(z.object({ clusterID: z.uuid().exactOptional() }))
    .output(z.array(NodeSchema)),
  getNodesNodeID: oc
    .route({
      method: 'GET',
      path: '/nodes/{nodeID}',
      tags: ['admin'],
      summary: 'Node info',
      description: 'Get node info',
      successDescription: 'Successfully returned the node',
    })
    .input(z.object({ nodeID: z.string(), clusterID: z.uuid().exactOptional() }))
    .output(NodeDetailSchema),
  postNodesNodeID: oc
    .route({
      method: 'POST',
      path: '/nodes/{nodeID}',
      tags: ['admin'],
      summary: 'Change node status',
      description: 'Change status of a node',
      successStatus: 204,
      successDescription: 'The node status was changed successfully',
    })
    .input(
      z.object({
        nodeID: z.string(),
        clusterID: z.uuid().meta({ description: 'Identifier of the cluster' }).exactOptional(),
        status: NodeStatusSchema,
        owner: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/)
          .min(1)
          .max(63)
          .meta({
            description:
              'Owner of a standby override; required to release a standby that carries one',
          })
          .exactOptional(),
        force: z
          .boolean()
          .meta({ description: 'Apply the status and owner regardless of the recorded owner' })
          .exactOptional(),
      }),
    ),
  getNodesNodeIDSandboxes: oc
    .route({
      method: 'GET',
      path: '/nodes/{nodeID}/sandboxes',
      tags: ['admin'],
      summary: 'Node sandboxes',
      description: 'List the sandboxes the API confirms are running on the node',
      successDescription: "Successfully returned the node's sandboxes",
    })
    .input(z.object({ nodeID: z.string(), clusterID: z.uuid().exactOptional() }))
    .output(NodeSandboxesSchema),
  postAdminTeamsTeamIDSandboxesKill: oc
    .route({
      method: 'POST',
      path: '/admin/teams/{teamID}/sandboxes/kill',
      tags: ['admin'],
      summary: 'Kill all sandboxes for a team',
      description: 'Kills all sandboxes for the specified team',
      successDescription: 'Successfully killed sandboxes',
    })
    .input(z.object({ teamID: z.uuid() }))
    .output(AdminSandboxKillResultSchema),
  getAdminSandboxesRunningCounts: oc
    .route({
      method: 'GET',
      path: '/admin/sandboxes/running-counts',
      tags: ['admin'],
      summary: 'Count running sandboxes by team',
      description:
        'Returns a shared snapshot normally refreshed after five seconds. A\nsandbox transitioning out of running can remain counted until removal.\n',
      successDescription: 'Running sandbox counts keyed by team ID',
    })
    .output(AdminTeamRunningSandboxCountsSchema),
  getAdminSandboxesSandboxID: oc
    .route({
      method: 'GET',
      path: '/admin/sandboxes/{sandboxID}',
      tags: ['admin'],
      summary: "Get a sandbox's team and state",
      description:
        'Reads the team and state of a sandbox from its latest lifecycle event.\nThe state lags the sandbox while that event is in flight. A sandbox\nwhose events have expired is not found.\n',
      successDescription: 'The sandbox, its team and its state',
    })
    .input(z.object({ sandboxID: z.string() }))
    .output(AdminSandboxSchema),
  getUnstableAdminSandboxesSandboxIDOverview: oc
    .route({
      method: 'GET',
      path: '/unstable/admin/sandboxes/{sandboxID}/overview',
      tags: ['admin'],
      summary: 'Sandbox overview',
      description:
        "Reads a sandbox's team, snapshot template, most recent pause and newest\ndefault-tag build from the database. The team comes from the\nstopped-sandbox log, or from the snapshot when the sandbox has not\nstopped. Returns 404 when neither knows the sandbox. A sandbox without\na snapshot returns null `snapshotTemplateId`, `lastPause` and\n`latestBuild`.\n",
      successDescription: 'The sandbox overview',
    })
    .input(z.object({ sandboxID: z.string() }))
    .output(AdminSandboxOverviewSchema),
  getUnstableAdminSandboxesSandboxIDBuilds: oc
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
      z.object({
        sandboxID: z.string(),
        statusGroup: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(AdminSandboxBuildStatusGroupSchema),
            ),
          )
          .exactOptional(),
        tag: z.string().min(1).default('default').exactOptional(),
        order: OrderDirectionSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(AdminSandboxBuildListSchema),
  postUnstableAdminSandboxesSandboxIDBuildsRestore: oc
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
    .output(AdminSandboxBuildRestoreResultSchema),
  postAdminTeamsTeamIDBuildsCancel: oc
    .route({
      method: 'POST',
      path: '/admin/teams/{teamID}/builds/cancel',
      tags: ['admin'],
      summary: 'Cancel all builds for a team',
      description: 'Cancels all in-progress and pending builds for the specified team',
      successDescription: 'Successfully cancelled builds',
    })
    .input(z.object({ teamID: z.uuid() }))
    .output(AdminBuildCancelResultSchema),
  getAdminTeamsTeamIDApiKeys: oc
    .route({
      method: 'GET',
      path: '/admin/teams/{teamID}/api-keys',
      tags: ['admin'],
      summary: 'List team API keys as admin',
      description:
        "Lists a team's API keys for internal service workflows. Unlike `GET /api-keys`, it does not resolve the team, so it also answers for a banned team.",
      successDescription: "Successfully returned the team's API keys",
    })
    .input(z.object({ teamID: z.uuid() }))
    .output(z.array(TeamAPIKeySchema)),
  postAdminTeamsTeamIDApiKeys: oc
    .route({
      method: 'POST',
      path: '/admin/teams/{teamID}/api-keys',
      tags: ['admin'],
      summary: 'Create team API key as admin',
      description: 'Creates a team API key for internal service workflows.',
      successStatus: 201,
      successDescription: 'Team API key created successfully',
    })
    .input(
      z.object({ teamID: z.uuid(), name: z.string().meta({ description: 'Name of the API key' }) }),
    )
    .output(CreatedTeamAPIKeySchema),
  deleteAdminTeamsTeamIDApiKeysApiKeyID: oc
    .route({
      method: 'DELETE',
      path: '/admin/teams/{teamID}/api-keys/{apiKeyID}',
      tags: ['admin'],
      summary: 'Delete team API key as admin',
      description: 'Deletes a team API key for internal service workflows.',
      successStatus: 204,
      successDescription: 'Team API key deleted successfully',
    })
    .input(z.object({ teamID: z.uuid(), apiKeyID: z.string() })),
  getUnstableManagementTelemetryNames: oc
    .route({
      method: 'GET',
      path: '/unstable/management/telemetry/names',
      tags: ['admin'],
      summary: 'Read team and cluster names for telemetry.',
      description:
        'Requires a direct mutual TLS connection from the configured telemetry reader service identity. Bearer tokens and forwarded identity headers are not accepted. Returns regional team and cluster names without connection credentials. Deleted projects and clusters being deleted are omitted.',
      successDescription: 'Current regional names.',
    })
    .output(TelemetryNamesSchema),
  deleteUnstableManagementClustersClusterID: oc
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
    .input(z.object({ clusterID: z.uuid() })),
  deleteUnstableManagementClustersClusterIDRegistration: oc
    .route({
      method: 'DELETE',
      path: '/unstable/management/clusters/{clusterID}/registration',
      tags: ['admin'],
      summary: 'Remove a cluster and leave surviving projects without a runtime.',
      successStatus: 204,
      successDescription:
        'Surviving projects keep their original cluster and lose runtime access. To run on another cluster, create a project with a new ID. Deleting the old project releases its slug but does not transfer its templates or API keys.',
    })
    .input(z.object({ clusterID: z.uuid() })),
  getUnstableManagementClustersClusterIDProjects: oc
    .route({
      method: 'GET',
      path: '/unstable/management/clusters/{clusterID}/projects',
      tags: ['admin'],
      summary: 'List the projects assigned to a cluster.',
      description:
        'Returns the ID of every project whose team is assigned to the cluster, whichever way it was assigned. A deleted project is never assigned. An absent cluster has no projects.',
      successDescription: 'The projects assigned to the cluster.',
    })
    .input(z.object({ clusterID: z.uuid() }))
    .output(ManagementClusterProjectsSchema),
  putUnstableManagementClustersClusterIDDeletion: oc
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
    .input(z.object({ clusterID: z.uuid() })),
  getUnstableManagementClustersClusterIDDestroyReadiness: oc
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
    .input(z.object({ clusterID: z.uuid() })),
  putUnstableManagementProjectsProjectID: oc
    .route({
      method: 'PUT',
      path: '/unstable/management/projects/{projectID}',
      tags: ['admin'],
      summary: 'Create or reconcile a project.',
      successDescription: 'Existing project reconciled.',
    })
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
    .output(ManagementProjectSchema),
  deleteUnstableManagementProjectsProjectID: oc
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
    .input(z.object({ projectID: z.uuid() })),
  putUnstableManagementProjectsProjectIDMembersUserID: oc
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
    ),
  putUnstableManagementProjectsProjectIDLimits: oc
    .route({
      method: 'PUT',
      path: '/unstable/management/projects/{projectID}/limits',
      tags: ['admin'],
      summary: 'Reconcile effective limits for a project.',
      successStatus: 204,
      successDescription: 'Effective limits are synchronized.',
    })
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
    ),
  putUnstableManagementProjectsProjectIDSettings: oc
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
    ),
  putUnstableManagementProjectsProjectIDBlock: oc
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
    ),
  putUnstableManagementProjectsProjectIDBan: oc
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
    ),
  postUnstableAdminTeamsQuery: oc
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
    .output(AdminTeamListSchema),
  postUnstableAdminTeamsBans: oc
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
    .output(AdminTeamsBanResultSchema),
  getUnstableAdminTeamsTeamID: oc
    .route({
      method: 'GET',
      path: '/unstable/admin/teams/{teamID}',
      tags: ['admin'],
      summary: 'Team as admin',
      description:
        'Returns a team with its sandbox scheduling labels and cluster. It also answers for a banned or blocked team.',
      successDescription: 'The team',
    })
    .input(z.object({ teamID: z.uuid() }))
    .output(AdminTeamSchema),
  putUnstableAdminTeamsTeamIDSchedulingLabels: oc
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
    .output(AdminTeamSchedulingLabelsSchema),
  putUnstableAdminTeamsTeamIDBan: oc
    .route({
      method: 'PUT',
      path: '/unstable/admin/teams/{teamID}/ban',
      tags: ['admin'],
      summary: 'Ban a team',
      description:
        'Marks the team as banned so its API keys stop authenticating, then\nkills its sandboxes and cancels its builds. The ban is stored first:\na failure to kill or cancel is reported in the result and does not\nundo it. Killing and cancelling stop after a fixed time budget, and a\nstep cut short is reported as failed. Banning an already banned team\nrepeats the kill and cancel. The work continues if the caller\ndisconnects.\n',
      successDescription: 'The team is banned',
    })
    .input(z.object({ teamID: z.uuid() }))
    .output(AdminTeamBanResultSchema),
  deleteUnstableAdminTeamsTeamIDBan: oc
    .route({
      method: 'DELETE',
      path: '/unstable/admin/teams/{teamID}/ban',
      tags: ['admin'],
      summary: 'Unban a team',
      description: "Clears the team's ban. Idempotent.",
      successStatus: 204,
      successDescription: 'The team is not banned',
    })
    .input(z.object({ teamID: z.uuid() })),
  getUnstableAdminClustersTeamCounts: oc
    .route({
      method: 'GET',
      path: '/unstable/admin/clusters/team-counts',
      tags: ['admin'],
      summary: "Count each cluster's teams as admin",
      description:
        'Returns the number of live teams assigned to each remote cluster. A cluster no live team is assigned to is absent. It reads only the teams, so it answers without a cluster service.',
      successDescription: 'The team count of every cluster a live team is assigned to',
    })
    .output(ClusterTeamCountListSchema),
  getUnstableAdminClustersClusterIDTeams: oc
    .route({
      method: 'GET',
      path: '/unstable/admin/clusters/{clusterID}/teams',
      tags: ['admin'],
      summary: "List a cluster's teams as admin",
      description: 'Lists the teams assigned to the cluster.',
      successDescription: 'The page of teams assigned to the cluster',
    })
    .input(
      z.object({
        clusterID: z.uuid(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        sortBy: z.enum(['createdAt', 'name']).default('createdAt').exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(ClusterTeamListResponseSchema),
  getUnstableAdminTemplatesAliases: oc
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
      z.object({
        search: z.string().min(1),
        nextToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    )
    .output(z.array(AdminTemplateAliasesSchema)),
  postUnstableAdminTemplatesAliases: oc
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
    .output(AdminTemplateAliasSchema),
  postUnstableAdminTemplatesAliasesResolve: oc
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
    .output(AdminTemplateAliasResolveResponseSchema),
  deleteUnstableAdminTemplatesAliasesAliasID: oc
    .route({
      method: 'DELETE',
      path: '/unstable/admin/templates/aliases/{aliasID}',
      tags: ['admin'],
      summary: 'Remove a template alias without a namespace as admin',
      description:
        'Removes an alias without a namespace. A namespaced alias is not removed and answers 404.\n',
      successDescription: 'The alias was removed',
    })
    .input(z.object({ aliasID: z.uuid() }))
    .output(AdminTemplateAliasDeletedSchema),
  postUnstableAdminTemplatesDefaults: oc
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
    .output(AdminDefaultTemplateSchema),
  deleteUnstableAdminTemplatesDefaultsTemplateID: oc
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
    .input(z.object({ templateID: z.string() })),
  patchUnstableAdminTemplatesDefaultsTemplateID: oc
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
    .output(AdminDefaultTemplateSchema),
  getUnstableAdminTemplatesLookup: oc
    .route({
      method: 'GET',
      path: '/unstable/admin/templates/lookup',
      tags: ['admin'],
      summary: 'Look up a template as admin',
      description:
        "Resolves `query` as, in order: a build ID (a UUID, matched to the template of the build's newest assignment, with no fallback), a template ID, or a template name (`namespace/alias`, or an alias without a namespace). Returns the template with its owning team, its aliases and its newest builds. Deleted templates are not found.\n",
      successDescription: 'Successfully resolved the template',
    })
    .input(z.object({ query: z.string().min(1) }))
    .output(AdminTemplateLookupSchema),
  getApiKeys: oc
    .route({
      method: 'GET',
      path: '/api-keys',
      tags: ['api-keys'],
      summary: 'List team API keys',
      description: 'List all team API keys',
      successDescription: 'Successfully returned all team API keys',
    })
    .output(z.array(TeamAPIKeySchema)),
  postApiKeys: oc
    .route({
      method: 'POST',
      path: '/api-keys',
      tags: ['api-keys'],
      summary: 'Create team API key',
      description: 'Create a new team API key',
      successStatus: 201,
      successDescription: 'Team API key created successfully',
    })
    .input(NewTeamAPIKeySchema)
    .output(CreatedTeamAPIKeySchema),
  deleteApiKeysApiKeyID: oc
    .route({
      method: 'DELETE',
      path: '/api-keys/{apiKeyID}',
      tags: ['api-keys'],
      summary: 'Delete team API key',
      description: 'Delete a team API key',
      successStatus: 204,
      successDescription: 'Team API key deleted successfully',
    })
    .input(z.object({ apiKeyID: z.string() })),
  patchApiKeysApiKeyID: oc
    .route({
      method: 'PATCH',
      path: '/api-keys/{apiKeyID}',
      tags: ['api-keys'],
      summary: 'Update team API key',
      description: 'Update a team API key',
      successDescription: 'Team API key updated successfully',
    })
    .input(
      z.object({
        apiKeyID: z.string(),
        name: z.string().meta({ description: 'New name for the API key' }),
      }),
    ),
  getVolumes: oc
    .route({
      method: 'GET',
      path: '/volumes',
      tags: ['volumes'],
      summary: 'List team volumes',
      description: 'List all team volumes',
      successDescription: 'Successfully listed all team volumes',
    })
    .output(z.array(VolumeSchema)),
  postVolumes: oc
    .route({
      method: 'POST',
      path: '/volumes',
      tags: ['volumes'],
      summary: 'Create team volume',
      description: 'Create a new team volume',
      successStatus: 201,
      successDescription: 'Successfully created a new team volume',
    })
    .input(NewVolumeSchema)
    .output(VolumeAndTokenSchema),
  getVolumesVolumeID: oc
    .route({
      method: 'GET',
      path: '/volumes/{volumeID}',
      tags: ['volumes'],
      summary: 'Team volume',
      description: 'Get team volume info',
      successDescription: 'Successfully retrieved a team volume',
    })
    .input(z.object({ volumeID: z.string() }))
    .output(VolumeAndTokenSchema),
  deleteVolumesVolumeID: oc
    .route({
      method: 'DELETE',
      path: '/volumes/{volumeID}',
      tags: ['volumes'],
      summary: 'Delete team volume',
      description: 'Delete a team volume',
      successStatus: 204,
      successDescription: 'Successfully deleted a team volume',
    })
    .input(z.object({ volumeID: z.string() })),
  getSecrets: oc
    .route({
      method: 'GET',
      path: '/secrets',
      tags: ['secrets'],
      summary: 'List project secrets',
      description: "List the project's secrets. No response carries a secret value.",
      successDescription: "Successfully listed the project's secrets",
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(100)
          .exactOptional(),
      }),
    )
    .output(z.array(SecretSchema)),
  postSecrets: oc
    .route({
      method: 'POST',
      path: '/secrets',
      tags: ['secrets'],
      summary: 'Create a secret',
      description:
        'Create a secret by storing a runtime marker as its first version. The response carries metadata only. The value is not part of the Idempotency-Key comparison: reusing a key with a different value replays the first result.',
      successStatus: 201,
      successDescription: 'Successfully created the secret',
    })
    .input(NewSecretSchema)
    .output(SecretSchema),
  getSecretsSecretID: oc
    .route({
      method: 'GET',
      path: '/secrets/{secretID}',
      tags: ['secrets'],
      summary: 'Get a secret',
      description: "Get one secret's metadata, selected by identifier or name.",
      successDescription: 'Successfully retrieved the secret',
    })
    .input(
      z.object({
        secretID: z
          .string()
          .meta({
            description:
              'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          }),
      }),
    )
    .output(SecretSchema),
  postSecretsSecretID: oc
    .route({
      method: 'POST',
      path: '/secrets/{secretID}',
      tags: ['secrets'],
      summary: 'Update a secret',
      description:
        "Replace the secret's stored marker by appending a new version. The response carries metadata only.",
      successDescription: 'Successfully updated the secret',
    })
    .input(
      z.object({
        secretID: z
          .string()
          .meta({
            description:
              'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          }),
        value: z
          .string()
          .meta({
            description:
              "Runtime marker stored as the secret's new version. The runtime resolves it to a value at sandbox egress.",
          }),
        metadata: SecretMetadataSchema.exactOptional(),
      }),
    )
    .output(SecretSchema),
  deleteSecretsSecretID: oc
    .route({
      method: 'DELETE',
      path: '/secrets/{secretID}',
      tags: ['secrets'],
      summary: 'Delete a secret',
      description: 'Revoke the secret and schedule its versions for cleanup.',
      successStatus: 204,
      successDescription: 'Successfully deleted the secret',
    })
    .input(
      z.object({
        secretID: z
          .string()
          .meta({
            description:
              'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          }),
      }),
    ),
  getClustersClusterIDRigs: oc
    .route({
      method: 'GET',
      path: '/clusters/{clusterID}/rigs',
      tags: ['admin'],
      summary: 'List rigs of a cluster',
      description:
        'List the orchestrator node pools ("rigs") of a cluster with a snapshot of their scaling groups. Forwarded to the cluster\'s edge service; a cluster with no rig management configured returns an empty list, and the local cluster answers 501.\n',
      successDescription: 'Successfully returned the rigs of the cluster',
    })
    .input(z.object({ clusterID: z.uuid() }))
    .output(z.array(RigSchema)),
  putClustersClusterIDRigsRigIDCapacity: oc
    .route({
      method: 'PUT',
      path: '/clusters/{clusterID}/rigs/{rigID}/capacity',
      tags: ['admin'],
      summary: 'Set the capacity of a rig',
      description:
        "Set the desired instance count on the rig's scaling group. The value is passed to the cloud provider unchanged; violations of the group's bounds or conflicting concurrent operations surface as errors.\n",
      successStatus: 202,
      successDescription: 'Capacity change accepted',
    })
    .input(
      z.object({
        clusterID: z.uuid(),
        rigID: z.string(),
        desired: z
          .int32()
          .min(0)
          .meta({ description: 'Absolute desired number of instances in the rig' }),
      }),
    ),
  deleteClustersClusterIDRigsInstancesInstanceID: oc
    .route({
      method: 'DELETE',
      path: '/clusters/{clusterID}/rigs/instances/{instanceID}',
      tags: ['admin'],
      summary: 'Terminate an instance of a rig',
      description:
        "Terminate an instance in whichever rig's scaling group it belongs to. The caller chooses whether the rig shrinks or the instance is replaced.\n",
      successStatus: 202,
      successDescription: 'Instance termination accepted',
    })
    .input(
      z.object({ clusterID: z.uuid(), instanceID: z.string(), decrementDesired: z.stringbool() }),
    ),
  getClustersClusterIDRigsRigIDInstances: oc
    .route({
      method: 'GET',
      path: '/clusters/{clusterID}/rigs/{rigID}/instances',
      tags: ['admin'],
      summary: 'List the instances attached to a rig',
      description:
        "List the instances attached to the rig's scaling group with their creation time and transition state, sorted by instance ID.\n",
      successDescription: 'Successfully returned the instances of the rig',
    })
    .input(z.object({ clusterID: z.uuid(), rigID: z.string() }))
    .output(z.array(RigInstanceSchema)),
  getClustersClusterIDRigsRigIDErrors: oc
    .route({
      method: 'GET',
      path: '/clusters/{clusterID}/rigs/{rigID}/errors',
      tags: ['admin'],
      summary: 'List recent scaling errors of a rig',
      description:
        "List recent scaling errors on the rig's scaling group (e.g. failed instance creations due to resource exhaustion), newest first.\n",
      successDescription: 'Successfully returned the scaling errors of the rig',
    })
    .input(
      z.object({
        clusterID: z.uuid(),
        rigID: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(50),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(z.array(RigErrorSchema)),
  getEventsSandboxesSandboxID: oc
    .route({
      method: 'GET',
      path: '/events/sandboxes/{sandboxID}',
      tags: ['events'],
      description: 'Get sandbox events',
      successDescription: 'Successfully returned the sandbox events',
    })
    .input(
      z.object({
        sandboxID: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        orderAsc: z.stringbool().default(false).exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SandboxEventSchema)),
  getEventsSandboxes: oc
    .route({
      method: 'GET',
      path: '/events/sandboxes',
      tags: ['events'],
      description: 'Get all sandbox events for the team associated with the API key',
      successDescription: 'Successfully returned the sandbox events',
    })
    .input(
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .exactOptional(),
        orderAsc: z.stringbool().default(false).exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(SandboxEventSchema)),
  getEventsWebhooks: oc
    .route({
      method: 'GET',
      path: '/events/webhooks',
      tags: ['webhooks'],
      description: 'List registered webhooks.',
      successDescription: 'List of registered webhooks.',
    })
    .output(z.array(WebhookDetailSchema)),
  postEventsWebhooks: oc
    .route({
      method: 'POST',
      path: '/events/webhooks',
      tags: ['webhooks'],
      description: 'Register events webhook.',
      successStatus: 201,
      successDescription: 'Successfully created webhook.',
    })
    .input(WebhookCreateSchema)
    .output(WebhookCreationSchema),
  getEventsWebhooksWebhookID: oc
    .route({
      method: 'GET',
      path: '/events/webhooks/{webhookID}',
      tags: ['webhooks'],
      description: 'Get a registered webhook.',
      successDescription: 'Successfully returned the webhook configuration.',
    })
    .input(z.object({ webhookID: z.uuid() }))
    .output(WebhookDetailSchema),
  deleteEventsWebhooksWebhookID: oc
    .route({
      method: 'DELETE',
      path: '/events/webhooks/{webhookID}',
      tags: ['webhooks'],
      description: 'Delete a registered webhook.',
      successDescription: 'Successfully deleted webhook.',
    })
    .input(z.object({ webhookID: z.uuid() })),
  patchEventsWebhooksWebhookID: oc
    .route({
      method: 'PATCH',
      path: '/events/webhooks/{webhookID}',
      tags: ['webhooks'],
      description: 'Update a registered webhook configuration.',
      successDescription: 'Successfully updated webhook.',
    })
    .input(
      z.object({
        webhookID: z.uuid(),
        enabled: z.boolean().exactOptional(),
        name: z.string().meta({ description: 'Webhook user friendly name' }).exactOptional(),
        url: z.url().exactOptional(),
        events: z.array(z.string()).exactOptional(),
        signatureSecret: z
          .string()
          .meta({ description: 'Secret used to sign the webhook payloads' })
          .exactOptional(),
      }),
    )
    .output(WebhookDetailSchema),
  getEventsWebhooksWebhookIDDeliveries: oc
    .route({
      method: 'GET',
      path: '/events/webhooks/{webhookID}/deliveries',
      tags: ['webhooks'],
      description: 'List webhook delivery attempts.',
      successDescription: 'List of webhook delivery attempts grouped by event.',
    })
    .input(
      z.object({
        webhookID: z.uuid(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        orderAsc: z.stringbool().default(false).exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        deliveryStatus: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['success', 'failed'])),
            ),
          )
          .exactOptional(),
        eventType: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(WebhookDeliveriesListPayloadSchema),
  getEventsWebhooksWebhookIDStats: oc
    .route({
      method: 'GET',
      path: '/events/webhooks/{webhookID}/stats',
      tags: ['webhooks'],
      description: 'Get webhook delivery aggregate stats.',
      successDescription: 'Webhook delivery stats.',
    })
    .input(
      z.object({
        webhookID: z.uuid(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(WebhookDeliveryStatsSchema),
}
