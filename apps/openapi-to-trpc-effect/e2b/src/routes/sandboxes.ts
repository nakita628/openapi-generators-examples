import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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

const t = initTRPC.create()

export const sandboxesRouter = t.router({
  getSandboxes: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ metadata: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ListedSandboxSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxes: t.procedure
    .input(Schema.toStandardSchemaV1(NewSandboxSchema))
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxesMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandbox_ids: Schema.Array(Schema.String).check(
            Schema.isMaxLength(100),
            Schema.isUnique(),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SandboxesWithMetricsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxesSandboxIDLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxID: Schema.String,
          start: Schema.optionalKey(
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
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1000)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SandboxLogsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxesSandboxID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })))
    .output(Schema.toStandardSchemaV1(SandboxDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSandboxesSandboxID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sandboxID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSandboxesSandboxIDMetrics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxID: Schema.String,
          start: Schema.optionalKey(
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
                Schema.isGreaterThanOrEqualToBigInt(0n),
              ),
          ),
          end: Schema.optionalKey(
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
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({
                description:
                  'Unix timestamp for the end of the interval, in seconds, for which the metrics',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SandboxMetricSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxesSandboxIDPause: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxID: Schema.String,
          memory: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description:
              'Whether to capture a full memory snapshot. When false, only the filesystem is persisted and resuming the sandbox cold-boots (reboots) it from disk, losing in-memory state, running processes, and open connections. Resume it with an explicit request (connect or resume); auto-resume, which can be triggered by arbitrary traffic, refuses such a sandbox. Defaults to true.',
          }),
          requireHealthyGuest: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'The pause checks that the sandbox guest agent answers before it takes the snapshot. By default an unresponsive agent is recorded on the snapshot and the pause proceeds; the sandbox then shows `envdUnresponsiveAtPause` and a later resume must ask for `memory: false`, since restoring that memory would bring the unresponsive agent back. With this true, the pause is instead refused with 503 while the agent does not answer, and the sandbox keeps running. A filesystem-only pause (`memory: false`) is always refused while the agent does not answer, whatever this says.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxesSandboxIDResume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxID: Schema.String,
          timeout: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(15)))
            .annotate({ description: 'Time to live for the sandbox in seconds.' }),
          cpuCount: Schema.optionalKey(
            CPUCountSchema.annotate({
              description:
                "Online vCPU target for the resumed sandbox. Defaults to the snapshot's cpuCount; at most the template's maxCpuCount (fixed-size templates accept only their cpuCount).",
            }),
          ),
          memoryMB: Schema.optionalKey(
            MemoryMBSchema.annotate({
              description:
                "Memory for the resumed sandbox in MiB. Defaults to the memory the sandbox had when it was paused; at least that, and at most the template's maxMemoryMB, in steps of 128 MiB above its memoryMB.",
            }),
          ),
          autoPause: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Automatically pauses the sandbox after the timeout',
              jsonSchemaDeprecated: true,
            }),
          ),
          memory: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Defaults to true. When false, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxesSandboxIDFork: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxID: Schema.String,
          timeout: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefault(Effect.succeed(15)))
            .annotate({ description: 'Time to live for the new forked sandboxes in seconds.' }),
          count: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description:
                'Number of forked sandboxes to create. All forks boot from the same snapshot, so the snapshot is captured once regardless of count. Each fork succeeds or fails independently; the outcome of each is reported in its entry of the response list.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SandboxForkResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxesSandboxIDConnect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxID: Schema.String,
          timeout: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate(
            {
              description:
                'Timeout in seconds from the current time after which the sandbox should expire',
            },
          ),
          memory: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Defaults to true. When false and the sandbox is paused, resume from disk state only: the sandbox cold-boots fresh and any memory in the snapshot is ignored, never modified or deleted. Disk state has crash-recovery semantics — writes not flushed before the pause may be lost. A no-op for snapshots that contain no memory. Rejected with an error in environments where this capability is not enabled, never silently downgraded to a memory restore. A snapshot taken while the sandbox guest agent was not responding (envdUnresponsiveAtPause) can only be resumed this way, and needs no enablement.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SandboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxesSandboxIDTimeout: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxID: Schema.String,
          timeout: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate(
            {
              description:
                'Timeout in seconds from the current time after which the sandbox should expire',
            },
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSandboxesSandboxIDPausedRetention: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxID: Schema.String,
          pausedRetentionSeconds: SandboxPausedRetentionSecondsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSandboxesSandboxIDNetwork: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxID: Schema.String,
          allowOut: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of allowed destinations for egress traffic. Each entry can be a CIDR block (e.g. "8.8.8.8/32"), a bare IP address (e.g. "8.8.8.8"), or a domain name (e.g. "example.com", "*.example.com"). Allowed entries always take precedence over denied entries. When allowOut contains a domain, the servers in dnsServers (8.8.8.8 by default) are also allowed.',
            }),
          ),
          denyOut: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of denied CIDR blocks or IP addresses for egress traffic. Domain names are not supported for deny rules.',
            }),
          ),
          dnsServers: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(10))
              .annotate({
                description:
                  "DNS servers the sandbox can reach when allowOut contains a domain. Each entry must be an IPv4 address, and all traffic to it is allowed. Omit it to reset to the default nameserver 8.8.8.8, or pass an empty list to allow none. This does not change the sandbox's /etc/resolv.conf.",
              }),
          ),
          egressProxy: Schema.optionalKey(SandboxEgressProxyConfigSchema),
          rules: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Array(SandboxNetworkRuleSchema)).annotate({
              description:
                'Per-domain transform rules applied to matching outbound HTTPS requests. Replaces all existing rules when provided. Keys may be exact DNS names or a single leading wildcard (for example, "*.example.com"), and are normalized to lowercase on write. Wildcards match subdomains at any depth but not the apex domain; a bare "*" is invalid. Exact rules take precedence, followed by the longest matching wildcard suffix, and matching rule sets are not merged. Broad wildcards such as "*.com" are allowed and may expose transformed credentials to every matching destination the sandbox contacts. Rules do not grant network access; configure allowOut separately to permit the destination.\n',
            }),
          ),
          allow_internet_access: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allow sandbox to access the internet. When set to false, it behaves the same as specifying denyOut to 0.0.0.0/0 in the network config.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxesSandboxIDRefreshes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxID: Schema.String,
          duration: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(3600),
            ).annotate({
              description: 'Duration for which the sandbox should be kept alive in seconds',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSandboxesSandboxIDSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sandboxID: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional name for the snapshot template. If a snapshot template with this name already exists, a new build will be assigned to the existing template instead of creating a new one.',
            }),
          ),
          memory: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether to capture a full memory snapshot. When false, only the filesystem is persisted: the snapshot is smaller and faster to take, and sandboxes created from it cold-boot (start fresh from disk) instead of restoring memory, so they begin without the source sandbox's running processes, in-memory state, and open connections. The source sandbox keeps running in both cases. Defaults to true.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SnapshotInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
