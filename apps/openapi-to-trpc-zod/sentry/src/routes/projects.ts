import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjectsOrganizationIdOrSlugProjectIdOrSlug: t.procedure
    .input(z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }))
    .output(
      z.object({
        stats: z
          .union([z.array(z.array(z.int())), z.record(z.string(), z.int())])
          .meta({
            description:
              'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
          })
          .exactOptional(),
        transactionStats: z
          .array(z.array(z.int()))
          .meta({
            description:
              'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
          })
          .exactOptional(),
        sessionStats: z
          .object({
            currentCrashFreeRate: z
              .number()
              .nullable()
              .meta({
                description:
                  "Crash-free rate in the current period, as a percentage. Null when there's no session data",
              }),
            previousCrashFreeRate: z
              .number()
              .nullable()
              .meta({
                description:
                  "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
              }),
            hasHealthData: z
              .boolean()
              .meta({ description: 'Whether the project has release health (session) data' }),
          })
          .meta({
            description:
              'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
          })
          .exactOptional(),
        id: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({ description: 'ID of the project' }),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .meta({ description: 'Slug of the project' }),
        name: z.string().meta({ description: 'Name of the project' }),
        platform: z.string().nullable().meta({ description: 'Platform of the project' }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the project was created (ISO 8601)' }),
        isBookmarked: z
          .boolean()
          .meta({ description: 'Whether the requesting user bookmarked the project' }),
        isMember: z
          .boolean()
          .meta({
            description:
              'Whether the requesting user is a member of a team with access to the project',
          }),
        features: z.array(z.string()).meta({ description: 'Features enabled for the project' }),
        firstEvent: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'When the project received its first event (ISO 8601)' }),
        firstTransactionEvent: z
          .boolean()
          .meta({ description: 'Whether the project has sent transactions' }),
        access: z
          .array(z.string())
          .meta({
            description:
              'Scopes the requesting user has on the project through team membership and organization role',
          }),
        hasAccess: z
          .boolean()
          .meta({ description: 'Whether the requesting user has access to the project' }),
        hasFeedbacks: z
          .boolean()
          .meta({ description: 'Whether the project has sent user feedback' }),
        hasFlags: z.boolean().meta({ description: 'Whether the project has sent feature flags' }),
        hasMinifiedStackTrace: z
          .boolean()
          .meta({
            description: 'Whether the project has sent an event with a minified stack trace',
          }),
        hasMonitors: z.boolean().meta({ description: 'Whether the project has cron monitors' }),
        hasNewFeedbacks: z
          .boolean()
          .meta({
            description: 'Whether the project has sent user feedback from the user feedback widget',
          }),
        hasProfiles: z.boolean().meta({ description: 'Whether the project has sent profiles' }),
        hasReplays: z.boolean().meta({ description: 'Whether the project has sent replays' }),
        hasSessions: z.boolean().meta({ description: 'Whether the project has sent sessions' }),
        hasInsightsHttp: z
          .boolean()
          .meta({
            description: 'Whether the project has sent HTTP request spans used by Insights',
          }),
        hasInsightsDb: z
          .boolean()
          .meta({ description: 'Whether the project has sent database spans used by Insights' }),
        hasInsightsAssets: z
          .boolean()
          .meta({ description: 'Whether the project has sent asset spans used by Insights' }),
        hasInsightsAppStart: z
          .boolean()
          .meta({ description: 'Whether the project has sent app start spans used by Insights' }),
        hasInsightsScreenLoad: z
          .boolean()
          .meta({ description: 'Whether the project has sent screen load spans used by Insights' }),
        hasInsightsVitals: z
          .boolean()
          .meta({ description: 'Whether the project has sent web vitals spans used by Insights' }),
        hasInsightsCaches: z
          .boolean()
          .meta({ description: 'Whether the project has sent cache spans used by Insights' }),
        hasInsightsQueues: z
          .boolean()
          .meta({ description: 'Whether the project has sent queue spans used by Insights' }),
        hasInsightsAgentMonitoring: z
          .boolean()
          .meta({ description: 'Whether the project has sent AI agent spans used by Insights' }),
        hasInsightsMCP: z
          .boolean()
          .meta({ description: 'Whether the project has sent MCP spans used by Insights' }),
        hasLogs: z
          .boolean()
          .meta({
            description: 'Whether the project has sent logs. Always true outside sentry.io',
          }),
        hasTraceMetrics: z
          .boolean()
          .meta({
            description:
              'Whether the project has sent trace metrics. Always true outside sentry.io',
          }),
        isInternal: z
          .boolean()
          .meta({ description: "Whether this is the Sentry install's own internal project" }),
        isPublic: z.boolean().meta({ description: 'Whether the project is public' }),
        avatar: z
          .object({
            avatarType: z
              .enum(['letter_avatar', 'upload', 'gravatar'])
              .meta({ description: 'Avatar type' })
              .exactOptional(),
            avatarUuid: z
              .string()
              .regex(/^[0-9a-f]{32}$/)
              .nullable()
              .meta({ description: 'ID of the uploaded avatar image, or null' })
              .exactOptional(),
            avatarUrl: z
              .string()
              .nullable()
              .meta({ description: 'URL of the avatar image, or null if none is set' })
              .exactOptional(),
          })
          .meta({ description: 'Avatar of the project. Always a letter avatar' }),
        color: z
          .string()
          .meta({
            description:
              'Hex color code for the project, derived from its slug unless set explicitly',
          }),
        status: z
          .string()
          .meta({ description: 'Status of the project: active, deleted, or unknown' }),
        team: z
          .object({
            id: z
              .string()
              .regex(/^[0-9]+$/)
              .meta({ description: 'ID of the team' }),
            name: z.string().meta({ description: 'Name of the team' }),
            slug: z
              .string()
              .regex(/^[-a-zA-Z0-9_]+$/)
              .meta({ description: 'Slug of the team' }),
          })
          .meta({ description: 'First team with access to the project; use teams instead' })
          .exactOptional(),
        teams: z
          .array(
            z.object({
              id: z
                .string()
                .regex(/^[0-9]+$/)
                .meta({ description: 'ID of the team' }),
              name: z.string().meta({ description: 'Name of the team' }),
              slug: z
                .string()
                .regex(/^[-a-zA-Z0-9_]+$/)
                .meta({ description: 'Slug of the team' }),
            }),
          )
          .meta({ description: 'Teams with access to the project' }),
        latestRelease: z
          .object({ version: z.string().meta({ description: 'Version of the release' }) })
          .nullable()
          .meta({ description: 'Latest release of the project' }),
        options: z
          .record(z.string(), z.any())
          .meta({
            description:
              'Additional project settings keyed by option name, such as inbound filters and preprod settings',
          }),
        digestsMinDelay: z
          .int()
          .meta({
            description: 'Minimum time in seconds to wait before sending an issue digest email',
          }),
        digestsMaxDelay: z
          .int()
          .meta({
            description: 'Maximum time in seconds to wait before sending an issue digest email',
          }),
        subjectPrefix: z
          .string()
          .meta({ description: 'Custom prefix for emails from this project' }),
        allowedDomains: z
          .array(z.string())
          .meta({
            description: 'Origins permitted to send events to this project. `*` allows any',
          }),
        resolveAge: z
          .int()
          .meta({
            description:
              "Hours after which an issue that hasn't been seen is automatically resolved. 0 disables auto-resolve",
          }),
        dataScrubber: z
          .boolean()
          .meta({
            description:
              'Whether known sensitive values are removed from events before they are stored',
          }),
        dataScrubberDefaults: z
          .boolean()
          .meta({
            description: "Whether Sentry's built-in list of sensitive field names is also scrubbed",
          }),
        safeFields: z.array(z.string()).meta({ description: 'Field names exempt from scrubbing' }),
        storeCrashReports: z
          .int()
          .nullable()
          .meta({
            description:
              'Number of native crash report files stored per issue. -1 means unlimited, 0 stores none, and null inherits the organization setting',
          }),
        sensitiveFields: z
          .array(z.string())
          .meta({
            description: 'Additional field names scrubbed from events, beyond the defaults',
          }),
        subjectTemplate: z
          .string()
          .meta({ description: 'Email subject used for individual alerts, excluding the prefix' }),
        securityToken: z
          .string()
          .meta({
            description:
              'Token sent with security reports (CSP, Expect-CT, HPKP) so Sentry can verify their origin',
          }),
        securityTokenHeader: z
          .string()
          .nullable()
          .meta({
            description:
              'Name of the header carrying the security token on inbound security reports',
          }),
        verifySSL: z
          .boolean()
          .meta({
            description:
              'Whether SSL certificates are verified when delivering outbound webhooks and service hooks',
          }),
        scrubIPAddresses: z
          .boolean()
          .meta({
            description: 'Whether client IP addresses are discarded rather than stored on events',
          }),
        scrapeJavaScript: z
          .boolean()
          .meta({
            description: 'Whether Sentry may fetch source files and source maps from your servers',
          }),
        enableAutoReleaseCreation: z
          .boolean()
          .meta({ description: 'Whether releases are created automatically from ingested events' }),
        highlightTags: z
          .array(z.string())
          .meta({ description: "Tag keys highlighted on the project's issues" }),
        highlightContext: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description:
              "Context keys highlighted on the project's issues, as a mapping of context types to lists of keys",
          }),
        highlightPreset: z
          .object({
            tags: z.array(z.string()).meta({ description: 'Tag keys to highlight by default' }),
            context: z
              .record(z.string(), z.array(z.string()))
              .meta({ description: 'Context keys to highlight by default, by context name' }),
          })
          .meta({ description: "Default highlighted tags and context for the project's platform" }),
        groupingConfig: z
          .string()
          .meta({
            description: 'Identifier of the grouping algorithm used to assign events to issues',
          }),
        derivedGroupingEnhancements: z
          .string()
          .meta({
            description:
              "Stack trace rules that Sentry derives from the project's code mappings, as a newline-delimited config string",
          }),
        groupingEnhancements: z
          .string()
          .meta({
            description:
              'Grouping enhancement rules, as a newline-delimited config string, adjusting which stack frames contribute to an issue',
          }),
        secondaryGroupingExpiry: z
          .int()
          .meta({
            description:
              'Unix timestamp after which the secondary grouping algorithm stops running',
          }),
        secondaryGroupingConfig: z
          .string()
          .nullable()
          .meta({
            description:
              'Grouping algorithm run alongside the primary one during a grouping migration',
          }),
        fingerprintingRules: z
          .string()
          .meta({
            description:
              'Fingerprinting rules, as a newline-delimited config string, controlling how events are grouped into issues',
          }),
        organization: z
          .object({
            features: z
              .array(z.string())
              .meta({ description: 'Features enabled for the organization' })
              .exactOptional(),
            extraOptions: z
              .record(z.string(), z.record(z.string(), z.any()))
              .meta({ description: 'Server-wide options that the Sentry UI reads' })
              .exactOptional(),
            access: z
              .array(z.string())
              .meta({ description: 'Scopes the requesting user has in the organization' })
              .exactOptional(),
            onboardingTasks: z
              .array(
                z.object({
                  task: z
                    .string()
                    .nullable()
                    .meta({ description: 'Onboarding task key, such as create_project' }),
                  status: z.string().meta({ description: 'Task status: complete or skipped' }),
                  completionSeen: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({
                      description: "When the task's completion was marked as seen, or null",
                    }),
                  dateCompleted: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'When the task was completed or skipped' }),
                  data: z
                    .object({
                      invited_member_id: z
                        .int()
                        .meta({
                          description:
                            'ID of the member whose invite completed the invite_member task',
                        })
                        .exactOptional(),
                      platform: z
                        .string()
                        .nullable()
                        .meta({
                          description: 'Platform of the first event, for the first_event task',
                        })
                        .exactOptional(),
                      plugin: z
                        .string()
                        .meta({ description: 'Slug of the plugin enabled for the task' })
                        .exactOptional(),
                      providers: z
                        .array(z.string())
                        .meta({
                          description: 'Integration providers installed for the integrations task',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        "Data recorded for the task. Most tasks record none, so it's often empty",
                    }),
                }),
              )
              .meta({ description: 'Onboarding tasks the organization has completed or skipped' })
              .exactOptional(),
            id: z
              .string()
              .regex(/^[0-9]+$/)
              .meta({ description: 'Organization ID' }),
            slug: z
              .string()
              .regex(/^[-a-zA-Z0-9_]+$/)
              .meta({ description: 'Organization slug' }),
            status: z
              .object({
                id: z
                  .string()
                  .meta({
                    description:
                      'Status ID: active, pending_deletion, deletion_in_progress or relocation_pending_approval',
                  }),
                name: z
                  .string()
                  .meta({ description: 'Status label, such as active or pending deletion' }),
              })
              .meta({ description: 'Organization status' }),
            name: z
              .string()
              .meta({ description: 'Organization name, or its slug when it has no name' }),
            dateCreated: z.iso
              .datetime({ offset: true })
              .meta({ description: 'When the organization was created (ISO 8601)' }),
            isEarlyAdopter: z
              .boolean()
              .meta({ description: 'Whether the organization is an early adopter' }),
            require2FA: z
              .boolean()
              .meta({ description: 'Whether members must use two-factor authentication' }),
            avatar: z
              .object({
                avatarType: z
                  .enum(['letter_avatar', 'upload', 'gravatar'])
                  .meta({ description: 'Avatar type' })
                  .exactOptional(),
                avatarUuid: z
                  .string()
                  .regex(/^[0-9a-f]{32}$/)
                  .nullable()
                  .meta({ description: 'ID of the uploaded avatar image, or null' })
                  .exactOptional(),
                avatarUrl: z
                  .string()
                  .nullable()
                  .meta({ description: 'URL of the avatar image, or null if none is set' })
                  .exactOptional(),
              })
              .meta({ description: 'Organization avatar' }),
            links: z
              .object({
                organizationUrl: z.string().meta({ description: 'Base URL of the organization' }),
                regionUrl: z
                  .string()
                  .meta({ description: "Base URL of the API for the organization's region" }),
              })
              .meta({ description: 'Organization and region URLs' }),
            hasAuthProvider: z
              .boolean()
              .meta({ description: 'Whether SSO is configured for the organization' }),
            allowMemberInvite: z
              .boolean()
              .meta({ description: 'Whether members can invite other members' }),
            allowMemberProjectCreation: z
              .boolean()
              .meta({ description: 'Whether members can create projects' }),
            allowSuperuserAccess: z
              .boolean()
              .meta({ description: 'Whether Sentry superusers can access the organization' }),
          })
          .meta({ description: 'Organization that owns the project' }),
        platforms: z
          .array(z.string())
          .meta({ description: "Platforms seen in the project's events" }),
        processingIssues: z.int().meta({ description: 'Always 0' }),
        defaultEnvironment: z
          .string()
          .nullable()
          .meta({ description: 'Environment selected by default when viewing this project' }),
        relayPiiConfig: z
          .string()
          .nullable()
          .meta({
            description:
              'Advanced data scrubbing rules, as a JSON string, applied before events are stored',
          }),
        builtinSymbolSources: z
          .array(z.string())
          .meta({
            description:
              'Identifiers of Sentry-hosted symbol sources used when symbolicating events',
          }),
        enableNativeSourceServerMapping: z
          .boolean()
          .meta({
            description:
              'Whether source server (srcsrv) information from native debug files is applied to symbolicated frames',
          }),
        dynamicSamplingBiases: z
          .array(z.record(z.string(), z.union([z.string(), z.boolean()])))
          .nullable()
          .meta({
            description:
              'Per-bias toggles adjusting which transactions dynamic sampling favors retaining',
          }),
        symbolSources: z
          .string()
          .meta({ description: 'Custom symbol sources as a JSON string, with secrets redacted' }),
        isDynamicallySampled: z
          .boolean()
          .meta({
            description:
              "Whether dynamic sampling retains less than 100% of the project's transactions",
          }),
        tempestFetchScreenshots: z
          .boolean()
          .meta({
            description:
              'Whether screenshots attached to console crash reports are fetched. Only included when the organization has Tempest access',
          })
          .exactOptional(),
        autofixAutomationTuning: z
          .string()
          .meta({ description: 'How aggressively Seer runs Autofix on new issues' })
          .exactOptional(),
        seerScannerAutomation: z
          .boolean()
          .meta({ description: 'Whether Seer scans new issues automatically' })
          .exactOptional(),
        seerNightshiftTweaks: z
          .any()
          .meta({ description: 'Experimental Seer settings with no stable shape' })
          .exactOptional(),
        scmSourceContextEnabled: z
          .boolean()
          .meta({
            description:
              'Whether source context is fetched on demand from SCM integrations for stack traces',
          })
          .exactOptional(),
        debugFilesRole: z
          .string()
          .nullable()
          .meta({
            description:
              'Role required to download debug information files, ProGuard mappings and source maps. Null inherits the organization setting',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlug: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        digestsMinDelay: z
          .int()
          .min(60)
          .max(3600)
          .meta({
            description: 'Minimum time in seconds to wait before sending an issue digest email.',
          }),
        digestsMaxDelay: z
          .int()
          .min(60)
          .max(3600)
          .meta({
            description: 'Maximum time in seconds to wait before sending an issue digest email.',
          }),
        securityToken: z
          .string()
          .regex(/^[-a-zA-Z0-9+\/=\s]+$/)
          .max(255)
          .meta({
            description:
              'Token sent with security reports (CSP, Expect-CT, HPKP) so Sentry can verify their origin.',
          }),
        securityTokenHeader: z
          .string()
          .regex(/^[a-zA-Z0-9_\-]+$/)
          .max(64)
          .meta({
            description:
              'Name of the header carrying the security token on inbound security reports.',
          }),
        isBookmarked: z
          .boolean()
          .meta({
            description:
              'Enables starring the project within the projects tab. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        autofixAutomationTuning: z
          .enum(['off', 'super_low', 'low', 'medium', 'high', 'always'])
          .meta({
            description:
              'How aggressively Seer runs Autofix on new issues. Can be updated with **`project:read`** permission.\n\n* `off`\n* `super_low`\n* `low`\n* `medium`\n* `high`\n* `always`',
          })
          .exactOptional(),
        seerScannerAutomation: z
          .boolean()
          .meta({
            description:
              'Let Seer scan new issues automatically. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        preprodSizeStatusChecksEnabled: z
          .boolean()
          .meta({
            description:
              'Enable preprod size status checks. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        preprodSizeStatusChecksRules: z
          .record(z.string(), z.any())
          .meta({
            description:
              'Rules controlling when preprod size status checks fail. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        preprodSizePrCommentsEnabled: z
          .boolean()
          .meta({
            description:
              'Enable preprod size PR comments. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        preprodSizePrCommentsRules: z
          .record(z.string(), z.any())
          .meta({
            description:
              'Rules controlling which preprod size changes are posted as PR comments. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        preprodSnapshotStatusChecksEnabled: z
          .boolean()
          .meta({ description: 'Enable preprod snapshot status checks.' })
          .exactOptional(),
        preprodSnapshotStatusChecksFailOnAdded: z
          .boolean()
          .meta({ description: 'Fail the preprod snapshot status check when snapshots are added.' })
          .exactOptional(),
        preprodSnapshotStatusChecksFailOnRemoved: z
          .boolean()
          .meta({
            description: 'Fail the preprod snapshot status check when snapshots are removed.',
          })
          .exactOptional(),
        preprodSnapshotStatusChecksFailOnChanged: z
          .boolean()
          .meta({ description: 'Fail the preprod snapshot status check when snapshots change.' })
          .exactOptional(),
        preprodSnapshotStatusChecksFailOnRenamed: z
          .boolean()
          .meta({
            description: 'Fail the preprod snapshot status check when snapshots are renamed.',
          })
          .exactOptional(),
        preprodSizeEnabledByCustomer: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Enable preprod size analysis. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        preprodDistributionEnabledByCustomer: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Enable preprod build distribution. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        preprodDistributionPrCommentsEnabledByCustomer: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Post preprod distribution updates as PR comments. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        preprodSnapshotPrCommentsEnabled: z
          .boolean()
          .nullable()
          .meta({ description: 'Post preprod snapshot changes as PR comments.' })
          .exactOptional(),
        preprodSnapshotPrCommentsPostOnAdded: z
          .boolean()
          .nullable()
          .meta({ description: 'Include added snapshots in preprod snapshot PR comments.' })
          .exactOptional(),
        preprodSnapshotPrCommentsPostOnRemoved: z
          .boolean()
          .nullable()
          .meta({ description: 'Include removed snapshots in preprod snapshot PR comments.' })
          .exactOptional(),
        preprodSnapshotPrCommentsPostOnChanged: z
          .boolean()
          .nullable()
          .meta({ description: 'Include changed snapshots in preprod snapshot PR comments.' })
          .exactOptional(),
        preprodSnapshotPrCommentsPostOnRenamed: z
          .boolean()
          .nullable()
          .meta({ description: 'Include renamed snapshots in preprod snapshot PR comments.' })
          .exactOptional(),
        preprodSizeEnabledQuery: z
          .string()
          .nullable()
          .meta({
            description:
              'Query selecting which preprod builds are size-analyzed. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        preprodDistributionEnabledQuery: z
          .string()
          .nullable()
          .meta({
            description:
              'Query selecting which preprod builds are distributed. Can be updated with **`project:read`** permission.',
          })
          .exactOptional(),
        name: z.string().max(200).meta({ description: 'The name for the project' }).exactOptional(),
        slug: z
          .string()
          .regex(/^(?![0-9]+$)[a-z0-9_\-]+$/)
          .max(100)
          .meta({ description: 'Uniquely identifies a project and is used for the interface.' })
          .exactOptional(),
        platform: z
          .string()
          .nullable()
          .meta({ description: 'The platform for the project' })
          .exactOptional(),
        subjectPrefix: z
          .string()
          .max(200)
          .meta({ description: 'Custom prefix for emails from this project.' })
          .exactOptional(),
        subjectTemplate: z
          .string()
          .max(200)
          .meta({
            description:
              'The email subject to use (excluding the prefix) for individual alerts. Here are the list of variables you can use:\n- `$title`\n- `$shortID`\n- `$projectID`\n- `$orgID`\n- `${tag:key}` - such as `${tag:environment}` or `${tag:release}`.',
          })
          .exactOptional(),
        resolveAge: z
          .int()
          .nullable()
          .meta({
            description:
              "Automatically resolve an issue if it hasn't been seen for this many hours. Set to `0` to disable auto-resolve.",
          })
          .exactOptional(),
        highlightContext: z
          .record(z.string(), z.any())
          .meta({
            description:
              "A JSON mapping of context types to lists of strings for their keys.\nE.g. `{'user': ['id', 'email']}`",
          })
          .exactOptional(),
        highlightTags: z
          .array(z.string())
          .meta({
            description:
              "A list of strings with tag keys to highlight on this project's issues.\nE.g. `['release', 'environment']`",
          })
          .exactOptional(),
        verifySSL: z
          .boolean()
          .meta({
            description:
              'Verify SSL certificates when delivering outbound webhooks and service hooks.',
          })
          .exactOptional(),
        defaultEnvironment: z
          .string()
          .nullable()
          .meta({ description: 'Environment selected by default when viewing this project.' })
          .exactOptional(),
        dataScrubber: z
          .boolean()
          .meta({ description: 'Remove known sensitive values from events before storing them.' })
          .exactOptional(),
        dataScrubberDefaults: z
          .boolean()
          .meta({ description: "Also scrub Sentry's built-in list of sensitive field names." })
          .exactOptional(),
        sensitiveFields: z
          .array(z.string())
          .meta({
            description: 'Additional field names to scrub from events, beyond the defaults.',
          })
          .exactOptional(),
        safeFields: z
          .array(z.string())
          .meta({
            description: 'Field names to exempt from scrubbing, including the built-in defaults.',
          })
          .exactOptional(),
        storeCrashReports: z
          .int()
          .min(-1)
          .max(100)
          .nullable()
          .meta({
            description:
              'Number of native crash report files to store per issue. Use `-1` for unlimited or `0` to store none.',
          })
          .exactOptional(),
        relayPiiConfig: z
          .string()
          .nullable()
          .meta({
            description:
              'Advanced data scrubbing rules, as a JSON string, applied before events are stored.',
          })
          .exactOptional(),
        builtinSymbolSources: z
          .array(z.string())
          .meta({
            description:
              'Identifiers of Sentry-hosted symbol sources to use when symbolicating events.',
          })
          .exactOptional(),
        symbolSources: z
          .string()
          .nullable()
          .meta({
            description:
              'Custom symbol sources, as a JSON string, to use when symbolicating events.',
          })
          .exactOptional(),
        enableNativeSourceServerMapping: z
          .boolean()
          .meta({
            description:
              'Apply source server (srcsrv) information from native debug files to symbolicated frames.',
          })
          .exactOptional(),
        scrubIPAddresses: z
          .boolean()
          .meta({ description: 'Discard client IP addresses rather than storing them on events.' })
          .exactOptional(),
        groupingConfig: z
          .string()
          .nullable()
          .meta({
            description: 'Identifier of the grouping algorithm used to assign events to issues.',
          })
          .exactOptional(),
        groupingEnhancements: z
          .string()
          .nullable()
          .meta({
            description:
              'Grouping enhancement rules, as a newline-delimited config string, adjusting which stack frames contribute to an issue.',
          })
          .exactOptional(),
        fingerprintingRules: z
          .string()
          .nullable()
          .meta({
            description:
              'Fingerprinting rules, as a newline-delimited config string, controlling how events are grouped into issues.',
          })
          .exactOptional(),
        secondaryGroupingConfig: z
          .string()
          .nullable()
          .meta({
            description:
              'Grouping algorithm run alongside the primary one during a grouping migration.',
          })
          .exactOptional(),
        secondaryGroupingExpiry: z
          .int()
          .min(1)
          .nullable()
          .meta({
            description:
              'Unix timestamp after which the secondary grouping algorithm stops running.',
          })
          .exactOptional(),
        scrapeJavaScript: z
          .boolean()
          .meta({
            description: 'Allow Sentry to fetch source files and source maps from your servers.',
          })
          .exactOptional(),
        enableAutoReleaseCreation: z
          .boolean()
          .meta({
            description:
              'Automatically create releases from ingested events. When disabled, releases must be created manually (e.g. via the Sentry CLI).',
          })
          .exactOptional(),
        allowedDomains: z
          .array(z.string())
          .meta({
            description: 'Origins permitted to send events to this project. Use `*` to allow any.',
          })
          .exactOptional(),
        copy_from_project: z
          .int()
          .meta({
            description:
              'ID of a project whose settings, teams, and keys should be copied into this one.',
          })
          .exactOptional(),
        dynamicSamplingBiases: z
          .array(
            z.object({
              id: z
                .enum([
                  'boostEnvironments',
                  'boostKeyTransactions',
                  'boostLatestRelease',
                  'boostLowVolumeTransactions',
                  'boostReplayId',
                  'ignoreHealthChecks',
                  'minimumSampleRate',
                  'recalibrationRule',
                ])
                .meta({
                  description:
                    '* `boostEnvironments`\n* `boostKeyTransactions`\n* `boostLatestRelease`\n* `boostLowVolumeTransactions`\n* `boostReplayId`\n* `ignoreHealthChecks`\n* `minimumSampleRate`\n* `recalibrationRule`',
                }),
              active: z.boolean().default(false).exactOptional(),
            }),
          )
          .meta({
            description:
              'Per-bias toggles adjusting which transactions dynamic sampling favors retaining.',
          })
          .exactOptional(),
        tempestFetchScreenshots: z
          .boolean()
          .meta({
            description:
              'Fetch screenshots attached to console crash reports. Requires the Tempest feature.',
          })
          .exactOptional(),
        scmSourceContextEnabled: z
          .boolean()
          .meta({
            description:
              'Enable on-demand source context fetching from SCM integrations for stack traces.',
          })
          .exactOptional(),
        debugFilesRole: z
          .enum(['member', 'admin', 'manager', 'owner'])
          .nullable()
          .meta({
            description:
              'The role required to download debug information files, ProGuard mappings and source maps. If not set, inherits from organization setting.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        stats: z
          .union([z.array(z.array(z.int())), z.record(z.string(), z.int())])
          .meta({
            description:
              'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
          })
          .exactOptional(),
        transactionStats: z
          .array(z.array(z.int()))
          .meta({
            description:
              'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
          })
          .exactOptional(),
        sessionStats: z
          .object({
            currentCrashFreeRate: z
              .number()
              .nullable()
              .meta({
                description:
                  "Crash-free rate in the current period, as a percentage. Null when there's no session data",
              }),
            previousCrashFreeRate: z
              .number()
              .nullable()
              .meta({
                description:
                  "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
              }),
            hasHealthData: z
              .boolean()
              .meta({ description: 'Whether the project has release health (session) data' }),
          })
          .meta({
            description:
              'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
          })
          .exactOptional(),
        id: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({ description: 'ID of the project' }),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .meta({ description: 'Slug of the project' }),
        name: z.string().meta({ description: 'Name of the project' }),
        platform: z.string().nullable().meta({ description: 'Platform of the project' }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the project was created (ISO 8601)' }),
        isBookmarked: z
          .boolean()
          .meta({ description: 'Whether the requesting user bookmarked the project' }),
        isMember: z
          .boolean()
          .meta({
            description:
              'Whether the requesting user is a member of a team with access to the project',
          }),
        features: z.array(z.string()).meta({ description: 'Features enabled for the project' }),
        firstEvent: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'When the project received its first event (ISO 8601)' }),
        firstTransactionEvent: z
          .boolean()
          .meta({ description: 'Whether the project has sent transactions' }),
        access: z
          .array(z.string())
          .meta({
            description:
              'Scopes the requesting user has on the project through team membership and organization role',
          }),
        hasAccess: z
          .boolean()
          .meta({ description: 'Whether the requesting user has access to the project' }),
        hasFeedbacks: z
          .boolean()
          .meta({ description: 'Whether the project has sent user feedback' }),
        hasFlags: z.boolean().meta({ description: 'Whether the project has sent feature flags' }),
        hasMinifiedStackTrace: z
          .boolean()
          .meta({
            description: 'Whether the project has sent an event with a minified stack trace',
          }),
        hasMonitors: z.boolean().meta({ description: 'Whether the project has cron monitors' }),
        hasNewFeedbacks: z
          .boolean()
          .meta({
            description: 'Whether the project has sent user feedback from the user feedback widget',
          }),
        hasProfiles: z.boolean().meta({ description: 'Whether the project has sent profiles' }),
        hasReplays: z.boolean().meta({ description: 'Whether the project has sent replays' }),
        hasSessions: z.boolean().meta({ description: 'Whether the project has sent sessions' }),
        hasInsightsHttp: z
          .boolean()
          .meta({
            description: 'Whether the project has sent HTTP request spans used by Insights',
          }),
        hasInsightsDb: z
          .boolean()
          .meta({ description: 'Whether the project has sent database spans used by Insights' }),
        hasInsightsAssets: z
          .boolean()
          .meta({ description: 'Whether the project has sent asset spans used by Insights' }),
        hasInsightsAppStart: z
          .boolean()
          .meta({ description: 'Whether the project has sent app start spans used by Insights' }),
        hasInsightsScreenLoad: z
          .boolean()
          .meta({ description: 'Whether the project has sent screen load spans used by Insights' }),
        hasInsightsVitals: z
          .boolean()
          .meta({ description: 'Whether the project has sent web vitals spans used by Insights' }),
        hasInsightsCaches: z
          .boolean()
          .meta({ description: 'Whether the project has sent cache spans used by Insights' }),
        hasInsightsQueues: z
          .boolean()
          .meta({ description: 'Whether the project has sent queue spans used by Insights' }),
        hasInsightsAgentMonitoring: z
          .boolean()
          .meta({ description: 'Whether the project has sent AI agent spans used by Insights' }),
        hasInsightsMCP: z
          .boolean()
          .meta({ description: 'Whether the project has sent MCP spans used by Insights' }),
        hasLogs: z
          .boolean()
          .meta({
            description: 'Whether the project has sent logs. Always true outside sentry.io',
          }),
        hasTraceMetrics: z
          .boolean()
          .meta({
            description:
              'Whether the project has sent trace metrics. Always true outside sentry.io',
          }),
        isInternal: z
          .boolean()
          .meta({ description: "Whether this is the Sentry install's own internal project" }),
        isPublic: z.boolean().meta({ description: 'Whether the project is public' }),
        avatar: z
          .object({
            avatarType: z
              .enum(['letter_avatar', 'upload', 'gravatar'])
              .meta({ description: 'Avatar type' })
              .exactOptional(),
            avatarUuid: z
              .string()
              .regex(/^[0-9a-f]{32}$/)
              .nullable()
              .meta({ description: 'ID of the uploaded avatar image, or null' })
              .exactOptional(),
            avatarUrl: z
              .string()
              .nullable()
              .meta({ description: 'URL of the avatar image, or null if none is set' })
              .exactOptional(),
          })
          .meta({ description: 'Avatar of the project. Always a letter avatar' }),
        color: z
          .string()
          .meta({
            description:
              'Hex color code for the project, derived from its slug unless set explicitly',
          }),
        status: z
          .string()
          .meta({ description: 'Status of the project: active, deleted, or unknown' }),
        team: z
          .object({
            id: z
              .string()
              .regex(/^[0-9]+$/)
              .meta({ description: 'ID of the team' }),
            name: z.string().meta({ description: 'Name of the team' }),
            slug: z
              .string()
              .regex(/^[-a-zA-Z0-9_]+$/)
              .meta({ description: 'Slug of the team' }),
          })
          .meta({ description: 'First team with access to the project; use teams instead' })
          .exactOptional(),
        teams: z
          .array(
            z.object({
              id: z
                .string()
                .regex(/^[0-9]+$/)
                .meta({ description: 'ID of the team' }),
              name: z.string().meta({ description: 'Name of the team' }),
              slug: z
                .string()
                .regex(/^[-a-zA-Z0-9_]+$/)
                .meta({ description: 'Slug of the team' }),
            }),
          )
          .meta({ description: 'Teams with access to the project' }),
        latestRelease: z
          .object({ version: z.string().meta({ description: 'Version of the release' }) })
          .nullable()
          .meta({ description: 'Latest release of the project' }),
        options: z
          .record(z.string(), z.any())
          .meta({
            description:
              'Additional project settings keyed by option name, such as inbound filters and preprod settings',
          }),
        digestsMinDelay: z
          .int()
          .meta({
            description: 'Minimum time in seconds to wait before sending an issue digest email',
          }),
        digestsMaxDelay: z
          .int()
          .meta({
            description: 'Maximum time in seconds to wait before sending an issue digest email',
          }),
        subjectPrefix: z
          .string()
          .meta({ description: 'Custom prefix for emails from this project' }),
        allowedDomains: z
          .array(z.string())
          .meta({
            description: 'Origins permitted to send events to this project. `*` allows any',
          }),
        resolveAge: z
          .int()
          .meta({
            description:
              "Hours after which an issue that hasn't been seen is automatically resolved. 0 disables auto-resolve",
          }),
        dataScrubber: z
          .boolean()
          .meta({
            description:
              'Whether known sensitive values are removed from events before they are stored',
          }),
        dataScrubberDefaults: z
          .boolean()
          .meta({
            description: "Whether Sentry's built-in list of sensitive field names is also scrubbed",
          }),
        safeFields: z.array(z.string()).meta({ description: 'Field names exempt from scrubbing' }),
        storeCrashReports: z
          .int()
          .nullable()
          .meta({
            description:
              'Number of native crash report files stored per issue. -1 means unlimited, 0 stores none, and null inherits the organization setting',
          }),
        sensitiveFields: z
          .array(z.string())
          .meta({
            description: 'Additional field names scrubbed from events, beyond the defaults',
          }),
        subjectTemplate: z
          .string()
          .meta({ description: 'Email subject used for individual alerts, excluding the prefix' }),
        securityToken: z
          .string()
          .meta({
            description:
              'Token sent with security reports (CSP, Expect-CT, HPKP) so Sentry can verify their origin',
          }),
        securityTokenHeader: z
          .string()
          .nullable()
          .meta({
            description:
              'Name of the header carrying the security token on inbound security reports',
          }),
        verifySSL: z
          .boolean()
          .meta({
            description:
              'Whether SSL certificates are verified when delivering outbound webhooks and service hooks',
          }),
        scrubIPAddresses: z
          .boolean()
          .meta({
            description: 'Whether client IP addresses are discarded rather than stored on events',
          }),
        scrapeJavaScript: z
          .boolean()
          .meta({
            description: 'Whether Sentry may fetch source files and source maps from your servers',
          }),
        enableAutoReleaseCreation: z
          .boolean()
          .meta({ description: 'Whether releases are created automatically from ingested events' }),
        highlightTags: z
          .array(z.string())
          .meta({ description: "Tag keys highlighted on the project's issues" }),
        highlightContext: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description:
              "Context keys highlighted on the project's issues, as a mapping of context types to lists of keys",
          }),
        highlightPreset: z
          .object({
            tags: z.array(z.string()).meta({ description: 'Tag keys to highlight by default' }),
            context: z
              .record(z.string(), z.array(z.string()))
              .meta({ description: 'Context keys to highlight by default, by context name' }),
          })
          .meta({ description: "Default highlighted tags and context for the project's platform" }),
        groupingConfig: z
          .string()
          .meta({
            description: 'Identifier of the grouping algorithm used to assign events to issues',
          }),
        derivedGroupingEnhancements: z
          .string()
          .meta({
            description:
              "Stack trace rules that Sentry derives from the project's code mappings, as a newline-delimited config string",
          }),
        groupingEnhancements: z
          .string()
          .meta({
            description:
              'Grouping enhancement rules, as a newline-delimited config string, adjusting which stack frames contribute to an issue',
          }),
        secondaryGroupingExpiry: z
          .int()
          .meta({
            description:
              'Unix timestamp after which the secondary grouping algorithm stops running',
          }),
        secondaryGroupingConfig: z
          .string()
          .nullable()
          .meta({
            description:
              'Grouping algorithm run alongside the primary one during a grouping migration',
          }),
        fingerprintingRules: z
          .string()
          .meta({
            description:
              'Fingerprinting rules, as a newline-delimited config string, controlling how events are grouped into issues',
          }),
        organization: z
          .object({
            features: z
              .array(z.string())
              .meta({ description: 'Features enabled for the organization' })
              .exactOptional(),
            extraOptions: z
              .record(z.string(), z.record(z.string(), z.any()))
              .meta({ description: 'Server-wide options that the Sentry UI reads' })
              .exactOptional(),
            access: z
              .array(z.string())
              .meta({ description: 'Scopes the requesting user has in the organization' })
              .exactOptional(),
            onboardingTasks: z
              .array(
                z.object({
                  task: z
                    .string()
                    .nullable()
                    .meta({ description: 'Onboarding task key, such as create_project' }),
                  status: z.string().meta({ description: 'Task status: complete or skipped' }),
                  completionSeen: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({
                      description: "When the task's completion was marked as seen, or null",
                    }),
                  dateCompleted: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'When the task was completed or skipped' }),
                  data: z
                    .object({
                      invited_member_id: z
                        .int()
                        .meta({
                          description:
                            'ID of the member whose invite completed the invite_member task',
                        })
                        .exactOptional(),
                      platform: z
                        .string()
                        .nullable()
                        .meta({
                          description: 'Platform of the first event, for the first_event task',
                        })
                        .exactOptional(),
                      plugin: z
                        .string()
                        .meta({ description: 'Slug of the plugin enabled for the task' })
                        .exactOptional(),
                      providers: z
                        .array(z.string())
                        .meta({
                          description: 'Integration providers installed for the integrations task',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        "Data recorded for the task. Most tasks record none, so it's often empty",
                    }),
                }),
              )
              .meta({ description: 'Onboarding tasks the organization has completed or skipped' })
              .exactOptional(),
            id: z
              .string()
              .regex(/^[0-9]+$/)
              .meta({ description: 'Organization ID' }),
            slug: z
              .string()
              .regex(/^[-a-zA-Z0-9_]+$/)
              .meta({ description: 'Organization slug' }),
            status: z
              .object({
                id: z
                  .string()
                  .meta({
                    description:
                      'Status ID: active, pending_deletion, deletion_in_progress or relocation_pending_approval',
                  }),
                name: z
                  .string()
                  .meta({ description: 'Status label, such as active or pending deletion' }),
              })
              .meta({ description: 'Organization status' }),
            name: z
              .string()
              .meta({ description: 'Organization name, or its slug when it has no name' }),
            dateCreated: z.iso
              .datetime({ offset: true })
              .meta({ description: 'When the organization was created (ISO 8601)' }),
            isEarlyAdopter: z
              .boolean()
              .meta({ description: 'Whether the organization is an early adopter' }),
            require2FA: z
              .boolean()
              .meta({ description: 'Whether members must use two-factor authentication' }),
            avatar: z
              .object({
                avatarType: z
                  .enum(['letter_avatar', 'upload', 'gravatar'])
                  .meta({ description: 'Avatar type' })
                  .exactOptional(),
                avatarUuid: z
                  .string()
                  .regex(/^[0-9a-f]{32}$/)
                  .nullable()
                  .meta({ description: 'ID of the uploaded avatar image, or null' })
                  .exactOptional(),
                avatarUrl: z
                  .string()
                  .nullable()
                  .meta({ description: 'URL of the avatar image, or null if none is set' })
                  .exactOptional(),
              })
              .meta({ description: 'Organization avatar' }),
            links: z
              .object({
                organizationUrl: z.string().meta({ description: 'Base URL of the organization' }),
                regionUrl: z
                  .string()
                  .meta({ description: "Base URL of the API for the organization's region" }),
              })
              .meta({ description: 'Organization and region URLs' }),
            hasAuthProvider: z
              .boolean()
              .meta({ description: 'Whether SSO is configured for the organization' }),
            allowMemberInvite: z
              .boolean()
              .meta({ description: 'Whether members can invite other members' }),
            allowMemberProjectCreation: z
              .boolean()
              .meta({ description: 'Whether members can create projects' }),
            allowSuperuserAccess: z
              .boolean()
              .meta({ description: 'Whether Sentry superusers can access the organization' }),
          })
          .meta({ description: 'Organization that owns the project' }),
        platforms: z
          .array(z.string())
          .meta({ description: "Platforms seen in the project's events" }),
        processingIssues: z.int().meta({ description: 'Always 0' }),
        defaultEnvironment: z
          .string()
          .nullable()
          .meta({ description: 'Environment selected by default when viewing this project' }),
        relayPiiConfig: z
          .string()
          .nullable()
          .meta({
            description:
              'Advanced data scrubbing rules, as a JSON string, applied before events are stored',
          }),
        builtinSymbolSources: z
          .array(z.string())
          .meta({
            description:
              'Identifiers of Sentry-hosted symbol sources used when symbolicating events',
          }),
        enableNativeSourceServerMapping: z
          .boolean()
          .meta({
            description:
              'Whether source server (srcsrv) information from native debug files is applied to symbolicated frames',
          }),
        dynamicSamplingBiases: z
          .array(z.record(z.string(), z.union([z.string(), z.boolean()])))
          .nullable()
          .meta({
            description:
              'Per-bias toggles adjusting which transactions dynamic sampling favors retaining',
          }),
        symbolSources: z
          .string()
          .meta({ description: 'Custom symbol sources as a JSON string, with secrets redacted' }),
        isDynamicallySampled: z
          .boolean()
          .meta({
            description:
              "Whether dynamic sampling retains less than 100% of the project's transactions",
          }),
        tempestFetchScreenshots: z
          .boolean()
          .meta({
            description:
              'Whether screenshots attached to console crash reports are fetched. Only included when the organization has Tempest access',
          })
          .exactOptional(),
        autofixAutomationTuning: z
          .string()
          .meta({ description: 'How aggressively Seer runs Autofix on new issues' })
          .exactOptional(),
        seerScannerAutomation: z
          .boolean()
          .meta({ description: 'Whether Seer scans new issues automatically' })
          .exactOptional(),
        seerNightshiftTweaks: z
          .any()
          .meta({ description: 'Experimental Seer settings with no stable shape' })
          .exactOptional(),
        scmSourceContextEnabled: z
          .boolean()
          .meta({
            description:
              'Whether source context is fetched on demand from SCM integrations for stack traces',
          })
          .exactOptional(),
        debugFilesRole: z
          .string()
          .nullable()
          .meta({
            description:
              'Role required to download debug information files, ProGuard mappings and source maps. Null inherits the organization setting',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlug: t.procedure
    .input(z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeMappingPrefixesStack: t.procedure
    .input(z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }))
    .output(
      z.object({
        prefixes: z
          .array(
            z.object({
              path: z.string().meta({ description: 'Path prefix' }),
              fileCount: z.int().meta({ description: 'Number of files under the prefix' }),
            }),
          )
          .meta({ description: "Path prefixes of the project's stack trace frames" }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeowners: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        expand: z.array(z.enum(['codeMapping', 'ownershipSyntax'])).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          codeMapping: z
            .object({
              id: z.string().meta({ description: 'ID of the code mapping' }),
              projectId: z.string().meta({ description: 'ID of the project' }),
              projectSlug: z.string().meta({ description: 'Slug of the project' }),
              repoId: z.string().meta({ description: 'ID of the repository' }),
              repoName: z.string().meta({ description: 'Name of the repository' }),
              integrationId: z
                .string()
                .nullable()
                .meta({ description: "ID of the repository's integration" }),
              provider: z
                .object({
                  key: z
                    .string()
                    .meta({ description: 'Key of the integration provider, such as github' }),
                  slug: z
                    .string()
                    .meta({ description: 'Slug of the integration provider, same as key' }),
                  name: z
                    .string()
                    .meta({ description: 'Display name of the integration provider' }),
                  canAdd: z
                    .boolean()
                    .meta({ description: 'Whether the integration can be installed from Sentry' }),
                  canDisable: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the integration must be uninstalled from the provider instead of in Sentry',
                    }),
                  features: z
                    .array(z.string())
                    .meta({
                      description:
                        'Features the integration provider supports, such as issue-basic or commits',
                    }),
                  aspects: z
                    .object({
                      alerts: z
                        .array(
                          z.object({
                            type: z
                              .string()
                              .meta({ description: 'Style of the alert, such as warning' }),
                            icon: z
                              .string()
                              .meta({
                                description: 'Icon shown with the alert, such as icon-warning-sm',
                              }),
                            text: z
                              .string()
                              .meta({ description: 'Text of the alert, in Markdown' }),
                          }),
                        )
                        .meta({ description: 'Alerts shown during setup' })
                        .exactOptional(),
                      configure_integration: z
                        .object({
                          title: z
                            .string()
                            .meta({ description: 'Title of the configuration step' }),
                        })
                        .meta({ description: 'Configuration step after install' })
                        .exactOptional(),
                      directEnable: z
                        .boolean()
                        .meta({
                          description: 'Whether the integration is enabled without an install flow',
                        })
                        .exactOptional(),
                      disable_dialog: z
                        .object({
                          actionText: z
                            .string()
                            .meta({ description: "Label of the dialog's confirm button" }),
                          body: z.string().meta({ description: 'Text of the dialog' }),
                        })
                        .meta({ description: 'Dialog shown before the integration is disabled' })
                        .exactOptional(),
                      externalInstall: z
                        .object({
                          url: z
                            .string()
                            .meta({
                              description:
                                'URL to install the integration from, such as a marketplace',
                            }),
                          buttonText: z
                            .string()
                            .meta({ description: 'Label of the install button' }),
                          noticeText: z
                            .string()
                            .meta({ description: 'Notice shown before the user leaves Sentry' }),
                        })
                        .meta({
                          description:
                            "Where to install the integration when it's installed outside Sentry",
                        })
                        .exactOptional(),
                      removal_dialog: z
                        .object({
                          actionText: z
                            .string()
                            .meta({ description: "Label of the dialog's confirm button" }),
                          body: z.string().meta({ description: 'Text of the dialog' }),
                        })
                        .meta({ description: 'Dialog shown before the integration is removed' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Extra provider details shown during setup, such as alerts and configuration instructions',
                    }),
                })
                .nullable()
                .meta({ description: "Provider of the repository's integration" }),
              stackRoot: z
                .string()
                .meta({ description: 'Stack trace path prefix that the mapping replaces' }),
              sourceRoot: z
                .string()
                .meta({ description: 'Repository path prefix that replaces the stack root' }),
              defaultBranch: z
                .string()
                .nullable()
                .meta({ description: 'Branch to link source files on' }),
              automaticallyGenerated: z
                .boolean()
                .meta({ description: 'Whether Sentry created the mapping automatically' }),
              hasCodeOwner: z
                .boolean()
                .meta({ description: 'Whether the mapping has a CODEOWNERS file linked' }),
            })
            .meta({
              description:
                'Code mapping of the CODEOWNERS file. Only set when expand includes codeMapping',
            })
            .exactOptional(),
          ownershipSyntax: z
            .string()
            .meta({
              description:
                'CODEOWNERS rules translated to Sentry ownership rules. Only set when expand includes ownershipSyntax',
            })
            .exactOptional(),
          errors: z
            .object({
              missing_user_emails: z
                .array(z.string())
                .meta({
                  description: 'Email owners in the CODEOWNERS file with no matching Sentry user',
                }),
              missing_external_users: z
                .array(z.string())
                .meta({
                  description: 'User owners in the CODEOWNERS file with no external user mapping',
                }),
              missing_external_teams: z
                .array(z.string())
                .meta({
                  description: 'Team owners in the CODEOWNERS file with no external team mapping',
                }),
              teams_without_access: z
                .array(z.string())
                .meta({
                  description: "Teams in the CODEOWNERS file that don't have access to the project",
                }),
              users_without_access: z
                .array(z.string())
                .meta({
                  description:
                    "Users in the CODEOWNERS file who aren't members of a team with access to the project",
                }),
            })
            .meta({
              description:
                "Owners that couldn't be associated, by reason. Only set when expand includes errors",
            })
            .exactOptional(),
          schema: z
            .union([
              z.object({
                $version: z.int().meta({ description: 'Version of the ownership rules schema' }),
                rules: z
                  .array(
                    z.object({
                      matcher: z
                        .object({
                          type: z
                            .string()
                            .meta({
                              description:
                                'What the rule matches on, path, module, url, codeowners or tags.<key>',
                            }),
                          pattern: z
                            .string()
                            .meta({ description: 'Pattern the value is matched against' }),
                        })
                        .meta({ description: 'What the rule matches' }),
                      owners: z
                        .array(
                          z
                            .object({
                              type: z
                                .string()
                                .meta({ description: 'Whether the owner is a user or a team' }),
                              name: z
                                .string()
                                .meta({ description: 'Email of the user, or slug of the team' }),
                              id: z
                                .string()
                                .meta({
                                  description:
                                    'ID of the user or team. Only set when the owner was resolved',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Owner as it appears in the API response (after identifier->name rename).',
                            }),
                        )
                        .meta({ description: 'Owners the rule assigns' }),
                    }),
                  )
                  .meta({ description: 'Ownership rules, in order' }),
              }),
              z
                .object({})
                .meta({
                  description:
                    'Legacy CODEOWNERS records can have an empty schema before it is built.',
                }),
            ])
            .meta({
              description:
                'Parsed rules of the CODEOWNERS file. Only set when expand includes hasTargetingContext',
            })
            .exactOptional(),
          codeOwnersUrl: z
            .string()
            .meta({
              description:
                'URL of the CODEOWNERS file in the repository, or unknown. Only set when expand includes hasTargetingContext',
            })
            .exactOptional(),
          id: z.string().meta({ description: 'ID of the CODEOWNERS record' }),
          raw: z.string().meta({ description: 'Contents of the CODEOWNERS file' }),
          dateCreated: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the CODEOWNERS file was added (ISO 8601)' }),
          dateUpdated: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the record was last updated (ISO 8601)' }),
          dateSynced: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({
              description:
                'When the file was last synced from the repository (ISO 8601). Null when it was never synced',
            }),
          codeMappingId: z
            .string()
            .meta({ description: 'ID of the code mapping of the CODEOWNERS file' }),
          provider: z
            .string()
            .meta({
              description: "Provider of the repository's integration, such as github, or unknown",
            }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugCodeowners: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        raw: z.string().meta({ description: 'The raw contents of the CODEOWNERS file.' }),
        codeMappingId: z
          .string()
          .meta({
            description:
              'The ID of the code mapping used to translate repository paths to stack trace paths.',
          }),
      }),
    )
    .output(
      z.object({
        codeMapping: z
          .object({
            id: z.string().meta({ description: 'ID of the code mapping' }),
            projectId: z.string().meta({ description: 'ID of the project' }),
            projectSlug: z.string().meta({ description: 'Slug of the project' }),
            repoId: z.string().meta({ description: 'ID of the repository' }),
            repoName: z.string().meta({ description: 'Name of the repository' }),
            integrationId: z
              .string()
              .nullable()
              .meta({ description: "ID of the repository's integration" }),
            provider: z
              .object({
                key: z
                  .string()
                  .meta({ description: 'Key of the integration provider, such as github' }),
                slug: z
                  .string()
                  .meta({ description: 'Slug of the integration provider, same as key' }),
                name: z.string().meta({ description: 'Display name of the integration provider' }),
                canAdd: z
                  .boolean()
                  .meta({ description: 'Whether the integration can be installed from Sentry' }),
                canDisable: z
                  .boolean()
                  .meta({
                    description:
                      'Whether the integration must be uninstalled from the provider instead of in Sentry',
                  }),
                features: z
                  .array(z.string())
                  .meta({
                    description:
                      'Features the integration provider supports, such as issue-basic or commits',
                  }),
                aspects: z
                  .object({
                    alerts: z
                      .array(
                        z.object({
                          type: z
                            .string()
                            .meta({ description: 'Style of the alert, such as warning' }),
                          icon: z
                            .string()
                            .meta({
                              description: 'Icon shown with the alert, such as icon-warning-sm',
                            }),
                          text: z.string().meta({ description: 'Text of the alert, in Markdown' }),
                        }),
                      )
                      .meta({ description: 'Alerts shown during setup' })
                      .exactOptional(),
                    configure_integration: z
                      .object({
                        title: z.string().meta({ description: 'Title of the configuration step' }),
                      })
                      .meta({ description: 'Configuration step after install' })
                      .exactOptional(),
                    directEnable: z
                      .boolean()
                      .meta({
                        description: 'Whether the integration is enabled without an install flow',
                      })
                      .exactOptional(),
                    disable_dialog: z
                      .object({
                        actionText: z
                          .string()
                          .meta({ description: "Label of the dialog's confirm button" }),
                        body: z.string().meta({ description: 'Text of the dialog' }),
                      })
                      .meta({ description: 'Dialog shown before the integration is disabled' })
                      .exactOptional(),
                    externalInstall: z
                      .object({
                        url: z
                          .string()
                          .meta({
                            description:
                              'URL to install the integration from, such as a marketplace',
                          }),
                        buttonText: z.string().meta({ description: 'Label of the install button' }),
                        noticeText: z
                          .string()
                          .meta({ description: 'Notice shown before the user leaves Sentry' }),
                      })
                      .meta({
                        description:
                          "Where to install the integration when it's installed outside Sentry",
                      })
                      .exactOptional(),
                    removal_dialog: z
                      .object({
                        actionText: z
                          .string()
                          .meta({ description: "Label of the dialog's confirm button" }),
                        body: z.string().meta({ description: 'Text of the dialog' }),
                      })
                      .meta({ description: 'Dialog shown before the integration is removed' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Extra provider details shown during setup, such as alerts and configuration instructions',
                  }),
              })
              .nullable()
              .meta({ description: "Provider of the repository's integration" }),
            stackRoot: z
              .string()
              .meta({ description: 'Stack trace path prefix that the mapping replaces' }),
            sourceRoot: z
              .string()
              .meta({ description: 'Repository path prefix that replaces the stack root' }),
            defaultBranch: z
              .string()
              .nullable()
              .meta({ description: 'Branch to link source files on' }),
            automaticallyGenerated: z
              .boolean()
              .meta({ description: 'Whether Sentry created the mapping automatically' }),
            hasCodeOwner: z
              .boolean()
              .meta({ description: 'Whether the mapping has a CODEOWNERS file linked' }),
          })
          .meta({
            description:
              'Code mapping of the CODEOWNERS file. Only set when expand includes codeMapping',
          })
          .exactOptional(),
        ownershipSyntax: z
          .string()
          .meta({
            description:
              'CODEOWNERS rules translated to Sentry ownership rules. Only set when expand includes ownershipSyntax',
          })
          .exactOptional(),
        errors: z
          .object({
            missing_user_emails: z
              .array(z.string())
              .meta({
                description: 'Email owners in the CODEOWNERS file with no matching Sentry user',
              }),
            missing_external_users: z
              .array(z.string())
              .meta({
                description: 'User owners in the CODEOWNERS file with no external user mapping',
              }),
            missing_external_teams: z
              .array(z.string())
              .meta({
                description: 'Team owners in the CODEOWNERS file with no external team mapping',
              }),
            teams_without_access: z
              .array(z.string())
              .meta({
                description: "Teams in the CODEOWNERS file that don't have access to the project",
              }),
            users_without_access: z
              .array(z.string())
              .meta({
                description:
                  "Users in the CODEOWNERS file who aren't members of a team with access to the project",
              }),
          })
          .meta({
            description:
              "Owners that couldn't be associated, by reason. Only set when expand includes errors",
          })
          .exactOptional(),
        schema: z
          .union([
            z.object({
              $version: z.int().meta({ description: 'Version of the ownership rules schema' }),
              rules: z
                .array(
                  z.object({
                    matcher: z
                      .object({
                        type: z
                          .string()
                          .meta({
                            description:
                              'What the rule matches on, path, module, url, codeowners or tags.<key>',
                          }),
                        pattern: z
                          .string()
                          .meta({ description: 'Pattern the value is matched against' }),
                      })
                      .meta({ description: 'What the rule matches' }),
                    owners: z
                      .array(
                        z
                          .object({
                            type: z
                              .string()
                              .meta({ description: 'Whether the owner is a user or a team' }),
                            name: z
                              .string()
                              .meta({ description: 'Email of the user, or slug of the team' }),
                            id: z
                              .string()
                              .meta({
                                description:
                                  'ID of the user or team. Only set when the owner was resolved',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Owner as it appears in the API response (after identifier->name rename).',
                          }),
                      )
                      .meta({ description: 'Owners the rule assigns' }),
                  }),
                )
                .meta({ description: 'Ownership rules, in order' }),
            }),
            z
              .object({})
              .meta({
                description:
                  'Legacy CODEOWNERS records can have an empty schema before it is built.',
              }),
          ])
          .meta({
            description:
              'Parsed rules of the CODEOWNERS file. Only set when expand includes hasTargetingContext',
          })
          .exactOptional(),
        codeOwnersUrl: z
          .string()
          .meta({
            description:
              'URL of the CODEOWNERS file in the repository, or unknown. Only set when expand includes hasTargetingContext',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'ID of the CODEOWNERS record' }),
        raw: z.string().meta({ description: 'Contents of the CODEOWNERS file' }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the CODEOWNERS file was added (ISO 8601)' }),
        dateUpdated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the record was last updated (ISO 8601)' }),
        dateSynced: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'When the file was last synced from the repository (ISO 8601). Null when it was never synced',
          }),
        codeMappingId: z
          .string()
          .meta({ description: 'ID of the code mapping of the CODEOWNERS file' }),
        provider: z
          .string()
          .meta({
            description: "Provider of the repository's integration, such as github, or unknown",
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        codeowners_id: z.string(),
      }),
    )
    .output(
      z.object({
        codeMapping: z
          .object({
            id: z.string().meta({ description: 'ID of the code mapping' }),
            projectId: z.string().meta({ description: 'ID of the project' }),
            projectSlug: z.string().meta({ description: 'Slug of the project' }),
            repoId: z.string().meta({ description: 'ID of the repository' }),
            repoName: z.string().meta({ description: 'Name of the repository' }),
            integrationId: z
              .string()
              .nullable()
              .meta({ description: "ID of the repository's integration" }),
            provider: z
              .object({
                key: z
                  .string()
                  .meta({ description: 'Key of the integration provider, such as github' }),
                slug: z
                  .string()
                  .meta({ description: 'Slug of the integration provider, same as key' }),
                name: z.string().meta({ description: 'Display name of the integration provider' }),
                canAdd: z
                  .boolean()
                  .meta({ description: 'Whether the integration can be installed from Sentry' }),
                canDisable: z
                  .boolean()
                  .meta({
                    description:
                      'Whether the integration must be uninstalled from the provider instead of in Sentry',
                  }),
                features: z
                  .array(z.string())
                  .meta({
                    description:
                      'Features the integration provider supports, such as issue-basic or commits',
                  }),
                aspects: z
                  .object({
                    alerts: z
                      .array(
                        z.object({
                          type: z
                            .string()
                            .meta({ description: 'Style of the alert, such as warning' }),
                          icon: z
                            .string()
                            .meta({
                              description: 'Icon shown with the alert, such as icon-warning-sm',
                            }),
                          text: z.string().meta({ description: 'Text of the alert, in Markdown' }),
                        }),
                      )
                      .meta({ description: 'Alerts shown during setup' })
                      .exactOptional(),
                    configure_integration: z
                      .object({
                        title: z.string().meta({ description: 'Title of the configuration step' }),
                      })
                      .meta({ description: 'Configuration step after install' })
                      .exactOptional(),
                    directEnable: z
                      .boolean()
                      .meta({
                        description: 'Whether the integration is enabled without an install flow',
                      })
                      .exactOptional(),
                    disable_dialog: z
                      .object({
                        actionText: z
                          .string()
                          .meta({ description: "Label of the dialog's confirm button" }),
                        body: z.string().meta({ description: 'Text of the dialog' }),
                      })
                      .meta({ description: 'Dialog shown before the integration is disabled' })
                      .exactOptional(),
                    externalInstall: z
                      .object({
                        url: z
                          .string()
                          .meta({
                            description:
                              'URL to install the integration from, such as a marketplace',
                          }),
                        buttonText: z.string().meta({ description: 'Label of the install button' }),
                        noticeText: z
                          .string()
                          .meta({ description: 'Notice shown before the user leaves Sentry' }),
                      })
                      .meta({
                        description:
                          "Where to install the integration when it's installed outside Sentry",
                      })
                      .exactOptional(),
                    removal_dialog: z
                      .object({
                        actionText: z
                          .string()
                          .meta({ description: "Label of the dialog's confirm button" }),
                        body: z.string().meta({ description: 'Text of the dialog' }),
                      })
                      .meta({ description: 'Dialog shown before the integration is removed' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Extra provider details shown during setup, such as alerts and configuration instructions',
                  }),
              })
              .nullable()
              .meta({ description: "Provider of the repository's integration" }),
            stackRoot: z
              .string()
              .meta({ description: 'Stack trace path prefix that the mapping replaces' }),
            sourceRoot: z
              .string()
              .meta({ description: 'Repository path prefix that replaces the stack root' }),
            defaultBranch: z
              .string()
              .nullable()
              .meta({ description: 'Branch to link source files on' }),
            automaticallyGenerated: z
              .boolean()
              .meta({ description: 'Whether Sentry created the mapping automatically' }),
            hasCodeOwner: z
              .boolean()
              .meta({ description: 'Whether the mapping has a CODEOWNERS file linked' }),
          })
          .meta({
            description:
              'Code mapping of the CODEOWNERS file. Only set when expand includes codeMapping',
          })
          .exactOptional(),
        ownershipSyntax: z
          .string()
          .meta({
            description:
              'CODEOWNERS rules translated to Sentry ownership rules. Only set when expand includes ownershipSyntax',
          })
          .exactOptional(),
        errors: z
          .object({
            missing_user_emails: z
              .array(z.string())
              .meta({
                description: 'Email owners in the CODEOWNERS file with no matching Sentry user',
              }),
            missing_external_users: z
              .array(z.string())
              .meta({
                description: 'User owners in the CODEOWNERS file with no external user mapping',
              }),
            missing_external_teams: z
              .array(z.string())
              .meta({
                description: 'Team owners in the CODEOWNERS file with no external team mapping',
              }),
            teams_without_access: z
              .array(z.string())
              .meta({
                description: "Teams in the CODEOWNERS file that don't have access to the project",
              }),
            users_without_access: z
              .array(z.string())
              .meta({
                description:
                  "Users in the CODEOWNERS file who aren't members of a team with access to the project",
              }),
          })
          .meta({
            description:
              "Owners that couldn't be associated, by reason. Only set when expand includes errors",
          })
          .exactOptional(),
        schema: z
          .union([
            z.object({
              $version: z.int().meta({ description: 'Version of the ownership rules schema' }),
              rules: z
                .array(
                  z.object({
                    matcher: z
                      .object({
                        type: z
                          .string()
                          .meta({
                            description:
                              'What the rule matches on, path, module, url, codeowners or tags.<key>',
                          }),
                        pattern: z
                          .string()
                          .meta({ description: 'Pattern the value is matched against' }),
                      })
                      .meta({ description: 'What the rule matches' }),
                    owners: z
                      .array(
                        z
                          .object({
                            type: z
                              .string()
                              .meta({ description: 'Whether the owner is a user or a team' }),
                            name: z
                              .string()
                              .meta({ description: 'Email of the user, or slug of the team' }),
                            id: z
                              .string()
                              .meta({
                                description:
                                  'ID of the user or team. Only set when the owner was resolved',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Owner as it appears in the API response (after identifier->name rename).',
                          }),
                      )
                      .meta({ description: 'Owners the rule assigns' }),
                  }),
                )
                .meta({ description: 'Ownership rules, in order' }),
            }),
            z
              .object({})
              .meta({
                description:
                  'Legacy CODEOWNERS records can have an empty schema before it is built.',
              }),
          ])
          .meta({
            description:
              'Parsed rules of the CODEOWNERS file. Only set when expand includes hasTargetingContext',
          })
          .exactOptional(),
        codeOwnersUrl: z
          .string()
          .meta({
            description:
              'URL of the CODEOWNERS file in the repository, or unknown. Only set when expand includes hasTargetingContext',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'ID of the CODEOWNERS record' }),
        raw: z.string().meta({ description: 'Contents of the CODEOWNERS file' }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the CODEOWNERS file was added (ISO 8601)' }),
        dateUpdated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the record was last updated (ISO 8601)' }),
        dateSynced: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'When the file was last synced from the repository (ISO 8601). Null when it was never synced',
          }),
        codeMappingId: z
          .string()
          .meta({ description: 'ID of the code mapping of the CODEOWNERS file' }),
        provider: z
          .string()
          .meta({
            description: "Provider of the repository's integration, such as github, or unknown",
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        codeowners_id: z.string(),
        raw: z
          .string()
          .meta({ description: 'The raw contents of the CODEOWNERS file.' })
          .exactOptional(),
        codeMappingId: z
          .string()
          .meta({
            description:
              'The ID of the code mapping used to translate repository paths to stack trace paths.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        codeMapping: z
          .object({
            id: z.string().meta({ description: 'ID of the code mapping' }),
            projectId: z.string().meta({ description: 'ID of the project' }),
            projectSlug: z.string().meta({ description: 'Slug of the project' }),
            repoId: z.string().meta({ description: 'ID of the repository' }),
            repoName: z.string().meta({ description: 'Name of the repository' }),
            integrationId: z
              .string()
              .nullable()
              .meta({ description: "ID of the repository's integration" }),
            provider: z
              .object({
                key: z
                  .string()
                  .meta({ description: 'Key of the integration provider, such as github' }),
                slug: z
                  .string()
                  .meta({ description: 'Slug of the integration provider, same as key' }),
                name: z.string().meta({ description: 'Display name of the integration provider' }),
                canAdd: z
                  .boolean()
                  .meta({ description: 'Whether the integration can be installed from Sentry' }),
                canDisable: z
                  .boolean()
                  .meta({
                    description:
                      'Whether the integration must be uninstalled from the provider instead of in Sentry',
                  }),
                features: z
                  .array(z.string())
                  .meta({
                    description:
                      'Features the integration provider supports, such as issue-basic or commits',
                  }),
                aspects: z
                  .object({
                    alerts: z
                      .array(
                        z.object({
                          type: z
                            .string()
                            .meta({ description: 'Style of the alert, such as warning' }),
                          icon: z
                            .string()
                            .meta({
                              description: 'Icon shown with the alert, such as icon-warning-sm',
                            }),
                          text: z.string().meta({ description: 'Text of the alert, in Markdown' }),
                        }),
                      )
                      .meta({ description: 'Alerts shown during setup' })
                      .exactOptional(),
                    configure_integration: z
                      .object({
                        title: z.string().meta({ description: 'Title of the configuration step' }),
                      })
                      .meta({ description: 'Configuration step after install' })
                      .exactOptional(),
                    directEnable: z
                      .boolean()
                      .meta({
                        description: 'Whether the integration is enabled without an install flow',
                      })
                      .exactOptional(),
                    disable_dialog: z
                      .object({
                        actionText: z
                          .string()
                          .meta({ description: "Label of the dialog's confirm button" }),
                        body: z.string().meta({ description: 'Text of the dialog' }),
                      })
                      .meta({ description: 'Dialog shown before the integration is disabled' })
                      .exactOptional(),
                    externalInstall: z
                      .object({
                        url: z
                          .string()
                          .meta({
                            description:
                              'URL to install the integration from, such as a marketplace',
                          }),
                        buttonText: z.string().meta({ description: 'Label of the install button' }),
                        noticeText: z
                          .string()
                          .meta({ description: 'Notice shown before the user leaves Sentry' }),
                      })
                      .meta({
                        description:
                          "Where to install the integration when it's installed outside Sentry",
                      })
                      .exactOptional(),
                    removal_dialog: z
                      .object({
                        actionText: z
                          .string()
                          .meta({ description: "Label of the dialog's confirm button" }),
                        body: z.string().meta({ description: 'Text of the dialog' }),
                      })
                      .meta({ description: 'Dialog shown before the integration is removed' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Extra provider details shown during setup, such as alerts and configuration instructions',
                  }),
              })
              .nullable()
              .meta({ description: "Provider of the repository's integration" }),
            stackRoot: z
              .string()
              .meta({ description: 'Stack trace path prefix that the mapping replaces' }),
            sourceRoot: z
              .string()
              .meta({ description: 'Repository path prefix that replaces the stack root' }),
            defaultBranch: z
              .string()
              .nullable()
              .meta({ description: 'Branch to link source files on' }),
            automaticallyGenerated: z
              .boolean()
              .meta({ description: 'Whether Sentry created the mapping automatically' }),
            hasCodeOwner: z
              .boolean()
              .meta({ description: 'Whether the mapping has a CODEOWNERS file linked' }),
          })
          .meta({
            description:
              'Code mapping of the CODEOWNERS file. Only set when expand includes codeMapping',
          })
          .exactOptional(),
        ownershipSyntax: z
          .string()
          .meta({
            description:
              'CODEOWNERS rules translated to Sentry ownership rules. Only set when expand includes ownershipSyntax',
          })
          .exactOptional(),
        errors: z
          .object({
            missing_user_emails: z
              .array(z.string())
              .meta({
                description: 'Email owners in the CODEOWNERS file with no matching Sentry user',
              }),
            missing_external_users: z
              .array(z.string())
              .meta({
                description: 'User owners in the CODEOWNERS file with no external user mapping',
              }),
            missing_external_teams: z
              .array(z.string())
              .meta({
                description: 'Team owners in the CODEOWNERS file with no external team mapping',
              }),
            teams_without_access: z
              .array(z.string())
              .meta({
                description: "Teams in the CODEOWNERS file that don't have access to the project",
              }),
            users_without_access: z
              .array(z.string())
              .meta({
                description:
                  "Users in the CODEOWNERS file who aren't members of a team with access to the project",
              }),
          })
          .meta({
            description:
              "Owners that couldn't be associated, by reason. Only set when expand includes errors",
          })
          .exactOptional(),
        schema: z
          .union([
            z.object({
              $version: z.int().meta({ description: 'Version of the ownership rules schema' }),
              rules: z
                .array(
                  z.object({
                    matcher: z
                      .object({
                        type: z
                          .string()
                          .meta({
                            description:
                              'What the rule matches on, path, module, url, codeowners or tags.<key>',
                          }),
                        pattern: z
                          .string()
                          .meta({ description: 'Pattern the value is matched against' }),
                      })
                      .meta({ description: 'What the rule matches' }),
                    owners: z
                      .array(
                        z
                          .object({
                            type: z
                              .string()
                              .meta({ description: 'Whether the owner is a user or a team' }),
                            name: z
                              .string()
                              .meta({ description: 'Email of the user, or slug of the team' }),
                            id: z
                              .string()
                              .meta({
                                description:
                                  'ID of the user or team. Only set when the owner was resolved',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Owner as it appears in the API response (after identifier->name rename).',
                          }),
                      )
                      .meta({ description: 'Owners the rule assigns' }),
                  }),
                )
                .meta({ description: 'Ownership rules, in order' }),
            }),
            z
              .object({})
              .meta({
                description:
                  'Legacy CODEOWNERS records can have an empty schema before it is built.',
              }),
          ])
          .meta({
            description:
              'Parsed rules of the CODEOWNERS file. Only set when expand includes hasTargetingContext',
          })
          .exactOptional(),
        codeOwnersUrl: z
          .string()
          .meta({
            description:
              'URL of the CODEOWNERS file in the repository, or unknown. Only set when expand includes hasTargetingContext',
          })
          .exactOptional(),
        id: z.string().meta({ description: 'ID of the CODEOWNERS record' }),
        raw: z.string().meta({ description: 'Contents of the CODEOWNERS file' }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the CODEOWNERS file was added (ISO 8601)' }),
        dateUpdated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the record was last updated (ISO 8601)' }),
        dateSynced: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'When the file was last synced from the repository (ISO 8601). Null when it was never synced',
          }),
        codeMappingId: z
          .string()
          .meta({ description: 'ID of the code mapping of the CODEOWNERS file' }),
        provider: z
          .string()
          .meta({
            description: "Provider of the repository's integration, such as github, or unknown",
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        codeowners_id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFilters: t.procedure
    .input(z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }))
    .output(
      z.array(
        z.object({
          id: z.string().meta({ description: 'The ID of the filter.', readOnly: true }),
          dataType: z
            .enum(['all', 'error', 'log', 'metric', 'span'])
            .meta({
              description:
                'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
            }),
          conditions: z
            .array(
              z.object({
                type: z
                  .enum([
                    'error_type',
                    'error_message',
                    'log_message',
                    'metric_name',
                    'release',
                    'environment',
                    'ip_address',
                    'geo_country_code',
                  ])
                  .meta({
                    description:
                      'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
                  }),
                operator: z
                  .enum([
                    'glob',
                    'equals',
                    'starts_with',
                    'contains',
                    'ends_with',
                    'does_not_start_with',
                    'does_not_contain',
                    'does_not_end_with',
                    'cidr',
                    'not_cidr',
                    'gt',
                    'gte',
                    'lt',
                    'lte',
                  ])
                  .meta({
                    description:
                      'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                  })
                  .exactOptional(),
                value: z
                  .array(z.string())
                  .meta({
                    description:
                      'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
                  }),
              }),
            )
            .meta({
              description:
                "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
            }),
          dateCreated: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the filter was created.', readOnly: true }),
          dateUpdated: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the filter was last changed.', readOnly: true }),
          legacyFilter: z
            .string()
            .nullable()
            .meta({
              description:
                'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
              readOnly: true,
            }),
          name: z
            .string()
            .max(256)
            .nullable()
            .meta({ description: 'A human-readable label for the filter.' })
            .exactOptional(),
          active: z
            .boolean()
            .meta({
              description:
                'Whether the filter drops matching data. An inactive filter is kept but ignored.',
            })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFilters: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        id: z.string().meta({ description: 'The ID of the filter.', readOnly: true }),
        dataType: z
          .enum(['all', 'error', 'log', 'metric', 'span'])
          .meta({
            description:
              'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
          }),
        conditions: z
          .array(
            z.object({
              type: z
                .enum([
                  'error_type',
                  'error_message',
                  'log_message',
                  'metric_name',
                  'release',
                  'environment',
                  'ip_address',
                  'geo_country_code',
                ])
                .meta({
                  description:
                    'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
                }),
              operator: z
                .enum([
                  'glob',
                  'equals',
                  'starts_with',
                  'contains',
                  'ends_with',
                  'does_not_start_with',
                  'does_not_contain',
                  'does_not_end_with',
                  'cidr',
                  'not_cidr',
                  'gt',
                  'gte',
                  'lt',
                  'lte',
                ])
                .meta({
                  description:
                    'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                })
                .exactOptional(),
              value: z
                .array(z.string())
                .meta({
                  description:
                    'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
                }),
            }),
          )
          .meta({
            description:
              "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the filter was created.', readOnly: true }),
        dateUpdated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the filter was last changed.', readOnly: true }),
        legacyFilter: z
          .string()
          .nullable()
          .meta({
            description:
              'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
            readOnly: true,
          }),
        name: z
          .string()
          .max(256)
          .nullable()
          .meta({ description: 'A human-readable label for the filter.' })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description:
              'Whether the filter drops matching data. An inactive filter is kept but ignored.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.string().meta({ description: 'The ID of the filter.', readOnly: true }),
        dataType: z
          .enum(['all', 'error', 'log', 'metric', 'span'])
          .meta({
            description:
              'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
          }),
        conditions: z
          .array(
            z.object({
              type: z
                .enum([
                  'error_type',
                  'error_message',
                  'log_message',
                  'metric_name',
                  'release',
                  'environment',
                  'ip_address',
                  'geo_country_code',
                ])
                .meta({
                  description:
                    'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
                }),
              operator: z
                .enum([
                  'glob',
                  'equals',
                  'starts_with',
                  'contains',
                  'ends_with',
                  'does_not_start_with',
                  'does_not_contain',
                  'does_not_end_with',
                  'cidr',
                  'not_cidr',
                  'gt',
                  'gte',
                  'lt',
                  'lte',
                ])
                .meta({
                  description:
                    'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                })
                .exactOptional(),
              value: z
                .array(z.string())
                .meta({
                  description:
                    'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
                }),
            }),
          )
          .meta({
            description:
              "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the filter was created.', readOnly: true }),
        dateUpdated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the filter was last changed.', readOnly: true }),
        legacyFilter: z
          .string()
          .nullable()
          .meta({
            description:
              'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
            readOnly: true,
          }),
        name: z
          .string()
          .max(256)
          .nullable()
          .meta({ description: 'A human-readable label for the filter.' })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description:
              'Whether the filter drops matching data. An inactive filter is kept but ignored.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        filter_id: z.string(),
      }),
    )
    .output(
      z.object({
        id: z.string().meta({ description: 'The ID of the filter.', readOnly: true }),
        dataType: z
          .enum(['all', 'error', 'log', 'metric', 'span'])
          .meta({
            description:
              'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
          }),
        conditions: z
          .array(
            z.object({
              type: z
                .enum([
                  'error_type',
                  'error_message',
                  'log_message',
                  'metric_name',
                  'release',
                  'environment',
                  'ip_address',
                  'geo_country_code',
                ])
                .meta({
                  description:
                    'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
                }),
              operator: z
                .enum([
                  'glob',
                  'equals',
                  'starts_with',
                  'contains',
                  'ends_with',
                  'does_not_start_with',
                  'does_not_contain',
                  'does_not_end_with',
                  'cidr',
                  'not_cidr',
                  'gt',
                  'gte',
                  'lt',
                  'lte',
                ])
                .meta({
                  description:
                    'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                })
                .exactOptional(),
              value: z
                .array(z.string())
                .meta({
                  description:
                    'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
                }),
            }),
          )
          .meta({
            description:
              "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the filter was created.', readOnly: true }),
        dateUpdated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the filter was last changed.', readOnly: true }),
        legacyFilter: z
          .string()
          .nullable()
          .meta({
            description:
              'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
            readOnly: true,
          }),
        name: z
          .string()
          .max(256)
          .nullable()
          .meta({ description: 'A human-readable label for the filter.' })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description:
              'Whether the filter drops matching data. An inactive filter is kept but ignored.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        filter_id: z.string(),
        id: z.string().meta({ description: 'The ID of the filter.', readOnly: true }),
        dataType: z
          .enum(['all', 'error', 'log', 'metric', 'span'])
          .meta({
            description:
              'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
          }),
        conditions: z
          .array(
            z.object({
              type: z
                .enum([
                  'error_type',
                  'error_message',
                  'log_message',
                  'metric_name',
                  'release',
                  'environment',
                  'ip_address',
                  'geo_country_code',
                ])
                .meta({
                  description:
                    'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
                }),
              operator: z
                .enum([
                  'glob',
                  'equals',
                  'starts_with',
                  'contains',
                  'ends_with',
                  'does_not_start_with',
                  'does_not_contain',
                  'does_not_end_with',
                  'cidr',
                  'not_cidr',
                  'gt',
                  'gte',
                  'lt',
                  'lte',
                ])
                .meta({
                  description:
                    'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                })
                .exactOptional(),
              value: z
                .array(z.string())
                .meta({
                  description:
                    'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
                }),
            }),
          )
          .meta({
            description:
              "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the filter was created.', readOnly: true }),
        dateUpdated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the filter was last changed.', readOnly: true }),
        legacyFilter: z
          .string()
          .nullable()
          .meta({
            description:
              'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
            readOnly: true,
          }),
        name: z
          .string()
          .max(256)
          .nullable()
          .meta({ description: 'A human-readable label for the filter.' })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description:
              'Whether the filter drops matching data. An inactive filter is kept but ignored.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.string().meta({ description: 'The ID of the filter.', readOnly: true }),
        dataType: z
          .enum(['all', 'error', 'log', 'metric', 'span'])
          .meta({
            description:
              'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
          }),
        conditions: z
          .array(
            z.object({
              type: z
                .enum([
                  'error_type',
                  'error_message',
                  'log_message',
                  'metric_name',
                  'release',
                  'environment',
                  'ip_address',
                  'geo_country_code',
                ])
                .meta({
                  description:
                    'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
                }),
              operator: z
                .enum([
                  'glob',
                  'equals',
                  'starts_with',
                  'contains',
                  'ends_with',
                  'does_not_start_with',
                  'does_not_contain',
                  'does_not_end_with',
                  'cidr',
                  'not_cidr',
                  'gt',
                  'gte',
                  'lt',
                  'lte',
                ])
                .meta({
                  description:
                    'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                })
                .exactOptional(),
              value: z
                .array(z.string())
                .meta({
                  description:
                    'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
                }),
            }),
          )
          .meta({
            description:
              "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the filter was created.', readOnly: true }),
        dateUpdated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the filter was last changed.', readOnly: true }),
        legacyFilter: z
          .string()
          .nullable()
          .meta({
            description:
              'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
            readOnly: true,
          }),
        name: z
          .string()
          .max(256)
          .nullable()
          .meta({ description: 'A human-readable label for the filter.' })
          .exactOptional(),
        active: z
          .boolean()
          .meta({
            description:
              'Whether the filter drops matching data. An inactive filter is kept but ignored.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        filter_id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironments: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        visibility: z.enum(['all', 'hidden', 'visible']).default('visible').exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z
            .string()
            .regex(/^[0-9]+$/)
            .meta({ description: 'ID of the environment' }),
          name: z.string().meta({ description: 'Name of the environment' }),
          isHidden: z
            .boolean()
            .meta({ description: 'Whether the environment is hidden in the project' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironments: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        environmentNames: z
          .array(z.string())
          .max(1000)
          .meta({ description: 'List of environment names to update. Maximum 1000.' }),
        isHidden: z
          .boolean()
          .meta({
            description: 'Specify `true` to hide or `false` to show the specified environments.',
          }),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z
            .string()
            .regex(/^[0-9]+$/)
            .meta({ description: 'ID of the environment' }),
          name: z.string().meta({ description: 'Name of the environment' }),
          isHidden: z
            .boolean()
            .meta({ description: 'Whether the environment is hidden in the project' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironment: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        environment: z.string(),
      }),
    )
    .output(
      z.object({
        id: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({ description: 'ID of the environment' }),
        name: z.string().meta({ description: 'Name of the environment' }),
        isHidden: z
          .boolean()
          .meta({ description: 'Whether the environment is hidden in the project' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironment: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        environment: z.string(),
        isHidden: z
          .boolean()
          .meta({
            description:
              'Specify `true` to make the environment visible or `false` to make the environment hidden.',
          }),
      }),
    )
    .output(
      z.object({
        id: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({ description: 'ID of the environment' }),
        name: z.string().meta({ description: 'Name of the environment' }),
        isHidden: z
          .boolean()
          .meta({ description: 'Whether the environment is hidden in the project' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEvents: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        statsPeriod: z.string().exactOptional(),
        statsPeriodStart: z.string().exactOptional(),
        statsPeriodEnd: z.string().exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        cursor: z.string().min(1).exactOptional(),
        full: z.boolean().default(false).exactOptional(),
        sample: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z
            .string()
            .regex(/^[0-9a-f]{32}$/)
            .meta({ description: 'ID of the event' }),
          'event.type': z
            .string()
            .meta({ description: 'Event type, such as error, default or transaction' }),
          groupID: z
            .string()
            .regex(/^[0-9]+$/)
            .nullable()
            .meta({ description: 'ID of the issue the event belongs to' }),
          eventID: z
            .string()
            .regex(/^[0-9a-f]{32}$/)
            .meta({ description: 'ID of the event' }),
          projectID: z
            .string()
            .regex(/^[0-9]+$/)
            .meta({ description: 'ID of the project the event belongs to' }),
          message: z.string().meta({ description: 'Event message' }),
          title: z.string().meta({ description: 'Event title' }),
          location: z
            .string()
            .nullable()
            .meta({ description: 'Source location of the event, such as a file and line' }),
          culprit: z
            .string()
            .nullable()
            .meta({ description: 'Function or module that caused the event' }),
          user: z
            .object({
              id: z
                .string()
                .nullable()
                .meta({ description: 'ID the SDK sent for the user' })
                .exactOptional(),
              email: z
                .string()
                .nullable()
                .meta({ description: 'Email address of the user' })
                .exactOptional(),
              username: z
                .string()
                .nullable()
                .meta({ description: 'Username of the user' })
                .exactOptional(),
              ip_address: z
                .string()
                .nullable()
                .meta({ description: 'IP address of the user' })
                .exactOptional(),
              name: z.string().nullable().meta({ description: 'Name of the user' }).exactOptional(),
              geo: z
                .record(z.string(), z.string())
                .nullable()
                .meta({
                  description:
                    'Location of the user, with keys such as country_code, city and region',
                })
                .exactOptional(),
              data: z
                .record(z.string(), z.any())
                .nullable()
                .meta({ description: 'Extra data the SDK sent about the user' })
                .exactOptional(),
            })
            .nullable()
            .meta({ description: 'User context of the event' }),
          tags: z
            .array(
              z.object({
                query: z
                  .string()
                  .meta({
                    description:
                      'Search query that matches this tag\'s user, such as user.email:"user@example.com". Only set for user tags',
                  })
                  .exactOptional(),
                key: z.string().meta({ description: 'Tag key' }),
                value: z.string().meta({ description: 'Tag value' }),
              }),
            )
            .meta({ description: 'Tags attached to the event' }),
          platform: z
            .string()
            .nullable()
            .meta({ description: 'Platform of the event, such as python or javascript' }),
          dateCreated: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the event occurred (ISO 8601)' }),
          crashFile: z
            .string()
            .nullable()
            .meta({ description: 'Crash report attachment of the event, if any' }),
          metadata: z
            .object({
              title: z
                .string()
                .meta({ description: 'Title of default and issue platform events' })
                .exactOptional(),
              value: z
                .string()
                .meta({ description: 'Exception value, or the subtitle of an issue' })
                .exactOptional(),
              type: z
                .string()
                .meta({ description: 'Exception type of error events' })
                .exactOptional(),
              synthetic: z
                .boolean()
                .meta({
                  description:
                    'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
                })
                .exactOptional(),
              filename: z
                .string()
                .meta({ description: 'File of the frame where the error happened' })
                .exactOptional(),
              function: z
                .string()
                .meta({ description: 'Function of the frame where the error happened' })
                .exactOptional(),
              message: z
                .string()
                .meta({ description: 'Message of default, security and feedback events' })
                .exactOptional(),
              uri: z
                .string()
                .meta({ description: 'URI that a CSP report blocked' })
                .exactOptional(),
              directive: z
                .string()
                .meta({ description: 'CSP directive that was violated' })
                .exactOptional(),
              origin: z
                .string()
                .meta({ description: 'Host name of HPKP, Expect-CT and Expect-Staple reports' })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'Name of the person who sent user feedback' })
                .exactOptional(),
              contact_email: z
                .string()
                .meta({ description: 'Email of the person who sent user feedback' })
                .exactOptional(),
              source: z
                .string()
                .meta({ description: 'Where user feedback came from, such as a widget' })
                .exactOptional(),
              in_app_frame_mix: z
                .string()
                .meta({
                  description: 'Whether the stacktrace has in-app frames, system frames or both',
                })
                .exactOptional(),
              stripped_crash: z
                .boolean()
                .meta({
                  description:
                    'Whether a crash report was dropped because the issue already stores the most allowed',
                })
                .exactOptional(),
              sdk: z
                .object({
                  name: z.string().meta({ description: 'Name of the SDK, or unknown' }),
                  name_normalized: z
                    .string()
                    .meta({ description: 'Name of the SDK, normalized for grouping' }),
                })
                .meta({ description: "SDK of the issue's first event" })
                .exactOptional(),
              severity: z
                .number()
                .meta({ description: "Severity score of the issue's first event" })
                .exactOptional(),
              severity_reason: z
                .string()
                .meta({ description: 'Why the severity score is what it is' })
                .exactOptional(),
              initial_priority: z
                .int()
                .meta({ description: 'Priority the issue was created with' })
                .exactOptional(),
            })
            .meta({ description: 'Event metadata' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        event_id: z.string().regex(/^[0-9a-f]{32}$/),
        environment: z.array(z.string()).exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        statsPeriod: z.string().exactOptional(),
        statsPeriodStart: z.string().exactOptional(),
        statsPeriodEnd: z.string().exactOptional(),
        collapse: z.array(z.literal('adjacentEvents')).exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .string()
          .regex(/^[0-9a-f]{32}$/)
          .meta({ description: 'ID of the event' }),
        groupID: z
          .string()
          .regex(/^[0-9]+$/)
          .nullable()
          .meta({ description: 'ID of the issue the event belongs to' }),
        eventID: z
          .string()
          .regex(/^[0-9a-f]{32}$/)
          .meta({ description: 'ID of the event' }),
        projectID: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({ description: 'ID of the project the event belongs to' }),
        message: z.string().nullable().meta({ description: 'Event message' }),
        title: z.string().meta({ description: 'Event title' }),
        location: z
          .string()
          .nullable()
          .meta({ description: 'Source location of the event, such as a file and line' }),
        platform: z
          .string()
          .nullable()
          .meta({ description: 'Platform of the event, such as python or javascript' }),
        dateReceived: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'When Sentry received the event (ISO 8601)' }),
        size: z.int().nullable().meta({ description: 'Size of the event payload in bytes' }),
        entries: z
          .array(z.any())
          .meta({
            description:
              'Event interfaces, such as exception, breadcrumbs and request, each with a type and data',
          }),
        dist: z
          .string()
          .nullable()
          .meta({ description: 'Distribution of the release the event was sent with' }),
        packages: z
          .record(z.string(), z.string().nullable())
          .meta({
            description:
              'Modules loaded when the event occurred, keyed by module name with their versions',
          }),
        type: z
          .enum([
            'default',
            'error',
            'csp',
            'nel',
            'hpkp',
            'expectct',
            'expectstaple',
            'transaction',
            'generic',
            'feedback',
          ])
          .meta({ description: 'Event type, such as error, default or transaction' }),
        metadata: z
          .object({
            title: z
              .string()
              .meta({ description: 'Title of default and issue platform events' })
              .exactOptional(),
            value: z
              .string()
              .meta({ description: 'Exception value, or the subtitle of an issue' })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'Exception type of error events' })
              .exactOptional(),
            synthetic: z
              .boolean()
              .meta({
                description:
                  'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
              })
              .exactOptional(),
            filename: z
              .string()
              .meta({ description: 'File of the frame where the error happened' })
              .exactOptional(),
            function: z
              .string()
              .meta({ description: 'Function of the frame where the error happened' })
              .exactOptional(),
            message: z
              .string()
              .meta({ description: 'Message of default, security and feedback events' })
              .exactOptional(),
            uri: z.string().meta({ description: 'URI that a CSP report blocked' }).exactOptional(),
            directive: z
              .string()
              .meta({ description: 'CSP directive that was violated' })
              .exactOptional(),
            origin: z
              .string()
              .meta({ description: 'Host name of HPKP, Expect-CT and Expect-Staple reports' })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Name of the person who sent user feedback' })
              .exactOptional(),
            contact_email: z
              .string()
              .meta({ description: 'Email of the person who sent user feedback' })
              .exactOptional(),
            source: z
              .string()
              .meta({ description: 'Where user feedback came from, such as a widget' })
              .exactOptional(),
            in_app_frame_mix: z
              .string()
              .meta({
                description: 'Whether the stacktrace has in-app frames, system frames or both',
              })
              .exactOptional(),
            stripped_crash: z
              .boolean()
              .meta({
                description:
                  'Whether a crash report was dropped because the issue already stores the most allowed',
              })
              .exactOptional(),
            sdk: z
              .object({
                name: z.string().meta({ description: 'Name of the SDK, or unknown' }),
                name_normalized: z
                  .string()
                  .meta({ description: 'Name of the SDK, normalized for grouping' }),
              })
              .meta({ description: "SDK of the issue's first event" })
              .exactOptional(),
            severity: z
              .number()
              .meta({ description: "Severity score of the issue's first event" })
              .exactOptional(),
            severity_reason: z
              .string()
              .meta({ description: 'Why the severity score is what it is' })
              .exactOptional(),
            initial_priority: z
              .int()
              .meta({ description: 'Priority the issue was created with' })
              .exactOptional(),
          })
          .meta({ description: 'Event metadata' }),
        occurrence: z
          .union([
            z
              .object({
                id: z.string().meta({ description: 'ID of the occurrence' }),
                projectId: z.int().meta({ description: 'ID of the project' }),
                eventId: z
                  .string()
                  .meta({ description: 'ID of the event the occurrence belongs to' }),
                fingerprint: z
                  .array(z.string())
                  .meta({ description: 'Fingerprint that groups the occurrence into an issue' }),
                issueTitle: z.string().meta({ description: 'Title of the issue' }),
                subtitle: z.string().meta({ description: 'Subtitle of the issue' }),
                resourceId: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'ID of the resource the occurrence is about, such as a monitor. Null when not set',
                  }),
                evidenceDisplay: z
                  .array(
                    z.object({
                      name: z.string().meta({ description: 'Name of the evidence' }),
                      value: z.string().meta({ description: 'Value of the evidence' }),
                      important: z
                        .boolean()
                        .meta({
                          description:
                            'Whether to show the evidence first. At most one evidence of an occurrence is important',
                        }),
                    }),
                  )
                  .meta({ description: 'Evidence to show on the issue' }),
                detectionTime: z
                  .number()
                  .meta({
                    description: 'When the problem was detected, as a Unix timestamp in seconds',
                  }),
                level: z
                  .string()
                  .nullable()
                  .meta({ description: 'Level of the occurrence, such as error or warning' }),
                culprit: z.string().nullable().meta({ description: 'Culprit of the occurrence' }),
                assignee: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'Actor the issue is assigned to, such as user:1 or team:1',
                  }),
                priority: z
                  .int()
                  .nullable()
                  .meta({
                    description: 'Initial priority of the issue: 25 low, 50 medium or 75 high',
                  }),
                type: z
                  .literal(8001)
                  .meta({ description: 'Group type ID of metric issues, always 8001' }),
                evidenceData: z
                  .object({
                    detectorId: z
                      .int()
                      .meta({ description: 'ID of the detector that created the occurrence' }),
                    alertId: z
                      .int()
                      .nullable()
                      .meta({
                        description:
                          "ID of the metric alert rule the detector replaces. Null when there's none",
                      }),
                    value: z
                      .union([
                        z.number(),
                        z.object({
                          value: z
                            .number()
                            .meta({
                              description: 'Metric value the anomaly detection model scored',
                            }),
                          sourceId: z
                            .string()
                            .meta({ description: 'ID of the data source that produced the value' }),
                          subscriptionId: z
                            .string()
                            .meta({
                              description: 'ID of the query subscription that produced the value',
                            }),
                          timestamp: z
                            .string()
                            .meta({ description: 'When the value was measured' }),
                        }),
                        z.literal(null).nullable(),
                      ])
                      .meta({
                        description:
                          'Metric value that triggered the detector, or the anomaly detection result for dynamic detectors',
                      }),
                    dataPacketSourceId: z
                      .string()
                      .meta({ description: 'ID of the query subscription that sent the data' }),
                    conditions: z
                      .array(
                        z.object({
                          id: z.int().meta({ description: 'ID of the detector condition' }),
                          type: z
                            .string()
                            .meta({
                              description:
                                'Type of the condition, such as gt, lt or anomaly_detection',
                            }),
                          comparison: z
                            .union([
                              z.number(),
                              z.object({
                                sensitivity: z
                                  .enum(['low', 'medium', 'high'])
                                  .meta({ description: 'How sensitive the anomaly detection is' }),
                                seasonality: z
                                  .enum([
                                    'auto',
                                    'hourly',
                                    'daily',
                                    'weekly',
                                    'hourly_daily',
                                    'hourly_weekly',
                                    'hourly_daily_weekly',
                                    'daily_weekly',
                                  ])
                                  .meta({
                                    description: 'Seasonality the anomaly detection model uses',
                                  }),
                                thresholdType: z
                                  .union([z.literal(0), z.literal(1), z.literal(2)])
                                  .meta({
                                    description:
                                      'Direction of anomalies to detect: 0 above, 1 below, 2 above and below',
                                  }),
                              }),
                            ])
                            .meta({
                              description:
                                'Threshold the value is compared with, or the anomaly detection settings for an anomaly_detection condition',
                            }),
                          conditionResult: z
                            .int()
                            .meta({
                              description:
                                'Priority the detector reports when the condition matches: 0 ok, 25 low, 50 medium or 75 high',
                            }),
                        }),
                      )
                      .meta({ description: 'Conditions of the detector' }),
                    config: z
                      .object({
                        detectionType: z
                          .enum(['static', 'percent', 'dynamic'])
                          .meta({
                            description:
                              'How the detector evaluates the metric: static thresholds, percent change or dynamic anomaly detection',
                          }),
                        comparisonDelta: z
                          .int()
                          .nullable()
                          .meta({
                            description:
                              'Time window in seconds that a percent change detector compares with',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Configuration of the detector' }),
                    dataSources: z
                      .array(
                        z.object({
                          id: z.string().meta({ description: 'ID of the data source' }),
                          organizationId: z
                            .string()
                            .meta({ description: 'ID of the organization' }),
                          type: z
                            .string()
                            .meta({
                              description:
                                'Type of the data source, such as snuba_query_subscription',
                            }),
                          sourceId: z
                            .string()
                            .meta({
                              description:
                                'ID of the source object, such as the query subscription',
                            }),
                          queryObj: z
                            .object({
                              id: z.string().meta({ description: 'ID of the query subscription' }),
                              status: z
                                .int()
                                .meta({
                                  description:
                                    'Status of the subscription: 0 active, 1 creating, 2 updating, 3 deleting or 4 disabled',
                                }),
                              subscription: z
                                .string()
                                .nullable()
                                .meta({
                                  description:
                                    "ID of the subscription in Snuba. Null while it's being created",
                                }),
                              snubaQuery: z
                                .object({
                                  id: z.string().meta({ description: 'ID of the query' }),
                                  dataset: z
                                    .string()
                                    .meta({
                                      description:
                                        'Dataset the query runs on, such as events or events_analytics_platform',
                                    }),
                                  query: z
                                    .string()
                                    .meta({ description: 'Search query that filters the data' }),
                                  aggregate: z
                                    .string()
                                    .meta({
                                      description:
                                        'Aggregate function the query computes, such as count()',
                                    }),
                                  timeWindow: z
                                    .int()
                                    .meta({ description: 'Time window of the query in seconds' }),
                                  environment: z
                                    .string()
                                    .nullable()
                                    .meta({
                                      description:
                                        'Environment the query is limited to. Null for all environments',
                                    }),
                                  eventTypes: z
                                    .array(z.string())
                                    .meta({
                                      description:
                                        'Event types the query includes, such as error or transaction',
                                    }),
                                  extrapolationMode: z
                                    .string()
                                    .nullable()
                                    .meta({
                                      description:
                                        'How sampled data is extrapolated, unknown, none, client_and_server_weighted or server_weighted. Null when not set',
                                    }),
                                })
                                .meta({ description: 'Query the subscription runs' }),
                            })
                            .meta({ description: 'Query subscription the data source reads' }),
                        }),
                      )
                      .meta({ description: 'Data sources of the detector' }),
                  })
                  .meta({ description: 'Detector and query that created the occurrence' }),
              })
              .meta({
                description:
                  'A metric issue occurrence. `evidenceData` describes the detector and query that fired.',
              }),
            z
              .object({
                id: z.string().meta({ description: 'ID of the occurrence' }),
                projectId: z.int().meta({ description: 'ID of the project' }),
                eventId: z
                  .string()
                  .meta({ description: 'ID of the event the occurrence belongs to' }),
                fingerprint: z
                  .array(z.string())
                  .meta({ description: 'Fingerprint that groups the occurrence into an issue' }),
                issueTitle: z.string().meta({ description: 'Title of the issue' }),
                subtitle: z.string().meta({ description: 'Subtitle of the issue' }),
                resourceId: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'ID of the resource the occurrence is about, such as a monitor. Null when not set',
                  }),
                evidenceDisplay: z
                  .array(
                    z.object({
                      name: z.string().meta({ description: 'Name of the evidence' }),
                      value: z.string().meta({ description: 'Value of the evidence' }),
                      important: z
                        .boolean()
                        .meta({
                          description:
                            'Whether to show the evidence first. At most one evidence of an occurrence is important',
                        }),
                    }),
                  )
                  .meta({ description: 'Evidence to show on the issue' }),
                detectionTime: z
                  .number()
                  .meta({
                    description: 'When the problem was detected, as a Unix timestamp in seconds',
                  }),
                level: z
                  .string()
                  .nullable()
                  .meta({ description: 'Level of the occurrence, such as error or warning' }),
                culprit: z.string().nullable().meta({ description: 'Culprit of the occurrence' }),
                assignee: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'Actor the issue is assigned to, such as user:1 or team:1',
                  }),
                priority: z
                  .int()
                  .nullable()
                  .meta({
                    description: 'Initial priority of the issue: 25 low, 50 medium or 75 high',
                  }),
                type: z.int().meta({ description: 'Group type ID of the occurrence' }),
                evidenceData: z
                  .record(z.string(), z.any())
                  .meta({
                    description: 'Data of the occurrence. Its keys depend on the group type',
                  }),
              })
              .meta({
                description: 'An issue occurrence of any type. `evidenceData` keys are camelCase.',
              }),
            z.literal(null).nullable(),
          ])
          .meta({
            description:
              'Issue occurrence data for events in non-error issues, such as performance issues. Null otherwise',
          }),
        _meta: z
          .record(z.string(), z.any())
          .meta({
            description:
              "Metadata about changes Sentry made to the event's fields, such as data scrubbing or trimming",
          }),
        user: z
          .object({
            id: z
              .string()
              .nullable()
              .meta({ description: 'ID the SDK sent for the user' })
              .exactOptional(),
            email: z
              .string()
              .nullable()
              .meta({ description: 'Email address of the user' })
              .exactOptional(),
            username: z
              .string()
              .nullable()
              .meta({ description: 'Username of the user' })
              .exactOptional(),
            ip_address: z
              .string()
              .nullable()
              .meta({ description: 'IP address of the user' })
              .exactOptional(),
            name: z.string().nullable().meta({ description: 'Name of the user' }).exactOptional(),
            geo: z
              .record(z.string(), z.string())
              .nullable()
              .meta({
                description:
                  'Location of the user, with keys such as country_code, city and region',
              })
              .exactOptional(),
            data: z
              .record(z.string(), z.any())
              .nullable()
              .meta({ description: 'Extra data the SDK sent about the user' })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'User context of the event' }),
        tags: z
          .array(
            z.object({
              query: z
                .string()
                .meta({
                  description:
                    'Search query that matches this tag\'s user, such as user.email:"user@example.com". Only set for user tags',
                })
                .exactOptional(),
              key: z.string().meta({ description: 'Tag key' }),
              value: z.string().meta({ description: 'Tag value' }),
            }),
          )
          .meta({ description: 'Tags attached to the event' }),
        contexts: z
          .record(
            z.string(),
            z.union([
              z
                .looseObject({
                  app_build: z
                    .string()
                    .nullable()
                    .meta({ description: 'Internal build ID as it appears on the platform.' })
                    .exactOptional(),
                  app_identifier: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Version-independent application identifier, often a dotted bundle ID.',
                    })
                    .exactOptional(),
                  app_memory: z
                    .union([
                      z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.uint64().min(0n)),
                      z.string(),
                      z.literal(null).nullable(),
                    ])
                    .meta({ description: 'Amount of memory used by the application in bytes.' })
                    .exactOptional(),
                  app_name: z
                    .string()
                    .nullable()
                    .meta({ description: 'Application name as it appears on the platform.' })
                    .exactOptional(),
                  app_start_time: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Start time of the app.\n\n Formatted UTC timestamp when the user started the application.',
                    })
                    .exactOptional(),
                  app_version: z
                    .string()
                    .nullable()
                    .meta({ description: 'Application version as it appears on the platform.' })
                    .exactOptional(),
                  build_type: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'String identifying the kind of build. For example, `testflight`.',
                    })
                    .exactOptional(),
                  device_app_hash: z
                    .string()
                    .nullable()
                    .meta({ description: 'Application-specific device identifier.' })
                    .exactOptional(),
                  in_foreground: z
                    .boolean()
                    .nullable()
                    .meta({
                      description:
                        "A flag indicating whether the app is in foreground or not. An app is in foreground when it's visible to the user.",
                    })
                    .exactOptional(),
                  view_names: z
                    .array(z.string().nullable())
                    .nullable()
                    .meta({ description: 'The names of the currently visible views.' })
                    .exactOptional(),
                  type: z.literal('app').meta({ description: 'Type of the context' }),
                })
                .meta({
                  description:
                    'Application information.\n\n App context describes the application. As opposed to the runtime, this is the actual\n application that was running and carries metadata about the current session.',
                }),
              z
                .looseObject({
                  name: z
                    .string()
                    .nullable()
                    .meta({ description: 'Display name of the browser application.' })
                    .exactOptional(),
                  version: z
                    .string()
                    .nullable()
                    .meta({ description: 'Version string of the browser.' })
                    .exactOptional(),
                  type: z.literal('browser').meta({ description: 'Type of the context' }),
                })
                .meta({ description: 'Web browser information.' }),
              z.looseObject({
                type: z.literal('default').meta({ description: 'Type of the context' }),
              }),
              z
                .looseObject({
                  arch: z
                    .string()
                    .nullable()
                    .meta({ description: 'Native cpu architecture of the device.' })
                    .exactOptional(),
                  battery_level: z
                    .union([z.number(), z.string(), z.literal(null).nullable()])
                    .meta({
                      description:
                        'Current battery level in %.\n\n If the device has a battery, this can be a floating point value defining the battery level\n (in the range 0-100).',
                    })
                    .exactOptional(),
                  battery_status: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        "Status of the device's battery.\n\n For example, `Unknown`, `Charging`, `Discharging`, `NotCharging`, `Full`.",
                    })
                    .exactOptional(),
                  boot_time: z
                    .string()
                    .nullable()
                    .meta({ description: 'Indicator when the device was booted.' })
                    .exactOptional(),
                  brand: z
                    .string()
                    .nullable()
                    .meta({ description: 'Brand of the device.' })
                    .exactOptional(),
                  charging: z
                    .boolean()
                    .nullable()
                    .meta({ description: 'Whether the device was charging or not.' })
                    .exactOptional(),
                  cpu_description: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'CPU description.\n\n For example, Intel(R) Core(TM)2 Quad CPU Q6600 @ 2.40GHz.',
                    })
                    .exactOptional(),
                  device_type: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Kind of device the application is running on.\n\n For example, `Unknown`, `Handheld`, `Console`, `Desktop`.',
                    })
                    .exactOptional(),
                  device_unique_identifier: z
                    .string()
                    .nullable()
                    .meta({ description: 'Unique device identifier.' })
                    .exactOptional(),
                  external_free_storage: z
                    .union([
                      z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.uint64().min(0n)),
                      z.string(),
                      z.literal(null).nullable(),
                    ])
                    .meta({
                      description:
                        'Free size of the attached external storage in bytes (eg: android SDK card).',
                    })
                    .exactOptional(),
                  external_storage_size: z
                    .union([
                      z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.uint64().min(0n)),
                      z.string(),
                      z.literal(null).nullable(),
                    ])
                    .meta({
                      description:
                        'Total size of the attached external storage in bytes (eg: android SDK card).',
                    })
                    .exactOptional(),
                  family: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Family of the device model.\n\n This is usually the common part of model names across generations. For instance, `iPhone`\n would be a reasonable family, so would be `Samsung Galaxy`.',
                    })
                    .exactOptional(),
                  free_memory: z
                    .union([
                      z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.uint64().min(0n)),
                      z.string(),
                      z.literal(null).nullable(),
                    ])
                    .meta({ description: 'How much memory is still available in bytes.' })
                    .exactOptional(),
                  free_storage: z
                    .union([
                      z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.uint64().min(0n)),
                      z.string(),
                      z.literal(null).nullable(),
                    ])
                    .meta({ description: 'How much storage is free in bytes.' })
                    .exactOptional(),
                  locale: z
                    .string()
                    .nullable()
                    .meta({ description: 'ISO 639-1 code of the locale the device is set to.' })
                    .exactOptional(),
                  low_memory: z
                    .boolean()
                    .nullable()
                    .meta({ description: 'Whether the device was low on memory.' })
                    .exactOptional(),
                  manufacturer: z
                    .string()
                    .nullable()
                    .meta({ description: 'Manufacturer of the device.' })
                    .exactOptional(),
                  memory_size: z
                    .union([
                      z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.uint64().min(0n)),
                      z.string(),
                      z.literal(null).nullable(),
                    ])
                    .meta({ description: 'Total memory available in bytes.' })
                    .exactOptional(),
                  model: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Device model.\n\n This, for example, can be `Samsung Galaxy S3`.',
                    })
                    .exactOptional(),
                  model_id: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Device model (internal identifier).\n\n An internal hardware revision to identify the device exactly.',
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .nullable()
                    .meta({ description: 'Name of the device.' })
                    .exactOptional(),
                  online: z
                    .boolean()
                    .nullable()
                    .meta({ description: 'Whether the device was online or not.' })
                    .exactOptional(),
                  orientation: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Current screen orientation.\n\n This can be a string `portrait` or `landscape` to define the orientation of a device.',
                    })
                    .exactOptional(),
                  processor_count: z
                    .union([
                      z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.uint64().min(0n)),
                      z.string(),
                      z.literal(null).nullable(),
                    ])
                    .meta({ description: 'Number of "logical processors".\n\n For example, 8.' })
                    .exactOptional(),
                  processor_frequency: z
                    .union([
                      z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.uint64().min(0n)),
                      z.string(),
                      z.literal(null).nullable(),
                    ])
                    .meta({
                      description:
                        'Processor frequency in MHz.\n\n Note that the actual CPU frequency might vary depending on current load and\n power conditions, especially on low-powered devices like phones and laptops.',
                    })
                    .exactOptional(),
                  screen_density: z
                    .union([z.number(), z.string(), z.literal(null).nullable()])
                    .meta({ description: 'Device screen density.' })
                    .exactOptional(),
                  screen_dpi: z
                    .union([
                      z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.uint64().min(0n)),
                      z.string(),
                      z.literal(null).nullable(),
                    ])
                    .meta({ description: 'Screen density as dots-per-inch.' })
                    .exactOptional(),
                  screen_height_pixels: z
                    .union([
                      z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.uint64().min(0n)),
                      z.string(),
                      z.literal(null).nullable(),
                    ])
                    .meta({ description: 'Height of the screen in pixels.' })
                    .exactOptional(),
                  screen_resolution: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Device screen resolution.\n\n (e.g.: 800x600, 3040x1444)',
                    })
                    .exactOptional(),
                  screen_width_pixels: z
                    .union([
                      z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.uint64().min(0n)),
                      z.string(),
                      z.literal(null).nullable(),
                    ])
                    .meta({ description: 'Width of the screen in pixels.' })
                    .exactOptional(),
                  simulator: z
                    .boolean()
                    .nullable()
                    .meta({ description: 'Simulator/prod indicator.' })
                    .exactOptional(),
                  storage_size: z
                    .union([
                      z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.uint64().min(0n)),
                      z.string(),
                      z.literal(null).nullable(),
                    ])
                    .meta({ description: 'Total storage size of the device in bytes.' })
                    .exactOptional(),
                  supports_accelerometer: z
                    .boolean()
                    .nullable()
                    .meta({ description: 'Whether the accelerometer is available on the device.' })
                    .exactOptional(),
                  supports_audio: z
                    .boolean()
                    .nullable()
                    .meta({ description: 'Whether audio is available on the device.' })
                    .exactOptional(),
                  supports_gyroscope: z
                    .boolean()
                    .nullable()
                    .meta({ description: 'Whether the gyroscope is available on the device.' })
                    .exactOptional(),
                  supports_location_service: z
                    .boolean()
                    .nullable()
                    .meta({ description: 'Whether location support is available on the device.' })
                    .exactOptional(),
                  supports_vibration: z
                    .boolean()
                    .nullable()
                    .meta({ description: 'Whether vibration is available on the device.' })
                    .exactOptional(),
                  timezone: z
                    .string()
                    .nullable()
                    .meta({ description: 'Timezone of the device.' })
                    .exactOptional(),
                  usable_memory: z
                    .union([
                      z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.uint64().min(0n)),
                      z.string(),
                      z.literal(null).nullable(),
                    ])
                    .meta({ description: 'How much memory is usable for the app in bytes.' })
                    .exactOptional(),
                  uuid: z
                    .uuid()
                    .nullable()
                    .meta({ description: 'UUID of the device.' })
                    .exactOptional(),
                  type: z.literal('device').meta({ description: 'Type of the context' }),
                })
                .meta({
                  description:
                    'Device information.\n\n Device context describes the device that caused the event. This is most appropriate for mobile\n applications.',
                }),
              z
                .looseObject({
                  api_type: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'The device low-level API type.\n\n Examples: `"Apple Metal"` or `"Direct3D11"`',
                    })
                    .exactOptional(),
                  graphics_shader_level: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Approximate "shader capability" level of the graphics device.\n\n For Example: Shader Model 2.0, OpenGL ES 3.0, Metal / OpenGL ES 3.1, 27 (unknown)',
                    })
                    .exactOptional(),
                  id: z
                    .union([z.int(), z.string()])
                    .meta({ description: 'The PCI identifier of the graphics device.' })
                    .exactOptional(),
                  max_texture_size: z
                    .union([
                      z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.uint64().min(0n)),
                      z.string(),
                      z.literal(null).nullable(),
                    ])
                    .meta({
                      description:
                        'Largest size of a texture that is supported by the graphics hardware.\n\n For Example: 16384',
                    })
                    .exactOptional(),
                  memory_size: z
                    .union([
                      z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.uint64().min(0n)),
                      z.string(),
                      z.literal(null).nullable(),
                    ])
                    .meta({ description: 'The total GPU memory available in Megabytes.' })
                    .exactOptional(),
                  multi_threaded_rendering: z
                    .boolean()
                    .nullable()
                    .meta({ description: 'Whether the GPU has multi-threaded rendering or not.' })
                    .exactOptional(),
                  name: z
                    .string()
                    .nullable()
                    .meta({ description: 'The name of the graphics device.' })
                    .exactOptional(),
                  npot_support: z
                    .string()
                    .nullable()
                    .meta({ description: 'The Non-Power-Of-Two support.' })
                    .exactOptional(),
                  supports_compute_shaders: z
                    .boolean()
                    .nullable()
                    .meta({ description: 'Whether compute shaders are available on the device.' })
                    .exactOptional(),
                  supports_draw_call_instancing: z
                    .boolean()
                    .nullable()
                    .meta({ description: 'Whether GPU draw call instancing is supported.' })
                    .exactOptional(),
                  supports_geometry_shaders: z
                    .boolean()
                    .nullable()
                    .meta({ description: 'Whether geometry shaders are available on the device.' })
                    .exactOptional(),
                  supports_ray_tracing: z
                    .boolean()
                    .nullable()
                    .meta({ description: 'Whether ray tracing is available on the device.' })
                    .exactOptional(),
                  vendor_id: z
                    .string()
                    .nullable()
                    .meta({ description: 'The PCI vendor identifier of the graphics device.' })
                    .exactOptional(),
                  vendor_name: z
                    .string()
                    .nullable()
                    .meta({ description: 'The vendor name as reported by the graphics device.' })
                    .exactOptional(),
                  version: z
                    .string()
                    .nullable()
                    .meta({ description: 'The Version of the graphics device.' })
                    .exactOptional(),
                  type: z.literal('gpu').meta({ description: 'Type of the context' }),
                })
                .meta({
                  description:
                    'GPU information.\n\n Example:\n\n ```json\n "gpu": {\n   "name": "AMD Radeon Pro 560",\n   "vendor_name": "Apple",\n   "memory_size": 4096,\n   "api_type": "Metal",\n   "multi_threaded_rendering": true,\n   "version": "Metal",\n   "npot_support": "Full"\n }\n ```',
                }),
              z
                .looseObject({
                  type: z.literal('monitor').meta({ description: 'Type of the context' }),
                })
                .meta({ description: 'Monitor information.' }),
              z
                .looseObject({
                  build: z
                    .string()
                    .nullable()
                    .meta({ description: 'Internal build number of the operating system.' })
                    .exactOptional(),
                  kernel_version: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Current kernel version.\n\n This is typically the entire output of the `uname` syscall.',
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .nullable()
                    .meta({ description: 'Name of the operating system.' })
                    .exactOptional(),
                  raw_description: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Unprocessed operating system info.\n\n An unprocessed description string obtained by the operating system. For some well-known\n runtimes, Sentry will attempt to parse `name` and `version` from this string, if they are\n not explicitly given.',
                    })
                    .exactOptional(),
                  rooted: z
                    .boolean()
                    .nullable()
                    .meta({ description: 'Indicator if the OS is rooted (mobile mostly).' })
                    .exactOptional(),
                  version: z
                    .string()
                    .nullable()
                    .meta({ description: 'Version of the operating system.' })
                    .exactOptional(),
                  type: z.literal('os').meta({ description: 'Type of the context' }),
                })
                .meta({
                  description:
                    'Operating system information.\n\n OS context describes the operating system on which the event was created. In web contexts, this\n is the operating system of the browser (generally pulled from the User-Agent string).',
                }),
              z
                .looseObject({
                  attributes: z
                    .record(
                      z.string(),
                      z.union([
                        z.string(),
                        z.boolean(),
                        z.int(),
                        z.number(),
                        z.array(z.union([z.string(), z.boolean(), z.int(), z.number()])),
                      ]),
                    )
                    .nullable()
                    .meta({
                      description:
                        'Attributes of the OpenTelemetry span that maps to a Sentry event.\n\n <https://github.com/open-telemetry/opentelemetry-proto/blob/724e427879e3d2bae2edc0218fff06e37b9eb46e/opentelemetry/proto/trace/v1/trace.proto#L174-L186>',
                    })
                    .exactOptional(),
                  resource: z
                    .record(
                      z.string(),
                      z.union([
                        z.string(),
                        z.boolean(),
                        z.int(),
                        z.number(),
                        z.array(z.union([z.string(), z.boolean(), z.int(), z.number()])),
                      ]),
                    )
                    .nullable()
                    .meta({
                      description:
                        'Information about an OpenTelemetry resource.\n\n <https://github.com/open-telemetry/opentelemetry-proto/blob/724e427879e3d2bae2edc0218fff06e37b9eb46e/opentelemetry/proto/resource/v1/resource.proto>',
                    })
                    .exactOptional(),
                  type: z.literal('otel').meta({ description: 'Type of the context' }),
                })
                .meta({
                  description:
                    'OpenTelemetry Context\n\n If an event has this context, it was generated from an OpenTelemetry signal (trace, metric, log).',
                }),
              z
                .looseObject({
                  build: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Application build string, if it is separate from the version.',
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .nullable()
                    .meta({ description: 'Runtime name.' })
                    .exactOptional(),
                  raw_description: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Unprocessed runtime info.\n\n An unprocessed description string obtained by the runtime. For some well-known runtimes,\n Sentry will attempt to parse `name` and `version` from this string, if they are not\n explicitly given.',
                    })
                    .exactOptional(),
                  version: z
                    .string()
                    .nullable()
                    .meta({ description: 'Runtime version string.' })
                    .exactOptional(),
                  type: z.literal('runtime').meta({ description: 'Type of the context' }),
                })
                .meta({
                  description:
                    'Runtime information.\n\n Runtime context describes a runtime in more detail. Typically, this context is present in\n `contexts` multiple times if multiple runtimes are involved (for instance, if you have a\n JavaScript application running on top of JVM).',
                }),
              z
                .looseObject({
                  client_sample_rate: z
                    .union([z.number(), z.string(), z.literal(null).nullable()])
                    .meta({
                      description:
                        "The client-side sample rate as reported in the envelope's `trace.sample_rate` header.\n\n The server takes this field from envelope headers and writes it back into the event. Clients\n should not ever send this value.",
                    })
                    .exactOptional(),
                  exclusive_time: z
                    .union([z.number(), z.string(), z.literal(null).nullable()])
                    .meta({
                      description:
                        'The amount of time in milliseconds spent in this transaction span,\n excluding its immediate child spans.',
                    })
                    .exactOptional(),
                  op: z
                    .string()
                    .nullable()
                    .meta({ description: 'Span type (see `OperationType` docs).' })
                    .exactOptional(),
                  origin: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'The origin of the trace indicates what created the trace (see [OriginType] docs).',
                    })
                    .exactOptional(),
                  parent_span_id: z
                    .union([z.string(), z.literal(null).nullable()])
                    .meta({ description: 'The ID of the span enclosing this span.' })
                    .exactOptional(),
                  sampled: z
                    .boolean()
                    .nullable()
                    .meta({
                      description:
                        'Track whether the trace connected to this event has been sampled entirely.\n\n This flag only applies to events with [`Error`] type that have an associated dynamic sampling context.',
                    })
                    .exactOptional(),
                  span_id: z
                    .union([z.string(), z.literal(null).nullable()])
                    .meta({ description: 'The ID of the span.' })
                    .exactOptional(),
                  status: z
                    .enum([
                      'ok',
                      'cancelled',
                      'unknown',
                      'invalid_argument',
                      'deadline_exceeded',
                      'not_found',
                      'already_exists',
                      'permission_denied',
                      'resource_exhausted',
                      'failed_precondition',
                      'aborted',
                      'out_of_range',
                      'unimplemented',
                      'internal_error',
                      'unavailable',
                      'data_loss',
                      'unauthenticated',
                    ])
                    .nullable()
                    .meta({
                      description:
                        'Whether the trace failed or succeeded. Currently only used to indicate status of individual\n transactions.',
                    })
                    .exactOptional(),
                  trace_id: z
                    .union([z.string(), z.literal(null).nullable()])
                    .meta({ description: 'The trace ID.' })
                    .exactOptional(),
                  type: z.literal('trace').meta({ description: 'Type of the context' }),
                })
                .meta({ description: 'Trace context' }),
              z.looseObject({
                type: z.literal('unity').meta({ description: 'Type of the context' }),
              }),
            ]),
          )
          .nullable()
          .meta({
            description:
              'Contexts of the event, such as device, os, browser and runtime, keyed by alias',
          }),
        sdk: z
          .object({
            name: z
              .string()
              .nullable()
              .meta({ description: 'Name of the SDK that sent the event, such as sentry.python' }),
            version: z.string().nullable().meta({ description: 'Version of the SDK' }),
          })
          .nullable()
          .meta({ description: 'SDK that sent the event' }),
        context: z
          .record(z.string(), z.any())
          .nullable()
          .meta({ description: 'Additional data sent with the event in its extra field' }),
        errors: z
          .array(
            z.object({
              type: z
                .string()
                .meta({
                  description: 'Type of the processing error, such as invalid_data or js_no_source',
                }),
              message: z.string().meta({ description: 'Human-readable message of the error' }),
              data: z
                .object({
                  name: z
                    .string()
                    .nullable()
                    .meta({ description: 'Affected key or path in the event' })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({ description: 'Details of the error from the processor that hit it' })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({ description: "URL that couldn't be fetched, such as a source file" })
                    .exactOptional(),
                  image_path: z
                    .string()
                    .meta({ description: 'Path of the debug image the error is about' })
                    .exactOptional(),
                  image_name: z
                    .string()
                    .meta({ description: 'Name of the debug image the error is about' })
                    .exactOptional(),
                  image_uuid: z
                    .string()
                    .meta({ description: 'Debug ID of the image the error is about' })
                    .exactOptional(),
                  image_arch: z
                    .string()
                    .meta({ description: 'CPU architecture of the image the error is about' })
                    .exactOptional(),
                  symbolicator_type: z
                    .string()
                    .meta({
                      description: 'Error type Symbolicator reported, such as missing_source',
                    })
                    .exactOptional(),
                  source: z
                    .string()
                    .meta({ description: 'Source file or URL the error is about' })
                    .exactOptional(),
                  sourcemap: z
                    .string()
                    .meta({ description: 'Source map the error is about' })
                    .exactOptional(),
                  row: z
                    .int()
                    .meta({ description: "Line of the location that couldn't be mapped" })
                    .exactOptional(),
                  column: z
                    .int()
                    .meta({ description: "Column of the location that couldn't be mapped" })
                    .exactOptional(),
                  sdk_time: z
                    .string()
                    .meta({ description: 'Time the SDK reported, for clock drift errors' })
                    .exactOptional(),
                  server_time: z
                    .string()
                    .meta({
                      description: 'Time the server received the event, for clock drift errors',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Details of the error, such as the name of the invalid field. Other keys depend on the error type',
                }),
            }),
          )
          .meta({ description: 'Errors Sentry found while processing the event' }),
        crashFile: z
          .string()
          .nullable()
          .meta({ description: 'Crash report attachment of the event, if any' })
          .exactOptional(),
        culprit: z
          .string()
          .nullable()
          .meta({ description: 'Function or module that caused the event' })
          .exactOptional(),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the event occurred (ISO 8601)' })
          .exactOptional(),
        fingerprints: z
          .array(z.string())
          .meta({ description: 'Grouping hashes calculated for the event' })
          .exactOptional(),
        groupingConfig: z
          .object({
            id: z
              .string()
              .meta({ description: 'ID of the grouping config, such as newstyle:2026-01-20' }),
            enhancements: z
              .string()
              .meta({ description: 'Stack trace rules of the project, as an encoded string' }),
          })
          .meta({ description: 'Grouping configuration used to group the event' })
          .exactOptional(),
        startTimestamp: z
          .number()
          .meta({ description: 'When the transaction started, as a Unix timestamp in seconds' })
          .exactOptional(),
        endTimestamp: z
          .number()
          .meta({ description: 'When the transaction ended, as a Unix timestamp in seconds' })
          .exactOptional(),
        measurements: z
          .record(
            z.string(),
            z.object({
              value: z.number().meta({ description: 'Measurement value' }),
              unit: z
                .string()
                .nullable()
                .meta({ description: 'Unit of the measurement, such as millisecond' })
                .exactOptional(),
            }),
          )
          .nullable()
          .meta({
            description:
              'Measurements recorded for the transaction, such as web vitals, keyed by name',
          })
          .exactOptional(),
        breakdowns: z
          .record(
            z.string(),
            z.record(
              z.string(),
              z.object({
                value: z.number().meta({ description: 'Measurement value' }),
                unit: z
                  .string()
                  .nullable()
                  .meta({ description: 'Unit of the measurement, such as millisecond' })
                  .exactOptional(),
              }),
            ),
          )
          .nullable()
          .meta({
            description: 'Span operation breakdowns for the transaction, keyed by breakdown name',
          })
          .exactOptional(),
        release: z
          .object({
            id: z.int().meta({ description: 'Release ID' }).exactOptional(),
            commitCount: z
              .int()
              .meta({ description: 'Number of commits in the release' })
              .exactOptional(),
            data: z
              .record(z.string(), z.any())
              .meta({ description: 'Extra data stored on the release' })
              .exactOptional(),
            dateCreated: z.iso
              .datetime({ offset: true })
              .meta({ description: 'When the release was created (ISO 8601)' })
              .exactOptional(),
            dateReleased: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'When the release went live (ISO 8601)' })
              .exactOptional(),
            deployCount: z
              .int()
              .meta({ description: 'Number of deploys of the release' })
              .exactOptional(),
            ref: z
              .string()
              .nullable()
              .meta({ description: 'Version control reference, such as a commit SHA or tag' })
              .exactOptional(),
            lastCommit: z
              .object({
                id: z.string().meta({ description: 'Commit SHA' }),
                message: z.string().nullable().meta({ description: 'Commit message' }),
                dateCreated: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'When the commit was made (ISO 8601)' }),
                pullRequest: z
                  .object({
                    id: z
                      .string()
                      .meta({ description: 'Number or key of the pull request in the provider' }),
                    title: z.string().nullable().meta({ description: 'Title of the pull request' }),
                    message: z
                      .string()
                      .nullable()
                      .meta({ description: 'Description of the pull request' }),
                    dateCreated: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'When Sentry recorded the pull request (ISO 8601)' }),
                    mergedAt: z.iso
                      .datetime({ offset: true })
                      .nullable()
                      .meta({
                        description:
                          "When the pull request was merged (ISO 8601). Null when it isn't merged",
                      }),
                    status: z
                      .enum(['merged', 'open', 'closed', 'draft', 'unknown'])
                      .nullable()
                      .meta({
                        description:
                          'State of the pull request: merged, open, closed, draft or unknown. Null when not known',
                      }),
                    repository: z
                      .object({
                        url: z
                          .string()
                          .nullable()
                          .meta({ description: 'URL of the repository' })
                          .exactOptional(),
                        provider: z
                          .record(z.string(), z.string())
                          .meta({ description: 'Provider of the repository, with its id and name' })
                          .exactOptional(),
                        status: z
                          .enum(['active', 'disabled', 'pending_deletion', 'deletion_in_progress'])
                          .meta({ description: 'Status of the repository' })
                          .exactOptional(),
                        integrationId: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              "ID of the repository's integration. Null for repositories added without an integration",
                          })
                          .exactOptional(),
                        externalSlug: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'Identifier of the repository in the provider, such as owner/name',
                          })
                          .exactOptional(),
                        externalId: z
                          .string()
                          .nullable()
                          .meta({ description: 'ID of the repository in the provider' })
                          .exactOptional(),
                        settings: z
                          .object({
                            enabledCodeReview: z
                              .boolean()
                              .meta({
                                description: 'Whether AI code review is on for the repository',
                              }),
                            codeReviewTriggers: z
                              .array(z.string())
                              .meta({
                                description:
                                  'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                              }),
                          })
                          .nullable()
                          .meta({
                            description:
                              'Settings of the repository. Only set when expand includes settings. Null when it has none',
                          })
                          .exactOptional(),
                        id: z.string().meta({ description: 'ID of the repository' }),
                        name: z
                          .string()
                          .meta({ description: 'Name of the repository, such as owner/name' }),
                        dateCreated: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description: 'When the repository was added to Sentry (ISO 8601)',
                          }),
                      })
                      .meta({ description: 'Repository of the pull request' }),
                    author: z
                      .union([
                        z.object({
                          identities: z
                            .array(
                              z.object({
                                id: z.string().meta({ description: 'SSO identity ID' }),
                                name: z
                                  .string()
                                  .meta({ description: "User's identifier at the auth provider" }),
                                organization: z
                                  .object({
                                    slug: z.string().meta({ description: 'Organization slug' }),
                                    name: z.string().meta({ description: 'Organization name' }),
                                  })
                                  .meta({
                                    description: 'Organization the auth provider belongs to',
                                  }),
                                provider: z
                                  .object({
                                    id: z
                                      .string()
                                      .meta({
                                        description: 'Auth provider key, such as google or saml2',
                                      }),
                                    name: z
                                      .string()
                                      .meta({ description: 'Display name of the auth provider' }),
                                  })
                                  .meta({ description: 'Auth provider of the identity' }),
                                dateVerified: z.iso
                                  .datetime({ offset: true })
                                  .meta({
                                    description:
                                      'When the identity was last verified by signing in through the auth provider',
                                  }),
                                dateSynced: z.iso
                                  .datetime({ offset: true })
                                  .meta({
                                    description:
                                      'When the identity was last synced from the auth provider',
                                  }),
                              }),
                            )
                            .meta({
                              description:
                                'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                            })
                            .exactOptional(),
                          avatar: z
                            .object({
                              avatarType: z
                                .enum(['letter_avatar', 'upload', 'gravatar'])
                                .meta({ description: 'Avatar type' })
                                .exactOptional(),
                              avatarUuid: z
                                .string()
                                .regex(/^[0-9a-f]{32}$/)
                                .nullable()
                                .meta({ description: 'ID of the uploaded avatar image, or null' })
                                .exactOptional(),
                              avatarUrl: z
                                .string()
                                .nullable()
                                .meta({
                                  description: 'URL of the avatar image, or null if none is set',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'User avatar' })
                            .exactOptional(),
                          authenticators: z
                            .array(
                              z.object({
                                id: z.string().meta({ description: 'Authenticator ID' }),
                                type: z
                                  .string()
                                  .meta({
                                    description:
                                      'Authenticator type, such as totp, sms, u2f or recovery',
                                  }),
                                name: z
                                  .string()
                                  .meta({ description: 'Display name of the authenticator type' }),
                                dateCreated: z.iso
                                  .datetime({ offset: true })
                                  .meta({ description: 'When the authenticator was added' }),
                                dateUsed: z.iso
                                  .datetime({ offset: true })
                                  .nullable()
                                  .meta({
                                    description: 'When the authenticator was last used, or null',
                                  }),
                              }),
                            )
                            .meta({
                              description:
                                'Two-factor authenticators of the user, without backup methods such as recovery codes',
                            })
                            .exactOptional(),
                          canReset2fa: z
                            .boolean()
                            .meta({
                              description:
                                "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                            })
                            .exactOptional(),
                          id: z
                            .string()
                            .regex(/^[0-9]+$/)
                            .meta({ description: 'User ID' }),
                          name: z
                            .string()
                            .meta({
                              description:
                                "Display name: the user's name, or their email or username if no name is set",
                            }),
                          username: z.string().meta({ description: 'Username' }),
                          email: z.string().meta({ description: 'Primary email address' }),
                          avatarUrl: z
                            .string()
                            .meta({ description: 'Gravatar URL for the primary email address' }),
                          isActive: z
                            .boolean()
                            .meta({ description: 'Whether the account is active' }),
                          isSuspended: z
                            .boolean()
                            .meta({
                              description:
                                "Whether the account is suspended. Suspended users can't sign in",
                            }),
                          hasPasswordAuth: z
                            .boolean()
                            .meta({ description: 'Whether the user has a password set' }),
                          isManaged: z
                            .boolean()
                            .meta({
                              description:
                                'Whether the account is managed, which stops the user from changing their username, password and similar details',
                            }),
                          dateJoined: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'When the account was created' }),
                          lastLogin: z.iso
                            .datetime({ offset: true })
                            .nullable()
                            .meta({ description: 'When the user last signed in, or null' }),
                          has2fa: z
                            .boolean()
                            .meta({
                              description: 'Whether the user has two-factor authentication enabled',
                            }),
                          lastActive: z.iso
                            .datetime({ offset: true })
                            .nullable()
                            .meta({ description: 'When the user was last active, or null' }),
                          isSuperuser: z
                            .boolean()
                            .meta({ description: 'Whether the user is a superuser' }),
                          isStaff: z
                            .boolean()
                            .meta({ description: 'Whether the user has staff status' }),
                          experiments: z
                            .record(z.string(), z.string())
                            .meta({ description: 'Deprecated. Always an empty object' }),
                          emails: z
                            .array(
                              z.object({
                                id: z.string().meta({ description: 'Email ID' }),
                                email: z.string().meta({ description: 'Email address' }),
                                is_verified: z
                                  .boolean()
                                  .meta({ description: 'Whether the email address is verified' }),
                              }),
                            )
                            .meta({
                              description:
                                'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                            }),
                        }),
                        z.object({
                          name: z.string().nullable().meta({ description: 'Commit author name' }),
                          email: z.string().meta({ description: 'Commit author email' }),
                        }),
                        z
                          .object({})
                          .meta({
                            description:
                              "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                          }),
                      ])
                      .meta({
                        description:
                          'Author of the pull request, or an empty object when it has none',
                      }),
                    externalUrl: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          "URL of the pull request in the provider, or null when the provider can't build one",
                      }),
                  })
                  .nullable()
                  .meta({ description: 'Pull request the commit belongs to' }),
                suspectCommitType: z
                  .string()
                  .meta({
                    description:
                      'How the commit was found as a suspect commit: via commit in release or via SCM integration. Empty for other commits',
                  }),
                repository: z
                  .object({
                    url: z
                      .string()
                      .nullable()
                      .meta({ description: 'URL of the repository' })
                      .exactOptional(),
                    provider: z
                      .record(z.string(), z.string())
                      .meta({ description: 'Provider of the repository, with its id and name' })
                      .exactOptional(),
                    status: z
                      .enum(['active', 'disabled', 'pending_deletion', 'deletion_in_progress'])
                      .meta({ description: 'Status of the repository' })
                      .exactOptional(),
                    integrationId: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          "ID of the repository's integration. Null for repositories added without an integration",
                      })
                      .exactOptional(),
                    externalSlug: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Identifier of the repository in the provider, such as owner/name',
                      })
                      .exactOptional(),
                    externalId: z
                      .string()
                      .nullable()
                      .meta({ description: 'ID of the repository in the provider' })
                      .exactOptional(),
                    settings: z
                      .object({
                        enabledCodeReview: z
                          .boolean()
                          .meta({ description: 'Whether AI code review is on for the repository' }),
                        codeReviewTriggers: z
                          .array(z.string())
                          .meta({
                            description:
                              'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                          }),
                      })
                      .nullable()
                      .meta({
                        description:
                          'Settings of the repository. Only set when expand includes settings. Null when it has none',
                      })
                      .exactOptional(),
                    id: z.string().meta({ description: 'ID of the repository' }),
                    name: z
                      .string()
                      .meta({ description: 'Name of the repository, such as owner/name' }),
                    dateCreated: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'When the repository was added to Sentry (ISO 8601)' }),
                  })
                  .meta({ description: 'Repository the commit belongs to' })
                  .exactOptional(),
                author: z
                  .union([
                    z.object({
                      identities: z
                        .array(
                          z.object({
                            id: z.string().meta({ description: 'SSO identity ID' }),
                            name: z
                              .string()
                              .meta({ description: "User's identifier at the auth provider" }),
                            organization: z
                              .object({
                                slug: z.string().meta({ description: 'Organization slug' }),
                                name: z.string().meta({ description: 'Organization name' }),
                              })
                              .meta({ description: 'Organization the auth provider belongs to' }),
                            provider: z
                              .object({
                                id: z
                                  .string()
                                  .meta({
                                    description: 'Auth provider key, such as google or saml2',
                                  }),
                                name: z
                                  .string()
                                  .meta({ description: 'Display name of the auth provider' }),
                              })
                              .meta({ description: 'Auth provider of the identity' }),
                            dateVerified: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description:
                                  'When the identity was last verified by signing in through the auth provider',
                              }),
                            dateSynced: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description:
                                  'When the identity was last synced from the auth provider',
                              }),
                          }),
                        )
                        .meta({
                          description:
                            'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                        })
                        .exactOptional(),
                      avatar: z
                        .object({
                          avatarType: z
                            .enum(['letter_avatar', 'upload', 'gravatar'])
                            .meta({ description: 'Avatar type' })
                            .exactOptional(),
                          avatarUuid: z
                            .string()
                            .regex(/^[0-9a-f]{32}$/)
                            .nullable()
                            .meta({ description: 'ID of the uploaded avatar image, or null' })
                            .exactOptional(),
                          avatarUrl: z
                            .string()
                            .nullable()
                            .meta({
                              description: 'URL of the avatar image, or null if none is set',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'User avatar' })
                        .exactOptional(),
                      authenticators: z
                        .array(
                          z.object({
                            id: z.string().meta({ description: 'Authenticator ID' }),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'Authenticator type, such as totp, sms, u2f or recovery',
                              }),
                            name: z
                              .string()
                              .meta({ description: 'Display name of the authenticator type' }),
                            dateCreated: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'When the authenticator was added' }),
                            dateUsed: z.iso
                              .datetime({ offset: true })
                              .nullable()
                              .meta({
                                description: 'When the authenticator was last used, or null',
                              }),
                          }),
                        )
                        .meta({
                          description:
                            'Two-factor authenticators of the user, without backup methods such as recovery codes',
                        })
                        .exactOptional(),
                      canReset2fa: z
                        .boolean()
                        .meta({
                          description:
                            "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                        })
                        .exactOptional(),
                      id: z
                        .string()
                        .regex(/^[0-9]+$/)
                        .meta({ description: 'User ID' }),
                      name: z
                        .string()
                        .meta({
                          description:
                            "Display name: the user's name, or their email or username if no name is set",
                        }),
                      username: z.string().meta({ description: 'Username' }),
                      email: z.string().meta({ description: 'Primary email address' }),
                      avatarUrl: z
                        .string()
                        .meta({ description: 'Gravatar URL for the primary email address' }),
                      isActive: z.boolean().meta({ description: 'Whether the account is active' }),
                      isSuspended: z
                        .boolean()
                        .meta({
                          description:
                            "Whether the account is suspended. Suspended users can't sign in",
                        }),
                      hasPasswordAuth: z
                        .boolean()
                        .meta({ description: 'Whether the user has a password set' }),
                      isManaged: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the account is managed, which stops the user from changing their username, password and similar details',
                        }),
                      dateJoined: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'When the account was created' }),
                      lastLogin: z.iso
                        .datetime({ offset: true })
                        .nullable()
                        .meta({ description: 'When the user last signed in, or null' }),
                      has2fa: z
                        .boolean()
                        .meta({
                          description: 'Whether the user has two-factor authentication enabled',
                        }),
                      lastActive: z.iso
                        .datetime({ offset: true })
                        .nullable()
                        .meta({ description: 'When the user was last active, or null' }),
                      isSuperuser: z
                        .boolean()
                        .meta({ description: 'Whether the user is a superuser' }),
                      isStaff: z
                        .boolean()
                        .meta({ description: 'Whether the user has staff status' }),
                      experiments: z
                        .record(z.string(), z.string())
                        .meta({ description: 'Deprecated. Always an empty object' }),
                      emails: z
                        .array(
                          z.object({
                            id: z.string().meta({ description: 'Email ID' }),
                            email: z.string().meta({ description: 'Email address' }),
                            is_verified: z
                              .boolean()
                              .meta({ description: 'Whether the email address is verified' }),
                          }),
                        )
                        .meta({
                          description:
                            'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                        }),
                    }),
                    z.object({
                      name: z.string().nullable().meta({ description: 'Commit author name' }),
                      email: z.string().meta({ description: 'Commit author email' }),
                    }),
                    z
                      .object({})
                      .meta({
                        description:
                          "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                      }),
                  ])
                  .meta({
                    description:
                      'Author of the commit: a Sentry user when the email matches one, otherwise the name and email from the commit',
                  })
                  .exactOptional(),
              })
              .nullable()
              .meta({ description: 'Most recent commit in the release' })
              .exactOptional(),
            lastDeploy: z
              .object({
                dateStarted: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'When the deploy started (ISO 8601)' })
                  .exactOptional(),
                url: z
                  .string()
                  .nullable()
                  .meta({ description: 'URL of the deploy' })
                  .exactOptional(),
                id: z.string().meta({ description: 'ID of the deploy' }),
                environment: z
                  .string()
                  .meta({ description: 'Environment the release was deployed to' }),
                dateFinished: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'When the deploy finished (ISO 8601)' }),
                name: z.string().nullable().meta({ description: 'Name of the deploy' }),
              })
              .nullable()
              .meta({ description: 'Most recent deploy of the release' })
              .exactOptional(),
            status: z
              .enum(['open', 'archived'])
              .meta({ description: 'Release status' })
              .exactOptional(),
            url: z.string().nullable().meta({ description: 'Release URL' }).exactOptional(),
            userAgent: z
              .string()
              .nullable()
              .meta({ description: 'User agent of the client that created the release' })
              .exactOptional(),
            version: z
              .string()
              .nullable()
              .meta({ description: 'Version of the release' })
              .exactOptional(),
            versionInfo: z
              .object({
                description: z
                  .string()
                  .meta({ description: 'Human-readable version, such as 1.0.0 (123)' })
                  .exactOptional(),
                package: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Package name parsed from the release version, such as com.example.app',
                  }),
                version: z
                  .object({
                    major: z.int().meta({ description: 'Major version' }).exactOptional(),
                    minor: z.int().meta({ description: 'Minor version' }).exactOptional(),
                    patch: z.int().meta({ description: 'Patch version' }).exactOptional(),
                    pre: z
                      .string()
                      .nullable()
                      .meta({ description: 'Pre-release identifier, such as rc1' })
                      .exactOptional(),
                    buildCode: z
                      .string()
                      .nullable()
                      .meta({ description: 'Build code, such as 123' })
                      .exactOptional(),
                    components: z
                      .int()
                      .meta({ description: 'Number of version components given' })
                      .exactOptional(),
                    raw: z
                      .string()
                      .meta({ description: 'Version string the release was created with' }),
                  })
                  .meta({
                    description:
                      "Parsed version: the raw string, plus major, minor, patch, pre, buildCode and components when it's a semantic version",
                  }),
                buildHash: z
                  .string()
                  .nullable()
                  .meta({ description: 'Build hash parsed from the release version' }),
              })
              .nullable()
              .meta({ description: 'Parsed version information' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description: 'Release the event was sent with. Null when the event has no release',
          }),
        userReport: z
          .object({
            id: z.string().meta({ description: 'ID of the feedback' }),
            eventID: z
              .string()
              .meta({ description: 'ID of the event the feedback is attached to' }),
            name: z
              .string()
              .nullable()
              .meta({
                description:
                  "Name of the user who submitted the feedback. Falls back to the feedback's email address, then to the event user's name",
              }),
            email: z
              .string()
              .nullable()
              .meta({
                description:
                  "Email address of the user who submitted the feedback. Falls back to the event user's email address",
              }),
            comments: z.string().meta({ description: 'Comments the user submitted' }),
            dateCreated: z.iso
              .datetime({ offset: true })
              .meta({ description: 'When the feedback was submitted (ISO 8601)' }),
            user: z
              .object({
                id: z.string().meta({ description: 'ID of the user, as sent with the event' }),
                username: z
                  .string()
                  .nullable()
                  .meta({ description: 'Username sent with the event' }),
                email: z
                  .string()
                  .nullable()
                  .meta({ description: 'Email address sent with the event' }),
                name: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Display name of the user: the name, email address or username sent with the event, whichever is set first',
                  }),
                ipAddress: z
                  .string()
                  .nullable()
                  .meta({ description: 'IP address sent with the event' }),
                avatarUrl: z
                  .string()
                  .nullable()
                  .meta({ description: "Gravatar URL for the user's email address" }),
              })
              .nullable()
              .meta({
                description:
                  "User recorded on the feedback's event. Null when the event isn't found or has no user",
              }),
            event: z
              .object({
                id: z.string().meta({ description: 'ID of the event the feedback is attached to' }),
                eventID: z
                  .string()
                  .meta({ description: 'ID of the event the feedback is attached to' }),
              })
              .meta({ description: 'Event the feedback is attached to' }),
          })
          .nullable()
          .meta({ description: "User feedback submitted for the event. Null when there's none" }),
        sdkUpdates: z
          .array(
            z.union([
              z.object({
                type: z.literal('enableIntegration').meta({ description: 'Kind of suggestion' }),
                integrationName: z
                  .string()
                  .meta({ description: 'Name of the SDK integration to enable' }),
                integrationUrl: z
                  .string()
                  .meta({ description: 'Documentation URL of the integration' }),
                enables: z
                  .array(
                    z.union([
                      z
                        .object({})
                        .meta({
                          description:
                            "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                        }),
                      z.object({
                        type: z.literal('updateSdk').meta({ description: 'Kind of suggestion' }),
                        sdkName: z.string().meta({ description: 'Name of the SDK to update' }),
                        newSdkVersion: z
                          .string()
                          .nullable()
                          .meta({ description: 'SDK version to update to' }),
                        sdkUrl: z
                          .string()
                          .nullable()
                          .meta({
                            description: "Documentation URL of the SDK. Null when it isn't known",
                          }),
                        enables: z
                          .array(
                            z.union([
                              z
                                .object({})
                                .meta({
                                  description:
                                    "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                              z
                                .object({})
                                .meta({
                                  description:
                                    "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                              z.object({
                                type: z
                                  .literal('changeSdk')
                                  .meta({ description: 'Kind of suggestion' }),
                                newSdkName: z
                                  .string()
                                  .meta({ description: 'Name of the SDK to switch to' }),
                                sdkUrl: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      "Documentation URL of the SDK. Null when it isn't known",
                                  }),
                                enables: z
                                  .array(
                                    z.union([
                                      z
                                        .object({})
                                        .meta({
                                          description:
                                            "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        }),
                                      z
                                        .object({})
                                        .meta({
                                          description:
                                            "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        }),
                                      z
                                        .object({})
                                        .meta({
                                          description:
                                            "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        }),
                                    ]),
                                  )
                                  .meta({
                                    description:
                                      'Suggestions that become possible after this one is applied',
                                  }),
                              }),
                            ]),
                          )
                          .meta({
                            description:
                              'Suggestions that become possible after this one is applied',
                          }),
                      }),
                      z.object({
                        type: z.literal('changeSdk').meta({ description: 'Kind of suggestion' }),
                        newSdkName: z
                          .string()
                          .meta({ description: 'Name of the SDK to switch to' }),
                        sdkUrl: z
                          .string()
                          .nullable()
                          .meta({
                            description: "Documentation URL of the SDK. Null when it isn't known",
                          }),
                        enables: z
                          .array(
                            z.union([
                              z
                                .object({})
                                .meta({
                                  description:
                                    "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                              z.object({
                                type: z
                                  .literal('updateSdk')
                                  .meta({ description: 'Kind of suggestion' }),
                                sdkName: z
                                  .string()
                                  .meta({ description: 'Name of the SDK to update' }),
                                newSdkVersion: z
                                  .string()
                                  .nullable()
                                  .meta({ description: 'SDK version to update to' }),
                                sdkUrl: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      "Documentation URL of the SDK. Null when it isn't known",
                                  }),
                                enables: z
                                  .array(
                                    z.union([
                                      z
                                        .object({})
                                        .meta({
                                          description:
                                            "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        }),
                                      z
                                        .object({})
                                        .meta({
                                          description:
                                            "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        }),
                                      z
                                        .object({})
                                        .meta({
                                          description:
                                            "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        }),
                                    ]),
                                  )
                                  .meta({
                                    description:
                                      'Suggestions that become possible after this one is applied',
                                  }),
                              }),
                              z
                                .object({})
                                .meta({
                                  description:
                                    "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                            ]),
                          )
                          .meta({
                            description:
                              'Suggestions that become possible after this one is applied',
                          }),
                      }),
                    ]),
                  )
                  .meta({
                    description: 'Suggestions that become possible after this one is applied',
                  }),
              }),
              z.object({
                type: z.literal('updateSdk').meta({ description: 'Kind of suggestion' }),
                sdkName: z.string().meta({ description: 'Name of the SDK to update' }),
                newSdkVersion: z
                  .string()
                  .nullable()
                  .meta({ description: 'SDK version to update to' }),
                sdkUrl: z
                  .string()
                  .nullable()
                  .meta({ description: "Documentation URL of the SDK. Null when it isn't known" }),
                enables: z
                  .array(
                    z.union([
                      z.object({
                        type: z
                          .literal('enableIntegration')
                          .meta({ description: 'Kind of suggestion' }),
                        integrationName: z
                          .string()
                          .meta({ description: 'Name of the SDK integration to enable' }),
                        integrationUrl: z
                          .string()
                          .meta({ description: 'Documentation URL of the integration' }),
                        enables: z
                          .array(
                            z.union([
                              z
                                .object({})
                                .meta({
                                  description:
                                    "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                              z
                                .object({})
                                .meta({
                                  description:
                                    "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                              z.object({
                                type: z
                                  .literal('changeSdk')
                                  .meta({ description: 'Kind of suggestion' }),
                                newSdkName: z
                                  .string()
                                  .meta({ description: 'Name of the SDK to switch to' }),
                                sdkUrl: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      "Documentation URL of the SDK. Null when it isn't known",
                                  }),
                                enables: z
                                  .array(
                                    z.union([
                                      z
                                        .object({})
                                        .meta({
                                          description:
                                            "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        }),
                                      z
                                        .object({})
                                        .meta({
                                          description:
                                            "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        }),
                                      z
                                        .object({})
                                        .meta({
                                          description:
                                            "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        }),
                                    ]),
                                  )
                                  .meta({
                                    description:
                                      'Suggestions that become possible after this one is applied',
                                  }),
                              }),
                            ]),
                          )
                          .meta({
                            description:
                              'Suggestions that become possible after this one is applied',
                          }),
                      }),
                      z
                        .object({})
                        .meta({
                          description:
                            "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                        }),
                      z.object({
                        type: z.literal('changeSdk').meta({ description: 'Kind of suggestion' }),
                        newSdkName: z
                          .string()
                          .meta({ description: 'Name of the SDK to switch to' }),
                        sdkUrl: z
                          .string()
                          .nullable()
                          .meta({
                            description: "Documentation URL of the SDK. Null when it isn't known",
                          }),
                        enables: z
                          .array(
                            z.union([
                              z.object({
                                type: z
                                  .literal('enableIntegration')
                                  .meta({ description: 'Kind of suggestion' }),
                                integrationName: z
                                  .string()
                                  .meta({ description: 'Name of the SDK integration to enable' }),
                                integrationUrl: z
                                  .string()
                                  .meta({ description: 'Documentation URL of the integration' }),
                                enables: z
                                  .array(
                                    z.union([
                                      z
                                        .object({})
                                        .meta({
                                          description:
                                            "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        }),
                                      z
                                        .object({})
                                        .meta({
                                          description:
                                            "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        }),
                                      z
                                        .object({})
                                        .meta({
                                          description:
                                            "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        }),
                                    ]),
                                  )
                                  .meta({
                                    description:
                                      'Suggestions that become possible after this one is applied',
                                  }),
                              }),
                              z
                                .object({})
                                .meta({
                                  description:
                                    "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                              z
                                .object({})
                                .meta({
                                  description:
                                    "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                            ]),
                          )
                          .meta({
                            description:
                              'Suggestions that become possible after this one is applied',
                          }),
                      }),
                    ]),
                  )
                  .meta({
                    description: 'Suggestions that become possible after this one is applied',
                  }),
              }),
              z.object({
                type: z.literal('changeSdk').meta({ description: 'Kind of suggestion' }),
                newSdkName: z.string().meta({ description: 'Name of the SDK to switch to' }),
                sdkUrl: z
                  .string()
                  .nullable()
                  .meta({ description: "Documentation URL of the SDK. Null when it isn't known" }),
                enables: z
                  .array(
                    z.union([
                      z.object({
                        type: z
                          .literal('enableIntegration')
                          .meta({ description: 'Kind of suggestion' }),
                        integrationName: z
                          .string()
                          .meta({ description: 'Name of the SDK integration to enable' }),
                        integrationUrl: z
                          .string()
                          .meta({ description: 'Documentation URL of the integration' }),
                        enables: z
                          .array(
                            z.union([
                              z
                                .object({})
                                .meta({
                                  description:
                                    "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                              z.object({
                                type: z
                                  .literal('updateSdk')
                                  .meta({ description: 'Kind of suggestion' }),
                                sdkName: z
                                  .string()
                                  .meta({ description: 'Name of the SDK to update' }),
                                newSdkVersion: z
                                  .string()
                                  .nullable()
                                  .meta({ description: 'SDK version to update to' }),
                                sdkUrl: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      "Documentation URL of the SDK. Null when it isn't known",
                                  }),
                                enables: z
                                  .array(
                                    z.union([
                                      z
                                        .object({})
                                        .meta({
                                          description:
                                            "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        }),
                                      z
                                        .object({})
                                        .meta({
                                          description:
                                            "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        }),
                                      z
                                        .object({})
                                        .meta({
                                          description:
                                            "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        }),
                                    ]),
                                  )
                                  .meta({
                                    description:
                                      'Suggestions that become possible after this one is applied',
                                  }),
                              }),
                              z
                                .object({})
                                .meta({
                                  description:
                                    "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                            ]),
                          )
                          .meta({
                            description:
                              'Suggestions that become possible after this one is applied',
                          }),
                      }),
                      z.object({
                        type: z.literal('updateSdk').meta({ description: 'Kind of suggestion' }),
                        sdkName: z.string().meta({ description: 'Name of the SDK to update' }),
                        newSdkVersion: z
                          .string()
                          .nullable()
                          .meta({ description: 'SDK version to update to' }),
                        sdkUrl: z
                          .string()
                          .nullable()
                          .meta({
                            description: "Documentation URL of the SDK. Null when it isn't known",
                          }),
                        enables: z
                          .array(
                            z.union([
                              z.object({
                                type: z
                                  .literal('enableIntegration')
                                  .meta({ description: 'Kind of suggestion' }),
                                integrationName: z
                                  .string()
                                  .meta({ description: 'Name of the SDK integration to enable' }),
                                integrationUrl: z
                                  .string()
                                  .meta({ description: 'Documentation URL of the integration' }),
                                enables: z
                                  .array(
                                    z.union([
                                      z
                                        .object({})
                                        .meta({
                                          description:
                                            "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        }),
                                      z
                                        .object({})
                                        .meta({
                                          description:
                                            "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        }),
                                      z
                                        .object({})
                                        .meta({
                                          description:
                                            "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        }),
                                    ]),
                                  )
                                  .meta({
                                    description:
                                      'Suggestions that become possible after this one is applied',
                                  }),
                              }),
                              z
                                .object({})
                                .meta({
                                  description:
                                    "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                              z
                                .object({})
                                .meta({
                                  description:
                                    "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                            ]),
                          )
                          .meta({
                            description:
                              'Suggestions that become possible after this one is applied',
                          }),
                      }),
                      z
                        .object({})
                        .meta({
                          description:
                            "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                        }),
                    ]),
                  )
                  .meta({
                    description: 'Suggestions that become possible after this one is applied',
                  }),
              }),
            ]),
          )
          .meta({ description: 'Suggested updates for the SDK that sent the event' }),
        resolvedWith: z
          .array(z.string())
          .meta({
            description:
              "How the event's stack frames were resolved during processing, such as which source map lookup method was used",
          }),
        nextEventID: z
          .string()
          .nullable()
          .meta({
            description:
              'ID of the next event in the issue. Null for the latest event or when adjacentEvents is collapsed',
          }),
        previousEventID: z
          .string()
          .nullable()
          .meta({
            description:
              'ID of the previous event in the issue. Null for the first event or when adjacentEvents is collapsed',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachments: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        event_id: z.string().regex(/^[0-9a-f]{32}$/),
        query: z.string().exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z.string().meta({ description: 'ID of the attachment' }),
          event_id: z.string().meta({ description: 'ID of the event the attachment belongs to' }),
          type: z
            .string()
            .meta({
              description: 'Type of the attachment, such as event.attachment or event.minidump',
            }),
          name: z.string().meta({ description: 'File name of the attachment' }),
          mimetype: z.string().nullable().meta({ description: 'MIME type of the attachment' }),
          dateCreated: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the attachment was stored (ISO 8601)' }),
          size: z.int().meta({ description: 'Size of the attachment in bytes' }),
          headers: z
            .record(z.string(), z.string().nullable())
            .meta({
              description: 'Legacy field. Only contains Content-Type, which matches mimetype',
            }),
          sha1: z.string().nullable().meta({ description: 'Legacy field, always null' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsAttachmentId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        event_id: z.string().regex(/^[0-9a-f]{32}$/),
        attachment_id: z.string(),
        download: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.string().meta({ description: 'ID of the attachment' }),
        event_id: z.string().meta({ description: 'ID of the event the attachment belongs to' }),
        type: z
          .string()
          .meta({
            description: 'Type of the attachment, such as event.attachment or event.minidump',
          }),
        name: z.string().meta({ description: 'File name of the attachment' }),
        mimetype: z.string().nullable().meta({ description: 'MIME type of the attachment' }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the attachment was stored (ISO 8601)' }),
        size: z.int().meta({ description: 'Size of the attachment in bytes' }),
        headers: z
          .record(z.string(), z.string().nullable())
          .meta({
            description: 'Legacy field. Only contains Content-Type, which matches mimetype',
          }),
        sha1: z.string().nullable().meta({ description: 'Legacy field, always null' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdSourceMapDebug: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        event_id: z.string().regex(/^[0-9a-f]{32}$/),
      }),
    )
    .output(
      z.object({
        dist: z.string().nullable().meta({ description: 'Distribution of the event' }),
        release: z.string().nullable().meta({ description: 'Release of the event' }),
        exceptions: z
          .array(
            z.object({
              frames: z
                .array(
                  z.object({
                    debug_id_process: z
                      .object({
                        debug_id: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              "Debug ID of the frame's source file. Null when the frame has none",
                          }),
                        uploaded_source_file_with_correct_debug_id: z
                          .boolean()
                          .meta({
                            description:
                              "Whether a source file with the frame's debug ID was uploaded",
                          }),
                        uploaded_source_map_with_correct_debug_id: z
                          .boolean()
                          .meta({
                            description:
                              "Whether a source map with the frame's debug ID was uploaded",
                          }),
                      })
                      .meta({ description: 'Results of resolving the frame with debug IDs' }),
                    release_process: z
                      .object({
                        abs_path: z
                          .string()
                          .meta({ description: "Absolute path of the frame's file" }),
                        matching_source_file_names: z
                          .array(z.string())
                          .meta({
                            description: "Uploaded file names that could match the frame's file",
                          }),
                        matching_source_map_name: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              "Name of the uploaded source map that matches the frame's file",
                          }),
                        source_map_reference: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'Source map the source file refers to, from its sourceMappingURL or SourceMap header',
                          }),
                        source_file_lookup_result: z
                          .enum(['found', 'wrong-dist', 'unsuccessful'])
                          .meta({
                            description:
                              'Result of looking up the source file in the release: found, wrong-dist or unsuccessful',
                          }),
                        source_map_lookup_result: z
                          .enum(['found', 'wrong-dist', 'unsuccessful'])
                          .meta({
                            description:
                              'Result of looking up the source map in the release: found, wrong-dist or unsuccessful',
                          }),
                      })
                      .nullable()
                      .meta({
                        description:
                          'Results of resolving the frame with release artifacts. Null when the event has no release',
                      }),
                    scraping_process: z
                      .object({
                        source_file: z
                          .union([
                            z.object({
                              url: z.url().meta({ description: 'URL Sentry fetched' }),
                              status: z
                                .literal('success')
                                .meta({
                                  description: 'Result of fetching the file, always success',
                                }),
                            }),
                            z.object({
                              url: z.url().meta({ description: "URL Sentry didn't fetch" }),
                              status: z
                                .literal('not_attempted')
                                .meta({
                                  description: 'Result of fetching the file, always not_attempted',
                                }),
                            }),
                            z.object({
                              url: z.url().meta({ description: 'URL Sentry failed to fetch' }),
                              status: z
                                .literal('failure')
                                .meta({
                                  description: 'Result of fetching the file, always failure',
                                }),
                              reason: z
                                .enum([
                                  'not_found',
                                  'disabled',
                                  'invalid_host',
                                  'permission_denied',
                                  'timeout',
                                  'download_error',
                                  'other',
                                ])
                                .meta({
                                  description:
                                    'Why fetching failed, such as not_found, disabled, invalid_host, permission_denied or timeout',
                                }),
                              details: z
                                .string()
                                .nullable()
                                .meta({ description: 'More details about the failure' }),
                            }),
                            z.literal(null).nullable(),
                          ])
                          .meta({
                            description:
                              "Result of fetching the frame's source file from the web. Null when there's no data",
                          }),
                        source_map: z
                          .union([
                            z.object({
                              url: z.url().meta({ description: 'URL Sentry fetched' }),
                              status: z
                                .literal('success')
                                .meta({
                                  description: 'Result of fetching the file, always success',
                                }),
                            }),
                            z.object({
                              url: z.url().meta({ description: "URL Sentry didn't fetch" }),
                              status: z
                                .literal('not_attempted')
                                .meta({
                                  description: 'Result of fetching the file, always not_attempted',
                                }),
                            }),
                            z.object({
                              url: z.url().meta({ description: 'URL Sentry failed to fetch' }),
                              status: z
                                .literal('failure')
                                .meta({
                                  description: 'Result of fetching the file, always failure',
                                }),
                              reason: z
                                .enum([
                                  'not_found',
                                  'disabled',
                                  'invalid_host',
                                  'permission_denied',
                                  'timeout',
                                  'download_error',
                                  'other',
                                ])
                                .meta({
                                  description:
                                    'Why fetching failed, such as not_found, disabled, invalid_host, permission_denied or timeout',
                                }),
                              details: z
                                .string()
                                .nullable()
                                .meta({ description: 'More details about the failure' }),
                            }),
                            z.literal(null).nullable(),
                          ])
                          .meta({
                            description:
                              "Result of fetching the frame's source map from the web. Null when there's no data",
                          }),
                      })
                      .meta({ description: "Results of fetching the frame's files from the web" }),
                  }),
                )
                .meta({ description: 'Source map debug results for each frame of the exception' }),
            }),
          )
          .meta({ description: 'Source map debug results for each exception in the event' }),
        has_debug_ids: z.boolean().meta({ description: 'Whether the event has debug IDs' }),
        min_debug_id_sdk_version: z
          .string()
          .nullable()
          .meta({
            description: "Minimum SDK version that supports debug IDs. Null when there's none",
          }),
        sdk_version: z
          .string()
          .nullable()
          .meta({ description: 'Version of the SDK that sent the event' }),
        project_has_some_artifact_bundle: z
          .boolean()
          .meta({ description: 'Whether the project has any artifact bundles' }),
        release_has_some_artifact: z
          .boolean()
          .meta({ description: "Whether the event's release has any uploaded artifacts" }),
        has_uploaded_some_artifact_with_a_debug_id: z
          .boolean()
          .meta({
            description: 'Whether any artifact with a debug ID was uploaded for the project',
          }),
        sdk_debug_id_support: z
          .enum(['not-supported', 'unofficial-sdk', 'needs-upgrade', 'full'])
          .meta({
            description:
              "Whether the event's SDK supports debug IDs: not-supported, unofficial-sdk, needs-upgrade or full",
          }),
        has_scraping_data: z
          .boolean()
          .meta({
            description: 'Whether the event has data about fetching source files from the web',
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDifsAssemble: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        body: z
          .record(
            z.string(),
            z.looseObject({
              name: z
                .string()
                .meta({
                  description:
                    'The file name. A ProGuard mapping without `debug_id` can carry it in the name, as in `/proguard/mapping-<uuid>.txt`.',
                }),
              chunks: z
                .array(z.string().regex(/^[0-9a-f]{40}$/))
                .meta({
                  description:
                    "The SHA-1 checksums of the file's chunks, in order. Upload missing chunks with the chunk upload endpoint. Send an empty list to poll the file's state.",
                }),
              debug_id: z
                .string()
                .regex(/^[A-Fa-f0-9-]+$/)
                .meta({
                  description:
                    'The debug ID to store the file under, overriding the one read from the file.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description: 'The files to assemble, keyed by the SHA-1 checksum of each whole file.',
          }),
      }),
    )
    .output(
      z.record(
        z.string(),
        z.object({
          state: z
            .string()
            .meta({
              description: 'State of the file: ok, not_found, created, assembling or error',
            }),
          missingChunks: z
            .array(z.string())
            .meta({ description: "Checksums of the chunks the server doesn't have yet" }),
          detail: z
            .string()
            .nullable()
            .meta({ description: 'Error message when the state is error' })
            .exactOptional(),
          dif: z
            .object({
              id: z.string().meta({ description: 'ID of the debug file' }),
              uuid: z.string().meta({ description: 'Debug ID without the age suffix, as a UUID' }),
              debugId: z.string().meta({ description: 'Debug ID of the file' }),
              codeId: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Code ID of the file, such as the GNU build ID. Null when the file has none',
                }),
              cpuName: z
                .string()
                .meta({ description: 'CPU architecture of the file, such as x86_64 or arm64' }),
              objectName: z.string().meta({ description: 'Name of the object file' }),
              symbolType: z
                .string()
                .meta({
                  description:
                    'Format of the file, such as macho, elf, pe, pdb, breakpad or proguard',
                }),
              headers: z
                .record(z.string(), z.string())
                .meta({
                  description: 'HTTP headers to download the file with, such as Content-Type',
                }),
              size: z.int().meta({ description: 'Size of the file in bytes' }),
              sha1: z.string().meta({ description: 'SHA-1 checksum of the file' }),
              dateCreated: z.iso
                .datetime({ offset: true })
                .meta({ description: 'When the file was uploaded (ISO 8601)' }),
              data: z
                .object({
                  type: z
                    .string()
                    .meta({
                      description:
                        'Kind of the object, such as executable, debug companion or library. Left out for mapping files',
                    })
                    .exactOptional(),
                  features: z
                    .array(z.string())
                    .meta({
                      description:
                        'Debug features the file provides, such as symtab, debug, unwind, sources or mapping',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Extra data about the file, such as its features. Empty when not known',
                }),
            })
            .meta({
              description: 'Debug file created from the chunks. Only set when the state is ok',
            })
            .exactOptional(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDsyms: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        query: z.string().exactOptional(),
        debug_id: z.string().exactOptional(),
        code_id: z.string().exactOptional(),
        file_formats: z.array(z.string()).exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z.string().meta({ description: 'ID of the debug file' }),
          uuid: z.string().meta({ description: 'Debug ID without the age suffix, as a UUID' }),
          debugId: z.string().meta({ description: 'Debug ID of the file' }),
          codeId: z
            .string()
            .nullable()
            .meta({
              description:
                'Code ID of the file, such as the GNU build ID. Null when the file has none',
            }),
          cpuName: z
            .string()
            .meta({ description: 'CPU architecture of the file, such as x86_64 or arm64' }),
          objectName: z.string().meta({ description: 'Name of the object file' }),
          symbolType: z
            .string()
            .meta({
              description: 'Format of the file, such as macho, elf, pe, pdb, breakpad or proguard',
            }),
          headers: z
            .record(z.string(), z.string())
            .meta({ description: 'HTTP headers to download the file with, such as Content-Type' }),
          size: z.int().meta({ description: 'Size of the file in bytes' }),
          sha1: z.string().meta({ description: 'SHA-1 checksum of the file' }),
          dateCreated: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the file was uploaded (ISO 8601)' }),
          data: z
            .object({
              type: z
                .string()
                .meta({
                  description:
                    'Kind of the object, such as executable, debug companion or library. Left out for mapping files',
                })
                .exactOptional(),
              features: z
                .array(z.string())
                .meta({
                  description:
                    'Debug features the file provides, such as symtab, debug, unwind, sources or mapping',
                })
                .exactOptional(),
            })
            .meta({
              description: 'Extra data about the file, such as its features. Empty when not known',
            }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugFilesPreprodartifactsAssemble: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        checksum: z
          .string()
          .regex(/^[0-9a-f]{40}$/)
          .meta({ description: 'SHA-1 checksum of the whole build file.' }),
        chunks: z
          .array(z.string().regex(/^[0-9a-f]{40}$/))
          .meta({
            description:
              "SHA-1 checksums of the file's chunks, in order. Upload missing chunks with the chunk upload endpoint first.",
          }),
        build_configuration: z
          .string()
          .meta({ description: 'Name of the build configuration, such as `Release` or `Debug`.' })
          .exactOptional(),
        release_notes: z
          .string()
          .meta({ description: 'Release notes to show with the build.' })
          .exactOptional(),
        install_groups: z
          .array(z.string().min(1).max(255))
          .min(1)
          .max(16)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Install groups that can install the build.' })
          .exactOptional(),
        head_sha: z
          .string()
          .regex(/^(|[0-9a-f]{40})$/)
          .meta({ description: 'SHA of the commit the build was made from.' })
          .exactOptional(),
        base_sha: z
          .string()
          .regex(/^(|[0-9a-f]{40})$/)
          .meta({
            description:
              'SHA of the commit to compare against, such as the merge base of a pull request. Requires `head_sha`.',
          })
          .exactOptional(),
        provider: z
          .string()
          .max(255)
          .meta({ description: 'VCS provider of the repository, such as `github`.' })
          .exactOptional(),
        head_repo_name: z
          .string()
          .max(255)
          .meta({
            description: 'Name of the repository the build was made from, such as `owner/repo`.',
          })
          .exactOptional(),
        base_repo_name: z
          .string()
          .max(255)
          .meta({ description: 'Name of the repository of the base commit, such as `owner/repo`.' })
          .exactOptional(),
        head_ref: z
          .string()
          .regex(
            /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
          )
          .max(255)
          .meta({ description: 'Branch or ref the build was made from, such as `feature/xyz`.' })
          .exactOptional(),
        base_ref: z
          .string()
          .regex(
            /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
          )
          .max(255)
          .meta({ description: 'Branch or ref of the base commit, such as `main`.' })
          .exactOptional(),
        pr_number: z
          .int()
          .min(1)
          .meta({ description: 'Number of the pull request the build belongs to.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        state: z
          .string()
          .meta({
            description:
              'State of the build file: not_found if chunks are missing or none were sent, created once the build is queued for assembly',
          }),
        missingChunks: z
          .array(z.string())
          .meta({ description: "Checksums of the chunks the server doesn't have yet" }),
        artifactUrl: z
          .url()
          .meta({ description: 'URL of the build in Sentry. Only set when the state is created' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugFilters: t.procedure
    .input(z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }))
    .output(
      z.array(
        z.object({
          id: z
            .string()
            .meta({
              description:
                'ID of the inbound filter, such as browser-extensions or legacy-browsers',
            }),
          active: z
            .union([z.boolean(), z.array(z.string())])
            .meta({
              description:
                'Whether the filter is on. For legacy-browsers, the list of browsers it filters',
            }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugFiltersFilterId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        filter_id: z.string(),
        active: z
          .boolean()
          .meta({
            description:
              'Toggle the browser-extensions, localhost, filtered-transaction, or web-crawlers filter on or off.',
          })
          .exactOptional(),
        subfilters: z
          .array(
            z
              .enum([
                'ie',
                'edge',
                'safari',
                'firefox',
                'chrome',
                'opera',
                'android',
                'opera_mini',
                'ie_pre_9',
                'ie9',
                'ie10',
                'ie11',
                'opera_pre_15',
                'android_pre_4',
                'safari_pre_6',
                'opera_mini_pre_8',
                'edge_pre_79',
              ])
              .meta({
                description:
                  '* `ie`\n* `edge`\n* `safari`\n* `firefox`\n* `chrome`\n* `opera`\n* `android`\n* `opera_mini`\n* `ie_pre_9`\n* `ie9`\n* `ie10`\n* `ie11`\n* `opera_pre_15`\n* `android_pre_4`\n* `safari_pre_6`\n* `opera_mini_pre_8`\n* `edge_pre_79`',
              }),
          )
          .meta({
            description:
              '\nSpecifies which legacy browser filters should be active. Anything excluded from the list will be\ndisabled. The options are:\n- `ie` - Internet Explorer Version 11 and lower\n- `edge` - Edge Version 110 and lower\n- `safari` - Safari Version 15 and lower\n- `firefox` - Firefox Version 110 and lower\n- `chrome` - Chrome Version 110 and lower\n- `opera` - Opera Version 99 and lower\n- `android` - Android Version 3 and lower\n- `opera_mini` - Opera Mini Version 34 and lower\n\nDeprecated options:\n- `ie_pre_9` - Internet Explorer Version 8 and lower\n- `ie9` - Internet Explorer Version 9\n- `ie10` - Internet Explorer Version 10\n- `ie11` - Internet Explorer Version 11\n- `safari_pre_6` - Safari Version 5 and lower\n- `opera_pre_15` - Opera Version 14 and lower\n- `opera_mini_pre_8` - Opera Mini Version 8 and lower\n- `android_pre_4` - Android Version 3 and lower\n- `edge_pre_79` - Edge Version 18 and lower (non Chromium based)\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugKeys: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        cursor: z.string().min(1).exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z
          .object({
            id: z.string().meta({ description: 'ID of the client key, same as its public key' }),
            name: z.string().meta({ description: 'Name of the client key' }),
            label: z.string().meta({ description: 'Name of the client key, same as name' }),
            public: z.string().nullable().meta({ description: 'Public key' }),
            secret: z.string().nullable().meta({ description: 'Secret key' }),
            projectId: z.int().meta({ description: 'ID of the project the key belongs to' }),
            isActive: z.boolean().meta({ description: 'Whether the client key accepts events' }),
            rateLimit: z
              .object({
                window: z.int().meta({ description: 'Rate limit window in seconds' }),
                count: z.int().meta({ description: 'Number of events accepted per window' }),
              })
              .nullable()
              .meta({
                description: "Rate limit for events sent with the key. Null when there's none",
              }),
            dsn: z
              .object({
                secret: z.url().meta({ description: 'DSN that includes the secret key' }),
                public: z.url().meta({ description: 'Public DSN to configure SDKs with' }),
                csp: z.url().meta({ description: 'Endpoint for Content Security Policy reports' }),
                security: z.url().meta({ description: 'Endpoint for security reports' }),
                minidump: z.url().meta({ description: 'Endpoint for minidump crash reports' }),
                nel: z.url().meta({ description: 'Endpoint for Network Error Logging reports' }),
                unreal: z.url().meta({ description: 'Endpoint for Unreal Engine crash reports' }),
                crons: z.url().meta({ description: 'Endpoint for cron monitor check-ins' }),
                cdn: z.url().meta({ description: 'URL of the JavaScript SDK Loader script' }),
                playstation: z
                  .url()
                  .meta({ description: 'Endpoint for PlayStation crash reports' }),
                integration: z
                  .url()
                  .meta({
                    description:
                      'Base URL for integration endpoints, such as the OpenTelemetry endpoints',
                  }),
                otlp_traces: z
                  .url()
                  .meta({ description: 'OpenTelemetry (OTLP) endpoint for traces' }),
                otlp_logs: z.url().meta({ description: 'OpenTelemetry (OTLP) endpoint for logs' }),
              })
              .meta({ description: 'DSN and ingestion endpoints for the key' }),
            browserSdkVersion: z
              .string()
              .meta({ description: 'JavaScript SDK version the Loader serves' }),
            browserSdk: z
              .object({
                choices: z
                  .array(z.array(z.string()))
                  .meta({
                    description:
                      'JavaScript SDK versions the Loader can serve, as [value, label] pairs',
                  }),
              })
              .meta({ description: 'JavaScript SDK versions the Loader can serve' }),
            dateCreated: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'When the client key was created (ISO 8601)' }),
            dynamicSdkLoaderOptions: z
              .object({
                hasReplay: z
                  .boolean()
                  .meta({ description: 'Whether the Loader enables Session Replay' }),
                hasPerformance: z
                  .boolean()
                  .meta({ description: 'Whether the Loader enables tracing' }),
                hasDebug: z
                  .boolean()
                  .meta({ description: 'Whether the Loader loads the debug bundle' }),
                hasFeedback: z
                  .boolean()
                  .meta({ description: 'Whether the Loader enables User Feedback' }),
                hasLogsAndMetrics: z
                  .boolean()
                  .meta({ description: 'Whether the Loader enables logs and metrics' }),
              })
              .meta({ description: 'Features the JavaScript SDK Loader enables' }),
            useCase: z
              .string()
              .meta({
                description:
                  'What the key is used for, such as user or profiling. Only included for superusers',
              })
              .exactOptional(),
          })
          .meta({ description: 'This represents a Sentry Project Client Key.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugKeys: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        name: z
          .string()
          .max(64)
          .nullable()
          .meta({
            description:
              'The optional name of the key. If not provided it will be automatically generated.',
          })
          .exactOptional(),
        rateLimit: z
          .object({
            count: z.int().min(0).nullable().exactOptional(),
            window: z.int().min(0).max(86400).nullable().exactOptional(),
          })
          .meta({
            description:
              'Applies a rate limit to cap the number of errors accepted during a given time window. To\ndisable entirely set `rateLimit` to null.\n```json\n{\n    "rateLimit": {\n        "window": 7200, // time in seconds\n        "count": 1000 // error cap\n    }\n}\n```',
          })
          .exactOptional(),
        useCase: z
          .enum(['user', 'profiling', 'tempest', 'demo'])
          .default('user')
          .meta({ description: '* `user`\n* `profiling`\n* `tempest`\n* `demo`' })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          id: z.string().meta({ description: 'ID of the client key, same as its public key' }),
          name: z.string().meta({ description: 'Name of the client key' }),
          label: z.string().meta({ description: 'Name of the client key, same as name' }),
          public: z.string().nullable().meta({ description: 'Public key' }),
          secret: z.string().nullable().meta({ description: 'Secret key' }),
          projectId: z.int().meta({ description: 'ID of the project the key belongs to' }),
          isActive: z.boolean().meta({ description: 'Whether the client key accepts events' }),
          rateLimit: z
            .object({
              window: z.int().meta({ description: 'Rate limit window in seconds' }),
              count: z.int().meta({ description: 'Number of events accepted per window' }),
            })
            .nullable()
            .meta({
              description: "Rate limit for events sent with the key. Null when there's none",
            }),
          dsn: z
            .object({
              secret: z.url().meta({ description: 'DSN that includes the secret key' }),
              public: z.url().meta({ description: 'Public DSN to configure SDKs with' }),
              csp: z.url().meta({ description: 'Endpoint for Content Security Policy reports' }),
              security: z.url().meta({ description: 'Endpoint for security reports' }),
              minidump: z.url().meta({ description: 'Endpoint for minidump crash reports' }),
              nel: z.url().meta({ description: 'Endpoint for Network Error Logging reports' }),
              unreal: z.url().meta({ description: 'Endpoint for Unreal Engine crash reports' }),
              crons: z.url().meta({ description: 'Endpoint for cron monitor check-ins' }),
              cdn: z.url().meta({ description: 'URL of the JavaScript SDK Loader script' }),
              playstation: z.url().meta({ description: 'Endpoint for PlayStation crash reports' }),
              integration: z
                .url()
                .meta({
                  description:
                    'Base URL for integration endpoints, such as the OpenTelemetry endpoints',
                }),
              otlp_traces: z
                .url()
                .meta({ description: 'OpenTelemetry (OTLP) endpoint for traces' }),
              otlp_logs: z.url().meta({ description: 'OpenTelemetry (OTLP) endpoint for logs' }),
            })
            .meta({ description: 'DSN and ingestion endpoints for the key' }),
          browserSdkVersion: z
            .string()
            .meta({ description: 'JavaScript SDK version the Loader serves' }),
          browserSdk: z
            .object({
              choices: z
                .array(z.array(z.string()))
                .meta({
                  description:
                    'JavaScript SDK versions the Loader can serve, as [value, label] pairs',
                }),
            })
            .meta({ description: 'JavaScript SDK versions the Loader can serve' }),
          dateCreated: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'When the client key was created (ISO 8601)' }),
          dynamicSdkLoaderOptions: z
            .object({
              hasReplay: z
                .boolean()
                .meta({ description: 'Whether the Loader enables Session Replay' }),
              hasPerformance: z
                .boolean()
                .meta({ description: 'Whether the Loader enables tracing' }),
              hasDebug: z
                .boolean()
                .meta({ description: 'Whether the Loader loads the debug bundle' }),
              hasFeedback: z
                .boolean()
                .meta({ description: 'Whether the Loader enables User Feedback' }),
              hasLogsAndMetrics: z
                .boolean()
                .meta({ description: 'Whether the Loader enables logs and metrics' }),
            })
            .meta({ description: 'Features the JavaScript SDK Loader enables' }),
          useCase: z
            .string()
            .meta({
              description:
                'What the key is used for, such as user or profiling. Only included for superusers',
            })
            .exactOptional(),
        })
        .meta({ description: 'This represents a Sentry Project Client Key.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        key_id: z.string(),
      }),
    )
    .output(
      z
        .object({
          id: z.string().meta({ description: 'ID of the client key, same as its public key' }),
          name: z.string().meta({ description: 'Name of the client key' }),
          label: z.string().meta({ description: 'Name of the client key, same as name' }),
          public: z.string().nullable().meta({ description: 'Public key' }),
          secret: z.string().nullable().meta({ description: 'Secret key' }),
          projectId: z.int().meta({ description: 'ID of the project the key belongs to' }),
          isActive: z.boolean().meta({ description: 'Whether the client key accepts events' }),
          rateLimit: z
            .object({
              window: z.int().meta({ description: 'Rate limit window in seconds' }),
              count: z.int().meta({ description: 'Number of events accepted per window' }),
            })
            .nullable()
            .meta({
              description: "Rate limit for events sent with the key. Null when there's none",
            }),
          dsn: z
            .object({
              secret: z.url().meta({ description: 'DSN that includes the secret key' }),
              public: z.url().meta({ description: 'Public DSN to configure SDKs with' }),
              csp: z.url().meta({ description: 'Endpoint for Content Security Policy reports' }),
              security: z.url().meta({ description: 'Endpoint for security reports' }),
              minidump: z.url().meta({ description: 'Endpoint for minidump crash reports' }),
              nel: z.url().meta({ description: 'Endpoint for Network Error Logging reports' }),
              unreal: z.url().meta({ description: 'Endpoint for Unreal Engine crash reports' }),
              crons: z.url().meta({ description: 'Endpoint for cron monitor check-ins' }),
              cdn: z.url().meta({ description: 'URL of the JavaScript SDK Loader script' }),
              playstation: z.url().meta({ description: 'Endpoint for PlayStation crash reports' }),
              integration: z
                .url()
                .meta({
                  description:
                    'Base URL for integration endpoints, such as the OpenTelemetry endpoints',
                }),
              otlp_traces: z
                .url()
                .meta({ description: 'OpenTelemetry (OTLP) endpoint for traces' }),
              otlp_logs: z.url().meta({ description: 'OpenTelemetry (OTLP) endpoint for logs' }),
            })
            .meta({ description: 'DSN and ingestion endpoints for the key' }),
          browserSdkVersion: z
            .string()
            .meta({ description: 'JavaScript SDK version the Loader serves' }),
          browserSdk: z
            .object({
              choices: z
                .array(z.array(z.string()))
                .meta({
                  description:
                    'JavaScript SDK versions the Loader can serve, as [value, label] pairs',
                }),
            })
            .meta({ description: 'JavaScript SDK versions the Loader can serve' }),
          dateCreated: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'When the client key was created (ISO 8601)' }),
          dynamicSdkLoaderOptions: z
            .object({
              hasReplay: z
                .boolean()
                .meta({ description: 'Whether the Loader enables Session Replay' }),
              hasPerformance: z
                .boolean()
                .meta({ description: 'Whether the Loader enables tracing' }),
              hasDebug: z
                .boolean()
                .meta({ description: 'Whether the Loader loads the debug bundle' }),
              hasFeedback: z
                .boolean()
                .meta({ description: 'Whether the Loader enables User Feedback' }),
              hasLogsAndMetrics: z
                .boolean()
                .meta({ description: 'Whether the Loader enables logs and metrics' }),
            })
            .meta({ description: 'Features the JavaScript SDK Loader enables' }),
          useCase: z
            .string()
            .meta({
              description:
                'What the key is used for, such as user or profiling. Only included for superusers',
            })
            .exactOptional(),
        })
        .meta({ description: 'This represents a Sentry Project Client Key.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        key_id: z.string(),
        name: z.string().meta({ description: 'The name for the client key' }).exactOptional(),
        isActive: z
          .boolean()
          .meta({ description: 'Activate or deactivate the client key.' })
          .exactOptional(),
        rateLimit: z
          .object({
            count: z.int().min(0).nullable().exactOptional(),
            window: z.int().min(0).max(86400).nullable().exactOptional(),
          })
          .meta({
            description:
              'Applies a rate limit to cap the number of errors accepted during a given time window. To\ndisable entirely set `rateLimit` to null.\n```json\n{\n    "rateLimit": {\n        "window": 7200, // time in seconds\n        "count": 1000 // error cap\n    }\n}\n```',
          })
          .exactOptional(),
        browserSdkVersion: z
          .enum(['latest', '7.x'])
          .meta({
            description:
              'The Sentry Javascript SDK version to use. The currently supported options are:\n\n* `latest` - Most recent version\n* `7.x` - Version 7 releases',
          })
          .exactOptional(),
        dynamicSdkLoaderOptions: z
          .object({
            hasReplay: z.boolean().exactOptional(),
            hasPerformance: z.boolean().exactOptional(),
            hasDebug: z.boolean().exactOptional(),
            hasFeedback: z.boolean().exactOptional(),
            hasLogsAndMetrics: z.boolean().exactOptional(),
          })
          .meta({
            description:
              'Configures multiple options for the Javascript Loader Script.\n- `Performance Monitoring`\n- `Debug Bundles & Logging`\n- `Session Replay` - Note that the loader will load the ES6 bundle instead of the ES5 bundle.\n- `User Feedback` - Note that the loader will load the ES6 bundle instead of the ES5 bundle.\n- `Logs and Metrics` - Note that the loader will load the ES6 bundle instead of the ES5 bundle. Requires SDK >= 10.0.0.\n```json\n{\n    "dynamicSdkLoaderOptions": {\n        "hasReplay": true,\n        "hasPerformance": true,\n        "hasDebug": true,\n        "hasFeedback": true,\n        "hasLogsAndMetrics": true\n    }\n}\n```',
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          id: z.string().meta({ description: 'ID of the client key, same as its public key' }),
          name: z.string().meta({ description: 'Name of the client key' }),
          label: z.string().meta({ description: 'Name of the client key, same as name' }),
          public: z.string().nullable().meta({ description: 'Public key' }),
          secret: z.string().nullable().meta({ description: 'Secret key' }),
          projectId: z.int().meta({ description: 'ID of the project the key belongs to' }),
          isActive: z.boolean().meta({ description: 'Whether the client key accepts events' }),
          rateLimit: z
            .object({
              window: z.int().meta({ description: 'Rate limit window in seconds' }),
              count: z.int().meta({ description: 'Number of events accepted per window' }),
            })
            .nullable()
            .meta({
              description: "Rate limit for events sent with the key. Null when there's none",
            }),
          dsn: z
            .object({
              secret: z.url().meta({ description: 'DSN that includes the secret key' }),
              public: z.url().meta({ description: 'Public DSN to configure SDKs with' }),
              csp: z.url().meta({ description: 'Endpoint for Content Security Policy reports' }),
              security: z.url().meta({ description: 'Endpoint for security reports' }),
              minidump: z.url().meta({ description: 'Endpoint for minidump crash reports' }),
              nel: z.url().meta({ description: 'Endpoint for Network Error Logging reports' }),
              unreal: z.url().meta({ description: 'Endpoint for Unreal Engine crash reports' }),
              crons: z.url().meta({ description: 'Endpoint for cron monitor check-ins' }),
              cdn: z.url().meta({ description: 'URL of the JavaScript SDK Loader script' }),
              playstation: z.url().meta({ description: 'Endpoint for PlayStation crash reports' }),
              integration: z
                .url()
                .meta({
                  description:
                    'Base URL for integration endpoints, such as the OpenTelemetry endpoints',
                }),
              otlp_traces: z
                .url()
                .meta({ description: 'OpenTelemetry (OTLP) endpoint for traces' }),
              otlp_logs: z.url().meta({ description: 'OpenTelemetry (OTLP) endpoint for logs' }),
            })
            .meta({ description: 'DSN and ingestion endpoints for the key' }),
          browserSdkVersion: z
            .string()
            .meta({ description: 'JavaScript SDK version the Loader serves' }),
          browserSdk: z
            .object({
              choices: z
                .array(z.array(z.string()))
                .meta({
                  description:
                    'JavaScript SDK versions the Loader can serve, as [value, label] pairs',
                }),
            })
            .meta({ description: 'JavaScript SDK versions the Loader can serve' }),
          dateCreated: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'When the client key was created (ISO 8601)' }),
          dynamicSdkLoaderOptions: z
            .object({
              hasReplay: z
                .boolean()
                .meta({ description: 'Whether the Loader enables Session Replay' }),
              hasPerformance: z
                .boolean()
                .meta({ description: 'Whether the Loader enables tracing' }),
              hasDebug: z
                .boolean()
                .meta({ description: 'Whether the Loader loads the debug bundle' }),
              hasFeedback: z
                .boolean()
                .meta({ description: 'Whether the Loader enables User Feedback' }),
              hasLogsAndMetrics: z
                .boolean()
                .meta({ description: 'Whether the Loader enables logs and metrics' }),
            })
            .meta({ description: 'Features the JavaScript SDK Loader enables' }),
          useCase: z
            .string()
            .meta({
              description:
                'What the key is used for, such as user or profiling. Only included for superusers',
            })
            .exactOptional(),
        })
        .meta({ description: 'This represents a Sentry Project Client Key.' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        key_id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugMembers: t.procedure
    .input(z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }))
    .output(
      z.array(
        z.object({
          externalUsers: z
            .array(
              z.object({
                externalId: z
                  .string()
                  .meta({ description: 'ID of the user or team in the provider' })
                  .exactOptional(),
                userId: z
                  .string()
                  .meta({ description: 'ID of the Sentry user. Only set for user mappings' })
                  .exactOptional(),
                teamId: z
                  .string()
                  .meta({ description: 'ID of the Sentry team. Only set for team mappings' })
                  .exactOptional(),
                id: z.string().meta({ description: 'ID of the external actor mapping' }),
                provider: z
                  .string()
                  .meta({ description: 'Provider of the external actor, such as github or slack' }),
                externalName: z
                  .string()
                  .meta({
                    description: 'Name of the user or team in the provider, such as @octocat',
                  }),
                integrationId: z
                  .string()
                  .meta({ description: 'ID of the integration the mapping belongs to' }),
              }),
            )
            .meta({
              description:
                "Users in external providers, such as Slack or GitHub, linked to the member's user. Included only when requested",
            })
            .exactOptional(),
          id: z.string().meta({ description: 'Organization member ID' }),
          email: z
            .string()
            .meta({
              description:
                "Email address of the member's user, or the invited email address if they have no account yet",
            }),
          name: z
            .string()
            .meta({
              description:
                "Display name of the member's user, or their email address if they have no account yet",
            }),
          user: z
            .object({
              identities: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'SSO identity ID' }),
                    name: z
                      .string()
                      .meta({ description: "User's identifier at the auth provider" }),
                    organization: z
                      .object({
                        slug: z.string().meta({ description: 'Organization slug' }),
                        name: z.string().meta({ description: 'Organization name' }),
                      })
                      .meta({ description: 'Organization the auth provider belongs to' }),
                    provider: z
                      .object({
                        id: z
                          .string()
                          .meta({ description: 'Auth provider key, such as google or saml2' }),
                        name: z.string().meta({ description: 'Display name of the auth provider' }),
                      })
                      .meta({ description: 'Auth provider of the identity' }),
                    dateVerified: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description:
                          'When the identity was last verified by signing in through the auth provider',
                      }),
                    dateSynced: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description: 'When the identity was last synced from the auth provider',
                      }),
                  }),
                )
                .meta({
                  description:
                    'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                })
                .exactOptional(),
              avatar: z
                .object({
                  avatarType: z
                    .enum(['letter_avatar', 'upload', 'gravatar'])
                    .meta({ description: 'Avatar type' })
                    .exactOptional(),
                  avatarUuid: z
                    .string()
                    .regex(/^[0-9a-f]{32}$/)
                    .nullable()
                    .meta({ description: 'ID of the uploaded avatar image, or null' })
                    .exactOptional(),
                  avatarUrl: z
                    .string()
                    .nullable()
                    .meta({ description: 'URL of the avatar image, or null if none is set' })
                    .exactOptional(),
                })
                .meta({ description: 'User avatar' })
                .exactOptional(),
              authenticators: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'Authenticator ID' }),
                    type: z
                      .string()
                      .meta({
                        description: 'Authenticator type, such as totp, sms, u2f or recovery',
                      }),
                    name: z
                      .string()
                      .meta({ description: 'Display name of the authenticator type' }),
                    dateCreated: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'When the authenticator was added' }),
                    dateUsed: z.iso
                      .datetime({ offset: true })
                      .nullable()
                      .meta({ description: 'When the authenticator was last used, or null' }),
                  }),
                )
                .meta({
                  description:
                    'Two-factor authenticators of the user, without backup methods such as recovery codes',
                })
                .exactOptional(),
              canReset2fa: z
                .boolean()
                .meta({
                  description:
                    "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                })
                .exactOptional(),
              id: z
                .string()
                .regex(/^[0-9]+$/)
                .meta({ description: 'User ID' }),
              name: z
                .string()
                .meta({
                  description:
                    "Display name: the user's name, or their email or username if no name is set",
                }),
              username: z.string().meta({ description: 'Username' }),
              email: z.string().meta({ description: 'Primary email address' }),
              avatarUrl: z
                .string()
                .meta({ description: 'Gravatar URL for the primary email address' }),
              isActive: z.boolean().meta({ description: 'Whether the account is active' }),
              isSuspended: z
                .boolean()
                .meta({
                  description: "Whether the account is suspended. Suspended users can't sign in",
                }),
              hasPasswordAuth: z
                .boolean()
                .meta({ description: 'Whether the user has a password set' }),
              isManaged: z
                .boolean()
                .meta({
                  description:
                    'Whether the account is managed, which stops the user from changing their username, password and similar details',
                }),
              dateJoined: z.iso
                .datetime({ offset: true })
                .meta({ description: 'When the account was created' }),
              lastLogin: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({ description: 'When the user last signed in, or null' }),
              has2fa: z
                .boolean()
                .meta({ description: 'Whether the user has two-factor authentication enabled' }),
              lastActive: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({ description: 'When the user was last active, or null' }),
              isSuperuser: z.boolean().meta({ description: 'Whether the user is a superuser' }),
              isStaff: z.boolean().meta({ description: 'Whether the user has staff status' }),
              experiments: z
                .record(z.string(), z.string())
                .meta({ description: 'Deprecated. Always an empty object' }),
              emails: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'Email ID' }),
                    email: z.string().meta({ description: 'Email address' }),
                    is_verified: z
                      .boolean()
                      .meta({ description: 'Whether the email address is verified' }),
                  }),
                )
                .meta({
                  description:
                    'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                }),
            })
            .nullable()
            .meta({
              description:
                "The member's user. Null for invited members without an account, or if the user can't be found",
            }),
          orgRole: z.string().meta({ description: "ID of the member's organization role" }),
          pending: z
            .boolean()
            .meta({
              description:
                "Whether the member has no user account linked yet, as with an invite that hasn't been accepted",
            }),
          expired: z.boolean().meta({ description: "Whether the member's invite has expired" }),
          flags: z
            .object({
              'idp:provisioned': z
                .boolean()
                .meta({
                  description:
                    "Whether the member is provisioned and managed through the organization's identity provider (SCIM)",
                }),
              'idp:role-restricted': z
                .boolean()
                .meta({
                  description:
                    "Whether the member's organization role is set by the identity provider through SCIM",
                }),
              'sso:linked': z
                .boolean()
                .meta({
                  description:
                    "Whether the member has linked their account to the organization's SSO provider",
                }),
              'sso:invalid': z
                .boolean()
                .meta({ description: "Whether the member's SSO link is invalid" }),
              'member-limit:restricted': z
                .boolean()
                .meta({
                  description: "Whether the member is restricted by the plan's member limit",
                }),
              'partnership:restricted': z
                .boolean()
                .meta({
                  description:
                    "Whether the member is managed by an active partnership and can't be changed until it ends",
                }),
            })
            .meta({ description: 'Member flags' }),
          dateCreated: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the member was added or invited' }),
          inviteStatus: z
            .enum(['approved', 'requested_to_be_invited', 'requested_to_join'])
            .nullable()
            .meta({ description: 'Invite status' }),
          inviterName: z
            .string()
            .nullable()
            .meta({ description: 'Name of the user who invited the member, or null' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlug: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        monitor_id_or_slug: z.string(),
      }),
    )
    .output(
      z.object({
        id: z.string().meta({ description: 'ID of the monitor' }),
        name: z.string().meta({ description: 'Name of the monitor' }),
        slug: z
          .string()
          .meta({ description: 'Slug that identifies the monitor in the organization' }),
        status: z
          .enum(['active', 'disabled', 'pending_deletion', 'deletion_in_progress'])
          .meta({ description: "Status of the monitor. Disabled monitors don't accept check-ins" }),
        isMuted: z
          .boolean()
          .meta({
            description: "Whether incidents are muted in all of the monitor's environments",
          }),
        isUpserting: z
          .boolean()
          .meta({ description: 'Whether the most recent check-in was an upsert check-in' }),
        config: z
          .object({
            schedule_type: z
              .enum(['crontab', 'interval'])
              .meta({ description: 'Type of schedule: crontab or interval' }),
            schedule: z
              .union([
                z.string(),
                z.array(
                  z.union([z.int(), z.enum(['year', 'month', 'week', 'day', 'hour', 'minute'])]),
                ),
              ])
              .meta({
                description:
                  'Schedule of the monitor: a crontab string, or a [value, unit] pair for intervals, such as [1, "day"]',
              }),
            checkin_margin: z
              .int()
              .nullable()
              .meta({
                description:
                  'How long in minutes after the expected check-in time to wait before the check-in counts as missed',
              }),
            max_runtime: z
              .int()
              .nullable()
              .meta({
                description:
                  'How long in minutes a check-in can stay in progress before it counts as failed',
              }),
            timezone: z
              .string()
              .nullable()
              .meta({
                description: 'Timezone the schedule is evaluated in, as a tz database name',
              }),
            failure_issue_threshold: z
              .int()
              .nullable()
              .meta({
                description:
                  'Number of consecutive missed or failed check-ins before an issue is created',
              }),
            recovery_threshold: z
              .int()
              .nullable()
              .meta({
                description:
                  'Number of consecutive successful check-ins before the issue is resolved',
              }),
            alert_rule_id: z
              .int()
              .nullable()
              .meta({ description: 'ID of the alert rule linked to the monitor' }),
          })
          .meta({ description: 'Configuration of the monitor' }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the monitor was created (ISO 8601)' }),
        project: z
          .object({
            stats: z
              .union([z.array(z.array(z.int())), z.record(z.string(), z.int())])
              .meta({
                description:
                  'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
              })
              .exactOptional(),
            transactionStats: z
              .array(z.array(z.int()))
              .meta({
                description:
                  'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
              })
              .exactOptional(),
            sessionStats: z
              .object({
                currentCrashFreeRate: z
                  .number()
                  .nullable()
                  .meta({
                    description:
                      "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                  }),
                previousCrashFreeRate: z
                  .number()
                  .nullable()
                  .meta({
                    description:
                      "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                  }),
                hasHealthData: z
                  .boolean()
                  .meta({ description: 'Whether the project has release health (session) data' }),
              })
              .meta({
                description:
                  'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
              })
              .exactOptional(),
            id: z
              .string()
              .regex(/^[0-9]+$/)
              .meta({ description: 'ID of the project' }),
            slug: z
              .string()
              .regex(/^[-a-zA-Z0-9_]+$/)
              .meta({ description: 'Slug of the project' }),
            name: z.string().meta({ description: 'Name of the project' }),
            platform: z.string().nullable().meta({ description: 'Platform of the project' }),
            dateCreated: z.iso
              .datetime({ offset: true })
              .meta({ description: 'When the project was created (ISO 8601)' }),
            isBookmarked: z
              .boolean()
              .meta({ description: 'Whether the requesting user bookmarked the project' }),
            isMember: z
              .boolean()
              .meta({
                description:
                  'Whether the requesting user is a member of a team with access to the project',
              }),
            features: z.array(z.string()).meta({ description: 'Features enabled for the project' }),
            firstEvent: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'When the project received its first event (ISO 8601)' }),
            firstTransactionEvent: z
              .boolean()
              .meta({ description: 'Whether the project has sent transactions' }),
            access: z
              .array(z.string())
              .meta({
                description:
                  'Scopes the requesting user has on the project through team membership and organization role',
              }),
            hasAccess: z
              .boolean()
              .meta({ description: 'Whether the requesting user has access to the project' }),
            hasFeedbacks: z
              .boolean()
              .meta({ description: 'Whether the project has sent user feedback' }),
            hasFlags: z
              .boolean()
              .meta({ description: 'Whether the project has sent feature flags' }),
            hasMinifiedStackTrace: z
              .boolean()
              .meta({
                description: 'Whether the project has sent an event with a minified stack trace',
              }),
            hasMonitors: z.boolean().meta({ description: 'Whether the project has cron monitors' }),
            hasNewFeedbacks: z
              .boolean()
              .meta({
                description:
                  'Whether the project has sent user feedback from the user feedback widget',
              }),
            hasProfiles: z.boolean().meta({ description: 'Whether the project has sent profiles' }),
            hasReplays: z.boolean().meta({ description: 'Whether the project has sent replays' }),
            hasSessions: z.boolean().meta({ description: 'Whether the project has sent sessions' }),
            hasInsightsHttp: z
              .boolean()
              .meta({
                description: 'Whether the project has sent HTTP request spans used by Insights',
              }),
            hasInsightsDb: z
              .boolean()
              .meta({
                description: 'Whether the project has sent database spans used by Insights',
              }),
            hasInsightsAssets: z
              .boolean()
              .meta({ description: 'Whether the project has sent asset spans used by Insights' }),
            hasInsightsAppStart: z
              .boolean()
              .meta({
                description: 'Whether the project has sent app start spans used by Insights',
              }),
            hasInsightsScreenLoad: z
              .boolean()
              .meta({
                description: 'Whether the project has sent screen load spans used by Insights',
              }),
            hasInsightsVitals: z
              .boolean()
              .meta({
                description: 'Whether the project has sent web vitals spans used by Insights',
              }),
            hasInsightsCaches: z
              .boolean()
              .meta({ description: 'Whether the project has sent cache spans used by Insights' }),
            hasInsightsQueues: z
              .boolean()
              .meta({ description: 'Whether the project has sent queue spans used by Insights' }),
            hasInsightsAgentMonitoring: z
              .boolean()
              .meta({
                description: 'Whether the project has sent AI agent spans used by Insights',
              }),
            hasInsightsMCP: z
              .boolean()
              .meta({ description: 'Whether the project has sent MCP spans used by Insights' }),
            hasLogs: z
              .boolean()
              .meta({
                description: 'Whether the project has sent logs. Always true outside sentry.io',
              }),
            hasTraceMetrics: z
              .boolean()
              .meta({
                description:
                  'Whether the project has sent trace metrics. Always true outside sentry.io',
              }),
            isInternal: z
              .boolean()
              .meta({ description: "Whether this is the Sentry install's own internal project" }),
            isPublic: z.boolean().meta({ description: 'Whether the project is public' }),
            avatar: z
              .object({
                avatarType: z
                  .enum(['letter_avatar', 'upload', 'gravatar'])
                  .meta({ description: 'Avatar type' })
                  .exactOptional(),
                avatarUuid: z
                  .string()
                  .regex(/^[0-9a-f]{32}$/)
                  .nullable()
                  .meta({ description: 'ID of the uploaded avatar image, or null' })
                  .exactOptional(),
                avatarUrl: z
                  .string()
                  .nullable()
                  .meta({ description: 'URL of the avatar image, or null if none is set' })
                  .exactOptional(),
              })
              .meta({ description: 'Avatar of the project. Always a letter avatar' }),
            color: z
              .string()
              .meta({
                description:
                  'Hex color code for the project, derived from its slug unless set explicitly',
              }),
            status: z
              .string()
              .meta({ description: 'Status of the project: active, deleted, or unknown' }),
          })
          .meta({ description: 'Project the monitor belongs to' }),
        environments: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Name of the environment' }),
              status: z
                .enum([
                  'active',
                  'disabled',
                  'pending_deletion',
                  'deletion_in_progress',
                  'ok',
                  'error',
                ])
                .meta({ description: 'Status of the monitor in the environment' }),
              isMuted: z
                .boolean()
                .meta({
                  description: 'Whether incidents are muted for the monitor in the environment',
                }),
              dateCreated: z.iso
                .datetime({ offset: true })
                .meta({ description: 'When the monitor was created (ISO 8601)' }),
              lastCheckIn: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({
                  description:
                    'When the most recent check-in was received, not counting missed check-ins (ISO 8601)',
                }),
              nextCheckIn: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({ description: 'When the next check-in is expected (ISO 8601)' }),
              nextCheckInLatest: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({
                  description:
                    'Latest time the next check-in can arrive before it counts as missed (ISO 8601)',
                }),
              activeIncident: z
                .object({
                  startingTimestamp: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ description: 'When the incident started (ISO 8601)' }),
                  resolvingTimestamp: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ description: 'When the incident was resolved (ISO 8601)' }),
                  brokenNotice: z
                    .object({
                      userNotifiedTimestamp: z.iso
                        .datetime({ offset: true })
                        .nullable()
                        .meta({
                          description:
                            'When users were notified that the monitor environment looks broken (ISO 8601)',
                        }),
                      environmentMutedTimestamp: z.iso
                        .datetime({ offset: true })
                        .nullable()
                        .meta({
                          description: 'When the broken monitor environment was muted (ISO 8601)',
                        }),
                    })
                    .nullable()
                    .meta({
                      description:
                        "Details of the broken monitor notice for the incident. Null when there's none",
                    }),
                })
                .nullable()
                .meta({
                  description:
                    "Unresolved incident for the monitor in the environment. Null when there's none",
                }),
            }),
          )
          .meta({ description: 'Environments the monitor has received check-ins for' }),
        owner: z
          .object({
            type: z
              .enum(['user', 'team'])
              .meta({ description: 'Whether the actor is a user or a team' }),
            id: z.string().meta({ description: 'ID of the user or team' }),
            name: z.string().meta({ description: 'Display name of the user, or slug of the team' }),
            email: z
              .string()
              .meta({ description: 'Email address of the user. Only set for users' })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: "Team or user that owns the monitor. Null when there's no owner" }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlug: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        monitor_id_or_slug: z.string(),
        project: z
          .string()
          .meta({ description: 'The project ID or slug to associate the monitor to.' }),
        name: z
          .string()
          .max(128)
          .meta({
            description:
              'Name of the monitor. Used for notifications. If not set the slug will be derived from your monitor name.',
          }),
        config: z
          .object({
            schedule_type: z
              .enum(['crontab', 'interval'])
              .meta({
                description:
                  'Currently supports "crontab" or "interval"\n\n* `crontab`\n* `interval`',
              })
              .exactOptional(),
            schedule: z
              .any()
              .meta({
                description:
                  "Varies depending on the schedule_type. Is either a crontab string, or a 2 element tuple for intervals (e.g. [1, 'day'])",
              }),
            checkin_margin: z
              .int()
              .min(1)
              .max(40320)
              .nullable()
              .meta({
                description:
                  'How long (in minutes) after the expected checkin time will we wait until we consider the checkin to have been missed.',
              })
              .exactOptional(),
            max_runtime: z
              .int()
              .min(1)
              .max(10080)
              .nullable()
              .meta({
                description:
                  'How long (in minutes) is the checkin allowed to run for in CheckInStatus.IN_PROGRESS before it is considered failed. Maximum 10080 (7 days).',
              })
              .exactOptional(),
            timezone: z
              .enum([
                'Africa/Abidjan',
                'Africa/Accra',
                'Africa/Addis_Ababa',
                'Africa/Algiers',
                'Africa/Asmara',
                'Africa/Asmera',
                'Africa/Bamako',
                'Africa/Bangui',
                'Africa/Banjul',
                'Africa/Bissau',
                'Africa/Blantyre',
                'Africa/Brazzaville',
                'Africa/Bujumbura',
                'Africa/Cairo',
                'Africa/Casablanca',
                'Africa/Ceuta',
                'Africa/Conakry',
                'Africa/Dakar',
                'Africa/Dar_es_Salaam',
                'Africa/Djibouti',
                'Africa/Douala',
                'Africa/El_Aaiun',
                'Africa/Freetown',
                'Africa/Gaborone',
                'Africa/Harare',
                'Africa/Johannesburg',
                'Africa/Juba',
                'Africa/Kampala',
                'Africa/Khartoum',
                'Africa/Kigali',
                'Africa/Kinshasa',
                'Africa/Lagos',
                'Africa/Libreville',
                'Africa/Lome',
                'Africa/Luanda',
                'Africa/Lubumbashi',
                'Africa/Lusaka',
                'Africa/Malabo',
                'Africa/Maputo',
                'Africa/Maseru',
                'Africa/Mbabane',
                'Africa/Mogadishu',
                'Africa/Monrovia',
                'Africa/Nairobi',
                'Africa/Ndjamena',
                'Africa/Niamey',
                'Africa/Nouakchott',
                'Africa/Ouagadougou',
                'Africa/Porto-Novo',
                'Africa/Sao_Tome',
                'Africa/Timbuktu',
                'Africa/Tripoli',
                'Africa/Tunis',
                'Africa/Windhoek',
                'America/Adak',
                'America/Anchorage',
                'America/Anguilla',
                'America/Antigua',
                'America/Araguaina',
                'America/Argentina/Buenos_Aires',
                'America/Argentina/Catamarca',
                'America/Argentina/ComodRivadavia',
                'America/Argentina/Cordoba',
                'America/Argentina/Jujuy',
                'America/Argentina/La_Rioja',
                'America/Argentina/Mendoza',
                'America/Argentina/Rio_Gallegos',
                'America/Argentina/Salta',
                'America/Argentina/San_Juan',
                'America/Argentina/San_Luis',
                'America/Argentina/Tucuman',
                'America/Argentina/Ushuaia',
                'America/Aruba',
                'America/Asuncion',
                'America/Atikokan',
                'America/Atka',
                'America/Bahia',
                'America/Bahia_Banderas',
                'America/Barbados',
                'America/Belem',
                'America/Belize',
                'America/Blanc-Sablon',
                'America/Boa_Vista',
                'America/Bogota',
                'America/Boise',
                'America/Buenos_Aires',
                'America/Cambridge_Bay',
                'America/Campo_Grande',
                'America/Cancun',
                'America/Caracas',
                'America/Catamarca',
                'America/Cayenne',
                'America/Cayman',
                'America/Chicago',
                'America/Chihuahua',
                'America/Ciudad_Juarez',
                'America/Coral_Harbour',
                'America/Cordoba',
                'America/Costa_Rica',
                'America/Coyhaique',
                'America/Creston',
                'America/Cuiaba',
                'America/Curacao',
                'America/Danmarkshavn',
                'America/Dawson',
                'America/Dawson_Creek',
                'America/Denver',
                'America/Detroit',
                'America/Dominica',
                'America/Edmonton',
                'America/Eirunepe',
                'America/El_Salvador',
                'America/Ensenada',
                'America/Fort_Nelson',
                'America/Fort_Wayne',
                'America/Fortaleza',
                'America/Glace_Bay',
                'America/Godthab',
                'America/Goose_Bay',
                'America/Grand_Turk',
                'America/Grenada',
                'America/Guadeloupe',
                'America/Guatemala',
                'America/Guayaquil',
                'America/Guyana',
                'America/Halifax',
                'America/Havana',
                'America/Hermosillo',
                'America/Indiana/Indianapolis',
                'America/Indiana/Knox',
                'America/Indiana/Marengo',
                'America/Indiana/Petersburg',
                'America/Indiana/Tell_City',
                'America/Indiana/Vevay',
                'America/Indiana/Vincennes',
                'America/Indiana/Winamac',
                'America/Indianapolis',
                'America/Inuvik',
                'America/Iqaluit',
                'America/Jamaica',
                'America/Jujuy',
                'America/Juneau',
                'America/Kentucky/Louisville',
                'America/Kentucky/Monticello',
                'America/Knox_IN',
                'America/Kralendijk',
                'America/La_Paz',
                'America/Lima',
                'America/Los_Angeles',
                'America/Louisville',
                'America/Lower_Princes',
                'America/Maceio',
                'America/Managua',
                'America/Manaus',
                'America/Marigot',
                'America/Martinique',
                'America/Matamoros',
                'America/Mazatlan',
                'America/Mendoza',
                'America/Menominee',
                'America/Merida',
                'America/Metlakatla',
                'America/Mexico_City',
                'America/Miquelon',
                'America/Moncton',
                'America/Monterrey',
                'America/Montevideo',
                'America/Montreal',
                'America/Montserrat',
                'America/Nassau',
                'America/New_York',
                'America/Nipigon',
                'America/Nome',
                'America/Noronha',
                'America/North_Dakota/Beulah',
                'America/North_Dakota/Center',
                'America/North_Dakota/New_Salem',
                'America/Nuuk',
                'America/Ojinaga',
                'America/Panama',
                'America/Pangnirtung',
                'America/Paramaribo',
                'America/Phoenix',
                'America/Port-au-Prince',
                'America/Port_of_Spain',
                'America/Porto_Acre',
                'America/Porto_Velho',
                'America/Puerto_Rico',
                'America/Punta_Arenas',
                'America/Rainy_River',
                'America/Rankin_Inlet',
                'America/Recife',
                'America/Regina',
                'America/Resolute',
                'America/Rio_Branco',
                'America/Rosario',
                'America/Santa_Isabel',
                'America/Santarem',
                'America/Santiago',
                'America/Santo_Domingo',
                'America/Sao_Paulo',
                'America/Scoresbysund',
                'America/Shiprock',
                'America/Sitka',
                'America/St_Barthelemy',
                'America/St_Johns',
                'America/St_Kitts',
                'America/St_Lucia',
                'America/St_Thomas',
                'America/St_Vincent',
                'America/Swift_Current',
                'America/Tegucigalpa',
                'America/Thule',
                'America/Thunder_Bay',
                'America/Tijuana',
                'America/Toronto',
                'America/Tortola',
                'America/Vancouver',
                'America/Virgin',
                'America/Whitehorse',
                'America/Winnipeg',
                'America/Yakutat',
                'America/Yellowknife',
                'Antarctica/Casey',
                'Antarctica/Davis',
                'Antarctica/DumontDUrville',
                'Antarctica/Macquarie',
                'Antarctica/Mawson',
                'Antarctica/McMurdo',
                'Antarctica/Palmer',
                'Antarctica/Rothera',
                'Antarctica/South_Pole',
                'Antarctica/Syowa',
                'Antarctica/Troll',
                'Antarctica/Vostok',
                'Arctic/Longyearbyen',
                'Asia/Aden',
                'Asia/Almaty',
                'Asia/Amman',
                'Asia/Anadyr',
                'Asia/Aqtau',
                'Asia/Aqtobe',
                'Asia/Ashgabat',
                'Asia/Ashkhabad',
                'Asia/Atyrau',
                'Asia/Baghdad',
                'Asia/Bahrain',
                'Asia/Baku',
                'Asia/Bangkok',
                'Asia/Barnaul',
                'Asia/Beirut',
                'Asia/Bishkek',
                'Asia/Brunei',
                'Asia/Calcutta',
                'Asia/Chita',
                'Asia/Choibalsan',
                'Asia/Chongqing',
                'Asia/Chungking',
                'Asia/Colombo',
                'Asia/Dacca',
                'Asia/Damascus',
                'Asia/Dhaka',
                'Asia/Dili',
                'Asia/Dubai',
                'Asia/Dushanbe',
                'Asia/Famagusta',
                'Asia/Gaza',
                'Asia/Harbin',
                'Asia/Hebron',
                'Asia/Ho_Chi_Minh',
                'Asia/Hong_Kong',
                'Asia/Hovd',
                'Asia/Irkutsk',
                'Asia/Istanbul',
                'Asia/Jakarta',
                'Asia/Jayapura',
                'Asia/Jerusalem',
                'Asia/Kabul',
                'Asia/Kamchatka',
                'Asia/Karachi',
                'Asia/Kashgar',
                'Asia/Kathmandu',
                'Asia/Katmandu',
                'Asia/Khandyga',
                'Asia/Kolkata',
                'Asia/Krasnoyarsk',
                'Asia/Kuala_Lumpur',
                'Asia/Kuching',
                'Asia/Kuwait',
                'Asia/Macao',
                'Asia/Macau',
                'Asia/Magadan',
                'Asia/Makassar',
                'Asia/Manila',
                'Asia/Muscat',
                'Asia/Nicosia',
                'Asia/Novokuznetsk',
                'Asia/Novosibirsk',
                'Asia/Omsk',
                'Asia/Oral',
                'Asia/Phnom_Penh',
                'Asia/Pontianak',
                'Asia/Pyongyang',
                'Asia/Qatar',
                'Asia/Qostanay',
                'Asia/Qyzylorda',
                'Asia/Rangoon',
                'Asia/Riyadh',
                'Asia/Saigon',
                'Asia/Sakhalin',
                'Asia/Samarkand',
                'Asia/Seoul',
                'Asia/Shanghai',
                'Asia/Singapore',
                'Asia/Srednekolymsk',
                'Asia/Taipei',
                'Asia/Tashkent',
                'Asia/Tbilisi',
                'Asia/Tehran',
                'Asia/Tel_Aviv',
                'Asia/Thimbu',
                'Asia/Thimphu',
                'Asia/Tokyo',
                'Asia/Tomsk',
                'Asia/Ujung_Pandang',
                'Asia/Ulaanbaatar',
                'Asia/Ulan_Bator',
                'Asia/Urumqi',
                'Asia/Ust-Nera',
                'Asia/Vientiane',
                'Asia/Vladivostok',
                'Asia/Yakutsk',
                'Asia/Yangon',
                'Asia/Yekaterinburg',
                'Asia/Yerevan',
                'Atlantic/Azores',
                'Atlantic/Bermuda',
                'Atlantic/Canary',
                'Atlantic/Cape_Verde',
                'Atlantic/Faeroe',
                'Atlantic/Faroe',
                'Atlantic/Jan_Mayen',
                'Atlantic/Madeira',
                'Atlantic/Reykjavik',
                'Atlantic/South_Georgia',
                'Atlantic/St_Helena',
                'Atlantic/Stanley',
                'Australia/ACT',
                'Australia/Adelaide',
                'Australia/Brisbane',
                'Australia/Broken_Hill',
                'Australia/Canberra',
                'Australia/Currie',
                'Australia/Darwin',
                'Australia/Eucla',
                'Australia/Hobart',
                'Australia/LHI',
                'Australia/Lindeman',
                'Australia/Lord_Howe',
                'Australia/Melbourne',
                'Australia/NSW',
                'Australia/North',
                'Australia/Perth',
                'Australia/Queensland',
                'Australia/South',
                'Australia/Sydney',
                'Australia/Tasmania',
                'Australia/Victoria',
                'Australia/West',
                'Australia/Yancowinna',
                'Brazil/Acre',
                'Brazil/DeNoronha',
                'Brazil/East',
                'Brazil/West',
                'CET',
                'CST6CDT',
                'Canada/Atlantic',
                'Canada/Central',
                'Canada/Eastern',
                'Canada/Mountain',
                'Canada/Newfoundland',
                'Canada/Pacific',
                'Canada/Saskatchewan',
                'Canada/Yukon',
                'Chile/Continental',
                'Chile/EasterIsland',
                'Cuba',
                'EET',
                'EST',
                'EST5EDT',
                'Egypt',
                'Eire',
                'Etc/GMT',
                'Etc/GMT+0',
                'Etc/GMT+1',
                'Etc/GMT+10',
                'Etc/GMT+11',
                'Etc/GMT+12',
                'Etc/GMT+2',
                'Etc/GMT+3',
                'Etc/GMT+4',
                'Etc/GMT+5',
                'Etc/GMT+6',
                'Etc/GMT+7',
                'Etc/GMT+8',
                'Etc/GMT+9',
                'Etc/GMT-0',
                'Etc/GMT-1',
                'Etc/GMT-10',
                'Etc/GMT-11',
                'Etc/GMT-12',
                'Etc/GMT-13',
                'Etc/GMT-14',
                'Etc/GMT-2',
                'Etc/GMT-3',
                'Etc/GMT-4',
                'Etc/GMT-5',
                'Etc/GMT-6',
                'Etc/GMT-7',
                'Etc/GMT-8',
                'Etc/GMT-9',
                'Etc/GMT0',
                'Etc/Greenwich',
                'Etc/UCT',
                'Etc/UTC',
                'Etc/Universal',
                'Etc/Zulu',
                'Europe/Amsterdam',
                'Europe/Andorra',
                'Europe/Astrakhan',
                'Europe/Athens',
                'Europe/Belfast',
                'Europe/Belgrade',
                'Europe/Berlin',
                'Europe/Bratislava',
                'Europe/Brussels',
                'Europe/Bucharest',
                'Europe/Budapest',
                'Europe/Busingen',
                'Europe/Chisinau',
                'Europe/Copenhagen',
                'Europe/Dublin',
                'Europe/Gibraltar',
                'Europe/Guernsey',
                'Europe/Helsinki',
                'Europe/Isle_of_Man',
                'Europe/Istanbul',
                'Europe/Jersey',
                'Europe/Kaliningrad',
                'Europe/Kiev',
                'Europe/Kirov',
                'Europe/Kyiv',
                'Europe/Lisbon',
                'Europe/Ljubljana',
                'Europe/London',
                'Europe/Luxembourg',
                'Europe/Madrid',
                'Europe/Malta',
                'Europe/Mariehamn',
                'Europe/Minsk',
                'Europe/Monaco',
                'Europe/Moscow',
                'Europe/Nicosia',
                'Europe/Oslo',
                'Europe/Paris',
                'Europe/Podgorica',
                'Europe/Prague',
                'Europe/Riga',
                'Europe/Rome',
                'Europe/Samara',
                'Europe/San_Marino',
                'Europe/Sarajevo',
                'Europe/Saratov',
                'Europe/Simferopol',
                'Europe/Skopje',
                'Europe/Sofia',
                'Europe/Stockholm',
                'Europe/Tallinn',
                'Europe/Tirane',
                'Europe/Tiraspol',
                'Europe/Ulyanovsk',
                'Europe/Uzhgorod',
                'Europe/Vaduz',
                'Europe/Vatican',
                'Europe/Vienna',
                'Europe/Vilnius',
                'Europe/Volgograd',
                'Europe/Warsaw',
                'Europe/Zagreb',
                'Europe/Zaporozhye',
                'Europe/Zurich',
                'GB',
                'GB-Eire',
                'GMT',
                'GMT+0',
                'GMT-0',
                'GMT0',
                'Greenwich',
                'HST',
                'Hongkong',
                'Iceland',
                'Indian/Antananarivo',
                'Indian/Chagos',
                'Indian/Christmas',
                'Indian/Cocos',
                'Indian/Comoro',
                'Indian/Kerguelen',
                'Indian/Mahe',
                'Indian/Maldives',
                'Indian/Mauritius',
                'Indian/Mayotte',
                'Indian/Reunion',
                'Iran',
                'Israel',
                'Jamaica',
                'Japan',
                'Kwajalein',
                'Libya',
                'MET',
                'MST',
                'MST7MDT',
                'Mexico/BajaNorte',
                'Mexico/BajaSur',
                'Mexico/General',
                'NZ',
                'NZ-CHAT',
                'Navajo',
                'PRC',
                'PST8PDT',
                'Pacific/Apia',
                'Pacific/Auckland',
                'Pacific/Bougainville',
                'Pacific/Chatham',
                'Pacific/Chuuk',
                'Pacific/Easter',
                'Pacific/Efate',
                'Pacific/Enderbury',
                'Pacific/Fakaofo',
                'Pacific/Fiji',
                'Pacific/Funafuti',
                'Pacific/Galapagos',
                'Pacific/Gambier',
                'Pacific/Guadalcanal',
                'Pacific/Guam',
                'Pacific/Honolulu',
                'Pacific/Johnston',
                'Pacific/Kanton',
                'Pacific/Kiritimati',
                'Pacific/Kosrae',
                'Pacific/Kwajalein',
                'Pacific/Majuro',
                'Pacific/Marquesas',
                'Pacific/Midway',
                'Pacific/Nauru',
                'Pacific/Niue',
                'Pacific/Norfolk',
                'Pacific/Noumea',
                'Pacific/Pago_Pago',
                'Pacific/Palau',
                'Pacific/Pitcairn',
                'Pacific/Pohnpei',
                'Pacific/Ponape',
                'Pacific/Port_Moresby',
                'Pacific/Rarotonga',
                'Pacific/Saipan',
                'Pacific/Samoa',
                'Pacific/Tahiti',
                'Pacific/Tarawa',
                'Pacific/Tongatapu',
                'Pacific/Truk',
                'Pacific/Wake',
                'Pacific/Wallis',
                'Pacific/Yap',
                'Poland',
                'Portugal',
                'ROC',
                'ROK',
                'Singapore',
                'Turkey',
                'UCT',
                'US/Alaska',
                'US/Aleutian',
                'US/Arizona',
                'US/Central',
                'US/East-Indiana',
                'US/Eastern',
                'US/Hawaii',
                'US/Indiana-Starke',
                'US/Michigan',
                'US/Mountain',
                'US/Pacific',
                'US/Samoa',
                'UTC',
                'Universal',
                'W-SU',
                'WET',
                'Zulu',
                'localtime',
                '',
              ])
              .meta({
                description:
                  'tz database style timezone string\n\n* `Africa/Abidjan`\n* `Africa/Accra`\n* `Africa/Addis_Ababa`\n* `Africa/Algiers`\n* `Africa/Asmara`\n* `Africa/Asmera`\n* `Africa/Bamako`\n* `Africa/Bangui`\n* `Africa/Banjul`\n* `Africa/Bissau`\n* `Africa/Blantyre`\n* `Africa/Brazzaville`\n* `Africa/Bujumbura`\n* `Africa/Cairo`\n* `Africa/Casablanca`\n* `Africa/Ceuta`\n* `Africa/Conakry`\n* `Africa/Dakar`\n* `Africa/Dar_es_Salaam`\n* `Africa/Djibouti`\n* `Africa/Douala`\n* `Africa/El_Aaiun`\n* `Africa/Freetown`\n* `Africa/Gaborone`\n* `Africa/Harare`\n* `Africa/Johannesburg`\n* `Africa/Juba`\n* `Africa/Kampala`\n* `Africa/Khartoum`\n* `Africa/Kigali`\n* `Africa/Kinshasa`\n* `Africa/Lagos`\n* `Africa/Libreville`\n* `Africa/Lome`\n* `Africa/Luanda`\n* `Africa/Lubumbashi`\n* `Africa/Lusaka`\n* `Africa/Malabo`\n* `Africa/Maputo`\n* `Africa/Maseru`\n* `Africa/Mbabane`\n* `Africa/Mogadishu`\n* `Africa/Monrovia`\n* `Africa/Nairobi`\n* `Africa/Ndjamena`\n* `Africa/Niamey`\n* `Africa/Nouakchott`\n* `Africa/Ouagadougou`\n* `Africa/Porto-Novo`\n* `Africa/Sao_Tome`\n* `Africa/Timbuktu`\n* `Africa/Tripoli`\n* `Africa/Tunis`\n* `Africa/Windhoek`\n* `America/Adak`\n* `America/Anchorage`\n* `America/Anguilla`\n* `America/Antigua`\n* `America/Araguaina`\n* `America/Argentina/Buenos_Aires`\n* `America/Argentina/Catamarca`\n* `America/Argentina/ComodRivadavia`\n* `America/Argentina/Cordoba`\n* `America/Argentina/Jujuy`\n* `America/Argentina/La_Rioja`\n* `America/Argentina/Mendoza`\n* `America/Argentina/Rio_Gallegos`\n* `America/Argentina/Salta`\n* `America/Argentina/San_Juan`\n* `America/Argentina/San_Luis`\n* `America/Argentina/Tucuman`\n* `America/Argentina/Ushuaia`\n* `America/Aruba`\n* `America/Asuncion`\n* `America/Atikokan`\n* `America/Atka`\n* `America/Bahia`\n* `America/Bahia_Banderas`\n* `America/Barbados`\n* `America/Belem`\n* `America/Belize`\n* `America/Blanc-Sablon`\n* `America/Boa_Vista`\n* `America/Bogota`\n* `America/Boise`\n* `America/Buenos_Aires`\n* `America/Cambridge_Bay`\n* `America/Campo_Grande`\n* `America/Cancun`\n* `America/Caracas`\n* `America/Catamarca`\n* `America/Cayenne`\n* `America/Cayman`\n* `America/Chicago`\n* `America/Chihuahua`\n* `America/Ciudad_Juarez`\n* `America/Coral_Harbour`\n* `America/Cordoba`\n* `America/Costa_Rica`\n* `America/Coyhaique`\n* `America/Creston`\n* `America/Cuiaba`\n* `America/Curacao`\n* `America/Danmarkshavn`\n* `America/Dawson`\n* `America/Dawson_Creek`\n* `America/Denver`\n* `America/Detroit`\n* `America/Dominica`\n* `America/Edmonton`\n* `America/Eirunepe`\n* `America/El_Salvador`\n* `America/Ensenada`\n* `America/Fort_Nelson`\n* `America/Fort_Wayne`\n* `America/Fortaleza`\n* `America/Glace_Bay`\n* `America/Godthab`\n* `America/Goose_Bay`\n* `America/Grand_Turk`\n* `America/Grenada`\n* `America/Guadeloupe`\n* `America/Guatemala`\n* `America/Guayaquil`\n* `America/Guyana`\n* `America/Halifax`\n* `America/Havana`\n* `America/Hermosillo`\n* `America/Indiana/Indianapolis`\n* `America/Indiana/Knox`\n* `America/Indiana/Marengo`\n* `America/Indiana/Petersburg`\n* `America/Indiana/Tell_City`\n* `America/Indiana/Vevay`\n* `America/Indiana/Vincennes`\n* `America/Indiana/Winamac`\n* `America/Indianapolis`\n* `America/Inuvik`\n* `America/Iqaluit`\n* `America/Jamaica`\n* `America/Jujuy`\n* `America/Juneau`\n* `America/Kentucky/Louisville`\n* `America/Kentucky/Monticello`\n* `America/Knox_IN`\n* `America/Kralendijk`\n* `America/La_Paz`\n* `America/Lima`\n* `America/Los_Angeles`\n* `America/Louisville`\n* `America/Lower_Princes`\n* `America/Maceio`\n* `America/Managua`\n* `America/Manaus`\n* `America/Marigot`\n* `America/Martinique`\n* `America/Matamoros`\n* `America/Mazatlan`\n* `America/Mendoza`\n* `America/Menominee`\n* `America/Merida`\n* `America/Metlakatla`\n* `America/Mexico_City`\n* `America/Miquelon`\n* `America/Moncton`\n* `America/Monterrey`\n* `America/Montevideo`\n* `America/Montreal`\n* `America/Montserrat`\n* `America/Nassau`\n* `America/New_York`\n* `America/Nipigon`\n* `America/Nome`\n* `America/Noronha`\n* `America/North_Dakota/Beulah`\n* `America/North_Dakota/Center`\n* `America/North_Dakota/New_Salem`\n* `America/Nuuk`\n* `America/Ojinaga`\n* `America/Panama`\n* `America/Pangnirtung`\n* `America/Paramaribo`\n* `America/Phoenix`\n* `America/Port-au-Prince`\n* `America/Port_of_Spain`\n* `America/Porto_Acre`\n* `America/Porto_Velho`\n* `America/Puerto_Rico`\n* `America/Punta_Arenas`\n* `America/Rainy_River`\n* `America/Rankin_Inlet`\n* `America/Recife`\n* `America/Regina`\n* `America/Resolute`\n* `America/Rio_Branco`\n* `America/Rosario`\n* `America/Santa_Isabel`\n* `America/Santarem`\n* `America/Santiago`\n* `America/Santo_Domingo`\n* `America/Sao_Paulo`\n* `America/Scoresbysund`\n* `America/Shiprock`\n* `America/Sitka`\n* `America/St_Barthelemy`\n* `America/St_Johns`\n* `America/St_Kitts`\n* `America/St_Lucia`\n* `America/St_Thomas`\n* `America/St_Vincent`\n* `America/Swift_Current`\n* `America/Tegucigalpa`\n* `America/Thule`\n* `America/Thunder_Bay`\n* `America/Tijuana`\n* `America/Toronto`\n* `America/Tortola`\n* `America/Vancouver`\n* `America/Virgin`\n* `America/Whitehorse`\n* `America/Winnipeg`\n* `America/Yakutat`\n* `America/Yellowknife`\n* `Antarctica/Casey`\n* `Antarctica/Davis`\n* `Antarctica/DumontDUrville`\n* `Antarctica/Macquarie`\n* `Antarctica/Mawson`\n* `Antarctica/McMurdo`\n* `Antarctica/Palmer`\n* `Antarctica/Rothera`\n* `Antarctica/South_Pole`\n* `Antarctica/Syowa`\n* `Antarctica/Troll`\n* `Antarctica/Vostok`\n* `Arctic/Longyearbyen`\n* `Asia/Aden`\n* `Asia/Almaty`\n* `Asia/Amman`\n* `Asia/Anadyr`\n* `Asia/Aqtau`\n* `Asia/Aqtobe`\n* `Asia/Ashgabat`\n* `Asia/Ashkhabad`\n* `Asia/Atyrau`\n* `Asia/Baghdad`\n* `Asia/Bahrain`\n* `Asia/Baku`\n* `Asia/Bangkok`\n* `Asia/Barnaul`\n* `Asia/Beirut`\n* `Asia/Bishkek`\n* `Asia/Brunei`\n* `Asia/Calcutta`\n* `Asia/Chita`\n* `Asia/Choibalsan`\n* `Asia/Chongqing`\n* `Asia/Chungking`\n* `Asia/Colombo`\n* `Asia/Dacca`\n* `Asia/Damascus`\n* `Asia/Dhaka`\n* `Asia/Dili`\n* `Asia/Dubai`\n* `Asia/Dushanbe`\n* `Asia/Famagusta`\n* `Asia/Gaza`\n* `Asia/Harbin`\n* `Asia/Hebron`\n* `Asia/Ho_Chi_Minh`\n* `Asia/Hong_Kong`\n* `Asia/Hovd`\n* `Asia/Irkutsk`\n* `Asia/Istanbul`\n* `Asia/Jakarta`\n* `Asia/Jayapura`\n* `Asia/Jerusalem`\n* `Asia/Kabul`\n* `Asia/Kamchatka`\n* `Asia/Karachi`\n* `Asia/Kashgar`\n* `Asia/Kathmandu`\n* `Asia/Katmandu`\n* `Asia/Khandyga`\n* `Asia/Kolkata`\n* `Asia/Krasnoyarsk`\n* `Asia/Kuala_Lumpur`\n* `Asia/Kuching`\n* `Asia/Kuwait`\n* `Asia/Macao`\n* `Asia/Macau`\n* `Asia/Magadan`\n* `Asia/Makassar`\n* `Asia/Manila`\n* `Asia/Muscat`\n* `Asia/Nicosia`\n* `Asia/Novokuznetsk`\n* `Asia/Novosibirsk`\n* `Asia/Omsk`\n* `Asia/Oral`\n* `Asia/Phnom_Penh`\n* `Asia/Pontianak`\n* `Asia/Pyongyang`\n* `Asia/Qatar`\n* `Asia/Qostanay`\n* `Asia/Qyzylorda`\n* `Asia/Rangoon`\n* `Asia/Riyadh`\n* `Asia/Saigon`\n* `Asia/Sakhalin`\n* `Asia/Samarkand`\n* `Asia/Seoul`\n* `Asia/Shanghai`\n* `Asia/Singapore`\n* `Asia/Srednekolymsk`\n* `Asia/Taipei`\n* `Asia/Tashkent`\n* `Asia/Tbilisi`\n* `Asia/Tehran`\n* `Asia/Tel_Aviv`\n* `Asia/Thimbu`\n* `Asia/Thimphu`\n* `Asia/Tokyo`\n* `Asia/Tomsk`\n* `Asia/Ujung_Pandang`\n* `Asia/Ulaanbaatar`\n* `Asia/Ulan_Bator`\n* `Asia/Urumqi`\n* `Asia/Ust-Nera`\n* `Asia/Vientiane`\n* `Asia/Vladivostok`\n* `Asia/Yakutsk`\n* `Asia/Yangon`\n* `Asia/Yekaterinburg`\n* `Asia/Yerevan`\n* `Atlantic/Azores`\n* `Atlantic/Bermuda`\n* `Atlantic/Canary`\n* `Atlantic/Cape_Verde`\n* `Atlantic/Faeroe`\n* `Atlantic/Faroe`\n* `Atlantic/Jan_Mayen`\n* `Atlantic/Madeira`\n* `Atlantic/Reykjavik`\n* `Atlantic/South_Georgia`\n* `Atlantic/St_Helena`\n* `Atlantic/Stanley`\n* `Australia/ACT`\n* `Australia/Adelaide`\n* `Australia/Brisbane`\n* `Australia/Broken_Hill`\n* `Australia/Canberra`\n* `Australia/Currie`\n* `Australia/Darwin`\n* `Australia/Eucla`\n* `Australia/Hobart`\n* `Australia/LHI`\n* `Australia/Lindeman`\n* `Australia/Lord_Howe`\n* `Australia/Melbourne`\n* `Australia/NSW`\n* `Australia/North`\n* `Australia/Perth`\n* `Australia/Queensland`\n* `Australia/South`\n* `Australia/Sydney`\n* `Australia/Tasmania`\n* `Australia/Victoria`\n* `Australia/West`\n* `Australia/Yancowinna`\n* `Brazil/Acre`\n* `Brazil/DeNoronha`\n* `Brazil/East`\n* `Brazil/West`\n* `CET`\n* `CST6CDT`\n* `Canada/Atlantic`\n* `Canada/Central`\n* `Canada/Eastern`\n* `Canada/Mountain`\n* `Canada/Newfoundland`\n* `Canada/Pacific`\n* `Canada/Saskatchewan`\n* `Canada/Yukon`\n* `Chile/Continental`\n* `Chile/EasterIsland`\n* `Cuba`\n* `EET`\n* `EST`\n* `EST5EDT`\n* `Egypt`\n* `Eire`\n* `Etc/GMT`\n* `Etc/GMT+0`\n* `Etc/GMT+1`\n* `Etc/GMT+10`\n* `Etc/GMT+11`\n* `Etc/GMT+12`\n* `Etc/GMT+2`\n* `Etc/GMT+3`\n* `Etc/GMT+4`\n* `Etc/GMT+5`\n* `Etc/GMT+6`\n* `Etc/GMT+7`\n* `Etc/GMT+8`\n* `Etc/GMT+9`\n* `Etc/GMT-0`\n* `Etc/GMT-1`\n* `Etc/GMT-10`\n* `Etc/GMT-11`\n* `Etc/GMT-12`\n* `Etc/GMT-13`\n* `Etc/GMT-14`\n* `Etc/GMT-2`\n* `Etc/GMT-3`\n* `Etc/GMT-4`\n* `Etc/GMT-5`\n* `Etc/GMT-6`\n* `Etc/GMT-7`\n* `Etc/GMT-8`\n* `Etc/GMT-9`\n* `Etc/GMT0`\n* `Etc/Greenwich`\n* `Etc/UCT`\n* `Etc/UTC`\n* `Etc/Universal`\n* `Etc/Zulu`\n* `Europe/Amsterdam`\n* `Europe/Andorra`\n* `Europe/Astrakhan`\n* `Europe/Athens`\n* `Europe/Belfast`\n* `Europe/Belgrade`\n* `Europe/Berlin`\n* `Europe/Bratislava`\n* `Europe/Brussels`\n* `Europe/Bucharest`\n* `Europe/Budapest`\n* `Europe/Busingen`\n* `Europe/Chisinau`\n* `Europe/Copenhagen`\n* `Europe/Dublin`\n* `Europe/Gibraltar`\n* `Europe/Guernsey`\n* `Europe/Helsinki`\n* `Europe/Isle_of_Man`\n* `Europe/Istanbul`\n* `Europe/Jersey`\n* `Europe/Kaliningrad`\n* `Europe/Kiev`\n* `Europe/Kirov`\n* `Europe/Kyiv`\n* `Europe/Lisbon`\n* `Europe/Ljubljana`\n* `Europe/London`\n* `Europe/Luxembourg`\n* `Europe/Madrid`\n* `Europe/Malta`\n* `Europe/Mariehamn`\n* `Europe/Minsk`\n* `Europe/Monaco`\n* `Europe/Moscow`\n* `Europe/Nicosia`\n* `Europe/Oslo`\n* `Europe/Paris`\n* `Europe/Podgorica`\n* `Europe/Prague`\n* `Europe/Riga`\n* `Europe/Rome`\n* `Europe/Samara`\n* `Europe/San_Marino`\n* `Europe/Sarajevo`\n* `Europe/Saratov`\n* `Europe/Simferopol`\n* `Europe/Skopje`\n* `Europe/Sofia`\n* `Europe/Stockholm`\n* `Europe/Tallinn`\n* `Europe/Tirane`\n* `Europe/Tiraspol`\n* `Europe/Ulyanovsk`\n* `Europe/Uzhgorod`\n* `Europe/Vaduz`\n* `Europe/Vatican`\n* `Europe/Vienna`\n* `Europe/Vilnius`\n* `Europe/Volgograd`\n* `Europe/Warsaw`\n* `Europe/Zagreb`\n* `Europe/Zaporozhye`\n* `Europe/Zurich`\n* `GB`\n* `GB-Eire`\n* `GMT`\n* `GMT+0`\n* `GMT-0`\n* `GMT0`\n* `Greenwich`\n* `HST`\n* `Hongkong`\n* `Iceland`\n* `Indian/Antananarivo`\n* `Indian/Chagos`\n* `Indian/Christmas`\n* `Indian/Cocos`\n* `Indian/Comoro`\n* `Indian/Kerguelen`\n* `Indian/Mahe`\n* `Indian/Maldives`\n* `Indian/Mauritius`\n* `Indian/Mayotte`\n* `Indian/Reunion`\n* `Iran`\n* `Israel`\n* `Jamaica`\n* `Japan`\n* `Kwajalein`\n* `Libya`\n* `MET`\n* `MST`\n* `MST7MDT`\n* `Mexico/BajaNorte`\n* `Mexico/BajaSur`\n* `Mexico/General`\n* `NZ`\n* `NZ-CHAT`\n* `Navajo`\n* `PRC`\n* `PST8PDT`\n* `Pacific/Apia`\n* `Pacific/Auckland`\n* `Pacific/Bougainville`\n* `Pacific/Chatham`\n* `Pacific/Chuuk`\n* `Pacific/Easter`\n* `Pacific/Efate`\n* `Pacific/Enderbury`\n* `Pacific/Fakaofo`\n* `Pacific/Fiji`\n* `Pacific/Funafuti`\n* `Pacific/Galapagos`\n* `Pacific/Gambier`\n* `Pacific/Guadalcanal`\n* `Pacific/Guam`\n* `Pacific/Honolulu`\n* `Pacific/Johnston`\n* `Pacific/Kanton`\n* `Pacific/Kiritimati`\n* `Pacific/Kosrae`\n* `Pacific/Kwajalein`\n* `Pacific/Majuro`\n* `Pacific/Marquesas`\n* `Pacific/Midway`\n* `Pacific/Nauru`\n* `Pacific/Niue`\n* `Pacific/Norfolk`\n* `Pacific/Noumea`\n* `Pacific/Pago_Pago`\n* `Pacific/Palau`\n* `Pacific/Pitcairn`\n* `Pacific/Pohnpei`\n* `Pacific/Ponape`\n* `Pacific/Port_Moresby`\n* `Pacific/Rarotonga`\n* `Pacific/Saipan`\n* `Pacific/Samoa`\n* `Pacific/Tahiti`\n* `Pacific/Tarawa`\n* `Pacific/Tongatapu`\n* `Pacific/Truk`\n* `Pacific/Wake`\n* `Pacific/Wallis`\n* `Pacific/Yap`\n* `Poland`\n* `Portugal`\n* `ROC`\n* `ROK`\n* `Singapore`\n* `Turkey`\n* `UCT`\n* `US/Alaska`\n* `US/Aleutian`\n* `US/Arizona`\n* `US/Central`\n* `US/East-Indiana`\n* `US/Eastern`\n* `US/Hawaii`\n* `US/Indiana-Starke`\n* `US/Michigan`\n* `US/Mountain`\n* `US/Pacific`\n* `US/Samoa`\n* `UTC`\n* `Universal`\n* `W-SU`\n* `WET`\n* `Zulu`\n* `localtime`',
              })
              .exactOptional(),
            failure_issue_threshold: z
              .int()
              .min(1)
              .max(720)
              .nullable()
              .meta({
                description:
                  'How many consecutive missed or failed check-ins in a row before creating a new issue.',
              })
              .exactOptional(),
            recovery_threshold: z
              .int()
              .min(1)
              .max(720)
              .nullable()
              .meta({
                description: 'How many successful check-ins in a row before resolving an issue.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The configuration for the monitor.' }),
        slug: z
          .string()
          .regex(/^(?![0-9]+$)[a-z0-9_\-]+$/)
          .max(50)
          .meta({
            description:
              'Uniquely identifies your monitor within your organization. Changing this slug will require updates to any instrumented check-in calls.',
          })
          .exactOptional(),
        status: z
          .enum(['active', 'disabled'])
          .default('active')
          .meta({
            description:
              'Status of the monitor. Disabled monitors will not accept events and will not count towards the monitor quota.\n\n* `active`\n* `disabled`',
          })
          .exactOptional(),
        owner: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the team or user that owns the monitor. (eg. user:51 or team:6)',
          })
          .exactOptional(),
        is_muted: z
          .boolean()
          .meta({ description: 'Disable creation of monitor incidents' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.string().meta({ description: 'ID of the monitor' }),
        name: z.string().meta({ description: 'Name of the monitor' }),
        slug: z
          .string()
          .meta({ description: 'Slug that identifies the monitor in the organization' }),
        status: z
          .enum(['active', 'disabled', 'pending_deletion', 'deletion_in_progress'])
          .meta({ description: "Status of the monitor. Disabled monitors don't accept check-ins" }),
        isMuted: z
          .boolean()
          .meta({
            description: "Whether incidents are muted in all of the monitor's environments",
          }),
        isUpserting: z
          .boolean()
          .meta({ description: 'Whether the most recent check-in was an upsert check-in' }),
        config: z
          .object({
            schedule_type: z
              .enum(['crontab', 'interval'])
              .meta({ description: 'Type of schedule: crontab or interval' }),
            schedule: z
              .union([
                z.string(),
                z.array(
                  z.union([z.int(), z.enum(['year', 'month', 'week', 'day', 'hour', 'minute'])]),
                ),
              ])
              .meta({
                description:
                  'Schedule of the monitor: a crontab string, or a [value, unit] pair for intervals, such as [1, "day"]',
              }),
            checkin_margin: z
              .int()
              .nullable()
              .meta({
                description:
                  'How long in minutes after the expected check-in time to wait before the check-in counts as missed',
              }),
            max_runtime: z
              .int()
              .nullable()
              .meta({
                description:
                  'How long in minutes a check-in can stay in progress before it counts as failed',
              }),
            timezone: z
              .string()
              .nullable()
              .meta({
                description: 'Timezone the schedule is evaluated in, as a tz database name',
              }),
            failure_issue_threshold: z
              .int()
              .nullable()
              .meta({
                description:
                  'Number of consecutive missed or failed check-ins before an issue is created',
              }),
            recovery_threshold: z
              .int()
              .nullable()
              .meta({
                description:
                  'Number of consecutive successful check-ins before the issue is resolved',
              }),
            alert_rule_id: z
              .int()
              .nullable()
              .meta({ description: 'ID of the alert rule linked to the monitor' }),
          })
          .meta({ description: 'Configuration of the monitor' }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the monitor was created (ISO 8601)' }),
        project: z
          .object({
            stats: z
              .union([z.array(z.array(z.int())), z.record(z.string(), z.int())])
              .meta({
                description:
                  'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
              })
              .exactOptional(),
            transactionStats: z
              .array(z.array(z.int()))
              .meta({
                description:
                  'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
              })
              .exactOptional(),
            sessionStats: z
              .object({
                currentCrashFreeRate: z
                  .number()
                  .nullable()
                  .meta({
                    description:
                      "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                  }),
                previousCrashFreeRate: z
                  .number()
                  .nullable()
                  .meta({
                    description:
                      "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                  }),
                hasHealthData: z
                  .boolean()
                  .meta({ description: 'Whether the project has release health (session) data' }),
              })
              .meta({
                description:
                  'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
              })
              .exactOptional(),
            id: z
              .string()
              .regex(/^[0-9]+$/)
              .meta({ description: 'ID of the project' }),
            slug: z
              .string()
              .regex(/^[-a-zA-Z0-9_]+$/)
              .meta({ description: 'Slug of the project' }),
            name: z.string().meta({ description: 'Name of the project' }),
            platform: z.string().nullable().meta({ description: 'Platform of the project' }),
            dateCreated: z.iso
              .datetime({ offset: true })
              .meta({ description: 'When the project was created (ISO 8601)' }),
            isBookmarked: z
              .boolean()
              .meta({ description: 'Whether the requesting user bookmarked the project' }),
            isMember: z
              .boolean()
              .meta({
                description:
                  'Whether the requesting user is a member of a team with access to the project',
              }),
            features: z.array(z.string()).meta({ description: 'Features enabled for the project' }),
            firstEvent: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'When the project received its first event (ISO 8601)' }),
            firstTransactionEvent: z
              .boolean()
              .meta({ description: 'Whether the project has sent transactions' }),
            access: z
              .array(z.string())
              .meta({
                description:
                  'Scopes the requesting user has on the project through team membership and organization role',
              }),
            hasAccess: z
              .boolean()
              .meta({ description: 'Whether the requesting user has access to the project' }),
            hasFeedbacks: z
              .boolean()
              .meta({ description: 'Whether the project has sent user feedback' }),
            hasFlags: z
              .boolean()
              .meta({ description: 'Whether the project has sent feature flags' }),
            hasMinifiedStackTrace: z
              .boolean()
              .meta({
                description: 'Whether the project has sent an event with a minified stack trace',
              }),
            hasMonitors: z.boolean().meta({ description: 'Whether the project has cron monitors' }),
            hasNewFeedbacks: z
              .boolean()
              .meta({
                description:
                  'Whether the project has sent user feedback from the user feedback widget',
              }),
            hasProfiles: z.boolean().meta({ description: 'Whether the project has sent profiles' }),
            hasReplays: z.boolean().meta({ description: 'Whether the project has sent replays' }),
            hasSessions: z.boolean().meta({ description: 'Whether the project has sent sessions' }),
            hasInsightsHttp: z
              .boolean()
              .meta({
                description: 'Whether the project has sent HTTP request spans used by Insights',
              }),
            hasInsightsDb: z
              .boolean()
              .meta({
                description: 'Whether the project has sent database spans used by Insights',
              }),
            hasInsightsAssets: z
              .boolean()
              .meta({ description: 'Whether the project has sent asset spans used by Insights' }),
            hasInsightsAppStart: z
              .boolean()
              .meta({
                description: 'Whether the project has sent app start spans used by Insights',
              }),
            hasInsightsScreenLoad: z
              .boolean()
              .meta({
                description: 'Whether the project has sent screen load spans used by Insights',
              }),
            hasInsightsVitals: z
              .boolean()
              .meta({
                description: 'Whether the project has sent web vitals spans used by Insights',
              }),
            hasInsightsCaches: z
              .boolean()
              .meta({ description: 'Whether the project has sent cache spans used by Insights' }),
            hasInsightsQueues: z
              .boolean()
              .meta({ description: 'Whether the project has sent queue spans used by Insights' }),
            hasInsightsAgentMonitoring: z
              .boolean()
              .meta({
                description: 'Whether the project has sent AI agent spans used by Insights',
              }),
            hasInsightsMCP: z
              .boolean()
              .meta({ description: 'Whether the project has sent MCP spans used by Insights' }),
            hasLogs: z
              .boolean()
              .meta({
                description: 'Whether the project has sent logs. Always true outside sentry.io',
              }),
            hasTraceMetrics: z
              .boolean()
              .meta({
                description:
                  'Whether the project has sent trace metrics. Always true outside sentry.io',
              }),
            isInternal: z
              .boolean()
              .meta({ description: "Whether this is the Sentry install's own internal project" }),
            isPublic: z.boolean().meta({ description: 'Whether the project is public' }),
            avatar: z
              .object({
                avatarType: z
                  .enum(['letter_avatar', 'upload', 'gravatar'])
                  .meta({ description: 'Avatar type' })
                  .exactOptional(),
                avatarUuid: z
                  .string()
                  .regex(/^[0-9a-f]{32}$/)
                  .nullable()
                  .meta({ description: 'ID of the uploaded avatar image, or null' })
                  .exactOptional(),
                avatarUrl: z
                  .string()
                  .nullable()
                  .meta({ description: 'URL of the avatar image, or null if none is set' })
                  .exactOptional(),
              })
              .meta({ description: 'Avatar of the project. Always a letter avatar' }),
            color: z
              .string()
              .meta({
                description:
                  'Hex color code for the project, derived from its slug unless set explicitly',
              }),
            status: z
              .string()
              .meta({ description: 'Status of the project: active, deleted, or unknown' }),
          })
          .meta({ description: 'Project the monitor belongs to' }),
        environments: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Name of the environment' }),
              status: z
                .enum([
                  'active',
                  'disabled',
                  'pending_deletion',
                  'deletion_in_progress',
                  'ok',
                  'error',
                ])
                .meta({ description: 'Status of the monitor in the environment' }),
              isMuted: z
                .boolean()
                .meta({
                  description: 'Whether incidents are muted for the monitor in the environment',
                }),
              dateCreated: z.iso
                .datetime({ offset: true })
                .meta({ description: 'When the monitor was created (ISO 8601)' }),
              lastCheckIn: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({
                  description:
                    'When the most recent check-in was received, not counting missed check-ins (ISO 8601)',
                }),
              nextCheckIn: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({ description: 'When the next check-in is expected (ISO 8601)' }),
              nextCheckInLatest: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({
                  description:
                    'Latest time the next check-in can arrive before it counts as missed (ISO 8601)',
                }),
              activeIncident: z
                .object({
                  startingTimestamp: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ description: 'When the incident started (ISO 8601)' }),
                  resolvingTimestamp: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ description: 'When the incident was resolved (ISO 8601)' }),
                  brokenNotice: z
                    .object({
                      userNotifiedTimestamp: z.iso
                        .datetime({ offset: true })
                        .nullable()
                        .meta({
                          description:
                            'When users were notified that the monitor environment looks broken (ISO 8601)',
                        }),
                      environmentMutedTimestamp: z.iso
                        .datetime({ offset: true })
                        .nullable()
                        .meta({
                          description: 'When the broken monitor environment was muted (ISO 8601)',
                        }),
                    })
                    .nullable()
                    .meta({
                      description:
                        "Details of the broken monitor notice for the incident. Null when there's none",
                    }),
                })
                .nullable()
                .meta({
                  description:
                    "Unresolved incident for the monitor in the environment. Null when there's none",
                }),
            }),
          )
          .meta({ description: 'Environments the monitor has received check-ins for' }),
        owner: z
          .object({
            type: z
              .enum(['user', 'team'])
              .meta({ description: 'Whether the actor is a user or a team' }),
            id: z.string().meta({ description: 'ID of the user or team' }),
            name: z.string().meta({ description: 'Display name of the user, or slug of the team' }),
            email: z
              .string()
              .meta({ description: 'Email address of the user. Only set for users' })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: "Team or user that owns the monitor. Null when there's no owner" }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlug: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        monitor_id_or_slug: z.string(),
        environment: z.array(z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugCheckins: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        monitor_id_or_slug: z.string(),
      }),
    )
    .output(
      z.array(
        z.object({
          groups: z
            .array(z.string())
            .meta({
              description:
                "Issues linked to the check-in's trace. Only included when requested with expand=groups",
            })
            .exactOptional(),
          id: z.string().meta({ description: 'ID of the check-in' }),
          environment: z
            .string()
            .meta({ description: 'Name of the environment the check-in belongs to' }),
          status: z
            .enum(['unknown', 'ok', 'error', 'in_progress', 'missed', 'timeout'])
            .meta({ description: 'Status of the check-in' }),
          duration: z
            .int()
            .nullable()
            .meta({ description: 'Duration of the job run in milliseconds' }),
          dateCreated: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'When the check-in was stored (ISO 8601)' }),
          dateAdded: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the check-in was received (ISO 8601)' }),
          dateUpdated: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the check-in was last updated (ISO 8601)' }),
          dateInProgress: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({
              description:
                'When the first in_progress check-in was received (ISO 8601). Null when none was sent',
            }),
          dateClock: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({
              description:
                'Clock time the check-in was processed at, relative to other check-in tasks (ISO 8601)',
            }),
          expectedTime: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'When the check-in was expected (ISO 8601)' }),
          monitorConfig: z
            .object({
              schedule_type: z
                .enum(['crontab', 'interval'])
                .meta({ description: 'Type of schedule: crontab or interval' }),
              schedule: z
                .union([
                  z.string(),
                  z.array(
                    z.union([z.int(), z.enum(['year', 'month', 'week', 'day', 'hour', 'minute'])]),
                  ),
                ])
                .meta({
                  description:
                    'Schedule of the monitor: a crontab string, or a [value, unit] pair for intervals, such as [1, "day"]',
                }),
              checkin_margin: z
                .int()
                .nullable()
                .meta({
                  description:
                    'How long in minutes after the expected check-in time to wait before the check-in counts as missed',
                }),
              max_runtime: z
                .int()
                .nullable()
                .meta({
                  description:
                    'How long in minutes a check-in can stay in progress before it counts as failed',
                }),
              timezone: z
                .string()
                .nullable()
                .meta({
                  description: 'Timezone the schedule is evaluated in, as a tz database name',
                }),
              failure_issue_threshold: z
                .int()
                .nullable()
                .meta({
                  description:
                    'Number of consecutive missed or failed check-ins before an issue is created',
                }),
              recovery_threshold: z
                .int()
                .nullable()
                .meta({
                  description:
                    'Number of consecutive successful check-ins before the issue is resolved',
                }),
              alert_rule_id: z
                .int()
                .nullable()
                .meta({ description: 'ID of the alert rule linked to the monitor' }),
            })
            .meta({ description: 'Monitor configuration when the check-in was received' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugOwnership: t.procedure
    .input(z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }))
    .output(
      z.object({
        schema: z
          .object({
            $version: z.int().meta({ description: 'Version of the ownership rules schema' }),
            rules: z
              .array(
                z.object({
                  matcher: z
                    .object({
                      type: z
                        .string()
                        .meta({
                          description:
                            'What the rule matches on, path, module, url, codeowners or tags.<key>',
                        }),
                      pattern: z
                        .string()
                        .meta({ description: 'Pattern the value is matched against' }),
                    })
                    .meta({ description: 'What the rule matches' }),
                  owners: z
                    .array(
                      z
                        .object({
                          type: z
                            .string()
                            .meta({ description: 'Whether the owner is a user or a team' }),
                          name: z
                            .string()
                            .meta({ description: 'Email of the user, or slug of the team' }),
                          id: z
                            .string()
                            .meta({
                              description:
                                'ID of the user or team. Only set when the owner was resolved',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Owner as it appears in the API response (after identifier->name rename).',
                        }),
                    )
                    .meta({ description: 'Owners the rule assigns' }),
                }),
              )
              .meta({ description: 'Ownership rules, in order' }),
          })
          .nullable()
          .meta({ description: 'Parsed ownership rules. Null when there are no rules' })
          .exactOptional(),
        raw: z.string().nullable().meta({ description: 'Ownership rules as text' }),
        fallthrough: z
          .boolean()
          .meta({
            description: 'Whether issues that match no rule are assigned to all project members',
          }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'When the ownership rules were created (ISO 8601)' }),
        lastUpdated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'When the ownership rules were last updated (ISO 8601)' }),
        isActive: z.boolean().meta({ description: 'Whether the ownership rules are active' }),
        autoAssignment: z
          .string()
          .meta({
            description:
              'Auto-assignment setting: Auto Assign to Suspect Commits, Auto Assign to Issue Owner or Turn off Auto-Assignment',
          }),
        codeownersAutoSync: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether CODEOWNERS files sync automatically when they change' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugOwnership: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        raw: z
          .string()
          .meta({
            description:
              'Raw input for ownership configuration. See the [Ownership Rules Documentation](/product/issues/ownership-rules/) to learn more.',
          })
          .exactOptional(),
        fallthrough: z
          .boolean()
          .meta({
            description:
              'A boolean determining who to assign ownership to when an ownership rule has no match. If set to `True`, all project members are made owners. Otherwise, no owners are set.',
          })
          .exactOptional(),
        autoAssignment: z
          .string()
          .meta({
            description:
              'Auto-assignment settings. The available options are:\n- Auto Assign to Issue Owner\n- Auto Assign to Suspect Commits\n- Turn off Auto-Assignment',
          })
          .exactOptional(),
        codeownersAutoSync: z
          .boolean()
          .default(true)
          .meta({
            description: 'Set to `True` to sync issue owners with CODEOWNERS updates in a release.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        schema: z
          .object({
            $version: z.int().meta({ description: 'Version of the ownership rules schema' }),
            rules: z
              .array(
                z.object({
                  matcher: z
                    .object({
                      type: z
                        .string()
                        .meta({
                          description:
                            'What the rule matches on, path, module, url, codeowners or tags.<key>',
                        }),
                      pattern: z
                        .string()
                        .meta({ description: 'Pattern the value is matched against' }),
                    })
                    .meta({ description: 'What the rule matches' }),
                  owners: z
                    .array(
                      z
                        .object({
                          type: z
                            .string()
                            .meta({ description: 'Whether the owner is a user or a team' }),
                          name: z
                            .string()
                            .meta({ description: 'Email of the user, or slug of the team' }),
                          id: z
                            .string()
                            .meta({
                              description:
                                'ID of the user or team. Only set when the owner was resolved',
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Owner as it appears in the API response (after identifier->name rename).',
                        }),
                    )
                    .meta({ description: 'Owners the rule assigns' }),
                }),
              )
              .meta({ description: 'Ownership rules, in order' }),
          })
          .nullable()
          .meta({ description: 'Parsed ownership rules. Null when there are no rules' })
          .exactOptional(),
        raw: z.string().nullable().meta({ description: 'Ownership rules as text' }),
        fallthrough: z
          .boolean()
          .meta({
            description: 'Whether issues that match no rule are assigned to all project members',
          }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'When the ownership rules were created (ISO 8601)' }),
        lastUpdated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'When the ownership rules were last updated (ISO 8601)' }),
        isActive: z.boolean().meta({ description: 'Whether the ownership rules are active' }),
        autoAssignment: z
          .string()
          .meta({
            description:
              'Auto-assignment setting: Auto Assign to Suspect Commits, Auto Assign to Issue Owner or Turn off Auto-Assignment',
          }),
        codeownersAutoSync: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether CODEOWNERS files sync automatically when they change' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusCheckRules: t.procedure
    .input(z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }))
    .output(
      z.object({
        enabled: z
          .boolean()
          .meta({ description: 'Whether size status checks are enabled for the project' }),
        rules: z
          .array(
            z.object({
              id: z.string().meta({ description: 'ID of the rule' }),
              metric: z
                .enum(['install_size', 'download_size'])
                .meta({
                  description: 'Size metric the rule checks: install_size or download_size',
                }),
              measurement: z
                .enum(['absolute', 'absolute_diff', 'relative_diff'])
                .meta({
                  description:
                    'How the rule measures size: absolute (size in bytes), absolute_diff (increase in bytes) or relative_diff (increase in percent)',
                }),
              value: z
                .string()
                .meta({
                  description:
                    'Threshold that makes the status check fail, in bytes or percent depending on measurement',
                }),
              filterQuery: z
                .string()
                .meta({ description: 'Search query that selects the builds the rule applies to' }),
              filters: z
                .array(
                  z.object({
                    key: z
                      .enum(['app_id', 'build_configuration_name', 'git_head_ref', 'platform_name'])
                      .meta({
                        description:
                          'Build field the filter checks: app_id, build_configuration_name, git_head_ref or platform_name',
                      }),
                    conditions: z
                      .array(
                        z.object({
                          operator: z
                            .enum([
                              'contains',
                              'endsWith',
                              'equals',
                              'in',
                              'matches',
                              'notContains',
                              'notEndsWith',
                              'notEquals',
                              'notIn',
                              'notMatches',
                              'notStartsWith',
                              'startsWith',
                            ])
                            .meta({
                              description:
                                "How the condition compares the build's value, such as equals or startsWith",
                            }),
                          values: z
                            .array(z.string())
                            .meta({ description: 'Values the condition compares against' }),
                        }),
                      )
                      .meta({ description: 'Conditions on the field' }),
                  }),
                )
                .nullable()
                .meta({
                  description:
                    "filterQuery parsed into filters. Null when the query can't be parsed",
                }),
              artifactType: z
                .enum([
                  'main_artifact',
                  'watch_artifact',
                  'android_dynamic_feature_artifact',
                  'app_clip_artifact',
                  'all_artifacts',
                ])
                .meta({
                  description:
                    'Components the rule applies to, such as main_artifact or all_artifacts',
                }),
            }),
          )
          .meta({ description: 'Rules that make the size status check fail' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusChecksSkip: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        sha: z
          .string()
          .regex(/^[0-9a-f]{40}$/)
          .max(40)
          .meta({ description: 'The full 40-character lowercase commit SHA.' }),
        repository: z
          .string()
          .max(255)
          .meta({ description: 'The repository name in `owner/name` format.' }),
        provider: z
          .enum(['github', 'github_enterprise'])
          .meta({
            description:
              'The repository integration provider.\n\n* `github`\n* `github_enterprise`',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusCheckRules: t.procedure
    .input(z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }))
    .output(
      z.object({
        enabled: z
          .boolean()
          .meta({ description: 'Whether snapshot status checks are enabled for the project' }),
        rules: z
          .object({
            failOnAdded: z
              .boolean()
              .meta({
                description: 'Whether the snapshot status check fails when snapshots are added',
              }),
            failOnRemoved: z
              .boolean()
              .meta({
                description: 'Whether the snapshot status check fails when snapshots are removed',
              }),
            failOnChanged: z
              .boolean()
              .meta({
                description: 'Whether the snapshot status check fails when snapshots change',
              }),
            failOnRenamed: z
              .boolean()
              .meta({
                description: 'Whether the snapshot status check fails when snapshots are renamed',
              }),
          })
          .meta({ description: 'Which snapshot changes make the status check fail' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusChecksSkip: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        sha: z
          .string()
          .regex(/^[0-9a-f]{40}$/)
          .max(40)
          .meta({ description: 'The full 40-character lowercase commit SHA.' }),
        repository: z
          .string()
          .max(255)
          .meta({ description: 'The repository name in `owner/name` format.' }),
        provider: z
          .enum(['github', 'github_enterprise'])
          .meta({
            description:
              'The repository integration provider.\n\n* `github`\n* `github_enterprise`',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsBuildDistributionLatest: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        appId: z.string().min(1),
        platform: z.enum(['apple', 'android']),
        buildVersion: z.string().min(1).exactOptional(),
        buildNumber: z.xor([z.int(), z.string()]).exactOptional(),
        mainBinaryIdentifier: z.string().min(1).exactOptional(),
        buildConfiguration: z.string().min(1).exactOptional(),
        codesigningType: z.string().min(1).exactOptional(),
        installGroups: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({
        latestArtifact: z
          .object({
            buildId: z.string().meta({ description: 'ID of the build' }),
            state: z
              .enum(['UPLOADING', 'UPLOADED', 'PROCESSED', 'FAILED'])
              .meta({ description: 'State of the build' }),
            appInfo: z
              .object({
                appId: z.string().nullable().meta({ description: 'App identifier of the build' }),
                name: z.string().nullable().meta({ description: 'App name' }),
                version: z.string().nullable().meta({ description: 'Version of the build' }),
                buildNumber: z.int().nullable().meta({ description: 'Build number' }),
                artifactType: z
                  .enum(['XCARCHIVE', 'AAB', 'APK'])
                  .nullable()
                  .meta({ description: 'Type of the build file' }),
                dateAdded: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'When the build was uploaded (ISO 8601)' }),
                dateBuilt: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'When the build was built (ISO 8601)' }),
              })
              .meta({ description: 'App details of the build' }),
            gitInfo: z
              .object({
                headSha: z.string().nullable().meta({ description: 'Commit SHA of the build' }),
                baseSha: z
                  .string()
                  .nullable()
                  .meta({ description: 'Commit SHA of the base the build is compared against' }),
                provider: z
                  .string()
                  .nullable()
                  .meta({ description: 'Version control provider, such as github' }),
                headRepoName: z
                  .string()
                  .nullable()
                  .meta({ description: 'Repository name of the head commit' }),
                baseRepoName: z
                  .string()
                  .nullable()
                  .meta({ description: 'Repository name of the base commit' }),
                headRef: z
                  .string()
                  .regex(
                    /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
                  )
                  .max(255)
                  .nullable()
                  .meta({ description: 'Branch or ref of the head commit' }),
                baseRef: z
                  .string()
                  .regex(
                    /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
                  )
                  .max(255)
                  .nullable()
                  .meta({ description: 'Branch or ref of the base commit' }),
                prNumber: z.int().nullable().meta({ description: 'Pull request number' }),
              })
              .nullable()
              .meta({
                description: 'Version control details of the build. Null when the build has none',
              }),
            platform: z
              .string()
              .nullable()
              .meta({ description: 'Platform of the build, in uppercase' }),
            projectId: z.string().meta({ description: 'ID of the project the build belongs to' }),
            projectSlug: z
              .string()
              .meta({ description: 'Slug of the project the build belongs to' }),
            buildConfiguration: z
              .string()
              .nullable()
              .meta({ description: 'Name of the build configuration, such as Release' }),
            isInstallable: z.boolean().meta({ description: 'Whether the build can be installed' }),
            installUrl: z
              .url()
              .nullable()
              .meta({
                description: "URL to install the build. Null when the build isn't installable",
              }),
            installUrlExpiresAt: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'When installUrl expires (ISO 8601)' }),
            downloadCount: z
              .int()
              .meta({ description: 'Number of times the build was downloaded' }),
            releaseNotes: z
              .string()
              .nullable()
              .meta({ description: 'Release notes uploaded with the build' }),
            installGroups: z
              .array(z.string())
              .nullable()
              .meta({ description: 'Install groups the build belongs to' }),
            isCodeSignatureValid: z
              .boolean()
              .nullable()
              .meta({
                description:
                  "Whether the build's code signature is valid. Only set for Apple builds",
              }),
            profileName: z
              .string()
              .nullable()
              .meta({ description: 'Name of the provisioning profile. Only set for Apple builds' }),
            codesigningType: z
              .string()
              .nullable()
              .meta({
                description:
                  'Code signing type, such as development or app-store. Only set for Apple builds',
              }),
          })
          .nullable()
          .meta({
            description:
              "Latest installable build that matches the filters. Null when there's none",
          }),
        currentArtifact: z
          .object({
            buildId: z.string().meta({ description: 'ID of the build' }),
            state: z
              .enum(['UPLOADING', 'UPLOADED', 'PROCESSED', 'FAILED'])
              .meta({ description: 'State of the build' }),
            appInfo: z
              .object({
                appId: z.string().nullable().meta({ description: 'App identifier of the build' }),
                name: z.string().nullable().meta({ description: 'App name' }),
                version: z.string().nullable().meta({ description: 'Version of the build' }),
                buildNumber: z.int().nullable().meta({ description: 'Build number' }),
                artifactType: z
                  .enum(['XCARCHIVE', 'AAB', 'APK'])
                  .nullable()
                  .meta({ description: 'Type of the build file' }),
                dateAdded: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'When the build was uploaded (ISO 8601)' }),
                dateBuilt: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'When the build was built (ISO 8601)' }),
              })
              .meta({ description: 'App details of the build' }),
            gitInfo: z
              .object({
                headSha: z.string().nullable().meta({ description: 'Commit SHA of the build' }),
                baseSha: z
                  .string()
                  .nullable()
                  .meta({ description: 'Commit SHA of the base the build is compared against' }),
                provider: z
                  .string()
                  .nullable()
                  .meta({ description: 'Version control provider, such as github' }),
                headRepoName: z
                  .string()
                  .nullable()
                  .meta({ description: 'Repository name of the head commit' }),
                baseRepoName: z
                  .string()
                  .nullable()
                  .meta({ description: 'Repository name of the base commit' }),
                headRef: z
                  .string()
                  .regex(
                    /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
                  )
                  .max(255)
                  .nullable()
                  .meta({ description: 'Branch or ref of the head commit' }),
                baseRef: z
                  .string()
                  .regex(
                    /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
                  )
                  .max(255)
                  .nullable()
                  .meta({ description: 'Branch or ref of the base commit' }),
                prNumber: z.int().nullable().meta({ description: 'Pull request number' }),
              })
              .nullable()
              .meta({
                description: 'Version control details of the build. Null when the build has none',
              }),
            platform: z
              .string()
              .nullable()
              .meta({ description: 'Platform of the build, in uppercase' }),
            projectId: z.string().meta({ description: 'ID of the project the build belongs to' }),
            projectSlug: z
              .string()
              .meta({ description: 'Slug of the project the build belongs to' }),
            buildConfiguration: z
              .string()
              .nullable()
              .meta({ description: 'Name of the build configuration, such as Release' }),
            isInstallable: z.boolean().meta({ description: 'Whether the build can be installed' }),
            installUrl: z
              .url()
              .nullable()
              .meta({
                description: "URL to install the build. Null when the build isn't installable",
              }),
            installUrlExpiresAt: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'When installUrl expires (ISO 8601)' }),
            downloadCount: z
              .int()
              .meta({ description: 'Number of times the build was downloaded' }),
            releaseNotes: z
              .string()
              .nullable()
              .meta({ description: 'Release notes uploaded with the build' }),
            installGroups: z
              .array(z.string())
              .nullable()
              .meta({ description: 'Install groups the build belongs to' }),
            isCodeSignatureValid: z
              .boolean()
              .nullable()
              .meta({
                description:
                  "Whether the build's code signature is valid. Only set for Apple builds",
              }),
            profileName: z
              .string()
              .nullable()
              .meta({ description: 'Name of the provisioning profile. Only set for Apple builds' }),
            codesigningType: z
              .string()
              .nullable()
              .meta({
                description:
                  'Code signing type, such as development or app-store. Only set for Apple builds',
              }),
          })
          .nullable()
          .meta({
            description:
              "Build that matches the given buildVersion. Null when buildVersion isn't given or no build matches",
          }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsSnapshots: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        app_id: z
          .string()
          .max(255)
          .meta({
            description: 'ID of the app the snapshot belongs to, such as `com.example.app`.',
          }),
        images: z
          .record(
            z.string(),
            z.looseObject({
              content_hash: z
                .string()
                .meta({
                  description: 'Hash of the uploaded image file, which identifies the image.',
                }),
              display_name: z
                .string()
                .nullable()
                .meta({ description: 'Name to show for the image.' })
                .exactOptional(),
              group: z
                .string()
                .nullable()
                .meta({ description: 'Group to show the image in, such as a device name.' })
                .exactOptional(),
              width: z.int().min(0).meta({ description: 'Width in pixels.' }),
              height: z.int().min(0).meta({ description: 'Height in pixels.' }),
              diff_threshold: z
                .number()
                .min(0)
                .lt(1)
                .nullable()
                .meta({ description: "Overrides the snapshot's `diff_threshold` for this image." })
                .exactOptional(),
              description: z
                .string()
                .nullable()
                .meta({ description: 'Description of the image.' })
                .exactOptional(),
              tags: z
                .xor([z.record(z.string(), z.string()), z.array(z.string())])
                .nullable()
                .meta({
                  description:
                    'Tags of the image, as an object of names to values or a list of names.',
                })
                .exactOptional(),
              canvas_theme: z
                .enum(['light', 'dark'])
                .nullable()
                .meta({
                  description: 'Theme the image was rendered in. Other values count as not set.',
                })
                .exactOptional(),
            }),
          )
          .meta({ description: "Metadata of the snapshot's images, keyed by image file name." }),
        diff_threshold: z
          .number()
          .min(0)
          .lt(1)
          .meta({
            description:
              'Fraction of changed pixels, from 0 up to but not including 1, above which an image counts as changed. Images can override it.',
          })
          .exactOptional(),
        selective: z
          .boolean()
          .meta({
            description:
              "Whether the snapshot holds only some of the app's images. Requires `base_sha`.",
          })
          .exactOptional(),
        all_image_file_names: z
          .array(z.string())
          .max(100000)
          .meta({
            description:
              "File names of all the app's images, including the ones a selective snapshot leaves out. Requires `selective`, and must include every key of `images`.",
          })
          .exactOptional(),
        head_sha: z
          .string()
          .regex(/^(|[0-9a-f]{40})$/)
          .meta({ description: 'SHA of the commit the build was made from.' })
          .exactOptional(),
        base_sha: z
          .string()
          .regex(/^(|[0-9a-f]{40})$/)
          .meta({
            description:
              'SHA of the commit to compare against, such as the merge base of a pull request. Requires `head_sha`.',
          })
          .exactOptional(),
        provider: z
          .string()
          .max(255)
          .meta({ description: 'VCS provider of the repository, such as `github`.' })
          .exactOptional(),
        head_repo_name: z
          .string()
          .max(255)
          .meta({
            description: 'Name of the repository the build was made from, such as `owner/repo`.',
          })
          .exactOptional(),
        base_repo_name: z
          .string()
          .max(255)
          .meta({ description: 'Name of the repository of the base commit, such as `owner/repo`.' })
          .exactOptional(),
        head_ref: z
          .string()
          .regex(
            /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
          )
          .max(255)
          .meta({ description: 'Branch or ref the build was made from, such as `feature/xyz`.' })
          .exactOptional(),
        base_ref: z
          .string()
          .regex(
            /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
          )
          .max(255)
          .meta({ description: 'Branch or ref of the base commit, such as `main`.' })
          .exactOptional(),
        pr_number: z
          .int()
          .min(1)
          .meta({ description: 'Number of the pull request the build belongs to.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        artifactId: z.string().meta({ description: 'ID of the build created for the snapshot' }),
        snapshotMetricsId: z.string().meta({ description: 'ID of the snapshot' }),
        imageCount: z.int().meta({ description: 'Number of images in the snapshot' }),
        snapshotUrl: z.url().meta({ description: 'URL of the snapshot in Sentry' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugProfilingProfilesProfileId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        profile_id: z.string(),
      }),
    )
    .output(z.record(z.string(), z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReleases: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        environment: z.array(z.string()).exactOptional(),
        query: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          ref: z
            .string()
            .nullable()
            .meta({ description: 'Version control reference, such as a commit SHA or tag' })
            .exactOptional(),
          url: z.string().nullable().meta({ description: 'Release URL' }).exactOptional(),
          dateReleased: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'When the release went live (ISO 8601)' })
            .exactOptional(),
          dateCreated: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'When the release was created (ISO 8601)' })
            .exactOptional(),
          dateStarted: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'When the release started (ISO 8601)' })
            .exactOptional(),
          owner: z
            .object({
              identities: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'SSO identity ID' }),
                    name: z
                      .string()
                      .meta({ description: "User's identifier at the auth provider" }),
                    organization: z
                      .object({
                        slug: z.string().meta({ description: 'Organization slug' }),
                        name: z.string().meta({ description: 'Organization name' }),
                      })
                      .meta({ description: 'Organization the auth provider belongs to' }),
                    provider: z
                      .object({
                        id: z
                          .string()
                          .meta({ description: 'Auth provider key, such as google or saml2' }),
                        name: z.string().meta({ description: 'Display name of the auth provider' }),
                      })
                      .meta({ description: 'Auth provider of the identity' }),
                    dateVerified: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description:
                          'When the identity was last verified by signing in through the auth provider',
                      }),
                    dateSynced: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description: 'When the identity was last synced from the auth provider',
                      }),
                  }),
                )
                .meta({
                  description:
                    'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                })
                .exactOptional(),
              avatar: z
                .object({
                  avatarType: z
                    .enum(['letter_avatar', 'upload', 'gravatar'])
                    .meta({ description: 'Avatar type' })
                    .exactOptional(),
                  avatarUuid: z
                    .string()
                    .regex(/^[0-9a-f]{32}$/)
                    .nullable()
                    .meta({ description: 'ID of the uploaded avatar image, or null' })
                    .exactOptional(),
                  avatarUrl: z
                    .string()
                    .nullable()
                    .meta({ description: 'URL of the avatar image, or null if none is set' })
                    .exactOptional(),
                })
                .meta({ description: 'User avatar' })
                .exactOptional(),
              authenticators: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'Authenticator ID' }),
                    type: z
                      .string()
                      .meta({
                        description: 'Authenticator type, such as totp, sms, u2f or recovery',
                      }),
                    name: z
                      .string()
                      .meta({ description: 'Display name of the authenticator type' }),
                    dateCreated: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'When the authenticator was added' }),
                    dateUsed: z.iso
                      .datetime({ offset: true })
                      .nullable()
                      .meta({ description: 'When the authenticator was last used, or null' }),
                  }),
                )
                .meta({
                  description:
                    'Two-factor authenticators of the user, without backup methods such as recovery codes',
                })
                .exactOptional(),
              canReset2fa: z
                .boolean()
                .meta({
                  description:
                    "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                })
                .exactOptional(),
              id: z
                .string()
                .regex(/^[0-9]+$/)
                .meta({ description: 'User ID' }),
              name: z
                .string()
                .meta({
                  description:
                    "Display name: the user's name, or their email or username if no name is set",
                }),
              username: z.string().meta({ description: 'Username' }),
              email: z.string().meta({ description: 'Primary email address' }),
              avatarUrl: z
                .string()
                .meta({ description: 'Gravatar URL for the primary email address' }),
              isActive: z.boolean().meta({ description: 'Whether the account is active' }),
              isSuspended: z
                .boolean()
                .meta({
                  description: "Whether the account is suspended. Suspended users can't sign in",
                }),
              hasPasswordAuth: z
                .boolean()
                .meta({ description: 'Whether the user has a password set' }),
              isManaged: z
                .boolean()
                .meta({
                  description:
                    'Whether the account is managed, which stops the user from changing their username, password and similar details',
                }),
              dateJoined: z.iso
                .datetime({ offset: true })
                .meta({ description: 'When the account was created' }),
              lastLogin: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({ description: 'When the user last signed in, or null' }),
              has2fa: z
                .boolean()
                .meta({ description: 'Whether the user has two-factor authentication enabled' }),
              lastActive: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({ description: 'When the user was last active, or null' }),
              isSuperuser: z.boolean().meta({ description: 'Whether the user is a superuser' }),
              isStaff: z.boolean().meta({ description: 'Whether the user has staff status' }),
              experiments: z
                .record(z.string(), z.string())
                .meta({ description: 'Deprecated. Always an empty object' }),
              emails: z
                .array(
                  z.object({
                    id: z.string().meta({ description: 'Email ID' }),
                    email: z.string().meta({ description: 'Email address' }),
                    is_verified: z
                      .boolean()
                      .meta({ description: 'Whether the email address is verified' }),
                  }),
                )
                .meta({
                  description:
                    'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                }),
            })
            .nullable()
            .meta({ description: 'Release owner' })
            .exactOptional(),
          lastCommit: z
            .object({
              id: z.string().meta({ description: 'Commit SHA' }),
              message: z.string().nullable().meta({ description: 'Commit message' }),
              dateCreated: z.iso
                .datetime({ offset: true })
                .meta({ description: 'When the commit was made (ISO 8601)' }),
              pullRequest: z
                .object({
                  id: z
                    .string()
                    .meta({ description: 'Number or key of the pull request in the provider' }),
                  title: z.string().nullable().meta({ description: 'Title of the pull request' }),
                  message: z
                    .string()
                    .nullable()
                    .meta({ description: 'Description of the pull request' }),
                  dateCreated: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'When Sentry recorded the pull request (ISO 8601)' }),
                  mergedAt: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({
                      description:
                        "When the pull request was merged (ISO 8601). Null when it isn't merged",
                    }),
                  status: z
                    .enum(['merged', 'open', 'closed', 'draft', 'unknown'])
                    .nullable()
                    .meta({
                      description:
                        'State of the pull request: merged, open, closed, draft or unknown. Null when not known',
                    }),
                  repository: z
                    .object({
                      url: z
                        .string()
                        .nullable()
                        .meta({ description: 'URL of the repository' })
                        .exactOptional(),
                      provider: z
                        .record(z.string(), z.string())
                        .meta({ description: 'Provider of the repository, with its id and name' })
                        .exactOptional(),
                      status: z
                        .enum(['active', 'disabled', 'pending_deletion', 'deletion_in_progress'])
                        .meta({ description: 'Status of the repository' })
                        .exactOptional(),
                      integrationId: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            "ID of the repository's integration. Null for repositories added without an integration",
                        })
                        .exactOptional(),
                      externalSlug: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'Identifier of the repository in the provider, such as owner/name',
                        })
                        .exactOptional(),
                      externalId: z
                        .string()
                        .nullable()
                        .meta({ description: 'ID of the repository in the provider' })
                        .exactOptional(),
                      settings: z
                        .object({
                          enabledCodeReview: z
                            .boolean()
                            .meta({
                              description: 'Whether AI code review is on for the repository',
                            }),
                          codeReviewTriggers: z
                            .array(z.string())
                            .meta({
                              description:
                                'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                            }),
                        })
                        .nullable()
                        .meta({
                          description:
                            'Settings of the repository. Only set when expand includes settings. Null when it has none',
                        })
                        .exactOptional(),
                      id: z.string().meta({ description: 'ID of the repository' }),
                      name: z
                        .string()
                        .meta({ description: 'Name of the repository, such as owner/name' }),
                      dateCreated: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description: 'When the repository was added to Sentry (ISO 8601)',
                        }),
                    })
                    .meta({ description: 'Repository of the pull request' }),
                  author: z
                    .union([
                      z.object({
                        identities: z
                          .array(
                            z.object({
                              id: z.string().meta({ description: 'SSO identity ID' }),
                              name: z
                                .string()
                                .meta({ description: "User's identifier at the auth provider" }),
                              organization: z
                                .object({
                                  slug: z.string().meta({ description: 'Organization slug' }),
                                  name: z.string().meta({ description: 'Organization name' }),
                                })
                                .meta({ description: 'Organization the auth provider belongs to' }),
                              provider: z
                                .object({
                                  id: z
                                    .string()
                                    .meta({
                                      description: 'Auth provider key, such as google or saml2',
                                    }),
                                  name: z
                                    .string()
                                    .meta({ description: 'Display name of the auth provider' }),
                                })
                                .meta({ description: 'Auth provider of the identity' }),
                              dateVerified: z.iso
                                .datetime({ offset: true })
                                .meta({
                                  description:
                                    'When the identity was last verified by signing in through the auth provider',
                                }),
                              dateSynced: z.iso
                                .datetime({ offset: true })
                                .meta({
                                  description:
                                    'When the identity was last synced from the auth provider',
                                }),
                            }),
                          )
                          .meta({
                            description:
                              'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                          })
                          .exactOptional(),
                        avatar: z
                          .object({
                            avatarType: z
                              .enum(['letter_avatar', 'upload', 'gravatar'])
                              .meta({ description: 'Avatar type' })
                              .exactOptional(),
                            avatarUuid: z
                              .string()
                              .regex(/^[0-9a-f]{32}$/)
                              .nullable()
                              .meta({ description: 'ID of the uploaded avatar image, or null' })
                              .exactOptional(),
                            avatarUrl: z
                              .string()
                              .nullable()
                              .meta({
                                description: 'URL of the avatar image, or null if none is set',
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'User avatar' })
                          .exactOptional(),
                        authenticators: z
                          .array(
                            z.object({
                              id: z.string().meta({ description: 'Authenticator ID' }),
                              type: z
                                .string()
                                .meta({
                                  description:
                                    'Authenticator type, such as totp, sms, u2f or recovery',
                                }),
                              name: z
                                .string()
                                .meta({ description: 'Display name of the authenticator type' }),
                              dateCreated: z.iso
                                .datetime({ offset: true })
                                .meta({ description: 'When the authenticator was added' }),
                              dateUsed: z.iso
                                .datetime({ offset: true })
                                .nullable()
                                .meta({
                                  description: 'When the authenticator was last used, or null',
                                }),
                            }),
                          )
                          .meta({
                            description:
                              'Two-factor authenticators of the user, without backup methods such as recovery codes',
                          })
                          .exactOptional(),
                        canReset2fa: z
                          .boolean()
                          .meta({
                            description:
                              "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                          })
                          .exactOptional(),
                        id: z
                          .string()
                          .regex(/^[0-9]+$/)
                          .meta({ description: 'User ID' }),
                        name: z
                          .string()
                          .meta({
                            description:
                              "Display name: the user's name, or their email or username if no name is set",
                          }),
                        username: z.string().meta({ description: 'Username' }),
                        email: z.string().meta({ description: 'Primary email address' }),
                        avatarUrl: z
                          .string()
                          .meta({ description: 'Gravatar URL for the primary email address' }),
                        isActive: z
                          .boolean()
                          .meta({ description: 'Whether the account is active' }),
                        isSuspended: z
                          .boolean()
                          .meta({
                            description:
                              "Whether the account is suspended. Suspended users can't sign in",
                          }),
                        hasPasswordAuth: z
                          .boolean()
                          .meta({ description: 'Whether the user has a password set' }),
                        isManaged: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the account is managed, which stops the user from changing their username, password and similar details',
                          }),
                        dateJoined: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'When the account was created' }),
                        lastLogin: z.iso
                          .datetime({ offset: true })
                          .nullable()
                          .meta({ description: 'When the user last signed in, or null' }),
                        has2fa: z
                          .boolean()
                          .meta({
                            description: 'Whether the user has two-factor authentication enabled',
                          }),
                        lastActive: z.iso
                          .datetime({ offset: true })
                          .nullable()
                          .meta({ description: 'When the user was last active, or null' }),
                        isSuperuser: z
                          .boolean()
                          .meta({ description: 'Whether the user is a superuser' }),
                        isStaff: z
                          .boolean()
                          .meta({ description: 'Whether the user has staff status' }),
                        experiments: z
                          .record(z.string(), z.string())
                          .meta({ description: 'Deprecated. Always an empty object' }),
                        emails: z
                          .array(
                            z.object({
                              id: z.string().meta({ description: 'Email ID' }),
                              email: z.string().meta({ description: 'Email address' }),
                              is_verified: z
                                .boolean()
                                .meta({ description: 'Whether the email address is verified' }),
                            }),
                          )
                          .meta({
                            description:
                              'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                          }),
                      }),
                      z.object({
                        name: z.string().nullable().meta({ description: 'Commit author name' }),
                        email: z.string().meta({ description: 'Commit author email' }),
                      }),
                      z
                        .object({})
                        .meta({
                          description:
                            "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                        }),
                    ])
                    .meta({
                      description:
                        'Author of the pull request, or an empty object when it has none',
                    }),
                  externalUrl: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        "URL of the pull request in the provider, or null when the provider can't build one",
                    }),
                })
                .nullable()
                .meta({ description: 'Pull request the commit belongs to' }),
              suspectCommitType: z
                .string()
                .meta({
                  description:
                    'How the commit was found as a suspect commit: via commit in release or via SCM integration. Empty for other commits',
                }),
              repository: z
                .object({
                  url: z
                    .string()
                    .nullable()
                    .meta({ description: 'URL of the repository' })
                    .exactOptional(),
                  provider: z
                    .record(z.string(), z.string())
                    .meta({ description: 'Provider of the repository, with its id and name' })
                    .exactOptional(),
                  status: z
                    .enum(['active', 'disabled', 'pending_deletion', 'deletion_in_progress'])
                    .meta({ description: 'Status of the repository' })
                    .exactOptional(),
                  integrationId: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        "ID of the repository's integration. Null for repositories added without an integration",
                    })
                    .exactOptional(),
                  externalSlug: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Identifier of the repository in the provider, such as owner/name',
                    })
                    .exactOptional(),
                  externalId: z
                    .string()
                    .nullable()
                    .meta({ description: 'ID of the repository in the provider' })
                    .exactOptional(),
                  settings: z
                    .object({
                      enabledCodeReview: z
                        .boolean()
                        .meta({ description: 'Whether AI code review is on for the repository' }),
                      codeReviewTriggers: z
                        .array(z.string())
                        .meta({
                          description:
                            'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                        }),
                    })
                    .nullable()
                    .meta({
                      description:
                        'Settings of the repository. Only set when expand includes settings. Null when it has none',
                    })
                    .exactOptional(),
                  id: z.string().meta({ description: 'ID of the repository' }),
                  name: z
                    .string()
                    .meta({ description: 'Name of the repository, such as owner/name' }),
                  dateCreated: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'When the repository was added to Sentry (ISO 8601)' }),
                })
                .meta({ description: 'Repository the commit belongs to' })
                .exactOptional(),
              author: z
                .union([
                  z.object({
                    identities: z
                      .array(
                        z.object({
                          id: z.string().meta({ description: 'SSO identity ID' }),
                          name: z
                            .string()
                            .meta({ description: "User's identifier at the auth provider" }),
                          organization: z
                            .object({
                              slug: z.string().meta({ description: 'Organization slug' }),
                              name: z.string().meta({ description: 'Organization name' }),
                            })
                            .meta({ description: 'Organization the auth provider belongs to' }),
                          provider: z
                            .object({
                              id: z
                                .string()
                                .meta({
                                  description: 'Auth provider key, such as google or saml2',
                                }),
                              name: z
                                .string()
                                .meta({ description: 'Display name of the auth provider' }),
                            })
                            .meta({ description: 'Auth provider of the identity' }),
                          dateVerified: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'When the identity was last verified by signing in through the auth provider',
                            }),
                          dateSynced: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'When the identity was last synced from the auth provider',
                            }),
                        }),
                      )
                      .meta({
                        description:
                          'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                      })
                      .exactOptional(),
                    avatar: z
                      .object({
                        avatarType: z
                          .enum(['letter_avatar', 'upload', 'gravatar'])
                          .meta({ description: 'Avatar type' })
                          .exactOptional(),
                        avatarUuid: z
                          .string()
                          .regex(/^[0-9a-f]{32}$/)
                          .nullable()
                          .meta({ description: 'ID of the uploaded avatar image, or null' })
                          .exactOptional(),
                        avatarUrl: z
                          .string()
                          .nullable()
                          .meta({ description: 'URL of the avatar image, or null if none is set' })
                          .exactOptional(),
                      })
                      .meta({ description: 'User avatar' })
                      .exactOptional(),
                    authenticators: z
                      .array(
                        z.object({
                          id: z.string().meta({ description: 'Authenticator ID' }),
                          type: z
                            .string()
                            .meta({
                              description: 'Authenticator type, such as totp, sms, u2f or recovery',
                            }),
                          name: z
                            .string()
                            .meta({ description: 'Display name of the authenticator type' }),
                          dateCreated: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'When the authenticator was added' }),
                          dateUsed: z.iso
                            .datetime({ offset: true })
                            .nullable()
                            .meta({ description: 'When the authenticator was last used, or null' }),
                        }),
                      )
                      .meta({
                        description:
                          'Two-factor authenticators of the user, without backup methods such as recovery codes',
                      })
                      .exactOptional(),
                    canReset2fa: z
                      .boolean()
                      .meta({
                        description:
                          "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .regex(/^[0-9]+$/)
                      .meta({ description: 'User ID' }),
                    name: z
                      .string()
                      .meta({
                        description:
                          "Display name: the user's name, or their email or username if no name is set",
                      }),
                    username: z.string().meta({ description: 'Username' }),
                    email: z.string().meta({ description: 'Primary email address' }),
                    avatarUrl: z
                      .string()
                      .meta({ description: 'Gravatar URL for the primary email address' }),
                    isActive: z.boolean().meta({ description: 'Whether the account is active' }),
                    isSuspended: z
                      .boolean()
                      .meta({
                        description:
                          "Whether the account is suspended. Suspended users can't sign in",
                      }),
                    hasPasswordAuth: z
                      .boolean()
                      .meta({ description: 'Whether the user has a password set' }),
                    isManaged: z
                      .boolean()
                      .meta({
                        description:
                          'Whether the account is managed, which stops the user from changing their username, password and similar details',
                      }),
                    dateJoined: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'When the account was created' }),
                    lastLogin: z.iso
                      .datetime({ offset: true })
                      .nullable()
                      .meta({ description: 'When the user last signed in, or null' }),
                    has2fa: z
                      .boolean()
                      .meta({
                        description: 'Whether the user has two-factor authentication enabled',
                      }),
                    lastActive: z.iso
                      .datetime({ offset: true })
                      .nullable()
                      .meta({ description: 'When the user was last active, or null' }),
                    isSuperuser: z
                      .boolean()
                      .meta({ description: 'Whether the user is a superuser' }),
                    isStaff: z.boolean().meta({ description: 'Whether the user has staff status' }),
                    experiments: z
                      .record(z.string(), z.string())
                      .meta({ description: 'Deprecated. Always an empty object' }),
                    emails: z
                      .array(
                        z.object({
                          id: z.string().meta({ description: 'Email ID' }),
                          email: z.string().meta({ description: 'Email address' }),
                          is_verified: z
                            .boolean()
                            .meta({ description: 'Whether the email address is verified' }),
                        }),
                      )
                      .meta({
                        description:
                          'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                      }),
                  }),
                  z.object({
                    name: z.string().nullable().meta({ description: 'Commit author name' }),
                    email: z.string().meta({ description: 'Commit author email' }),
                  }),
                  z
                    .object({})
                    .meta({
                      description:
                        "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                    }),
                ])
                .meta({
                  description:
                    'Author of the commit: a Sentry user when the email matches one, otherwise the name and email from the commit',
                })
                .exactOptional(),
            })
            .nullable()
            .meta({ description: 'Most recent commit in the release' })
            .exactOptional(),
          lastDeploy: z
            .object({
              dateStarted: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({ description: 'When the deploy started (ISO 8601)' })
                .exactOptional(),
              url: z.string().nullable().meta({ description: 'URL of the deploy' }).exactOptional(),
              id: z.string().meta({ description: 'ID of the deploy' }),
              environment: z
                .string()
                .meta({ description: 'Environment the release was deployed to' }),
              dateFinished: z.iso
                .datetime({ offset: true })
                .meta({ description: 'When the deploy finished (ISO 8601)' }),
              name: z.string().nullable().meta({ description: 'Name of the deploy' }),
            })
            .nullable()
            .meta({ description: 'Most recent deploy of the release' })
            .exactOptional(),
          firstEvent: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'When the release received its first event (ISO 8601)' })
            .exactOptional(),
          lastEvent: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'When the release received its most recent event (ISO 8601)' })
            .exactOptional(),
          currentProjectMeta: z
            .object({
              sessionsLowerBound: z
                .string()
                .nullable()
                .meta({ description: "Start of the release's sessions in the project (ISO 8601)" })
                .exactOptional(),
              sessionsUpperBound: z
                .string()
                .nullable()
                .meta({ description: "End of the release's sessions in the project (ISO 8601)" })
                .exactOptional(),
              nextReleaseVersion: z
                .string()
                .nullable()
                .meta({ description: 'Version of the next release in the project' })
                .exactOptional(),
              prevReleaseVersion: z
                .string()
                .nullable()
                .meta({ description: 'Version of the previous release in the project' })
                .exactOptional(),
              firstReleaseVersion: z
                .string()
                .nullable()
                .meta({ description: 'Version of the first release in the project' })
                .exactOptional(),
              lastReleaseVersion: z
                .string()
                .nullable()
                .meta({ description: 'Version of the latest release in the project' })
                .exactOptional(),
            })
            .nullable()
            .meta({
              description:
                'Session bounds and neighboring release versions in the current project, when a project is requested',
            })
            .exactOptional(),
          userAgent: z
            .string()
            .nullable()
            .meta({ description: 'User agent of the client that created the release' })
            .exactOptional(),
          adoptionStages: z
            .record(
              z.string(),
              z.object({
                stage: z
                  .enum(['adopted', 'low_adoption', 'replaced'])
                  .meta({ description: 'Adoption stage of the release' }),
                adopted: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'When the release was adopted (ISO 8601)' }),
                unadopted: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'When the release stopped being adopted (ISO 8601)' }),
              }),
            )
            .nullable()
            .meta({
              description: 'Adoption stage of the release in each project, keyed by project slug',
            })
            .exactOptional(),
          id: z.int().meta({ description: 'Release ID' }),
          version: z.string().meta({ description: 'Version of the release' }),
          newGroups: z
            .int()
            .meta({ description: 'Number of new issues first seen in the release' }),
          status: z.enum(['open', 'archived']).meta({ description: 'Release status' }),
          shortVersion: z.string().meta({ description: 'Shortened release version' }),
          versionInfo: z
            .object({
              description: z
                .string()
                .meta({ description: 'Human-readable version, such as 1.0.0 (123)' })
                .exactOptional(),
              package: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Package name parsed from the release version, such as com.example.app',
                }),
              version: z
                .object({
                  major: z.int().meta({ description: 'Major version' }).exactOptional(),
                  minor: z.int().meta({ description: 'Minor version' }).exactOptional(),
                  patch: z.int().meta({ description: 'Patch version' }).exactOptional(),
                  pre: z
                    .string()
                    .nullable()
                    .meta({ description: 'Pre-release identifier, such as rc1' })
                    .exactOptional(),
                  buildCode: z
                    .string()
                    .nullable()
                    .meta({ description: 'Build code, such as 123' })
                    .exactOptional(),
                  components: z
                    .int()
                    .meta({ description: 'Number of version components given' })
                    .exactOptional(),
                  raw: z
                    .string()
                    .meta({ description: 'Version string the release was created with' }),
                })
                .meta({
                  description:
                    "Parsed version: the raw string, plus major, minor, patch, pre, buildCode and components when it's a semantic version",
                }),
              buildHash: z
                .string()
                .nullable()
                .meta({ description: 'Build hash parsed from the release version' }),
            })
            .nullable()
            .meta({ description: 'Parsed version information' }),
          data: z
            .record(z.string(), z.any())
            .meta({ description: 'Extra data stored on the release' }),
          commitCount: z.int().meta({ description: 'Number of commits in the release' }),
          deployCount: z.int().meta({ description: 'Number of deploys of the release' }),
          authors: z
            .array(
              z.union([
                z.object({
                  identities: z
                    .array(
                      z.object({
                        id: z.string().meta({ description: 'SSO identity ID' }),
                        name: z
                          .string()
                          .meta({ description: "User's identifier at the auth provider" }),
                        organization: z
                          .object({
                            slug: z.string().meta({ description: 'Organization slug' }),
                            name: z.string().meta({ description: 'Organization name' }),
                          })
                          .meta({ description: 'Organization the auth provider belongs to' }),
                        provider: z
                          .object({
                            id: z
                              .string()
                              .meta({ description: 'Auth provider key, such as google or saml2' }),
                            name: z
                              .string()
                              .meta({ description: 'Display name of the auth provider' }),
                          })
                          .meta({ description: 'Auth provider of the identity' }),
                        dateVerified: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'When the identity was last verified by signing in through the auth provider',
                          }),
                        dateSynced: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description: 'When the identity was last synced from the auth provider',
                          }),
                      }),
                    )
                    .meta({
                      description:
                        'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                    })
                    .exactOptional(),
                  avatar: z
                    .object({
                      avatarType: z
                        .enum(['letter_avatar', 'upload', 'gravatar'])
                        .meta({ description: 'Avatar type' })
                        .exactOptional(),
                      avatarUuid: z
                        .string()
                        .regex(/^[0-9a-f]{32}$/)
                        .nullable()
                        .meta({ description: 'ID of the uploaded avatar image, or null' })
                        .exactOptional(),
                      avatarUrl: z
                        .string()
                        .nullable()
                        .meta({ description: 'URL of the avatar image, or null if none is set' })
                        .exactOptional(),
                    })
                    .meta({ description: 'User avatar' })
                    .exactOptional(),
                  authenticators: z
                    .array(
                      z.object({
                        id: z.string().meta({ description: 'Authenticator ID' }),
                        type: z
                          .string()
                          .meta({
                            description: 'Authenticator type, such as totp, sms, u2f or recovery',
                          }),
                        name: z
                          .string()
                          .meta({ description: 'Display name of the authenticator type' }),
                        dateCreated: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'When the authenticator was added' }),
                        dateUsed: z.iso
                          .datetime({ offset: true })
                          .nullable()
                          .meta({ description: 'When the authenticator was last used, or null' }),
                      }),
                    )
                    .meta({
                      description:
                        'Two-factor authenticators of the user, without backup methods such as recovery codes',
                    })
                    .exactOptional(),
                  canReset2fa: z
                    .boolean()
                    .meta({
                      description:
                        "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .regex(/^[0-9]+$/)
                    .meta({ description: 'User ID' }),
                  name: z
                    .string()
                    .meta({
                      description:
                        "Display name: the user's name, or their email or username if no name is set",
                    }),
                  username: z.string().meta({ description: 'Username' }),
                  email: z.string().meta({ description: 'Primary email address' }),
                  avatarUrl: z
                    .string()
                    .meta({ description: 'Gravatar URL for the primary email address' }),
                  isActive: z.boolean().meta({ description: 'Whether the account is active' }),
                  isSuspended: z
                    .boolean()
                    .meta({
                      description:
                        "Whether the account is suspended. Suspended users can't sign in",
                    }),
                  hasPasswordAuth: z
                    .boolean()
                    .meta({ description: 'Whether the user has a password set' }),
                  isManaged: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the account is managed, which stops the user from changing their username, password and similar details',
                    }),
                  dateJoined: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'When the account was created' }),
                  lastLogin: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ description: 'When the user last signed in, or null' }),
                  has2fa: z
                    .boolean()
                    .meta({
                      description: 'Whether the user has two-factor authentication enabled',
                    }),
                  lastActive: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ description: 'When the user was last active, or null' }),
                  isSuperuser: z.boolean().meta({ description: 'Whether the user is a superuser' }),
                  isStaff: z.boolean().meta({ description: 'Whether the user has staff status' }),
                  experiments: z
                    .record(z.string(), z.string())
                    .meta({ description: 'Deprecated. Always an empty object' }),
                  emails: z
                    .array(
                      z.object({
                        id: z.string().meta({ description: 'Email ID' }),
                        email: z.string().meta({ description: 'Email address' }),
                        is_verified: z
                          .boolean()
                          .meta({ description: 'Whether the email address is verified' }),
                      }),
                    )
                    .meta({
                      description:
                        'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                    }),
                }),
                z.object({
                  name: z.string().nullable().meta({ description: 'Commit author name' }),
                  email: z.string().meta({ description: 'Commit author email' }),
                }),
              ]),
            )
            .meta({ description: "Authors of the release's commits" }),
          projects: z
            .array(
              z.object({
                healthData: z
                  .object({
                    durationP50: z
                      .number()
                      .nullable()
                      .meta({ description: 'Median session duration in seconds' })
                      .exactOptional(),
                    durationP90: z
                      .number()
                      .nullable()
                      .meta({ description: '90th percentile session duration in seconds' })
                      .exactOptional(),
                    crashFreeUsers: z
                      .number()
                      .nullable()
                      .meta({ description: "Percentage of users who didn't experience a crash" })
                      .exactOptional(),
                    crashFreeSessions: z
                      .number()
                      .nullable()
                      .meta({ description: "Percentage of sessions that didn't crash" })
                      .exactOptional(),
                    totalUsers: z
                      .int()
                      .nullable()
                      .meta({ description: 'Total number of users in the release' })
                      .exactOptional(),
                    totalUsers24h: z
                      .int()
                      .nullable()
                      .meta({
                        description: 'Number of users in the release over the last 24 hours',
                      })
                      .exactOptional(),
                    totalProjectUsers24h: z
                      .int()
                      .nullable()
                      .meta({
                        description: 'Number of users in the project over the last 24 hours',
                      })
                      .exactOptional(),
                    totalSessions: z
                      .int()
                      .nullable()
                      .meta({ description: 'Total number of sessions in the release' })
                      .exactOptional(),
                    totalSessions24h: z
                      .int()
                      .nullable()
                      .meta({
                        description: 'Number of sessions in the release over the last 24 hours',
                      })
                      .exactOptional(),
                    totalProjectSessions24h: z
                      .int()
                      .nullable()
                      .meta({
                        description: 'Number of sessions in the project over the last 24 hours',
                      })
                      .exactOptional(),
                    adoption: z
                      .number()
                      .nullable()
                      .meta({
                        description:
                          "Percentage of the project's users over the last 24 hours that were on the release",
                      })
                      .exactOptional(),
                    sessionsAdoption: z
                      .number()
                      .nullable()
                      .meta({
                        description:
                          "Percentage of the project's sessions over the last 24 hours that were on the release",
                      })
                      .exactOptional(),
                    sessionsCrashed: z.int().meta({ description: 'Number of crashed sessions' }),
                    sessionsErrored: z
                      .int()
                      .meta({ description: 'Number of sessions with errors' }),
                    hasHealthData: z
                      .boolean()
                      .meta({ description: 'Whether the release has session data' }),
                    stats: z
                      .record(z.string(), z.array(z.array(z.int())))
                      .meta({
                        description: 'Session or user counts over time, keyed by stats period',
                      }),
                  })
                  .nullable()
                  .meta({
                    description:
                      'Release health data for the project. Only included when health data is requested',
                  })
                  .exactOptional(),
                dateReleased: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'When the release was released in the project (ISO 8601)' })
                  .exactOptional(),
                dateCreated: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'When the release was created (ISO 8601)' })
                  .exactOptional(),
                dateStarted: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'When work on the release started (ISO 8601)' })
                  .exactOptional(),
                id: z.int().meta({ description: 'ID of the project' }),
                slug: z.string().meta({ description: 'Slug of the project' }),
                name: z.string().meta({ description: 'Name of the project' }),
                platform: z.string().nullable().meta({ description: 'Platform of the project' }),
                platforms: z
                  .array(z.string())
                  .nullable()
                  .meta({ description: 'Platforms of the project' }),
                hasHealthData: z
                  .boolean()
                  .meta({ description: 'Whether the release has session data in the project' }),
                newGroups: z
                  .int()
                  .meta({
                    description: 'Number of new issues first seen in the release in the project',
                  }),
              }),
            )
            .meta({ description: 'Projects in the release' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionCommits: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        version: z.string(),
        cursor: z.string().min(1).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z.string().meta({ description: 'Commit SHA' }),
          message: z.string().nullable().meta({ description: 'Commit message' }),
          dateCreated: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the commit was made (ISO 8601)' }),
          pullRequest: z
            .object({
              id: z
                .string()
                .meta({ description: 'Number or key of the pull request in the provider' }),
              title: z.string().nullable().meta({ description: 'Title of the pull request' }),
              message: z
                .string()
                .nullable()
                .meta({ description: 'Description of the pull request' }),
              dateCreated: z.iso
                .datetime({ offset: true })
                .meta({ description: 'When Sentry recorded the pull request (ISO 8601)' }),
              mergedAt: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({
                  description:
                    "When the pull request was merged (ISO 8601). Null when it isn't merged",
                }),
              status: z
                .enum(['merged', 'open', 'closed', 'draft', 'unknown'])
                .nullable()
                .meta({
                  description:
                    'State of the pull request: merged, open, closed, draft or unknown. Null when not known',
                }),
              repository: z
                .object({
                  url: z
                    .string()
                    .nullable()
                    .meta({ description: 'URL of the repository' })
                    .exactOptional(),
                  provider: z
                    .record(z.string(), z.string())
                    .meta({ description: 'Provider of the repository, with its id and name' })
                    .exactOptional(),
                  status: z
                    .enum(['active', 'disabled', 'pending_deletion', 'deletion_in_progress'])
                    .meta({ description: 'Status of the repository' })
                    .exactOptional(),
                  integrationId: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        "ID of the repository's integration. Null for repositories added without an integration",
                    })
                    .exactOptional(),
                  externalSlug: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Identifier of the repository in the provider, such as owner/name',
                    })
                    .exactOptional(),
                  externalId: z
                    .string()
                    .nullable()
                    .meta({ description: 'ID of the repository in the provider' })
                    .exactOptional(),
                  settings: z
                    .object({
                      enabledCodeReview: z
                        .boolean()
                        .meta({ description: 'Whether AI code review is on for the repository' }),
                      codeReviewTriggers: z
                        .array(z.string())
                        .meta({
                          description:
                            'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                        }),
                    })
                    .nullable()
                    .meta({
                      description:
                        'Settings of the repository. Only set when expand includes settings. Null when it has none',
                    })
                    .exactOptional(),
                  id: z.string().meta({ description: 'ID of the repository' }),
                  name: z
                    .string()
                    .meta({ description: 'Name of the repository, such as owner/name' }),
                  dateCreated: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'When the repository was added to Sentry (ISO 8601)' }),
                })
                .meta({ description: 'Repository of the pull request' }),
              author: z
                .union([
                  z.object({
                    identities: z
                      .array(
                        z.object({
                          id: z.string().meta({ description: 'SSO identity ID' }),
                          name: z
                            .string()
                            .meta({ description: "User's identifier at the auth provider" }),
                          organization: z
                            .object({
                              slug: z.string().meta({ description: 'Organization slug' }),
                              name: z.string().meta({ description: 'Organization name' }),
                            })
                            .meta({ description: 'Organization the auth provider belongs to' }),
                          provider: z
                            .object({
                              id: z
                                .string()
                                .meta({
                                  description: 'Auth provider key, such as google or saml2',
                                }),
                              name: z
                                .string()
                                .meta({ description: 'Display name of the auth provider' }),
                            })
                            .meta({ description: 'Auth provider of the identity' }),
                          dateVerified: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'When the identity was last verified by signing in through the auth provider',
                            }),
                          dateSynced: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'When the identity was last synced from the auth provider',
                            }),
                        }),
                      )
                      .meta({
                        description:
                          'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                      })
                      .exactOptional(),
                    avatar: z
                      .object({
                        avatarType: z
                          .enum(['letter_avatar', 'upload', 'gravatar'])
                          .meta({ description: 'Avatar type' })
                          .exactOptional(),
                        avatarUuid: z
                          .string()
                          .regex(/^[0-9a-f]{32}$/)
                          .nullable()
                          .meta({ description: 'ID of the uploaded avatar image, or null' })
                          .exactOptional(),
                        avatarUrl: z
                          .string()
                          .nullable()
                          .meta({ description: 'URL of the avatar image, or null if none is set' })
                          .exactOptional(),
                      })
                      .meta({ description: 'User avatar' })
                      .exactOptional(),
                    authenticators: z
                      .array(
                        z.object({
                          id: z.string().meta({ description: 'Authenticator ID' }),
                          type: z
                            .string()
                            .meta({
                              description: 'Authenticator type, such as totp, sms, u2f or recovery',
                            }),
                          name: z
                            .string()
                            .meta({ description: 'Display name of the authenticator type' }),
                          dateCreated: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'When the authenticator was added' }),
                          dateUsed: z.iso
                            .datetime({ offset: true })
                            .nullable()
                            .meta({ description: 'When the authenticator was last used, or null' }),
                        }),
                      )
                      .meta({
                        description:
                          'Two-factor authenticators of the user, without backup methods such as recovery codes',
                      })
                      .exactOptional(),
                    canReset2fa: z
                      .boolean()
                      .meta({
                        description:
                          "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .regex(/^[0-9]+$/)
                      .meta({ description: 'User ID' }),
                    name: z
                      .string()
                      .meta({
                        description:
                          "Display name: the user's name, or their email or username if no name is set",
                      }),
                    username: z.string().meta({ description: 'Username' }),
                    email: z.string().meta({ description: 'Primary email address' }),
                    avatarUrl: z
                      .string()
                      .meta({ description: 'Gravatar URL for the primary email address' }),
                    isActive: z.boolean().meta({ description: 'Whether the account is active' }),
                    isSuspended: z
                      .boolean()
                      .meta({
                        description:
                          "Whether the account is suspended. Suspended users can't sign in",
                      }),
                    hasPasswordAuth: z
                      .boolean()
                      .meta({ description: 'Whether the user has a password set' }),
                    isManaged: z
                      .boolean()
                      .meta({
                        description:
                          'Whether the account is managed, which stops the user from changing their username, password and similar details',
                      }),
                    dateJoined: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'When the account was created' }),
                    lastLogin: z.iso
                      .datetime({ offset: true })
                      .nullable()
                      .meta({ description: 'When the user last signed in, or null' }),
                    has2fa: z
                      .boolean()
                      .meta({
                        description: 'Whether the user has two-factor authentication enabled',
                      }),
                    lastActive: z.iso
                      .datetime({ offset: true })
                      .nullable()
                      .meta({ description: 'When the user was last active, or null' }),
                    isSuperuser: z
                      .boolean()
                      .meta({ description: 'Whether the user is a superuser' }),
                    isStaff: z.boolean().meta({ description: 'Whether the user has staff status' }),
                    experiments: z
                      .record(z.string(), z.string())
                      .meta({ description: 'Deprecated. Always an empty object' }),
                    emails: z
                      .array(
                        z.object({
                          id: z.string().meta({ description: 'Email ID' }),
                          email: z.string().meta({ description: 'Email address' }),
                          is_verified: z
                            .boolean()
                            .meta({ description: 'Whether the email address is verified' }),
                        }),
                      )
                      .meta({
                        description:
                          'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                      }),
                  }),
                  z.object({
                    name: z.string().nullable().meta({ description: 'Commit author name' }),
                    email: z.string().meta({ description: 'Commit author email' }),
                  }),
                  z
                    .object({})
                    .meta({
                      description:
                        "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                    }),
                ])
                .meta({
                  description: 'Author of the pull request, or an empty object when it has none',
                }),
              externalUrl: z
                .string()
                .nullable()
                .meta({
                  description:
                    "URL of the pull request in the provider, or null when the provider can't build one",
                }),
            })
            .nullable()
            .meta({ description: 'Pull request the commit belongs to' }),
          suspectCommitType: z
            .string()
            .meta({
              description:
                'How the commit was found as a suspect commit: via commit in release or via SCM integration. Empty for other commits',
            }),
          repository: z
            .object({
              url: z
                .string()
                .nullable()
                .meta({ description: 'URL of the repository' })
                .exactOptional(),
              provider: z
                .record(z.string(), z.string())
                .meta({ description: 'Provider of the repository, with its id and name' })
                .exactOptional(),
              status: z
                .enum(['active', 'disabled', 'pending_deletion', 'deletion_in_progress'])
                .meta({ description: 'Status of the repository' })
                .exactOptional(),
              integrationId: z
                .string()
                .nullable()
                .meta({
                  description:
                    "ID of the repository's integration. Null for repositories added without an integration",
                })
                .exactOptional(),
              externalSlug: z
                .string()
                .nullable()
                .meta({
                  description: 'Identifier of the repository in the provider, such as owner/name',
                })
                .exactOptional(),
              externalId: z
                .string()
                .nullable()
                .meta({ description: 'ID of the repository in the provider' })
                .exactOptional(),
              settings: z
                .object({
                  enabledCodeReview: z
                    .boolean()
                    .meta({ description: 'Whether AI code review is on for the repository' }),
                  codeReviewTriggers: z
                    .array(z.string())
                    .meta({
                      description:
                        'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                    }),
                })
                .nullable()
                .meta({
                  description:
                    'Settings of the repository. Only set when expand includes settings. Null when it has none',
                })
                .exactOptional(),
              id: z.string().meta({ description: 'ID of the repository' }),
              name: z.string().meta({ description: 'Name of the repository, such as owner/name' }),
              dateCreated: z.iso
                .datetime({ offset: true })
                .meta({ description: 'When the repository was added to Sentry (ISO 8601)' }),
            })
            .meta({ description: 'Repository the commit belongs to' })
            .exactOptional(),
          author: z
            .union([
              z.object({
                identities: z
                  .array(
                    z.object({
                      id: z.string().meta({ description: 'SSO identity ID' }),
                      name: z
                        .string()
                        .meta({ description: "User's identifier at the auth provider" }),
                      organization: z
                        .object({
                          slug: z.string().meta({ description: 'Organization slug' }),
                          name: z.string().meta({ description: 'Organization name' }),
                        })
                        .meta({ description: 'Organization the auth provider belongs to' }),
                      provider: z
                        .object({
                          id: z
                            .string()
                            .meta({ description: 'Auth provider key, such as google or saml2' }),
                          name: z
                            .string()
                            .meta({ description: 'Display name of the auth provider' }),
                        })
                        .meta({ description: 'Auth provider of the identity' }),
                      dateVerified: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description:
                            'When the identity was last verified by signing in through the auth provider',
                        }),
                      dateSynced: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description: 'When the identity was last synced from the auth provider',
                        }),
                    }),
                  )
                  .meta({
                    description:
                      'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                  })
                  .exactOptional(),
                avatar: z
                  .object({
                    avatarType: z
                      .enum(['letter_avatar', 'upload', 'gravatar'])
                      .meta({ description: 'Avatar type' })
                      .exactOptional(),
                    avatarUuid: z
                      .string()
                      .regex(/^[0-9a-f]{32}$/)
                      .nullable()
                      .meta({ description: 'ID of the uploaded avatar image, or null' })
                      .exactOptional(),
                    avatarUrl: z
                      .string()
                      .nullable()
                      .meta({ description: 'URL of the avatar image, or null if none is set' })
                      .exactOptional(),
                  })
                  .meta({ description: 'User avatar' })
                  .exactOptional(),
                authenticators: z
                  .array(
                    z.object({
                      id: z.string().meta({ description: 'Authenticator ID' }),
                      type: z
                        .string()
                        .meta({
                          description: 'Authenticator type, such as totp, sms, u2f or recovery',
                        }),
                      name: z
                        .string()
                        .meta({ description: 'Display name of the authenticator type' }),
                      dateCreated: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'When the authenticator was added' }),
                      dateUsed: z.iso
                        .datetime({ offset: true })
                        .nullable()
                        .meta({ description: 'When the authenticator was last used, or null' }),
                    }),
                  )
                  .meta({
                    description:
                      'Two-factor authenticators of the user, without backup methods such as recovery codes',
                  })
                  .exactOptional(),
                canReset2fa: z
                  .boolean()
                  .meta({
                    description:
                      "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                  })
                  .exactOptional(),
                id: z
                  .string()
                  .regex(/^[0-9]+$/)
                  .meta({ description: 'User ID' }),
                name: z
                  .string()
                  .meta({
                    description:
                      "Display name: the user's name, or their email or username if no name is set",
                  }),
                username: z.string().meta({ description: 'Username' }),
                email: z.string().meta({ description: 'Primary email address' }),
                avatarUrl: z
                  .string()
                  .meta({ description: 'Gravatar URL for the primary email address' }),
                isActive: z.boolean().meta({ description: 'Whether the account is active' }),
                isSuspended: z
                  .boolean()
                  .meta({
                    description: "Whether the account is suspended. Suspended users can't sign in",
                  }),
                hasPasswordAuth: z
                  .boolean()
                  .meta({ description: 'Whether the user has a password set' }),
                isManaged: z
                  .boolean()
                  .meta({
                    description:
                      'Whether the account is managed, which stops the user from changing their username, password and similar details',
                  }),
                dateJoined: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'When the account was created' }),
                lastLogin: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'When the user last signed in, or null' }),
                has2fa: z
                  .boolean()
                  .meta({ description: 'Whether the user has two-factor authentication enabled' }),
                lastActive: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'When the user was last active, or null' }),
                isSuperuser: z.boolean().meta({ description: 'Whether the user is a superuser' }),
                isStaff: z.boolean().meta({ description: 'Whether the user has staff status' }),
                experiments: z
                  .record(z.string(), z.string())
                  .meta({ description: 'Deprecated. Always an empty object' }),
                emails: z
                  .array(
                    z.object({
                      id: z.string().meta({ description: 'Email ID' }),
                      email: z.string().meta({ description: 'Email address' }),
                      is_verified: z
                        .boolean()
                        .meta({ description: 'Whether the email address is verified' }),
                    }),
                  )
                  .meta({
                    description:
                      'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                  }),
              }),
              z.object({
                name: z.string().nullable().meta({ description: 'Commit author name' }),
                email: z.string().meta({ description: 'Commit author email' }),
              }),
              z
                .object({})
                .meta({
                  description:
                    "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                }),
            ])
            .meta({
              description:
                'Author of the commit: a Sentry user when the email matches one, otherwise the name and email from the commit',
            })
            .exactOptional(),
          releases: z
            .array(
              z.object({
                version: z.string().meta({ description: 'Version of the release' }),
                shortVersion: z.string().meta({ description: 'Short version of the release' }),
                ref: z.string().nullable().meta({ description: 'Commit ref of the release' }),
                url: z.string().nullable().meta({ description: 'URL of the release' }),
                dateReleased: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'When the release was released (ISO 8601)' }),
                dateCreated: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'When the release was created (ISO 8601)' }),
              }),
            )
            .meta({ description: 'Releases that contain the commit' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFiles: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        version: z.string(),
        query: z.array(z.string()).exactOptional(),
        checksum: z.array(z.string()).exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z
            .union([z.string(), z.file(), z.literal(null).nullable()])
            .meta({
              description:
                'ID of the release file. Files that only exist in an artifact bundle get a base64-encoded ID built from the dist and file name',
            }),
          name: z.string().meta({ description: 'Name of the file, usually its URL' }),
          dist: z
            .string()
            .nullable()
            .meta({ description: 'Name of the distribution the file belongs to' }),
          headers: z
            .record(z.string(), z.string())
            .meta({
              description: 'HTTP headers stored with the file, such as Content-Type and Sourcemap',
            }),
          size: z.int().nullable().meta({ description: 'Size of the file in bytes' }),
          sha1: z.string().nullable().meta({ description: 'SHA-1 checksum of the file' }),
          dateCreated: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the file was uploaded (ISO 8601)' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFiles: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        version: z.string(),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.string(), z.file(), z.literal(null).nullable()])
          .meta({
            description:
              'ID of the release file. Files that only exist in an artifact bundle get a base64-encoded ID built from the dist and file name',
          }),
        name: z.string().meta({ description: 'Name of the file, usually its URL' }),
        dist: z
          .string()
          .nullable()
          .meta({ description: 'Name of the distribution the file belongs to' }),
        headers: z
          .record(z.string(), z.string())
          .meta({
            description: 'HTTP headers stored with the file, such as Content-Type and Sourcemap',
          }),
        size: z.int().nullable().meta({ description: 'Size of the file in bytes' }),
        sha1: z.string().nullable().meta({ description: 'SHA-1 checksum of the file' }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the file was uploaded (ISO 8601)' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        version: z.string(),
        file_id: z.string(),
        download: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.string(), z.file(), z.literal(null).nullable()])
          .meta({
            description:
              'ID of the release file. Files that only exist in an artifact bundle get a base64-encoded ID built from the dist and file name',
          }),
        name: z.string().meta({ description: 'Name of the file, usually its URL' }),
        dist: z
          .string()
          .nullable()
          .meta({ description: 'Name of the distribution the file belongs to' }),
        headers: z
          .record(z.string(), z.string())
          .meta({
            description: 'HTTP headers stored with the file, such as Content-Type and Sourcemap',
          }),
        size: z.int().nullable().meta({ description: 'Size of the file in bytes' }),
        sha1: z.string().nullable().meta({ description: 'SHA-1 checksum of the file' }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the file was uploaded (ISO 8601)' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        version: z.string(),
        file_id: z.string(),
        name: z.string().max(200).meta({ description: 'The new name (full path) of the file.' }),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.string(), z.file(), z.literal(null).nullable()])
          .meta({
            description:
              'ID of the release file. Files that only exist in an artifact bundle get a base64-encoded ID built from the dist and file name',
          }),
        name: z.string().meta({ description: 'Name of the file, usually its URL' }),
        dist: z
          .string()
          .nullable()
          .meta({ description: 'Name of the distribution the file belongs to' }),
        headers: z
          .record(z.string(), z.string())
          .meta({
            description: 'HTTP headers stored with the file, such as Content-Type and Sourcemap',
          }),
        size: z.int().nullable().meta({ description: 'Size of the file in bytes' }),
        sha1: z.string().nullable().meta({ description: 'SHA-1 checksum of the file' }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the file was uploaded (ISO 8601)' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        version: z.string(),
        file_id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesCompletion: t.procedure
    .input(z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }))
    .output(
      z.array(
        z.object({
          step: z
            .enum(['tag', 'repo', 'commit', 'deploy'])
            .meta({ description: 'Setup step: tag, repo, commit or deploy' }),
          complete: z.boolean().meta({ description: 'Whether the project completed the step' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        replay_id: z.string().regex(/^[0-9a-f]{32}$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdClicks: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        replay_id: z.string().regex(/^[0-9a-f]{32}$/),
        cursor: z.string().min(1).exactOptional(),
        environment: z.array(z.string()).exactOptional(),
        per_page: z.int().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .array(
            z.object({
              node_id: z.int().meta({ description: 'RRWeb DOM node ID of the clicked element' }),
              timestamp: z.iso
                .datetime({ offset: true })
                .meta({ description: 'When the element was clicked' }),
            }),
          )
          .meta({ description: 'Clicks that match the query, in time order' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegments: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        replay_id: z.string().regex(/^[0-9a-f]{32}$/),
        cursor: z.string().min(1).exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(z.array(z.record(z.string(), z.any()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsSegmentId:
    t.procedure
      .input(
        z.object({
          organization_id_or_slug: z.string(),
          project_id_or_slug: z.string(),
          replay_id: z.string().regex(/^[0-9a-f]{32}$/),
          segment_id: z.int(),
        }),
      )
      .output(
        z.object({
          data: z
            .object({
              replayId: z.string().meta({ description: 'ID of the replay the segment belongs to' }),
              segmentId: z.int().meta({ description: 'ID of the segment within the replay' }),
              projectId: z
                .string()
                .meta({ description: 'ID of the project the replay belongs to' }),
              dateAdded: z
                .string()
                .nullable()
                .meta({
                  description: 'When the segment was stored (ISO 8601), or null if unknown',
                }),
            })
            .meta({ description: 'Metadata of the recording segment' }),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdViewedBy: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        replay_id: z.string().regex(/^[0-9a-f]{32}$/),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            viewed_by: z
              .array(
                z.object({
                  id: z
                    .string()
                    .regex(/^[0-9]+$/)
                    .meta({ description: 'User ID' }),
                  name: z.string().meta({ description: 'Display name of the user' }),
                  username: z.string().meta({ description: 'Username' }),
                  email: z.string().meta({ description: 'Primary email address' }),
                  avatarUrl: z
                    .string()
                    .meta({ description: 'Gravatar URL for the primary email address' }),
                  avatar: z
                    .object({
                      avatarType: z
                        .enum(['letter_avatar', 'upload', 'gravatar'])
                        .meta({ description: 'Avatar type' })
                        .exactOptional(),
                      avatarUuid: z
                        .string()
                        .regex(/^[0-9a-f]{32}$/)
                        .nullable()
                        .meta({ description: 'ID of the uploaded avatar image, or null' })
                        .exactOptional(),
                      avatarUrl: z
                        .string()
                        .nullable()
                        .meta({ description: 'URL of the avatar image, or null if none is set' })
                        .exactOptional(),
                    })
                    .meta({ description: 'User avatar' }),
                  isActive: z.boolean().meta({ description: 'Whether the account is active' }),
                  hasPasswordAuth: z
                    .boolean()
                    .meta({ description: 'Whether the user has a password set' }),
                  isManaged: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the account is managed, which stops the user from changing their username, password and similar details',
                    }),
                  dateJoined: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'When the account was created (ISO 8601)' }),
                  lastLogin: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ description: 'When the user last signed in (ISO 8601), or null' }),
                  has2fa: z
                    .boolean()
                    .meta({ description: 'Whether the user has two-factor authentication on' }),
                  lastActive: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ description: 'When the user was last active (ISO 8601), or null' }),
                  isSuperuser: z.boolean().meta({ description: 'Whether the user is a superuser' }),
                  isStaff: z.boolean().meta({ description: 'Whether the user has staff status' }),
                  experiments: z
                    .record(z.string(), z.string())
                    .meta({ description: 'Deprecated. Always an empty object' }),
                  emails: z
                    .array(
                      z.object({
                        id: z.string().meta({ description: 'Email ID' }),
                        email: z.string().meta({ description: 'Email address' }),
                        is_verified: z
                          .boolean()
                          .meta({ description: 'Whether the email address is verified' }),
                      }),
                    )
                    .meta({
                      description:
                        'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                    }),
                  type: z.literal('user').meta({ description: 'Kind of viewer. Always user' }),
                }),
              )
              .meta({ description: 'Users who have viewed the replay' }),
          })
          .meta({ description: 'Viewers of the replay' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDelete: t.procedure
    .input(z.object({ organization_id_or_slug: z.string(), project_id_or_slug: z.string() }))
    .output(
      z.object({
        data: z
          .array(
            z.object({
              id: z.int().meta({ description: 'ID of the deletion job' }),
              dateCreated: z.iso
                .datetime({ offset: true })
                .meta({ description: 'When the job was created' }),
              dateUpdated: z.iso
                .datetime({ offset: true })
                .meta({ description: 'When the job was last updated' }),
              rangeStart: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Earliest UTC timestamp in the deletion range' }),
              rangeEnd: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Latest UTC timestamp in the deletion range' }),
              environments: z
                .array(z.string())
                .meta({
                  description:
                    'Environments of the replays to delete. Empty means all environments',
                }),
              status: z
                .string()
                .meta({
                  description:
                    'Status of the job: `pending`, `in-progress`, `completed` or `failed`',
                }),
              query: z
                .string()
                .meta({ description: 'Search query that matches the replays to delete' }),
              countDeleted: z.int().meta({ description: 'Number of replays the job has deleted' }),
            }),
          )
          .meta({ description: 'Deletion jobs of the project' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDelete: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        data: z.object({
          rangeStart: z.iso.datetime({ offset: true }),
          rangeEnd: z.iso.datetime({ offset: true }),
          environments: z.array(z.string()),
          query: z.string().nullable(),
        }),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            id: z.int().meta({ description: 'ID of the deletion job' }),
            dateCreated: z.iso
              .datetime({ offset: true })
              .meta({ description: 'When the job was created' }),
            dateUpdated: z.iso
              .datetime({ offset: true })
              .meta({ description: 'When the job was last updated' }),
            rangeStart: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Earliest UTC timestamp in the deletion range' }),
            rangeEnd: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Latest UTC timestamp in the deletion range' }),
            environments: z
              .array(z.string())
              .meta({
                description: 'Environments of the replays to delete. Empty means all environments',
              }),
            status: z
              .string()
              .meta({
                description: 'Status of the job: `pending`, `in-progress`, `completed` or `failed`',
              }),
            query: z
              .string()
              .meta({ description: 'Search query that matches the replays to delete' }),
            countDeleted: z.int().meta({ description: 'Number of replays the job has deleted' }),
          })
          .meta({ description: 'The deletion job' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteJobId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        job_id: z.int(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            id: z.int().meta({ description: 'ID of the deletion job' }),
            dateCreated: z.iso
              .datetime({ offset: true })
              .meta({ description: 'When the job was created' }),
            dateUpdated: z.iso
              .datetime({ offset: true })
              .meta({ description: 'When the job was last updated' }),
            rangeStart: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Earliest UTC timestamp in the deletion range' }),
            rangeEnd: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Latest UTC timestamp in the deletion range' }),
            environments: z
              .array(z.string())
              .meta({
                description: 'Environments of the replays to delete. Empty means all environments',
              }),
            status: z
              .string()
              .meta({
                description: 'Status of the job: `pending`, `in-progress`, `completed` or `failed`',
              }),
            query: z
              .string()
              .meta({ description: 'Search query that matches the replays to delete' }),
            countDeleted: z.int().meta({ description: 'Number of replays the job has deleted' }),
          })
          .meta({ description: 'The deletion job' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugRepo: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        includeMappingCount: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z
            .string()
            .meta({ description: 'ID of the link between the project and the repository' }),
          integrationId: z
            .string()
            .nullable()
            .meta({ description: "ID of the repository's integration" }),
          externalId: z
            .string()
            .nullable()
            .meta({ description: 'ID of the repository in the provider' }),
          projectId: z.string().meta({ description: 'ID of the project' }),
          repositoryId: z.string().meta({ description: 'ID of the repository' }),
          repoName: z.string().meta({ description: 'Name of the repository' }),
          source: z
            .string()
            .meta({
              description:
                'How the link was made: manual, scm_onboarding, auto_event, auto_name_match or seer_preference',
            }),
          providerKey: z
            .string()
            .nullable()
            .meta({ description: "Key of the repository's provider, such as github" }),
          mappingCount: z
            .int()
            .meta({ description: 'Number of code mappings between the project and the repository' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugRepo: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        repositoryId: z.int().meta({ description: 'The ID of the repository to link.' }),
      }),
    )
    .output(
      z.object({
        id: z
          .string()
          .meta({ description: 'ID of the link between the project and the repository.' }),
        projectId: z.string().meta({ description: 'ID of the project.' }),
        repositoryId: z.string().meta({ description: 'ID of the repository.' }),
        source: z
          .string()
          .meta({
            description:
              'How the link was made: manual, scm_onboarding, auto_event, auto_name_match or seer_preference.',
          }),
        created: z
          .boolean()
          .meta({
            description: 'Whether the request created the link. False when it already existed.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugSeerRepos: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        query: z.string().exactOptional(),
        sortBy: z.enum(['-name', '-provider', 'name', 'provider']).exactOptional(),
        cursor: z.string().min(1).exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z
            .string()
            .meta({ description: 'ID of the link between the project and the repository' }),
          repositoryId: z.string().meta({ description: 'ID of the repository' }),
          organizationId: z.string().meta({ description: 'ID of the organization' }),
          provider: z
            .string()
            .meta({ description: 'Provider of the repository, such as integrations:github' }),
          owner: z.string().meta({ description: 'Owner of the repository' }),
          name: z.string().meta({ description: 'Name of the repository, without the owner' }),
          externalId: z.string().meta({ description: 'ID of the repository in the provider' }),
          integrationId: z
            .string()
            .nullable()
            .meta({ description: "ID of the repository's integration" }),
          branchName: z
            .string()
            .nullable()
            .meta({
              description: 'Branch Seer uses instead of the default branch. Null when not set',
            }),
          branchOverrides: z
            .array(
              z.object({
                id: z.string().meta({ description: 'ID of the branch override' }),
                tagName: z.string().meta({ description: 'Event tag key to match' }),
                tagValue: z.string().meta({ description: 'Event tag value to match' }),
                branchName: z
                  .string()
                  .meta({
                    description: 'Branch Seer uses for issues whose events have this tag value',
                  }),
              }),
            )
            .meta({
              description: 'Deprecated. Branches Seer uses for issues with matching event tags',
            }),
          instructions: z
            .string()
            .nullable()
            .meta({ description: 'Instructions Seer follows when working with the repository' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugSeerRepos: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        repos: z
          .array(
            z
              .object({
                repository_id: z
                  .int()
                  .meta({
                    description: 'The ID of an active, supported repository in the organization.',
                  }),
                branch_name: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      "The branch Seer works from in this repository. Leave empty to use the repository's default branch.",
                  })
                  .exactOptional(),
                instructions: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'Extra context Seer should use when working with this repository.',
                  })
                  .exactOptional(),
                branch_overrides: z
                  .array(
                    z
                      .object({
                        tag_name: z.string().meta({ description: 'Event tag key to match.' }),
                        tag_value: z.string().meta({ description: 'Event tag value to match.' }),
                        branch_name: z
                          .string()
                          .meta({
                            description:
                              'The repository branch Seer uses for issues whose events have this tag value.',
                          }),
                      })
                      .meta({
                        description:
                          'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                      }),
                  )
                  .meta({
                    description: 'Deprecated. Branch overrides selected by matching tags.',
                    deprecated: true,
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              }),
          )
          .meta({ description: 'Repositories to link and configure for Seer in this project.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugSeerRepos: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        repos: z
          .array(
            z
              .object({
                repository_id: z
                  .int()
                  .meta({
                    description: 'The ID of an active, supported repository in the organization.',
                  }),
                branch_name: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      "The branch Seer works from in this repository. Leave empty to use the repository's default branch.",
                  })
                  .exactOptional(),
                instructions: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'Extra context Seer should use when working with this repository.',
                  })
                  .exactOptional(),
                branch_overrides: z
                  .array(
                    z
                      .object({
                        tag_name: z.string().meta({ description: 'Event tag key to match.' }),
                        tag_value: z.string().meta({ description: 'Event tag value to match.' }),
                        branch_name: z
                          .string()
                          .meta({
                            description:
                              'The repository branch Seer uses for issues whose events have this tag value.',
                          }),
                      })
                      .meta({
                        description:
                          'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                      }),
                  )
                  .meta({
                    description: 'Deprecated. Branch overrides selected by matching tags.',
                    deprecated: true,
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              }),
          )
          .meta({ description: 'Repositories to link and configure for Seer in this project.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugStacktraceLink: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        file: z.string(),
        platform: z.string().exactOptional(),
        absPath: z.string().exactOptional(),
        commitId: z.string().exactOptional(),
        sdkName: z.string().exactOptional(),
        module: z.string().exactOptional(),
        package: z.string().exactOptional(),
        lineNo: z.string().exactOptional(),
        groupId: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        sourcePath: z
          .string()
          .nullable()
          .meta({
            description: 'Path of the file in the repository after the code mapping is applied',
          })
          .exactOptional(),
        attemptedUrl: z
          .string()
          .nullable()
          .meta({ description: "URL Sentry tried when it couldn't find the file" })
          .exactOptional(),
        error: z
          .string()
          .nullable()
          .meta({
            description:
              'Why no link was found, such as no_code_mappings_for_project, stack_root_mismatch or file_not_found. Null when a link was found',
          }),
        config: z
          .object({
            id: z.string().meta({ description: 'ID of the code mapping' }),
            projectId: z.string().meta({ description: 'ID of the project' }),
            projectSlug: z.string().meta({ description: 'Slug of the project' }),
            repoId: z.string().meta({ description: 'ID of the repository' }),
            repoName: z.string().meta({ description: 'Name of the repository' }),
            integrationId: z
              .string()
              .nullable()
              .meta({ description: "ID of the repository's integration" }),
            provider: z
              .object({
                key: z
                  .string()
                  .meta({ description: 'Key of the integration provider, such as github' }),
                slug: z
                  .string()
                  .meta({ description: 'Slug of the integration provider, same as key' }),
                name: z.string().meta({ description: 'Display name of the integration provider' }),
                canAdd: z
                  .boolean()
                  .meta({ description: 'Whether the integration can be installed from Sentry' }),
                canDisable: z
                  .boolean()
                  .meta({
                    description:
                      'Whether the integration must be uninstalled from the provider instead of in Sentry',
                  }),
                features: z
                  .array(z.string())
                  .meta({
                    description:
                      'Features the integration provider supports, such as issue-basic or commits',
                  }),
                aspects: z
                  .object({
                    alerts: z
                      .array(
                        z.object({
                          type: z
                            .string()
                            .meta({ description: 'Style of the alert, such as warning' }),
                          icon: z
                            .string()
                            .meta({
                              description: 'Icon shown with the alert, such as icon-warning-sm',
                            }),
                          text: z.string().meta({ description: 'Text of the alert, in Markdown' }),
                        }),
                      )
                      .meta({ description: 'Alerts shown during setup' })
                      .exactOptional(),
                    configure_integration: z
                      .object({
                        title: z.string().meta({ description: 'Title of the configuration step' }),
                      })
                      .meta({ description: 'Configuration step after install' })
                      .exactOptional(),
                    directEnable: z
                      .boolean()
                      .meta({
                        description: 'Whether the integration is enabled without an install flow',
                      })
                      .exactOptional(),
                    disable_dialog: z
                      .object({
                        actionText: z
                          .string()
                          .meta({ description: "Label of the dialog's confirm button" }),
                        body: z.string().meta({ description: 'Text of the dialog' }),
                      })
                      .meta({ description: 'Dialog shown before the integration is disabled' })
                      .exactOptional(),
                    externalInstall: z
                      .object({
                        url: z
                          .string()
                          .meta({
                            description:
                              'URL to install the integration from, such as a marketplace',
                          }),
                        buttonText: z.string().meta({ description: 'Label of the install button' }),
                        noticeText: z
                          .string()
                          .meta({ description: 'Notice shown before the user leaves Sentry' }),
                      })
                      .meta({
                        description:
                          "Where to install the integration when it's installed outside Sentry",
                      })
                      .exactOptional(),
                    removal_dialog: z
                      .object({
                        actionText: z
                          .string()
                          .meta({ description: "Label of the dialog's confirm button" }),
                        body: z.string().meta({ description: 'Text of the dialog' }),
                      })
                      .meta({ description: 'Dialog shown before the integration is removed' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Extra provider details shown during setup, such as alerts and configuration instructions',
                  }),
              })
              .nullable()
              .meta({ description: "Provider of the repository's integration" }),
            stackRoot: z
              .string()
              .meta({ description: 'Stack trace path prefix that the mapping replaces' }),
            sourceRoot: z
              .string()
              .meta({ description: 'Repository path prefix that replaces the stack root' }),
            defaultBranch: z
              .string()
              .nullable()
              .meta({ description: 'Branch to link source files on' }),
            automaticallyGenerated: z
              .boolean()
              .meta({ description: 'Whether Sentry created the mapping automatically' }),
            hasCodeOwner: z
              .boolean()
              .meta({ description: 'Whether the mapping has a CODEOWNERS file linked' }),
          })
          .nullable()
          .meta({
            description: 'Code mapping used for the link. Null when no code mapping matches',
          }),
        sourceUrl: z
          .string()
          .nullable()
          .meta({ description: 'URL of the file in the repository. Null when no link was found' }),
        integrations: z
          .array(
            z.object({
              id: z.string().meta({ description: 'ID of the integration' }),
              name: z
                .string()
                .meta({
                  description:
                    'Name of the integration, usually the connected account or workspace',
                }),
              icon: z
                .string()
                .nullable()
                .meta({ description: "URL of the connected account's icon" }),
              domainName: z
                .string()
                .nullable()
                .meta({
                  description: 'Domain of the connected account, such as github.com/example-org',
                }),
              accountType: z
                .string()
                .nullable()
                .meta({
                  description: 'Type of the connected account, such as Organization or User',
                }),
              scopes: z
                .array(z.string())
                .nullable()
                .meta({ description: 'Permission scopes granted to the integration' }),
              outOfDate: z
                .boolean()
                .nullable()
                .meta({
                  description:
                    'Whether the installation lacks permissions the latest version of the integration needs. Null for providers without a permissions model',
                }),
              missingFeatures: z
                .array(
                  z
                    .object({
                      key: z.string().meta({ description: 'Key of the missing feature' }),
                      description: z
                        .string()
                        .meta({ description: 'Description of the missing feature' }),
                    })
                    .meta({
                      description:
                        'A feature the installation can no longer support, named by the permission\ntier it falls short of, so the update-permissions modal can list them.',
                    }),
                )
                .nullable()
                .meta({
                  description:
                    "Features the installation can't support because of missing permissions. Null for providers without a permissions model",
                }),
              status: z
                .enum(['active', 'disabled', 'pending_deletion', 'deletion_in_progress'])
                .meta({ description: 'Status of the integration' }),
              provider: z
                .object({
                  key: z
                    .string()
                    .meta({ description: 'Key of the integration provider, such as github' }),
                  slug: z
                    .string()
                    .meta({ description: 'Slug of the integration provider, same as key' }),
                  name: z
                    .string()
                    .meta({ description: 'Display name of the integration provider' }),
                  canAdd: z
                    .boolean()
                    .meta({ description: 'Whether the integration can be installed from Sentry' }),
                  canDisable: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the integration must be uninstalled from the provider instead of in Sentry',
                    }),
                  features: z
                    .array(z.string())
                    .meta({
                      description:
                        'Features the integration provider supports, such as issue-basic or commits',
                    }),
                  aspects: z
                    .object({
                      alerts: z
                        .array(
                          z.object({
                            type: z
                              .string()
                              .meta({ description: 'Style of the alert, such as warning' }),
                            icon: z
                              .string()
                              .meta({
                                description: 'Icon shown with the alert, such as icon-warning-sm',
                              }),
                            text: z
                              .string()
                              .meta({ description: 'Text of the alert, in Markdown' }),
                          }),
                        )
                        .meta({ description: 'Alerts shown during setup' })
                        .exactOptional(),
                      configure_integration: z
                        .object({
                          title: z
                            .string()
                            .meta({ description: 'Title of the configuration step' }),
                        })
                        .meta({ description: 'Configuration step after install' })
                        .exactOptional(),
                      directEnable: z
                        .boolean()
                        .meta({
                          description: 'Whether the integration is enabled without an install flow',
                        })
                        .exactOptional(),
                      disable_dialog: z
                        .object({
                          actionText: z
                            .string()
                            .meta({ description: "Label of the dialog's confirm button" }),
                          body: z.string().meta({ description: 'Text of the dialog' }),
                        })
                        .meta({ description: 'Dialog shown before the integration is disabled' })
                        .exactOptional(),
                      externalInstall: z
                        .object({
                          url: z
                            .string()
                            .meta({
                              description:
                                'URL to install the integration from, such as a marketplace',
                            }),
                          buttonText: z
                            .string()
                            .meta({ description: 'Label of the install button' }),
                          noticeText: z
                            .string()
                            .meta({ description: 'Notice shown before the user leaves Sentry' }),
                        })
                        .meta({
                          description:
                            "Where to install the integration when it's installed outside Sentry",
                        })
                        .exactOptional(),
                      removal_dialog: z
                        .object({
                          actionText: z
                            .string()
                            .meta({ description: "Label of the dialog's confirm button" }),
                          body: z.string().meta({ description: 'Text of the dialog' }),
                        })
                        .meta({ description: 'Dialog shown before the integration is removed' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Extra provider details shown during setup, such as alerts and configuration instructions',
                    }),
                })
                .meta({ description: 'Integration provider details' }),
            }),
          )
          .meta({ description: 'Source code integrations of the organization' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugStats: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        stat: z.enum(['blacklisted', 'generated', 'received', 'rejected']).exactOptional(),
        since: z.number().exactOptional(),
        until: z.number().exactOptional(),
        resolution: z.enum(['10s', '1d', '1h']).exactOptional(),
      }),
    )
    .output(z.array(z.array(z.int())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSources: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        id: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.xor([
          z.strictObject({
            type: z.literal('http').meta({ description: 'The source type, always `http`.' }),
            url: z.string().meta({ description: 'The base URL of the symbol server.' }),
            username: z
              .string()
              .meta({
                description: 'The user name for HTTP basic authentication with the symbol server.',
              })
              .exactOptional(),
            password: z
              .object({
                'hidden-secret': z
                  .literal(true)
                  .meta({
                    description: 'Always `true`. Marks a stored secret whose value is hidden.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'A secret that is set. Its value is never returned.' })
              .exactOptional(),
            id: z.string().min(1).meta({ description: 'The ID of the source.' }),
            name: z
              .string()
              .meta({ description: 'The human-readable name of the source.' })
              .exactOptional(),
            layout: z
              .strictObject({
                type: z
                  .enum([
                    'native',
                    'symstore',
                    'symstore_index2',
                    'ssqp',
                    'unified',
                    'debuginfod',
                    'slashsymbols',
                    'nnsymstore',
                  ])
                  .meta({
                    description: 'The directory layout, for example `native` or `symstore`.',
                  }),
                casing: z
                  .enum(['lowercase', 'uppercase', 'default'])
                  .meta({ description: 'The casing applied to file paths on the source.' })
                  .exactOptional(),
              })
              .meta({ description: 'The directory layout the source uses to store debug files.' }),
            filters: z
              .strictObject({
                filetypes: z
                  .array(
                    z.enum([
                      'pe',
                      'pdb',
                      'portablepdb',
                      'mach_debug',
                      'mach_code',
                      'elf_debug',
                      'elf_code',
                      'wasm_debug',
                      'wasm_code',
                      'breakpad',
                      'sourcebundle',
                      'uuidmap',
                      'bcsymbolmap',
                      'il2cpp',
                      'proguard',
                      'dartsymbolmap',
                    ]),
                  )
                  .meta({
                    description:
                      'The file types requested from the source. Empty means all file types.',
                  })
                  .exactOptional(),
                path_patterns: z
                  .array(z.string())
                  .meta({
                    description:
                      'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                  })
                  .exactOptional(),
                requires_checksum: z
                  .boolean()
                  .meta({
                    description: 'Whether requests to the source must include a debug checksum.',
                  })
                  .exactOptional(),
              })
              .meta({
                description: 'Restrictions on which debug files are requested from the source.',
              })
              .exactOptional(),
            is_public: z
              .boolean()
              .meta({ description: 'Whether the source is a public symbol server.' })
              .exactOptional(),
            has_index: z
              .boolean()
              .meta({
                description:
                  'Whether the source provides an index of its debug files to Symbolicator.',
              })
              .exactOptional(),
            platforms: z
              .array(z.string())
              .meta({
                description:
                  'The platforms an organization needs access to before the source is used.',
              })
              .exactOptional(),
          }),
          z.strictObject({
            type: z.literal('s3').meta({ description: 'The source type, always `s3`.' }),
            bucket: z.string().meta({ description: 'The name of the S3 bucket.' }),
            region: z.string().meta({ description: 'The AWS region of the S3 bucket.' }),
            access_key: z.string().meta({ description: 'The AWS access key ID.' }),
            secret_key: z
              .object({
                'hidden-secret': z
                  .literal(true)
                  .meta({
                    description: 'Always `true`. Marks a stored secret whose value is hidden.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'A secret that is set. Its value is never returned.' }),
            prefix: z
              .string()
              .meta({
                description:
                  'The path prefix under which debug files are stored in the bucket or container.',
              })
              .exactOptional(),
            id: z.string().min(1).meta({ description: 'The ID of the source.' }),
            name: z
              .string()
              .meta({ description: 'The human-readable name of the source.' })
              .exactOptional(),
            layout: z
              .strictObject({
                type: z
                  .enum([
                    'native',
                    'symstore',
                    'symstore_index2',
                    'ssqp',
                    'unified',
                    'debuginfod',
                    'slashsymbols',
                    'nnsymstore',
                  ])
                  .meta({
                    description: 'The directory layout, for example `native` or `symstore`.',
                  }),
                casing: z
                  .enum(['lowercase', 'uppercase', 'default'])
                  .meta({ description: 'The casing applied to file paths on the source.' })
                  .exactOptional(),
              })
              .meta({ description: 'The directory layout the source uses to store debug files.' }),
            filters: z
              .strictObject({
                filetypes: z
                  .array(
                    z.enum([
                      'pe',
                      'pdb',
                      'portablepdb',
                      'mach_debug',
                      'mach_code',
                      'elf_debug',
                      'elf_code',
                      'wasm_debug',
                      'wasm_code',
                      'breakpad',
                      'sourcebundle',
                      'uuidmap',
                      'bcsymbolmap',
                      'il2cpp',
                      'proguard',
                      'dartsymbolmap',
                    ]),
                  )
                  .meta({
                    description:
                      'The file types requested from the source. Empty means all file types.',
                  })
                  .exactOptional(),
                path_patterns: z
                  .array(z.string())
                  .meta({
                    description:
                      'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                  })
                  .exactOptional(),
                requires_checksum: z
                  .boolean()
                  .meta({
                    description: 'Whether requests to the source must include a debug checksum.',
                  })
                  .exactOptional(),
              })
              .meta({
                description: 'Restrictions on which debug files are requested from the source.',
              })
              .exactOptional(),
            is_public: z
              .boolean()
              .meta({ description: 'Whether the source is a public symbol server.' })
              .exactOptional(),
            has_index: z
              .boolean()
              .meta({
                description:
                  'Whether the source provides an index of its debug files to Symbolicator.',
              })
              .exactOptional(),
            platforms: z
              .array(z.string())
              .meta({
                description:
                  'The platforms an organization needs access to before the source is used.',
              })
              .exactOptional(),
          }),
          z.strictObject({
            type: z.literal('gcs').meta({ description: 'The source type, always `gcs`.' }),
            bucket: z
              .string()
              .meta({ description: 'The name of the Google Cloud Storage bucket.' }),
            client_email: z
              .string()
              .meta({
                description: 'The email address of the service account used for authentication.',
              }),
            private_key: z
              .object({
                'hidden-secret': z
                  .literal(true)
                  .meta({
                    description: 'Always `true`. Marks a stored secret whose value is hidden.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'A secret that is set. Its value is never returned.' }),
            prefix: z
              .string()
              .meta({
                description:
                  'The path prefix under which debug files are stored in the bucket or container.',
              })
              .exactOptional(),
            id: z.string().min(1).meta({ description: 'The ID of the source.' }),
            name: z
              .string()
              .meta({ description: 'The human-readable name of the source.' })
              .exactOptional(),
            layout: z
              .strictObject({
                type: z
                  .enum([
                    'native',
                    'symstore',
                    'symstore_index2',
                    'ssqp',
                    'unified',
                    'debuginfod',
                    'slashsymbols',
                    'nnsymstore',
                  ])
                  .meta({
                    description: 'The directory layout, for example `native` or `symstore`.',
                  }),
                casing: z
                  .enum(['lowercase', 'uppercase', 'default'])
                  .meta({ description: 'The casing applied to file paths on the source.' })
                  .exactOptional(),
              })
              .meta({ description: 'The directory layout the source uses to store debug files.' }),
            filters: z
              .strictObject({
                filetypes: z
                  .array(
                    z.enum([
                      'pe',
                      'pdb',
                      'portablepdb',
                      'mach_debug',
                      'mach_code',
                      'elf_debug',
                      'elf_code',
                      'wasm_debug',
                      'wasm_code',
                      'breakpad',
                      'sourcebundle',
                      'uuidmap',
                      'bcsymbolmap',
                      'il2cpp',
                      'proguard',
                      'dartsymbolmap',
                    ]),
                  )
                  .meta({
                    description:
                      'The file types requested from the source. Empty means all file types.',
                  })
                  .exactOptional(),
                path_patterns: z
                  .array(z.string())
                  .meta({
                    description:
                      'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                  })
                  .exactOptional(),
                requires_checksum: z
                  .boolean()
                  .meta({
                    description: 'Whether requests to the source must include a debug checksum.',
                  })
                  .exactOptional(),
              })
              .meta({
                description: 'Restrictions on which debug files are requested from the source.',
              })
              .exactOptional(),
            is_public: z
              .boolean()
              .meta({ description: 'Whether the source is a public symbol server.' })
              .exactOptional(),
            has_index: z
              .boolean()
              .meta({
                description:
                  'Whether the source provides an index of its debug files to Symbolicator.',
              })
              .exactOptional(),
            platforms: z
              .array(z.string())
              .meta({
                description:
                  'The platforms an organization needs access to before the source is used.',
              })
              .exactOptional(),
          }),
          z.strictObject({
            type: z.literal('azure').meta({ description: 'The source type, always `azure`.' }),
            account: z
              .string()
              .regex(/^[a-z0-9]{3,24}$/)
              .meta({ description: 'The name of the Azure storage account.' }),
            container: z.string().meta({ description: 'The name of the Azure blob container.' }),
            tenant_id: z.string().meta({ description: 'The Microsoft Entra tenant ID.' }),
            client_id: z
              .string()
              .meta({ description: 'The Microsoft Entra application (client) ID.' }),
            client_secret: z
              .object({
                'hidden-secret': z
                  .literal(true)
                  .meta({
                    description: 'Always `true`. Marks a stored secret whose value is hidden.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'A secret that is set. Its value is never returned.' }),
            prefix: z
              .string()
              .meta({
                description:
                  'The path prefix under which debug files are stored in the bucket or container.',
              })
              .exactOptional(),
            id: z.string().min(1).meta({ description: 'The ID of the source.' }),
            name: z
              .string()
              .meta({ description: 'The human-readable name of the source.' })
              .exactOptional(),
            layout: z
              .strictObject({
                type: z
                  .enum([
                    'native',
                    'symstore',
                    'symstore_index2',
                    'ssqp',
                    'unified',
                    'debuginfod',
                    'slashsymbols',
                    'nnsymstore',
                  ])
                  .meta({
                    description: 'The directory layout, for example `native` or `symstore`.',
                  }),
                casing: z
                  .enum(['lowercase', 'uppercase', 'default'])
                  .meta({ description: 'The casing applied to file paths on the source.' })
                  .exactOptional(),
              })
              .meta({ description: 'The directory layout the source uses to store debug files.' }),
            filters: z
              .strictObject({
                filetypes: z
                  .array(
                    z.enum([
                      'pe',
                      'pdb',
                      'portablepdb',
                      'mach_debug',
                      'mach_code',
                      'elf_debug',
                      'elf_code',
                      'wasm_debug',
                      'wasm_code',
                      'breakpad',
                      'sourcebundle',
                      'uuidmap',
                      'bcsymbolmap',
                      'il2cpp',
                      'proguard',
                      'dartsymbolmap',
                    ]),
                  )
                  .meta({
                    description:
                      'The file types requested from the source. Empty means all file types.',
                  })
                  .exactOptional(),
                path_patterns: z
                  .array(z.string())
                  .meta({
                    description:
                      'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                  })
                  .exactOptional(),
                requires_checksum: z
                  .boolean()
                  .meta({
                    description: 'Whether requests to the source must include a debug checksum.',
                  })
                  .exactOptional(),
              })
              .meta({
                description: 'Restrictions on which debug files are requested from the source.',
              })
              .exactOptional(),
            is_public: z
              .boolean()
              .meta({ description: 'Whether the source is a public symbol server.' })
              .exactOptional(),
            has_index: z
              .boolean()
              .meta({
                description:
                  'Whether the source provides an index of its debug files to Symbolicator.',
              })
              .exactOptional(),
            platforms: z
              .array(z.string())
              .meta({
                description:
                  'The platforms an organization needs access to before the source is used.',
              })
              .exactOptional(),
          }),
          z.strictObject({
            type: z
              .literal('appStoreConnect')
              .meta({ description: 'The source type, always `appStoreConnect`.' }),
            id: z.string().min(1).meta({ description: 'The ID of the source.' }),
            name: z.string().meta({ description: 'The human-readable name of the source.' }),
            appconnectIssuer: z
              .string()
              .length(36)
              .meta({ description: 'The issuer ID of the App Store Connect API key.' }),
            appconnectKey: z
              .string()
              .min(2)
              .max(20)
              .meta({ description: 'The key ID of the App Store Connect API key.' }),
            appconnectPrivateKey: z
              .string()
              .meta({ description: 'The private key of the App Store Connect API key.' }),
            appName: z
              .string()
              .min(1)
              .max(512)
              .meta({ description: 'The name of the app in App Store Connect.' }),
            appId: z
              .string()
              .min(1)
              .meta({ description: 'The ID of the app in App Store Connect.' }),
            bundleId: z.string().min(1).meta({ description: 'The bundle ID of the app.' }),
          }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSources: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        id: z.string(),
        type: z
          .enum(['http', 'gcs', 's3', 'azure'])
          .meta({
            description:
              'The type of the source.\n\n* `http` - SymbolServer (HTTP)\n* `gcs` - Google Cloud Storage\n* `s3` - Amazon S3\n* `azure` - Azure Blob Storage',
          }),
        name: z.string().meta({ description: 'The human-readable name of the source.' }),
        layout: z
          .object({
            type: z
              .enum([
                'native',
                'symstore',
                'symstore_index2',
                'ssqp',
                'unified',
                'debuginfod',
                'slashsymbols',
                'nnsymstore',
              ])
              .meta({
                description:
                  "The source's layout type.\n\n* `native`\n* `symstore`\n* `symstore_index2`\n* `ssqp`\n* `unified`\n* `debuginfod`\n* `slashsymbols`\n* `nnsymstore`",
              }),
            casing: z
              .enum(['lowercase', 'uppercase', 'default'])
              .meta({
                description:
                  "The source's casing rules.\n\n* `lowercase`\n* `uppercase`\n* `default`",
              }),
          })
          .meta({
            description:
              'Layout settings for the source. This is required for HTTP, GCS, and S3 sources.\n\n**`type`** ***(string)*** - The layout of the folder structure. The options are:\n- `native` - Platform-Specific (SymStore / GDB / LLVM)\n- `symstore` - Microsoft SymStore\n- `symstore_index2` - Microsoft SymStore (with index2.txt)\n- `ssqp` - Microsoft SSQP\n- `unified` - Unified Symbol Server Layout\n- `debuginfod` - debuginfod\n- `nnsymstore` - Nintendo Symbol Store\n\n**`casing`** ***(string)*** - The layout of the folder structure. The options are:\n- `default` - Default (mixed case)\n- `uppercase` - Uppercase\n- `lowercase` - Lowercase\n\n```json\n{\n    "layout": {\n        "type": "native"\n        "casing": "default"\n    }\n}\n```',
          })
          .exactOptional(),
        filters: z
          .object({
            filetypes: z
              .array(
                z
                  .enum([
                    'pe',
                    'pdb',
                    'portablepdb',
                    'mach_debug',
                    'mach_code',
                    'elf_debug',
                    'elf_code',
                    'wasm_debug',
                    'wasm_code',
                    'breakpad',
                    'sourcebundle',
                    'uuidmap',
                    'bcsymbolmap',
                    'il2cpp',
                    'proguard',
                    'dartsymbolmap',
                  ])
                  .meta({
                    description:
                      '* `pe`\n* `pdb`\n* `portablepdb`\n* `mach_debug`\n* `mach_code`\n* `elf_debug`\n* `elf_code`\n* `wasm_debug`\n* `wasm_code`\n* `breakpad`\n* `sourcebundle`\n* `uuidmap`\n* `bcsymbolmap`\n* `il2cpp`\n* `proguard`\n* `dartsymbolmap`',
                  }),
              )
              .meta({ description: 'The file types enabled for the source.' })
              .exactOptional(),
            path_patterns: z
              .array(z.string())
              .meta({ description: 'The debug and code file paths enabled for the source.' })
              .exactOptional(),
            requires_checksum: z
              .boolean()
              .meta({ description: 'Whether the source requires debug checksums.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Filter settings for the source. This is optional for all sources.\n\n**`filetypes`** ***(list)*** - A list of file types that can be found on this source. If this is left empty, all file types will be enabled. The options are:\n- `pe` - Windows executable files\n- `pdb` - Windows debug files\n- `portablepdb` - .NET portable debug files\n- `mach_code` - MacOS executable files\n- `mach_debug` - MacOS debug files\n- `elf_code` - ELF executable files\n- `elf_debug` - ELF debug files\n- `wasm_code` - WASM executable files\n- `wasm_debug` - WASM debug files\n- `breakpad` - Breakpad symbol files\n- `sourcebundle` - Source code bundles\n- `uuidmap` - Apple UUID mapping files\n- `bcsymbolmap` - Apple bitcode symbol maps\n- `il2cpp` - Unity IL2CPP mapping files\n- `proguard` - ProGuard mapping files\n\n**`path_patterns`** ***(list)*** - A list of glob patterns to check against the debug and code file paths of debug files. Only files that match one of these patterns will be requested from the source. If this is left empty, no path-based filtering takes place.\n\n**`requires_checksum`** ***(boolean)*** - Whether this source requires a debug checksum to be sent with each request. Defaults to `false`.\n\n```json\n{\n    "filters": {\n        "filetypes": ["pe", "pdb", "portablepdb"],\n        "path_patterns": ["*ffmpeg*"]\n    }\n}\n```',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: "The source's URL. Optional for HTTP sources, invalid for all others.",
          })
          .exactOptional(),
        username: z
          .string()
          .meta({
            description:
              'The user name for accessing the source. Optional for HTTP sources, invalid for all others.',
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The password for accessing the source. Optional for HTTP sources, invalid for all others.',
          })
          .exactOptional(),
        bucket: z
          .string()
          .meta({
            description:
              'The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources.',
          })
          .exactOptional(),
        region: z
          .enum([
            'us-east-2',
            'us-east-1',
            'us-west-1',
            'us-west-2',
            'ap-east-1',
            'ap-south-1',
            'ap-northeast-2',
            'ap-southeast-1',
            'ap-southeast-2',
            'ap-northeast-1',
            'ca-central-1',
            'cn-north-1',
            'cn-northwest-1',
            'eu-central-1',
            'eu-west-1',
            'eu-west-2',
            'eu-west-3',
            'eu-north-1',
            'sa-east-1',
            'us-gov-east-1',
            'us-gov-west-1',
          ])
          .meta({
            description:
              "The source's [S3 region](https://docs.aws.amazon.com/general/latest/gr/s3.html). Required for S3 sources, invalid for all others.\n\n* `us-east-2` - US East (Ohio)\n* `us-east-1` - US East (N. Virginia)\n* `us-west-1` - US West (N. California)\n* `us-west-2` - US West (Oregon)\n* `ap-east-1` - Asia Pacific (Hong Kong)\n* `ap-south-1` - Asia Pacific (Mumbai)\n* `ap-northeast-2` - Asia Pacific (Seoul)\n* `ap-southeast-1` - Asia Pacific (Singapore)\n* `ap-southeast-2` - Asia Pacific (Sydney)\n* `ap-northeast-1` - Asia Pacific (Tokyo)\n* `ca-central-1` - Canada (Central)\n* `cn-north-1` - China (Beijing)\n* `cn-northwest-1` - China (Ningxia)\n* `eu-central-1` - EU (Frankfurt)\n* `eu-west-1` - EU (Ireland)\n* `eu-west-2` - EU (London)\n* `eu-west-3` - EU (Paris)\n* `eu-north-1` - EU (Stockholm)\n* `sa-east-1` - South America (São Paulo)\n* `us-gov-east-1` - AWS GovCloud (US-East)\n* `us-gov-west-1` - AWS GovCloud (US)",
          })
          .exactOptional(),
        access_key: z
          .string()
          .meta({
            description:
              'The [AWS Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
          })
          .exactOptional(),
        secret_key: z
          .string()
          .meta({
            description:
              'The [AWS Secret Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
          })
          .exactOptional(),
        prefix: z
          .string()
          .meta({
            description:
              'The GCS, Azure or [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS, Azure and S3 sources, invalid for HTTP.',
          })
          .exactOptional(),
        client_email: z
          .string()
          .meta({
            description:
              'The GCS email address for authentication. Required for GCS sources, invalid for all others.',
          })
          .exactOptional(),
        private_key: z
          .string()
          .meta({
            description:
              'The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others.',
          })
          .exactOptional(),
        account: z
          .string()
          .meta({
            description:
              'The Azure storage account name. Required for Azure sources, invalid for all others.',
          })
          .exactOptional(),
        container: z
          .string()
          .meta({
            description:
              'The Azure blob container name. Required for Azure sources, invalid for all others.',
          })
          .exactOptional(),
        tenant_id: z
          .string()
          .meta({
            description:
              'The Microsoft Entra tenant ID. Required for Azure sources, invalid for all others.',
          })
          .exactOptional(),
        client_id: z
          .string()
          .meta({
            description:
              'The Microsoft Entra application (client) ID. Required for Azure sources, invalid for all others.',
          })
          .exactOptional(),
        client_secret: z
          .string()
          .meta({
            description:
              'The Microsoft Entra client secret. Required for Azure sources, invalid for all others.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.strictObject({
          type: z.literal('http').meta({ description: 'The source type, always `http`.' }),
          url: z.string().meta({ description: 'The base URL of the symbol server.' }),
          username: z
            .string()
            .meta({
              description: 'The user name for HTTP basic authentication with the symbol server.',
            })
            .exactOptional(),
          password: z
            .object({
              'hidden-secret': z
                .literal(true)
                .meta({
                  description: 'Always `true`. Marks a stored secret whose value is hidden.',
                })
                .exactOptional(),
            })
            .meta({ description: 'A secret that is set. Its value is never returned.' })
            .exactOptional(),
          id: z.string().min(1).meta({ description: 'The ID of the source.' }),
          name: z
            .string()
            .meta({ description: 'The human-readable name of the source.' })
            .exactOptional(),
          layout: z
            .strictObject({
              type: z
                .enum([
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ])
                .meta({ description: 'The directory layout, for example `native` or `symstore`.' }),
              casing: z
                .enum(['lowercase', 'uppercase', 'default'])
                .meta({ description: 'The casing applied to file paths on the source.' })
                .exactOptional(),
            })
            .meta({ description: 'The directory layout the source uses to store debug files.' }),
          filters: z
            .strictObject({
              filetypes: z
                .array(
                  z.enum([
                    'pe',
                    'pdb',
                    'portablepdb',
                    'mach_debug',
                    'mach_code',
                    'elf_debug',
                    'elf_code',
                    'wasm_debug',
                    'wasm_code',
                    'breakpad',
                    'sourcebundle',
                    'uuidmap',
                    'bcsymbolmap',
                    'il2cpp',
                    'proguard',
                    'dartsymbolmap',
                  ]),
                )
                .meta({
                  description:
                    'The file types requested from the source. Empty means all file types.',
                })
                .exactOptional(),
              path_patterns: z
                .array(z.string())
                .meta({
                  description:
                    'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                })
                .exactOptional(),
              requires_checksum: z
                .boolean()
                .meta({
                  description: 'Whether requests to the source must include a debug checksum.',
                })
                .exactOptional(),
            })
            .meta({
              description: 'Restrictions on which debug files are requested from the source.',
            })
            .exactOptional(),
          is_public: z
            .boolean()
            .meta({ description: 'Whether the source is a public symbol server.' })
            .exactOptional(),
          has_index: z
            .boolean()
            .meta({
              description:
                'Whether the source provides an index of its debug files to Symbolicator.',
            })
            .exactOptional(),
          platforms: z
            .array(z.string())
            .meta({
              description:
                'The platforms an organization needs access to before the source is used.',
            })
            .exactOptional(),
        }),
        z.strictObject({
          type: z.literal('s3').meta({ description: 'The source type, always `s3`.' }),
          bucket: z.string().meta({ description: 'The name of the S3 bucket.' }),
          region: z.string().meta({ description: 'The AWS region of the S3 bucket.' }),
          access_key: z.string().meta({ description: 'The AWS access key ID.' }),
          secret_key: z
            .object({
              'hidden-secret': z
                .literal(true)
                .meta({
                  description: 'Always `true`. Marks a stored secret whose value is hidden.',
                })
                .exactOptional(),
            })
            .meta({ description: 'A secret that is set. Its value is never returned.' }),
          prefix: z
            .string()
            .meta({
              description:
                'The path prefix under which debug files are stored in the bucket or container.',
            })
            .exactOptional(),
          id: z.string().min(1).meta({ description: 'The ID of the source.' }),
          name: z
            .string()
            .meta({ description: 'The human-readable name of the source.' })
            .exactOptional(),
          layout: z
            .strictObject({
              type: z
                .enum([
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ])
                .meta({ description: 'The directory layout, for example `native` or `symstore`.' }),
              casing: z
                .enum(['lowercase', 'uppercase', 'default'])
                .meta({ description: 'The casing applied to file paths on the source.' })
                .exactOptional(),
            })
            .meta({ description: 'The directory layout the source uses to store debug files.' }),
          filters: z
            .strictObject({
              filetypes: z
                .array(
                  z.enum([
                    'pe',
                    'pdb',
                    'portablepdb',
                    'mach_debug',
                    'mach_code',
                    'elf_debug',
                    'elf_code',
                    'wasm_debug',
                    'wasm_code',
                    'breakpad',
                    'sourcebundle',
                    'uuidmap',
                    'bcsymbolmap',
                    'il2cpp',
                    'proguard',
                    'dartsymbolmap',
                  ]),
                )
                .meta({
                  description:
                    'The file types requested from the source. Empty means all file types.',
                })
                .exactOptional(),
              path_patterns: z
                .array(z.string())
                .meta({
                  description:
                    'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                })
                .exactOptional(),
              requires_checksum: z
                .boolean()
                .meta({
                  description: 'Whether requests to the source must include a debug checksum.',
                })
                .exactOptional(),
            })
            .meta({
              description: 'Restrictions on which debug files are requested from the source.',
            })
            .exactOptional(),
          is_public: z
            .boolean()
            .meta({ description: 'Whether the source is a public symbol server.' })
            .exactOptional(),
          has_index: z
            .boolean()
            .meta({
              description:
                'Whether the source provides an index of its debug files to Symbolicator.',
            })
            .exactOptional(),
          platforms: z
            .array(z.string())
            .meta({
              description:
                'The platforms an organization needs access to before the source is used.',
            })
            .exactOptional(),
        }),
        z.strictObject({
          type: z.literal('gcs').meta({ description: 'The source type, always `gcs`.' }),
          bucket: z.string().meta({ description: 'The name of the Google Cloud Storage bucket.' }),
          client_email: z
            .string()
            .meta({
              description: 'The email address of the service account used for authentication.',
            }),
          private_key: z
            .object({
              'hidden-secret': z
                .literal(true)
                .meta({
                  description: 'Always `true`. Marks a stored secret whose value is hidden.',
                })
                .exactOptional(),
            })
            .meta({ description: 'A secret that is set. Its value is never returned.' }),
          prefix: z
            .string()
            .meta({
              description:
                'The path prefix under which debug files are stored in the bucket or container.',
            })
            .exactOptional(),
          id: z.string().min(1).meta({ description: 'The ID of the source.' }),
          name: z
            .string()
            .meta({ description: 'The human-readable name of the source.' })
            .exactOptional(),
          layout: z
            .strictObject({
              type: z
                .enum([
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ])
                .meta({ description: 'The directory layout, for example `native` or `symstore`.' }),
              casing: z
                .enum(['lowercase', 'uppercase', 'default'])
                .meta({ description: 'The casing applied to file paths on the source.' })
                .exactOptional(),
            })
            .meta({ description: 'The directory layout the source uses to store debug files.' }),
          filters: z
            .strictObject({
              filetypes: z
                .array(
                  z.enum([
                    'pe',
                    'pdb',
                    'portablepdb',
                    'mach_debug',
                    'mach_code',
                    'elf_debug',
                    'elf_code',
                    'wasm_debug',
                    'wasm_code',
                    'breakpad',
                    'sourcebundle',
                    'uuidmap',
                    'bcsymbolmap',
                    'il2cpp',
                    'proguard',
                    'dartsymbolmap',
                  ]),
                )
                .meta({
                  description:
                    'The file types requested from the source. Empty means all file types.',
                })
                .exactOptional(),
              path_patterns: z
                .array(z.string())
                .meta({
                  description:
                    'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                })
                .exactOptional(),
              requires_checksum: z
                .boolean()
                .meta({
                  description: 'Whether requests to the source must include a debug checksum.',
                })
                .exactOptional(),
            })
            .meta({
              description: 'Restrictions on which debug files are requested from the source.',
            })
            .exactOptional(),
          is_public: z
            .boolean()
            .meta({ description: 'Whether the source is a public symbol server.' })
            .exactOptional(),
          has_index: z
            .boolean()
            .meta({
              description:
                'Whether the source provides an index of its debug files to Symbolicator.',
            })
            .exactOptional(),
          platforms: z
            .array(z.string())
            .meta({
              description:
                'The platforms an organization needs access to before the source is used.',
            })
            .exactOptional(),
        }),
        z.strictObject({
          type: z.literal('azure').meta({ description: 'The source type, always `azure`.' }),
          account: z
            .string()
            .regex(/^[a-z0-9]{3,24}$/)
            .meta({ description: 'The name of the Azure storage account.' }),
          container: z.string().meta({ description: 'The name of the Azure blob container.' }),
          tenant_id: z.string().meta({ description: 'The Microsoft Entra tenant ID.' }),
          client_id: z
            .string()
            .meta({ description: 'The Microsoft Entra application (client) ID.' }),
          client_secret: z
            .object({
              'hidden-secret': z
                .literal(true)
                .meta({
                  description: 'Always `true`. Marks a stored secret whose value is hidden.',
                })
                .exactOptional(),
            })
            .meta({ description: 'A secret that is set. Its value is never returned.' }),
          prefix: z
            .string()
            .meta({
              description:
                'The path prefix under which debug files are stored in the bucket or container.',
            })
            .exactOptional(),
          id: z.string().min(1).meta({ description: 'The ID of the source.' }),
          name: z
            .string()
            .meta({ description: 'The human-readable name of the source.' })
            .exactOptional(),
          layout: z
            .strictObject({
              type: z
                .enum([
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ])
                .meta({ description: 'The directory layout, for example `native` or `symstore`.' }),
              casing: z
                .enum(['lowercase', 'uppercase', 'default'])
                .meta({ description: 'The casing applied to file paths on the source.' })
                .exactOptional(),
            })
            .meta({ description: 'The directory layout the source uses to store debug files.' }),
          filters: z
            .strictObject({
              filetypes: z
                .array(
                  z.enum([
                    'pe',
                    'pdb',
                    'portablepdb',
                    'mach_debug',
                    'mach_code',
                    'elf_debug',
                    'elf_code',
                    'wasm_debug',
                    'wasm_code',
                    'breakpad',
                    'sourcebundle',
                    'uuidmap',
                    'bcsymbolmap',
                    'il2cpp',
                    'proguard',
                    'dartsymbolmap',
                  ]),
                )
                .meta({
                  description:
                    'The file types requested from the source. Empty means all file types.',
                })
                .exactOptional(),
              path_patterns: z
                .array(z.string())
                .meta({
                  description:
                    'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                })
                .exactOptional(),
              requires_checksum: z
                .boolean()
                .meta({
                  description: 'Whether requests to the source must include a debug checksum.',
                })
                .exactOptional(),
            })
            .meta({
              description: 'Restrictions on which debug files are requested from the source.',
            })
            .exactOptional(),
          is_public: z
            .boolean()
            .meta({ description: 'Whether the source is a public symbol server.' })
            .exactOptional(),
          has_index: z
            .boolean()
            .meta({
              description:
                'Whether the source provides an index of its debug files to Symbolicator.',
            })
            .exactOptional(),
          platforms: z
            .array(z.string())
            .meta({
              description:
                'The platforms an organization needs access to before the source is used.',
            })
            .exactOptional(),
        }),
        z.strictObject({
          type: z
            .literal('appStoreConnect')
            .meta({ description: 'The source type, always `appStoreConnect`.' }),
          id: z.string().min(1).meta({ description: 'The ID of the source.' }),
          name: z.string().meta({ description: 'The human-readable name of the source.' }),
          appconnectIssuer: z
            .string()
            .length(36)
            .meta({ description: 'The issuer ID of the App Store Connect API key.' }),
          appconnectKey: z
            .string()
            .min(2)
            .max(20)
            .meta({ description: 'The key ID of the App Store Connect API key.' }),
          appconnectPrivateKey: z
            .string()
            .meta({ description: 'The private key of the App Store Connect API key.' }),
          appName: z
            .string()
            .min(1)
            .max(512)
            .meta({ description: 'The name of the app in App Store Connect.' }),
          appId: z.string().min(1).meta({ description: 'The ID of the app in App Store Connect.' }),
          bundleId: z.string().min(1).meta({ description: 'The bundle ID of the app.' }),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSources: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        type: z
          .enum(['http', 'gcs', 's3', 'azure'])
          .meta({
            description:
              'The type of the source.\n\n* `http` - SymbolServer (HTTP)\n* `gcs` - Google Cloud Storage\n* `s3` - Amazon S3\n* `azure` - Azure Blob Storage',
          }),
        name: z.string().meta({ description: 'The human-readable name of the source.' }),
        id: z
          .string()
          .meta({
            description:
              "The internal ID of the source. Must be distinct from all other source IDs and cannot start with '`sentry:`'. If this is not provided, a new UUID will be generated.",
          })
          .exactOptional(),
        layout: z
          .object({
            type: z
              .enum([
                'native',
                'symstore',
                'symstore_index2',
                'ssqp',
                'unified',
                'debuginfod',
                'slashsymbols',
                'nnsymstore',
              ])
              .meta({
                description:
                  "The source's layout type.\n\n* `native`\n* `symstore`\n* `symstore_index2`\n* `ssqp`\n* `unified`\n* `debuginfod`\n* `slashsymbols`\n* `nnsymstore`",
              }),
            casing: z
              .enum(['lowercase', 'uppercase', 'default'])
              .meta({
                description:
                  "The source's casing rules.\n\n* `lowercase`\n* `uppercase`\n* `default`",
              }),
          })
          .meta({
            description:
              'Layout settings for the source. This is required for HTTP, GCS, and S3 sources.\n\n**`type`** ***(string)*** - The layout of the folder structure. The options are:\n- `native` - Platform-Specific (SymStore / GDB / LLVM)\n- `symstore` - Microsoft SymStore\n- `symstore_index2` - Microsoft SymStore (with index2.txt)\n- `ssqp` - Microsoft SSQP\n- `unified` - Unified Symbol Server Layout\n- `debuginfod` - debuginfod\n- `nnsymstore` - Nintendo Symbol Store\n\n**`casing`** ***(string)*** - The layout of the folder structure. The options are:\n- `default` - Default (mixed case)\n- `uppercase` - Uppercase\n- `lowercase` - Lowercase\n\n```json\n{\n    "layout": {\n        "type": "native"\n        "casing": "default"\n    }\n}\n```',
          })
          .exactOptional(),
        filters: z
          .object({
            filetypes: z
              .array(
                z
                  .enum([
                    'pe',
                    'pdb',
                    'portablepdb',
                    'mach_debug',
                    'mach_code',
                    'elf_debug',
                    'elf_code',
                    'wasm_debug',
                    'wasm_code',
                    'breakpad',
                    'sourcebundle',
                    'uuidmap',
                    'bcsymbolmap',
                    'il2cpp',
                    'proguard',
                    'dartsymbolmap',
                  ])
                  .meta({
                    description:
                      '* `pe`\n* `pdb`\n* `portablepdb`\n* `mach_debug`\n* `mach_code`\n* `elf_debug`\n* `elf_code`\n* `wasm_debug`\n* `wasm_code`\n* `breakpad`\n* `sourcebundle`\n* `uuidmap`\n* `bcsymbolmap`\n* `il2cpp`\n* `proguard`\n* `dartsymbolmap`',
                  }),
              )
              .meta({ description: 'The file types enabled for the source.' })
              .exactOptional(),
            path_patterns: z
              .array(z.string())
              .meta({ description: 'The debug and code file paths enabled for the source.' })
              .exactOptional(),
            requires_checksum: z
              .boolean()
              .meta({ description: 'Whether the source requires debug checksums.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Filter settings for the source. This is optional for all sources.\n\n**`filetypes`** ***(list)*** - A list of file types that can be found on this source. If this is left empty, all file types will be enabled. The options are:\n- `pe` - Windows executable files\n- `pdb` - Windows debug files\n- `portablepdb` - .NET portable debug files\n- `mach_code` - MacOS executable files\n- `mach_debug` - MacOS debug files\n- `elf_code` - ELF executable files\n- `elf_debug` - ELF debug files\n- `wasm_code` - WASM executable files\n- `wasm_debug` - WASM debug files\n- `breakpad` - Breakpad symbol files\n- `sourcebundle` - Source code bundles\n- `uuidmap` - Apple UUID mapping files\n- `bcsymbolmap` - Apple bitcode symbol maps\n- `il2cpp` - Unity IL2CPP mapping files\n- `proguard` - ProGuard mapping files\n\n**`path_patterns`** ***(list)*** - A list of glob patterns to check against the debug and code file paths of debug files. Only files that match one of these patterns will be requested from the source. If this is left empty, no path-based filtering takes place.\n\n**`requires_checksum`** ***(boolean)*** - Whether this source requires a debug checksum to be sent with each request. Defaults to `false`.\n\n```json\n{\n    "filters": {\n        "filetypes": ["pe", "pdb", "portablepdb"],\n        "path_patterns": ["*ffmpeg*"]\n    }\n}\n```',
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: "The source's URL. Optional for HTTP sources, invalid for all others.",
          })
          .exactOptional(),
        username: z
          .string()
          .meta({
            description:
              'The user name for accessing the source. Optional for HTTP sources, invalid for all others.',
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The password for accessing the source. Optional for HTTP sources, invalid for all others.',
          })
          .exactOptional(),
        bucket: z
          .string()
          .meta({
            description:
              'The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources.',
          })
          .exactOptional(),
        region: z
          .enum([
            'us-east-2',
            'us-east-1',
            'us-west-1',
            'us-west-2',
            'ap-east-1',
            'ap-south-1',
            'ap-northeast-2',
            'ap-southeast-1',
            'ap-southeast-2',
            'ap-northeast-1',
            'ca-central-1',
            'cn-north-1',
            'cn-northwest-1',
            'eu-central-1',
            'eu-west-1',
            'eu-west-2',
            'eu-west-3',
            'eu-north-1',
            'sa-east-1',
            'us-gov-east-1',
            'us-gov-west-1',
          ])
          .meta({
            description:
              "The source's [S3 region](https://docs.aws.amazon.com/general/latest/gr/s3.html). Required for S3 sources, invalid for all others.\n\n* `us-east-2` - US East (Ohio)\n* `us-east-1` - US East (N. Virginia)\n* `us-west-1` - US West (N. California)\n* `us-west-2` - US West (Oregon)\n* `ap-east-1` - Asia Pacific (Hong Kong)\n* `ap-south-1` - Asia Pacific (Mumbai)\n* `ap-northeast-2` - Asia Pacific (Seoul)\n* `ap-southeast-1` - Asia Pacific (Singapore)\n* `ap-southeast-2` - Asia Pacific (Sydney)\n* `ap-northeast-1` - Asia Pacific (Tokyo)\n* `ca-central-1` - Canada (Central)\n* `cn-north-1` - China (Beijing)\n* `cn-northwest-1` - China (Ningxia)\n* `eu-central-1` - EU (Frankfurt)\n* `eu-west-1` - EU (Ireland)\n* `eu-west-2` - EU (London)\n* `eu-west-3` - EU (Paris)\n* `eu-north-1` - EU (Stockholm)\n* `sa-east-1` - South America (São Paulo)\n* `us-gov-east-1` - AWS GovCloud (US-East)\n* `us-gov-west-1` - AWS GovCloud (US)",
          })
          .exactOptional(),
        access_key: z
          .string()
          .meta({
            description:
              'The [AWS Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
          })
          .exactOptional(),
        secret_key: z
          .string()
          .meta({
            description:
              'The [AWS Secret Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
          })
          .exactOptional(),
        prefix: z
          .string()
          .meta({
            description:
              'The GCS, Azure or [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS, Azure and S3 sources, invalid for HTTP.',
          })
          .exactOptional(),
        client_email: z
          .string()
          .meta({
            description:
              'The GCS email address for authentication. Required for GCS sources, invalid for all others.',
          })
          .exactOptional(),
        private_key: z
          .string()
          .meta({
            description:
              'The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others.',
          })
          .exactOptional(),
        account: z
          .string()
          .meta({
            description:
              'The Azure storage account name. Required for Azure sources, invalid for all others.',
          })
          .exactOptional(),
        container: z
          .string()
          .meta({
            description:
              'The Azure blob container name. Required for Azure sources, invalid for all others.',
          })
          .exactOptional(),
        tenant_id: z
          .string()
          .meta({
            description:
              'The Microsoft Entra tenant ID. Required for Azure sources, invalid for all others.',
          })
          .exactOptional(),
        client_id: z
          .string()
          .meta({
            description:
              'The Microsoft Entra application (client) ID. Required for Azure sources, invalid for all others.',
          })
          .exactOptional(),
        client_secret: z
          .string()
          .meta({
            description:
              'The Microsoft Entra client secret. Required for Azure sources, invalid for all others.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.xor([
        z.strictObject({
          type: z.literal('http').meta({ description: 'The source type, always `http`.' }),
          url: z.string().meta({ description: 'The base URL of the symbol server.' }),
          username: z
            .string()
            .meta({
              description: 'The user name for HTTP basic authentication with the symbol server.',
            })
            .exactOptional(),
          password: z
            .object({
              'hidden-secret': z
                .literal(true)
                .meta({
                  description: 'Always `true`. Marks a stored secret whose value is hidden.',
                })
                .exactOptional(),
            })
            .meta({ description: 'A secret that is set. Its value is never returned.' })
            .exactOptional(),
          id: z.string().min(1).meta({ description: 'The ID of the source.' }),
          name: z
            .string()
            .meta({ description: 'The human-readable name of the source.' })
            .exactOptional(),
          layout: z
            .strictObject({
              type: z
                .enum([
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ])
                .meta({ description: 'The directory layout, for example `native` or `symstore`.' }),
              casing: z
                .enum(['lowercase', 'uppercase', 'default'])
                .meta({ description: 'The casing applied to file paths on the source.' })
                .exactOptional(),
            })
            .meta({ description: 'The directory layout the source uses to store debug files.' }),
          filters: z
            .strictObject({
              filetypes: z
                .array(
                  z.enum([
                    'pe',
                    'pdb',
                    'portablepdb',
                    'mach_debug',
                    'mach_code',
                    'elf_debug',
                    'elf_code',
                    'wasm_debug',
                    'wasm_code',
                    'breakpad',
                    'sourcebundle',
                    'uuidmap',
                    'bcsymbolmap',
                    'il2cpp',
                    'proguard',
                    'dartsymbolmap',
                  ]),
                )
                .meta({
                  description:
                    'The file types requested from the source. Empty means all file types.',
                })
                .exactOptional(),
              path_patterns: z
                .array(z.string())
                .meta({
                  description:
                    'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                })
                .exactOptional(),
              requires_checksum: z
                .boolean()
                .meta({
                  description: 'Whether requests to the source must include a debug checksum.',
                })
                .exactOptional(),
            })
            .meta({
              description: 'Restrictions on which debug files are requested from the source.',
            })
            .exactOptional(),
          is_public: z
            .boolean()
            .meta({ description: 'Whether the source is a public symbol server.' })
            .exactOptional(),
          has_index: z
            .boolean()
            .meta({
              description:
                'Whether the source provides an index of its debug files to Symbolicator.',
            })
            .exactOptional(),
          platforms: z
            .array(z.string())
            .meta({
              description:
                'The platforms an organization needs access to before the source is used.',
            })
            .exactOptional(),
        }),
        z.strictObject({
          type: z.literal('s3').meta({ description: 'The source type, always `s3`.' }),
          bucket: z.string().meta({ description: 'The name of the S3 bucket.' }),
          region: z.string().meta({ description: 'The AWS region of the S3 bucket.' }),
          access_key: z.string().meta({ description: 'The AWS access key ID.' }),
          secret_key: z
            .object({
              'hidden-secret': z
                .literal(true)
                .meta({
                  description: 'Always `true`. Marks a stored secret whose value is hidden.',
                })
                .exactOptional(),
            })
            .meta({ description: 'A secret that is set. Its value is never returned.' }),
          prefix: z
            .string()
            .meta({
              description:
                'The path prefix under which debug files are stored in the bucket or container.',
            })
            .exactOptional(),
          id: z.string().min(1).meta({ description: 'The ID of the source.' }),
          name: z
            .string()
            .meta({ description: 'The human-readable name of the source.' })
            .exactOptional(),
          layout: z
            .strictObject({
              type: z
                .enum([
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ])
                .meta({ description: 'The directory layout, for example `native` or `symstore`.' }),
              casing: z
                .enum(['lowercase', 'uppercase', 'default'])
                .meta({ description: 'The casing applied to file paths on the source.' })
                .exactOptional(),
            })
            .meta({ description: 'The directory layout the source uses to store debug files.' }),
          filters: z
            .strictObject({
              filetypes: z
                .array(
                  z.enum([
                    'pe',
                    'pdb',
                    'portablepdb',
                    'mach_debug',
                    'mach_code',
                    'elf_debug',
                    'elf_code',
                    'wasm_debug',
                    'wasm_code',
                    'breakpad',
                    'sourcebundle',
                    'uuidmap',
                    'bcsymbolmap',
                    'il2cpp',
                    'proguard',
                    'dartsymbolmap',
                  ]),
                )
                .meta({
                  description:
                    'The file types requested from the source. Empty means all file types.',
                })
                .exactOptional(),
              path_patterns: z
                .array(z.string())
                .meta({
                  description:
                    'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                })
                .exactOptional(),
              requires_checksum: z
                .boolean()
                .meta({
                  description: 'Whether requests to the source must include a debug checksum.',
                })
                .exactOptional(),
            })
            .meta({
              description: 'Restrictions on which debug files are requested from the source.',
            })
            .exactOptional(),
          is_public: z
            .boolean()
            .meta({ description: 'Whether the source is a public symbol server.' })
            .exactOptional(),
          has_index: z
            .boolean()
            .meta({
              description:
                'Whether the source provides an index of its debug files to Symbolicator.',
            })
            .exactOptional(),
          platforms: z
            .array(z.string())
            .meta({
              description:
                'The platforms an organization needs access to before the source is used.',
            })
            .exactOptional(),
        }),
        z.strictObject({
          type: z.literal('gcs').meta({ description: 'The source type, always `gcs`.' }),
          bucket: z.string().meta({ description: 'The name of the Google Cloud Storage bucket.' }),
          client_email: z
            .string()
            .meta({
              description: 'The email address of the service account used for authentication.',
            }),
          private_key: z
            .object({
              'hidden-secret': z
                .literal(true)
                .meta({
                  description: 'Always `true`. Marks a stored secret whose value is hidden.',
                })
                .exactOptional(),
            })
            .meta({ description: 'A secret that is set. Its value is never returned.' }),
          prefix: z
            .string()
            .meta({
              description:
                'The path prefix under which debug files are stored in the bucket or container.',
            })
            .exactOptional(),
          id: z.string().min(1).meta({ description: 'The ID of the source.' }),
          name: z
            .string()
            .meta({ description: 'The human-readable name of the source.' })
            .exactOptional(),
          layout: z
            .strictObject({
              type: z
                .enum([
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ])
                .meta({ description: 'The directory layout, for example `native` or `symstore`.' }),
              casing: z
                .enum(['lowercase', 'uppercase', 'default'])
                .meta({ description: 'The casing applied to file paths on the source.' })
                .exactOptional(),
            })
            .meta({ description: 'The directory layout the source uses to store debug files.' }),
          filters: z
            .strictObject({
              filetypes: z
                .array(
                  z.enum([
                    'pe',
                    'pdb',
                    'portablepdb',
                    'mach_debug',
                    'mach_code',
                    'elf_debug',
                    'elf_code',
                    'wasm_debug',
                    'wasm_code',
                    'breakpad',
                    'sourcebundle',
                    'uuidmap',
                    'bcsymbolmap',
                    'il2cpp',
                    'proguard',
                    'dartsymbolmap',
                  ]),
                )
                .meta({
                  description:
                    'The file types requested from the source. Empty means all file types.',
                })
                .exactOptional(),
              path_patterns: z
                .array(z.string())
                .meta({
                  description:
                    'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                })
                .exactOptional(),
              requires_checksum: z
                .boolean()
                .meta({
                  description: 'Whether requests to the source must include a debug checksum.',
                })
                .exactOptional(),
            })
            .meta({
              description: 'Restrictions on which debug files are requested from the source.',
            })
            .exactOptional(),
          is_public: z
            .boolean()
            .meta({ description: 'Whether the source is a public symbol server.' })
            .exactOptional(),
          has_index: z
            .boolean()
            .meta({
              description:
                'Whether the source provides an index of its debug files to Symbolicator.',
            })
            .exactOptional(),
          platforms: z
            .array(z.string())
            .meta({
              description:
                'The platforms an organization needs access to before the source is used.',
            })
            .exactOptional(),
        }),
        z.strictObject({
          type: z.literal('azure').meta({ description: 'The source type, always `azure`.' }),
          account: z
            .string()
            .regex(/^[a-z0-9]{3,24}$/)
            .meta({ description: 'The name of the Azure storage account.' }),
          container: z.string().meta({ description: 'The name of the Azure blob container.' }),
          tenant_id: z.string().meta({ description: 'The Microsoft Entra tenant ID.' }),
          client_id: z
            .string()
            .meta({ description: 'The Microsoft Entra application (client) ID.' }),
          client_secret: z
            .object({
              'hidden-secret': z
                .literal(true)
                .meta({
                  description: 'Always `true`. Marks a stored secret whose value is hidden.',
                })
                .exactOptional(),
            })
            .meta({ description: 'A secret that is set. Its value is never returned.' }),
          prefix: z
            .string()
            .meta({
              description:
                'The path prefix under which debug files are stored in the bucket or container.',
            })
            .exactOptional(),
          id: z.string().min(1).meta({ description: 'The ID of the source.' }),
          name: z
            .string()
            .meta({ description: 'The human-readable name of the source.' })
            .exactOptional(),
          layout: z
            .strictObject({
              type: z
                .enum([
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ])
                .meta({ description: 'The directory layout, for example `native` or `symstore`.' }),
              casing: z
                .enum(['lowercase', 'uppercase', 'default'])
                .meta({ description: 'The casing applied to file paths on the source.' })
                .exactOptional(),
            })
            .meta({ description: 'The directory layout the source uses to store debug files.' }),
          filters: z
            .strictObject({
              filetypes: z
                .array(
                  z.enum([
                    'pe',
                    'pdb',
                    'portablepdb',
                    'mach_debug',
                    'mach_code',
                    'elf_debug',
                    'elf_code',
                    'wasm_debug',
                    'wasm_code',
                    'breakpad',
                    'sourcebundle',
                    'uuidmap',
                    'bcsymbolmap',
                    'il2cpp',
                    'proguard',
                    'dartsymbolmap',
                  ]),
                )
                .meta({
                  description:
                    'The file types requested from the source. Empty means all file types.',
                })
                .exactOptional(),
              path_patterns: z
                .array(z.string())
                .meta({
                  description:
                    'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                })
                .exactOptional(),
              requires_checksum: z
                .boolean()
                .meta({
                  description: 'Whether requests to the source must include a debug checksum.',
                })
                .exactOptional(),
            })
            .meta({
              description: 'Restrictions on which debug files are requested from the source.',
            })
            .exactOptional(),
          is_public: z
            .boolean()
            .meta({ description: 'Whether the source is a public symbol server.' })
            .exactOptional(),
          has_index: z
            .boolean()
            .meta({
              description:
                'Whether the source provides an index of its debug files to Symbolicator.',
            })
            .exactOptional(),
          platforms: z
            .array(z.string())
            .meta({
              description:
                'The platforms an organization needs access to before the source is used.',
            })
            .exactOptional(),
        }),
        z.strictObject({
          type: z
            .literal('appStoreConnect')
            .meta({ description: 'The source type, always `appStoreConnect`.' }),
          id: z.string().min(1).meta({ description: 'The ID of the source.' }),
          name: z.string().meta({ description: 'The human-readable name of the source.' }),
          appconnectIssuer: z
            .string()
            .length(36)
            .meta({ description: 'The issuer ID of the App Store Connect API key.' }),
          appconnectKey: z
            .string()
            .min(2)
            .max(20)
            .meta({ description: 'The key ID of the App Store Connect API key.' }),
          appconnectPrivateKey: z
            .string()
            .meta({ description: 'The private key of the App Store Connect API key.' }),
          appName: z
            .string()
            .min(1)
            .max(512)
            .meta({ description: 'The name of the app in App Store Connect.' }),
          appId: z.string().min(1).meta({ description: 'The ID of the app in App Store Connect.' }),
          bundleId: z.string().min(1).meta({ description: 'The bundle ID of the app.' }),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSources: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugTeams: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        cursor: z.string().min(1).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z
            .string()
            .regex(/^[0-9]+$/)
            .meta({ description: 'Team ID' }),
          slug: z
            .string()
            .regex(/^[-a-zA-Z0-9_]+$/)
            .meta({ description: 'Team slug, unique within the organization' }),
          name: z.string().meta({ description: 'Display name of the team' }),
          dateCreated: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'When the team was created (ISO 8601)' }),
          isMember: z
            .boolean()
            .meta({ description: 'Whether the requesting user is a member of the team' }),
          teamRole: z
            .string()
            .nullable()
            .meta({ description: "The requesting user's role in the team" }),
          flags: z
            .record(z.string(), z.boolean())
            .meta({
              description:
                'Team flags. idp:provisioned is true when the team is managed by an identity provider through SCIM',
            }),
          access: z
            .array(z.string())
            .meta({
              description:
                'Scopes the requesting user has on the team through their team role. Empty if the user has no access',
            }),
          hasAccess: z
            .boolean()
            .meta({
              description:
                'Whether the requesting user can access the team, as a member, through open membership or through an organization role with access to all teams',
            }),
          isPending: z
            .boolean()
            .meta({
              description: 'Whether the requesting user has a pending request to join the team',
            }),
          memberCount: z.int().meta({ description: 'Number of members in the team' }),
          avatar: z
            .object({
              avatarType: z
                .enum(['letter_avatar', 'upload', 'gravatar'])
                .meta({ description: 'Avatar type' })
                .exactOptional(),
              avatarUuid: z
                .string()
                .regex(/^[0-9a-f]{32}$/)
                .nullable()
                .meta({ description: 'ID of the uploaded avatar image, or null' })
                .exactOptional(),
              avatarUrl: z
                .string()
                .nullable()
                .meta({ description: 'URL of the avatar image, or null if none is set' })
                .exactOptional(),
            })
            .meta({ description: 'Team avatar' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlug: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        team_id_or_slug: z.string(),
      }),
    )
    .output(
      z.object({
        stats: z
          .union([z.array(z.array(z.int())), z.record(z.string(), z.int())])
          .meta({
            description:
              'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
          })
          .exactOptional(),
        transactionStats: z
          .array(z.array(z.int()))
          .meta({
            description:
              'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
          })
          .exactOptional(),
        sessionStats: z
          .object({
            currentCrashFreeRate: z
              .number()
              .nullable()
              .meta({
                description:
                  "Crash-free rate in the current period, as a percentage. Null when there's no session data",
              }),
            previousCrashFreeRate: z
              .number()
              .nullable()
              .meta({
                description:
                  "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
              }),
            hasHealthData: z
              .boolean()
              .meta({ description: 'Whether the project has release health (session) data' }),
          })
          .meta({
            description:
              'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
          })
          .exactOptional(),
        id: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({ description: 'ID of the project' }),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .meta({ description: 'Slug of the project' }),
        name: z.string().meta({ description: 'Name of the project' }),
        platform: z.string().nullable().meta({ description: 'Platform of the project' }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the project was created (ISO 8601)' }),
        isBookmarked: z
          .boolean()
          .meta({ description: 'Whether the requesting user bookmarked the project' }),
        isMember: z
          .boolean()
          .meta({
            description:
              'Whether the requesting user is a member of a team with access to the project',
          }),
        features: z.array(z.string()).meta({ description: 'Features enabled for the project' }),
        firstEvent: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'When the project received its first event (ISO 8601)' }),
        firstTransactionEvent: z
          .boolean()
          .meta({ description: 'Whether the project has sent transactions' }),
        access: z
          .array(z.string())
          .meta({
            description:
              'Scopes the requesting user has on the project through team membership and organization role',
          }),
        hasAccess: z
          .boolean()
          .meta({ description: 'Whether the requesting user has access to the project' }),
        hasFeedbacks: z
          .boolean()
          .meta({ description: 'Whether the project has sent user feedback' }),
        hasFlags: z.boolean().meta({ description: 'Whether the project has sent feature flags' }),
        hasMinifiedStackTrace: z
          .boolean()
          .meta({
            description: 'Whether the project has sent an event with a minified stack trace',
          }),
        hasMonitors: z.boolean().meta({ description: 'Whether the project has cron monitors' }),
        hasNewFeedbacks: z
          .boolean()
          .meta({
            description: 'Whether the project has sent user feedback from the user feedback widget',
          }),
        hasProfiles: z.boolean().meta({ description: 'Whether the project has sent profiles' }),
        hasReplays: z.boolean().meta({ description: 'Whether the project has sent replays' }),
        hasSessions: z.boolean().meta({ description: 'Whether the project has sent sessions' }),
        hasInsightsHttp: z
          .boolean()
          .meta({
            description: 'Whether the project has sent HTTP request spans used by Insights',
          }),
        hasInsightsDb: z
          .boolean()
          .meta({ description: 'Whether the project has sent database spans used by Insights' }),
        hasInsightsAssets: z
          .boolean()
          .meta({ description: 'Whether the project has sent asset spans used by Insights' }),
        hasInsightsAppStart: z
          .boolean()
          .meta({ description: 'Whether the project has sent app start spans used by Insights' }),
        hasInsightsScreenLoad: z
          .boolean()
          .meta({ description: 'Whether the project has sent screen load spans used by Insights' }),
        hasInsightsVitals: z
          .boolean()
          .meta({ description: 'Whether the project has sent web vitals spans used by Insights' }),
        hasInsightsCaches: z
          .boolean()
          .meta({ description: 'Whether the project has sent cache spans used by Insights' }),
        hasInsightsQueues: z
          .boolean()
          .meta({ description: 'Whether the project has sent queue spans used by Insights' }),
        hasInsightsAgentMonitoring: z
          .boolean()
          .meta({ description: 'Whether the project has sent AI agent spans used by Insights' }),
        hasInsightsMCP: z
          .boolean()
          .meta({ description: 'Whether the project has sent MCP spans used by Insights' }),
        hasLogs: z
          .boolean()
          .meta({
            description: 'Whether the project has sent logs. Always true outside sentry.io',
          }),
        hasTraceMetrics: z
          .boolean()
          .meta({
            description:
              'Whether the project has sent trace metrics. Always true outside sentry.io',
          }),
        isInternal: z
          .boolean()
          .meta({ description: "Whether this is the Sentry install's own internal project" }),
        isPublic: z.boolean().meta({ description: 'Whether the project is public' }),
        avatar: z
          .object({
            avatarType: z
              .enum(['letter_avatar', 'upload', 'gravatar'])
              .meta({ description: 'Avatar type' })
              .exactOptional(),
            avatarUuid: z
              .string()
              .regex(/^[0-9a-f]{32}$/)
              .nullable()
              .meta({ description: 'ID of the uploaded avatar image, or null' })
              .exactOptional(),
            avatarUrl: z
              .string()
              .nullable()
              .meta({ description: 'URL of the avatar image, or null if none is set' })
              .exactOptional(),
          })
          .meta({ description: 'Avatar of the project. Always a letter avatar' }),
        color: z
          .string()
          .meta({
            description:
              'Hex color code for the project, derived from its slug unless set explicitly',
          }),
        status: z
          .string()
          .meta({ description: 'Status of the project: active, deleted, or unknown' }),
        team: z
          .object({
            id: z
              .string()
              .regex(/^[0-9]+$/)
              .meta({ description: 'ID of the team' }),
            name: z.string().meta({ description: 'Name of the team' }),
            slug: z
              .string()
              .regex(/^[-a-zA-Z0-9_]+$/)
              .meta({ description: 'Slug of the team' }),
          })
          .meta({ description: 'First team with access to the project; use teams instead' })
          .exactOptional(),
        teams: z
          .array(
            z.object({
              id: z
                .string()
                .regex(/^[0-9]+$/)
                .meta({ description: 'ID of the team' }),
              name: z.string().meta({ description: 'Name of the team' }),
              slug: z
                .string()
                .regex(/^[-a-zA-Z0-9_]+$/)
                .meta({ description: 'Slug of the team' }),
            }),
          )
          .meta({ description: 'Teams with access to the project' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlug: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        team_id_or_slug: z.string(),
      }),
    )
    .output(
      z.object({
        stats: z
          .union([z.array(z.array(z.int())), z.record(z.string(), z.int())])
          .meta({
            description:
              'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
          })
          .exactOptional(),
        transactionStats: z
          .array(z.array(z.int()))
          .meta({
            description:
              'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
          })
          .exactOptional(),
        sessionStats: z
          .object({
            currentCrashFreeRate: z
              .number()
              .nullable()
              .meta({
                description:
                  "Crash-free rate in the current period, as a percentage. Null when there's no session data",
              }),
            previousCrashFreeRate: z
              .number()
              .nullable()
              .meta({
                description:
                  "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
              }),
            hasHealthData: z
              .boolean()
              .meta({ description: 'Whether the project has release health (session) data' }),
          })
          .meta({
            description:
              'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
          })
          .exactOptional(),
        id: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({ description: 'ID of the project' }),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .meta({ description: 'Slug of the project' }),
        name: z.string().meta({ description: 'Name of the project' }),
        platform: z.string().nullable().meta({ description: 'Platform of the project' }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the project was created (ISO 8601)' }),
        isBookmarked: z
          .boolean()
          .meta({ description: 'Whether the requesting user bookmarked the project' }),
        isMember: z
          .boolean()
          .meta({
            description:
              'Whether the requesting user is a member of a team with access to the project',
          }),
        features: z.array(z.string()).meta({ description: 'Features enabled for the project' }),
        firstEvent: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'When the project received its first event (ISO 8601)' }),
        firstTransactionEvent: z
          .boolean()
          .meta({ description: 'Whether the project has sent transactions' }),
        access: z
          .array(z.string())
          .meta({
            description:
              'Scopes the requesting user has on the project through team membership and organization role',
          }),
        hasAccess: z
          .boolean()
          .meta({ description: 'Whether the requesting user has access to the project' }),
        hasFeedbacks: z
          .boolean()
          .meta({ description: 'Whether the project has sent user feedback' }),
        hasFlags: z.boolean().meta({ description: 'Whether the project has sent feature flags' }),
        hasMinifiedStackTrace: z
          .boolean()
          .meta({
            description: 'Whether the project has sent an event with a minified stack trace',
          }),
        hasMonitors: z.boolean().meta({ description: 'Whether the project has cron monitors' }),
        hasNewFeedbacks: z
          .boolean()
          .meta({
            description: 'Whether the project has sent user feedback from the user feedback widget',
          }),
        hasProfiles: z.boolean().meta({ description: 'Whether the project has sent profiles' }),
        hasReplays: z.boolean().meta({ description: 'Whether the project has sent replays' }),
        hasSessions: z.boolean().meta({ description: 'Whether the project has sent sessions' }),
        hasInsightsHttp: z
          .boolean()
          .meta({
            description: 'Whether the project has sent HTTP request spans used by Insights',
          }),
        hasInsightsDb: z
          .boolean()
          .meta({ description: 'Whether the project has sent database spans used by Insights' }),
        hasInsightsAssets: z
          .boolean()
          .meta({ description: 'Whether the project has sent asset spans used by Insights' }),
        hasInsightsAppStart: z
          .boolean()
          .meta({ description: 'Whether the project has sent app start spans used by Insights' }),
        hasInsightsScreenLoad: z
          .boolean()
          .meta({ description: 'Whether the project has sent screen load spans used by Insights' }),
        hasInsightsVitals: z
          .boolean()
          .meta({ description: 'Whether the project has sent web vitals spans used by Insights' }),
        hasInsightsCaches: z
          .boolean()
          .meta({ description: 'Whether the project has sent cache spans used by Insights' }),
        hasInsightsQueues: z
          .boolean()
          .meta({ description: 'Whether the project has sent queue spans used by Insights' }),
        hasInsightsAgentMonitoring: z
          .boolean()
          .meta({ description: 'Whether the project has sent AI agent spans used by Insights' }),
        hasInsightsMCP: z
          .boolean()
          .meta({ description: 'Whether the project has sent MCP spans used by Insights' }),
        hasLogs: z
          .boolean()
          .meta({
            description: 'Whether the project has sent logs. Always true outside sentry.io',
          }),
        hasTraceMetrics: z
          .boolean()
          .meta({
            description:
              'Whether the project has sent trace metrics. Always true outside sentry.io',
          }),
        isInternal: z
          .boolean()
          .meta({ description: "Whether this is the Sentry install's own internal project" }),
        isPublic: z.boolean().meta({ description: 'Whether the project is public' }),
        avatar: z
          .object({
            avatarType: z
              .enum(['letter_avatar', 'upload', 'gravatar'])
              .meta({ description: 'Avatar type' })
              .exactOptional(),
            avatarUuid: z
              .string()
              .regex(/^[0-9a-f]{32}$/)
              .nullable()
              .meta({ description: 'ID of the uploaded avatar image, or null' })
              .exactOptional(),
            avatarUrl: z
              .string()
              .nullable()
              .meta({ description: 'URL of the avatar image, or null if none is set' })
              .exactOptional(),
          })
          .meta({ description: 'Avatar of the project. Always a letter avatar' }),
        color: z
          .string()
          .meta({
            description:
              'Hex color code for the project, derived from its slug unless set explicitly',
          }),
        status: z
          .string()
          .meta({ description: 'Status of the project: active, deleted, or unknown' }),
        team: z
          .object({
            id: z
              .string()
              .regex(/^[0-9]+$/)
              .meta({ description: 'ID of the team' }),
            name: z.string().meta({ description: 'Name of the team' }),
            slug: z
              .string()
              .regex(/^[-a-zA-Z0-9_]+$/)
              .meta({ description: 'Slug of the team' }),
          })
          .meta({ description: 'First team with access to the project; use teams instead' })
          .exactOptional(),
        teams: z
          .array(
            z.object({
              id: z
                .string()
                .regex(/^[0-9]+$/)
                .meta({ description: 'ID of the team' }),
              name: z.string().meta({ description: 'Name of the team' }),
              slug: z
                .string()
                .regex(/^[-a-zA-Z0-9_]+$/)
                .meta({ description: 'Slug of the team' }),
            }),
          )
          .meta({ description: 'Teams with access to the project' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugTraceItemsItemId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        item_id: z.string(),
        trace_id: z.string(),
        item_type: z.enum([
          'attachments',
          'logs',
          'occurrences',
          'preprod',
          'processing_errors',
          'profile_functions',
          'spans',
          'tracemetrics',
          'uptime_results',
        ]),
        routing_hint: z.string().exactOptional(),
        timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        statsPeriod: z.string().exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(
      z.object({
        itemId: z
          .string()
          .meta({
            description: 'The ID of the item. For a span, this is the 16-character span ID',
          }),
        timestamp: z
          .string()
          .meta({
            description: 'When the item happened, as an RFC 3339 UTC timestamp ending in `Z`',
          }),
        attributes: z
          .array(
            z.object({
              name: z
                .string()
                .meta({
                  description:
                    'The public name of the attribute, such as `severity`. A custom number or boolean attribute is named `tags[<name>,number]` or `tags[<name>,boolean]`',
                }),
              rawName: z
                .string()
                .meta({ description: 'The name the attribute is stored under' })
                .exactOptional(),
              type: z
                .union([z.enum(['str', 'int', 'float', 'bool']), z.literal('array')])
                .meta({
                  description:
                    'The type of the attribute value: `str`, `int`, `float`, `bool` or `array`',
                }),
              value: z
                .union([
                  z.number(),
                  z.boolean(),
                  z.string(),
                  z.array(z.union([z.number(), z.boolean(), z.string()])),
                ])
                .meta({
                  description:
                    'The attribute value. An `int` value is a string, so 64-bit integers keep their precision. An `array` value is a list of values of one type',
                }),
            }),
          )
          .meta({ description: 'The attributes of the item, sorted by type and then by name' }),
        meta: z
          .record(
            z.string(),
            z
              .union([z.any().nullable(), z.array(z.any()), z.string(), z.number(), z.boolean()])
              .meta({ description: 'Any JSON value' }),
          )
          .meta({
            description:
              'Processing metadata, keyed by attribute name, for attributes that were changed during ingestion, such as a value that was trimmed for length',
          }),
        links: z
          .array(
            z.object({
              itemId: z.string().meta({ description: 'The ID of the linked span' }),
              traceId: z
                .string()
                .meta({ description: 'The ID of the trace the linked span belongs to' }),
              sampled: z
                .boolean()
                .meta({ description: 'Whether the linked span was sampled' })
                .exactOptional(),
              attributes: z
                .array(
                  z.object({
                    name: z
                      .string()
                      .meta({
                        description: 'The name of the link attribute, such as `sentry.link.type`',
                      }),
                    value: z
                      .union([z.string(), z.int(), z.number(), z.boolean()])
                      .meta({ description: 'The link attribute value' }),
                    type: z
                      .enum(['str', 'int', 'float', 'bool'])
                      .meta({ description: 'The type of the link attribute value' }),
                  }),
                )
                .meta({
                  description:
                    "The attributes of the link. Attributes with values that aren't a string, number or boolean are left out",
                })
                .exactOptional(),
            }),
          )
          .nullable()
          .meta({ description: 'The span links of the item, or null if it has none' }),
        event: z
          .object({
            contexts: z
              .union([z.any().nullable(), z.array(z.any()), z.string(), z.number(), z.boolean()])
              .meta({ description: 'The contexts of the event the item came from' })
              .exactOptional(),
            extra: z
              .union([z.any().nullable(), z.array(z.any()), z.string(), z.number(), z.boolean()])
              .meta({ description: 'The extra data of the event the item came from' })
              .exactOptional(),
            breadcrumbs: z
              .union([z.any().nullable(), z.array(z.any()), z.string(), z.number(), z.boolean()])
              .meta({
                description:
                  'The breadcrumbs of the event the item came from. Breadcrumb timestamps are ISO 8601 strings',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Fields of the event the item came from that are stored with it. Only present when at least one of them is',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedback: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        cursor: z.string().min(1).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z.string().meta({ description: 'ID of the feedback' }),
          eventID: z.string().meta({ description: 'ID of the event the feedback is attached to' }),
          name: z
            .string()
            .nullable()
            .meta({
              description:
                "Name of the user who submitted the feedback. Falls back to the feedback's email address, then to the event user's name",
            }),
          email: z
            .string()
            .nullable()
            .meta({
              description:
                "Email address of the user who submitted the feedback. Falls back to the event user's email address",
            }),
          comments: z.string().meta({ description: 'Comments the user submitted' }),
          dateCreated: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the feedback was submitted (ISO 8601)' }),
          user: z
            .object({
              id: z.string().meta({ description: 'ID of the user, as sent with the event' }),
              username: z.string().nullable().meta({ description: 'Username sent with the event' }),
              email: z
                .string()
                .nullable()
                .meta({ description: 'Email address sent with the event' }),
              name: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Display name of the user: the name, email address or username sent with the event, whichever is set first',
                }),
              ipAddress: z
                .string()
                .nullable()
                .meta({ description: 'IP address sent with the event' }),
              avatarUrl: z
                .string()
                .nullable()
                .meta({ description: "Gravatar URL for the user's email address" }),
            })
            .nullable()
            .meta({
              description:
                "User recorded on the feedback's event. Null when the event isn't found or has no user",
            }),
          event: z
            .object({
              id: z.string().meta({ description: 'ID of the event the feedback is attached to' }),
              eventID: z
                .string()
                .meta({ description: 'ID of the event the feedback is attached to' }),
            })
            .meta({ description: 'Event the feedback is attached to' }),
          issue: z
            .object({
              isUnhandled: z
                .boolean()
                .meta({ description: 'Whether the issue includes unhandled events' })
                .exactOptional(),
              count: z
                .string()
                .meta({ description: 'Total number of events in the issue' })
                .exactOptional(),
              userCount: z
                .int()
                .meta({ description: 'Number of users affected by the issue' })
                .exactOptional(),
              firstSeen: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({ description: 'When the issue was first seen (ISO 8601)' })
                .exactOptional(),
              lastSeen: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({ description: 'When the issue was last seen (ISO 8601)' })
                .exactOptional(),
              derivedData: z
                .object({
                  blocker: z
                    .string()
                    .meta({
                      description:
                        'Action that blocks progress on the issue: none, approve_root_cause, approve_plan, approve_code_changes or merge_pr',
                    }),
                  progress: z
                    .string()
                    .meta({
                      description:
                        'How far the issue is toward resolution: identified, assigned, diagnosed, fix_proposed or fix_applied',
                    }),
                  status: z
                    .string()
                    .meta({
                      description: 'Status of the issue from its action log: open or closed',
                    }),
                  viewCount: z.int().meta({ description: 'Number of times the issue was viewed' }),
                  hasOpenFixPr: z
                    .boolean()
                    .meta({ description: 'Whether an open pull request is linked to the issue' }),
                  isAssigned: z
                    .boolean()
                    .meta({ description: 'Whether the issue has an assignee' }),
                  hasRootCause: z
                    .boolean()
                    .meta({ description: 'Whether a root cause was found for the issue' }),
                  lastCompletedAutofixStep: z
                    .string()
                    .meta({
                      description:
                        'Furthest Autofix step completed: none, root_cause, solution, code_changes, pr_created or pr_iteration',
                    }),
                  lastProgressedAt: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ description: "When the issue's progress last advanced (ISO 8601)" }),
                  impact: z
                    .object({
                      score: z
                        .number()
                        .nullable()
                        .meta({
                          description:
                            "Estimated per-occurrence impact on the end user's capability from 0 to 100",
                        }),
                      level: z
                        .enum(['super_low', 'low', 'moderate', 'high', 'super_high'])
                        .nullable()
                        .meta({ description: 'Impact level derived from the assessment score' }),
                      description: z
                        .string()
                        .meta({
                          description:
                            'Human-readable description of the capability affected by the issue',
                        }),
                      citations: z
                        .array(
                          z.object({
                            reference: z
                              .string()
                              .meta({
                                description:
                                  'Stable identifier for the evidence supporting this claim',
                              }),
                            claim: z
                              .string()
                              .meta({
                                description:
                                  'Concise explanation of what the cited evidence establishes',
                              }),
                            source: z
                              .string()
                              .meta({
                                description:
                                  'The category of evidence cited, such as an event, trace, replay, or log',
                              }),
                          }),
                        )
                        .meta({
                          description: 'Evidence-backed claims supporting the impact assessment',
                        }),
                      sourceEventId: z
                        .string()
                        .meta({
                          description:
                            'ID of the issue event used to generate the impact assessment',
                        }),
                    })
                    .nullable()
                    .meta({
                      description:
                        "The issue's impact assessment, or null when no assessment is available",
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Additional data derived for the issue. Only included when requested with expand',
                })
                .exactOptional(),
              id: z
                .string()
                .regex(/^[0-9]+$/)
                .meta({ description: 'ID of the issue' }),
              shareId: z
                .string()
                .nullable()
                .meta({
                  description:
                    "ID used in the issue's public share URL. Null when the issue isn't shared",
                }),
              shortId: z
                .string()
                .nullable()
                .meta({ description: 'Short ID of the issue, such as PROJECT-1A' }),
              title: z.string().meta({ description: 'Title of the issue' }),
              culprit: z
                .string()
                .nullable()
                .meta({ description: 'Function or module where the issue occurs' }),
              permalink: z.url().meta({ description: 'URL of the issue in Sentry' }),
              logger: z.string().nullable().meta({ description: "Logger of the issue's events" }),
              level: z
                .enum(['sample', 'debug', 'info', 'warning', 'error', 'fatal', 'unknown'])
                .meta({ description: 'Severity level of the issue' }),
              status: z
                .enum([
                  'resolved',
                  'ignored',
                  'pending_deletion',
                  'pending_merge',
                  'reprocessing',
                  'unresolved',
                ])
                .meta({ description: 'Issue status' }),
              statusDetails: z
                .object({
                  ignoreCount: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'Number of additional events after which the issue stops being ignored',
                    })
                    .exactOptional(),
                  ignoreUntil: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ description: 'When the issue stops being ignored (ISO 8601)' })
                    .exactOptional(),
                  ignoreUserCount: z
                    .int()
                    .nullable()
                    .meta({
                      description:
                        'Number of additional affected users after which the issue stops being ignored',
                    })
                    .exactOptional(),
                  ignoreUserWindow: z
                    .int()
                    .nullable()
                    .meta({ description: 'Time window in minutes for ignoreUserCount' })
                    .exactOptional(),
                  ignoreWindow: z
                    .int()
                    .nullable()
                    .meta({ description: 'Time window in minutes for ignoreCount' })
                    .exactOptional(),
                  actor: z
                    .object({
                      identities: z
                        .array(
                          z.object({
                            id: z.string().meta({ description: 'SSO identity ID' }),
                            name: z
                              .string()
                              .meta({ description: "User's identifier at the auth provider" }),
                            organization: z
                              .object({
                                slug: z.string().meta({ description: 'Organization slug' }),
                                name: z.string().meta({ description: 'Organization name' }),
                              })
                              .meta({ description: 'Organization the auth provider belongs to' }),
                            provider: z
                              .object({
                                id: z
                                  .string()
                                  .meta({
                                    description: 'Auth provider key, such as google or saml2',
                                  }),
                                name: z
                                  .string()
                                  .meta({ description: 'Display name of the auth provider' }),
                              })
                              .meta({ description: 'Auth provider of the identity' }),
                            dateVerified: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description:
                                  'When the identity was last verified by signing in through the auth provider',
                              }),
                            dateSynced: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description:
                                  'When the identity was last synced from the auth provider',
                              }),
                          }),
                        )
                        .meta({
                          description:
                            'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                        })
                        .exactOptional(),
                      avatar: z
                        .object({
                          avatarType: z
                            .enum(['letter_avatar', 'upload', 'gravatar'])
                            .meta({ description: 'Avatar type' })
                            .exactOptional(),
                          avatarUuid: z
                            .string()
                            .regex(/^[0-9a-f]{32}$/)
                            .nullable()
                            .meta({ description: 'ID of the uploaded avatar image, or null' })
                            .exactOptional(),
                          avatarUrl: z
                            .string()
                            .nullable()
                            .meta({
                              description: 'URL of the avatar image, or null if none is set',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'User avatar' })
                        .exactOptional(),
                      authenticators: z
                        .array(
                          z.object({
                            id: z.string().meta({ description: 'Authenticator ID' }),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'Authenticator type, such as totp, sms, u2f or recovery',
                              }),
                            name: z
                              .string()
                              .meta({ description: 'Display name of the authenticator type' }),
                            dateCreated: z.iso
                              .datetime({ offset: true })
                              .meta({ description: 'When the authenticator was added' }),
                            dateUsed: z.iso
                              .datetime({ offset: true })
                              .nullable()
                              .meta({
                                description: 'When the authenticator was last used, or null',
                              }),
                          }),
                        )
                        .meta({
                          description:
                            'Two-factor authenticators of the user, without backup methods such as recovery codes',
                        })
                        .exactOptional(),
                      canReset2fa: z
                        .boolean()
                        .meta({
                          description:
                            "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                        })
                        .exactOptional(),
                      id: z
                        .string()
                        .regex(/^[0-9]+$/)
                        .meta({ description: 'User ID' }),
                      name: z
                        .string()
                        .meta({
                          description:
                            "Display name: the user's name, or their email or username if no name is set",
                        }),
                      username: z.string().meta({ description: 'Username' }),
                      email: z.string().meta({ description: 'Primary email address' }),
                      avatarUrl: z
                        .string()
                        .meta({ description: 'Gravatar URL for the primary email address' }),
                      isActive: z.boolean().meta({ description: 'Whether the account is active' }),
                      isSuspended: z
                        .boolean()
                        .meta({
                          description:
                            "Whether the account is suspended. Suspended users can't sign in",
                        }),
                      hasPasswordAuth: z
                        .boolean()
                        .meta({ description: 'Whether the user has a password set' }),
                      isManaged: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the account is managed, which stops the user from changing their username, password and similar details',
                        }),
                      dateJoined: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'When the account was created' }),
                      lastLogin: z.iso
                        .datetime({ offset: true })
                        .nullable()
                        .meta({ description: 'When the user last signed in, or null' }),
                      has2fa: z
                        .boolean()
                        .meta({
                          description: 'Whether the user has two-factor authentication enabled',
                        }),
                      lastActive: z.iso
                        .datetime({ offset: true })
                        .nullable()
                        .meta({ description: 'When the user was last active, or null' }),
                      isSuperuser: z
                        .boolean()
                        .meta({ description: 'Whether the user is a superuser' }),
                      isStaff: z
                        .boolean()
                        .meta({ description: 'Whether the user has staff status' }),
                      experiments: z
                        .record(z.string(), z.string())
                        .meta({ description: 'Deprecated. Always an empty object' }),
                      emails: z
                        .array(
                          z.object({
                            id: z.string().meta({ description: 'Email ID' }),
                            email: z.string().meta({ description: 'Email address' }),
                            is_verified: z
                              .boolean()
                              .meta({ description: 'Whether the email address is verified' }),
                          }),
                        )
                        .meta({
                          description:
                            'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                        }),
                    })
                    .nullable()
                    .meta({ description: 'User who ignored or resolved the issue' })
                    .exactOptional(),
                  inNextRelease: z
                    .boolean()
                    .meta({ description: 'Whether the issue is resolved in the next release' })
                    .exactOptional(),
                  inRelease: z
                    .string()
                    .meta({ description: 'Version of the release the issue is resolved in' })
                    .exactOptional(),
                  inCommit: z
                    .string()
                    .meta({ description: 'Commit the issue is resolved in' })
                    .exactOptional(),
                  pendingEvents: z
                    .int()
                    .meta({ description: 'Number of events still waiting to be reprocessed' })
                    .exactOptional(),
                  info: z
                    .object({
                      dateCreated: z
                        .string()
                        .meta({ description: 'When reprocessing started (ISO 8601)' }),
                      syncCount: z
                        .int()
                        .meta({
                          description: 'Number of events in the issue when reprocessing started',
                        }),
                      totalEvents: z
                        .int()
                        .meta({
                          description:
                            'Number of events to reprocess, at most the requested maximum',
                        }),
                    })
                    .nullable()
                    .meta({ description: 'Reprocessing progress details' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "Details of the issue's status, such as when an ignore expires or which release resolves it",
                }),
              substatus: z
                .enum([
                  'archived_until_escalating',
                  'archived_until_condition_met',
                  'archived_forever',
                  'escalating',
                  'ongoing',
                  'regressed',
                  'new',
                ])
                .nullable()
                .meta({
                  description: 'Substatus of the issue, such as ongoing, regressed or escalating',
                }),
              isPublic: z.boolean().meta({ description: 'Whether the issue is shared publicly' }),
              platform: z
                .string()
                .nullable()
                .meta({ description: "Platform of the issue's events" }),
              priority: z
                .enum(['low', 'medium', 'high'])
                .nullable()
                .meta({ description: 'Priority of the issue: high, medium or low' }),
              priorityLockedAt: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({
                  description:
                    'When the priority was last set manually, which stops automatic priority updates (ISO 8601)',
                }),
              seerFixabilityScore: z
                .number()
                .nullable()
                .meta({ description: "Seer's score for how likely the issue is to be fixable" }),
              seerAutofixLastTriggered: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({
                  description: 'When Seer Autofix was last triggered for the issue (ISO 8601)',
                }),
              seerExplorerAutofixLastTriggered: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({
                  description:
                    'When the Seer explorer agent last completed an Autofix step for the issue (ISO 8601)',
                }),
              project: z
                .object({
                  id: z
                    .string()
                    .regex(/^[0-9]+$/)
                    .meta({ description: 'ID of the project' }),
                  name: z.string().meta({ description: 'Name of the project' }),
                  slug: z
                    .string()
                    .regex(/^[-a-zA-Z0-9_]+$/)
                    .meta({ description: 'Slug of the project' }),
                  platform: z.string().nullable().meta({ description: 'Platform of the project' }),
                })
                .meta({ description: 'Project the issue belongs to' }),
              type: z
                .enum([
                  'default',
                  'error',
                  'csp',
                  'nel',
                  'hpkp',
                  'expectct',
                  'expectstaple',
                  'transaction',
                  'generic',
                  'feedback',
                ])
                .meta({ description: 'Event type of the issue, such as error or default' }),
              issueType: z
                .string()
                .meta({
                  description: 'Issue type, such as error or performance_n_plus_one_db_queries',
                }),
              issueCategory: z
                .string()
                .meta({ description: 'Issue category, such as error or performance' }),
              metadata: z
                .object({
                  title: z
                    .string()
                    .meta({ description: 'Title of default and issue platform events' })
                    .exactOptional(),
                  value: z
                    .string()
                    .meta({ description: 'Exception value, or the subtitle of an issue' })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({ description: 'Exception type of error events' })
                    .exactOptional(),
                  synthetic: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
                    })
                    .exactOptional(),
                  filename: z
                    .string()
                    .meta({ description: 'File of the frame where the error happened' })
                    .exactOptional(),
                  function: z
                    .string()
                    .meta({ description: 'Function of the frame where the error happened' })
                    .exactOptional(),
                  message: z
                    .string()
                    .meta({ description: 'Message of default, security and feedback events' })
                    .exactOptional(),
                  uri: z
                    .string()
                    .meta({ description: 'URI that a CSP report blocked' })
                    .exactOptional(),
                  directive: z
                    .string()
                    .meta({ description: 'CSP directive that was violated' })
                    .exactOptional(),
                  origin: z
                    .string()
                    .meta({ description: 'Host name of HPKP, Expect-CT and Expect-Staple reports' })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Name of the person who sent user feedback' })
                    .exactOptional(),
                  contact_email: z
                    .string()
                    .meta({ description: 'Email of the person who sent user feedback' })
                    .exactOptional(),
                  source: z
                    .string()
                    .meta({ description: 'Where user feedback came from, such as a widget' })
                    .exactOptional(),
                  in_app_frame_mix: z
                    .string()
                    .meta({
                      description:
                        'Whether the stacktrace has in-app frames, system frames or both',
                    })
                    .exactOptional(),
                  stripped_crash: z
                    .boolean()
                    .meta({
                      description:
                        'Whether a crash report was dropped because the issue already stores the most allowed',
                    })
                    .exactOptional(),
                  sdk: z
                    .object({
                      name: z.string().meta({ description: 'Name of the SDK, or unknown' }),
                      name_normalized: z
                        .string()
                        .meta({ description: 'Name of the SDK, normalized for grouping' }),
                    })
                    .meta({ description: "SDK of the issue's first event" })
                    .exactOptional(),
                  severity: z
                    .number()
                    .meta({ description: "Severity score of the issue's first event" })
                    .exactOptional(),
                  severity_reason: z
                    .string()
                    .meta({ description: 'Why the severity score is what it is' })
                    .exactOptional(),
                  initial_priority: z
                    .int()
                    .meta({ description: 'Priority the issue was created with' })
                    .exactOptional(),
                })
                .meta({ description: 'Issue metadata' }),
              numComments: z.int().meta({ description: 'Number of comments on the issue' }),
              assignedTo: z
                .object({
                  type: z
                    .enum(['user', 'team'])
                    .meta({ description: 'Whether the actor is a user or a team' }),
                  id: z.string().meta({ description: 'ID of the user or team' }),
                  name: z
                    .string()
                    .meta({ description: 'Display name of the user, or slug of the team' }),
                  email: z
                    .string()
                    .meta({ description: 'Email address of the user. Only set for users' })
                    .exactOptional(),
                })
                .nullable()
                .meta({ description: 'User or team the issue is assigned to' }),
              isBookmarked: z
                .boolean()
                .meta({ description: 'Whether the requesting user bookmarked the issue' }),
              isSubscribed: z
                .boolean()
                .meta({ description: 'Whether the requesting user is subscribed to the issue' }),
              subscriptionDetails: z
                .object({
                  disabled: z
                    .boolean()
                    .meta({
                      description:
                        'Whether the requesting user turned off notifications for the issue',
                    })
                    .exactOptional(),
                  reason: z
                    .string()
                    .meta({
                      description:
                        'Why the requesting user is subscribed: commented, assigned, bookmarked, changed_status, mentioned or unknown',
                    })
                    .exactOptional(),
                })
                .nullable()
                .meta({ description: 'Why the requesting user is subscribed to the issue' }),
              hasSeen: z
                .boolean()
                .meta({
                  description:
                    'Whether the requesting user has seen the issue since it last occurred',
                }),
              annotations: z
                .array(
                  z.object({
                    displayName: z
                      .string()
                      .meta({ description: 'Display name of the linked external issue' }),
                    url: z.string().meta({ description: 'URL of the linked external issue' }),
                  }),
                )
                .meta({ description: 'External issues linked to the issue' }),
            })
            .nullable()
            .meta({
              description:
                "Issue the feedback's event belongs to. Null when the feedback isn't linked to an issue",
            }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedback: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        name: z.string().max(128).meta({ description: "User's name." }),
        email: z.email().max(75).meta({ description: "User's email address." }),
        comments: z.string().max(4096).meta({ description: 'Comments supplied by user.' }),
        event_id: z
          .string()
          .max(32)
          .meta({
            description:
              'The event ID. This can be retrieved from the [beforeSend callback](https://docs.sentry.io/platforms/javascript/configuration/filtering/#using-beforesend).',
          }),
      }),
    )
    .output(
      z.object({
        id: z.string().meta({ description: 'ID of the feedback' }),
        eventID: z.string().meta({ description: 'ID of the event the feedback is attached to' }),
        name: z
          .string()
          .nullable()
          .meta({
            description:
              "Name of the user who submitted the feedback. Falls back to the feedback's email address, then to the event user's name",
          }),
        email: z
          .string()
          .nullable()
          .meta({
            description:
              "Email address of the user who submitted the feedback. Falls back to the event user's email address",
          }),
        comments: z.string().meta({ description: 'Comments the user submitted' }),
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the feedback was submitted (ISO 8601)' }),
        user: z
          .object({
            id: z.string().meta({ description: 'ID of the user, as sent with the event' }),
            username: z.string().nullable().meta({ description: 'Username sent with the event' }),
            email: z.string().nullable().meta({ description: 'Email address sent with the event' }),
            name: z
              .string()
              .nullable()
              .meta({
                description:
                  'Display name of the user: the name, email address or username sent with the event, whichever is set first',
              }),
            ipAddress: z
              .string()
              .nullable()
              .meta({ description: 'IP address sent with the event' }),
            avatarUrl: z
              .string()
              .nullable()
              .meta({ description: "Gravatar URL for the user's email address" }),
          })
          .nullable()
          .meta({
            description:
              "User recorded on the feedback's event. Null when the event isn't found or has no user",
          }),
        event: z
          .object({
            id: z.string().meta({ description: 'ID of the event the feedback is attached to' }),
            eventID: z
              .string()
              .meta({ description: 'ID of the event the feedback is attached to' }),
          })
          .meta({ description: 'Event the feedback is attached to' }),
        issue: z
          .object({
            isUnhandled: z
              .boolean()
              .meta({ description: 'Whether the issue includes unhandled events' })
              .exactOptional(),
            count: z
              .string()
              .meta({ description: 'Total number of events in the issue' })
              .exactOptional(),
            userCount: z
              .int()
              .meta({ description: 'Number of users affected by the issue' })
              .exactOptional(),
            firstSeen: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'When the issue was first seen (ISO 8601)' })
              .exactOptional(),
            lastSeen: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'When the issue was last seen (ISO 8601)' })
              .exactOptional(),
            derivedData: z
              .object({
                blocker: z
                  .string()
                  .meta({
                    description:
                      'Action that blocks progress on the issue: none, approve_root_cause, approve_plan, approve_code_changes or merge_pr',
                  }),
                progress: z
                  .string()
                  .meta({
                    description:
                      'How far the issue is toward resolution: identified, assigned, diagnosed, fix_proposed or fix_applied',
                  }),
                status: z
                  .string()
                  .meta({ description: 'Status of the issue from its action log: open or closed' }),
                viewCount: z.int().meta({ description: 'Number of times the issue was viewed' }),
                hasOpenFixPr: z
                  .boolean()
                  .meta({ description: 'Whether an open pull request is linked to the issue' }),
                isAssigned: z.boolean().meta({ description: 'Whether the issue has an assignee' }),
                hasRootCause: z
                  .boolean()
                  .meta({ description: 'Whether a root cause was found for the issue' }),
                lastCompletedAutofixStep: z
                  .string()
                  .meta({
                    description:
                      'Furthest Autofix step completed: none, root_cause, solution, code_changes, pr_created or pr_iteration',
                  }),
                lastProgressedAt: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: "When the issue's progress last advanced (ISO 8601)" }),
                impact: z
                  .object({
                    score: z
                      .number()
                      .nullable()
                      .meta({
                        description:
                          "Estimated per-occurrence impact on the end user's capability from 0 to 100",
                      }),
                    level: z
                      .enum(['super_low', 'low', 'moderate', 'high', 'super_high'])
                      .nullable()
                      .meta({ description: 'Impact level derived from the assessment score' }),
                    description: z
                      .string()
                      .meta({
                        description:
                          'Human-readable description of the capability affected by the issue',
                      }),
                    citations: z
                      .array(
                        z.object({
                          reference: z
                            .string()
                            .meta({
                              description:
                                'Stable identifier for the evidence supporting this claim',
                            }),
                          claim: z
                            .string()
                            .meta({
                              description:
                                'Concise explanation of what the cited evidence establishes',
                            }),
                          source: z
                            .string()
                            .meta({
                              description:
                                'The category of evidence cited, such as an event, trace, replay, or log',
                            }),
                        }),
                      )
                      .meta({
                        description: 'Evidence-backed claims supporting the impact assessment',
                      }),
                    sourceEventId: z
                      .string()
                      .meta({
                        description: 'ID of the issue event used to generate the impact assessment',
                      }),
                  })
                  .nullable()
                  .meta({
                    description:
                      "The issue's impact assessment, or null when no assessment is available",
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Additional data derived for the issue. Only included when requested with expand',
              })
              .exactOptional(),
            id: z
              .string()
              .regex(/^[0-9]+$/)
              .meta({ description: 'ID of the issue' }),
            shareId: z
              .string()
              .nullable()
              .meta({
                description:
                  "ID used in the issue's public share URL. Null when the issue isn't shared",
              }),
            shortId: z
              .string()
              .nullable()
              .meta({ description: 'Short ID of the issue, such as PROJECT-1A' }),
            title: z.string().meta({ description: 'Title of the issue' }),
            culprit: z
              .string()
              .nullable()
              .meta({ description: 'Function or module where the issue occurs' }),
            permalink: z.url().meta({ description: 'URL of the issue in Sentry' }),
            logger: z.string().nullable().meta({ description: "Logger of the issue's events" }),
            level: z
              .enum(['sample', 'debug', 'info', 'warning', 'error', 'fatal', 'unknown'])
              .meta({ description: 'Severity level of the issue' }),
            status: z
              .enum([
                'resolved',
                'ignored',
                'pending_deletion',
                'pending_merge',
                'reprocessing',
                'unresolved',
              ])
              .meta({ description: 'Issue status' }),
            statusDetails: z
              .object({
                ignoreCount: z
                  .int()
                  .nullable()
                  .meta({
                    description:
                      'Number of additional events after which the issue stops being ignored',
                  })
                  .exactOptional(),
                ignoreUntil: z.iso
                  .datetime({ offset: true })
                  .nullable()
                  .meta({ description: 'When the issue stops being ignored (ISO 8601)' })
                  .exactOptional(),
                ignoreUserCount: z
                  .int()
                  .nullable()
                  .meta({
                    description:
                      'Number of additional affected users after which the issue stops being ignored',
                  })
                  .exactOptional(),
                ignoreUserWindow: z
                  .int()
                  .nullable()
                  .meta({ description: 'Time window in minutes for ignoreUserCount' })
                  .exactOptional(),
                ignoreWindow: z
                  .int()
                  .nullable()
                  .meta({ description: 'Time window in minutes for ignoreCount' })
                  .exactOptional(),
                actor: z
                  .object({
                    identities: z
                      .array(
                        z.object({
                          id: z.string().meta({ description: 'SSO identity ID' }),
                          name: z
                            .string()
                            .meta({ description: "User's identifier at the auth provider" }),
                          organization: z
                            .object({
                              slug: z.string().meta({ description: 'Organization slug' }),
                              name: z.string().meta({ description: 'Organization name' }),
                            })
                            .meta({ description: 'Organization the auth provider belongs to' }),
                          provider: z
                            .object({
                              id: z
                                .string()
                                .meta({
                                  description: 'Auth provider key, such as google or saml2',
                                }),
                              name: z
                                .string()
                                .meta({ description: 'Display name of the auth provider' }),
                            })
                            .meta({ description: 'Auth provider of the identity' }),
                          dateVerified: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'When the identity was last verified by signing in through the auth provider',
                            }),
                          dateSynced: z.iso
                            .datetime({ offset: true })
                            .meta({
                              description:
                                'When the identity was last synced from the auth provider',
                            }),
                        }),
                      )
                      .meta({
                        description:
                          'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                      })
                      .exactOptional(),
                    avatar: z
                      .object({
                        avatarType: z
                          .enum(['letter_avatar', 'upload', 'gravatar'])
                          .meta({ description: 'Avatar type' })
                          .exactOptional(),
                        avatarUuid: z
                          .string()
                          .regex(/^[0-9a-f]{32}$/)
                          .nullable()
                          .meta({ description: 'ID of the uploaded avatar image, or null' })
                          .exactOptional(),
                        avatarUrl: z
                          .string()
                          .nullable()
                          .meta({ description: 'URL of the avatar image, or null if none is set' })
                          .exactOptional(),
                      })
                      .meta({ description: 'User avatar' })
                      .exactOptional(),
                    authenticators: z
                      .array(
                        z.object({
                          id: z.string().meta({ description: 'Authenticator ID' }),
                          type: z
                            .string()
                            .meta({
                              description: 'Authenticator type, such as totp, sms, u2f or recovery',
                            }),
                          name: z
                            .string()
                            .meta({ description: 'Display name of the authenticator type' }),
                          dateCreated: z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'When the authenticator was added' }),
                          dateUsed: z.iso
                            .datetime({ offset: true })
                            .nullable()
                            .meta({ description: 'When the authenticator was last used, or null' }),
                        }),
                      )
                      .meta({
                        description:
                          'Two-factor authenticators of the user, without backup methods such as recovery codes',
                      })
                      .exactOptional(),
                    canReset2fa: z
                      .boolean()
                      .meta({
                        description:
                          "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                      })
                      .exactOptional(),
                    id: z
                      .string()
                      .regex(/^[0-9]+$/)
                      .meta({ description: 'User ID' }),
                    name: z
                      .string()
                      .meta({
                        description:
                          "Display name: the user's name, or their email or username if no name is set",
                      }),
                    username: z.string().meta({ description: 'Username' }),
                    email: z.string().meta({ description: 'Primary email address' }),
                    avatarUrl: z
                      .string()
                      .meta({ description: 'Gravatar URL for the primary email address' }),
                    isActive: z.boolean().meta({ description: 'Whether the account is active' }),
                    isSuspended: z
                      .boolean()
                      .meta({
                        description:
                          "Whether the account is suspended. Suspended users can't sign in",
                      }),
                    hasPasswordAuth: z
                      .boolean()
                      .meta({ description: 'Whether the user has a password set' }),
                    isManaged: z
                      .boolean()
                      .meta({
                        description:
                          'Whether the account is managed, which stops the user from changing their username, password and similar details',
                      }),
                    dateJoined: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'When the account was created' }),
                    lastLogin: z.iso
                      .datetime({ offset: true })
                      .nullable()
                      .meta({ description: 'When the user last signed in, or null' }),
                    has2fa: z
                      .boolean()
                      .meta({
                        description: 'Whether the user has two-factor authentication enabled',
                      }),
                    lastActive: z.iso
                      .datetime({ offset: true })
                      .nullable()
                      .meta({ description: 'When the user was last active, or null' }),
                    isSuperuser: z
                      .boolean()
                      .meta({ description: 'Whether the user is a superuser' }),
                    isStaff: z.boolean().meta({ description: 'Whether the user has staff status' }),
                    experiments: z
                      .record(z.string(), z.string())
                      .meta({ description: 'Deprecated. Always an empty object' }),
                    emails: z
                      .array(
                        z.object({
                          id: z.string().meta({ description: 'Email ID' }),
                          email: z.string().meta({ description: 'Email address' }),
                          is_verified: z
                            .boolean()
                            .meta({ description: 'Whether the email address is verified' }),
                        }),
                      )
                      .meta({
                        description:
                          'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                      }),
                  })
                  .nullable()
                  .meta({ description: 'User who ignored or resolved the issue' })
                  .exactOptional(),
                inNextRelease: z
                  .boolean()
                  .meta({ description: 'Whether the issue is resolved in the next release' })
                  .exactOptional(),
                inRelease: z
                  .string()
                  .meta({ description: 'Version of the release the issue is resolved in' })
                  .exactOptional(),
                inCommit: z
                  .string()
                  .meta({ description: 'Commit the issue is resolved in' })
                  .exactOptional(),
                pendingEvents: z
                  .int()
                  .meta({ description: 'Number of events still waiting to be reprocessed' })
                  .exactOptional(),
                info: z
                  .object({
                    dateCreated: z
                      .string()
                      .meta({ description: 'When reprocessing started (ISO 8601)' }),
                    syncCount: z
                      .int()
                      .meta({
                        description: 'Number of events in the issue when reprocessing started',
                      }),
                    totalEvents: z
                      .int()
                      .meta({
                        description: 'Number of events to reprocess, at most the requested maximum',
                      }),
                  })
                  .nullable()
                  .meta({ description: 'Reprocessing progress details' })
                  .exactOptional(),
              })
              .meta({
                description:
                  "Details of the issue's status, such as when an ignore expires or which release resolves it",
              }),
            substatus: z
              .enum([
                'archived_until_escalating',
                'archived_until_condition_met',
                'archived_forever',
                'escalating',
                'ongoing',
                'regressed',
                'new',
              ])
              .nullable()
              .meta({
                description: 'Substatus of the issue, such as ongoing, regressed or escalating',
              }),
            isPublic: z.boolean().meta({ description: 'Whether the issue is shared publicly' }),
            platform: z.string().nullable().meta({ description: "Platform of the issue's events" }),
            priority: z
              .enum(['low', 'medium', 'high'])
              .nullable()
              .meta({ description: 'Priority of the issue: high, medium or low' }),
            priorityLockedAt: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({
                description:
                  'When the priority was last set manually, which stops automatic priority updates (ISO 8601)',
              }),
            seerFixabilityScore: z
              .number()
              .nullable()
              .meta({ description: "Seer's score for how likely the issue is to be fixable" }),
            seerAutofixLastTriggered: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({
                description: 'When Seer Autofix was last triggered for the issue (ISO 8601)',
              }),
            seerExplorerAutofixLastTriggered: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({
                description:
                  'When the Seer explorer agent last completed an Autofix step for the issue (ISO 8601)',
              }),
            project: z
              .object({
                id: z
                  .string()
                  .regex(/^[0-9]+$/)
                  .meta({ description: 'ID of the project' }),
                name: z.string().meta({ description: 'Name of the project' }),
                slug: z
                  .string()
                  .regex(/^[-a-zA-Z0-9_]+$/)
                  .meta({ description: 'Slug of the project' }),
                platform: z.string().nullable().meta({ description: 'Platform of the project' }),
              })
              .meta({ description: 'Project the issue belongs to' }),
            type: z
              .enum([
                'default',
                'error',
                'csp',
                'nel',
                'hpkp',
                'expectct',
                'expectstaple',
                'transaction',
                'generic',
                'feedback',
              ])
              .meta({ description: 'Event type of the issue, such as error or default' }),
            issueType: z
              .string()
              .meta({
                description: 'Issue type, such as error or performance_n_plus_one_db_queries',
              }),
            issueCategory: z
              .string()
              .meta({ description: 'Issue category, such as error or performance' }),
            metadata: z
              .object({
                title: z
                  .string()
                  .meta({ description: 'Title of default and issue platform events' })
                  .exactOptional(),
                value: z
                  .string()
                  .meta({ description: 'Exception value, or the subtitle of an issue' })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({ description: 'Exception type of error events' })
                  .exactOptional(),
                synthetic: z
                  .boolean()
                  .meta({
                    description:
                      'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
                  })
                  .exactOptional(),
                filename: z
                  .string()
                  .meta({ description: 'File of the frame where the error happened' })
                  .exactOptional(),
                function: z
                  .string()
                  .meta({ description: 'Function of the frame where the error happened' })
                  .exactOptional(),
                message: z
                  .string()
                  .meta({ description: 'Message of default, security and feedback events' })
                  .exactOptional(),
                uri: z
                  .string()
                  .meta({ description: 'URI that a CSP report blocked' })
                  .exactOptional(),
                directive: z
                  .string()
                  .meta({ description: 'CSP directive that was violated' })
                  .exactOptional(),
                origin: z
                  .string()
                  .meta({ description: 'Host name of HPKP, Expect-CT and Expect-Staple reports' })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'Name of the person who sent user feedback' })
                  .exactOptional(),
                contact_email: z
                  .string()
                  .meta({ description: 'Email of the person who sent user feedback' })
                  .exactOptional(),
                source: z
                  .string()
                  .meta({ description: 'Where user feedback came from, such as a widget' })
                  .exactOptional(),
                in_app_frame_mix: z
                  .string()
                  .meta({
                    description: 'Whether the stacktrace has in-app frames, system frames or both',
                  })
                  .exactOptional(),
                stripped_crash: z
                  .boolean()
                  .meta({
                    description:
                      'Whether a crash report was dropped because the issue already stores the most allowed',
                  })
                  .exactOptional(),
                sdk: z
                  .object({
                    name: z.string().meta({ description: 'Name of the SDK, or unknown' }),
                    name_normalized: z
                      .string()
                      .meta({ description: 'Name of the SDK, normalized for grouping' }),
                  })
                  .meta({ description: "SDK of the issue's first event" })
                  .exactOptional(),
                severity: z
                  .number()
                  .meta({ description: "Severity score of the issue's first event" })
                  .exactOptional(),
                severity_reason: z
                  .string()
                  .meta({ description: 'Why the severity score is what it is' })
                  .exactOptional(),
                initial_priority: z
                  .int()
                  .meta({ description: 'Priority the issue was created with' })
                  .exactOptional(),
              })
              .meta({ description: 'Issue metadata' }),
            numComments: z.int().meta({ description: 'Number of comments on the issue' }),
            assignedTo: z
              .object({
                type: z
                  .enum(['user', 'team'])
                  .meta({ description: 'Whether the actor is a user or a team' }),
                id: z.string().meta({ description: 'ID of the user or team' }),
                name: z
                  .string()
                  .meta({ description: 'Display name of the user, or slug of the team' }),
                email: z
                  .string()
                  .meta({ description: 'Email address of the user. Only set for users' })
                  .exactOptional(),
              })
              .nullable()
              .meta({ description: 'User or team the issue is assigned to' }),
            isBookmarked: z
              .boolean()
              .meta({ description: 'Whether the requesting user bookmarked the issue' }),
            isSubscribed: z
              .boolean()
              .meta({ description: 'Whether the requesting user is subscribed to the issue' }),
            subscriptionDetails: z
              .object({
                disabled: z
                  .boolean()
                  .meta({
                    description:
                      'Whether the requesting user turned off notifications for the issue',
                  })
                  .exactOptional(),
                reason: z
                  .string()
                  .meta({
                    description:
                      'Why the requesting user is subscribed: commented, assigned, bookmarked, changed_status, mentioned or unknown',
                  })
                  .exactOptional(),
              })
              .nullable()
              .meta({ description: 'Why the requesting user is subscribed to the issue' }),
            hasSeen: z
              .boolean()
              .meta({
                description:
                  'Whether the requesting user has seen the issue since it last occurred',
              }),
            annotations: z
              .array(
                z.object({
                  displayName: z
                    .string()
                    .meta({ description: 'Display name of the linked external issue' }),
                  url: z.string().meta({ description: 'URL of the linked external issue' }),
                }),
              )
              .meta({ description: 'External issues linked to the issue' }),
          })
          .nullable()
          .meta({
            description:
              "Issue the feedback's event belongs to. Null when the feedback isn't linked to an issue",
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugUsers: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        query: z.string().exactOptional(),
        cursor: z.string().min(1).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z
            .string()
            .nullable()
            .meta({
              description: 'ID of the legacy EventUser record. Null for users built from events',
            }),
          tagValue: z
            .string()
            .nullable()
            .meta({
              description:
                'Value of the user tag that matches the user, such as id:123 or email:jane@example.com',
            }),
          identifier: z
            .union([z.int(), z.string(), z.literal(null).nullable()])
            .meta({ description: 'ID the SDK sent for the user' }),
          username: z
            .string()
            .nullable()
            .meta({ description: 'Username the SDK sent for the user' }),
          email: z
            .string()
            .nullable()
            .meta({ description: 'Email address the SDK sent for the user' }),
          name: z.string().nullable().meta({ description: 'Display name of the user' }),
          ipAddress: z.string().nullable().meta({ description: 'IP address of the user' }),
          avatarUrl: z.string().meta({ description: "Gravatar URL of the user's email address" }),
          hash: z
            .string()
            .nullable()
            .meta({
              description:
                'MD5 hash of the first set user attribute: id, username, email or IP address',
            }),
          dateCreated: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: 'Legacy field, always null' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugTagsKeyValues: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        key: z.string(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          name: z
            .string()
            .meta({
              description:
                'The display label of the tag value. For the `sentry:user` tag, the `id:`, `email:`, `username:` or `ip:` prefix is removed.',
            }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugHooks: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          dateCreated: z
            .string()
            .meta({ description: 'When the service hook was created (ISO 8601).' }),
          events: z
            .array(z.string())
            .meta({
              description:
                'The events the service hook is subscribed to, such as `event.alert` and `event.created`.',
            }),
          id: z.string().meta({ description: 'The ID of the service hook.' }),
          secret: z
            .string()
            .meta({
              description:
                'The secret used to sign the requests that Sentry sends to the hook URL.',
            }),
          status: z
            .string()
            .meta({
              description: 'The status of the service hook, such as `active` or `disabled`.',
            }),
          url: z.string().meta({ description: 'The URL that receives the service hook requests.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugHooks: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        url: z.string().meta({ description: 'The URL for the webhook.' }),
        events: z.array(z.string()).meta({ description: 'The events to subscribe to.' }),
      }),
    )
    .output(
      z.object({
        dateCreated: z
          .string()
          .meta({ description: 'When the service hook was created (ISO 8601).' }),
        events: z
          .array(z.string())
          .meta({
            description:
              'The events the service hook is subscribed to, such as `event.alert` and `event.created`.',
          }),
        id: z.string().meta({ description: 'The ID of the service hook.' }),
        secret: z
          .string()
          .meta({
            description: 'The secret used to sign the requests that Sentry sends to the hook URL.',
          }),
        status: z
          .string()
          .meta({ description: 'The status of the service hook, such as `active` or `disabled`.' }),
        url: z.string().meta({ description: 'The URL that receives the service hook requests.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        hook_id: z.string(),
      }),
    )
    .output(
      z.object({
        dateCreated: z
          .string()
          .meta({ description: 'When the service hook was created (ISO 8601).' }),
        events: z
          .array(z.string())
          .meta({
            description:
              'The events the service hook is subscribed to, such as `event.alert` and `event.created`.',
          }),
        id: z.string().meta({ description: 'The ID of the service hook.' }),
        secret: z
          .string()
          .meta({
            description: 'The secret used to sign the requests that Sentry sends to the hook URL.',
          }),
        status: z
          .string()
          .meta({ description: 'The status of the service hook, such as `active` or `disabled`.' }),
        url: z.string().meta({ description: 'The URL that receives the service hook requests.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        hook_id: z.string(),
        url: z.string().meta({ description: 'The URL for the webhook.' }),
        events: z.array(z.string()).meta({ description: 'The events to subscribe to.' }),
      }),
    )
    .output(
      z.object({
        dateCreated: z
          .string()
          .meta({ description: 'When the service hook was created (ISO 8601).' }),
        events: z
          .array(z.string())
          .meta({
            description:
              'The events the service hook is subscribed to, such as `event.alert` and `event.created`.',
          }),
        id: z.string().meta({ description: 'The ID of the service hook.' }),
        secret: z
          .string()
          .meta({
            description: 'The secret used to sign the requests that Sentry sends to the hook URL.',
          }),
        status: z
          .string()
          .meta({ description: 'The status of the service hook, such as `active` or `disabled`.' }),
        url: z.string().meta({ description: 'The URL that receives the service hook requests.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        hook_id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugIssues: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        statsPeriod: z.string().exactOptional(),
        shortIdLookup: z.enum(['1', '0']).exactOptional(),
        query: z.string().exactOptional(),
        hashes: z.string().exactOptional(),
        sort: z
          .enum(['date', 'new', 'trends', 'freq', 'user', 'recommended'])
          .default('date')
          .exactOptional(),
        limit: z.int().default(100).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          annotations: z
            .array(z.string())
            .meta({ description: 'Annotations on the issue, such as links to external issues.' }),
          assignedTo: z
            .object({
              type: z
                .enum(['user', 'team'])
                .meta({ description: 'Whether the assignee is a user or a team.' }),
              id: z.string().meta({ description: 'The ID of the user or team.' }),
              name: z
                .string()
                .meta({ description: 'The display name of the user, or the slug of the team.' }),
              email: z
                .string()
                .meta({ description: 'The email address of the user. Only set for users.' })
                .exactOptional(),
            })
            .nullable()
            .meta({
              description:
                'The user or team the issue is assigned to. Null when the issue is unassigned.',
            }),
          count: z.string().meta({ description: 'The total number of events in the issue.' }),
          culprit: z
            .string()
            .meta({ description: 'The function or module where the issue occurs.' }),
          firstSeen: z.string().meta({ description: 'When the issue was first seen (ISO 8601).' }),
          hasSeen: z
            .boolean()
            .meta({
              description: 'Whether the requesting user has seen the issue since it last occurred.',
            }),
          id: z.string().meta({ description: 'The ID of the issue.' }),
          isBookmarked: z
            .boolean()
            .meta({ description: 'Whether the requesting user bookmarked the issue.' }),
          isPublic: z.boolean().meta({ description: 'Whether the issue is shared publicly.' }),
          isSubscribed: z
            .boolean()
            .meta({ description: 'Whether the requesting user is subscribed to the issue.' }),
          lastSeen: z.string().meta({ description: 'When the issue was last seen (ISO 8601).' }),
          level: z
            .string()
            .meta({
              description: 'The severity level of the issue, such as `error` or `warning`.',
            }),
          logger: z.string().nullable().meta({ description: "The logger of the issue's events." }),
          metadata: z
            .xor([
              z.object({
                filename: z.string().meta({ description: 'The file where the error was raised.' }),
                type: z.string().meta({ description: 'The type of the error.' }),
                value: z.string().meta({ description: 'The error message.' }),
              }),
              z.object({ title: z.string().meta({ description: 'The title of the issue.' }) }),
            ])
            .meta({ description: 'Metadata of the issue. Its keys depend on the issue type.' }),
          numComments: z.int().meta({ description: 'The number of comments on the issue.' }),
          permalink: z.string().meta({ description: 'The URL of the issue in Sentry.' }),
          project: z
            .object({
              id: z.string().meta({ description: 'The ID of the project.' }).exactOptional(),
              name: z.string().meta({ description: 'The name of the project.' }).exactOptional(),
              slug: z.string().meta({ description: 'The slug of the project.' }).exactOptional(),
            })
            .meta({ description: 'The project the issue belongs to.' }),
          shareId: z
            .string()
            .nullable()
            .meta({
              description:
                "The ID used in the issue's public share URL. Null when the issue isn't shared.",
            }),
          shortId: z
            .string()
            .meta({ description: 'The short ID of the issue, such as `PROJECT-1A`.' }),
          stats: z
            .object({
              '24h': z
                .array(z.array(z.number()))
                .meta({
                  description:
                    'Hourly event counts for the last 24 hours, as [timestamp, count] pairs.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Event counts for the issue over time.' }),
          status: z
            .enum(['resolved', 'unresolved', 'ignored'])
            .meta({ description: 'The status of the issue.' }),
          statusDetails: z
            .object({
              ignoreCount: z
                .int()
                .nullable()
                .meta({
                  description:
                    'Number of additional events after which the issue stops being ignored.',
                })
                .exactOptional(),
              ignoreUntil: z.iso
                .datetime({ offset: true })
                .nullable()
                .meta({ description: 'When the issue stops being ignored.' })
                .exactOptional(),
              ignoreUserCount: z
                .int()
                .nullable()
                .meta({
                  description:
                    'Number of additional affected users after which the issue stops being ignored.',
                })
                .exactOptional(),
              ignoreUserWindow: z
                .int()
                .nullable()
                .meta({ description: 'Time window in minutes for ignoreUserCount.' })
                .exactOptional(),
              ignoreWindow: z
                .int()
                .nullable()
                .meta({ description: 'Time window in minutes for ignoreCount.' })
                .exactOptional(),
              actor: z
                .object({
                  id: z.string().meta({ description: 'ID of the user.' }).exactOptional(),
                  name: z.string().meta({ description: 'Name of the user.' }).exactOptional(),
                  username: z
                    .string()
                    .meta({ description: 'Username of the user.' })
                    .exactOptional(),
                  email: z
                    .string()
                    .meta({ description: 'Email address of the user.' })
                    .exactOptional(),
                })
                .nullable()
                .meta({ description: 'User who ignored or resolved the issue.' })
                .exactOptional(),
              inNextRelease: z
                .boolean()
                .meta({ description: 'Whether the issue is resolved in the next release.' })
                .exactOptional(),
              inRelease: z
                .string()
                .meta({ description: 'Version of the release the issue is resolved in.' })
                .exactOptional(),
              inCommit: z
                .string()
                .meta({ description: 'Commit the issue is resolved in.' })
                .exactOptional(),
              pendingEvents: z
                .int()
                .meta({ description: 'Number of events still waiting to be reprocessed.' })
                .exactOptional(),
              info: z
                .object({
                  dateCreated: z
                    .string()
                    .meta({ description: 'When reprocessing started (ISO 8601).' }),
                  syncCount: z
                    .int()
                    .meta({
                      description: 'Number of events in the issue when reprocessing started.',
                    }),
                  totalEvents: z
                    .int()
                    .meta({
                      description: 'Number of events to reprocess, at most the requested maximum.',
                    }),
                })
                .nullable()
                .meta({ description: 'Reprocessing progress details.' })
                .exactOptional(),
            })
            .meta({
              description:
                "Details of the issue's status, such as when an ignore expires or which release resolves it. Empty when the status has no details.",
            }),
          subscriptionDetails: z
            .object({
              disabled: z
                .boolean()
                .meta({
                  description:
                    'Whether the requesting user turned off notifications for the issue.',
                })
                .exactOptional(),
              reason: z
                .string()
                .meta({
                  description:
                    'Why the requesting user is subscribed, such as `commented`, `assigned`, `bookmarked`, `changed_status`, `mentioned` or `unknown`.',
                })
                .exactOptional(),
            })
            .nullable()
            .meta({
              description:
                "Why the requesting user is subscribed to the issue. Null when there's no subscription.",
            }),
          title: z.string().meta({ description: 'The title of the issue.' }),
          type: z
            .string()
            .meta({ description: 'The event type of the issue, such as `error` or `default`.' }),
          userCount: z.int().meta({ description: 'The number of users affected by the issue.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugIssues: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        id: z.int().exactOptional(),
        query: z.string().exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'The new status for the issues. Valid values are `"resolved"`, `"resolvedInNextRelease"`, `"unresolved"`, and `"ignored"`.',
          })
          .exactOptional(),
        statusDetails: z
          .object({
            inRelease: z.string().exactOptional(),
            inNextRelease: z.boolean().exactOptional(),
            inCommit: z.string().exactOptional(),
            ignoreDuration: z.int().exactOptional(),
            ignoreCount: z.int().exactOptional(),
            ignoreWindow: z.int().exactOptional(),
            ignoreUserCount: z.int().exactOptional(),
            ignoreUserWindow: z.int().exactOptional(),
          })
          .meta({
            description:
              'Additional details about the resolution. Valid values are `"inRelease"`, `"inNextRelease"`, `"inCommit"`, `"ignoreDuration"`, `"ignoreCount"`, `"ignoreWindow"`, `"ignoreUserCount"`, and `"ignoreUserWindow"`.',
          })
          .exactOptional(),
        ignoreDuration: z
          .int()
          .meta({ description: 'The number of minutes to ignore this issue.' })
          .exactOptional(),
        isPublic: z
          .boolean()
          .meta({ description: 'Sets the issue to public or private.' })
          .exactOptional(),
        merge: z
          .boolean()
          .meta({ description: 'Allows to merge or unmerge different issues.' })
          .exactOptional(),
        assignedTo: z
          .string()
          .meta({
            description:
              'The actor ID (or username) of the user or team that should be assigned to this issue.',
          })
          .exactOptional(),
        hasSeen: z
          .boolean()
          .meta({
            description:
              'In case this API call is invoked with a user context this allows changing of the flag that indicates if the user has seen the event.',
          })
          .exactOptional(),
        isBookmarked: z
          .boolean()
          .meta({
            description:
              'In case this API call is invoked with a user context this allows changing of the bookmark flag.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        isPublic: z.boolean().meta({ description: 'Whether the issues are shared publicly.' }),
        status: z
          .enum(['resolved', 'unresolved', 'ignored'])
          .meta({ description: 'The new status of the issues.' }),
        statusDetails: z
          .object({
            ignoreCount: z
              .int()
              .nullable()
              .meta({
                description:
                  'Number of additional events after which the issues stop being ignored.',
              })
              .exactOptional(),
            ignoreUntil: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'When the issues stop being ignored.' })
              .exactOptional(),
            ignoreUserCount: z
              .int()
              .nullable()
              .meta({
                description:
                  'Number of additional affected users after which the issues stop being ignored.',
              })
              .exactOptional(),
            ignoreUserWindow: z
              .int()
              .nullable()
              .meta({ description: 'Time window in minutes for ignoreUserCount.' })
              .exactOptional(),
            ignoreWindow: z
              .int()
              .nullable()
              .meta({ description: 'Time window in minutes for ignoreCount.' })
              .exactOptional(),
            ignoreUntilEscalating: z
              .boolean()
              .meta({ description: 'Whether the issues stay ignored until they escalate.' })
              .exactOptional(),
            actor: z
              .object({
                id: z.string().meta({ description: 'ID of the user.' }).exactOptional(),
                name: z.string().meta({ description: 'Name of the user.' }).exactOptional(),
                username: z.string().meta({ description: 'Username of the user.' }).exactOptional(),
                email: z
                  .string()
                  .meta({ description: 'Email address of the user.' })
                  .exactOptional(),
              })
              .nullable()
              .meta({ description: 'User who ignored or resolved the issues.' })
              .exactOptional(),
            inNextRelease: z
              .boolean()
              .meta({ description: 'Whether the issues are resolved in the next release.' })
              .exactOptional(),
            inRelease: z
              .string()
              .meta({ description: 'Version of the release the issues are resolved in.' })
              .exactOptional(),
            inCommit: z
              .object({
                id: z.string().meta({ description: 'Commit SHA.' }).exactOptional(),
                message: z
                  .string()
                  .nullable()
                  .meta({ description: 'Commit message.' })
                  .exactOptional(),
                dateCreated: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'When the commit was made.' })
                  .exactOptional(),
              })
              .meta({ description: 'Commit the issues are resolved in.' })
              .exactOptional(),
          })
          .meta({
            description:
              'Details of the new status, such as the release that resolves the issues or when an ignore expires. Empty when the new status has no details.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugIssues: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        project_id_or_slug: z.string(),
        id: z.int().exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
