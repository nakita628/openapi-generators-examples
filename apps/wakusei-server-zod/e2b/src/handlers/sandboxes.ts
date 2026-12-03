import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CPUCountSchema,
  ListedSandboxSchema,
  MemoryMBSchema,
  NewSandboxSchema,
  SandboxDetailSchema,
  SandboxEgressProxyConfigSchema,
  SandboxForkResultSchema,
  SandboxLogsSchema,
  SandboxMetricSchema,
  SandboxNetworkRuleSchema,
  SandboxPausedRetentionSecondsSchema,
  SandboxSchema,
  SandboxesWithMetricsSchema,
  SnapshotInfoSchema,
} from '../components'

export const getSandboxes = os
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
  .output(z.array(ListedSandboxSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxes = os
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
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxesMetrics = os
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
  .output(SandboxesWithMetricsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxesSandboxIDLogs = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(1000)
        .exactOptional(),
    }),
  )
  .output(SandboxLogsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxesSandboxID = os
  .route({
    method: 'GET',
    path: '/sandboxes/{sandboxID}',
    tags: ['sandboxes'],
    summary: 'Sandbox',
    description: 'Get a sandbox by id',
    successDescription: 'Successfully returned the sandbox',
  })
  .input(z.object({ sandboxID: z.string() }))
  .output(SandboxDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSandboxesSandboxID = os
  .route({
    method: 'DELETE',
    path: '/sandboxes/{sandboxID}',
    tags: ['sandboxes'],
    summary: 'Kill sandbox',
    description: 'Kill a sandbox',
    successStatus: 204,
    successDescription: 'The sandbox was killed successfully',
  })
  .input(z.object({ sandboxID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSandboxesSandboxIDMetrics = os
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
  .output(z.array(SandboxMetricSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxesSandboxIDPause = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxesSandboxIDResume = os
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
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxesSandboxIDFork = os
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
  .output(z.array(SandboxForkResultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxesSandboxIDConnect = os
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
  .output(SandboxSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxesSandboxIDTimeout = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSandboxesSandboxIDPausedRetention = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSandboxesSandboxIDNetwork = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxesSandboxIDRefreshes = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSandboxesSandboxIDSnapshots = os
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
  .output(SnapshotInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
