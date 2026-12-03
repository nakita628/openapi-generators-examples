import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjectsOrganizationIdOrSlugProjectIdOrSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stats: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.Array(Schema.Number.check(Schema.isInt()))),
              Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
            ]).annotate({
              description:
                'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
            }),
          ),
          transactionStats: Schema.optionalKey(
            Schema.Array(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
              description:
                'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
            }),
          ),
          sessionStats: Schema.optionalKey(
            Schema.Struct({
              currentCrashFreeRate: Schema.NullOr(Schema.Number).annotate({
                description:
                  "Crash-free rate in the current period, as a percentage. Null when there's no session data",
              }),
              previousCrashFreeRate: Schema.NullOr(Schema.Number).annotate({
                description:
                  "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
              }),
              hasHealthData: Schema.Boolean.annotate({
                description: 'Whether the project has release health (session) data',
              }),
            }).annotate({
              description:
                'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
            }),
          ),
          id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
            description: 'ID of the project',
          }),
          slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
            description: 'Slug of the project',
          }),
          name: Schema.String.annotate({ description: 'Name of the project' }),
          platform: Schema.NullOr(Schema.String).annotate({
            description: 'Platform of the project',
          }),
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the project was created (ISO 8601)' }),
          isBookmarked: Schema.Boolean.annotate({
            description: 'Whether the requesting user bookmarked the project',
          }),
          isMember: Schema.Boolean.annotate({
            description:
              'Whether the requesting user is a member of a team with access to the project',
          }),
          features: Schema.Array(Schema.String).annotate({
            description: 'Features enabled for the project',
          }),
          firstEvent: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({ description: 'When the project received its first event (ISO 8601)' }),
          firstTransactionEvent: Schema.Boolean.annotate({
            description: 'Whether the project has sent transactions',
          }),
          access: Schema.Array(Schema.String).annotate({
            description:
              'Scopes the requesting user has on the project through team membership and organization role',
          }),
          hasAccess: Schema.Boolean.annotate({
            description: 'Whether the requesting user has access to the project',
          }),
          hasFeedbacks: Schema.Boolean.annotate({
            description: 'Whether the project has sent user feedback',
          }),
          hasFlags: Schema.Boolean.annotate({
            description: 'Whether the project has sent feature flags',
          }),
          hasMinifiedStackTrace: Schema.Boolean.annotate({
            description: 'Whether the project has sent an event with a minified stack trace',
          }),
          hasMonitors: Schema.Boolean.annotate({
            description: 'Whether the project has cron monitors',
          }),
          hasNewFeedbacks: Schema.Boolean.annotate({
            description: 'Whether the project has sent user feedback from the user feedback widget',
          }),
          hasProfiles: Schema.Boolean.annotate({
            description: 'Whether the project has sent profiles',
          }),
          hasReplays: Schema.Boolean.annotate({
            description: 'Whether the project has sent replays',
          }),
          hasSessions: Schema.Boolean.annotate({
            description: 'Whether the project has sent sessions',
          }),
          hasInsightsHttp: Schema.Boolean.annotate({
            description: 'Whether the project has sent HTTP request spans used by Insights',
          }),
          hasInsightsDb: Schema.Boolean.annotate({
            description: 'Whether the project has sent database spans used by Insights',
          }),
          hasInsightsAssets: Schema.Boolean.annotate({
            description: 'Whether the project has sent asset spans used by Insights',
          }),
          hasInsightsAppStart: Schema.Boolean.annotate({
            description: 'Whether the project has sent app start spans used by Insights',
          }),
          hasInsightsScreenLoad: Schema.Boolean.annotate({
            description: 'Whether the project has sent screen load spans used by Insights',
          }),
          hasInsightsVitals: Schema.Boolean.annotate({
            description: 'Whether the project has sent web vitals spans used by Insights',
          }),
          hasInsightsCaches: Schema.Boolean.annotate({
            description: 'Whether the project has sent cache spans used by Insights',
          }),
          hasInsightsQueues: Schema.Boolean.annotate({
            description: 'Whether the project has sent queue spans used by Insights',
          }),
          hasInsightsAgentMonitoring: Schema.Boolean.annotate({
            description: 'Whether the project has sent AI agent spans used by Insights',
          }),
          hasInsightsMCP: Schema.Boolean.annotate({
            description: 'Whether the project has sent MCP spans used by Insights',
          }),
          hasLogs: Schema.Boolean.annotate({
            description: 'Whether the project has sent logs. Always true outside sentry.io',
          }),
          hasTraceMetrics: Schema.Boolean.annotate({
            description:
              'Whether the project has sent trace metrics. Always true outside sentry.io',
          }),
          isInternal: Schema.Boolean.annotate({
            description: "Whether this is the Sentry install's own internal project",
          }),
          isPublic: Schema.Boolean.annotate({ description: 'Whether the project is public' }),
          avatar: Schema.Struct({
            avatarType: Schema.optionalKey(
              Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate({
                description: 'Avatar type',
              }),
            ),
            avatarUuid: Schema.optionalKey(
              Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/))).annotate({
                description: 'ID of the uploaded avatar image, or null',
              }),
            ),
            avatarUrl: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'URL of the avatar image, or null if none is set',
              }),
            ),
          }).annotate({ description: 'Avatar of the project. Always a letter avatar' }),
          color: Schema.String.annotate({
            description:
              'Hex color code for the project, derived from its slug unless set explicitly',
          }),
          status: Schema.String.annotate({
            description: 'Status of the project: active, deleted, or unknown',
          }),
          team: Schema.optionalKey(
            Schema.Struct({
              id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                description: 'ID of the team',
              }),
              name: Schema.String.annotate({ description: 'Name of the team' }),
              slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
                description: 'Slug of the team',
              }),
            }).annotate({
              description: 'First team with access to the project; use teams instead',
            }),
          ),
          teams: Schema.Array(
            Schema.Struct({
              id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                description: 'ID of the team',
              }),
              name: Schema.String.annotate({ description: 'Name of the team' }),
              slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
                description: 'Slug of the team',
              }),
            }),
          ).annotate({ description: 'Teams with access to the project' }),
          latestRelease: Schema.NullOr(
            Schema.Struct({
              version: Schema.String.annotate({ description: 'Version of the release' }),
            }),
          ).annotate({ description: 'Latest release of the project' }),
          options: Schema.Record(Schema.String, Schema.Unknown).annotate({
            description:
              'Additional project settings keyed by option name, such as inbound filters and preprod settings',
          }),
          digestsMinDelay: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Minimum time in seconds to wait before sending an issue digest email',
          }),
          digestsMaxDelay: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Maximum time in seconds to wait before sending an issue digest email',
          }),
          subjectPrefix: Schema.String.annotate({
            description: 'Custom prefix for emails from this project',
          }),
          allowedDomains: Schema.Array(Schema.String).annotate({
            description: 'Origins permitted to send events to this project. `*` allows any',
          }),
          resolveAge: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "Hours after which an issue that hasn't been seen is automatically resolved. 0 disables auto-resolve",
          }),
          dataScrubber: Schema.Boolean.annotate({
            description:
              'Whether known sensitive values are removed from events before they are stored',
          }),
          dataScrubberDefaults: Schema.Boolean.annotate({
            description: "Whether Sentry's built-in list of sensitive field names is also scrubbed",
          }),
          safeFields: Schema.Array(Schema.String).annotate({
            description: 'Field names exempt from scrubbing',
          }),
          storeCrashReports: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'Number of native crash report files stored per issue. -1 means unlimited, 0 stores none, and null inherits the organization setting',
          }),
          sensitiveFields: Schema.Array(Schema.String).annotate({
            description: 'Additional field names scrubbed from events, beyond the defaults',
          }),
          subjectTemplate: Schema.String.annotate({
            description: 'Email subject used for individual alerts, excluding the prefix',
          }),
          securityToken: Schema.String.annotate({
            description:
              'Token sent with security reports (CSP, Expect-CT, HPKP) so Sentry can verify their origin',
          }),
          securityTokenHeader: Schema.NullOr(Schema.String).annotate({
            description:
              'Name of the header carrying the security token on inbound security reports',
          }),
          verifySSL: Schema.Boolean.annotate({
            description:
              'Whether SSL certificates are verified when delivering outbound webhooks and service hooks',
          }),
          scrubIPAddresses: Schema.Boolean.annotate({
            description: 'Whether client IP addresses are discarded rather than stored on events',
          }),
          scrapeJavaScript: Schema.Boolean.annotate({
            description: 'Whether Sentry may fetch source files and source maps from your servers',
          }),
          enableAutoReleaseCreation: Schema.Boolean.annotate({
            description: 'Whether releases are created automatically from ingested events',
          }),
          highlightTags: Schema.Array(Schema.String).annotate({
            description: "Tag keys highlighted on the project's issues",
          }),
          highlightContext: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
            description:
              "Context keys highlighted on the project's issues, as a mapping of context types to lists of keys",
          }),
          highlightPreset: Schema.Struct({
            tags: Schema.Array(Schema.String).annotate({
              description: 'Tag keys to highlight by default',
            }),
            context: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
              description: 'Context keys to highlight by default, by context name',
            }),
          }).annotate({
            description: "Default highlighted tags and context for the project's platform",
          }),
          groupingConfig: Schema.String.annotate({
            description: 'Identifier of the grouping algorithm used to assign events to issues',
          }),
          derivedGroupingEnhancements: Schema.String.annotate({
            description:
              "Stack trace rules that Sentry derives from the project's code mappings, as a newline-delimited config string",
          }),
          groupingEnhancements: Schema.String.annotate({
            description:
              'Grouping enhancement rules, as a newline-delimited config string, adjusting which stack frames contribute to an issue',
          }),
          secondaryGroupingExpiry: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Unix timestamp after which the secondary grouping algorithm stops running',
          }),
          secondaryGroupingConfig: Schema.NullOr(Schema.String).annotate({
            description:
              'Grouping algorithm run alongside the primary one during a grouping migration',
          }),
          fingerprintingRules: Schema.String.annotate({
            description:
              'Fingerprinting rules, as a newline-delimited config string, controlling how events are grouped into issues',
          }),
          organization: Schema.Struct({
            features: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Features enabled for the organization',
              }),
            ),
            extraOptions: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.Unknown)).annotate({
                description: 'Server-wide options that the Sentry UI reads',
              }),
            ),
            access: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Scopes the requesting user has in the organization',
              }),
            ),
            onboardingTasks: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  task: Schema.NullOr(Schema.String).annotate({
                    description: 'Onboarding task key, such as create_project',
                  }),
                  status: Schema.String.annotate({
                    description: 'Task status: complete or skipped',
                  }),
                  completionSeen: Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({
                    description: "When the task's completion was marked as seen, or null",
                  }),
                  dateCompleted: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'When the task was completed or skipped' }),
                  data: Schema.Struct({
                    invited_member_id: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'ID of the member whose invite completed the invite_member task',
                      }),
                    ),
                    platform: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Platform of the first event, for the first_event task',
                      }),
                    ),
                    plugin: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Slug of the plugin enabled for the task',
                      }),
                    ),
                    providers: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Integration providers installed for the integrations task',
                      }),
                    ),
                  }).annotate({
                    description:
                      "Data recorded for the task. Most tasks record none, so it's often empty",
                  }),
                }),
              ).annotate({
                description: 'Onboarding tasks the organization has completed or skipped',
              }),
            ),
            id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
              description: 'Organization ID',
            }),
            slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
              description: 'Organization slug',
            }),
            status: Schema.Struct({
              id: Schema.String.annotate({
                description:
                  'Status ID: active, pending_deletion, deletion_in_progress or relocation_pending_approval',
              }),
              name: Schema.String.annotate({
                description: 'Status label, such as active or pending deletion',
              }),
            }).annotate({ description: 'Organization status' }),
            name: Schema.String.annotate({
              description: 'Organization name, or its slug when it has no name',
            }),
            dateCreated: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the organization was created (ISO 8601)' }),
            isEarlyAdopter: Schema.Boolean.annotate({
              description: 'Whether the organization is an early adopter',
            }),
            require2FA: Schema.Boolean.annotate({
              description: 'Whether members must use two-factor authentication',
            }),
            avatar: Schema.Struct({
              avatarType: Schema.optionalKey(
                Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate({
                  description: 'Avatar type',
                }),
              ),
              avatarUuid: Schema.optionalKey(
                Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/))).annotate({
                  description: 'ID of the uploaded avatar image, or null',
                }),
              ),
              avatarUrl: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'URL of the avatar image, or null if none is set',
                }),
              ),
            }).annotate({ description: 'Organization avatar' }),
            links: Schema.Struct({
              organizationUrl: Schema.String.annotate({
                description: 'Base URL of the organization',
              }),
              regionUrl: Schema.String.annotate({
                description: "Base URL of the API for the organization's region",
              }),
            }).annotate({ description: 'Organization and region URLs' }),
            hasAuthProvider: Schema.Boolean.annotate({
              description: 'Whether SSO is configured for the organization',
            }),
            allowMemberInvite: Schema.Boolean.annotate({
              description: 'Whether members can invite other members',
            }),
            allowMemberProjectCreation: Schema.Boolean.annotate({
              description: 'Whether members can create projects',
            }),
            allowSuperuserAccess: Schema.Boolean.annotate({
              description: 'Whether Sentry superusers can access the organization',
            }),
          }).annotate({ description: 'Organization that owns the project' }),
          platforms: Schema.Array(Schema.String).annotate({
            description: "Platforms seen in the project's events",
          }),
          processingIssues: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Always 0',
          }),
          defaultEnvironment: Schema.NullOr(Schema.String).annotate({
            description: 'Environment selected by default when viewing this project',
          }),
          relayPiiConfig: Schema.NullOr(Schema.String).annotate({
            description:
              'Advanced data scrubbing rules, as a JSON string, applied before events are stored',
          }),
          builtinSymbolSources: Schema.Array(Schema.String).annotate({
            description:
              'Identifiers of Sentry-hosted symbol sources used when symbolicating events',
          }),
          enableNativeSourceServerMapping: Schema.Boolean.annotate({
            description:
              'Whether source server (srcsrv) information from native debug files is applied to symbolicated frames',
          }),
          dynamicSamplingBiases: Schema.NullOr(
            Schema.Array(
              Schema.Record(Schema.String, Schema.Union([Schema.String, Schema.Boolean])),
            ),
          ).annotate({
            description:
              'Per-bias toggles adjusting which transactions dynamic sampling favors retaining',
          }),
          symbolSources: Schema.String.annotate({
            description: 'Custom symbol sources as a JSON string, with secrets redacted',
          }),
          isDynamicallySampled: Schema.Boolean.annotate({
            description:
              "Whether dynamic sampling retains less than 100% of the project's transactions",
          }),
          tempestFetchScreenshots: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether screenshots attached to console crash reports are fetched. Only included when the organization has Tempest access',
            }),
          ),
          autofixAutomationTuning: Schema.optionalKey(
            Schema.String.annotate({
              description: 'How aggressively Seer runs Autofix on new issues',
            }),
          ),
          seerScannerAutomation: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether Seer scans new issues automatically' }),
          ),
          seerNightshiftTweaks: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Experimental Seer settings with no stable shape',
            }),
          ),
          scmSourceContextEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether source context is fetched on demand from SCM integrations for stack traces',
            }),
          ),
          debugFilesRole: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Role required to download debug information files, ProGuard mappings and source maps. Null inherits the organization setting',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          digestsMinDelay: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(60),
            Schema.isLessThanOrEqualTo(3600),
          ).annotate({
            description: 'Minimum time in seconds to wait before sending an issue digest email.',
          }),
          digestsMaxDelay: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(60),
            Schema.isLessThanOrEqualTo(3600),
          ).annotate({
            description: 'Maximum time in seconds to wait before sending an issue digest email.',
          }),
          securityToken: Schema.String.check(
            Schema.isPattern(/^[-a-zA-Z0-9+\/=\s]+$/),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description:
              'Token sent with security reports (CSP, Expect-CT, HPKP) so Sentry can verify their origin.',
          }),
          securityTokenHeader: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9_\-]+$/),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({
            description:
              'Name of the header carrying the security token on inbound security reports.',
          }),
          isBookmarked: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enables starring the project within the projects tab. Can be updated with **`project:read`** permission.',
            }),
          ),
          autofixAutomationTuning: Schema.optionalKey(
            Schema.Literals(['off', 'super_low', 'low', 'medium', 'high', 'always']).annotate({
              description:
                'How aggressively Seer runs Autofix on new issues. Can be updated with **`project:read`** permission.\n\n* `off`\n* `super_low`\n* `low`\n* `medium`\n* `high`\n* `always`',
            }),
          ),
          seerScannerAutomation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Let Seer scan new issues automatically. Can be updated with **`project:read`** permission.',
            }),
          ),
          preprodSizeStatusChecksEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable preprod size status checks. Can be updated with **`project:read`** permission.',
            }),
          ),
          preprodSizeStatusChecksRules: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                'Rules controlling when preprod size status checks fail. Can be updated with **`project:read`** permission.',
            }),
          ),
          preprodSizePrCommentsEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable preprod size PR comments. Can be updated with **`project:read`** permission.',
            }),
          ),
          preprodSizePrCommentsRules: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                'Rules controlling which preprod size changes are posted as PR comments. Can be updated with **`project:read`** permission.',
            }),
          ),
          preprodSnapshotStatusChecksEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable preprod snapshot status checks.' }),
          ),
          preprodSnapshotStatusChecksFailOnAdded: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Fail the preprod snapshot status check when snapshots are added.',
            }),
          ),
          preprodSnapshotStatusChecksFailOnRemoved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Fail the preprod snapshot status check when snapshots are removed.',
            }),
          ),
          preprodSnapshotStatusChecksFailOnChanged: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Fail the preprod snapshot status check when snapshots change.',
            }),
          ),
          preprodSnapshotStatusChecksFailOnRenamed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Fail the preprod snapshot status check when snapshots are renamed.',
            }),
          ),
          preprodSizeEnabledByCustomer: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Enable preprod size analysis. Can be updated with **`project:read`** permission.',
            }),
          ),
          preprodDistributionEnabledByCustomer: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Enable preprod build distribution. Can be updated with **`project:read`** permission.',
            }),
          ),
          preprodDistributionPrCommentsEnabledByCustomer: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Post preprod distribution updates as PR comments. Can be updated with **`project:read`** permission.',
            }),
          ),
          preprodSnapshotPrCommentsEnabled: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Post preprod snapshot changes as PR comments.',
            }),
          ),
          preprodSnapshotPrCommentsPostOnAdded: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Include added snapshots in preprod snapshot PR comments.',
            }),
          ),
          preprodSnapshotPrCommentsPostOnRemoved: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Include removed snapshots in preprod snapshot PR comments.',
            }),
          ),
          preprodSnapshotPrCommentsPostOnChanged: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Include changed snapshots in preprod snapshot PR comments.',
            }),
          ),
          preprodSnapshotPrCommentsPostOnRenamed: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Include renamed snapshots in preprod snapshot PR comments.',
            }),
          ),
          preprodSizeEnabledQuery: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Query selecting which preprod builds are size-analyzed. Can be updated with **`project:read`** permission.',
            }),
          ),
          preprodDistributionEnabledQuery: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Query selecting which preprod builds are distributed. Can be updated with **`project:read`** permission.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'The name for the project' }),
          ),
          slug: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?![0-9]+$)[a-z0-9_\-]+$/),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description: 'Uniquely identifies a project and is used for the interface.',
            }),
          ),
          platform: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The platform for the project' }),
          ),
          subjectPrefix: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({ description: 'Custom prefix for emails from this project.' }),
          ),
          subjectTemplate: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                'The email subject to use (excluding the prefix) for individual alerts. Here are the list of variables you can use:\n- `$title`\n- `$shortID`\n- `$projectID`\n- `$orgID`\n- `${tag:key}` - such as `${tag:environment}` or `${tag:release}`.',
            }),
          ),
          resolveAge: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "Automatically resolve an issue if it hasn't been seen for this many hours. Set to `0` to disable auto-resolve.",
            }),
          ),
          highlightContext: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                "A JSON mapping of context types to lists of strings for their keys.\nE.g. `{'user': ['id', 'email']}`",
            }),
          ),
          highlightTags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "A list of strings with tag keys to highlight on this project's issues.\nE.g. `['release', 'environment']`",
            }),
          ),
          verifySSL: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Verify SSL certificates when delivering outbound webhooks and service hooks.',
            }),
          ),
          defaultEnvironment: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Environment selected by default when viewing this project.',
            }),
          ),
          dataScrubber: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Remove known sensitive values from events before storing them.',
            }),
          ),
          dataScrubberDefaults: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Also scrub Sentry's built-in list of sensitive field names.",
            }),
          ),
          sensitiveFields: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Additional field names to scrub from events, beyond the defaults.',
            }),
          ),
          safeFields: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Field names to exempt from scrubbing, including the built-in defaults.',
            }),
          ),
          storeCrashReports: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-1),
                Schema.isLessThanOrEqualTo(100),
              ),
            ).annotate({
              description:
                'Number of native crash report files to store per issue. Use `-1` for unlimited or `0` to store none.',
            }),
          ),
          relayPiiConfig: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Advanced data scrubbing rules, as a JSON string, applied before events are stored.',
            }),
          ),
          builtinSymbolSources: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Identifiers of Sentry-hosted symbol sources to use when symbolicating events.',
            }),
          ),
          symbolSources: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Custom symbol sources, as a JSON string, to use when symbolicating events.',
            }),
          ),
          enableNativeSourceServerMapping: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Apply source server (srcsrv) information from native debug files to symbolicated frames.',
            }),
          ),
          scrubIPAddresses: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Discard client IP addresses rather than storing them on events.',
            }),
          ),
          groupingConfig: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Identifier of the grouping algorithm used to assign events to issues.',
            }),
          ),
          groupingEnhancements: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Grouping enhancement rules, as a newline-delimited config string, adjusting which stack frames contribute to an issue.',
            }),
          ),
          fingerprintingRules: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Fingerprinting rules, as a newline-delimited config string, controlling how events are grouped into issues.',
            }),
          ),
          secondaryGroupingConfig: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Grouping algorithm run alongside the primary one during a grouping migration.',
            }),
          ),
          secondaryGroupingExpiry: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
            ).annotate({
              description:
                'Unix timestamp after which the secondary grouping algorithm stops running.',
            }),
          ),
          scrapeJavaScript: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Allow Sentry to fetch source files and source maps from your servers.',
            }),
          ),
          enableAutoReleaseCreation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Automatically create releases from ingested events. When disabled, releases must be created manually (e.g. via the Sentry CLI).',
            }),
          ),
          allowedDomains: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Origins permitted to send events to this project. Use `*` to allow any.',
            }),
          ),
          copy_from_project: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'ID of a project whose settings, teams, and keys should be copied into this one.',
            }),
          ),
          dynamicSamplingBiases: Schema.Array(
            Schema.Struct({
              id: Schema.Literals([
                'boostEnvironments',
                'boostKeyTransactions',
                'boostLatestRelease',
                'boostLowVolumeTransactions',
                'boostReplayId',
                'ignoreHealthChecks',
                'minimumSampleRate',
                'recalibrationRule',
              ]).annotate({
                description:
                  '* `boostEnvironments`\n* `boostKeyTransactions`\n* `boostLatestRelease`\n* `boostLowVolumeTransactions`\n* `boostReplayId`\n* `ignoreHealthChecks`\n* `minimumSampleRate`\n* `recalibrationRule`',
              }),
              active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
            }),
          ).annotate({
            description:
              'Per-bias toggles adjusting which transactions dynamic sampling favors retaining.',
          }),
          tempestFetchScreenshots: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Fetch screenshots attached to console crash reports. Requires the Tempest feature.',
            }),
          ),
          scmSourceContextEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable on-demand source context fetching from SCM integrations for stack traces.',
            }),
          ),
          debugFilesRole: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['member', 'admin', 'manager', 'owner'])).annotate({
              description:
                'The role required to download debug information files, ProGuard mappings and source maps. If not set, inherits from organization setting.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stats: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.Array(Schema.Number.check(Schema.isInt()))),
              Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
            ]).annotate({
              description:
                'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
            }),
          ),
          transactionStats: Schema.optionalKey(
            Schema.Array(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
              description:
                'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
            }),
          ),
          sessionStats: Schema.optionalKey(
            Schema.Struct({
              currentCrashFreeRate: Schema.NullOr(Schema.Number).annotate({
                description:
                  "Crash-free rate in the current period, as a percentage. Null when there's no session data",
              }),
              previousCrashFreeRate: Schema.NullOr(Schema.Number).annotate({
                description:
                  "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
              }),
              hasHealthData: Schema.Boolean.annotate({
                description: 'Whether the project has release health (session) data',
              }),
            }).annotate({
              description:
                'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
            }),
          ),
          id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
            description: 'ID of the project',
          }),
          slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
            description: 'Slug of the project',
          }),
          name: Schema.String.annotate({ description: 'Name of the project' }),
          platform: Schema.NullOr(Schema.String).annotate({
            description: 'Platform of the project',
          }),
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the project was created (ISO 8601)' }),
          isBookmarked: Schema.Boolean.annotate({
            description: 'Whether the requesting user bookmarked the project',
          }),
          isMember: Schema.Boolean.annotate({
            description:
              'Whether the requesting user is a member of a team with access to the project',
          }),
          features: Schema.Array(Schema.String).annotate({
            description: 'Features enabled for the project',
          }),
          firstEvent: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({ description: 'When the project received its first event (ISO 8601)' }),
          firstTransactionEvent: Schema.Boolean.annotate({
            description: 'Whether the project has sent transactions',
          }),
          access: Schema.Array(Schema.String).annotate({
            description:
              'Scopes the requesting user has on the project through team membership and organization role',
          }),
          hasAccess: Schema.Boolean.annotate({
            description: 'Whether the requesting user has access to the project',
          }),
          hasFeedbacks: Schema.Boolean.annotate({
            description: 'Whether the project has sent user feedback',
          }),
          hasFlags: Schema.Boolean.annotate({
            description: 'Whether the project has sent feature flags',
          }),
          hasMinifiedStackTrace: Schema.Boolean.annotate({
            description: 'Whether the project has sent an event with a minified stack trace',
          }),
          hasMonitors: Schema.Boolean.annotate({
            description: 'Whether the project has cron monitors',
          }),
          hasNewFeedbacks: Schema.Boolean.annotate({
            description: 'Whether the project has sent user feedback from the user feedback widget',
          }),
          hasProfiles: Schema.Boolean.annotate({
            description: 'Whether the project has sent profiles',
          }),
          hasReplays: Schema.Boolean.annotate({
            description: 'Whether the project has sent replays',
          }),
          hasSessions: Schema.Boolean.annotate({
            description: 'Whether the project has sent sessions',
          }),
          hasInsightsHttp: Schema.Boolean.annotate({
            description: 'Whether the project has sent HTTP request spans used by Insights',
          }),
          hasInsightsDb: Schema.Boolean.annotate({
            description: 'Whether the project has sent database spans used by Insights',
          }),
          hasInsightsAssets: Schema.Boolean.annotate({
            description: 'Whether the project has sent asset spans used by Insights',
          }),
          hasInsightsAppStart: Schema.Boolean.annotate({
            description: 'Whether the project has sent app start spans used by Insights',
          }),
          hasInsightsScreenLoad: Schema.Boolean.annotate({
            description: 'Whether the project has sent screen load spans used by Insights',
          }),
          hasInsightsVitals: Schema.Boolean.annotate({
            description: 'Whether the project has sent web vitals spans used by Insights',
          }),
          hasInsightsCaches: Schema.Boolean.annotate({
            description: 'Whether the project has sent cache spans used by Insights',
          }),
          hasInsightsQueues: Schema.Boolean.annotate({
            description: 'Whether the project has sent queue spans used by Insights',
          }),
          hasInsightsAgentMonitoring: Schema.Boolean.annotate({
            description: 'Whether the project has sent AI agent spans used by Insights',
          }),
          hasInsightsMCP: Schema.Boolean.annotate({
            description: 'Whether the project has sent MCP spans used by Insights',
          }),
          hasLogs: Schema.Boolean.annotate({
            description: 'Whether the project has sent logs. Always true outside sentry.io',
          }),
          hasTraceMetrics: Schema.Boolean.annotate({
            description:
              'Whether the project has sent trace metrics. Always true outside sentry.io',
          }),
          isInternal: Schema.Boolean.annotate({
            description: "Whether this is the Sentry install's own internal project",
          }),
          isPublic: Schema.Boolean.annotate({ description: 'Whether the project is public' }),
          avatar: Schema.Struct({
            avatarType: Schema.optionalKey(
              Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate({
                description: 'Avatar type',
              }),
            ),
            avatarUuid: Schema.optionalKey(
              Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/))).annotate({
                description: 'ID of the uploaded avatar image, or null',
              }),
            ),
            avatarUrl: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'URL of the avatar image, or null if none is set',
              }),
            ),
          }).annotate({ description: 'Avatar of the project. Always a letter avatar' }),
          color: Schema.String.annotate({
            description:
              'Hex color code for the project, derived from its slug unless set explicitly',
          }),
          status: Schema.String.annotate({
            description: 'Status of the project: active, deleted, or unknown',
          }),
          team: Schema.optionalKey(
            Schema.Struct({
              id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                description: 'ID of the team',
              }),
              name: Schema.String.annotate({ description: 'Name of the team' }),
              slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
                description: 'Slug of the team',
              }),
            }).annotate({
              description: 'First team with access to the project; use teams instead',
            }),
          ),
          teams: Schema.Array(
            Schema.Struct({
              id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                description: 'ID of the team',
              }),
              name: Schema.String.annotate({ description: 'Name of the team' }),
              slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
                description: 'Slug of the team',
              }),
            }),
          ).annotate({ description: 'Teams with access to the project' }),
          latestRelease: Schema.NullOr(
            Schema.Struct({
              version: Schema.String.annotate({ description: 'Version of the release' }),
            }),
          ).annotate({ description: 'Latest release of the project' }),
          options: Schema.Record(Schema.String, Schema.Unknown).annotate({
            description:
              'Additional project settings keyed by option name, such as inbound filters and preprod settings',
          }),
          digestsMinDelay: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Minimum time in seconds to wait before sending an issue digest email',
          }),
          digestsMaxDelay: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Maximum time in seconds to wait before sending an issue digest email',
          }),
          subjectPrefix: Schema.String.annotate({
            description: 'Custom prefix for emails from this project',
          }),
          allowedDomains: Schema.Array(Schema.String).annotate({
            description: 'Origins permitted to send events to this project. `*` allows any',
          }),
          resolveAge: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "Hours after which an issue that hasn't been seen is automatically resolved. 0 disables auto-resolve",
          }),
          dataScrubber: Schema.Boolean.annotate({
            description:
              'Whether known sensitive values are removed from events before they are stored',
          }),
          dataScrubberDefaults: Schema.Boolean.annotate({
            description: "Whether Sentry's built-in list of sensitive field names is also scrubbed",
          }),
          safeFields: Schema.Array(Schema.String).annotate({
            description: 'Field names exempt from scrubbing',
          }),
          storeCrashReports: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'Number of native crash report files stored per issue. -1 means unlimited, 0 stores none, and null inherits the organization setting',
          }),
          sensitiveFields: Schema.Array(Schema.String).annotate({
            description: 'Additional field names scrubbed from events, beyond the defaults',
          }),
          subjectTemplate: Schema.String.annotate({
            description: 'Email subject used for individual alerts, excluding the prefix',
          }),
          securityToken: Schema.String.annotate({
            description:
              'Token sent with security reports (CSP, Expect-CT, HPKP) so Sentry can verify their origin',
          }),
          securityTokenHeader: Schema.NullOr(Schema.String).annotate({
            description:
              'Name of the header carrying the security token on inbound security reports',
          }),
          verifySSL: Schema.Boolean.annotate({
            description:
              'Whether SSL certificates are verified when delivering outbound webhooks and service hooks',
          }),
          scrubIPAddresses: Schema.Boolean.annotate({
            description: 'Whether client IP addresses are discarded rather than stored on events',
          }),
          scrapeJavaScript: Schema.Boolean.annotate({
            description: 'Whether Sentry may fetch source files and source maps from your servers',
          }),
          enableAutoReleaseCreation: Schema.Boolean.annotate({
            description: 'Whether releases are created automatically from ingested events',
          }),
          highlightTags: Schema.Array(Schema.String).annotate({
            description: "Tag keys highlighted on the project's issues",
          }),
          highlightContext: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
            description:
              "Context keys highlighted on the project's issues, as a mapping of context types to lists of keys",
          }),
          highlightPreset: Schema.Struct({
            tags: Schema.Array(Schema.String).annotate({
              description: 'Tag keys to highlight by default',
            }),
            context: Schema.Record(Schema.String, Schema.Array(Schema.String)).annotate({
              description: 'Context keys to highlight by default, by context name',
            }),
          }).annotate({
            description: "Default highlighted tags and context for the project's platform",
          }),
          groupingConfig: Schema.String.annotate({
            description: 'Identifier of the grouping algorithm used to assign events to issues',
          }),
          derivedGroupingEnhancements: Schema.String.annotate({
            description:
              "Stack trace rules that Sentry derives from the project's code mappings, as a newline-delimited config string",
          }),
          groupingEnhancements: Schema.String.annotate({
            description:
              'Grouping enhancement rules, as a newline-delimited config string, adjusting which stack frames contribute to an issue',
          }),
          secondaryGroupingExpiry: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Unix timestamp after which the secondary grouping algorithm stops running',
          }),
          secondaryGroupingConfig: Schema.NullOr(Schema.String).annotate({
            description:
              'Grouping algorithm run alongside the primary one during a grouping migration',
          }),
          fingerprintingRules: Schema.String.annotate({
            description:
              'Fingerprinting rules, as a newline-delimited config string, controlling how events are grouped into issues',
          }),
          organization: Schema.Struct({
            features: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Features enabled for the organization',
              }),
            ),
            extraOptions: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.Unknown)).annotate({
                description: 'Server-wide options that the Sentry UI reads',
              }),
            ),
            access: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Scopes the requesting user has in the organization',
              }),
            ),
            onboardingTasks: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  task: Schema.NullOr(Schema.String).annotate({
                    description: 'Onboarding task key, such as create_project',
                  }),
                  status: Schema.String.annotate({
                    description: 'Task status: complete or skipped',
                  }),
                  completionSeen: Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({
                    description: "When the task's completion was marked as seen, or null",
                  }),
                  dateCompleted: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'When the task was completed or skipped' }),
                  data: Schema.Struct({
                    invited_member_id: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'ID of the member whose invite completed the invite_member task',
                      }),
                    ),
                    platform: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Platform of the first event, for the first_event task',
                      }),
                    ),
                    plugin: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Slug of the plugin enabled for the task',
                      }),
                    ),
                    providers: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Integration providers installed for the integrations task',
                      }),
                    ),
                  }).annotate({
                    description:
                      "Data recorded for the task. Most tasks record none, so it's often empty",
                  }),
                }),
              ).annotate({
                description: 'Onboarding tasks the organization has completed or skipped',
              }),
            ),
            id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
              description: 'Organization ID',
            }),
            slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
              description: 'Organization slug',
            }),
            status: Schema.Struct({
              id: Schema.String.annotate({
                description:
                  'Status ID: active, pending_deletion, deletion_in_progress or relocation_pending_approval',
              }),
              name: Schema.String.annotate({
                description: 'Status label, such as active or pending deletion',
              }),
            }).annotate({ description: 'Organization status' }),
            name: Schema.String.annotate({
              description: 'Organization name, or its slug when it has no name',
            }),
            dateCreated: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the organization was created (ISO 8601)' }),
            isEarlyAdopter: Schema.Boolean.annotate({
              description: 'Whether the organization is an early adopter',
            }),
            require2FA: Schema.Boolean.annotate({
              description: 'Whether members must use two-factor authentication',
            }),
            avatar: Schema.Struct({
              avatarType: Schema.optionalKey(
                Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate({
                  description: 'Avatar type',
                }),
              ),
              avatarUuid: Schema.optionalKey(
                Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/))).annotate({
                  description: 'ID of the uploaded avatar image, or null',
                }),
              ),
              avatarUrl: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'URL of the avatar image, or null if none is set',
                }),
              ),
            }).annotate({ description: 'Organization avatar' }),
            links: Schema.Struct({
              organizationUrl: Schema.String.annotate({
                description: 'Base URL of the organization',
              }),
              regionUrl: Schema.String.annotate({
                description: "Base URL of the API for the organization's region",
              }),
            }).annotate({ description: 'Organization and region URLs' }),
            hasAuthProvider: Schema.Boolean.annotate({
              description: 'Whether SSO is configured for the organization',
            }),
            allowMemberInvite: Schema.Boolean.annotate({
              description: 'Whether members can invite other members',
            }),
            allowMemberProjectCreation: Schema.Boolean.annotate({
              description: 'Whether members can create projects',
            }),
            allowSuperuserAccess: Schema.Boolean.annotate({
              description: 'Whether Sentry superusers can access the organization',
            }),
          }).annotate({ description: 'Organization that owns the project' }),
          platforms: Schema.Array(Schema.String).annotate({
            description: "Platforms seen in the project's events",
          }),
          processingIssues: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Always 0',
          }),
          defaultEnvironment: Schema.NullOr(Schema.String).annotate({
            description: 'Environment selected by default when viewing this project',
          }),
          relayPiiConfig: Schema.NullOr(Schema.String).annotate({
            description:
              'Advanced data scrubbing rules, as a JSON string, applied before events are stored',
          }),
          builtinSymbolSources: Schema.Array(Schema.String).annotate({
            description:
              'Identifiers of Sentry-hosted symbol sources used when symbolicating events',
          }),
          enableNativeSourceServerMapping: Schema.Boolean.annotate({
            description:
              'Whether source server (srcsrv) information from native debug files is applied to symbolicated frames',
          }),
          dynamicSamplingBiases: Schema.NullOr(
            Schema.Array(
              Schema.Record(Schema.String, Schema.Union([Schema.String, Schema.Boolean])),
            ),
          ).annotate({
            description:
              'Per-bias toggles adjusting which transactions dynamic sampling favors retaining',
          }),
          symbolSources: Schema.String.annotate({
            description: 'Custom symbol sources as a JSON string, with secrets redacted',
          }),
          isDynamicallySampled: Schema.Boolean.annotate({
            description:
              "Whether dynamic sampling retains less than 100% of the project's transactions",
          }),
          tempestFetchScreenshots: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether screenshots attached to console crash reports are fetched. Only included when the organization has Tempest access',
            }),
          ),
          autofixAutomationTuning: Schema.optionalKey(
            Schema.String.annotate({
              description: 'How aggressively Seer runs Autofix on new issues',
            }),
          ),
          seerScannerAutomation: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether Seer scans new issues automatically' }),
          ),
          seerNightshiftTweaks: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Experimental Seer settings with no stable shape',
            }),
          ),
          scmSourceContextEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether source context is fetched on demand from SCM integrations for stack traces',
            }),
          ),
          debugFilesRole: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Role required to download debug information files, ProGuard mappings and source maps. Null inherits the organization setting',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeMappingPrefixesStack: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefixes: Schema.Array(
            Schema.Struct({
              path: Schema.String.annotate({ description: 'Path prefix' }),
              fileCount: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of files under the prefix',
              }),
            }),
          ).annotate({ description: "Path prefixes of the project's stack trace frames" }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeowners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          expand: Schema.optionalKey(
            Schema.Array(Schema.Literals(['codeMapping', 'ownershipSyntax'])),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            codeMapping: Schema.optionalKey(
              Schema.Struct({
                id: Schema.String.annotate({ description: 'ID of the code mapping' }),
                projectId: Schema.String.annotate({ description: 'ID of the project' }),
                projectSlug: Schema.String.annotate({ description: 'Slug of the project' }),
                repoId: Schema.String.annotate({ description: 'ID of the repository' }),
                repoName: Schema.String.annotate({ description: 'Name of the repository' }),
                integrationId: Schema.NullOr(Schema.String).annotate({
                  description: "ID of the repository's integration",
                }),
                provider: Schema.NullOr(
                  Schema.Struct({
                    key: Schema.String.annotate({
                      description: 'Key of the integration provider, such as github',
                    }),
                    slug: Schema.String.annotate({
                      description: 'Slug of the integration provider, same as key',
                    }),
                    name: Schema.String.annotate({
                      description: 'Display name of the integration provider',
                    }),
                    canAdd: Schema.Boolean.annotate({
                      description: 'Whether the integration can be installed from Sentry',
                    }),
                    canDisable: Schema.Boolean.annotate({
                      description:
                        'Whether the integration must be uninstalled from the provider instead of in Sentry',
                    }),
                    features: Schema.Array(Schema.String).annotate({
                      description:
                        'Features the integration provider supports, such as issue-basic or commits',
                    }),
                    aspects: Schema.Struct({
                      alerts: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            type: Schema.String.annotate({
                              description: 'Style of the alert, such as warning',
                            }),
                            icon: Schema.String.annotate({
                              description: 'Icon shown with the alert, such as icon-warning-sm',
                            }),
                            text: Schema.String.annotate({
                              description: 'Text of the alert, in Markdown',
                            }),
                          }),
                        ).annotate({ description: 'Alerts shown during setup' }),
                      ),
                      configure_integration: Schema.optionalKey(
                        Schema.Struct({
                          title: Schema.String.annotate({
                            description: 'Title of the configuration step',
                          }),
                        }).annotate({ description: 'Configuration step after install' }),
                      ),
                      directEnable: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Whether the integration is enabled without an install flow',
                        }),
                      ),
                      disable_dialog: Schema.optionalKey(
                        Schema.Struct({
                          actionText: Schema.String.annotate({
                            description: "Label of the dialog's confirm button",
                          }),
                          body: Schema.String.annotate({ description: 'Text of the dialog' }),
                        }).annotate({
                          description: 'Dialog shown before the integration is disabled',
                        }),
                      ),
                      externalInstall: Schema.optionalKey(
                        Schema.Struct({
                          url: Schema.String.annotate({
                            description:
                              'URL to install the integration from, such as a marketplace',
                          }),
                          buttonText: Schema.String.annotate({
                            description: 'Label of the install button',
                          }),
                          noticeText: Schema.String.annotate({
                            description: 'Notice shown before the user leaves Sentry',
                          }),
                        }).annotate({
                          description:
                            "Where to install the integration when it's installed outside Sentry",
                        }),
                      ),
                      removal_dialog: Schema.optionalKey(
                        Schema.Struct({
                          actionText: Schema.String.annotate({
                            description: "Label of the dialog's confirm button",
                          }),
                          body: Schema.String.annotate({ description: 'Text of the dialog' }),
                        }).annotate({
                          description: 'Dialog shown before the integration is removed',
                        }),
                      ),
                    }).annotate({
                      description:
                        'Extra provider details shown during setup, such as alerts and configuration instructions',
                    }),
                  }),
                ).annotate({ description: "Provider of the repository's integration" }),
                stackRoot: Schema.String.annotate({
                  description: 'Stack trace path prefix that the mapping replaces',
                }),
                sourceRoot: Schema.String.annotate({
                  description: 'Repository path prefix that replaces the stack root',
                }),
                defaultBranch: Schema.NullOr(Schema.String).annotate({
                  description: 'Branch to link source files on',
                }),
                automaticallyGenerated: Schema.Boolean.annotate({
                  description: 'Whether Sentry created the mapping automatically',
                }),
                hasCodeOwner: Schema.Boolean.annotate({
                  description: 'Whether the mapping has a CODEOWNERS file linked',
                }),
              }).annotate({
                description:
                  'Code mapping of the CODEOWNERS file. Only set when expand includes codeMapping',
              }),
            ),
            ownershipSyntax: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'CODEOWNERS rules translated to Sentry ownership rules. Only set when expand includes ownershipSyntax',
              }),
            ),
            errors: Schema.optionalKey(
              Schema.Struct({
                missing_user_emails: Schema.Array(Schema.String).annotate({
                  description: 'Email owners in the CODEOWNERS file with no matching Sentry user',
                }),
                missing_external_users: Schema.Array(Schema.String).annotate({
                  description: 'User owners in the CODEOWNERS file with no external user mapping',
                }),
                missing_external_teams: Schema.Array(Schema.String).annotate({
                  description: 'Team owners in the CODEOWNERS file with no external team mapping',
                }),
                teams_without_access: Schema.Array(Schema.String).annotate({
                  description: "Teams in the CODEOWNERS file that don't have access to the project",
                }),
                users_without_access: Schema.Array(Schema.String).annotate({
                  description:
                    "Users in the CODEOWNERS file who aren't members of a team with access to the project",
                }),
              }).annotate({
                description:
                  "Owners that couldn't be associated, by reason. Only set when expand includes errors",
              }),
            ),
            schema: Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  $version: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Version of the ownership rules schema',
                  }),
                  rules: Schema.Array(
                    Schema.Struct({
                      matcher: Schema.Struct({
                        type: Schema.String.annotate({
                          description:
                            'What the rule matches on, path, module, url, codeowners or tags.<key>',
                        }),
                        pattern: Schema.String.annotate({
                          description: 'Pattern the value is matched against',
                        }),
                      }).annotate({ description: 'What the rule matches' }),
                      owners: Schema.Array(
                        Schema.Struct({
                          type: Schema.String.annotate({
                            description: 'Whether the owner is a user or a team',
                          }),
                          name: Schema.String.annotate({
                            description: 'Email of the user, or slug of the team',
                          }),
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'ID of the user or team. Only set when the owner was resolved',
                            }),
                          ),
                        }).annotate({
                          description:
                            'Owner as it appears in the API response (after identifier->name rename).',
                        }),
                      ).annotate({ description: 'Owners the rule assigns' }),
                    }),
                  ).annotate({ description: 'Ownership rules, in order' }),
                }),
                Schema.Struct({}).annotate({
                  description:
                    'Legacy CODEOWNERS records can have an empty schema before it is built.',
                }),
              ]).annotate({
                description:
                  'Parsed rules of the CODEOWNERS file. Only set when expand includes hasTargetingContext',
              }),
            ),
            codeOwnersUrl: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'URL of the CODEOWNERS file in the repository, or unknown. Only set when expand includes hasTargetingContext',
              }),
            ),
            id: Schema.String.annotate({ description: 'ID of the CODEOWNERS record' }),
            raw: Schema.String.annotate({ description: 'Contents of the CODEOWNERS file' }),
            dateCreated: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the CODEOWNERS file was added (ISO 8601)' }),
            dateUpdated: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the record was last updated (ISO 8601)' }),
            dateSynced: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'When the file was last synced from the repository (ISO 8601). Null when it was never synced',
            }),
            codeMappingId: Schema.String.annotate({
              description: 'ID of the code mapping of the CODEOWNERS file',
            }),
            provider: Schema.String.annotate({
              description: "Provider of the repository's integration, such as github, or unknown",
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugCodeowners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          raw: Schema.String.annotate({ description: 'The raw contents of the CODEOWNERS file.' }),
          codeMappingId: Schema.String.annotate({
            description:
              'The ID of the code mapping used to translate repository paths to stack trace paths.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          codeMapping: Schema.optionalKey(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'ID of the code mapping' }),
              projectId: Schema.String.annotate({ description: 'ID of the project' }),
              projectSlug: Schema.String.annotate({ description: 'Slug of the project' }),
              repoId: Schema.String.annotate({ description: 'ID of the repository' }),
              repoName: Schema.String.annotate({ description: 'Name of the repository' }),
              integrationId: Schema.NullOr(Schema.String).annotate({
                description: "ID of the repository's integration",
              }),
              provider: Schema.NullOr(
                Schema.Struct({
                  key: Schema.String.annotate({
                    description: 'Key of the integration provider, such as github',
                  }),
                  slug: Schema.String.annotate({
                    description: 'Slug of the integration provider, same as key',
                  }),
                  name: Schema.String.annotate({
                    description: 'Display name of the integration provider',
                  }),
                  canAdd: Schema.Boolean.annotate({
                    description: 'Whether the integration can be installed from Sentry',
                  }),
                  canDisable: Schema.Boolean.annotate({
                    description:
                      'Whether the integration must be uninstalled from the provider instead of in Sentry',
                  }),
                  features: Schema.Array(Schema.String).annotate({
                    description:
                      'Features the integration provider supports, such as issue-basic or commits',
                  }),
                  aspects: Schema.Struct({
                    alerts: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          type: Schema.String.annotate({
                            description: 'Style of the alert, such as warning',
                          }),
                          icon: Schema.String.annotate({
                            description: 'Icon shown with the alert, such as icon-warning-sm',
                          }),
                          text: Schema.String.annotate({
                            description: 'Text of the alert, in Markdown',
                          }),
                        }),
                      ).annotate({ description: 'Alerts shown during setup' }),
                    ),
                    configure_integration: Schema.optionalKey(
                      Schema.Struct({
                        title: Schema.String.annotate({
                          description: 'Title of the configuration step',
                        }),
                      }).annotate({ description: 'Configuration step after install' }),
                    ),
                    directEnable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether the integration is enabled without an install flow',
                      }),
                    ),
                    disable_dialog: Schema.optionalKey(
                      Schema.Struct({
                        actionText: Schema.String.annotate({
                          description: "Label of the dialog's confirm button",
                        }),
                        body: Schema.String.annotate({ description: 'Text of the dialog' }),
                      }).annotate({
                        description: 'Dialog shown before the integration is disabled',
                      }),
                    ),
                    externalInstall: Schema.optionalKey(
                      Schema.Struct({
                        url: Schema.String.annotate({
                          description: 'URL to install the integration from, such as a marketplace',
                        }),
                        buttonText: Schema.String.annotate({
                          description: 'Label of the install button',
                        }),
                        noticeText: Schema.String.annotate({
                          description: 'Notice shown before the user leaves Sentry',
                        }),
                      }).annotate({
                        description:
                          "Where to install the integration when it's installed outside Sentry",
                      }),
                    ),
                    removal_dialog: Schema.optionalKey(
                      Schema.Struct({
                        actionText: Schema.String.annotate({
                          description: "Label of the dialog's confirm button",
                        }),
                        body: Schema.String.annotate({ description: 'Text of the dialog' }),
                      }).annotate({
                        description: 'Dialog shown before the integration is removed',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Extra provider details shown during setup, such as alerts and configuration instructions',
                  }),
                }),
              ).annotate({ description: "Provider of the repository's integration" }),
              stackRoot: Schema.String.annotate({
                description: 'Stack trace path prefix that the mapping replaces',
              }),
              sourceRoot: Schema.String.annotate({
                description: 'Repository path prefix that replaces the stack root',
              }),
              defaultBranch: Schema.NullOr(Schema.String).annotate({
                description: 'Branch to link source files on',
              }),
              automaticallyGenerated: Schema.Boolean.annotate({
                description: 'Whether Sentry created the mapping automatically',
              }),
              hasCodeOwner: Schema.Boolean.annotate({
                description: 'Whether the mapping has a CODEOWNERS file linked',
              }),
            }).annotate({
              description:
                'Code mapping of the CODEOWNERS file. Only set when expand includes codeMapping',
            }),
          ),
          ownershipSyntax: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'CODEOWNERS rules translated to Sentry ownership rules. Only set when expand includes ownershipSyntax',
            }),
          ),
          errors: Schema.optionalKey(
            Schema.Struct({
              missing_user_emails: Schema.Array(Schema.String).annotate({
                description: 'Email owners in the CODEOWNERS file with no matching Sentry user',
              }),
              missing_external_users: Schema.Array(Schema.String).annotate({
                description: 'User owners in the CODEOWNERS file with no external user mapping',
              }),
              missing_external_teams: Schema.Array(Schema.String).annotate({
                description: 'Team owners in the CODEOWNERS file with no external team mapping',
              }),
              teams_without_access: Schema.Array(Schema.String).annotate({
                description: "Teams in the CODEOWNERS file that don't have access to the project",
              }),
              users_without_access: Schema.Array(Schema.String).annotate({
                description:
                  "Users in the CODEOWNERS file who aren't members of a team with access to the project",
              }),
            }).annotate({
              description:
                "Owners that couldn't be associated, by reason. Only set when expand includes errors",
            }),
          ),
          schema: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                $version: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Version of the ownership rules schema',
                }),
                rules: Schema.Array(
                  Schema.Struct({
                    matcher: Schema.Struct({
                      type: Schema.String.annotate({
                        description:
                          'What the rule matches on, path, module, url, codeowners or tags.<key>',
                      }),
                      pattern: Schema.String.annotate({
                        description: 'Pattern the value is matched against',
                      }),
                    }).annotate({ description: 'What the rule matches' }),
                    owners: Schema.Array(
                      Schema.Struct({
                        type: Schema.String.annotate({
                          description: 'Whether the owner is a user or a team',
                        }),
                        name: Schema.String.annotate({
                          description: 'Email of the user, or slug of the team',
                        }),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'ID of the user or team. Only set when the owner was resolved',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Owner as it appears in the API response (after identifier->name rename).',
                      }),
                    ).annotate({ description: 'Owners the rule assigns' }),
                  }),
                ).annotate({ description: 'Ownership rules, in order' }),
              }),
              Schema.Struct({}).annotate({
                description:
                  'Legacy CODEOWNERS records can have an empty schema before it is built.',
              }),
            ]).annotate({
              description:
                'Parsed rules of the CODEOWNERS file. Only set when expand includes hasTargetingContext',
            }),
          ),
          codeOwnersUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL of the CODEOWNERS file in the repository, or unknown. Only set when expand includes hasTargetingContext',
            }),
          ),
          id: Schema.String.annotate({ description: 'ID of the CODEOWNERS record' }),
          raw: Schema.String.annotate({ description: 'Contents of the CODEOWNERS file' }),
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the CODEOWNERS file was added (ISO 8601)' }),
          dateUpdated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the record was last updated (ISO 8601)' }),
          dateSynced: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({
            description:
              'When the file was last synced from the repository (ISO 8601). Null when it was never synced',
          }),
          codeMappingId: Schema.String.annotate({
            description: 'ID of the code mapping of the CODEOWNERS file',
          }),
          provider: Schema.String.annotate({
            description: "Provider of the repository's integration, such as github, or unknown",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          codeowners_id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          codeMapping: Schema.optionalKey(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'ID of the code mapping' }),
              projectId: Schema.String.annotate({ description: 'ID of the project' }),
              projectSlug: Schema.String.annotate({ description: 'Slug of the project' }),
              repoId: Schema.String.annotate({ description: 'ID of the repository' }),
              repoName: Schema.String.annotate({ description: 'Name of the repository' }),
              integrationId: Schema.NullOr(Schema.String).annotate({
                description: "ID of the repository's integration",
              }),
              provider: Schema.NullOr(
                Schema.Struct({
                  key: Schema.String.annotate({
                    description: 'Key of the integration provider, such as github',
                  }),
                  slug: Schema.String.annotate({
                    description: 'Slug of the integration provider, same as key',
                  }),
                  name: Schema.String.annotate({
                    description: 'Display name of the integration provider',
                  }),
                  canAdd: Schema.Boolean.annotate({
                    description: 'Whether the integration can be installed from Sentry',
                  }),
                  canDisable: Schema.Boolean.annotate({
                    description:
                      'Whether the integration must be uninstalled from the provider instead of in Sentry',
                  }),
                  features: Schema.Array(Schema.String).annotate({
                    description:
                      'Features the integration provider supports, such as issue-basic or commits',
                  }),
                  aspects: Schema.Struct({
                    alerts: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          type: Schema.String.annotate({
                            description: 'Style of the alert, such as warning',
                          }),
                          icon: Schema.String.annotate({
                            description: 'Icon shown with the alert, such as icon-warning-sm',
                          }),
                          text: Schema.String.annotate({
                            description: 'Text of the alert, in Markdown',
                          }),
                        }),
                      ).annotate({ description: 'Alerts shown during setup' }),
                    ),
                    configure_integration: Schema.optionalKey(
                      Schema.Struct({
                        title: Schema.String.annotate({
                          description: 'Title of the configuration step',
                        }),
                      }).annotate({ description: 'Configuration step after install' }),
                    ),
                    directEnable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether the integration is enabled without an install flow',
                      }),
                    ),
                    disable_dialog: Schema.optionalKey(
                      Schema.Struct({
                        actionText: Schema.String.annotate({
                          description: "Label of the dialog's confirm button",
                        }),
                        body: Schema.String.annotate({ description: 'Text of the dialog' }),
                      }).annotate({
                        description: 'Dialog shown before the integration is disabled',
                      }),
                    ),
                    externalInstall: Schema.optionalKey(
                      Schema.Struct({
                        url: Schema.String.annotate({
                          description: 'URL to install the integration from, such as a marketplace',
                        }),
                        buttonText: Schema.String.annotate({
                          description: 'Label of the install button',
                        }),
                        noticeText: Schema.String.annotate({
                          description: 'Notice shown before the user leaves Sentry',
                        }),
                      }).annotate({
                        description:
                          "Where to install the integration when it's installed outside Sentry",
                      }),
                    ),
                    removal_dialog: Schema.optionalKey(
                      Schema.Struct({
                        actionText: Schema.String.annotate({
                          description: "Label of the dialog's confirm button",
                        }),
                        body: Schema.String.annotate({ description: 'Text of the dialog' }),
                      }).annotate({
                        description: 'Dialog shown before the integration is removed',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Extra provider details shown during setup, such as alerts and configuration instructions',
                  }),
                }),
              ).annotate({ description: "Provider of the repository's integration" }),
              stackRoot: Schema.String.annotate({
                description: 'Stack trace path prefix that the mapping replaces',
              }),
              sourceRoot: Schema.String.annotate({
                description: 'Repository path prefix that replaces the stack root',
              }),
              defaultBranch: Schema.NullOr(Schema.String).annotate({
                description: 'Branch to link source files on',
              }),
              automaticallyGenerated: Schema.Boolean.annotate({
                description: 'Whether Sentry created the mapping automatically',
              }),
              hasCodeOwner: Schema.Boolean.annotate({
                description: 'Whether the mapping has a CODEOWNERS file linked',
              }),
            }).annotate({
              description:
                'Code mapping of the CODEOWNERS file. Only set when expand includes codeMapping',
            }),
          ),
          ownershipSyntax: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'CODEOWNERS rules translated to Sentry ownership rules. Only set when expand includes ownershipSyntax',
            }),
          ),
          errors: Schema.optionalKey(
            Schema.Struct({
              missing_user_emails: Schema.Array(Schema.String).annotate({
                description: 'Email owners in the CODEOWNERS file with no matching Sentry user',
              }),
              missing_external_users: Schema.Array(Schema.String).annotate({
                description: 'User owners in the CODEOWNERS file with no external user mapping',
              }),
              missing_external_teams: Schema.Array(Schema.String).annotate({
                description: 'Team owners in the CODEOWNERS file with no external team mapping',
              }),
              teams_without_access: Schema.Array(Schema.String).annotate({
                description: "Teams in the CODEOWNERS file that don't have access to the project",
              }),
              users_without_access: Schema.Array(Schema.String).annotate({
                description:
                  "Users in the CODEOWNERS file who aren't members of a team with access to the project",
              }),
            }).annotate({
              description:
                "Owners that couldn't be associated, by reason. Only set when expand includes errors",
            }),
          ),
          schema: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                $version: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Version of the ownership rules schema',
                }),
                rules: Schema.Array(
                  Schema.Struct({
                    matcher: Schema.Struct({
                      type: Schema.String.annotate({
                        description:
                          'What the rule matches on, path, module, url, codeowners or tags.<key>',
                      }),
                      pattern: Schema.String.annotate({
                        description: 'Pattern the value is matched against',
                      }),
                    }).annotate({ description: 'What the rule matches' }),
                    owners: Schema.Array(
                      Schema.Struct({
                        type: Schema.String.annotate({
                          description: 'Whether the owner is a user or a team',
                        }),
                        name: Schema.String.annotate({
                          description: 'Email of the user, or slug of the team',
                        }),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'ID of the user or team. Only set when the owner was resolved',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Owner as it appears in the API response (after identifier->name rename).',
                      }),
                    ).annotate({ description: 'Owners the rule assigns' }),
                  }),
                ).annotate({ description: 'Ownership rules, in order' }),
              }),
              Schema.Struct({}).annotate({
                description:
                  'Legacy CODEOWNERS records can have an empty schema before it is built.',
              }),
            ]).annotate({
              description:
                'Parsed rules of the CODEOWNERS file. Only set when expand includes hasTargetingContext',
            }),
          ),
          codeOwnersUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL of the CODEOWNERS file in the repository, or unknown. Only set when expand includes hasTargetingContext',
            }),
          ),
          id: Schema.String.annotate({ description: 'ID of the CODEOWNERS record' }),
          raw: Schema.String.annotate({ description: 'Contents of the CODEOWNERS file' }),
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the CODEOWNERS file was added (ISO 8601)' }),
          dateUpdated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the record was last updated (ISO 8601)' }),
          dateSynced: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({
            description:
              'When the file was last synced from the repository (ISO 8601). Null when it was never synced',
          }),
          codeMappingId: Schema.String.annotate({
            description: 'ID of the code mapping of the CODEOWNERS file',
          }),
          provider: Schema.String.annotate({
            description: "Provider of the repository's integration, such as github, or unknown",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          codeowners_id: Schema.String,
          raw: Schema.optionalKey(
            Schema.String.annotate({ description: 'The raw contents of the CODEOWNERS file.' }),
          ),
          codeMappingId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the code mapping used to translate repository paths to stack trace paths.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          codeMapping: Schema.optionalKey(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'ID of the code mapping' }),
              projectId: Schema.String.annotate({ description: 'ID of the project' }),
              projectSlug: Schema.String.annotate({ description: 'Slug of the project' }),
              repoId: Schema.String.annotate({ description: 'ID of the repository' }),
              repoName: Schema.String.annotate({ description: 'Name of the repository' }),
              integrationId: Schema.NullOr(Schema.String).annotate({
                description: "ID of the repository's integration",
              }),
              provider: Schema.NullOr(
                Schema.Struct({
                  key: Schema.String.annotate({
                    description: 'Key of the integration provider, such as github',
                  }),
                  slug: Schema.String.annotate({
                    description: 'Slug of the integration provider, same as key',
                  }),
                  name: Schema.String.annotate({
                    description: 'Display name of the integration provider',
                  }),
                  canAdd: Schema.Boolean.annotate({
                    description: 'Whether the integration can be installed from Sentry',
                  }),
                  canDisable: Schema.Boolean.annotate({
                    description:
                      'Whether the integration must be uninstalled from the provider instead of in Sentry',
                  }),
                  features: Schema.Array(Schema.String).annotate({
                    description:
                      'Features the integration provider supports, such as issue-basic or commits',
                  }),
                  aspects: Schema.Struct({
                    alerts: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          type: Schema.String.annotate({
                            description: 'Style of the alert, such as warning',
                          }),
                          icon: Schema.String.annotate({
                            description: 'Icon shown with the alert, such as icon-warning-sm',
                          }),
                          text: Schema.String.annotate({
                            description: 'Text of the alert, in Markdown',
                          }),
                        }),
                      ).annotate({ description: 'Alerts shown during setup' }),
                    ),
                    configure_integration: Schema.optionalKey(
                      Schema.Struct({
                        title: Schema.String.annotate({
                          description: 'Title of the configuration step',
                        }),
                      }).annotate({ description: 'Configuration step after install' }),
                    ),
                    directEnable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether the integration is enabled without an install flow',
                      }),
                    ),
                    disable_dialog: Schema.optionalKey(
                      Schema.Struct({
                        actionText: Schema.String.annotate({
                          description: "Label of the dialog's confirm button",
                        }),
                        body: Schema.String.annotate({ description: 'Text of the dialog' }),
                      }).annotate({
                        description: 'Dialog shown before the integration is disabled',
                      }),
                    ),
                    externalInstall: Schema.optionalKey(
                      Schema.Struct({
                        url: Schema.String.annotate({
                          description: 'URL to install the integration from, such as a marketplace',
                        }),
                        buttonText: Schema.String.annotate({
                          description: 'Label of the install button',
                        }),
                        noticeText: Schema.String.annotate({
                          description: 'Notice shown before the user leaves Sentry',
                        }),
                      }).annotate({
                        description:
                          "Where to install the integration when it's installed outside Sentry",
                      }),
                    ),
                    removal_dialog: Schema.optionalKey(
                      Schema.Struct({
                        actionText: Schema.String.annotate({
                          description: "Label of the dialog's confirm button",
                        }),
                        body: Schema.String.annotate({ description: 'Text of the dialog' }),
                      }).annotate({
                        description: 'Dialog shown before the integration is removed',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Extra provider details shown during setup, such as alerts and configuration instructions',
                  }),
                }),
              ).annotate({ description: "Provider of the repository's integration" }),
              stackRoot: Schema.String.annotate({
                description: 'Stack trace path prefix that the mapping replaces',
              }),
              sourceRoot: Schema.String.annotate({
                description: 'Repository path prefix that replaces the stack root',
              }),
              defaultBranch: Schema.NullOr(Schema.String).annotate({
                description: 'Branch to link source files on',
              }),
              automaticallyGenerated: Schema.Boolean.annotate({
                description: 'Whether Sentry created the mapping automatically',
              }),
              hasCodeOwner: Schema.Boolean.annotate({
                description: 'Whether the mapping has a CODEOWNERS file linked',
              }),
            }).annotate({
              description:
                'Code mapping of the CODEOWNERS file. Only set when expand includes codeMapping',
            }),
          ),
          ownershipSyntax: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'CODEOWNERS rules translated to Sentry ownership rules. Only set when expand includes ownershipSyntax',
            }),
          ),
          errors: Schema.optionalKey(
            Schema.Struct({
              missing_user_emails: Schema.Array(Schema.String).annotate({
                description: 'Email owners in the CODEOWNERS file with no matching Sentry user',
              }),
              missing_external_users: Schema.Array(Schema.String).annotate({
                description: 'User owners in the CODEOWNERS file with no external user mapping',
              }),
              missing_external_teams: Schema.Array(Schema.String).annotate({
                description: 'Team owners in the CODEOWNERS file with no external team mapping',
              }),
              teams_without_access: Schema.Array(Schema.String).annotate({
                description: "Teams in the CODEOWNERS file that don't have access to the project",
              }),
              users_without_access: Schema.Array(Schema.String).annotate({
                description:
                  "Users in the CODEOWNERS file who aren't members of a team with access to the project",
              }),
            }).annotate({
              description:
                "Owners that couldn't be associated, by reason. Only set when expand includes errors",
            }),
          ),
          schema: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                $version: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Version of the ownership rules schema',
                }),
                rules: Schema.Array(
                  Schema.Struct({
                    matcher: Schema.Struct({
                      type: Schema.String.annotate({
                        description:
                          'What the rule matches on, path, module, url, codeowners or tags.<key>',
                      }),
                      pattern: Schema.String.annotate({
                        description: 'Pattern the value is matched against',
                      }),
                    }).annotate({ description: 'What the rule matches' }),
                    owners: Schema.Array(
                      Schema.Struct({
                        type: Schema.String.annotate({
                          description: 'Whether the owner is a user or a team',
                        }),
                        name: Schema.String.annotate({
                          description: 'Email of the user, or slug of the team',
                        }),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'ID of the user or team. Only set when the owner was resolved',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Owner as it appears in the API response (after identifier->name rename).',
                      }),
                    ).annotate({ description: 'Owners the rule assigns' }),
                  }),
                ).annotate({ description: 'Ownership rules, in order' }),
              }),
              Schema.Struct({}).annotate({
                description:
                  'Legacy CODEOWNERS records can have an empty schema before it is built.',
              }),
            ]).annotate({
              description:
                'Parsed rules of the CODEOWNERS file. Only set when expand includes hasTargetingContext',
            }),
          ),
          codeOwnersUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL of the CODEOWNERS file in the repository, or unknown. Only set when expand includes hasTargetingContext',
            }),
          ),
          id: Schema.String.annotate({ description: 'ID of the CODEOWNERS record' }),
          raw: Schema.String.annotate({ description: 'Contents of the CODEOWNERS file' }),
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the CODEOWNERS file was added (ISO 8601)' }),
          dateUpdated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the record was last updated (ISO 8601)' }),
          dateSynced: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({
            description:
              'When the file was last synced from the repository (ISO 8601). Null when it was never synced',
          }),
          codeMappingId: Schema.String.annotate({
            description: 'ID of the code mapping of the CODEOWNERS file',
          }),
          provider: Schema.String.annotate({
            description: "Provider of the repository's integration, such as github, or unknown",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          codeowners_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.String.annotate({ description: 'The ID of the filter.', readOnly: true }),
            dataType: Schema.Literals(['all', 'error', 'log', 'metric', 'span']).annotate({
              description:
                'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
            }),
            conditions: Schema.Array(
              Schema.Struct({
                type: Schema.Literals([
                  'error_type',
                  'error_message',
                  'log_message',
                  'metric_name',
                  'release',
                  'environment',
                  'ip_address',
                  'geo_country_code',
                ]).annotate({
                  description:
                    'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
                }),
                operator: Schema.optionalKey(
                  Schema.Literals([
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
                  ]).annotate({
                    description:
                      'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                  }),
                ),
                value: Schema.Array(Schema.String).annotate({
                  description:
                    'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
                }),
              }),
            ).annotate({
              description:
                "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
            }),
            dateCreated: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the filter was created.', readOnly: true }),
            dateUpdated: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the filter was last changed.', readOnly: true }),
            legacyFilter: Schema.NullOr(Schema.String).annotate({
              description:
                'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
              readOnly: true,
            }),
            name: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ),
              ).annotate({ description: 'A human-readable label for the filter.' }),
            ),
            active: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether the filter drops matching data. An inactive filter is kept but ignored.',
              }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          id: Schema.String.annotate({ description: 'The ID of the filter.', readOnly: true }),
          dataType: Schema.Literals(['all', 'error', 'log', 'metric', 'span']).annotate({
            description:
              'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
          }),
          conditions: Schema.Array(
            Schema.Struct({
              type: Schema.Literals([
                'error_type',
                'error_message',
                'log_message',
                'metric_name',
                'release',
                'environment',
                'ip_address',
                'geo_country_code',
              ]).annotate({
                description:
                  'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
              }),
              operator: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description:
                    'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                }),
              ),
              value: Schema.Array(Schema.String).annotate({
                description:
                  'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
              }),
            }),
          ).annotate({
            description:
              "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          }),
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the filter was created.', readOnly: true }),
          dateUpdated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the filter was last changed.', readOnly: true }),
          legacyFilter: Schema.NullOr(Schema.String).annotate({
            description:
              'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
            readOnly: true,
          }),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            ).annotate({ description: 'A human-readable label for the filter.' }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the filter drops matching data. An inactive filter is kept but ignored.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the filter.', readOnly: true }),
          dataType: Schema.Literals(['all', 'error', 'log', 'metric', 'span']).annotate({
            description:
              'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
          }),
          conditions: Schema.Array(
            Schema.Struct({
              type: Schema.Literals([
                'error_type',
                'error_message',
                'log_message',
                'metric_name',
                'release',
                'environment',
                'ip_address',
                'geo_country_code',
              ]).annotate({
                description:
                  'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
              }),
              operator: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description:
                    'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                }),
              ),
              value: Schema.Array(Schema.String).annotate({
                description:
                  'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
              }),
            }),
          ).annotate({
            description:
              "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          }),
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the filter was created.', readOnly: true }),
          dateUpdated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the filter was last changed.', readOnly: true }),
          legacyFilter: Schema.NullOr(Schema.String).annotate({
            description:
              'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
            readOnly: true,
          }),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            ).annotate({ description: 'A human-readable label for the filter.' }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the filter drops matching data. An inactive filter is kept but ignored.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          filter_id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the filter.', readOnly: true }),
          dataType: Schema.Literals(['all', 'error', 'log', 'metric', 'span']).annotate({
            description:
              'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
          }),
          conditions: Schema.Array(
            Schema.Struct({
              type: Schema.Literals([
                'error_type',
                'error_message',
                'log_message',
                'metric_name',
                'release',
                'environment',
                'ip_address',
                'geo_country_code',
              ]).annotate({
                description:
                  'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
              }),
              operator: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description:
                    'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                }),
              ),
              value: Schema.Array(Schema.String).annotate({
                description:
                  'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
              }),
            }),
          ).annotate({
            description:
              "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          }),
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the filter was created.', readOnly: true }),
          dateUpdated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the filter was last changed.', readOnly: true }),
          legacyFilter: Schema.NullOr(Schema.String).annotate({
            description:
              'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
            readOnly: true,
          }),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            ).annotate({ description: 'A human-readable label for the filter.' }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the filter drops matching data. An inactive filter is kept but ignored.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          filter_id: Schema.String,
          id: Schema.String.annotate({ description: 'The ID of the filter.', readOnly: true }),
          dataType: Schema.Literals(['all', 'error', 'log', 'metric', 'span']).annotate({
            description:
              'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
          }),
          conditions: Schema.Array(
            Schema.Struct({
              type: Schema.Literals([
                'error_type',
                'error_message',
                'log_message',
                'metric_name',
                'release',
                'environment',
                'ip_address',
                'geo_country_code',
              ]).annotate({
                description:
                  'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
              }),
              operator: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description:
                    'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                }),
              ),
              value: Schema.Array(Schema.String).annotate({
                description:
                  'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
              }),
            }),
          ).annotate({
            description:
              "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          }),
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the filter was created.', readOnly: true }),
          dateUpdated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the filter was last changed.', readOnly: true }),
          legacyFilter: Schema.NullOr(Schema.String).annotate({
            description:
              'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
            readOnly: true,
          }),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            ).annotate({ description: 'A human-readable label for the filter.' }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the filter drops matching data. An inactive filter is kept but ignored.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the filter.', readOnly: true }),
          dataType: Schema.Literals(['all', 'error', 'log', 'metric', 'span']).annotate({
            description:
              'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
          }),
          conditions: Schema.Array(
            Schema.Struct({
              type: Schema.Literals([
                'error_type',
                'error_message',
                'log_message',
                'metric_name',
                'release',
                'environment',
                'ip_address',
                'geo_country_code',
              ]).annotate({
                description:
                  'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
              }),
              operator: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description:
                    'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                }),
              ),
              value: Schema.Array(Schema.String).annotate({
                description:
                  'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
              }),
            }),
          ).annotate({
            description:
              "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          }),
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the filter was created.', readOnly: true }),
          dateUpdated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the filter was last changed.', readOnly: true }),
          legacyFilter: Schema.NullOr(Schema.String).annotate({
            description:
              'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
            readOnly: true,
          }),
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            ).annotate({ description: 'A human-readable label for the filter.' }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the filter drops matching data. An inactive filter is kept but ignored.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          filter_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          visibility: Schema.Literals(['all', 'hidden', 'visible']).pipe(
            Schema.withDecodingDefault(Effect.succeed('visible')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
              description: 'ID of the environment',
            }),
            name: Schema.String.annotate({ description: 'Name of the environment' }),
            isHidden: Schema.Boolean.annotate({
              description: 'Whether the environment is hidden in the project',
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          environmentNames: Schema.Array(Schema.String)
            .check(Schema.isMaxLength(1000))
            .annotate({ description: 'List of environment names to update. Maximum 1000.' }),
          isHidden: Schema.Boolean.annotate({
            description: 'Specify `true` to hide or `false` to show the specified environments.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
              description: 'ID of the environment',
            }),
            name: Schema.String.annotate({ description: 'Name of the environment' }),
            isHidden: Schema.Boolean.annotate({
              description: 'Whether the environment is hidden in the project',
            }),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          environment: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
            description: 'ID of the environment',
          }),
          name: Schema.String.annotate({ description: 'Name of the environment' }),
          isHidden: Schema.Boolean.annotate({
            description: 'Whether the environment is hidden in the project',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          environment: Schema.String,
          isHidden: Schema.Boolean.annotate({
            description:
              'Specify `true` to make the environment visible or `false` to make the environment hidden.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
            description: 'ID of the environment',
          }),
          name: Schema.String.annotate({ description: 'Name of the environment' }),
          isHidden: Schema.Boolean.annotate({
            description: 'Whether the environment is hidden in the project',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          statsPeriod: Schema.optionalKey(Schema.String),
          statsPeriodStart: Schema.optionalKey(Schema.String),
          statsPeriodEnd: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          full: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          sample: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)).annotate({
              description: 'ID of the event',
            }),
            'event.type': Schema.String.annotate({
              description: 'Event type, such as error, default or transaction',
            }),
            groupID: Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9]+$/))).annotate({
              description: 'ID of the issue the event belongs to',
            }),
            eventID: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)).annotate({
              description: 'ID of the event',
            }),
            projectID: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
              description: 'ID of the project the event belongs to',
            }),
            message: Schema.String.annotate({ description: 'Event message' }),
            title: Schema.String.annotate({ description: 'Event title' }),
            location: Schema.NullOr(Schema.String).annotate({
              description: 'Source location of the event, such as a file and line',
            }),
            culprit: Schema.NullOr(Schema.String).annotate({
              description: 'Function or module that caused the event',
            }),
            user: Schema.NullOr(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'ID the SDK sent for the user',
                  }),
                ),
                email: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Email address of the user',
                  }),
                ),
                username: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Username of the user' }),
                ),
                ip_address: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'IP address of the user' }),
                ),
                name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Name of the user' }),
                ),
                geo: Schema.optionalKey(
                  Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
                    description:
                      'Location of the user, with keys such as country_code, city and region',
                  }),
                ),
                data: Schema.optionalKey(
                  Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
                    description: 'Extra data the SDK sent about the user',
                  }),
                ),
              }),
            ).annotate({ description: 'User context of the event' }),
            tags: Schema.Array(
              Schema.Struct({
                query: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Search query that matches this tag\'s user, such as user.email:"user@example.com". Only set for user tags',
                  }),
                ),
                key: Schema.String.annotate({ description: 'Tag key' }),
                value: Schema.String.annotate({ description: 'Tag value' }),
              }),
            ).annotate({ description: 'Tags attached to the event' }),
            platform: Schema.NullOr(Schema.String).annotate({
              description: 'Platform of the event, such as python or javascript',
            }),
            dateCreated: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the event occurred (ISO 8601)' }),
            crashFile: Schema.NullOr(Schema.String).annotate({
              description: 'Crash report attachment of the event, if any',
            }),
            metadata: Schema.Struct({
              title: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Title of default and issue platform events',
                }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Exception value, or the subtitle of an issue',
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ description: 'Exception type of error events' }),
              ),
              synthetic: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
                }),
              ),
              filename: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'File of the frame where the error happened',
                }),
              ),
              function: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Function of the frame where the error happened',
                }),
              ),
              message: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Message of default, security and feedback events',
                }),
              ),
              uri: Schema.optionalKey(
                Schema.String.annotate({ description: 'URI that a CSP report blocked' }),
              ),
              directive: Schema.optionalKey(
                Schema.String.annotate({ description: 'CSP directive that was violated' }),
              ),
              origin: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Host name of HPKP, Expect-CT and Expect-Staple reports',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the person who sent user feedback',
                }),
              ),
              contact_email: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Email of the person who sent user feedback',
                }),
              ),
              source: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Where user feedback came from, such as a widget',
                }),
              ),
              in_app_frame_mix: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Whether the stacktrace has in-app frames, system frames or both',
                }),
              ),
              stripped_crash: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether a crash report was dropped because the issue already stores the most allowed',
                }),
              ),
              sdk: Schema.optionalKey(
                Schema.Struct({
                  name: Schema.String.annotate({ description: 'Name of the SDK, or unknown' }),
                  name_normalized: Schema.String.annotate({
                    description: 'Name of the SDK, normalized for grouping',
                  }),
                }).annotate({ description: "SDK of the issue's first event" }),
              ),
              severity: Schema.optionalKey(
                Schema.Number.annotate({
                  description: "Severity score of the issue's first event",
                }),
              ),
              severity_reason: Schema.optionalKey(
                Schema.String.annotate({ description: 'Why the severity score is what it is' }),
              ),
              initial_priority: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Priority the issue was created with',
                }),
              ),
            }).annotate({ description: 'Event metadata' }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          event_id: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
          environment: Schema.optionalKey(Schema.Array(Schema.String)),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          statsPeriod: Schema.optionalKey(Schema.String),
          statsPeriodStart: Schema.optionalKey(Schema.String),
          statsPeriodEnd: Schema.optionalKey(Schema.String),
          collapse: Schema.optionalKey(Schema.Array(Schema.Literal('adjacentEvents'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)).annotate({
            description: 'ID of the event',
          }),
          groupID: Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9]+$/))).annotate({
            description: 'ID of the issue the event belongs to',
          }),
          eventID: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)).annotate({
            description: 'ID of the event',
          }),
          projectID: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
            description: 'ID of the project the event belongs to',
          }),
          message: Schema.NullOr(Schema.String).annotate({ description: 'Event message' }),
          title: Schema.String.annotate({ description: 'Event title' }),
          location: Schema.NullOr(Schema.String).annotate({
            description: 'Source location of the event, such as a file and line',
          }),
          platform: Schema.NullOr(Schema.String).annotate({
            description: 'Platform of the event, such as python or javascript',
          }),
          dateReceived: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({ description: 'When Sentry received the event (ISO 8601)' }),
          size: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Size of the event payload in bytes',
          }),
          entries: Schema.Array(Schema.Unknown).annotate({
            description:
              'Event interfaces, such as exception, breadcrumbs and request, each with a type and data',
          }),
          dist: Schema.NullOr(Schema.String).annotate({
            description: 'Distribution of the release the event was sent with',
          }),
          packages: Schema.Record(Schema.String, Schema.NullOr(Schema.String)).annotate({
            description:
              'Modules loaded when the event occurred, keyed by module name with their versions',
          }),
          type: Schema.Literals([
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
          ]).annotate({ description: 'Event type, such as error, default or transaction' }),
          metadata: Schema.Struct({
            title: Schema.optionalKey(
              Schema.String.annotate({ description: 'Title of default and issue platform events' }),
            ),
            value: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Exception value, or the subtitle of an issue',
              }),
            ),
            type: Schema.optionalKey(
              Schema.String.annotate({ description: 'Exception type of error events' }),
            ),
            synthetic: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
              }),
            ),
            filename: Schema.optionalKey(
              Schema.String.annotate({ description: 'File of the frame where the error happened' }),
            ),
            function: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Function of the frame where the error happened',
              }),
            ),
            message: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Message of default, security and feedback events',
              }),
            ),
            uri: Schema.optionalKey(
              Schema.String.annotate({ description: 'URI that a CSP report blocked' }),
            ),
            directive: Schema.optionalKey(
              Schema.String.annotate({ description: 'CSP directive that was violated' }),
            ),
            origin: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Host name of HPKP, Expect-CT and Expect-Staple reports',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Name of the person who sent user feedback' }),
            ),
            contact_email: Schema.optionalKey(
              Schema.String.annotate({ description: 'Email of the person who sent user feedback' }),
            ),
            source: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Where user feedback came from, such as a widget',
              }),
            ),
            in_app_frame_mix: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Whether the stacktrace has in-app frames, system frames or both',
              }),
            ),
            stripped_crash: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether a crash report was dropped because the issue already stores the most allowed',
              }),
            ),
            sdk: Schema.optionalKey(
              Schema.Struct({
                name: Schema.String.annotate({ description: 'Name of the SDK, or unknown' }),
                name_normalized: Schema.String.annotate({
                  description: 'Name of the SDK, normalized for grouping',
                }),
              }).annotate({ description: "SDK of the issue's first event" }),
            ),
            severity: Schema.optionalKey(
              Schema.Number.annotate({ description: "Severity score of the issue's first event" }),
            ),
            severity_reason: Schema.optionalKey(
              Schema.String.annotate({ description: 'Why the severity score is what it is' }),
            ),
            initial_priority: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Priority the issue was created with',
              }),
            ),
          }).annotate({ description: 'Event metadata' }),
          occurrence: Schema.Union([
            Schema.Struct({
              id: Schema.String.annotate({ description: 'ID of the occurrence' }),
              projectId: Schema.Number.check(Schema.isInt()).annotate({
                description: 'ID of the project',
              }),
              eventId: Schema.String.annotate({
                description: 'ID of the event the occurrence belongs to',
              }),
              fingerprint: Schema.Array(Schema.String).annotate({
                description: 'Fingerprint that groups the occurrence into an issue',
              }),
              issueTitle: Schema.String.annotate({ description: 'Title of the issue' }),
              subtitle: Schema.String.annotate({ description: 'Subtitle of the issue' }),
              resourceId: Schema.NullOr(Schema.String).annotate({
                description:
                  'ID of the resource the occurrence is about, such as a monitor. Null when not set',
              }),
              evidenceDisplay: Schema.Array(
                Schema.Struct({
                  name: Schema.String.annotate({ description: 'Name of the evidence' }),
                  value: Schema.String.annotate({ description: 'Value of the evidence' }),
                  important: Schema.Boolean.annotate({
                    description:
                      'Whether to show the evidence first. At most one evidence of an occurrence is important',
                  }),
                }),
              ).annotate({ description: 'Evidence to show on the issue' }),
              detectionTime: Schema.Number.annotate({
                description: 'When the problem was detected, as a Unix timestamp in seconds',
              }),
              level: Schema.NullOr(Schema.String).annotate({
                description: 'Level of the occurrence, such as error or warning',
              }),
              culprit: Schema.NullOr(Schema.String).annotate({
                description: 'Culprit of the occurrence',
              }),
              assignee: Schema.NullOr(Schema.String).annotate({
                description: 'Actor the issue is assigned to, such as user:1 or team:1',
              }),
              priority: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Initial priority of the issue: 25 low, 50 medium or 75 high',
              }),
              type: Schema.Literal(8001).annotate({
                description: 'Group type ID of metric issues, always 8001',
              }),
              evidenceData: Schema.Struct({
                detectorId: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'ID of the detector that created the occurrence',
                }),
                alertId: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    "ID of the metric alert rule the detector replaces. Null when there's none",
                }),
                value: Schema.Union([
                  Schema.Number,
                  Schema.Struct({
                    value: Schema.Number.annotate({
                      description: 'Metric value the anomaly detection model scored',
                    }),
                    sourceId: Schema.String.annotate({
                      description: 'ID of the data source that produced the value',
                    }),
                    subscriptionId: Schema.String.annotate({
                      description: 'ID of the query subscription that produced the value',
                    }),
                    timestamp: Schema.String.annotate({
                      description: 'When the value was measured',
                    }),
                  }),
                  Schema.NullOr(Schema.Null),
                ]).annotate({
                  description:
                    'Metric value that triggered the detector, or the anomaly detection result for dynamic detectors',
                }),
                dataPacketSourceId: Schema.String.annotate({
                  description: 'ID of the query subscription that sent the data',
                }),
                conditions: Schema.Array(
                  Schema.Struct({
                    id: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'ID of the detector condition',
                    }),
                    type: Schema.String.annotate({
                      description: 'Type of the condition, such as gt, lt or anomaly_detection',
                    }),
                    comparison: Schema.Union([
                      Schema.Number,
                      Schema.Struct({
                        sensitivity: Schema.Literals(['low', 'medium', 'high']).annotate({
                          description: 'How sensitive the anomaly detection is',
                        }),
                        seasonality: Schema.Literals([
                          'auto',
                          'hourly',
                          'daily',
                          'weekly',
                          'hourly_daily',
                          'hourly_weekly',
                          'hourly_daily_weekly',
                          'daily_weekly',
                        ]).annotate({
                          description: 'Seasonality the anomaly detection model uses',
                        }),
                        thresholdType: Schema.Literals([0, 1, 2]).annotate({
                          description:
                            'Direction of anomalies to detect: 0 above, 1 below, 2 above and below',
                        }),
                      }),
                    ]).annotate({
                      description:
                        'Threshold the value is compared with, or the anomaly detection settings for an anomaly_detection condition',
                    }),
                    conditionResult: Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Priority the detector reports when the condition matches: 0 ok, 25 low, 50 medium or 75 high',
                    }),
                  }),
                ).annotate({ description: 'Conditions of the detector' }),
                config: Schema.Struct({
                  detectionType: Schema.Literals(['static', 'percent', 'dynamic']).annotate({
                    description:
                      'How the detector evaluates the metric: static thresholds, percent change or dynamic anomaly detection',
                  }),
                  comparisonDelta: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description:
                        'Time window in seconds that a percent change detector compares with',
                    }),
                  ),
                }).annotate({ description: 'Configuration of the detector' }),
                dataSources: Schema.Array(
                  Schema.Struct({
                    id: Schema.String.annotate({ description: 'ID of the data source' }),
                    organizationId: Schema.String.annotate({
                      description: 'ID of the organization',
                    }),
                    type: Schema.String.annotate({
                      description: 'Type of the data source, such as snuba_query_subscription',
                    }),
                    sourceId: Schema.String.annotate({
                      description: 'ID of the source object, such as the query subscription',
                    }),
                    queryObj: Schema.Struct({
                      id: Schema.String.annotate({ description: 'ID of the query subscription' }),
                      status: Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Status of the subscription: 0 active, 1 creating, 2 updating, 3 deleting or 4 disabled',
                      }),
                      subscription: Schema.NullOr(Schema.String).annotate({
                        description:
                          "ID of the subscription in Snuba. Null while it's being created",
                      }),
                      snubaQuery: Schema.Struct({
                        id: Schema.String.annotate({ description: 'ID of the query' }),
                        dataset: Schema.String.annotate({
                          description:
                            'Dataset the query runs on, such as events or events_analytics_platform',
                        }),
                        query: Schema.String.annotate({
                          description: 'Search query that filters the data',
                        }),
                        aggregate: Schema.String.annotate({
                          description: 'Aggregate function the query computes, such as count()',
                        }),
                        timeWindow: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Time window of the query in seconds',
                        }),
                        environment: Schema.NullOr(Schema.String).annotate({
                          description:
                            'Environment the query is limited to. Null for all environments',
                        }),
                        eventTypes: Schema.Array(Schema.String).annotate({
                          description:
                            'Event types the query includes, such as error or transaction',
                        }),
                        extrapolationMode: Schema.NullOr(Schema.String).annotate({
                          description:
                            'How sampled data is extrapolated, unknown, none, client_and_server_weighted or server_weighted. Null when not set',
                        }),
                      }).annotate({ description: 'Query the subscription runs' }),
                    }).annotate({ description: 'Query subscription the data source reads' }),
                  }),
                ).annotate({ description: 'Data sources of the detector' }),
              }).annotate({ description: 'Detector and query that created the occurrence' }),
            }).annotate({
              description:
                'A metric issue occurrence. `evidenceData` describes the detector and query that fired.',
            }),
            Schema.Struct({
              id: Schema.String.annotate({ description: 'ID of the occurrence' }),
              projectId: Schema.Number.check(Schema.isInt()).annotate({
                description: 'ID of the project',
              }),
              eventId: Schema.String.annotate({
                description: 'ID of the event the occurrence belongs to',
              }),
              fingerprint: Schema.Array(Schema.String).annotate({
                description: 'Fingerprint that groups the occurrence into an issue',
              }),
              issueTitle: Schema.String.annotate({ description: 'Title of the issue' }),
              subtitle: Schema.String.annotate({ description: 'Subtitle of the issue' }),
              resourceId: Schema.NullOr(Schema.String).annotate({
                description:
                  'ID of the resource the occurrence is about, such as a monitor. Null when not set',
              }),
              evidenceDisplay: Schema.Array(
                Schema.Struct({
                  name: Schema.String.annotate({ description: 'Name of the evidence' }),
                  value: Schema.String.annotate({ description: 'Value of the evidence' }),
                  important: Schema.Boolean.annotate({
                    description:
                      'Whether to show the evidence first. At most one evidence of an occurrence is important',
                  }),
                }),
              ).annotate({ description: 'Evidence to show on the issue' }),
              detectionTime: Schema.Number.annotate({
                description: 'When the problem was detected, as a Unix timestamp in seconds',
              }),
              level: Schema.NullOr(Schema.String).annotate({
                description: 'Level of the occurrence, such as error or warning',
              }),
              culprit: Schema.NullOr(Schema.String).annotate({
                description: 'Culprit of the occurrence',
              }),
              assignee: Schema.NullOr(Schema.String).annotate({
                description: 'Actor the issue is assigned to, such as user:1 or team:1',
              }),
              priority: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Initial priority of the issue: 25 low, 50 medium or 75 high',
              }),
              type: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Group type ID of the occurrence',
              }),
              evidenceData: Schema.Record(Schema.String, Schema.Unknown).annotate({
                description: 'Data of the occurrence. Its keys depend on the group type',
              }),
            }).annotate({
              description: 'An issue occurrence of any type. `evidenceData` keys are camelCase.',
            }),
            Schema.NullOr(Schema.Null),
          ]).annotate({
            description:
              'Issue occurrence data for events in non-error issues, such as performance issues. Null otherwise',
          }),
          _meta: Schema.Record(Schema.String, Schema.Unknown).annotate({
            description:
              "Metadata about changes Sentry made to the event's fields, such as data scrubbing or trimming",
          }),
          user: Schema.NullOr(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'ID the SDK sent for the user',
                }),
              ),
              email: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'Email address of the user' }),
              ),
              username: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'Username of the user' }),
              ),
              ip_address: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'IP address of the user' }),
              ),
              name: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'Name of the user' }),
              ),
              geo: Schema.optionalKey(
                Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
                  description:
                    'Location of the user, with keys such as country_code, city and region',
                }),
              ),
              data: Schema.optionalKey(
                Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
                  description: 'Extra data the SDK sent about the user',
                }),
              ),
            }),
          ).annotate({ description: 'User context of the event' }),
          tags: Schema.Array(
            Schema.Struct({
              query: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Search query that matches this tag\'s user, such as user.email:"user@example.com". Only set for user tags',
                }),
              ),
              key: Schema.String.annotate({ description: 'Tag key' }),
              value: Schema.String.annotate({ description: 'Tag value' }),
            }),
          ).annotate({ description: 'Tags attached to the event' }),
          contexts: Schema.NullOr(
            Schema.Record(
              Schema.String,
              Schema.Union([
                Schema.Struct({
                  app_build: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Internal build ID as it appears on the platform.',
                    }),
                  ),
                  app_identifier: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Version-independent application identifier, often a dotted bundle ID.',
                    }),
                  ),
                  app_memory: Schema.optionalKey(
                    Schema.Union([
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
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        ),
                      Schema.String,
                      Schema.NullOr(Schema.Null),
                    ]).annotate({
                      description: 'Amount of memory used by the application in bytes.',
                    }),
                  ),
                  app_name: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Application name as it appears on the platform.',
                    }),
                  ),
                  app_start_time: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Start time of the app.\n\n Formatted UTC timestamp when the user started the application.',
                    }),
                  ),
                  app_version: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Application version as it appears on the platform.',
                    }),
                  ),
                  build_type: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'String identifying the kind of build. For example, `testflight`.',
                    }),
                  ),
                  device_app_hash: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Application-specific device identifier.',
                    }),
                  ),
                  in_foreground: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description:
                        "A flag indicating whether the app is in foreground or not. An app is in foreground when it's visible to the user.",
                    }),
                  ),
                  view_names: Schema.optionalKey(
                    Schema.NullOr(Schema.Array(Schema.NullOr(Schema.String))).annotate({
                      description: 'The names of the currently visible views.',
                    }),
                  ),
                  type: Schema.Literal('app').annotate({ description: 'Type of the context' }),
                }).annotate({
                  description:
                    'Application information.\n\n App context describes the application. As opposed to the runtime, this is the actual\n application that was running and carries metadata about the current session.',
                }),
                Schema.Struct({
                  name: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Display name of the browser application.',
                    }),
                  ),
                  version: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Version string of the browser.',
                    }),
                  ),
                  type: Schema.Literal('browser').annotate({ description: 'Type of the context' }),
                }).annotate({ description: 'Web browser information.' }),
                Schema.Struct({
                  type: Schema.Literal('default').annotate({ description: 'Type of the context' }),
                }),
                Schema.Struct({
                  arch: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Native cpu architecture of the device.',
                    }),
                  ),
                  battery_level: Schema.optionalKey(
                    Schema.Union([
                      Schema.Number,
                      Schema.String,
                      Schema.NullOr(Schema.Null),
                    ]).annotate({
                      description:
                        'Current battery level in %.\n\n If the device has a battery, this can be a floating point value defining the battery level\n (in the range 0-100).',
                    }),
                  ),
                  battery_status: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        "Status of the device's battery.\n\n For example, `Unknown`, `Charging`, `Discharging`, `NotCharging`, `Full`.",
                    }),
                  ),
                  boot_time: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Indicator when the device was booted.',
                    }),
                  ),
                  brand: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'Brand of the device.' }),
                  ),
                  charging: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Whether the device was charging or not.',
                    }),
                  ),
                  cpu_description: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'CPU description.\n\n For example, Intel(R) Core(TM)2 Quad CPU Q6600 @ 2.40GHz.',
                    }),
                  ),
                  device_type: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Kind of device the application is running on.\n\n For example, `Unknown`, `Handheld`, `Console`, `Desktop`.',
                    }),
                  ),
                  device_unique_identifier: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Unique device identifier.',
                    }),
                  ),
                  external_free_storage: Schema.optionalKey(
                    Schema.Union([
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
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        ),
                      Schema.String,
                      Schema.NullOr(Schema.Null),
                    ]).annotate({
                      description:
                        'Free size of the attached external storage in bytes (eg: android SDK card).',
                    }),
                  ),
                  external_storage_size: Schema.optionalKey(
                    Schema.Union([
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
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        ),
                      Schema.String,
                      Schema.NullOr(Schema.Null),
                    ]).annotate({
                      description:
                        'Total size of the attached external storage in bytes (eg: android SDK card).',
                    }),
                  ),
                  family: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Family of the device model.\n\n This is usually the common part of model names across generations. For instance, `iPhone`\n would be a reasonable family, so would be `Samsung Galaxy`.',
                    }),
                  ),
                  free_memory: Schema.optionalKey(
                    Schema.Union([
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
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        ),
                      Schema.String,
                      Schema.NullOr(Schema.Null),
                    ]).annotate({ description: 'How much memory is still available in bytes.' }),
                  ),
                  free_storage: Schema.optionalKey(
                    Schema.Union([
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
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        ),
                      Schema.String,
                      Schema.NullOr(Schema.Null),
                    ]).annotate({ description: 'How much storage is free in bytes.' }),
                  ),
                  locale: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'ISO 639-1 code of the locale the device is set to.',
                    }),
                  ),
                  low_memory: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Whether the device was low on memory.',
                    }),
                  ),
                  manufacturer: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Manufacturer of the device.',
                    }),
                  ),
                  memory_size: Schema.optionalKey(
                    Schema.Union([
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
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        ),
                      Schema.String,
                      Schema.NullOr(Schema.Null),
                    ]).annotate({ description: 'Total memory available in bytes.' }),
                  ),
                  model: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Device model.\n\n This, for example, can be `Samsung Galaxy S3`.',
                    }),
                  ),
                  model_id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Device model (internal identifier).\n\n An internal hardware revision to identify the device exactly.',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'Name of the device.' }),
                  ),
                  online: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Whether the device was online or not.',
                    }),
                  ),
                  orientation: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Current screen orientation.\n\n This can be a string `portrait` or `landscape` to define the orientation of a device.',
                    }),
                  ),
                  processor_count: Schema.optionalKey(
                    Schema.Union([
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
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        ),
                      Schema.String,
                      Schema.NullOr(Schema.Null),
                    ]).annotate({
                      description: 'Number of "logical processors".\n\n For example, 8.',
                    }),
                  ),
                  processor_frequency: Schema.optionalKey(
                    Schema.Union([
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
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        ),
                      Schema.String,
                      Schema.NullOr(Schema.Null),
                    ]).annotate({
                      description:
                        'Processor frequency in MHz.\n\n Note that the actual CPU frequency might vary depending on current load and\n power conditions, especially on low-powered devices like phones and laptops.',
                    }),
                  ),
                  screen_density: Schema.optionalKey(
                    Schema.Union([
                      Schema.Number,
                      Schema.String,
                      Schema.NullOr(Schema.Null),
                    ]).annotate({ description: 'Device screen density.' }),
                  ),
                  screen_dpi: Schema.optionalKey(
                    Schema.Union([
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
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        ),
                      Schema.String,
                      Schema.NullOr(Schema.Null),
                    ]).annotate({ description: 'Screen density as dots-per-inch.' }),
                  ),
                  screen_height_pixels: Schema.optionalKey(
                    Schema.Union([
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
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        ),
                      Schema.String,
                      Schema.NullOr(Schema.Null),
                    ]).annotate({ description: 'Height of the screen in pixels.' }),
                  ),
                  screen_resolution: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Device screen resolution.\n\n (e.g.: 800x600, 3040x1444)',
                    }),
                  ),
                  screen_width_pixels: Schema.optionalKey(
                    Schema.Union([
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
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        ),
                      Schema.String,
                      Schema.NullOr(Schema.Null),
                    ]).annotate({ description: 'Width of the screen in pixels.' }),
                  ),
                  simulator: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Simulator/prod indicator.',
                    }),
                  ),
                  storage_size: Schema.optionalKey(
                    Schema.Union([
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
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        ),
                      Schema.String,
                      Schema.NullOr(Schema.Null),
                    ]).annotate({ description: 'Total storage size of the device in bytes.' }),
                  ),
                  supports_accelerometer: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Whether the accelerometer is available on the device.',
                    }),
                  ),
                  supports_audio: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Whether audio is available on the device.',
                    }),
                  ),
                  supports_gyroscope: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Whether the gyroscope is available on the device.',
                    }),
                  ),
                  supports_location_service: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Whether location support is available on the device.',
                    }),
                  ),
                  supports_vibration: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Whether vibration is available on the device.',
                    }),
                  ),
                  timezone: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Timezone of the device.',
                    }),
                  ),
                  usable_memory: Schema.optionalKey(
                    Schema.Union([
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
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        ),
                      Schema.String,
                      Schema.NullOr(Schema.Null),
                    ]).annotate({ description: 'How much memory is usable for the app in bytes.' }),
                  ),
                  uuid: Schema.optionalKey(
                    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                      description: 'UUID of the device.',
                    }),
                  ),
                  type: Schema.Literal('device').annotate({ description: 'Type of the context' }),
                }).annotate({
                  description:
                    'Device information.\n\n Device context describes the device that caused the event. This is most appropriate for mobile\n applications.',
                }),
                Schema.Struct({
                  api_type: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'The device low-level API type.\n\n Examples: `"Apple Metal"` or `"Direct3D11"`',
                    }),
                  ),
                  graphics_shader_level: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Approximate "shader capability" level of the graphics device.\n\n For Example: Shader Model 2.0, OpenGL ES 3.0, Metal / OpenGL ES 3.1, 27 (unknown)',
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
                      description: 'The PCI identifier of the graphics device.',
                    }),
                  ),
                  max_texture_size: Schema.optionalKey(
                    Schema.Union([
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
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        ),
                      Schema.String,
                      Schema.NullOr(Schema.Null),
                    ]).annotate({
                      description:
                        'Largest size of a texture that is supported by the graphics hardware.\n\n For Example: 16384',
                    }),
                  ),
                  memory_size: Schema.optionalKey(
                    Schema.Union([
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
                          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                          Schema.isGreaterThanOrEqualToBigInt(0n),
                        ),
                      Schema.String,
                      Schema.NullOr(Schema.Null),
                    ]).annotate({ description: 'The total GPU memory available in Megabytes.' }),
                  ),
                  multi_threaded_rendering: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Whether the GPU has multi-threaded rendering or not.',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'The name of the graphics device.',
                    }),
                  ),
                  npot_support: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'The Non-Power-Of-Two support.',
                    }),
                  ),
                  supports_compute_shaders: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Whether compute shaders are available on the device.',
                    }),
                  ),
                  supports_draw_call_instancing: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Whether GPU draw call instancing is supported.',
                    }),
                  ),
                  supports_geometry_shaders: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Whether geometry shaders are available on the device.',
                    }),
                  ),
                  supports_ray_tracing: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Whether ray tracing is available on the device.',
                    }),
                  ),
                  vendor_id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'The PCI vendor identifier of the graphics device.',
                    }),
                  ),
                  vendor_name: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'The vendor name as reported by the graphics device.',
                    }),
                  ),
                  version: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'The Version of the graphics device.',
                    }),
                  ),
                  type: Schema.Literal('gpu').annotate({ description: 'Type of the context' }),
                }).annotate({
                  description:
                    'GPU information.\n\n Example:\n\n ```json\n "gpu": {\n   "name": "AMD Radeon Pro 560",\n   "vendor_name": "Apple",\n   "memory_size": 4096,\n   "api_type": "Metal",\n   "multi_threaded_rendering": true,\n   "version": "Metal",\n   "npot_support": "Full"\n }\n ```',
                }),
                Schema.Struct({
                  type: Schema.Literal('monitor').annotate({ description: 'Type of the context' }),
                }).annotate({ description: 'Monitor information.' }),
                Schema.Struct({
                  build: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Internal build number of the operating system.',
                    }),
                  ),
                  kernel_version: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Current kernel version.\n\n This is typically the entire output of the `uname` syscall.',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Name of the operating system.',
                    }),
                  ),
                  raw_description: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Unprocessed operating system info.\n\n An unprocessed description string obtained by the operating system. For some well-known\n runtimes, Sentry will attempt to parse `name` and `version` from this string, if they are\n not explicitly given.',
                    }),
                  ),
                  rooted: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description: 'Indicator if the OS is rooted (mobile mostly).',
                    }),
                  ),
                  version: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Version of the operating system.',
                    }),
                  ),
                  type: Schema.Literal('os').annotate({ description: 'Type of the context' }),
                }).annotate({
                  description:
                    'Operating system information.\n\n OS context describes the operating system on which the event was created. In web contexts, this\n is the operating system of the browser (generally pulled from the User-Agent string).',
                }),
                Schema.Struct({
                  attributes: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Record(
                        Schema.String,
                        Schema.Union([
                          Schema.String,
                          Schema.Boolean,
                          Schema.Number.check(Schema.isInt()),
                          Schema.Number,
                          Schema.Array(
                            Schema.Union([
                              Schema.String,
                              Schema.Boolean,
                              Schema.Number.check(Schema.isInt()),
                              Schema.Number,
                            ]),
                          ),
                        ]),
                      ),
                    ).annotate({
                      description:
                        'Attributes of the OpenTelemetry span that maps to a Sentry event.\n\n <https://github.com/open-telemetry/opentelemetry-proto/blob/724e427879e3d2bae2edc0218fff06e37b9eb46e/opentelemetry/proto/trace/v1/trace.proto#L174-L186>',
                    }),
                  ),
                  resource: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Record(
                        Schema.String,
                        Schema.Union([
                          Schema.String,
                          Schema.Boolean,
                          Schema.Number.check(Schema.isInt()),
                          Schema.Number,
                          Schema.Array(
                            Schema.Union([
                              Schema.String,
                              Schema.Boolean,
                              Schema.Number.check(Schema.isInt()),
                              Schema.Number,
                            ]),
                          ),
                        ]),
                      ),
                    ).annotate({
                      description:
                        'Information about an OpenTelemetry resource.\n\n <https://github.com/open-telemetry/opentelemetry-proto/blob/724e427879e3d2bae2edc0218fff06e37b9eb46e/opentelemetry/proto/resource/v1/resource.proto>',
                    }),
                  ),
                  type: Schema.Literal('otel').annotate({ description: 'Type of the context' }),
                }).annotate({
                  description:
                    'OpenTelemetry Context\n\n If an event has this context, it was generated from an OpenTelemetry signal (trace, metric, log).',
                }),
                Schema.Struct({
                  build: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Application build string, if it is separate from the version.',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'Runtime name.' }),
                  ),
                  raw_description: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Unprocessed runtime info.\n\n An unprocessed description string obtained by the runtime. For some well-known runtimes,\n Sentry will attempt to parse `name` and `version` from this string, if they are not\n explicitly given.',
                    }),
                  ),
                  version: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Runtime version string.',
                    }),
                  ),
                  type: Schema.Literal('runtime').annotate({ description: 'Type of the context' }),
                }).annotate({
                  description:
                    'Runtime information.\n\n Runtime context describes a runtime in more detail. Typically, this context is present in\n `contexts` multiple times if multiple runtimes are involved (for instance, if you have a\n JavaScript application running on top of JVM).',
                }),
                Schema.Struct({
                  client_sample_rate: Schema.optionalKey(
                    Schema.Union([
                      Schema.Number,
                      Schema.String,
                      Schema.NullOr(Schema.Null),
                    ]).annotate({
                      description:
                        "The client-side sample rate as reported in the envelope's `trace.sample_rate` header.\n\n The server takes this field from envelope headers and writes it back into the event. Clients\n should not ever send this value.",
                    }),
                  ),
                  exclusive_time: Schema.optionalKey(
                    Schema.Union([
                      Schema.Number,
                      Schema.String,
                      Schema.NullOr(Schema.Null),
                    ]).annotate({
                      description:
                        'The amount of time in milliseconds spent in this transaction span,\n excluding its immediate child spans.',
                    }),
                  ),
                  op: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Span type (see `OperationType` docs).',
                    }),
                  ),
                  origin: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'The origin of the trace indicates what created the trace (see [OriginType] docs).',
                    }),
                  ),
                  parent_span_id: Schema.optionalKey(
                    Schema.Union([Schema.String, Schema.NullOr(Schema.Null)]).annotate({
                      description: 'The ID of the span enclosing this span.',
                    }),
                  ),
                  sampled: Schema.optionalKey(
                    Schema.NullOr(Schema.Boolean).annotate({
                      description:
                        'Track whether the trace connected to this event has been sampled entirely.\n\n This flag only applies to events with [`Error`] type that have an associated dynamic sampling context.',
                    }),
                  ),
                  span_id: Schema.optionalKey(
                    Schema.Union([Schema.String, Schema.NullOr(Schema.Null)]).annotate({
                      description: 'The ID of the span.',
                    }),
                  ),
                  status: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Literals([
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
                      ]),
                    ).annotate({
                      description:
                        'Whether the trace failed or succeeded. Currently only used to indicate status of individual\n transactions.',
                    }),
                  ),
                  trace_id: Schema.optionalKey(
                    Schema.Union([Schema.String, Schema.NullOr(Schema.Null)]).annotate({
                      description: 'The trace ID.',
                    }),
                  ),
                  type: Schema.Literal('trace').annotate({ description: 'Type of the context' }),
                }).annotate({ description: 'Trace context' }),
                Schema.Struct({
                  type: Schema.Literal('unity').annotate({ description: 'Type of the context' }),
                }),
              ]),
            ),
          ).annotate({
            description:
              'Contexts of the event, such as device, os, browser and runtime, keyed by alias',
          }),
          sdk: Schema.NullOr(
            Schema.Struct({
              name: Schema.NullOr(Schema.String).annotate({
                description: 'Name of the SDK that sent the event, such as sentry.python',
              }),
              version: Schema.NullOr(Schema.String).annotate({ description: 'Version of the SDK' }),
            }),
          ).annotate({ description: 'SDK that sent the event' }),
          context: Schema.NullOr(Schema.Record(Schema.String, Schema.Unknown)).annotate({
            description: 'Additional data sent with the event in its extra field',
          }),
          errors: Schema.Array(
            Schema.Struct({
              type: Schema.String.annotate({
                description: 'Type of the processing error, such as invalid_data or js_no_source',
              }),
              message: Schema.String.annotate({
                description: 'Human-readable message of the error',
              }),
              data: Schema.Struct({
                name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Affected key or path in the event',
                  }),
                ),
                message: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Details of the error from the processor that hit it',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({
                    description: "URL that couldn't be fetched, such as a source file",
                  }),
                ),
                image_path: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Path of the debug image the error is about',
                  }),
                ),
                image_name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Name of the debug image the error is about',
                  }),
                ),
                image_uuid: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Debug ID of the image the error is about',
                  }),
                ),
                image_arch: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'CPU architecture of the image the error is about',
                  }),
                ),
                symbolicator_type: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Error type Symbolicator reported, such as missing_source',
                  }),
                ),
                source: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Source file or URL the error is about' }),
                ),
                sourcemap: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Source map the error is about' }),
                ),
                row: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: "Line of the location that couldn't be mapped",
                  }),
                ),
                column: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: "Column of the location that couldn't be mapped",
                  }),
                ),
                sdk_time: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Time the SDK reported, for clock drift errors',
                  }),
                ),
                server_time: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Time the server received the event, for clock drift errors',
                  }),
                ),
              }).annotate({
                description:
                  'Details of the error, such as the name of the invalid field. Other keys depend on the error type',
              }),
            }),
          ).annotate({ description: 'Errors Sentry found while processing the event' }),
          crashFile: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Crash report attachment of the event, if any',
            }),
          ),
          culprit: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Function or module that caused the event',
            }),
          ),
          dateCreated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the event occurred (ISO 8601)' }),
          ),
          fingerprints: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Grouping hashes calculated for the event',
            }),
          ),
          groupingConfig: Schema.optionalKey(
            Schema.Struct({
              id: Schema.String.annotate({
                description: 'ID of the grouping config, such as newstyle:2026-01-20',
              }),
              enhancements: Schema.String.annotate({
                description: 'Stack trace rules of the project, as an encoded string',
              }),
            }).annotate({ description: 'Grouping configuration used to group the event' }),
          ),
          startTimestamp: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'When the transaction started, as a Unix timestamp in seconds',
            }),
          ),
          endTimestamp: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'When the transaction ended, as a Unix timestamp in seconds',
            }),
          ),
          measurements: Schema.optionalKey(
            Schema.NullOr(
              Schema.Record(
                Schema.String,
                Schema.Struct({
                  value: Schema.Number.annotate({ description: 'Measurement value' }),
                  unit: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Unit of the measurement, such as millisecond',
                    }),
                  ),
                }),
              ),
            ).annotate({
              description:
                'Measurements recorded for the transaction, such as web vitals, keyed by name',
            }),
          ),
          breakdowns: Schema.optionalKey(
            Schema.NullOr(
              Schema.Record(
                Schema.String,
                Schema.Record(
                  Schema.String,
                  Schema.Struct({
                    value: Schema.Number.annotate({ description: 'Measurement value' }),
                    unit: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Unit of the measurement, such as millisecond',
                      }),
                    ),
                  }),
                ),
              ),
            ).annotate({
              description: 'Span operation breakdowns for the transaction, keyed by breakdown name',
            }),
          ),
          release: Schema.NullOr(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'Release ID' }),
              ),
              commitCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of commits in the release',
                }),
              ),
              data: Schema.optionalKey(
                Schema.Record(Schema.String, Schema.Unknown).annotate({
                  description: 'Extra data stored on the release',
                }),
              ),
              dateCreated: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'When the release was created (ISO 8601)' }),
              ),
              dateReleased: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({ description: 'When the release went live (ISO 8601)' }),
              ),
              deployCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of deploys of the release',
                }),
              ),
              ref: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Version control reference, such as a commit SHA or tag',
                }),
              ),
              lastCommit: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    id: Schema.String.annotate({ description: 'Commit SHA' }),
                    message: Schema.NullOr(Schema.String).annotate({
                      description: 'Commit message',
                    }),
                    dateCreated: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'When the commit was made (ISO 8601)' }),
                    pullRequest: Schema.NullOr(
                      Schema.Struct({
                        id: Schema.String.annotate({
                          description: 'Number or key of the pull request in the provider',
                        }),
                        title: Schema.NullOr(Schema.String).annotate({
                          description: 'Title of the pull request',
                        }),
                        message: Schema.NullOr(Schema.String).annotate({
                          description: 'Description of the pull request',
                        }),
                        dateCreated: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description: 'When Sentry recorded the pull request (ISO 8601)',
                        }),
                        mergedAt: Schema.NullOr(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ).annotate({
                          description:
                            "When the pull request was merged (ISO 8601). Null when it isn't merged",
                        }),
                        status: Schema.NullOr(
                          Schema.Literals(['merged', 'open', 'closed', 'draft', 'unknown']),
                        ).annotate({
                          description:
                            'State of the pull request: merged, open, closed, draft or unknown. Null when not known',
                        }),
                        repository: Schema.Struct({
                          url: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'URL of the repository',
                            }),
                          ),
                          provider: Schema.optionalKey(
                            Schema.Record(Schema.String, Schema.String).annotate({
                              description: 'Provider of the repository, with its id and name',
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals([
                              'active',
                              'disabled',
                              'pending_deletion',
                              'deletion_in_progress',
                            ]).annotate({ description: 'Status of the repository' }),
                          ),
                          integrationId: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description:
                                "ID of the repository's integration. Null for repositories added without an integration",
                            }),
                          ),
                          externalSlug: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description:
                                'Identifier of the repository in the provider, such as owner/name',
                            }),
                          ),
                          externalId: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'ID of the repository in the provider',
                            }),
                          ),
                          settings: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.Struct({
                                enabledCodeReview: Schema.Boolean.annotate({
                                  description: 'Whether AI code review is on for the repository',
                                }),
                                codeReviewTriggers: Schema.Array(Schema.String).annotate({
                                  description:
                                    'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                                }),
                              }),
                            ).annotate({
                              description:
                                'Settings of the repository. Only set when expand includes settings. Null when it has none',
                            }),
                          ),
                          id: Schema.String.annotate({ description: 'ID of the repository' }),
                          name: Schema.String.annotate({
                            description: 'Name of the repository, such as owner/name',
                          }),
                          dateCreated: Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description: 'When the repository was added to Sentry (ISO 8601)',
                          }),
                        }).annotate({ description: 'Repository of the pull request' }),
                        author: Schema.Union([
                          Schema.Struct({
                            identities: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  id: Schema.String.annotate({ description: 'SSO identity ID' }),
                                  name: Schema.String.annotate({
                                    description: "User's identifier at the auth provider",
                                  }),
                                  organization: Schema.Struct({
                                    slug: Schema.String.annotate({
                                      description: 'Organization slug',
                                    }),
                                    name: Schema.String.annotate({
                                      description: 'Organization name',
                                    }),
                                  }).annotate({
                                    description: 'Organization the auth provider belongs to',
                                  }),
                                  provider: Schema.Struct({
                                    id: Schema.String.annotate({
                                      description: 'Auth provider key, such as google or saml2',
                                    }),
                                    name: Schema.String.annotate({
                                      description: 'Display name of the auth provider',
                                    }),
                                  }).annotate({ description: 'Auth provider of the identity' }),
                                  dateVerified: Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ).annotate({
                                    description:
                                      'When the identity was last verified by signing in through the auth provider',
                                  }),
                                  dateSynced: Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ).annotate({
                                    description:
                                      'When the identity was last synced from the auth provider',
                                  }),
                                }),
                              ).annotate({
                                description:
                                  'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                              }),
                            ),
                            avatar: Schema.optionalKey(
                              Schema.Struct({
                                avatarType: Schema.optionalKey(
                                  Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate(
                                    { description: 'Avatar type' },
                                  ),
                                ),
                                avatarUuid: Schema.optionalKey(
                                  Schema.NullOr(
                                    Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
                                  ).annotate({
                                    description: 'ID of the uploaded avatar image, or null',
                                  }),
                                ),
                                avatarUrl: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: 'URL of the avatar image, or null if none is set',
                                  }),
                                ),
                              }).annotate({ description: 'User avatar' }),
                            ),
                            authenticators: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  id: Schema.String.annotate({ description: 'Authenticator ID' }),
                                  type: Schema.String.annotate({
                                    description:
                                      'Authenticator type, such as totp, sms, u2f or recovery',
                                  }),
                                  name: Schema.String.annotate({
                                    description: 'Display name of the authenticator type',
                                  }),
                                  dateCreated: Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ).annotate({ description: 'When the authenticator was added' }),
                                  dateUsed: Schema.NullOr(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                    ),
                                  ).annotate({
                                    description: 'When the authenticator was last used, or null',
                                  }),
                                }),
                              ).annotate({
                                description:
                                  'Two-factor authenticators of the user, without backup methods such as recovery codes',
                              }),
                            ),
                            canReset2fa: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description:
                                  "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                              }),
                            ),
                            id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                              description: 'User ID',
                            }),
                            name: Schema.String.annotate({
                              description:
                                "Display name: the user's name, or their email or username if no name is set",
                            }),
                            username: Schema.String.annotate({ description: 'Username' }),
                            email: Schema.String.annotate({ description: 'Primary email address' }),
                            avatarUrl: Schema.String.annotate({
                              description: 'Gravatar URL for the primary email address',
                            }),
                            isActive: Schema.Boolean.annotate({
                              description: 'Whether the account is active',
                            }),
                            isSuspended: Schema.Boolean.annotate({
                              description:
                                "Whether the account is suspended. Suspended users can't sign in",
                            }),
                            hasPasswordAuth: Schema.Boolean.annotate({
                              description: 'Whether the user has a password set',
                            }),
                            isManaged: Schema.Boolean.annotate({
                              description:
                                'Whether the account is managed, which stops the user from changing their username, password and similar details',
                            }),
                            dateJoined: Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({ description: 'When the account was created' }),
                            lastLogin: Schema.NullOr(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ).annotate({ description: 'When the user last signed in, or null' }),
                            has2fa: Schema.Boolean.annotate({
                              description: 'Whether the user has two-factor authentication enabled',
                            }),
                            lastActive: Schema.NullOr(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ).annotate({ description: 'When the user was last active, or null' }),
                            isSuperuser: Schema.Boolean.annotate({
                              description: 'Whether the user is a superuser',
                            }),
                            isStaff: Schema.Boolean.annotate({
                              description: 'Whether the user has staff status',
                            }),
                            experiments: Schema.Record(Schema.String, Schema.String).annotate({
                              description: 'Deprecated. Always an empty object',
                            }),
                            emails: Schema.Array(
                              Schema.Struct({
                                id: Schema.String.annotate({ description: 'Email ID' }),
                                email: Schema.String.annotate({ description: 'Email address' }),
                                is_verified: Schema.Boolean.annotate({
                                  description: 'Whether the email address is verified',
                                }),
                              }),
                            ).annotate({
                              description:
                                'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                            }),
                          }),
                          Schema.Struct({
                            name: Schema.NullOr(Schema.String).annotate({
                              description: 'Commit author name',
                            }),
                            email: Schema.String.annotate({ description: 'Commit author email' }),
                          }),
                          Schema.Struct({}).annotate({
                            description:
                              "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                          }),
                        ]).annotate({
                          description:
                            'Author of the pull request, or an empty object when it has none',
                        }),
                        externalUrl: Schema.NullOr(Schema.String).annotate({
                          description:
                            "URL of the pull request in the provider, or null when the provider can't build one",
                        }),
                      }),
                    ).annotate({ description: 'Pull request the commit belongs to' }),
                    suspectCommitType: Schema.String.annotate({
                      description:
                        'How the commit was found as a suspect commit: via commit in release or via SCM integration. Empty for other commits',
                    }),
                    repository: Schema.optionalKey(
                      Schema.Struct({
                        url: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description: 'URL of the repository',
                          }),
                        ),
                        provider: Schema.optionalKey(
                          Schema.Record(Schema.String, Schema.String).annotate({
                            description: 'Provider of the repository, with its id and name',
                          }),
                        ),
                        status: Schema.optionalKey(
                          Schema.Literals([
                            'active',
                            'disabled',
                            'pending_deletion',
                            'deletion_in_progress',
                          ]).annotate({ description: 'Status of the repository' }),
                        ),
                        integrationId: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description:
                              "ID of the repository's integration. Null for repositories added without an integration",
                          }),
                        ),
                        externalSlug: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description:
                              'Identifier of the repository in the provider, such as owner/name',
                          }),
                        ),
                        externalId: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description: 'ID of the repository in the provider',
                          }),
                        ),
                        settings: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.Struct({
                              enabledCodeReview: Schema.Boolean.annotate({
                                description: 'Whether AI code review is on for the repository',
                              }),
                              codeReviewTriggers: Schema.Array(Schema.String).annotate({
                                description:
                                  'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                              }),
                            }),
                          ).annotate({
                            description:
                              'Settings of the repository. Only set when expand includes settings. Null when it has none',
                          }),
                        ),
                        id: Schema.String.annotate({ description: 'ID of the repository' }),
                        name: Schema.String.annotate({
                          description: 'Name of the repository, such as owner/name',
                        }),
                        dateCreated: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description: 'When the repository was added to Sentry (ISO 8601)',
                        }),
                      }).annotate({ description: 'Repository the commit belongs to' }),
                    ),
                    author: Schema.optionalKey(
                      Schema.Union([
                        Schema.Struct({
                          identities: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.String.annotate({ description: 'SSO identity ID' }),
                                name: Schema.String.annotate({
                                  description: "User's identifier at the auth provider",
                                }),
                                organization: Schema.Struct({
                                  slug: Schema.String.annotate({
                                    description: 'Organization slug',
                                  }),
                                  name: Schema.String.annotate({
                                    description: 'Organization name',
                                  }),
                                }).annotate({
                                  description: 'Organization the auth provider belongs to',
                                }),
                                provider: Schema.Struct({
                                  id: Schema.String.annotate({
                                    description: 'Auth provider key, such as google or saml2',
                                  }),
                                  name: Schema.String.annotate({
                                    description: 'Display name of the auth provider',
                                  }),
                                }).annotate({ description: 'Auth provider of the identity' }),
                                dateVerified: Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ).annotate({
                                  description:
                                    'When the identity was last verified by signing in through the auth provider',
                                }),
                                dateSynced: Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ).annotate({
                                  description:
                                    'When the identity was last synced from the auth provider',
                                }),
                              }),
                            ).annotate({
                              description:
                                'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                            }),
                          ),
                          avatar: Schema.optionalKey(
                            Schema.Struct({
                              avatarType: Schema.optionalKey(
                                Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate({
                                  description: 'Avatar type',
                                }),
                              ),
                              avatarUuid: Schema.optionalKey(
                                Schema.NullOr(
                                  Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
                                ).annotate({
                                  description: 'ID of the uploaded avatar image, or null',
                                }),
                              ),
                              avatarUrl: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description: 'URL of the avatar image, or null if none is set',
                                }),
                              ),
                            }).annotate({ description: 'User avatar' }),
                          ),
                          authenticators: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.String.annotate({ description: 'Authenticator ID' }),
                                type: Schema.String.annotate({
                                  description:
                                    'Authenticator type, such as totp, sms, u2f or recovery',
                                }),
                                name: Schema.String.annotate({
                                  description: 'Display name of the authenticator type',
                                }),
                                dateCreated: Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ).annotate({ description: 'When the authenticator was added' }),
                                dateUsed: Schema.NullOr(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                ).annotate({
                                  description: 'When the authenticator was last used, or null',
                                }),
                              }),
                            ).annotate({
                              description:
                                'Two-factor authenticators of the user, without backup methods such as recovery codes',
                            }),
                          ),
                          canReset2fa: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                            }),
                          ),
                          id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                            description: 'User ID',
                          }),
                          name: Schema.String.annotate({
                            description:
                              "Display name: the user's name, or their email or username if no name is set",
                          }),
                          username: Schema.String.annotate({ description: 'Username' }),
                          email: Schema.String.annotate({ description: 'Primary email address' }),
                          avatarUrl: Schema.String.annotate({
                            description: 'Gravatar URL for the primary email address',
                          }),
                          isActive: Schema.Boolean.annotate({
                            description: 'Whether the account is active',
                          }),
                          isSuspended: Schema.Boolean.annotate({
                            description:
                              "Whether the account is suspended. Suspended users can't sign in",
                          }),
                          hasPasswordAuth: Schema.Boolean.annotate({
                            description: 'Whether the user has a password set',
                          }),
                          isManaged: Schema.Boolean.annotate({
                            description:
                              'Whether the account is managed, which stops the user from changing their username, password and similar details',
                          }),
                          dateJoined: Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({ description: 'When the account was created' }),
                          lastLogin: Schema.NullOr(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ).annotate({ description: 'When the user last signed in, or null' }),
                          has2fa: Schema.Boolean.annotate({
                            description: 'Whether the user has two-factor authentication enabled',
                          }),
                          lastActive: Schema.NullOr(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ).annotate({ description: 'When the user was last active, or null' }),
                          isSuperuser: Schema.Boolean.annotate({
                            description: 'Whether the user is a superuser',
                          }),
                          isStaff: Schema.Boolean.annotate({
                            description: 'Whether the user has staff status',
                          }),
                          experiments: Schema.Record(Schema.String, Schema.String).annotate({
                            description: 'Deprecated. Always an empty object',
                          }),
                          emails: Schema.Array(
                            Schema.Struct({
                              id: Schema.String.annotate({ description: 'Email ID' }),
                              email: Schema.String.annotate({ description: 'Email address' }),
                              is_verified: Schema.Boolean.annotate({
                                description: 'Whether the email address is verified',
                              }),
                            }),
                          ).annotate({
                            description:
                              'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                          }),
                        }),
                        Schema.Struct({
                          name: Schema.NullOr(Schema.String).annotate({
                            description: 'Commit author name',
                          }),
                          email: Schema.String.annotate({ description: 'Commit author email' }),
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                        }),
                      ]).annotate({
                        description:
                          'Author of the commit: a Sentry user when the email matches one, otherwise the name and email from the commit',
                      }),
                    ),
                  }),
                ).annotate({ description: 'Most recent commit in the release' }),
              ),
              lastDeploy: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    dateStarted: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ).annotate({ description: 'When the deploy started (ISO 8601)' }),
                    ),
                    url: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ description: 'URL of the deploy' }),
                    ),
                    id: Schema.String.annotate({ description: 'ID of the deploy' }),
                    environment: Schema.String.annotate({
                      description: 'Environment the release was deployed to',
                    }),
                    dateFinished: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'When the deploy finished (ISO 8601)' }),
                    name: Schema.NullOr(Schema.String).annotate({
                      description: 'Name of the deploy',
                    }),
                  }),
                ).annotate({ description: 'Most recent deploy of the release' }),
              ),
              status: Schema.optionalKey(
                Schema.Literals(['open', 'archived']).annotate({ description: 'Release status' }),
              ),
              url: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'Release URL' }),
              ),
              userAgent: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'User agent of the client that created the release',
                }),
              ),
              version: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'Version of the release' }),
              ),
              versionInfo: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    description: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Human-readable version, such as 1.0.0 (123)',
                      }),
                    ),
                    package: Schema.NullOr(Schema.String).annotate({
                      description:
                        'Package name parsed from the release version, such as com.example.app',
                    }),
                    version: Schema.Struct({
                      major: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Major version',
                        }),
                      ),
                      minor: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Minor version',
                        }),
                      ),
                      patch: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Patch version',
                        }),
                      ),
                      pre: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'Pre-release identifier, such as rc1',
                        }),
                      ),
                      buildCode: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'Build code, such as 123',
                        }),
                      ),
                      components: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of version components given',
                        }),
                      ),
                      raw: Schema.String.annotate({
                        description: 'Version string the release was created with',
                      }),
                    }).annotate({
                      description:
                        "Parsed version: the raw string, plus major, minor, patch, pre, buildCode and components when it's a semantic version",
                    }),
                    buildHash: Schema.NullOr(Schema.String).annotate({
                      description: 'Build hash parsed from the release version',
                    }),
                  }),
                ).annotate({ description: 'Parsed version information' }),
              ),
            }),
          ).annotate({
            description: 'Release the event was sent with. Null when the event has no release',
          }),
          userReport: Schema.NullOr(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'ID of the feedback' }),
              eventID: Schema.String.annotate({
                description: 'ID of the event the feedback is attached to',
              }),
              name: Schema.NullOr(Schema.String).annotate({
                description:
                  "Name of the user who submitted the feedback. Falls back to the feedback's email address, then to the event user's name",
              }),
              email: Schema.NullOr(Schema.String).annotate({
                description:
                  "Email address of the user who submitted the feedback. Falls back to the event user's email address",
              }),
              comments: Schema.String.annotate({ description: 'Comments the user submitted' }),
              dateCreated: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'When the feedback was submitted (ISO 8601)' }),
              user: Schema.NullOr(
                Schema.Struct({
                  id: Schema.String.annotate({
                    description: 'ID of the user, as sent with the event',
                  }),
                  username: Schema.NullOr(Schema.String).annotate({
                    description: 'Username sent with the event',
                  }),
                  email: Schema.NullOr(Schema.String).annotate({
                    description: 'Email address sent with the event',
                  }),
                  name: Schema.NullOr(Schema.String).annotate({
                    description:
                      'Display name of the user: the name, email address or username sent with the event, whichever is set first',
                  }),
                  ipAddress: Schema.NullOr(Schema.String).annotate({
                    description: 'IP address sent with the event',
                  }),
                  avatarUrl: Schema.NullOr(Schema.String).annotate({
                    description: "Gravatar URL for the user's email address",
                  }),
                }),
              ).annotate({
                description:
                  "User recorded on the feedback's event. Null when the event isn't found or has no user",
              }),
              event: Schema.Struct({
                id: Schema.String.annotate({
                  description: 'ID of the event the feedback is attached to',
                }),
                eventID: Schema.String.annotate({
                  description: 'ID of the event the feedback is attached to',
                }),
              }).annotate({ description: 'Event the feedback is attached to' }),
            }),
          ).annotate({
            description: "User feedback submitted for the event. Null when there's none",
          }),
          sdkUpdates: Schema.Array(
            Schema.Union([
              Schema.Struct({
                type: Schema.Literal('enableIntegration').annotate({
                  description: 'Kind of suggestion',
                }),
                integrationName: Schema.String.annotate({
                  description: 'Name of the SDK integration to enable',
                }),
                integrationUrl: Schema.String.annotate({
                  description: 'Documentation URL of the integration',
                }),
                enables: Schema.Array(
                  Schema.Union([
                    Schema.Struct({}).annotate({
                      description:
                        "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                    }),
                    Schema.Struct({
                      type: Schema.Literal('updateSdk').annotate({
                        description: 'Kind of suggestion',
                      }),
                      sdkName: Schema.String.annotate({ description: 'Name of the SDK to update' }),
                      newSdkVersion: Schema.NullOr(Schema.String).annotate({
                        description: 'SDK version to update to',
                      }),
                      sdkUrl: Schema.NullOr(Schema.String).annotate({
                        description: "Documentation URL of the SDK. Null when it isn't known",
                      }),
                      enables: Schema.Array(
                        Schema.Union([
                          Schema.Struct({}).annotate({
                            description:
                              "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                          }),
                          Schema.Struct({}).annotate({
                            description:
                              "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                          }),
                          Schema.Struct({
                            type: Schema.Literal('changeSdk').annotate({
                              description: 'Kind of suggestion',
                            }),
                            newSdkName: Schema.String.annotate({
                              description: 'Name of the SDK to switch to',
                            }),
                            sdkUrl: Schema.NullOr(Schema.String).annotate({
                              description: "Documentation URL of the SDK. Null when it isn't known",
                            }),
                            enables: Schema.Array(
                              Schema.Union([
                                Schema.Struct({}).annotate({
                                  description:
                                    "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                                Schema.Struct({}).annotate({
                                  description:
                                    "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                                Schema.Struct({}).annotate({
                                  description:
                                    "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                              ]),
                            ).annotate({
                              description:
                                'Suggestions that become possible after this one is applied',
                            }),
                          }),
                        ]),
                      ).annotate({
                        description: 'Suggestions that become possible after this one is applied',
                      }),
                    }),
                    Schema.Struct({
                      type: Schema.Literal('changeSdk').annotate({
                        description: 'Kind of suggestion',
                      }),
                      newSdkName: Schema.String.annotate({
                        description: 'Name of the SDK to switch to',
                      }),
                      sdkUrl: Schema.NullOr(Schema.String).annotate({
                        description: "Documentation URL of the SDK. Null when it isn't known",
                      }),
                      enables: Schema.Array(
                        Schema.Union([
                          Schema.Struct({}).annotate({
                            description:
                              "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                          }),
                          Schema.Struct({
                            type: Schema.Literal('updateSdk').annotate({
                              description: 'Kind of suggestion',
                            }),
                            sdkName: Schema.String.annotate({
                              description: 'Name of the SDK to update',
                            }),
                            newSdkVersion: Schema.NullOr(Schema.String).annotate({
                              description: 'SDK version to update to',
                            }),
                            sdkUrl: Schema.NullOr(Schema.String).annotate({
                              description: "Documentation URL of the SDK. Null when it isn't known",
                            }),
                            enables: Schema.Array(
                              Schema.Union([
                                Schema.Struct({}).annotate({
                                  description:
                                    "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                                Schema.Struct({}).annotate({
                                  description:
                                    "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                                Schema.Struct({}).annotate({
                                  description:
                                    "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                              ]),
                            ).annotate({
                              description:
                                'Suggestions that become possible after this one is applied',
                            }),
                          }),
                          Schema.Struct({}).annotate({
                            description:
                              "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                          }),
                        ]),
                      ).annotate({
                        description: 'Suggestions that become possible after this one is applied',
                      }),
                    }),
                  ]),
                ).annotate({
                  description: 'Suggestions that become possible after this one is applied',
                }),
              }),
              Schema.Struct({
                type: Schema.Literal('updateSdk').annotate({ description: 'Kind of suggestion' }),
                sdkName: Schema.String.annotate({ description: 'Name of the SDK to update' }),
                newSdkVersion: Schema.NullOr(Schema.String).annotate({
                  description: 'SDK version to update to',
                }),
                sdkUrl: Schema.NullOr(Schema.String).annotate({
                  description: "Documentation URL of the SDK. Null when it isn't known",
                }),
                enables: Schema.Array(
                  Schema.Union([
                    Schema.Struct({
                      type: Schema.Literal('enableIntegration').annotate({
                        description: 'Kind of suggestion',
                      }),
                      integrationName: Schema.String.annotate({
                        description: 'Name of the SDK integration to enable',
                      }),
                      integrationUrl: Schema.String.annotate({
                        description: 'Documentation URL of the integration',
                      }),
                      enables: Schema.Array(
                        Schema.Union([
                          Schema.Struct({}).annotate({
                            description:
                              "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                          }),
                          Schema.Struct({}).annotate({
                            description:
                              "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                          }),
                          Schema.Struct({
                            type: Schema.Literal('changeSdk').annotate({
                              description: 'Kind of suggestion',
                            }),
                            newSdkName: Schema.String.annotate({
                              description: 'Name of the SDK to switch to',
                            }),
                            sdkUrl: Schema.NullOr(Schema.String).annotate({
                              description: "Documentation URL of the SDK. Null when it isn't known",
                            }),
                            enables: Schema.Array(
                              Schema.Union([
                                Schema.Struct({}).annotate({
                                  description:
                                    "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                                Schema.Struct({}).annotate({
                                  description:
                                    "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                                Schema.Struct({}).annotate({
                                  description:
                                    "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                              ]),
                            ).annotate({
                              description:
                                'Suggestions that become possible after this one is applied',
                            }),
                          }),
                        ]),
                      ).annotate({
                        description: 'Suggestions that become possible after this one is applied',
                      }),
                    }),
                    Schema.Struct({}).annotate({
                      description:
                        "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                    }),
                    Schema.Struct({
                      type: Schema.Literal('changeSdk').annotate({
                        description: 'Kind of suggestion',
                      }),
                      newSdkName: Schema.String.annotate({
                        description: 'Name of the SDK to switch to',
                      }),
                      sdkUrl: Schema.NullOr(Schema.String).annotate({
                        description: "Documentation URL of the SDK. Null when it isn't known",
                      }),
                      enables: Schema.Array(
                        Schema.Union([
                          Schema.Struct({
                            type: Schema.Literal('enableIntegration').annotate({
                              description: 'Kind of suggestion',
                            }),
                            integrationName: Schema.String.annotate({
                              description: 'Name of the SDK integration to enable',
                            }),
                            integrationUrl: Schema.String.annotate({
                              description: 'Documentation URL of the integration',
                            }),
                            enables: Schema.Array(
                              Schema.Union([
                                Schema.Struct({}).annotate({
                                  description:
                                    "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                                Schema.Struct({}).annotate({
                                  description:
                                    "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                                Schema.Struct({}).annotate({
                                  description:
                                    "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                              ]),
                            ).annotate({
                              description:
                                'Suggestions that become possible after this one is applied',
                            }),
                          }),
                          Schema.Struct({}).annotate({
                            description:
                              "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                          }),
                          Schema.Struct({}).annotate({
                            description:
                              "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                          }),
                        ]),
                      ).annotate({
                        description: 'Suggestions that become possible after this one is applied',
                      }),
                    }),
                  ]),
                ).annotate({
                  description: 'Suggestions that become possible after this one is applied',
                }),
              }),
              Schema.Struct({
                type: Schema.Literal('changeSdk').annotate({ description: 'Kind of suggestion' }),
                newSdkName: Schema.String.annotate({ description: 'Name of the SDK to switch to' }),
                sdkUrl: Schema.NullOr(Schema.String).annotate({
                  description: "Documentation URL of the SDK. Null when it isn't known",
                }),
                enables: Schema.Array(
                  Schema.Union([
                    Schema.Struct({
                      type: Schema.Literal('enableIntegration').annotate({
                        description: 'Kind of suggestion',
                      }),
                      integrationName: Schema.String.annotate({
                        description: 'Name of the SDK integration to enable',
                      }),
                      integrationUrl: Schema.String.annotate({
                        description: 'Documentation URL of the integration',
                      }),
                      enables: Schema.Array(
                        Schema.Union([
                          Schema.Struct({}).annotate({
                            description:
                              "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                          }),
                          Schema.Struct({
                            type: Schema.Literal('updateSdk').annotate({
                              description: 'Kind of suggestion',
                            }),
                            sdkName: Schema.String.annotate({
                              description: 'Name of the SDK to update',
                            }),
                            newSdkVersion: Schema.NullOr(Schema.String).annotate({
                              description: 'SDK version to update to',
                            }),
                            sdkUrl: Schema.NullOr(Schema.String).annotate({
                              description: "Documentation URL of the SDK. Null when it isn't known",
                            }),
                            enables: Schema.Array(
                              Schema.Union([
                                Schema.Struct({}).annotate({
                                  description:
                                    "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                                Schema.Struct({}).annotate({
                                  description:
                                    "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                                Schema.Struct({}).annotate({
                                  description:
                                    "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                              ]),
                            ).annotate({
                              description:
                                'Suggestions that become possible after this one is applied',
                            }),
                          }),
                          Schema.Struct({}).annotate({
                            description:
                              "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                          }),
                        ]),
                      ).annotate({
                        description: 'Suggestions that become possible after this one is applied',
                      }),
                    }),
                    Schema.Struct({
                      type: Schema.Literal('updateSdk').annotate({
                        description: 'Kind of suggestion',
                      }),
                      sdkName: Schema.String.annotate({ description: 'Name of the SDK to update' }),
                      newSdkVersion: Schema.NullOr(Schema.String).annotate({
                        description: 'SDK version to update to',
                      }),
                      sdkUrl: Schema.NullOr(Schema.String).annotate({
                        description: "Documentation URL of the SDK. Null when it isn't known",
                      }),
                      enables: Schema.Array(
                        Schema.Union([
                          Schema.Struct({
                            type: Schema.Literal('enableIntegration').annotate({
                              description: 'Kind of suggestion',
                            }),
                            integrationName: Schema.String.annotate({
                              description: 'Name of the SDK integration to enable',
                            }),
                            integrationUrl: Schema.String.annotate({
                              description: 'Documentation URL of the integration',
                            }),
                            enables: Schema.Array(
                              Schema.Union([
                                Schema.Struct({}).annotate({
                                  description:
                                    "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                                Schema.Struct({}).annotate({
                                  description:
                                    "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                                Schema.Struct({}).annotate({
                                  description:
                                    "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                }),
                              ]),
                            ).annotate({
                              description:
                                'Suggestions that become possible after this one is applied',
                            }),
                          }),
                          Schema.Struct({}).annotate({
                            description:
                              "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                          }),
                          Schema.Struct({}).annotate({
                            description:
                              "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                          }),
                        ]),
                      ).annotate({
                        description: 'Suggestions that become possible after this one is applied',
                      }),
                    }),
                    Schema.Struct({}).annotate({
                      description:
                        "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                    }),
                  ]),
                ).annotate({
                  description: 'Suggestions that become possible after this one is applied',
                }),
              }),
            ]),
          ).annotate({ description: 'Suggested updates for the SDK that sent the event' }),
          resolvedWith: Schema.Array(Schema.String).annotate({
            description:
              "How the event's stack frames were resolved during processing, such as which source map lookup method was used",
          }),
          nextEventID: Schema.NullOr(Schema.String).annotate({
            description:
              'ID of the next event in the issue. Null for the latest event or when adjacentEvents is collapsed',
          }),
          previousEventID: Schema.NullOr(Schema.String).annotate({
            description:
              'ID of the previous event in the issue. Null for the first event or when adjacentEvents is collapsed',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          event_id: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
          query: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.String.annotate({ description: 'ID of the attachment' }),
            event_id: Schema.String.annotate({
              description: 'ID of the event the attachment belongs to',
            }),
            type: Schema.String.annotate({
              description: 'Type of the attachment, such as event.attachment or event.minidump',
            }),
            name: Schema.String.annotate({ description: 'File name of the attachment' }),
            mimetype: Schema.NullOr(Schema.String).annotate({
              description: 'MIME type of the attachment',
            }),
            dateCreated: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the attachment was stored (ISO 8601)' }),
            size: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Size of the attachment in bytes',
            }),
            headers: Schema.Record(Schema.String, Schema.NullOr(Schema.String)).annotate({
              description: 'Legacy field. Only contains Content-Type, which matches mimetype',
            }),
            sha1: Schema.NullOr(Schema.String).annotate({
              description: 'Legacy field, always null',
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          event_id: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
          attachment_id: Schema.String,
          download: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'ID of the attachment' }),
          event_id: Schema.String.annotate({
            description: 'ID of the event the attachment belongs to',
          }),
          type: Schema.String.annotate({
            description: 'Type of the attachment, such as event.attachment or event.minidump',
          }),
          name: Schema.String.annotate({ description: 'File name of the attachment' }),
          mimetype: Schema.NullOr(Schema.String).annotate({
            description: 'MIME type of the attachment',
          }),
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the attachment was stored (ISO 8601)' }),
          size: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Size of the attachment in bytes',
          }),
          headers: Schema.Record(Schema.String, Schema.NullOr(Schema.String)).annotate({
            description: 'Legacy field. Only contains Content-Type, which matches mimetype',
          }),
          sha1: Schema.NullOr(Schema.String).annotate({ description: 'Legacy field, always null' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdSourceMapDebug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          event_id: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dist: Schema.NullOr(Schema.String).annotate({ description: 'Distribution of the event' }),
          release: Schema.NullOr(Schema.String).annotate({ description: 'Release of the event' }),
          exceptions: Schema.Array(
            Schema.Struct({
              frames: Schema.Array(
                Schema.Struct({
                  debug_id_process: Schema.Struct({
                    debug_id: Schema.NullOr(Schema.String).annotate({
                      description:
                        "Debug ID of the frame's source file. Null when the frame has none",
                    }),
                    uploaded_source_file_with_correct_debug_id: Schema.Boolean.annotate({
                      description: "Whether a source file with the frame's debug ID was uploaded",
                    }),
                    uploaded_source_map_with_correct_debug_id: Schema.Boolean.annotate({
                      description: "Whether a source map with the frame's debug ID was uploaded",
                    }),
                  }).annotate({ description: 'Results of resolving the frame with debug IDs' }),
                  release_process: Schema.NullOr(
                    Schema.Struct({
                      abs_path: Schema.String.annotate({
                        description: "Absolute path of the frame's file",
                      }),
                      matching_source_file_names: Schema.Array(Schema.String).annotate({
                        description: "Uploaded file names that could match the frame's file",
                      }),
                      matching_source_map_name: Schema.NullOr(Schema.String).annotate({
                        description:
                          "Name of the uploaded source map that matches the frame's file",
                      }),
                      source_map_reference: Schema.NullOr(Schema.String).annotate({
                        description:
                          'Source map the source file refers to, from its sourceMappingURL or SourceMap header',
                      }),
                      source_file_lookup_result: Schema.Literals([
                        'found',
                        'wrong-dist',
                        'unsuccessful',
                      ]).annotate({
                        description:
                          'Result of looking up the source file in the release: found, wrong-dist or unsuccessful',
                      }),
                      source_map_lookup_result: Schema.Literals([
                        'found',
                        'wrong-dist',
                        'unsuccessful',
                      ]).annotate({
                        description:
                          'Result of looking up the source map in the release: found, wrong-dist or unsuccessful',
                      }),
                    }),
                  ).annotate({
                    description:
                      'Results of resolving the frame with release artifacts. Null when the event has no release',
                  }),
                  scraping_process: Schema.Struct({
                    source_file: Schema.Union([
                      Schema.Struct({
                        url: Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({ description: 'URL Sentry fetched' }),
                        status: Schema.Literal('success').annotate({
                          description: 'Result of fetching the file, always success',
                        }),
                      }),
                      Schema.Struct({
                        url: Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({ description: "URL Sentry didn't fetch" }),
                        status: Schema.Literal('not_attempted').annotate({
                          description: 'Result of fetching the file, always not_attempted',
                        }),
                      }),
                      Schema.Struct({
                        url: Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({ description: 'URL Sentry failed to fetch' }),
                        status: Schema.Literal('failure').annotate({
                          description: 'Result of fetching the file, always failure',
                        }),
                        reason: Schema.Literals([
                          'not_found',
                          'disabled',
                          'invalid_host',
                          'permission_denied',
                          'timeout',
                          'download_error',
                          'other',
                        ]).annotate({
                          description:
                            'Why fetching failed, such as not_found, disabled, invalid_host, permission_denied or timeout',
                        }),
                        details: Schema.NullOr(Schema.String).annotate({
                          description: 'More details about the failure',
                        }),
                      }),
                      Schema.NullOr(Schema.Null),
                    ]).annotate({
                      description:
                        "Result of fetching the frame's source file from the web. Null when there's no data",
                    }),
                    source_map: Schema.Union([
                      Schema.Struct({
                        url: Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({ description: 'URL Sentry fetched' }),
                        status: Schema.Literal('success').annotate({
                          description: 'Result of fetching the file, always success',
                        }),
                      }),
                      Schema.Struct({
                        url: Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({ description: "URL Sentry didn't fetch" }),
                        status: Schema.Literal('not_attempted').annotate({
                          description: 'Result of fetching the file, always not_attempted',
                        }),
                      }),
                      Schema.Struct({
                        url: Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({ description: 'URL Sentry failed to fetch' }),
                        status: Schema.Literal('failure').annotate({
                          description: 'Result of fetching the file, always failure',
                        }),
                        reason: Schema.Literals([
                          'not_found',
                          'disabled',
                          'invalid_host',
                          'permission_denied',
                          'timeout',
                          'download_error',
                          'other',
                        ]).annotate({
                          description:
                            'Why fetching failed, such as not_found, disabled, invalid_host, permission_denied or timeout',
                        }),
                        details: Schema.NullOr(Schema.String).annotate({
                          description: 'More details about the failure',
                        }),
                      }),
                      Schema.NullOr(Schema.Null),
                    ]).annotate({
                      description:
                        "Result of fetching the frame's source map from the web. Null when there's no data",
                    }),
                  }).annotate({
                    description: "Results of fetching the frame's files from the web",
                  }),
                }),
              ).annotate({
                description: 'Source map debug results for each frame of the exception',
              }),
            }),
          ).annotate({ description: 'Source map debug results for each exception in the event' }),
          has_debug_ids: Schema.Boolean.annotate({
            description: 'Whether the event has debug IDs',
          }),
          min_debug_id_sdk_version: Schema.NullOr(Schema.String).annotate({
            description: "Minimum SDK version that supports debug IDs. Null when there's none",
          }),
          sdk_version: Schema.NullOr(Schema.String).annotate({
            description: 'Version of the SDK that sent the event',
          }),
          project_has_some_artifact_bundle: Schema.Boolean.annotate({
            description: 'Whether the project has any artifact bundles',
          }),
          release_has_some_artifact: Schema.Boolean.annotate({
            description: "Whether the event's release has any uploaded artifacts",
          }),
          has_uploaded_some_artifact_with_a_debug_id: Schema.Boolean.annotate({
            description: 'Whether any artifact with a debug ID was uploaded for the project',
          }),
          sdk_debug_id_support: Schema.Literals([
            'not-supported',
            'unofficial-sdk',
            'needs-upgrade',
            'full',
          ]).annotate({
            description:
              "Whether the event's SDK supports debug IDs: not-supported, unofficial-sdk, needs-upgrade or full",
          }),
          has_scraping_data: Schema.Boolean.annotate({
            description: 'Whether the event has data about fetching source files from the web',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDifsAssemble: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          body: Schema.Record(
            Schema.String,
            Schema.Struct({
              name: Schema.String.annotate({
                description:
                  'The file name. A ProGuard mapping without `debug_id` can carry it in the name, as in `/proguard/mapping-<uuid>.txt`.',
              }),
              chunks: Schema.Array(
                Schema.String.check(Schema.isPattern(/^[0-9a-f]{40}$/)),
              ).annotate({
                description:
                  "The SHA-1 checksums of the file's chunks, in order. Upload missing chunks with the chunk upload endpoint. Send an empty list to poll the file's state.",
              }),
              debug_id: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^[A-Fa-f0-9-]+$/)).annotate({
                  description:
                    'The debug ID to store the file under, overriding the one read from the file.',
                }),
              ),
            }),
          ).annotate({
            description: 'The files to assemble, keyed by the SHA-1 checksum of each whole file.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Struct({
            state: Schema.String.annotate({
              description: 'State of the file: ok, not_found, created, assembling or error',
            }),
            missingChunks: Schema.Array(Schema.String).annotate({
              description: "Checksums of the chunks the server doesn't have yet",
            }),
            detail: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Error message when the state is error',
              }),
            ),
            dif: Schema.optionalKey(
              Schema.Struct({
                id: Schema.String.annotate({ description: 'ID of the debug file' }),
                uuid: Schema.String.annotate({
                  description: 'Debug ID without the age suffix, as a UUID',
                }),
                debugId: Schema.String.annotate({ description: 'Debug ID of the file' }),
                codeId: Schema.NullOr(Schema.String).annotate({
                  description:
                    'Code ID of the file, such as the GNU build ID. Null when the file has none',
                }),
                cpuName: Schema.String.annotate({
                  description: 'CPU architecture of the file, such as x86_64 or arm64',
                }),
                objectName: Schema.String.annotate({ description: 'Name of the object file' }),
                symbolType: Schema.String.annotate({
                  description:
                    'Format of the file, such as macho, elf, pe, pdb, breakpad or proguard',
                }),
                headers: Schema.Record(Schema.String, Schema.String).annotate({
                  description: 'HTTP headers to download the file with, such as Content-Type',
                }),
                size: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Size of the file in bytes',
                }),
                sha1: Schema.String.annotate({ description: 'SHA-1 checksum of the file' }),
                dateCreated: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'When the file was uploaded (ISO 8601)' }),
                data: Schema.Struct({
                  type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Kind of the object, such as executable, debug companion or library. Left out for mapping files',
                    }),
                  ),
                  features: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        'Debug features the file provides, such as symtab, debug, unwind, sources or mapping',
                    }),
                  ),
                }).annotate({
                  description:
                    'Extra data about the file, such as its features. Empty when not known',
                }),
              }).annotate({
                description: 'Debug file created from the chunks. Only set when the state is ok',
              }),
            ),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDsyms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          query: Schema.optionalKey(Schema.String),
          debug_id: Schema.optionalKey(Schema.String),
          code_id: Schema.optionalKey(Schema.String),
          file_formats: Schema.optionalKey(Schema.Array(Schema.String)),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.String.annotate({ description: 'ID of the debug file' }),
            uuid: Schema.String.annotate({
              description: 'Debug ID without the age suffix, as a UUID',
            }),
            debugId: Schema.String.annotate({ description: 'Debug ID of the file' }),
            codeId: Schema.NullOr(Schema.String).annotate({
              description:
                'Code ID of the file, such as the GNU build ID. Null when the file has none',
            }),
            cpuName: Schema.String.annotate({
              description: 'CPU architecture of the file, such as x86_64 or arm64',
            }),
            objectName: Schema.String.annotate({ description: 'Name of the object file' }),
            symbolType: Schema.String.annotate({
              description: 'Format of the file, such as macho, elf, pe, pdb, breakpad or proguard',
            }),
            headers: Schema.Record(Schema.String, Schema.String).annotate({
              description: 'HTTP headers to download the file with, such as Content-Type',
            }),
            size: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Size of the file in bytes',
            }),
            sha1: Schema.String.annotate({ description: 'SHA-1 checksum of the file' }),
            dateCreated: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the file was uploaded (ISO 8601)' }),
            data: Schema.Struct({
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Kind of the object, such as executable, debug companion or library. Left out for mapping files',
                }),
              ),
              features: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Debug features the file provides, such as symtab, debug, unwind, sources or mapping',
                }),
              ),
            }).annotate({
              description: 'Extra data about the file, such as its features. Empty when not known',
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugFilesPreprodartifactsAssemble: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          checksum: Schema.String.check(Schema.isPattern(/^[0-9a-f]{40}$/)).annotate({
            description: 'SHA-1 checksum of the whole build file.',
          }),
          chunks: Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-f]{40}$/))).annotate({
            description:
              "SHA-1 checksums of the file's chunks, in order. Upload missing chunks with the chunk upload endpoint first.",
          }),
          build_configuration: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the build configuration, such as `Release` or `Debug`.',
            }),
          ),
          release_notes: Schema.optionalKey(
            Schema.String.annotate({ description: 'Release notes to show with the build.' }),
          ),
          install_groups: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            )
              .check(Schema.isMinLength(1), Schema.isMaxLength(16), Schema.isUnique())
              .annotate({ description: 'Install groups that can install the build.' }),
          ),
          head_sha: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(|[0-9a-f]{40})$/)).annotate({
              description: 'SHA of the commit the build was made from.',
            }),
          ),
          base_sha: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(|[0-9a-f]{40})$/)).annotate({
              description:
                'SHA of the commit to compare against, such as the merge base of a pull request. Requires `head_sha`.',
            }),
          ),
          provider: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'VCS provider of the repository, such as `github`.' }),
          ),
          head_repo_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Name of the repository the build was made from, such as `owner/repo`.',
            }),
          ),
          base_repo_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Name of the repository of the base commit, such as `owner/repo`.',
            }),
          ),
          head_ref: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
              ),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Branch or ref the build was made from, such as `feature/xyz`.',
            }),
          ),
          base_ref: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
              ),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Branch or ref of the base commit, such as `main`.' }),
          ),
          pr_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'Number of the pull request the build belongs to.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.String.annotate({
            description:
              'State of the build file: not_found if chunks are missing or none were sent, created once the build is queued for assembly',
          }),
          missingChunks: Schema.Array(Schema.String).annotate({
            description: "Checksums of the chunks the server doesn't have yet",
          }),
          artifactUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'URL of the build in Sentry. Only set when the state is created',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.String.annotate({
              description:
                'ID of the inbound filter, such as browser-extensions or legacy-browsers',
            }),
            active: Schema.Union([Schema.Boolean, Schema.Array(Schema.String)]).annotate({
              description:
                'Whether the filter is on. For legacy-browsers, the list of browsers it filters',
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugFiltersFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          filter_id: Schema.String,
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Toggle the browser-extensions, localhost, filtered-transaction, or web-crawlers filter on or off.',
            }),
          ),
          subfilters: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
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
              ]).annotate({
                description:
                  '* `ie`\n* `edge`\n* `safari`\n* `firefox`\n* `chrome`\n* `opera`\n* `android`\n* `opera_mini`\n* `ie_pre_9`\n* `ie9`\n* `ie10`\n* `ie11`\n* `opera_pre_15`\n* `android_pre_4`\n* `safari_pre_6`\n* `opera_mini_pre_8`\n* `edge_pre_79`',
              }),
            ).annotate({
              description:
                '\nSpecifies which legacy browser filters should be active. Anything excluded from the list will be\ndisabled. The options are:\n- `ie` - Internet Explorer Version 11 and lower\n- `edge` - Edge Version 110 and lower\n- `safari` - Safari Version 15 and lower\n- `firefox` - Firefox Version 110 and lower\n- `chrome` - Chrome Version 110 and lower\n- `opera` - Opera Version 99 and lower\n- `android` - Android Version 3 and lower\n- `opera_mini` - Opera Mini Version 34 and lower\n\nDeprecated options:\n- `ie_pre_9` - Internet Explorer Version 8 and lower\n- `ie9` - Internet Explorer Version 9\n- `ie10` - Internet Explorer Version 10\n- `ie11` - Internet Explorer Version 11\n- `safari_pre_6` - Safari Version 5 and lower\n- `opera_pre_15` - Opera Version 14 and lower\n- `opera_mini_pre_8` - Opera Mini Version 8 and lower\n- `android_pre_4` - Android Version 3 and lower\n- `edge_pre_79` - Edge Version 18 and lower (non Chromium based)\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.String.annotate({
              description: 'ID of the client key, same as its public key',
            }),
            name: Schema.String.annotate({ description: 'Name of the client key' }),
            label: Schema.String.annotate({ description: 'Name of the client key, same as name' }),
            public: Schema.NullOr(Schema.String).annotate({ description: 'Public key' }),
            secret: Schema.NullOr(Schema.String).annotate({ description: 'Secret key' }),
            projectId: Schema.Number.check(Schema.isInt()).annotate({
              description: 'ID of the project the key belongs to',
            }),
            isActive: Schema.Boolean.annotate({
              description: 'Whether the client key accepts events',
            }),
            rateLimit: Schema.NullOr(
              Schema.Struct({
                window: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Rate limit window in seconds',
                }),
                count: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of events accepted per window',
                }),
              }),
            ).annotate({
              description: "Rate limit for events sent with the key. Null when there's none",
            }),
            dsn: Schema.Struct({
              secret: Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
              ).annotate({ description: 'DSN that includes the secret key' }),
              public: Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
              ).annotate({ description: 'Public DSN to configure SDKs with' }),
              csp: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: 'Endpoint for Content Security Policy reports',
              }),
              security: Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
              ).annotate({ description: 'Endpoint for security reports' }),
              minidump: Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
              ).annotate({ description: 'Endpoint for minidump crash reports' }),
              nel: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: 'Endpoint for Network Error Logging reports',
              }),
              unreal: Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
              ).annotate({ description: 'Endpoint for Unreal Engine crash reports' }),
              crons: Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
              ).annotate({ description: 'Endpoint for cron monitor check-ins' }),
              cdn: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: 'URL of the JavaScript SDK Loader script',
              }),
              playstation: Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
              ).annotate({ description: 'Endpoint for PlayStation crash reports' }),
              integration: Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
              ).annotate({
                description:
                  'Base URL for integration endpoints, such as the OpenTelemetry endpoints',
              }),
              otlp_traces: Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
              ).annotate({ description: 'OpenTelemetry (OTLP) endpoint for traces' }),
              otlp_logs: Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
              ).annotate({ description: 'OpenTelemetry (OTLP) endpoint for logs' }),
            }).annotate({ description: 'DSN and ingestion endpoints for the key' }),
            browserSdkVersion: Schema.String.annotate({
              description: 'JavaScript SDK version the Loader serves',
            }),
            browserSdk: Schema.Struct({
              choices: Schema.Array(Schema.Array(Schema.String)).annotate({
                description:
                  'JavaScript SDK versions the Loader can serve, as [value, label] pairs',
              }),
            }).annotate({ description: 'JavaScript SDK versions the Loader can serve' }),
            dateCreated: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'When the client key was created (ISO 8601)' }),
            dynamicSdkLoaderOptions: Schema.Struct({
              hasReplay: Schema.Boolean.annotate({
                description: 'Whether the Loader enables Session Replay',
              }),
              hasPerformance: Schema.Boolean.annotate({
                description: 'Whether the Loader enables tracing',
              }),
              hasDebug: Schema.Boolean.annotate({
                description: 'Whether the Loader loads the debug bundle',
              }),
              hasFeedback: Schema.Boolean.annotate({
                description: 'Whether the Loader enables User Feedback',
              }),
              hasLogsAndMetrics: Schema.Boolean.annotate({
                description: 'Whether the Loader enables logs and metrics',
              }),
            }).annotate({ description: 'Features the JavaScript SDK Loader enables' }),
            useCase: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'What the key is used for, such as user or profiling. Only included for superusers',
              }),
            ),
          }).annotate({ description: 'This represents a Sentry Project Client Key.' }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ),
            ).annotate({
              description:
                'The optional name of the key. If not provided it will be automatically generated.',
            }),
          ),
          rateLimit: Schema.optionalKey(
            Schema.Struct({
              count: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
              window: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(86400),
                  ),
                ),
              ),
            }).annotate({
              description:
                'Applies a rate limit to cap the number of errors accepted during a given time window. To\ndisable entirely set `rateLimit` to null.\n```json\n{\n    "rateLimit": {\n        "window": 7200, // time in seconds\n        "count": 1000 // error cap\n    }\n}\n```',
            }),
          ),
          useCase: Schema.Literals(['user', 'profiling', 'tempest', 'demo'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('user')))
            .annotate({ description: '* `user`\n* `profiling`\n* `tempest`\n* `demo`' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'ID of the client key, same as its public key',
          }),
          name: Schema.String.annotate({ description: 'Name of the client key' }),
          label: Schema.String.annotate({ description: 'Name of the client key, same as name' }),
          public: Schema.NullOr(Schema.String).annotate({ description: 'Public key' }),
          secret: Schema.NullOr(Schema.String).annotate({ description: 'Secret key' }),
          projectId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the project the key belongs to',
          }),
          isActive: Schema.Boolean.annotate({
            description: 'Whether the client key accepts events',
          }),
          rateLimit: Schema.NullOr(
            Schema.Struct({
              window: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Rate limit window in seconds',
              }),
              count: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of events accepted per window',
              }),
            }),
          ).annotate({
            description: "Rate limit for events sent with the key. Null when there's none",
          }),
          dsn: Schema.Struct({
            secret: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
              { description: 'DSN that includes the secret key' },
            ),
            public: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
              { description: 'Public DSN to configure SDKs with' },
            ),
            csp: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'Endpoint for Content Security Policy reports',
            }),
            security: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
            ).annotate({ description: 'Endpoint for security reports' }),
            minidump: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
            ).annotate({ description: 'Endpoint for minidump crash reports' }),
            nel: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'Endpoint for Network Error Logging reports',
            }),
            unreal: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
              { description: 'Endpoint for Unreal Engine crash reports' },
            ),
            crons: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'Endpoint for cron monitor check-ins',
            }),
            cdn: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'URL of the JavaScript SDK Loader script',
            }),
            playstation: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
            ).annotate({ description: 'Endpoint for PlayStation crash reports' }),
            integration: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
            ).annotate({
              description:
                'Base URL for integration endpoints, such as the OpenTelemetry endpoints',
            }),
            otlp_traces: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
            ).annotate({ description: 'OpenTelemetry (OTLP) endpoint for traces' }),
            otlp_logs: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
            ).annotate({ description: 'OpenTelemetry (OTLP) endpoint for logs' }),
          }).annotate({ description: 'DSN and ingestion endpoints for the key' }),
          browserSdkVersion: Schema.String.annotate({
            description: 'JavaScript SDK version the Loader serves',
          }),
          browserSdk: Schema.Struct({
            choices: Schema.Array(Schema.Array(Schema.String)).annotate({
              description: 'JavaScript SDK versions the Loader can serve, as [value, label] pairs',
            }),
          }).annotate({ description: 'JavaScript SDK versions the Loader can serve' }),
          dateCreated: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({ description: 'When the client key was created (ISO 8601)' }),
          dynamicSdkLoaderOptions: Schema.Struct({
            hasReplay: Schema.Boolean.annotate({
              description: 'Whether the Loader enables Session Replay',
            }),
            hasPerformance: Schema.Boolean.annotate({
              description: 'Whether the Loader enables tracing',
            }),
            hasDebug: Schema.Boolean.annotate({
              description: 'Whether the Loader loads the debug bundle',
            }),
            hasFeedback: Schema.Boolean.annotate({
              description: 'Whether the Loader enables User Feedback',
            }),
            hasLogsAndMetrics: Schema.Boolean.annotate({
              description: 'Whether the Loader enables logs and metrics',
            }),
          }).annotate({ description: 'Features the JavaScript SDK Loader enables' }),
          useCase: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'What the key is used for, such as user or profiling. Only included for superusers',
            }),
          ),
        }).annotate({ description: 'This represents a Sentry Project Client Key.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          key_id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'ID of the client key, same as its public key',
          }),
          name: Schema.String.annotate({ description: 'Name of the client key' }),
          label: Schema.String.annotate({ description: 'Name of the client key, same as name' }),
          public: Schema.NullOr(Schema.String).annotate({ description: 'Public key' }),
          secret: Schema.NullOr(Schema.String).annotate({ description: 'Secret key' }),
          projectId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the project the key belongs to',
          }),
          isActive: Schema.Boolean.annotate({
            description: 'Whether the client key accepts events',
          }),
          rateLimit: Schema.NullOr(
            Schema.Struct({
              window: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Rate limit window in seconds',
              }),
              count: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of events accepted per window',
              }),
            }),
          ).annotate({
            description: "Rate limit for events sent with the key. Null when there's none",
          }),
          dsn: Schema.Struct({
            secret: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
              { description: 'DSN that includes the secret key' },
            ),
            public: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
              { description: 'Public DSN to configure SDKs with' },
            ),
            csp: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'Endpoint for Content Security Policy reports',
            }),
            security: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
            ).annotate({ description: 'Endpoint for security reports' }),
            minidump: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
            ).annotate({ description: 'Endpoint for minidump crash reports' }),
            nel: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'Endpoint for Network Error Logging reports',
            }),
            unreal: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
              { description: 'Endpoint for Unreal Engine crash reports' },
            ),
            crons: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'Endpoint for cron monitor check-ins',
            }),
            cdn: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'URL of the JavaScript SDK Loader script',
            }),
            playstation: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
            ).annotate({ description: 'Endpoint for PlayStation crash reports' }),
            integration: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
            ).annotate({
              description:
                'Base URL for integration endpoints, such as the OpenTelemetry endpoints',
            }),
            otlp_traces: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
            ).annotate({ description: 'OpenTelemetry (OTLP) endpoint for traces' }),
            otlp_logs: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
            ).annotate({ description: 'OpenTelemetry (OTLP) endpoint for logs' }),
          }).annotate({ description: 'DSN and ingestion endpoints for the key' }),
          browserSdkVersion: Schema.String.annotate({
            description: 'JavaScript SDK version the Loader serves',
          }),
          browserSdk: Schema.Struct({
            choices: Schema.Array(Schema.Array(Schema.String)).annotate({
              description: 'JavaScript SDK versions the Loader can serve, as [value, label] pairs',
            }),
          }).annotate({ description: 'JavaScript SDK versions the Loader can serve' }),
          dateCreated: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({ description: 'When the client key was created (ISO 8601)' }),
          dynamicSdkLoaderOptions: Schema.Struct({
            hasReplay: Schema.Boolean.annotate({
              description: 'Whether the Loader enables Session Replay',
            }),
            hasPerformance: Schema.Boolean.annotate({
              description: 'Whether the Loader enables tracing',
            }),
            hasDebug: Schema.Boolean.annotate({
              description: 'Whether the Loader loads the debug bundle',
            }),
            hasFeedback: Schema.Boolean.annotate({
              description: 'Whether the Loader enables User Feedback',
            }),
            hasLogsAndMetrics: Schema.Boolean.annotate({
              description: 'Whether the Loader enables logs and metrics',
            }),
          }).annotate({ description: 'Features the JavaScript SDK Loader enables' }),
          useCase: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'What the key is used for, such as user or profiling. Only included for superusers',
            }),
          ),
        }).annotate({ description: 'This represents a Sentry Project Client Key.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          key_id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name for the client key' }),
          ),
          isActive: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Activate or deactivate the client key.' }),
          ),
          rateLimit: Schema.optionalKey(
            Schema.Struct({
              count: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
              window: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(86400),
                  ),
                ),
              ),
            }).annotate({
              description:
                'Applies a rate limit to cap the number of errors accepted during a given time window. To\ndisable entirely set `rateLimit` to null.\n```json\n{\n    "rateLimit": {\n        "window": 7200, // time in seconds\n        "count": 1000 // error cap\n    }\n}\n```',
            }),
          ),
          browserSdkVersion: Schema.optionalKey(
            Schema.Literals(['latest', '7.x']).annotate({
              description:
                'The Sentry Javascript SDK version to use. The currently supported options are:\n\n* `latest` - Most recent version\n* `7.x` - Version 7 releases',
            }),
          ),
          dynamicSdkLoaderOptions: Schema.optionalKey(
            Schema.Struct({
              hasReplay: Schema.optionalKey(Schema.Boolean),
              hasPerformance: Schema.optionalKey(Schema.Boolean),
              hasDebug: Schema.optionalKey(Schema.Boolean),
              hasFeedback: Schema.optionalKey(Schema.Boolean),
              hasLogsAndMetrics: Schema.optionalKey(Schema.Boolean),
            }).annotate({
              description:
                'Configures multiple options for the Javascript Loader Script.\n- `Performance Monitoring`\n- `Debug Bundles & Logging`\n- `Session Replay` - Note that the loader will load the ES6 bundle instead of the ES5 bundle.\n- `User Feedback` - Note that the loader will load the ES6 bundle instead of the ES5 bundle.\n- `Logs and Metrics` - Note that the loader will load the ES6 bundle instead of the ES5 bundle. Requires SDK >= 10.0.0.\n```json\n{\n    "dynamicSdkLoaderOptions": {\n        "hasReplay": true,\n        "hasPerformance": true,\n        "hasDebug": true,\n        "hasFeedback": true,\n        "hasLogsAndMetrics": true\n    }\n}\n```',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'ID of the client key, same as its public key',
          }),
          name: Schema.String.annotate({ description: 'Name of the client key' }),
          label: Schema.String.annotate({ description: 'Name of the client key, same as name' }),
          public: Schema.NullOr(Schema.String).annotate({ description: 'Public key' }),
          secret: Schema.NullOr(Schema.String).annotate({ description: 'Secret key' }),
          projectId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the project the key belongs to',
          }),
          isActive: Schema.Boolean.annotate({
            description: 'Whether the client key accepts events',
          }),
          rateLimit: Schema.NullOr(
            Schema.Struct({
              window: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Rate limit window in seconds',
              }),
              count: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of events accepted per window',
              }),
            }),
          ).annotate({
            description: "Rate limit for events sent with the key. Null when there's none",
          }),
          dsn: Schema.Struct({
            secret: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
              { description: 'DSN that includes the secret key' },
            ),
            public: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
              { description: 'Public DSN to configure SDKs with' },
            ),
            csp: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'Endpoint for Content Security Policy reports',
            }),
            security: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
            ).annotate({ description: 'Endpoint for security reports' }),
            minidump: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
            ).annotate({ description: 'Endpoint for minidump crash reports' }),
            nel: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'Endpoint for Network Error Logging reports',
            }),
            unreal: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
              { description: 'Endpoint for Unreal Engine crash reports' },
            ),
            crons: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'Endpoint for cron monitor check-ins',
            }),
            cdn: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'URL of the JavaScript SDK Loader script',
            }),
            playstation: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
            ).annotate({ description: 'Endpoint for PlayStation crash reports' }),
            integration: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
            ).annotate({
              description:
                'Base URL for integration endpoints, such as the OpenTelemetry endpoints',
            }),
            otlp_traces: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
            ).annotate({ description: 'OpenTelemetry (OTLP) endpoint for traces' }),
            otlp_logs: Schema.String.check(
              Schema.makeFilter((input) => URL.canParse(input)),
            ).annotate({ description: 'OpenTelemetry (OTLP) endpoint for logs' }),
          }).annotate({ description: 'DSN and ingestion endpoints for the key' }),
          browserSdkVersion: Schema.String.annotate({
            description: 'JavaScript SDK version the Loader serves',
          }),
          browserSdk: Schema.Struct({
            choices: Schema.Array(Schema.Array(Schema.String)).annotate({
              description: 'JavaScript SDK versions the Loader can serve, as [value, label] pairs',
            }),
          }).annotate({ description: 'JavaScript SDK versions the Loader can serve' }),
          dateCreated: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({ description: 'When the client key was created (ISO 8601)' }),
          dynamicSdkLoaderOptions: Schema.Struct({
            hasReplay: Schema.Boolean.annotate({
              description: 'Whether the Loader enables Session Replay',
            }),
            hasPerformance: Schema.Boolean.annotate({
              description: 'Whether the Loader enables tracing',
            }),
            hasDebug: Schema.Boolean.annotate({
              description: 'Whether the Loader loads the debug bundle',
            }),
            hasFeedback: Schema.Boolean.annotate({
              description: 'Whether the Loader enables User Feedback',
            }),
            hasLogsAndMetrics: Schema.Boolean.annotate({
              description: 'Whether the Loader enables logs and metrics',
            }),
          }).annotate({ description: 'Features the JavaScript SDK Loader enables' }),
          useCase: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'What the key is used for, such as user or profiling. Only included for superusers',
            }),
          ),
        }).annotate({ description: 'This represents a Sentry Project Client Key.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          key_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            externalUsers: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  externalId: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'ID of the user or team in the provider',
                    }),
                  ),
                  userId: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'ID of the Sentry user. Only set for user mappings',
                    }),
                  ),
                  teamId: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'ID of the Sentry team. Only set for team mappings',
                    }),
                  ),
                  id: Schema.String.annotate({ description: 'ID of the external actor mapping' }),
                  provider: Schema.String.annotate({
                    description: 'Provider of the external actor, such as github or slack',
                  }),
                  externalName: Schema.String.annotate({
                    description: 'Name of the user or team in the provider, such as @octocat',
                  }),
                  integrationId: Schema.String.annotate({
                    description: 'ID of the integration the mapping belongs to',
                  }),
                }),
              ).annotate({
                description:
                  "Users in external providers, such as Slack or GitHub, linked to the member's user. Included only when requested",
              }),
            ),
            id: Schema.String.annotate({ description: 'Organization member ID' }),
            email: Schema.String.annotate({
              description:
                "Email address of the member's user, or the invited email address if they have no account yet",
            }),
            name: Schema.String.annotate({
              description:
                "Display name of the member's user, or their email address if they have no account yet",
            }),
            user: Schema.NullOr(
              Schema.Struct({
                identities: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.String.annotate({ description: 'SSO identity ID' }),
                      name: Schema.String.annotate({
                        description: "User's identifier at the auth provider",
                      }),
                      organization: Schema.Struct({
                        slug: Schema.String.annotate({ description: 'Organization slug' }),
                        name: Schema.String.annotate({ description: 'Organization name' }),
                      }).annotate({ description: 'Organization the auth provider belongs to' }),
                      provider: Schema.Struct({
                        id: Schema.String.annotate({
                          description: 'Auth provider key, such as google or saml2',
                        }),
                        name: Schema.String.annotate({
                          description: 'Display name of the auth provider',
                        }),
                      }).annotate({ description: 'Auth provider of the identity' }),
                      dateVerified: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'When the identity was last verified by signing in through the auth provider',
                      }),
                      dateSynced: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description: 'When the identity was last synced from the auth provider',
                      }),
                    }),
                  ).annotate({
                    description:
                      'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                  }),
                ),
                avatar: Schema.optionalKey(
                  Schema.Struct({
                    avatarType: Schema.optionalKey(
                      Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate({
                        description: 'Avatar type',
                      }),
                    ),
                    avatarUuid: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
                      ).annotate({ description: 'ID of the uploaded avatar image, or null' }),
                    ),
                    avatarUrl: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'URL of the avatar image, or null if none is set',
                      }),
                    ),
                  }).annotate({ description: 'User avatar' }),
                ),
                authenticators: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.String.annotate({ description: 'Authenticator ID' }),
                      type: Schema.String.annotate({
                        description: 'Authenticator type, such as totp, sms, u2f or recovery',
                      }),
                      name: Schema.String.annotate({
                        description: 'Display name of the authenticator type',
                      }),
                      dateCreated: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'When the authenticator was added' }),
                      dateUsed: Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ).annotate({ description: 'When the authenticator was last used, or null' }),
                    }),
                  ).annotate({
                    description:
                      'Two-factor authenticators of the user, without backup methods such as recovery codes',
                  }),
                ),
                canReset2fa: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                  }),
                ),
                id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                  description: 'User ID',
                }),
                name: Schema.String.annotate({
                  description:
                    "Display name: the user's name, or their email or username if no name is set",
                }),
                username: Schema.String.annotate({ description: 'Username' }),
                email: Schema.String.annotate({ description: 'Primary email address' }),
                avatarUrl: Schema.String.annotate({
                  description: 'Gravatar URL for the primary email address',
                }),
                isActive: Schema.Boolean.annotate({ description: 'Whether the account is active' }),
                isSuspended: Schema.Boolean.annotate({
                  description: "Whether the account is suspended. Suspended users can't sign in",
                }),
                hasPasswordAuth: Schema.Boolean.annotate({
                  description: 'Whether the user has a password set',
                }),
                isManaged: Schema.Boolean.annotate({
                  description:
                    'Whether the account is managed, which stops the user from changing their username, password and similar details',
                }),
                dateJoined: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'When the account was created' }),
                lastLogin: Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({ description: 'When the user last signed in, or null' }),
                has2fa: Schema.Boolean.annotate({
                  description: 'Whether the user has two-factor authentication enabled',
                }),
                lastActive: Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({ description: 'When the user was last active, or null' }),
                isSuperuser: Schema.Boolean.annotate({
                  description: 'Whether the user is a superuser',
                }),
                isStaff: Schema.Boolean.annotate({
                  description: 'Whether the user has staff status',
                }),
                experiments: Schema.Record(Schema.String, Schema.String).annotate({
                  description: 'Deprecated. Always an empty object',
                }),
                emails: Schema.Array(
                  Schema.Struct({
                    id: Schema.String.annotate({ description: 'Email ID' }),
                    email: Schema.String.annotate({ description: 'Email address' }),
                    is_verified: Schema.Boolean.annotate({
                      description: 'Whether the email address is verified',
                    }),
                  }),
                ).annotate({
                  description:
                    'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                }),
              }),
            ).annotate({
              description:
                "The member's user. Null for invited members without an account, or if the user can't be found",
            }),
            orgRole: Schema.String.annotate({
              description: "ID of the member's organization role",
            }),
            pending: Schema.Boolean.annotate({
              description:
                "Whether the member has no user account linked yet, as with an invite that hasn't been accepted",
            }),
            expired: Schema.Boolean.annotate({
              description: "Whether the member's invite has expired",
            }),
            flags: Schema.Struct({
              'idp:provisioned': Schema.Boolean.annotate({
                description:
                  "Whether the member is provisioned and managed through the organization's identity provider (SCIM)",
              }),
              'idp:role-restricted': Schema.Boolean.annotate({
                description:
                  "Whether the member's organization role is set by the identity provider through SCIM",
              }),
              'sso:linked': Schema.Boolean.annotate({
                description:
                  "Whether the member has linked their account to the organization's SSO provider",
              }),
              'sso:invalid': Schema.Boolean.annotate({
                description: "Whether the member's SSO link is invalid",
              }),
              'member-limit:restricted': Schema.Boolean.annotate({
                description: "Whether the member is restricted by the plan's member limit",
              }),
              'partnership:restricted': Schema.Boolean.annotate({
                description:
                  "Whether the member is managed by an active partnership and can't be changed until it ends",
              }),
            }).annotate({ description: 'Member flags' }),
            dateCreated: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the member was added or invited' }),
            inviteStatus: Schema.NullOr(
              Schema.Literals(['approved', 'requested_to_be_invited', 'requested_to_join']),
            ).annotate({ description: 'Invite status' }),
            inviterName: Schema.NullOr(Schema.String).annotate({
              description: 'Name of the user who invited the member, or null',
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          monitor_id_or_slug: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'ID of the monitor' }),
          name: Schema.String.annotate({ description: 'Name of the monitor' }),
          slug: Schema.String.annotate({
            description: 'Slug that identifies the monitor in the organization',
          }),
          status: Schema.Literals([
            'active',
            'disabled',
            'pending_deletion',
            'deletion_in_progress',
          ]).annotate({
            description: "Status of the monitor. Disabled monitors don't accept check-ins",
          }),
          isMuted: Schema.Boolean.annotate({
            description: "Whether incidents are muted in all of the monitor's environments",
          }),
          isUpserting: Schema.Boolean.annotate({
            description: 'Whether the most recent check-in was an upsert check-in',
          }),
          config: Schema.Struct({
            schedule_type: Schema.Literals(['crontab', 'interval']).annotate({
              description: 'Type of schedule: crontab or interval',
            }),
            schedule: Schema.Union([
              Schema.String,
              Schema.Array(
                Schema.Union([
                  Schema.Number.check(Schema.isInt()),
                  Schema.Literals(['year', 'month', 'week', 'day', 'hour', 'minute']),
                ]),
              ),
            ]).annotate({
              description:
                'Schedule of the monitor: a crontab string, or a [value, unit] pair for intervals, such as [1, "day"]',
            }),
            checkin_margin: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'How long in minutes after the expected check-in time to wait before the check-in counts as missed',
            }),
            max_runtime: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'How long in minutes a check-in can stay in progress before it counts as failed',
            }),
            timezone: Schema.NullOr(Schema.String).annotate({
              description: 'Timezone the schedule is evaluated in, as a tz database name',
            }),
            failure_issue_threshold: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Number of consecutive missed or failed check-ins before an issue is created',
            }),
            recovery_threshold: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Number of consecutive successful check-ins before the issue is resolved',
            }),
            alert_rule_id: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'ID of the alert rule linked to the monitor',
            }),
          }).annotate({ description: 'Configuration of the monitor' }),
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the monitor was created (ISO 8601)' }),
          project: Schema.Struct({
            stats: Schema.optionalKey(
              Schema.Union([
                Schema.Array(Schema.Array(Schema.Number.check(Schema.isInt()))),
                Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
              ]).annotate({
                description:
                  'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
              }),
            ),
            transactionStats: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
                description:
                  'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
              }),
            ),
            sessionStats: Schema.optionalKey(
              Schema.Struct({
                currentCrashFreeRate: Schema.NullOr(Schema.Number).annotate({
                  description:
                    "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                }),
                previousCrashFreeRate: Schema.NullOr(Schema.Number).annotate({
                  description:
                    "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                }),
                hasHealthData: Schema.Boolean.annotate({
                  description: 'Whether the project has release health (session) data',
                }),
              }).annotate({
                description:
                  'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
              }),
            ),
            id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
              description: 'ID of the project',
            }),
            slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
              description: 'Slug of the project',
            }),
            name: Schema.String.annotate({ description: 'Name of the project' }),
            platform: Schema.NullOr(Schema.String).annotate({
              description: 'Platform of the project',
            }),
            dateCreated: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the project was created (ISO 8601)' }),
            isBookmarked: Schema.Boolean.annotate({
              description: 'Whether the requesting user bookmarked the project',
            }),
            isMember: Schema.Boolean.annotate({
              description:
                'Whether the requesting user is a member of a team with access to the project',
            }),
            features: Schema.Array(Schema.String).annotate({
              description: 'Features enabled for the project',
            }),
            firstEvent: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'When the project received its first event (ISO 8601)' }),
            firstTransactionEvent: Schema.Boolean.annotate({
              description: 'Whether the project has sent transactions',
            }),
            access: Schema.Array(Schema.String).annotate({
              description:
                'Scopes the requesting user has on the project through team membership and organization role',
            }),
            hasAccess: Schema.Boolean.annotate({
              description: 'Whether the requesting user has access to the project',
            }),
            hasFeedbacks: Schema.Boolean.annotate({
              description: 'Whether the project has sent user feedback',
            }),
            hasFlags: Schema.Boolean.annotate({
              description: 'Whether the project has sent feature flags',
            }),
            hasMinifiedStackTrace: Schema.Boolean.annotate({
              description: 'Whether the project has sent an event with a minified stack trace',
            }),
            hasMonitors: Schema.Boolean.annotate({
              description: 'Whether the project has cron monitors',
            }),
            hasNewFeedbacks: Schema.Boolean.annotate({
              description:
                'Whether the project has sent user feedback from the user feedback widget',
            }),
            hasProfiles: Schema.Boolean.annotate({
              description: 'Whether the project has sent profiles',
            }),
            hasReplays: Schema.Boolean.annotate({
              description: 'Whether the project has sent replays',
            }),
            hasSessions: Schema.Boolean.annotate({
              description: 'Whether the project has sent sessions',
            }),
            hasInsightsHttp: Schema.Boolean.annotate({
              description: 'Whether the project has sent HTTP request spans used by Insights',
            }),
            hasInsightsDb: Schema.Boolean.annotate({
              description: 'Whether the project has sent database spans used by Insights',
            }),
            hasInsightsAssets: Schema.Boolean.annotate({
              description: 'Whether the project has sent asset spans used by Insights',
            }),
            hasInsightsAppStart: Schema.Boolean.annotate({
              description: 'Whether the project has sent app start spans used by Insights',
            }),
            hasInsightsScreenLoad: Schema.Boolean.annotate({
              description: 'Whether the project has sent screen load spans used by Insights',
            }),
            hasInsightsVitals: Schema.Boolean.annotate({
              description: 'Whether the project has sent web vitals spans used by Insights',
            }),
            hasInsightsCaches: Schema.Boolean.annotate({
              description: 'Whether the project has sent cache spans used by Insights',
            }),
            hasInsightsQueues: Schema.Boolean.annotate({
              description: 'Whether the project has sent queue spans used by Insights',
            }),
            hasInsightsAgentMonitoring: Schema.Boolean.annotate({
              description: 'Whether the project has sent AI agent spans used by Insights',
            }),
            hasInsightsMCP: Schema.Boolean.annotate({
              description: 'Whether the project has sent MCP spans used by Insights',
            }),
            hasLogs: Schema.Boolean.annotate({
              description: 'Whether the project has sent logs. Always true outside sentry.io',
            }),
            hasTraceMetrics: Schema.Boolean.annotate({
              description:
                'Whether the project has sent trace metrics. Always true outside sentry.io',
            }),
            isInternal: Schema.Boolean.annotate({
              description: "Whether this is the Sentry install's own internal project",
            }),
            isPublic: Schema.Boolean.annotate({ description: 'Whether the project is public' }),
            avatar: Schema.Struct({
              avatarType: Schema.optionalKey(
                Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate({
                  description: 'Avatar type',
                }),
              ),
              avatarUuid: Schema.optionalKey(
                Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/))).annotate({
                  description: 'ID of the uploaded avatar image, or null',
                }),
              ),
              avatarUrl: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'URL of the avatar image, or null if none is set',
                }),
              ),
            }).annotate({ description: 'Avatar of the project. Always a letter avatar' }),
            color: Schema.String.annotate({
              description:
                'Hex color code for the project, derived from its slug unless set explicitly',
            }),
            status: Schema.String.annotate({
              description: 'Status of the project: active, deleted, or unknown',
            }),
          }).annotate({ description: 'Project the monitor belongs to' }),
          environments: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({ description: 'Name of the environment' }),
              status: Schema.Literals([
                'active',
                'disabled',
                'pending_deletion',
                'deletion_in_progress',
                'ok',
                'error',
              ]).annotate({ description: 'Status of the monitor in the environment' }),
              isMuted: Schema.Boolean.annotate({
                description: 'Whether incidents are muted for the monitor in the environment',
              }),
              dateCreated: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'When the monitor was created (ISO 8601)' }),
              lastCheckIn: Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({
                description:
                  'When the most recent check-in was received, not counting missed check-ins (ISO 8601)',
              }),
              nextCheckIn: Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({ description: 'When the next check-in is expected (ISO 8601)' }),
              nextCheckInLatest: Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({
                description:
                  'Latest time the next check-in can arrive before it counts as missed (ISO 8601)',
              }),
              activeIncident: Schema.NullOr(
                Schema.Struct({
                  startingTimestamp: Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({ description: 'When the incident started (ISO 8601)' }),
                  resolvingTimestamp: Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({ description: 'When the incident was resolved (ISO 8601)' }),
                  brokenNotice: Schema.NullOr(
                    Schema.Struct({
                      userNotifiedTimestamp: Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ).annotate({
                        description:
                          'When users were notified that the monitor environment looks broken (ISO 8601)',
                      }),
                      environmentMutedTimestamp: Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ).annotate({
                        description: 'When the broken monitor environment was muted (ISO 8601)',
                      }),
                    }),
                  ).annotate({
                    description:
                      "Details of the broken monitor notice for the incident. Null when there's none",
                  }),
                }),
              ).annotate({
                description:
                  "Unresolved incident for the monitor in the environment. Null when there's none",
              }),
            }),
          ).annotate({ description: 'Environments the monitor has received check-ins for' }),
          owner: Schema.NullOr(
            Schema.Struct({
              type: Schema.Literals(['user', 'team']).annotate({
                description: 'Whether the actor is a user or a team',
              }),
              id: Schema.String.annotate({ description: 'ID of the user or team' }),
              name: Schema.String.annotate({
                description: 'Display name of the user, or slug of the team',
              }),
              email: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Email address of the user. Only set for users',
                }),
              ),
            }),
          ).annotate({
            description: "Team or user that owns the monitor. Null when there's no owner",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          monitor_id_or_slug: Schema.String,
          project: Schema.String.annotate({
            description: 'The project ID or slug to associate the monitor to.',
          }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description:
              'Name of the monitor. Used for notifications. If not set the slug will be derived from your monitor name.',
          }),
          config: Schema.Struct({
            schedule_type: Schema.optionalKey(
              Schema.Literals(['crontab', 'interval']).annotate({
                description:
                  'Currently supports "crontab" or "interval"\n\n* `crontab`\n* `interval`',
              }),
            ),
            schedule: Schema.Unknown.annotate({
              description:
                "Varies depending on the schedule_type. Is either a crontab string, or a 2 element tuple for intervals (e.g. [1, 'day'])",
            }),
            checkin_margin: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(40320),
                ),
              ).annotate({
                description:
                  'How long (in minutes) after the expected checkin time will we wait until we consider the checkin to have been missed.',
              }),
            ),
            max_runtime: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(10080),
                ),
              ).annotate({
                description:
                  'How long (in minutes) is the checkin allowed to run for in CheckInStatus.IN_PROGRESS before it is considered failed. Maximum 10080 (7 days).',
              }),
            ),
            timezone: Schema.optionalKey(
              Schema.Literals([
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
              ]).annotate({
                description:
                  'tz database style timezone string\n\n* `Africa/Abidjan`\n* `Africa/Accra`\n* `Africa/Addis_Ababa`\n* `Africa/Algiers`\n* `Africa/Asmara`\n* `Africa/Asmera`\n* `Africa/Bamako`\n* `Africa/Bangui`\n* `Africa/Banjul`\n* `Africa/Bissau`\n* `Africa/Blantyre`\n* `Africa/Brazzaville`\n* `Africa/Bujumbura`\n* `Africa/Cairo`\n* `Africa/Casablanca`\n* `Africa/Ceuta`\n* `Africa/Conakry`\n* `Africa/Dakar`\n* `Africa/Dar_es_Salaam`\n* `Africa/Djibouti`\n* `Africa/Douala`\n* `Africa/El_Aaiun`\n* `Africa/Freetown`\n* `Africa/Gaborone`\n* `Africa/Harare`\n* `Africa/Johannesburg`\n* `Africa/Juba`\n* `Africa/Kampala`\n* `Africa/Khartoum`\n* `Africa/Kigali`\n* `Africa/Kinshasa`\n* `Africa/Lagos`\n* `Africa/Libreville`\n* `Africa/Lome`\n* `Africa/Luanda`\n* `Africa/Lubumbashi`\n* `Africa/Lusaka`\n* `Africa/Malabo`\n* `Africa/Maputo`\n* `Africa/Maseru`\n* `Africa/Mbabane`\n* `Africa/Mogadishu`\n* `Africa/Monrovia`\n* `Africa/Nairobi`\n* `Africa/Ndjamena`\n* `Africa/Niamey`\n* `Africa/Nouakchott`\n* `Africa/Ouagadougou`\n* `Africa/Porto-Novo`\n* `Africa/Sao_Tome`\n* `Africa/Timbuktu`\n* `Africa/Tripoli`\n* `Africa/Tunis`\n* `Africa/Windhoek`\n* `America/Adak`\n* `America/Anchorage`\n* `America/Anguilla`\n* `America/Antigua`\n* `America/Araguaina`\n* `America/Argentina/Buenos_Aires`\n* `America/Argentina/Catamarca`\n* `America/Argentina/ComodRivadavia`\n* `America/Argentina/Cordoba`\n* `America/Argentina/Jujuy`\n* `America/Argentina/La_Rioja`\n* `America/Argentina/Mendoza`\n* `America/Argentina/Rio_Gallegos`\n* `America/Argentina/Salta`\n* `America/Argentina/San_Juan`\n* `America/Argentina/San_Luis`\n* `America/Argentina/Tucuman`\n* `America/Argentina/Ushuaia`\n* `America/Aruba`\n* `America/Asuncion`\n* `America/Atikokan`\n* `America/Atka`\n* `America/Bahia`\n* `America/Bahia_Banderas`\n* `America/Barbados`\n* `America/Belem`\n* `America/Belize`\n* `America/Blanc-Sablon`\n* `America/Boa_Vista`\n* `America/Bogota`\n* `America/Boise`\n* `America/Buenos_Aires`\n* `America/Cambridge_Bay`\n* `America/Campo_Grande`\n* `America/Cancun`\n* `America/Caracas`\n* `America/Catamarca`\n* `America/Cayenne`\n* `America/Cayman`\n* `America/Chicago`\n* `America/Chihuahua`\n* `America/Ciudad_Juarez`\n* `America/Coral_Harbour`\n* `America/Cordoba`\n* `America/Costa_Rica`\n* `America/Coyhaique`\n* `America/Creston`\n* `America/Cuiaba`\n* `America/Curacao`\n* `America/Danmarkshavn`\n* `America/Dawson`\n* `America/Dawson_Creek`\n* `America/Denver`\n* `America/Detroit`\n* `America/Dominica`\n* `America/Edmonton`\n* `America/Eirunepe`\n* `America/El_Salvador`\n* `America/Ensenada`\n* `America/Fort_Nelson`\n* `America/Fort_Wayne`\n* `America/Fortaleza`\n* `America/Glace_Bay`\n* `America/Godthab`\n* `America/Goose_Bay`\n* `America/Grand_Turk`\n* `America/Grenada`\n* `America/Guadeloupe`\n* `America/Guatemala`\n* `America/Guayaquil`\n* `America/Guyana`\n* `America/Halifax`\n* `America/Havana`\n* `America/Hermosillo`\n* `America/Indiana/Indianapolis`\n* `America/Indiana/Knox`\n* `America/Indiana/Marengo`\n* `America/Indiana/Petersburg`\n* `America/Indiana/Tell_City`\n* `America/Indiana/Vevay`\n* `America/Indiana/Vincennes`\n* `America/Indiana/Winamac`\n* `America/Indianapolis`\n* `America/Inuvik`\n* `America/Iqaluit`\n* `America/Jamaica`\n* `America/Jujuy`\n* `America/Juneau`\n* `America/Kentucky/Louisville`\n* `America/Kentucky/Monticello`\n* `America/Knox_IN`\n* `America/Kralendijk`\n* `America/La_Paz`\n* `America/Lima`\n* `America/Los_Angeles`\n* `America/Louisville`\n* `America/Lower_Princes`\n* `America/Maceio`\n* `America/Managua`\n* `America/Manaus`\n* `America/Marigot`\n* `America/Martinique`\n* `America/Matamoros`\n* `America/Mazatlan`\n* `America/Mendoza`\n* `America/Menominee`\n* `America/Merida`\n* `America/Metlakatla`\n* `America/Mexico_City`\n* `America/Miquelon`\n* `America/Moncton`\n* `America/Monterrey`\n* `America/Montevideo`\n* `America/Montreal`\n* `America/Montserrat`\n* `America/Nassau`\n* `America/New_York`\n* `America/Nipigon`\n* `America/Nome`\n* `America/Noronha`\n* `America/North_Dakota/Beulah`\n* `America/North_Dakota/Center`\n* `America/North_Dakota/New_Salem`\n* `America/Nuuk`\n* `America/Ojinaga`\n* `America/Panama`\n* `America/Pangnirtung`\n* `America/Paramaribo`\n* `America/Phoenix`\n* `America/Port-au-Prince`\n* `America/Port_of_Spain`\n* `America/Porto_Acre`\n* `America/Porto_Velho`\n* `America/Puerto_Rico`\n* `America/Punta_Arenas`\n* `America/Rainy_River`\n* `America/Rankin_Inlet`\n* `America/Recife`\n* `America/Regina`\n* `America/Resolute`\n* `America/Rio_Branco`\n* `America/Rosario`\n* `America/Santa_Isabel`\n* `America/Santarem`\n* `America/Santiago`\n* `America/Santo_Domingo`\n* `America/Sao_Paulo`\n* `America/Scoresbysund`\n* `America/Shiprock`\n* `America/Sitka`\n* `America/St_Barthelemy`\n* `America/St_Johns`\n* `America/St_Kitts`\n* `America/St_Lucia`\n* `America/St_Thomas`\n* `America/St_Vincent`\n* `America/Swift_Current`\n* `America/Tegucigalpa`\n* `America/Thule`\n* `America/Thunder_Bay`\n* `America/Tijuana`\n* `America/Toronto`\n* `America/Tortola`\n* `America/Vancouver`\n* `America/Virgin`\n* `America/Whitehorse`\n* `America/Winnipeg`\n* `America/Yakutat`\n* `America/Yellowknife`\n* `Antarctica/Casey`\n* `Antarctica/Davis`\n* `Antarctica/DumontDUrville`\n* `Antarctica/Macquarie`\n* `Antarctica/Mawson`\n* `Antarctica/McMurdo`\n* `Antarctica/Palmer`\n* `Antarctica/Rothera`\n* `Antarctica/South_Pole`\n* `Antarctica/Syowa`\n* `Antarctica/Troll`\n* `Antarctica/Vostok`\n* `Arctic/Longyearbyen`\n* `Asia/Aden`\n* `Asia/Almaty`\n* `Asia/Amman`\n* `Asia/Anadyr`\n* `Asia/Aqtau`\n* `Asia/Aqtobe`\n* `Asia/Ashgabat`\n* `Asia/Ashkhabad`\n* `Asia/Atyrau`\n* `Asia/Baghdad`\n* `Asia/Bahrain`\n* `Asia/Baku`\n* `Asia/Bangkok`\n* `Asia/Barnaul`\n* `Asia/Beirut`\n* `Asia/Bishkek`\n* `Asia/Brunei`\n* `Asia/Calcutta`\n* `Asia/Chita`\n* `Asia/Choibalsan`\n* `Asia/Chongqing`\n* `Asia/Chungking`\n* `Asia/Colombo`\n* `Asia/Dacca`\n* `Asia/Damascus`\n* `Asia/Dhaka`\n* `Asia/Dili`\n* `Asia/Dubai`\n* `Asia/Dushanbe`\n* `Asia/Famagusta`\n* `Asia/Gaza`\n* `Asia/Harbin`\n* `Asia/Hebron`\n* `Asia/Ho_Chi_Minh`\n* `Asia/Hong_Kong`\n* `Asia/Hovd`\n* `Asia/Irkutsk`\n* `Asia/Istanbul`\n* `Asia/Jakarta`\n* `Asia/Jayapura`\n* `Asia/Jerusalem`\n* `Asia/Kabul`\n* `Asia/Kamchatka`\n* `Asia/Karachi`\n* `Asia/Kashgar`\n* `Asia/Kathmandu`\n* `Asia/Katmandu`\n* `Asia/Khandyga`\n* `Asia/Kolkata`\n* `Asia/Krasnoyarsk`\n* `Asia/Kuala_Lumpur`\n* `Asia/Kuching`\n* `Asia/Kuwait`\n* `Asia/Macao`\n* `Asia/Macau`\n* `Asia/Magadan`\n* `Asia/Makassar`\n* `Asia/Manila`\n* `Asia/Muscat`\n* `Asia/Nicosia`\n* `Asia/Novokuznetsk`\n* `Asia/Novosibirsk`\n* `Asia/Omsk`\n* `Asia/Oral`\n* `Asia/Phnom_Penh`\n* `Asia/Pontianak`\n* `Asia/Pyongyang`\n* `Asia/Qatar`\n* `Asia/Qostanay`\n* `Asia/Qyzylorda`\n* `Asia/Rangoon`\n* `Asia/Riyadh`\n* `Asia/Saigon`\n* `Asia/Sakhalin`\n* `Asia/Samarkand`\n* `Asia/Seoul`\n* `Asia/Shanghai`\n* `Asia/Singapore`\n* `Asia/Srednekolymsk`\n* `Asia/Taipei`\n* `Asia/Tashkent`\n* `Asia/Tbilisi`\n* `Asia/Tehran`\n* `Asia/Tel_Aviv`\n* `Asia/Thimbu`\n* `Asia/Thimphu`\n* `Asia/Tokyo`\n* `Asia/Tomsk`\n* `Asia/Ujung_Pandang`\n* `Asia/Ulaanbaatar`\n* `Asia/Ulan_Bator`\n* `Asia/Urumqi`\n* `Asia/Ust-Nera`\n* `Asia/Vientiane`\n* `Asia/Vladivostok`\n* `Asia/Yakutsk`\n* `Asia/Yangon`\n* `Asia/Yekaterinburg`\n* `Asia/Yerevan`\n* `Atlantic/Azores`\n* `Atlantic/Bermuda`\n* `Atlantic/Canary`\n* `Atlantic/Cape_Verde`\n* `Atlantic/Faeroe`\n* `Atlantic/Faroe`\n* `Atlantic/Jan_Mayen`\n* `Atlantic/Madeira`\n* `Atlantic/Reykjavik`\n* `Atlantic/South_Georgia`\n* `Atlantic/St_Helena`\n* `Atlantic/Stanley`\n* `Australia/ACT`\n* `Australia/Adelaide`\n* `Australia/Brisbane`\n* `Australia/Broken_Hill`\n* `Australia/Canberra`\n* `Australia/Currie`\n* `Australia/Darwin`\n* `Australia/Eucla`\n* `Australia/Hobart`\n* `Australia/LHI`\n* `Australia/Lindeman`\n* `Australia/Lord_Howe`\n* `Australia/Melbourne`\n* `Australia/NSW`\n* `Australia/North`\n* `Australia/Perth`\n* `Australia/Queensland`\n* `Australia/South`\n* `Australia/Sydney`\n* `Australia/Tasmania`\n* `Australia/Victoria`\n* `Australia/West`\n* `Australia/Yancowinna`\n* `Brazil/Acre`\n* `Brazil/DeNoronha`\n* `Brazil/East`\n* `Brazil/West`\n* `CET`\n* `CST6CDT`\n* `Canada/Atlantic`\n* `Canada/Central`\n* `Canada/Eastern`\n* `Canada/Mountain`\n* `Canada/Newfoundland`\n* `Canada/Pacific`\n* `Canada/Saskatchewan`\n* `Canada/Yukon`\n* `Chile/Continental`\n* `Chile/EasterIsland`\n* `Cuba`\n* `EET`\n* `EST`\n* `EST5EDT`\n* `Egypt`\n* `Eire`\n* `Etc/GMT`\n* `Etc/GMT+0`\n* `Etc/GMT+1`\n* `Etc/GMT+10`\n* `Etc/GMT+11`\n* `Etc/GMT+12`\n* `Etc/GMT+2`\n* `Etc/GMT+3`\n* `Etc/GMT+4`\n* `Etc/GMT+5`\n* `Etc/GMT+6`\n* `Etc/GMT+7`\n* `Etc/GMT+8`\n* `Etc/GMT+9`\n* `Etc/GMT-0`\n* `Etc/GMT-1`\n* `Etc/GMT-10`\n* `Etc/GMT-11`\n* `Etc/GMT-12`\n* `Etc/GMT-13`\n* `Etc/GMT-14`\n* `Etc/GMT-2`\n* `Etc/GMT-3`\n* `Etc/GMT-4`\n* `Etc/GMT-5`\n* `Etc/GMT-6`\n* `Etc/GMT-7`\n* `Etc/GMT-8`\n* `Etc/GMT-9`\n* `Etc/GMT0`\n* `Etc/Greenwich`\n* `Etc/UCT`\n* `Etc/UTC`\n* `Etc/Universal`\n* `Etc/Zulu`\n* `Europe/Amsterdam`\n* `Europe/Andorra`\n* `Europe/Astrakhan`\n* `Europe/Athens`\n* `Europe/Belfast`\n* `Europe/Belgrade`\n* `Europe/Berlin`\n* `Europe/Bratislava`\n* `Europe/Brussels`\n* `Europe/Bucharest`\n* `Europe/Budapest`\n* `Europe/Busingen`\n* `Europe/Chisinau`\n* `Europe/Copenhagen`\n* `Europe/Dublin`\n* `Europe/Gibraltar`\n* `Europe/Guernsey`\n* `Europe/Helsinki`\n* `Europe/Isle_of_Man`\n* `Europe/Istanbul`\n* `Europe/Jersey`\n* `Europe/Kaliningrad`\n* `Europe/Kiev`\n* `Europe/Kirov`\n* `Europe/Kyiv`\n* `Europe/Lisbon`\n* `Europe/Ljubljana`\n* `Europe/London`\n* `Europe/Luxembourg`\n* `Europe/Madrid`\n* `Europe/Malta`\n* `Europe/Mariehamn`\n* `Europe/Minsk`\n* `Europe/Monaco`\n* `Europe/Moscow`\n* `Europe/Nicosia`\n* `Europe/Oslo`\n* `Europe/Paris`\n* `Europe/Podgorica`\n* `Europe/Prague`\n* `Europe/Riga`\n* `Europe/Rome`\n* `Europe/Samara`\n* `Europe/San_Marino`\n* `Europe/Sarajevo`\n* `Europe/Saratov`\n* `Europe/Simferopol`\n* `Europe/Skopje`\n* `Europe/Sofia`\n* `Europe/Stockholm`\n* `Europe/Tallinn`\n* `Europe/Tirane`\n* `Europe/Tiraspol`\n* `Europe/Ulyanovsk`\n* `Europe/Uzhgorod`\n* `Europe/Vaduz`\n* `Europe/Vatican`\n* `Europe/Vienna`\n* `Europe/Vilnius`\n* `Europe/Volgograd`\n* `Europe/Warsaw`\n* `Europe/Zagreb`\n* `Europe/Zaporozhye`\n* `Europe/Zurich`\n* `GB`\n* `GB-Eire`\n* `GMT`\n* `GMT+0`\n* `GMT-0`\n* `GMT0`\n* `Greenwich`\n* `HST`\n* `Hongkong`\n* `Iceland`\n* `Indian/Antananarivo`\n* `Indian/Chagos`\n* `Indian/Christmas`\n* `Indian/Cocos`\n* `Indian/Comoro`\n* `Indian/Kerguelen`\n* `Indian/Mahe`\n* `Indian/Maldives`\n* `Indian/Mauritius`\n* `Indian/Mayotte`\n* `Indian/Reunion`\n* `Iran`\n* `Israel`\n* `Jamaica`\n* `Japan`\n* `Kwajalein`\n* `Libya`\n* `MET`\n* `MST`\n* `MST7MDT`\n* `Mexico/BajaNorte`\n* `Mexico/BajaSur`\n* `Mexico/General`\n* `NZ`\n* `NZ-CHAT`\n* `Navajo`\n* `PRC`\n* `PST8PDT`\n* `Pacific/Apia`\n* `Pacific/Auckland`\n* `Pacific/Bougainville`\n* `Pacific/Chatham`\n* `Pacific/Chuuk`\n* `Pacific/Easter`\n* `Pacific/Efate`\n* `Pacific/Enderbury`\n* `Pacific/Fakaofo`\n* `Pacific/Fiji`\n* `Pacific/Funafuti`\n* `Pacific/Galapagos`\n* `Pacific/Gambier`\n* `Pacific/Guadalcanal`\n* `Pacific/Guam`\n* `Pacific/Honolulu`\n* `Pacific/Johnston`\n* `Pacific/Kanton`\n* `Pacific/Kiritimati`\n* `Pacific/Kosrae`\n* `Pacific/Kwajalein`\n* `Pacific/Majuro`\n* `Pacific/Marquesas`\n* `Pacific/Midway`\n* `Pacific/Nauru`\n* `Pacific/Niue`\n* `Pacific/Norfolk`\n* `Pacific/Noumea`\n* `Pacific/Pago_Pago`\n* `Pacific/Palau`\n* `Pacific/Pitcairn`\n* `Pacific/Pohnpei`\n* `Pacific/Ponape`\n* `Pacific/Port_Moresby`\n* `Pacific/Rarotonga`\n* `Pacific/Saipan`\n* `Pacific/Samoa`\n* `Pacific/Tahiti`\n* `Pacific/Tarawa`\n* `Pacific/Tongatapu`\n* `Pacific/Truk`\n* `Pacific/Wake`\n* `Pacific/Wallis`\n* `Pacific/Yap`\n* `Poland`\n* `Portugal`\n* `ROC`\n* `ROK`\n* `Singapore`\n* `Turkey`\n* `UCT`\n* `US/Alaska`\n* `US/Aleutian`\n* `US/Arizona`\n* `US/Central`\n* `US/East-Indiana`\n* `US/Eastern`\n* `US/Hawaii`\n* `US/Indiana-Starke`\n* `US/Michigan`\n* `US/Mountain`\n* `US/Pacific`\n* `US/Samoa`\n* `UTC`\n* `Universal`\n* `W-SU`\n* `WET`\n* `Zulu`\n* `localtime`',
              }),
            ),
            failure_issue_threshold: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(720),
                ),
              ).annotate({
                description:
                  'How many consecutive missed or failed check-ins in a row before creating a new issue.',
              }),
            ),
            recovery_threshold: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(720),
                ),
              ).annotate({
                description: 'How many successful check-ins in a row before resolving an issue.',
              }),
            ),
          }).annotate({ description: 'The configuration for the monitor.' }),
          slug: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?![0-9]+$)[a-z0-9_\-]+$/),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Uniquely identifies your monitor within your organization. Changing this slug will require updates to any instrumented check-in calls.',
            }),
          ),
          status: Schema.Literals(['active', 'disabled'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('active')))
            .annotate({
              description:
                'Status of the monitor. Disabled monitors will not accept events and will not count towards the monitor quota.\n\n* `active`\n* `disabled`',
            }),
          owner: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of the team or user that owns the monitor. (eg. user:51 or team:6)',
            }),
          ),
          is_muted: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Disable creation of monitor incidents' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'ID of the monitor' }),
          name: Schema.String.annotate({ description: 'Name of the monitor' }),
          slug: Schema.String.annotate({
            description: 'Slug that identifies the monitor in the organization',
          }),
          status: Schema.Literals([
            'active',
            'disabled',
            'pending_deletion',
            'deletion_in_progress',
          ]).annotate({
            description: "Status of the monitor. Disabled monitors don't accept check-ins",
          }),
          isMuted: Schema.Boolean.annotate({
            description: "Whether incidents are muted in all of the monitor's environments",
          }),
          isUpserting: Schema.Boolean.annotate({
            description: 'Whether the most recent check-in was an upsert check-in',
          }),
          config: Schema.Struct({
            schedule_type: Schema.Literals(['crontab', 'interval']).annotate({
              description: 'Type of schedule: crontab or interval',
            }),
            schedule: Schema.Union([
              Schema.String,
              Schema.Array(
                Schema.Union([
                  Schema.Number.check(Schema.isInt()),
                  Schema.Literals(['year', 'month', 'week', 'day', 'hour', 'minute']),
                ]),
              ),
            ]).annotate({
              description:
                'Schedule of the monitor: a crontab string, or a [value, unit] pair for intervals, such as [1, "day"]',
            }),
            checkin_margin: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'How long in minutes after the expected check-in time to wait before the check-in counts as missed',
            }),
            max_runtime: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'How long in minutes a check-in can stay in progress before it counts as failed',
            }),
            timezone: Schema.NullOr(Schema.String).annotate({
              description: 'Timezone the schedule is evaluated in, as a tz database name',
            }),
            failure_issue_threshold: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Number of consecutive missed or failed check-ins before an issue is created',
            }),
            recovery_threshold: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'Number of consecutive successful check-ins before the issue is resolved',
            }),
            alert_rule_id: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'ID of the alert rule linked to the monitor',
            }),
          }).annotate({ description: 'Configuration of the monitor' }),
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the monitor was created (ISO 8601)' }),
          project: Schema.Struct({
            stats: Schema.optionalKey(
              Schema.Union([
                Schema.Array(Schema.Array(Schema.Number.check(Schema.isInt()))),
                Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
              ]).annotate({
                description:
                  'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
              }),
            ),
            transactionStats: Schema.optionalKey(
              Schema.Array(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
                description:
                  'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
              }),
            ),
            sessionStats: Schema.optionalKey(
              Schema.Struct({
                currentCrashFreeRate: Schema.NullOr(Schema.Number).annotate({
                  description:
                    "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                }),
                previousCrashFreeRate: Schema.NullOr(Schema.Number).annotate({
                  description:
                    "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                }),
                hasHealthData: Schema.Boolean.annotate({
                  description: 'Whether the project has release health (session) data',
                }),
              }).annotate({
                description:
                  'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
              }),
            ),
            id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
              description: 'ID of the project',
            }),
            slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
              description: 'Slug of the project',
            }),
            name: Schema.String.annotate({ description: 'Name of the project' }),
            platform: Schema.NullOr(Schema.String).annotate({
              description: 'Platform of the project',
            }),
            dateCreated: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the project was created (ISO 8601)' }),
            isBookmarked: Schema.Boolean.annotate({
              description: 'Whether the requesting user bookmarked the project',
            }),
            isMember: Schema.Boolean.annotate({
              description:
                'Whether the requesting user is a member of a team with access to the project',
            }),
            features: Schema.Array(Schema.String).annotate({
              description: 'Features enabled for the project',
            }),
            firstEvent: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'When the project received its first event (ISO 8601)' }),
            firstTransactionEvent: Schema.Boolean.annotate({
              description: 'Whether the project has sent transactions',
            }),
            access: Schema.Array(Schema.String).annotate({
              description:
                'Scopes the requesting user has on the project through team membership and organization role',
            }),
            hasAccess: Schema.Boolean.annotate({
              description: 'Whether the requesting user has access to the project',
            }),
            hasFeedbacks: Schema.Boolean.annotate({
              description: 'Whether the project has sent user feedback',
            }),
            hasFlags: Schema.Boolean.annotate({
              description: 'Whether the project has sent feature flags',
            }),
            hasMinifiedStackTrace: Schema.Boolean.annotate({
              description: 'Whether the project has sent an event with a minified stack trace',
            }),
            hasMonitors: Schema.Boolean.annotate({
              description: 'Whether the project has cron monitors',
            }),
            hasNewFeedbacks: Schema.Boolean.annotate({
              description:
                'Whether the project has sent user feedback from the user feedback widget',
            }),
            hasProfiles: Schema.Boolean.annotate({
              description: 'Whether the project has sent profiles',
            }),
            hasReplays: Schema.Boolean.annotate({
              description: 'Whether the project has sent replays',
            }),
            hasSessions: Schema.Boolean.annotate({
              description: 'Whether the project has sent sessions',
            }),
            hasInsightsHttp: Schema.Boolean.annotate({
              description: 'Whether the project has sent HTTP request spans used by Insights',
            }),
            hasInsightsDb: Schema.Boolean.annotate({
              description: 'Whether the project has sent database spans used by Insights',
            }),
            hasInsightsAssets: Schema.Boolean.annotate({
              description: 'Whether the project has sent asset spans used by Insights',
            }),
            hasInsightsAppStart: Schema.Boolean.annotate({
              description: 'Whether the project has sent app start spans used by Insights',
            }),
            hasInsightsScreenLoad: Schema.Boolean.annotate({
              description: 'Whether the project has sent screen load spans used by Insights',
            }),
            hasInsightsVitals: Schema.Boolean.annotate({
              description: 'Whether the project has sent web vitals spans used by Insights',
            }),
            hasInsightsCaches: Schema.Boolean.annotate({
              description: 'Whether the project has sent cache spans used by Insights',
            }),
            hasInsightsQueues: Schema.Boolean.annotate({
              description: 'Whether the project has sent queue spans used by Insights',
            }),
            hasInsightsAgentMonitoring: Schema.Boolean.annotate({
              description: 'Whether the project has sent AI agent spans used by Insights',
            }),
            hasInsightsMCP: Schema.Boolean.annotate({
              description: 'Whether the project has sent MCP spans used by Insights',
            }),
            hasLogs: Schema.Boolean.annotate({
              description: 'Whether the project has sent logs. Always true outside sentry.io',
            }),
            hasTraceMetrics: Schema.Boolean.annotate({
              description:
                'Whether the project has sent trace metrics. Always true outside sentry.io',
            }),
            isInternal: Schema.Boolean.annotate({
              description: "Whether this is the Sentry install's own internal project",
            }),
            isPublic: Schema.Boolean.annotate({ description: 'Whether the project is public' }),
            avatar: Schema.Struct({
              avatarType: Schema.optionalKey(
                Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate({
                  description: 'Avatar type',
                }),
              ),
              avatarUuid: Schema.optionalKey(
                Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/))).annotate({
                  description: 'ID of the uploaded avatar image, or null',
                }),
              ),
              avatarUrl: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'URL of the avatar image, or null if none is set',
                }),
              ),
            }).annotate({ description: 'Avatar of the project. Always a letter avatar' }),
            color: Schema.String.annotate({
              description:
                'Hex color code for the project, derived from its slug unless set explicitly',
            }),
            status: Schema.String.annotate({
              description: 'Status of the project: active, deleted, or unknown',
            }),
          }).annotate({ description: 'Project the monitor belongs to' }),
          environments: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({ description: 'Name of the environment' }),
              status: Schema.Literals([
                'active',
                'disabled',
                'pending_deletion',
                'deletion_in_progress',
                'ok',
                'error',
              ]).annotate({ description: 'Status of the monitor in the environment' }),
              isMuted: Schema.Boolean.annotate({
                description: 'Whether incidents are muted for the monitor in the environment',
              }),
              dateCreated: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'When the monitor was created (ISO 8601)' }),
              lastCheckIn: Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({
                description:
                  'When the most recent check-in was received, not counting missed check-ins (ISO 8601)',
              }),
              nextCheckIn: Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({ description: 'When the next check-in is expected (ISO 8601)' }),
              nextCheckInLatest: Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({
                description:
                  'Latest time the next check-in can arrive before it counts as missed (ISO 8601)',
              }),
              activeIncident: Schema.NullOr(
                Schema.Struct({
                  startingTimestamp: Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({ description: 'When the incident started (ISO 8601)' }),
                  resolvingTimestamp: Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({ description: 'When the incident was resolved (ISO 8601)' }),
                  brokenNotice: Schema.NullOr(
                    Schema.Struct({
                      userNotifiedTimestamp: Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ).annotate({
                        description:
                          'When users were notified that the monitor environment looks broken (ISO 8601)',
                      }),
                      environmentMutedTimestamp: Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ).annotate({
                        description: 'When the broken monitor environment was muted (ISO 8601)',
                      }),
                    }),
                  ).annotate({
                    description:
                      "Details of the broken monitor notice for the incident. Null when there's none",
                  }),
                }),
              ).annotate({
                description:
                  "Unresolved incident for the monitor in the environment. Null when there's none",
              }),
            }),
          ).annotate({ description: 'Environments the monitor has received check-ins for' }),
          owner: Schema.NullOr(
            Schema.Struct({
              type: Schema.Literals(['user', 'team']).annotate({
                description: 'Whether the actor is a user or a team',
              }),
              id: Schema.String.annotate({ description: 'ID of the user or team' }),
              name: Schema.String.annotate({
                description: 'Display name of the user, or slug of the team',
              }),
              email: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Email address of the user. Only set for users',
                }),
              ),
            }),
          ).annotate({
            description: "Team or user that owns the monitor. Null when there's no owner",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          monitor_id_or_slug: Schema.String,
          environment: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugCheckins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          monitor_id_or_slug: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            groups: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  "Issues linked to the check-in's trace. Only included when requested with expand=groups",
              }),
            ),
            id: Schema.String.annotate({ description: 'ID of the check-in' }),
            environment: Schema.String.annotate({
              description: 'Name of the environment the check-in belongs to',
            }),
            status: Schema.Literals([
              'unknown',
              'ok',
              'error',
              'in_progress',
              'missed',
              'timeout',
            ]).annotate({ description: 'Status of the check-in' }),
            duration: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Duration of the job run in milliseconds',
            }),
            dateCreated: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'When the check-in was stored (ISO 8601)' }),
            dateAdded: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the check-in was received (ISO 8601)' }),
            dateUpdated: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the check-in was last updated (ISO 8601)' }),
            dateInProgress: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'When the first in_progress check-in was received (ISO 8601). Null when none was sent',
            }),
            dateClock: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'Clock time the check-in was processed at, relative to other check-in tasks (ISO 8601)',
            }),
            expectedTime: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'When the check-in was expected (ISO 8601)' }),
            monitorConfig: Schema.Struct({
              schedule_type: Schema.Literals(['crontab', 'interval']).annotate({
                description: 'Type of schedule: crontab or interval',
              }),
              schedule: Schema.Union([
                Schema.String,
                Schema.Array(
                  Schema.Union([
                    Schema.Number.check(Schema.isInt()),
                    Schema.Literals(['year', 'month', 'week', 'day', 'hour', 'minute']),
                  ]),
                ),
              ]).annotate({
                description:
                  'Schedule of the monitor: a crontab string, or a [value, unit] pair for intervals, such as [1, "day"]',
              }),
              checkin_margin: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  'How long in minutes after the expected check-in time to wait before the check-in counts as missed',
              }),
              max_runtime: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  'How long in minutes a check-in can stay in progress before it counts as failed',
              }),
              timezone: Schema.NullOr(Schema.String).annotate({
                description: 'Timezone the schedule is evaluated in, as a tz database name',
              }),
              failure_issue_threshold: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  'Number of consecutive missed or failed check-ins before an issue is created',
              }),
              recovery_threshold: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  'Number of consecutive successful check-ins before the issue is resolved',
              }),
              alert_rule_id: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'ID of the alert rule linked to the monitor',
              }),
            }).annotate({ description: 'Monitor configuration when the check-in was received' }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugOwnership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schema: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                $version: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Version of the ownership rules schema',
                }),
                rules: Schema.Array(
                  Schema.Struct({
                    matcher: Schema.Struct({
                      type: Schema.String.annotate({
                        description:
                          'What the rule matches on, path, module, url, codeowners or tags.<key>',
                      }),
                      pattern: Schema.String.annotate({
                        description: 'Pattern the value is matched against',
                      }),
                    }).annotate({ description: 'What the rule matches' }),
                    owners: Schema.Array(
                      Schema.Struct({
                        type: Schema.String.annotate({
                          description: 'Whether the owner is a user or a team',
                        }),
                        name: Schema.String.annotate({
                          description: 'Email of the user, or slug of the team',
                        }),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'ID of the user or team. Only set when the owner was resolved',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Owner as it appears in the API response (after identifier->name rename).',
                      }),
                    ).annotate({ description: 'Owners the rule assigns' }),
                  }),
                ).annotate({ description: 'Ownership rules, in order' }),
              }),
            ).annotate({ description: 'Parsed ownership rules. Null when there are no rules' }),
          ),
          raw: Schema.NullOr(Schema.String).annotate({ description: 'Ownership rules as text' }),
          fallthrough: Schema.Boolean.annotate({
            description: 'Whether issues that match no rule are assigned to all project members',
          }),
          dateCreated: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({ description: 'When the ownership rules were created (ISO 8601)' }),
          lastUpdated: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({ description: 'When the ownership rules were last updated (ISO 8601)' }),
          isActive: Schema.Boolean.annotate({
            description: 'Whether the ownership rules are active',
          }),
          autoAssignment: Schema.String.annotate({
            description:
              'Auto-assignment setting: Auto Assign to Suspect Commits, Auto Assign to Issue Owner or Turn off Auto-Assignment',
          }),
          codeownersAutoSync: Schema.NullOr(Schema.Boolean).annotate({
            description: 'Whether CODEOWNERS files sync automatically when they change',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugOwnership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          raw: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Raw input for ownership configuration. See the [Ownership Rules Documentation](/product/issues/ownership-rules/) to learn more.',
            }),
          ),
          fallthrough: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean determining who to assign ownership to when an ownership rule has no match. If set to `True`, all project members are made owners. Otherwise, no owners are set.',
            }),
          ),
          autoAssignment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Auto-assignment settings. The available options are:\n- Auto Assign to Issue Owner\n- Auto Assign to Suspect Commits\n- Turn off Auto-Assignment',
            }),
          ),
          codeownersAutoSync: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description: 'Set to `True` to sync issue owners with CODEOWNERS updates in a release.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schema: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                $version: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Version of the ownership rules schema',
                }),
                rules: Schema.Array(
                  Schema.Struct({
                    matcher: Schema.Struct({
                      type: Schema.String.annotate({
                        description:
                          'What the rule matches on, path, module, url, codeowners or tags.<key>',
                      }),
                      pattern: Schema.String.annotate({
                        description: 'Pattern the value is matched against',
                      }),
                    }).annotate({ description: 'What the rule matches' }),
                    owners: Schema.Array(
                      Schema.Struct({
                        type: Schema.String.annotate({
                          description: 'Whether the owner is a user or a team',
                        }),
                        name: Schema.String.annotate({
                          description: 'Email of the user, or slug of the team',
                        }),
                        id: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'ID of the user or team. Only set when the owner was resolved',
                          }),
                        ),
                      }).annotate({
                        description:
                          'Owner as it appears in the API response (after identifier->name rename).',
                      }),
                    ).annotate({ description: 'Owners the rule assigns' }),
                  }),
                ).annotate({ description: 'Ownership rules, in order' }),
              }),
            ).annotate({ description: 'Parsed ownership rules. Null when there are no rules' }),
          ),
          raw: Schema.NullOr(Schema.String).annotate({ description: 'Ownership rules as text' }),
          fallthrough: Schema.Boolean.annotate({
            description: 'Whether issues that match no rule are assigned to all project members',
          }),
          dateCreated: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({ description: 'When the ownership rules were created (ISO 8601)' }),
          lastUpdated: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({ description: 'When the ownership rules were last updated (ISO 8601)' }),
          isActive: Schema.Boolean.annotate({
            description: 'Whether the ownership rules are active',
          }),
          autoAssignment: Schema.String.annotate({
            description:
              'Auto-assignment setting: Auto Assign to Suspect Commits, Auto Assign to Issue Owner or Turn off Auto-Assignment',
          }),
          codeownersAutoSync: Schema.NullOr(Schema.Boolean).annotate({
            description: 'Whether CODEOWNERS files sync automatically when they change',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusCheckRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({
            description: 'Whether size status checks are enabled for the project',
          }),
          rules: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'ID of the rule' }),
              metric: Schema.Literals(['install_size', 'download_size']).annotate({
                description: 'Size metric the rule checks: install_size or download_size',
              }),
              measurement: Schema.Literals(['absolute', 'absolute_diff', 'relative_diff']).annotate(
                {
                  description:
                    'How the rule measures size: absolute (size in bytes), absolute_diff (increase in bytes) or relative_diff (increase in percent)',
                },
              ),
              value: Schema.String.annotate({
                description:
                  'Threshold that makes the status check fail, in bytes or percent depending on measurement',
              }),
              filterQuery: Schema.String.annotate({
                description: 'Search query that selects the builds the rule applies to',
              }),
              filters: Schema.NullOr(
                Schema.Array(
                  Schema.Struct({
                    key: Schema.Literals([
                      'app_id',
                      'build_configuration_name',
                      'git_head_ref',
                      'platform_name',
                    ]).annotate({
                      description:
                        'Build field the filter checks: app_id, build_configuration_name, git_head_ref or platform_name',
                    }),
                    conditions: Schema.Array(
                      Schema.Struct({
                        operator: Schema.Literals([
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
                        ]).annotate({
                          description:
                            "How the condition compares the build's value, such as equals or startsWith",
                        }),
                        values: Schema.Array(Schema.String).annotate({
                          description: 'Values the condition compares against',
                        }),
                      }),
                    ).annotate({ description: 'Conditions on the field' }),
                  }),
                ),
              ).annotate({
                description: "filterQuery parsed into filters. Null when the query can't be parsed",
              }),
              artifactType: Schema.Literals([
                'main_artifact',
                'watch_artifact',
                'android_dynamic_feature_artifact',
                'app_clip_artifact',
                'all_artifacts',
              ]).annotate({
                description:
                  'Components the rule applies to, such as main_artifact or all_artifacts',
              }),
            }),
          ).annotate({ description: 'Rules that make the size status check fail' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusChecksSkip: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          sha: Schema.String.check(
            Schema.isPattern(/^[0-9a-f]{40}$/),
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ).annotate({ description: 'The full 40-character lowercase commit SHA.' }),
          repository: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The repository name in `owner/name` format.' }),
          provider: Schema.Literals(['github', 'github_enterprise']).annotate({
            description:
              'The repository integration provider.\n\n* `github`\n* `github_enterprise`',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusCheckRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({
            description: 'Whether snapshot status checks are enabled for the project',
          }),
          rules: Schema.Struct({
            failOnAdded: Schema.Boolean.annotate({
              description: 'Whether the snapshot status check fails when snapshots are added',
            }),
            failOnRemoved: Schema.Boolean.annotate({
              description: 'Whether the snapshot status check fails when snapshots are removed',
            }),
            failOnChanged: Schema.Boolean.annotate({
              description: 'Whether the snapshot status check fails when snapshots change',
            }),
            failOnRenamed: Schema.Boolean.annotate({
              description: 'Whether the snapshot status check fails when snapshots are renamed',
            }),
          }).annotate({ description: 'Which snapshot changes make the status check fail' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusChecksSkip: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          sha: Schema.String.check(
            Schema.isPattern(/^[0-9a-f]{40}$/),
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ).annotate({ description: 'The full 40-character lowercase commit SHA.' }),
          repository: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The repository name in `owner/name` format.' }),
          provider: Schema.Literals(['github', 'github_enterprise']).annotate({
            description:
              'The repository integration provider.\n\n* `github`\n* `github_enterprise`',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsBuildDistributionLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          appId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          platform: Schema.Literals(['apple', 'android']),
          buildVersion: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          buildNumber: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]),
          ),
          mainBinaryIdentifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          buildConfiguration: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          codesigningType: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          installGroups: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latestArtifact: Schema.NullOr(
            Schema.Struct({
              buildId: Schema.String.annotate({ description: 'ID of the build' }),
              state: Schema.Literals(['UPLOADING', 'UPLOADED', 'PROCESSED', 'FAILED']).annotate({
                description: 'State of the build',
              }),
              appInfo: Schema.Struct({
                appId: Schema.NullOr(Schema.String).annotate({
                  description: 'App identifier of the build',
                }),
                name: Schema.NullOr(Schema.String).annotate({ description: 'App name' }),
                version: Schema.NullOr(Schema.String).annotate({
                  description: 'Version of the build',
                }),
                buildNumber: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'Build number',
                }),
                artifactType: Schema.NullOr(Schema.Literals(['XCARCHIVE', 'AAB', 'APK'])).annotate({
                  description: 'Type of the build file',
                }),
                dateAdded: Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({ description: 'When the build was uploaded (ISO 8601)' }),
                dateBuilt: Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({ description: 'When the build was built (ISO 8601)' }),
              }).annotate({ description: 'App details of the build' }),
              gitInfo: Schema.NullOr(
                Schema.Struct({
                  headSha: Schema.NullOr(Schema.String).annotate({
                    description: 'Commit SHA of the build',
                  }),
                  baseSha: Schema.NullOr(Schema.String).annotate({
                    description: 'Commit SHA of the base the build is compared against',
                  }),
                  provider: Schema.NullOr(Schema.String).annotate({
                    description: 'Version control provider, such as github',
                  }),
                  headRepoName: Schema.NullOr(Schema.String).annotate({
                    description: 'Repository name of the head commit',
                  }),
                  baseRepoName: Schema.NullOr(Schema.String).annotate({
                    description: 'Repository name of the base commit',
                  }),
                  headRef: Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
                      ),
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ).annotate({ description: 'Branch or ref of the head commit' }),
                  baseRef: Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
                      ),
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ).annotate({ description: 'Branch or ref of the base commit' }),
                  prNumber: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description: 'Pull request number',
                  }),
                }),
              ).annotate({
                description: 'Version control details of the build. Null when the build has none',
              }),
              platform: Schema.NullOr(Schema.String).annotate({
                description: 'Platform of the build, in uppercase',
              }),
              projectId: Schema.String.annotate({
                description: 'ID of the project the build belongs to',
              }),
              projectSlug: Schema.String.annotate({
                description: 'Slug of the project the build belongs to',
              }),
              buildConfiguration: Schema.NullOr(Schema.String).annotate({
                description: 'Name of the build configuration, such as Release',
              }),
              isInstallable: Schema.Boolean.annotate({
                description: 'Whether the build can be installed',
              }),
              installUrl: Schema.NullOr(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ).annotate({
                description: "URL to install the build. Null when the build isn't installable",
              }),
              installUrlExpiresAt: Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({ description: 'When installUrl expires (ISO 8601)' }),
              downloadCount: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of times the build was downloaded',
              }),
              releaseNotes: Schema.NullOr(Schema.String).annotate({
                description: 'Release notes uploaded with the build',
              }),
              installGroups: Schema.NullOr(Schema.Array(Schema.String)).annotate({
                description: 'Install groups the build belongs to',
              }),
              isCodeSignatureValid: Schema.NullOr(Schema.Boolean).annotate({
                description:
                  "Whether the build's code signature is valid. Only set for Apple builds",
              }),
              profileName: Schema.NullOr(Schema.String).annotate({
                description: 'Name of the provisioning profile. Only set for Apple builds',
              }),
              codesigningType: Schema.NullOr(Schema.String).annotate({
                description:
                  'Code signing type, such as development or app-store. Only set for Apple builds',
              }),
            }),
          ).annotate({
            description:
              "Latest installable build that matches the filters. Null when there's none",
          }),
          currentArtifact: Schema.NullOr(
            Schema.Struct({
              buildId: Schema.String.annotate({ description: 'ID of the build' }),
              state: Schema.Literals(['UPLOADING', 'UPLOADED', 'PROCESSED', 'FAILED']).annotate({
                description: 'State of the build',
              }),
              appInfo: Schema.Struct({
                appId: Schema.NullOr(Schema.String).annotate({
                  description: 'App identifier of the build',
                }),
                name: Schema.NullOr(Schema.String).annotate({ description: 'App name' }),
                version: Schema.NullOr(Schema.String).annotate({
                  description: 'Version of the build',
                }),
                buildNumber: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'Build number',
                }),
                artifactType: Schema.NullOr(Schema.Literals(['XCARCHIVE', 'AAB', 'APK'])).annotate({
                  description: 'Type of the build file',
                }),
                dateAdded: Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({ description: 'When the build was uploaded (ISO 8601)' }),
                dateBuilt: Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({ description: 'When the build was built (ISO 8601)' }),
              }).annotate({ description: 'App details of the build' }),
              gitInfo: Schema.NullOr(
                Schema.Struct({
                  headSha: Schema.NullOr(Schema.String).annotate({
                    description: 'Commit SHA of the build',
                  }),
                  baseSha: Schema.NullOr(Schema.String).annotate({
                    description: 'Commit SHA of the base the build is compared against',
                  }),
                  provider: Schema.NullOr(Schema.String).annotate({
                    description: 'Version control provider, such as github',
                  }),
                  headRepoName: Schema.NullOr(Schema.String).annotate({
                    description: 'Repository name of the head commit',
                  }),
                  baseRepoName: Schema.NullOr(Schema.String).annotate({
                    description: 'Repository name of the base commit',
                  }),
                  headRef: Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
                      ),
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ).annotate({ description: 'Branch or ref of the head commit' }),
                  baseRef: Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
                      ),
                      Schema.makeFilter((input) => [...input].length <= 255, {
                        expected: 'a string of at most 255 characters',
                      }),
                    ),
                  ).annotate({ description: 'Branch or ref of the base commit' }),
                  prNumber: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description: 'Pull request number',
                  }),
                }),
              ).annotate({
                description: 'Version control details of the build. Null when the build has none',
              }),
              platform: Schema.NullOr(Schema.String).annotate({
                description: 'Platform of the build, in uppercase',
              }),
              projectId: Schema.String.annotate({
                description: 'ID of the project the build belongs to',
              }),
              projectSlug: Schema.String.annotate({
                description: 'Slug of the project the build belongs to',
              }),
              buildConfiguration: Schema.NullOr(Schema.String).annotate({
                description: 'Name of the build configuration, such as Release',
              }),
              isInstallable: Schema.Boolean.annotate({
                description: 'Whether the build can be installed',
              }),
              installUrl: Schema.NullOr(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ).annotate({
                description: "URL to install the build. Null when the build isn't installable",
              }),
              installUrlExpiresAt: Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({ description: 'When installUrl expires (ISO 8601)' }),
              downloadCount: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of times the build was downloaded',
              }),
              releaseNotes: Schema.NullOr(Schema.String).annotate({
                description: 'Release notes uploaded with the build',
              }),
              installGroups: Schema.NullOr(Schema.Array(Schema.String)).annotate({
                description: 'Install groups the build belongs to',
              }),
              isCodeSignatureValid: Schema.NullOr(Schema.Boolean).annotate({
                description:
                  "Whether the build's code signature is valid. Only set for Apple builds",
              }),
              profileName: Schema.NullOr(Schema.String).annotate({
                description: 'Name of the provisioning profile. Only set for Apple builds',
              }),
              codesigningType: Schema.NullOr(Schema.String).annotate({
                description:
                  'Code signing type, such as development or app-store. Only set for Apple builds',
              }),
            }),
          ).annotate({
            description:
              "Build that matches the given buildVersion. Null when buildVersion isn't given or no build matches",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsSnapshots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          app_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description: 'ID of the app the snapshot belongs to, such as `com.example.app`.',
          }),
          images: Schema.Record(
            Schema.String,
            Schema.Struct({
              content_hash: Schema.String.annotate({
                description: 'Hash of the uploaded image file, which identifies the image.',
              }),
              display_name: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Name to show for the image.',
                }),
              ),
              group: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Group to show the image in, such as a device name.',
                }),
              ),
              width: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate(
                { description: 'Width in pixels.' },
              ),
              height: Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
              ).annotate({ description: 'Height in pixels.' }),
              diff_threshold: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThan(1)),
                ).annotate({
                  description: "Overrides the snapshot's `diff_threshold` for this image.",
                }),
              ),
              description: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'Description of the image.' }),
              ),
              tags: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Record(Schema.String, Schema.String),
                    Schema.Array(Schema.String),
                  ]),
                ).annotate({
                  description:
                    'Tags of the image, as an object of names to values or a list of names.',
                }),
              ),
              canvas_theme: Schema.optionalKey(
                Schema.NullOr(Schema.Literals(['light', 'dark'])).annotate({
                  description: 'Theme the image was rendered in. Other values count as not set.',
                }),
              ),
            }),
          ).annotate({
            description: "Metadata of the snapshot's images, keyed by image file name.",
          }),
          diff_threshold: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThan(1)).annotate({
              description:
                'Fraction of changed pixels, from 0 up to but not including 1, above which an image counts as changed. Images can override it.',
            }),
          ),
          selective: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the snapshot holds only some of the app's images. Requires `base_sha`.",
            }),
          ),
          all_image_file_names: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(100000))
              .annotate({
                description:
                  "File names of all the app's images, including the ones a selective snapshot leaves out. Requires `selective`, and must include every key of `images`.",
              }),
          ),
          head_sha: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(|[0-9a-f]{40})$/)).annotate({
              description: 'SHA of the commit the build was made from.',
            }),
          ),
          base_sha: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^(|[0-9a-f]{40})$/)).annotate({
              description:
                'SHA of the commit to compare against, such as the merge base of a pull request. Requires `head_sha`.',
            }),
          ),
          provider: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'VCS provider of the repository, such as `github`.' }),
          ),
          head_repo_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Name of the repository the build was made from, such as `owner/repo`.',
            }),
          ),
          base_repo_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Name of the repository of the base commit, such as `owner/repo`.',
            }),
          ),
          head_ref: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
              ),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Branch or ref the build was made from, such as `feature/xyz`.',
            }),
          ),
          base_ref: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
              ),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Branch or ref of the base commit, such as `main`.' }),
          ),
          pr_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              description: 'Number of the pull request the build belongs to.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          artifactId: Schema.String.annotate({
            description: 'ID of the build created for the snapshot',
          }),
          snapshotMetricsId: Schema.String.annotate({ description: 'ID of the snapshot' }),
          imageCount: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of images in the snapshot',
          }),
          snapshotUrl: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ).annotate({ description: 'URL of the snapshot in Sentry' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugProfilingProfilesProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          profile_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReleases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          environment: Schema.optionalKey(Schema.Array(Schema.String)),
          query: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            ref: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Version control reference, such as a commit SHA or tag',
              }),
            ),
            url: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Release URL' }),
            ),
            dateReleased: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({ description: 'When the release went live (ISO 8601)' }),
            ),
            dateCreated: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({ description: 'When the release was created (ISO 8601)' }),
            ),
            dateStarted: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({ description: 'When the release started (ISO 8601)' }),
            ),
            owner: Schema.optionalKey(
              Schema.NullOr(
                Schema.Struct({
                  identities: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String.annotate({ description: 'SSO identity ID' }),
                        name: Schema.String.annotate({
                          description: "User's identifier at the auth provider",
                        }),
                        organization: Schema.Struct({
                          slug: Schema.String.annotate({ description: 'Organization slug' }),
                          name: Schema.String.annotate({ description: 'Organization name' }),
                        }).annotate({ description: 'Organization the auth provider belongs to' }),
                        provider: Schema.Struct({
                          id: Schema.String.annotate({
                            description: 'Auth provider key, such as google or saml2',
                          }),
                          name: Schema.String.annotate({
                            description: 'Display name of the auth provider',
                          }),
                        }).annotate({ description: 'Auth provider of the identity' }),
                        dateVerified: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description:
                            'When the identity was last verified by signing in through the auth provider',
                        }),
                        dateSynced: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description: 'When the identity was last synced from the auth provider',
                        }),
                      }),
                    ).annotate({
                      description:
                        'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                    }),
                  ),
                  avatar: Schema.optionalKey(
                    Schema.Struct({
                      avatarType: Schema.optionalKey(
                        Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate({
                          description: 'Avatar type',
                        }),
                      ),
                      avatarUuid: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
                        ).annotate({ description: 'ID of the uploaded avatar image, or null' }),
                      ),
                      avatarUrl: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'URL of the avatar image, or null if none is set',
                        }),
                      ),
                    }).annotate({ description: 'User avatar' }),
                  ),
                  authenticators: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String.annotate({ description: 'Authenticator ID' }),
                        type: Schema.String.annotate({
                          description: 'Authenticator type, such as totp, sms, u2f or recovery',
                        }),
                        name: Schema.String.annotate({
                          description: 'Display name of the authenticator type',
                        }),
                        dateCreated: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'When the authenticator was added' }),
                        dateUsed: Schema.NullOr(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ).annotate({
                          description: 'When the authenticator was last used, or null',
                        }),
                      }),
                    ).annotate({
                      description:
                        'Two-factor authenticators of the user, without backup methods such as recovery codes',
                    }),
                  ),
                  canReset2fa: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                    }),
                  ),
                  id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                    description: 'User ID',
                  }),
                  name: Schema.String.annotate({
                    description:
                      "Display name: the user's name, or their email or username if no name is set",
                  }),
                  username: Schema.String.annotate({ description: 'Username' }),
                  email: Schema.String.annotate({ description: 'Primary email address' }),
                  avatarUrl: Schema.String.annotate({
                    description: 'Gravatar URL for the primary email address',
                  }),
                  isActive: Schema.Boolean.annotate({
                    description: 'Whether the account is active',
                  }),
                  isSuspended: Schema.Boolean.annotate({
                    description: "Whether the account is suspended. Suspended users can't sign in",
                  }),
                  hasPasswordAuth: Schema.Boolean.annotate({
                    description: 'Whether the user has a password set',
                  }),
                  isManaged: Schema.Boolean.annotate({
                    description:
                      'Whether the account is managed, which stops the user from changing their username, password and similar details',
                  }),
                  dateJoined: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'When the account was created' }),
                  lastLogin: Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({ description: 'When the user last signed in, or null' }),
                  has2fa: Schema.Boolean.annotate({
                    description: 'Whether the user has two-factor authentication enabled',
                  }),
                  lastActive: Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({ description: 'When the user was last active, or null' }),
                  isSuperuser: Schema.Boolean.annotate({
                    description: 'Whether the user is a superuser',
                  }),
                  isStaff: Schema.Boolean.annotate({
                    description: 'Whether the user has staff status',
                  }),
                  experiments: Schema.Record(Schema.String, Schema.String).annotate({
                    description: 'Deprecated. Always an empty object',
                  }),
                  emails: Schema.Array(
                    Schema.Struct({
                      id: Schema.String.annotate({ description: 'Email ID' }),
                      email: Schema.String.annotate({ description: 'Email address' }),
                      is_verified: Schema.Boolean.annotate({
                        description: 'Whether the email address is verified',
                      }),
                    }),
                  ).annotate({
                    description:
                      'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                  }),
                }),
              ).annotate({ description: 'Release owner' }),
            ),
            lastCommit: Schema.optionalKey(
              Schema.NullOr(
                Schema.Struct({
                  id: Schema.String.annotate({ description: 'Commit SHA' }),
                  message: Schema.NullOr(Schema.String).annotate({ description: 'Commit message' }),
                  dateCreated: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'When the commit was made (ISO 8601)' }),
                  pullRequest: Schema.NullOr(
                    Schema.Struct({
                      id: Schema.String.annotate({
                        description: 'Number or key of the pull request in the provider',
                      }),
                      title: Schema.NullOr(Schema.String).annotate({
                        description: 'Title of the pull request',
                      }),
                      message: Schema.NullOr(Schema.String).annotate({
                        description: 'Description of the pull request',
                      }),
                      dateCreated: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description: 'When Sentry recorded the pull request (ISO 8601)',
                      }),
                      mergedAt: Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ).annotate({
                        description:
                          "When the pull request was merged (ISO 8601). Null when it isn't merged",
                      }),
                      status: Schema.NullOr(
                        Schema.Literals(['merged', 'open', 'closed', 'draft', 'unknown']),
                      ).annotate({
                        description:
                          'State of the pull request: merged, open, closed, draft or unknown. Null when not known',
                      }),
                      repository: Schema.Struct({
                        url: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description: 'URL of the repository',
                          }),
                        ),
                        provider: Schema.optionalKey(
                          Schema.Record(Schema.String, Schema.String).annotate({
                            description: 'Provider of the repository, with its id and name',
                          }),
                        ),
                        status: Schema.optionalKey(
                          Schema.Literals([
                            'active',
                            'disabled',
                            'pending_deletion',
                            'deletion_in_progress',
                          ]).annotate({ description: 'Status of the repository' }),
                        ),
                        integrationId: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description:
                              "ID of the repository's integration. Null for repositories added without an integration",
                          }),
                        ),
                        externalSlug: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description:
                              'Identifier of the repository in the provider, such as owner/name',
                          }),
                        ),
                        externalId: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description: 'ID of the repository in the provider',
                          }),
                        ),
                        settings: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.Struct({
                              enabledCodeReview: Schema.Boolean.annotate({
                                description: 'Whether AI code review is on for the repository',
                              }),
                              codeReviewTriggers: Schema.Array(Schema.String).annotate({
                                description:
                                  'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                              }),
                            }),
                          ).annotate({
                            description:
                              'Settings of the repository. Only set when expand includes settings. Null when it has none',
                          }),
                        ),
                        id: Schema.String.annotate({ description: 'ID of the repository' }),
                        name: Schema.String.annotate({
                          description: 'Name of the repository, such as owner/name',
                        }),
                        dateCreated: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description: 'When the repository was added to Sentry (ISO 8601)',
                        }),
                      }).annotate({ description: 'Repository of the pull request' }),
                      author: Schema.Union([
                        Schema.Struct({
                          identities: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.String.annotate({ description: 'SSO identity ID' }),
                                name: Schema.String.annotate({
                                  description: "User's identifier at the auth provider",
                                }),
                                organization: Schema.Struct({
                                  slug: Schema.String.annotate({
                                    description: 'Organization slug',
                                  }),
                                  name: Schema.String.annotate({
                                    description: 'Organization name',
                                  }),
                                }).annotate({
                                  description: 'Organization the auth provider belongs to',
                                }),
                                provider: Schema.Struct({
                                  id: Schema.String.annotate({
                                    description: 'Auth provider key, such as google or saml2',
                                  }),
                                  name: Schema.String.annotate({
                                    description: 'Display name of the auth provider',
                                  }),
                                }).annotate({ description: 'Auth provider of the identity' }),
                                dateVerified: Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ).annotate({
                                  description:
                                    'When the identity was last verified by signing in through the auth provider',
                                }),
                                dateSynced: Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ).annotate({
                                  description:
                                    'When the identity was last synced from the auth provider',
                                }),
                              }),
                            ).annotate({
                              description:
                                'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                            }),
                          ),
                          avatar: Schema.optionalKey(
                            Schema.Struct({
                              avatarType: Schema.optionalKey(
                                Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate({
                                  description: 'Avatar type',
                                }),
                              ),
                              avatarUuid: Schema.optionalKey(
                                Schema.NullOr(
                                  Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
                                ).annotate({
                                  description: 'ID of the uploaded avatar image, or null',
                                }),
                              ),
                              avatarUrl: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description: 'URL of the avatar image, or null if none is set',
                                }),
                              ),
                            }).annotate({ description: 'User avatar' }),
                          ),
                          authenticators: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.String.annotate({ description: 'Authenticator ID' }),
                                type: Schema.String.annotate({
                                  description:
                                    'Authenticator type, such as totp, sms, u2f or recovery',
                                }),
                                name: Schema.String.annotate({
                                  description: 'Display name of the authenticator type',
                                }),
                                dateCreated: Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ).annotate({ description: 'When the authenticator was added' }),
                                dateUsed: Schema.NullOr(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                ).annotate({
                                  description: 'When the authenticator was last used, or null',
                                }),
                              }),
                            ).annotate({
                              description:
                                'Two-factor authenticators of the user, without backup methods such as recovery codes',
                            }),
                          ),
                          canReset2fa: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                            }),
                          ),
                          id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                            description: 'User ID',
                          }),
                          name: Schema.String.annotate({
                            description:
                              "Display name: the user's name, or their email or username if no name is set",
                          }),
                          username: Schema.String.annotate({ description: 'Username' }),
                          email: Schema.String.annotate({ description: 'Primary email address' }),
                          avatarUrl: Schema.String.annotate({
                            description: 'Gravatar URL for the primary email address',
                          }),
                          isActive: Schema.Boolean.annotate({
                            description: 'Whether the account is active',
                          }),
                          isSuspended: Schema.Boolean.annotate({
                            description:
                              "Whether the account is suspended. Suspended users can't sign in",
                          }),
                          hasPasswordAuth: Schema.Boolean.annotate({
                            description: 'Whether the user has a password set',
                          }),
                          isManaged: Schema.Boolean.annotate({
                            description:
                              'Whether the account is managed, which stops the user from changing their username, password and similar details',
                          }),
                          dateJoined: Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({ description: 'When the account was created' }),
                          lastLogin: Schema.NullOr(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ).annotate({ description: 'When the user last signed in, or null' }),
                          has2fa: Schema.Boolean.annotate({
                            description: 'Whether the user has two-factor authentication enabled',
                          }),
                          lastActive: Schema.NullOr(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ).annotate({ description: 'When the user was last active, or null' }),
                          isSuperuser: Schema.Boolean.annotate({
                            description: 'Whether the user is a superuser',
                          }),
                          isStaff: Schema.Boolean.annotate({
                            description: 'Whether the user has staff status',
                          }),
                          experiments: Schema.Record(Schema.String, Schema.String).annotate({
                            description: 'Deprecated. Always an empty object',
                          }),
                          emails: Schema.Array(
                            Schema.Struct({
                              id: Schema.String.annotate({ description: 'Email ID' }),
                              email: Schema.String.annotate({ description: 'Email address' }),
                              is_verified: Schema.Boolean.annotate({
                                description: 'Whether the email address is verified',
                              }),
                            }),
                          ).annotate({
                            description:
                              'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                          }),
                        }),
                        Schema.Struct({
                          name: Schema.NullOr(Schema.String).annotate({
                            description: 'Commit author name',
                          }),
                          email: Schema.String.annotate({ description: 'Commit author email' }),
                        }),
                        Schema.Struct({}).annotate({
                          description:
                            "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                        }),
                      ]).annotate({
                        description:
                          'Author of the pull request, or an empty object when it has none',
                      }),
                      externalUrl: Schema.NullOr(Schema.String).annotate({
                        description:
                          "URL of the pull request in the provider, or null when the provider can't build one",
                      }),
                    }),
                  ).annotate({ description: 'Pull request the commit belongs to' }),
                  suspectCommitType: Schema.String.annotate({
                    description:
                      'How the commit was found as a suspect commit: via commit in release or via SCM integration. Empty for other commits',
                  }),
                  repository: Schema.optionalKey(
                    Schema.Struct({
                      url: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'URL of the repository',
                        }),
                      ),
                      provider: Schema.optionalKey(
                        Schema.Record(Schema.String, Schema.String).annotate({
                          description: 'Provider of the repository, with its id and name',
                        }),
                      ),
                      status: Schema.optionalKey(
                        Schema.Literals([
                          'active',
                          'disabled',
                          'pending_deletion',
                          'deletion_in_progress',
                        ]).annotate({ description: 'Status of the repository' }),
                      ),
                      integrationId: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            "ID of the repository's integration. Null for repositories added without an integration",
                        }),
                      ),
                      externalSlug: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            'Identifier of the repository in the provider, such as owner/name',
                        }),
                      ),
                      externalId: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'ID of the repository in the provider',
                        }),
                      ),
                      settings: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Struct({
                            enabledCodeReview: Schema.Boolean.annotate({
                              description: 'Whether AI code review is on for the repository',
                            }),
                            codeReviewTriggers: Schema.Array(Schema.String).annotate({
                              description:
                                'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                            }),
                          }),
                        ).annotate({
                          description:
                            'Settings of the repository. Only set when expand includes settings. Null when it has none',
                        }),
                      ),
                      id: Schema.String.annotate({ description: 'ID of the repository' }),
                      name: Schema.String.annotate({
                        description: 'Name of the repository, such as owner/name',
                      }),
                      dateCreated: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description: 'When the repository was added to Sentry (ISO 8601)',
                      }),
                    }).annotate({ description: 'Repository the commit belongs to' }),
                  ),
                  author: Schema.optionalKey(
                    Schema.Union([
                      Schema.Struct({
                        identities: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              id: Schema.String.annotate({ description: 'SSO identity ID' }),
                              name: Schema.String.annotate({
                                description: "User's identifier at the auth provider",
                              }),
                              organization: Schema.Struct({
                                slug: Schema.String.annotate({ description: 'Organization slug' }),
                                name: Schema.String.annotate({ description: 'Organization name' }),
                              }).annotate({
                                description: 'Organization the auth provider belongs to',
                              }),
                              provider: Schema.Struct({
                                id: Schema.String.annotate({
                                  description: 'Auth provider key, such as google or saml2',
                                }),
                                name: Schema.String.annotate({
                                  description: 'Display name of the auth provider',
                                }),
                              }).annotate({ description: 'Auth provider of the identity' }),
                              dateVerified: Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({
                                description:
                                  'When the identity was last verified by signing in through the auth provider',
                              }),
                              dateSynced: Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({
                                description:
                                  'When the identity was last synced from the auth provider',
                              }),
                            }),
                          ).annotate({
                            description:
                              'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                          }),
                        ),
                        avatar: Schema.optionalKey(
                          Schema.Struct({
                            avatarType: Schema.optionalKey(
                              Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate({
                                description: 'Avatar type',
                              }),
                            ),
                            avatarUuid: Schema.optionalKey(
                              Schema.NullOr(
                                Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
                              ).annotate({
                                description: 'ID of the uploaded avatar image, or null',
                              }),
                            ),
                            avatarUrl: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description: 'URL of the avatar image, or null if none is set',
                              }),
                            ),
                          }).annotate({ description: 'User avatar' }),
                        ),
                        authenticators: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              id: Schema.String.annotate({ description: 'Authenticator ID' }),
                              type: Schema.String.annotate({
                                description:
                                  'Authenticator type, such as totp, sms, u2f or recovery',
                              }),
                              name: Schema.String.annotate({
                                description: 'Display name of the authenticator type',
                              }),
                              dateCreated: Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'When the authenticator was added' }),
                              dateUsed: Schema.NullOr(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                              ).annotate({
                                description: 'When the authenticator was last used, or null',
                              }),
                            }),
                          ).annotate({
                            description:
                              'Two-factor authenticators of the user, without backup methods such as recovery codes',
                          }),
                        ),
                        canReset2fa: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                          }),
                        ),
                        id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                          description: 'User ID',
                        }),
                        name: Schema.String.annotate({
                          description:
                            "Display name: the user's name, or their email or username if no name is set",
                        }),
                        username: Schema.String.annotate({ description: 'Username' }),
                        email: Schema.String.annotate({ description: 'Primary email address' }),
                        avatarUrl: Schema.String.annotate({
                          description: 'Gravatar URL for the primary email address',
                        }),
                        isActive: Schema.Boolean.annotate({
                          description: 'Whether the account is active',
                        }),
                        isSuspended: Schema.Boolean.annotate({
                          description:
                            "Whether the account is suspended. Suspended users can't sign in",
                        }),
                        hasPasswordAuth: Schema.Boolean.annotate({
                          description: 'Whether the user has a password set',
                        }),
                        isManaged: Schema.Boolean.annotate({
                          description:
                            'Whether the account is managed, which stops the user from changing their username, password and similar details',
                        }),
                        dateJoined: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'When the account was created' }),
                        lastLogin: Schema.NullOr(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ).annotate({ description: 'When the user last signed in, or null' }),
                        has2fa: Schema.Boolean.annotate({
                          description: 'Whether the user has two-factor authentication enabled',
                        }),
                        lastActive: Schema.NullOr(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ).annotate({ description: 'When the user was last active, or null' }),
                        isSuperuser: Schema.Boolean.annotate({
                          description: 'Whether the user is a superuser',
                        }),
                        isStaff: Schema.Boolean.annotate({
                          description: 'Whether the user has staff status',
                        }),
                        experiments: Schema.Record(Schema.String, Schema.String).annotate({
                          description: 'Deprecated. Always an empty object',
                        }),
                        emails: Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({ description: 'Email ID' }),
                            email: Schema.String.annotate({ description: 'Email address' }),
                            is_verified: Schema.Boolean.annotate({
                              description: 'Whether the email address is verified',
                            }),
                          }),
                        ).annotate({
                          description:
                            'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                        }),
                      }),
                      Schema.Struct({
                        name: Schema.NullOr(Schema.String).annotate({
                          description: 'Commit author name',
                        }),
                        email: Schema.String.annotate({ description: 'Commit author email' }),
                      }),
                      Schema.Struct({}).annotate({
                        description:
                          "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                      }),
                    ]).annotate({
                      description:
                        'Author of the commit: a Sentry user when the email matches one, otherwise the name and email from the commit',
                    }),
                  ),
                }),
              ).annotate({ description: 'Most recent commit in the release' }),
            ),
            lastDeploy: Schema.optionalKey(
              Schema.NullOr(
                Schema.Struct({
                  dateStarted: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ).annotate({ description: 'When the deploy started (ISO 8601)' }),
                  ),
                  url: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'URL of the deploy' }),
                  ),
                  id: Schema.String.annotate({ description: 'ID of the deploy' }),
                  environment: Schema.String.annotate({
                    description: 'Environment the release was deployed to',
                  }),
                  dateFinished: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'When the deploy finished (ISO 8601)' }),
                  name: Schema.NullOr(Schema.String).annotate({
                    description: 'Name of the deploy',
                  }),
                }),
              ).annotate({ description: 'Most recent deploy of the release' }),
            ),
            firstEvent: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({ description: 'When the release received its first event (ISO 8601)' }),
            ),
            lastEvent: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({
                description: 'When the release received its most recent event (ISO 8601)',
              }),
            ),
            currentProjectMeta: Schema.optionalKey(
              Schema.NullOr(
                Schema.Struct({
                  sessionsLowerBound: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: "Start of the release's sessions in the project (ISO 8601)",
                    }),
                  ),
                  sessionsUpperBound: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: "End of the release's sessions in the project (ISO 8601)",
                    }),
                  ),
                  nextReleaseVersion: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Version of the next release in the project',
                    }),
                  ),
                  prevReleaseVersion: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Version of the previous release in the project',
                    }),
                  ),
                  firstReleaseVersion: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Version of the first release in the project',
                    }),
                  ),
                  lastReleaseVersion: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Version of the latest release in the project',
                    }),
                  ),
                }),
              ).annotate({
                description:
                  'Session bounds and neighboring release versions in the current project, when a project is requested',
              }),
            ),
            userAgent: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'User agent of the client that created the release',
              }),
            ),
            adoptionStages: Schema.optionalKey(
              Schema.NullOr(
                Schema.Record(
                  Schema.String,
                  Schema.Struct({
                    stage: Schema.Literals(['adopted', 'low_adoption', 'replaced']).annotate({
                      description: 'Adoption stage of the release',
                    }),
                    adopted: Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ).annotate({ description: 'When the release was adopted (ISO 8601)' }),
                    unadopted: Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ).annotate({
                      description: 'When the release stopped being adopted (ISO 8601)',
                    }),
                  }),
                ),
              ).annotate({
                description: 'Adoption stage of the release in each project, keyed by project slug',
              }),
            ),
            id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Release ID' }),
            version: Schema.String.annotate({ description: 'Version of the release' }),
            newGroups: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of new issues first seen in the release',
            }),
            status: Schema.Literals(['open', 'archived']).annotate({
              description: 'Release status',
            }),
            shortVersion: Schema.String.annotate({ description: 'Shortened release version' }),
            versionInfo: Schema.NullOr(
              Schema.Struct({
                description: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Human-readable version, such as 1.0.0 (123)',
                  }),
                ),
                package: Schema.NullOr(Schema.String).annotate({
                  description:
                    'Package name parsed from the release version, such as com.example.app',
                }),
                version: Schema.Struct({
                  major: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ description: 'Major version' }),
                  ),
                  minor: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ description: 'Minor version' }),
                  ),
                  patch: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ description: 'Patch version' }),
                  ),
                  pre: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Pre-release identifier, such as rc1',
                    }),
                  ),
                  buildCode: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Build code, such as 123',
                    }),
                  ),
                  components: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Number of version components given',
                    }),
                  ),
                  raw: Schema.String.annotate({
                    description: 'Version string the release was created with',
                  }),
                }).annotate({
                  description:
                    "Parsed version: the raw string, plus major, minor, patch, pre, buildCode and components when it's a semantic version",
                }),
                buildHash: Schema.NullOr(Schema.String).annotate({
                  description: 'Build hash parsed from the release version',
                }),
              }),
            ).annotate({ description: 'Parsed version information' }),
            data: Schema.Record(Schema.String, Schema.Unknown).annotate({
              description: 'Extra data stored on the release',
            }),
            commitCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of commits in the release',
            }),
            deployCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of deploys of the release',
            }),
            authors: Schema.Array(
              Schema.Union([
                Schema.Struct({
                  identities: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String.annotate({ description: 'SSO identity ID' }),
                        name: Schema.String.annotate({
                          description: "User's identifier at the auth provider",
                        }),
                        organization: Schema.Struct({
                          slug: Schema.String.annotate({ description: 'Organization slug' }),
                          name: Schema.String.annotate({ description: 'Organization name' }),
                        }).annotate({ description: 'Organization the auth provider belongs to' }),
                        provider: Schema.Struct({
                          id: Schema.String.annotate({
                            description: 'Auth provider key, such as google or saml2',
                          }),
                          name: Schema.String.annotate({
                            description: 'Display name of the auth provider',
                          }),
                        }).annotate({ description: 'Auth provider of the identity' }),
                        dateVerified: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description:
                            'When the identity was last verified by signing in through the auth provider',
                        }),
                        dateSynced: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description: 'When the identity was last synced from the auth provider',
                        }),
                      }),
                    ).annotate({
                      description:
                        'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                    }),
                  ),
                  avatar: Schema.optionalKey(
                    Schema.Struct({
                      avatarType: Schema.optionalKey(
                        Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate({
                          description: 'Avatar type',
                        }),
                      ),
                      avatarUuid: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
                        ).annotate({ description: 'ID of the uploaded avatar image, or null' }),
                      ),
                      avatarUrl: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'URL of the avatar image, or null if none is set',
                        }),
                      ),
                    }).annotate({ description: 'User avatar' }),
                  ),
                  authenticators: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String.annotate({ description: 'Authenticator ID' }),
                        type: Schema.String.annotate({
                          description: 'Authenticator type, such as totp, sms, u2f or recovery',
                        }),
                        name: Schema.String.annotate({
                          description: 'Display name of the authenticator type',
                        }),
                        dateCreated: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'When the authenticator was added' }),
                        dateUsed: Schema.NullOr(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ).annotate({
                          description: 'When the authenticator was last used, or null',
                        }),
                      }),
                    ).annotate({
                      description:
                        'Two-factor authenticators of the user, without backup methods such as recovery codes',
                    }),
                  ),
                  canReset2fa: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                    }),
                  ),
                  id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                    description: 'User ID',
                  }),
                  name: Schema.String.annotate({
                    description:
                      "Display name: the user's name, or their email or username if no name is set",
                  }),
                  username: Schema.String.annotate({ description: 'Username' }),
                  email: Schema.String.annotate({ description: 'Primary email address' }),
                  avatarUrl: Schema.String.annotate({
                    description: 'Gravatar URL for the primary email address',
                  }),
                  isActive: Schema.Boolean.annotate({
                    description: 'Whether the account is active',
                  }),
                  isSuspended: Schema.Boolean.annotate({
                    description: "Whether the account is suspended. Suspended users can't sign in",
                  }),
                  hasPasswordAuth: Schema.Boolean.annotate({
                    description: 'Whether the user has a password set',
                  }),
                  isManaged: Schema.Boolean.annotate({
                    description:
                      'Whether the account is managed, which stops the user from changing their username, password and similar details',
                  }),
                  dateJoined: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'When the account was created' }),
                  lastLogin: Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({ description: 'When the user last signed in, or null' }),
                  has2fa: Schema.Boolean.annotate({
                    description: 'Whether the user has two-factor authentication enabled',
                  }),
                  lastActive: Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({ description: 'When the user was last active, or null' }),
                  isSuperuser: Schema.Boolean.annotate({
                    description: 'Whether the user is a superuser',
                  }),
                  isStaff: Schema.Boolean.annotate({
                    description: 'Whether the user has staff status',
                  }),
                  experiments: Schema.Record(Schema.String, Schema.String).annotate({
                    description: 'Deprecated. Always an empty object',
                  }),
                  emails: Schema.Array(
                    Schema.Struct({
                      id: Schema.String.annotate({ description: 'Email ID' }),
                      email: Schema.String.annotate({ description: 'Email address' }),
                      is_verified: Schema.Boolean.annotate({
                        description: 'Whether the email address is verified',
                      }),
                    }),
                  ).annotate({
                    description:
                      'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                  }),
                }),
                Schema.Struct({
                  name: Schema.NullOr(Schema.String).annotate({
                    description: 'Commit author name',
                  }),
                  email: Schema.String.annotate({ description: 'Commit author email' }),
                }),
              ]),
            ).annotate({ description: "Authors of the release's commits" }),
            projects: Schema.Array(
              Schema.Struct({
                healthData: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      durationP50: Schema.optionalKey(
                        Schema.NullOr(Schema.Number).annotate({
                          description: 'Median session duration in seconds',
                        }),
                      ),
                      durationP90: Schema.optionalKey(
                        Schema.NullOr(Schema.Number).annotate({
                          description: '90th percentile session duration in seconds',
                        }),
                      ),
                      crashFreeUsers: Schema.optionalKey(
                        Schema.NullOr(Schema.Number).annotate({
                          description: "Percentage of users who didn't experience a crash",
                        }),
                      ),
                      crashFreeSessions: Schema.optionalKey(
                        Schema.NullOr(Schema.Number).annotate({
                          description: "Percentage of sessions that didn't crash",
                        }),
                      ),
                      totalUsers: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                          description: 'Total number of users in the release',
                        }),
                      ),
                      totalUsers24h: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                          description: 'Number of users in the release over the last 24 hours',
                        }),
                      ),
                      totalProjectUsers24h: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                          description: 'Number of users in the project over the last 24 hours',
                        }),
                      ),
                      totalSessions: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                          description: 'Total number of sessions in the release',
                        }),
                      ),
                      totalSessions24h: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                          description: 'Number of sessions in the release over the last 24 hours',
                        }),
                      ),
                      totalProjectSessions24h: Schema.optionalKey(
                        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                          description: 'Number of sessions in the project over the last 24 hours',
                        }),
                      ),
                      adoption: Schema.optionalKey(
                        Schema.NullOr(Schema.Number).annotate({
                          description:
                            "Percentage of the project's users over the last 24 hours that were on the release",
                        }),
                      ),
                      sessionsAdoption: Schema.optionalKey(
                        Schema.NullOr(Schema.Number).annotate({
                          description:
                            "Percentage of the project's sessions over the last 24 hours that were on the release",
                        }),
                      ),
                      sessionsCrashed: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of crashed sessions',
                      }),
                      sessionsErrored: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of sessions with errors',
                      }),
                      hasHealthData: Schema.Boolean.annotate({
                        description: 'Whether the release has session data',
                      }),
                      stats: Schema.Record(
                        Schema.String,
                        Schema.Array(Schema.Array(Schema.Number.check(Schema.isInt()))),
                      ).annotate({
                        description: 'Session or user counts over time, keyed by stats period',
                      }),
                    }),
                  ).annotate({
                    description:
                      'Release health data for the project. Only included when health data is requested',
                  }),
                ),
                dateReleased: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({
                    description: 'When the release was released in the project (ISO 8601)',
                  }),
                ),
                dateCreated: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({ description: 'When the release was created (ISO 8601)' }),
                ),
                dateStarted: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({ description: 'When work on the release started (ISO 8601)' }),
                ),
                id: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'ID of the project',
                }),
                slug: Schema.String.annotate({ description: 'Slug of the project' }),
                name: Schema.String.annotate({ description: 'Name of the project' }),
                platform: Schema.NullOr(Schema.String).annotate({
                  description: 'Platform of the project',
                }),
                platforms: Schema.NullOr(Schema.Array(Schema.String)).annotate({
                  description: 'Platforms of the project',
                }),
                hasHealthData: Schema.Boolean.annotate({
                  description: 'Whether the release has session data in the project',
                }),
                newGroups: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of new issues first seen in the release in the project',
                }),
              }),
            ).annotate({ description: 'Projects in the release' }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionCommits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          version: Schema.String,
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.String.annotate({ description: 'Commit SHA' }),
            message: Schema.NullOr(Schema.String).annotate({ description: 'Commit message' }),
            dateCreated: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the commit was made (ISO 8601)' }),
            pullRequest: Schema.NullOr(
              Schema.Struct({
                id: Schema.String.annotate({
                  description: 'Number or key of the pull request in the provider',
                }),
                title: Schema.NullOr(Schema.String).annotate({
                  description: 'Title of the pull request',
                }),
                message: Schema.NullOr(Schema.String).annotate({
                  description: 'Description of the pull request',
                }),
                dateCreated: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'When Sentry recorded the pull request (ISO 8601)' }),
                mergedAt: Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({
                  description:
                    "When the pull request was merged (ISO 8601). Null when it isn't merged",
                }),
                status: Schema.NullOr(
                  Schema.Literals(['merged', 'open', 'closed', 'draft', 'unknown']),
                ).annotate({
                  description:
                    'State of the pull request: merged, open, closed, draft or unknown. Null when not known',
                }),
                repository: Schema.Struct({
                  url: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'URL of the repository' }),
                  ),
                  provider: Schema.optionalKey(
                    Schema.Record(Schema.String, Schema.String).annotate({
                      description: 'Provider of the repository, with its id and name',
                    }),
                  ),
                  status: Schema.optionalKey(
                    Schema.Literals([
                      'active',
                      'disabled',
                      'pending_deletion',
                      'deletion_in_progress',
                    ]).annotate({ description: 'Status of the repository' }),
                  ),
                  integrationId: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        "ID of the repository's integration. Null for repositories added without an integration",
                    }),
                  ),
                  externalSlug: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Identifier of the repository in the provider, such as owner/name',
                    }),
                  ),
                  externalId: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'ID of the repository in the provider',
                    }),
                  ),
                  settings: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Struct({
                        enabledCodeReview: Schema.Boolean.annotate({
                          description: 'Whether AI code review is on for the repository',
                        }),
                        codeReviewTriggers: Schema.Array(Schema.String).annotate({
                          description:
                            'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                        }),
                      }),
                    ).annotate({
                      description:
                        'Settings of the repository. Only set when expand includes settings. Null when it has none',
                    }),
                  ),
                  id: Schema.String.annotate({ description: 'ID of the repository' }),
                  name: Schema.String.annotate({
                    description: 'Name of the repository, such as owner/name',
                  }),
                  dateCreated: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'When the repository was added to Sentry (ISO 8601)' }),
                }).annotate({ description: 'Repository of the pull request' }),
                author: Schema.Union([
                  Schema.Struct({
                    identities: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.String.annotate({ description: 'SSO identity ID' }),
                          name: Schema.String.annotate({
                            description: "User's identifier at the auth provider",
                          }),
                          organization: Schema.Struct({
                            slug: Schema.String.annotate({ description: 'Organization slug' }),
                            name: Schema.String.annotate({ description: 'Organization name' }),
                          }).annotate({ description: 'Organization the auth provider belongs to' }),
                          provider: Schema.Struct({
                            id: Schema.String.annotate({
                              description: 'Auth provider key, such as google or saml2',
                            }),
                            name: Schema.String.annotate({
                              description: 'Display name of the auth provider',
                            }),
                          }).annotate({ description: 'Auth provider of the identity' }),
                          dateVerified: Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description:
                              'When the identity was last verified by signing in through the auth provider',
                          }),
                          dateSynced: Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description: 'When the identity was last synced from the auth provider',
                          }),
                        }),
                      ).annotate({
                        description:
                          'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                      }),
                    ),
                    avatar: Schema.optionalKey(
                      Schema.Struct({
                        avatarType: Schema.optionalKey(
                          Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate({
                            description: 'Avatar type',
                          }),
                        ),
                        avatarUuid: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
                          ).annotate({ description: 'ID of the uploaded avatar image, or null' }),
                        ),
                        avatarUrl: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description: 'URL of the avatar image, or null if none is set',
                          }),
                        ),
                      }).annotate({ description: 'User avatar' }),
                    ),
                    authenticators: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.String.annotate({ description: 'Authenticator ID' }),
                          type: Schema.String.annotate({
                            description: 'Authenticator type, such as totp, sms, u2f or recovery',
                          }),
                          name: Schema.String.annotate({
                            description: 'Display name of the authenticator type',
                          }),
                          dateCreated: Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({ description: 'When the authenticator was added' }),
                          dateUsed: Schema.NullOr(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ).annotate({
                            description: 'When the authenticator was last used, or null',
                          }),
                        }),
                      ).annotate({
                        description:
                          'Two-factor authenticators of the user, without backup methods such as recovery codes',
                      }),
                    ),
                    canReset2fa: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                      }),
                    ),
                    id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                      description: 'User ID',
                    }),
                    name: Schema.String.annotate({
                      description:
                        "Display name: the user's name, or their email or username if no name is set",
                    }),
                    username: Schema.String.annotate({ description: 'Username' }),
                    email: Schema.String.annotate({ description: 'Primary email address' }),
                    avatarUrl: Schema.String.annotate({
                      description: 'Gravatar URL for the primary email address',
                    }),
                    isActive: Schema.Boolean.annotate({
                      description: 'Whether the account is active',
                    }),
                    isSuspended: Schema.Boolean.annotate({
                      description:
                        "Whether the account is suspended. Suspended users can't sign in",
                    }),
                    hasPasswordAuth: Schema.Boolean.annotate({
                      description: 'Whether the user has a password set',
                    }),
                    isManaged: Schema.Boolean.annotate({
                      description:
                        'Whether the account is managed, which stops the user from changing their username, password and similar details',
                    }),
                    dateJoined: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'When the account was created' }),
                    lastLogin: Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ).annotate({ description: 'When the user last signed in, or null' }),
                    has2fa: Schema.Boolean.annotate({
                      description: 'Whether the user has two-factor authentication enabled',
                    }),
                    lastActive: Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ).annotate({ description: 'When the user was last active, or null' }),
                    isSuperuser: Schema.Boolean.annotate({
                      description: 'Whether the user is a superuser',
                    }),
                    isStaff: Schema.Boolean.annotate({
                      description: 'Whether the user has staff status',
                    }),
                    experiments: Schema.Record(Schema.String, Schema.String).annotate({
                      description: 'Deprecated. Always an empty object',
                    }),
                    emails: Schema.Array(
                      Schema.Struct({
                        id: Schema.String.annotate({ description: 'Email ID' }),
                        email: Schema.String.annotate({ description: 'Email address' }),
                        is_verified: Schema.Boolean.annotate({
                          description: 'Whether the email address is verified',
                        }),
                      }),
                    ).annotate({
                      description:
                        'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                    }),
                  }),
                  Schema.Struct({
                    name: Schema.NullOr(Schema.String).annotate({
                      description: 'Commit author name',
                    }),
                    email: Schema.String.annotate({ description: 'Commit author email' }),
                  }),
                  Schema.Struct({}).annotate({
                    description:
                      "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                  }),
                ]).annotate({
                  description: 'Author of the pull request, or an empty object when it has none',
                }),
                externalUrl: Schema.NullOr(Schema.String).annotate({
                  description:
                    "URL of the pull request in the provider, or null when the provider can't build one",
                }),
              }),
            ).annotate({ description: 'Pull request the commit belongs to' }),
            suspectCommitType: Schema.String.annotate({
              description:
                'How the commit was found as a suspect commit: via commit in release or via SCM integration. Empty for other commits',
            }),
            repository: Schema.optionalKey(
              Schema.Struct({
                url: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'URL of the repository' }),
                ),
                provider: Schema.optionalKey(
                  Schema.Record(Schema.String, Schema.String).annotate({
                    description: 'Provider of the repository, with its id and name',
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Literals([
                    'active',
                    'disabled',
                    'pending_deletion',
                    'deletion_in_progress',
                  ]).annotate({ description: 'Status of the repository' }),
                ),
                integrationId: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      "ID of the repository's integration. Null for repositories added without an integration",
                  }),
                ),
                externalSlug: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Identifier of the repository in the provider, such as owner/name',
                  }),
                ),
                externalId: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'ID of the repository in the provider',
                  }),
                ),
                settings: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      enabledCodeReview: Schema.Boolean.annotate({
                        description: 'Whether AI code review is on for the repository',
                      }),
                      codeReviewTriggers: Schema.Array(Schema.String).annotate({
                        description:
                          'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                      }),
                    }),
                  ).annotate({
                    description:
                      'Settings of the repository. Only set when expand includes settings. Null when it has none',
                  }),
                ),
                id: Schema.String.annotate({ description: 'ID of the repository' }),
                name: Schema.String.annotate({
                  description: 'Name of the repository, such as owner/name',
                }),
                dateCreated: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'When the repository was added to Sentry (ISO 8601)' }),
              }).annotate({ description: 'Repository the commit belongs to' }),
            ),
            author: Schema.optionalKey(
              Schema.Union([
                Schema.Struct({
                  identities: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String.annotate({ description: 'SSO identity ID' }),
                        name: Schema.String.annotate({
                          description: "User's identifier at the auth provider",
                        }),
                        organization: Schema.Struct({
                          slug: Schema.String.annotate({ description: 'Organization slug' }),
                          name: Schema.String.annotate({ description: 'Organization name' }),
                        }).annotate({ description: 'Organization the auth provider belongs to' }),
                        provider: Schema.Struct({
                          id: Schema.String.annotate({
                            description: 'Auth provider key, such as google or saml2',
                          }),
                          name: Schema.String.annotate({
                            description: 'Display name of the auth provider',
                          }),
                        }).annotate({ description: 'Auth provider of the identity' }),
                        dateVerified: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description:
                            'When the identity was last verified by signing in through the auth provider',
                        }),
                        dateSynced: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({
                          description: 'When the identity was last synced from the auth provider',
                        }),
                      }),
                    ).annotate({
                      description:
                        'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                    }),
                  ),
                  avatar: Schema.optionalKey(
                    Schema.Struct({
                      avatarType: Schema.optionalKey(
                        Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate({
                          description: 'Avatar type',
                        }),
                      ),
                      avatarUuid: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
                        ).annotate({ description: 'ID of the uploaded avatar image, or null' }),
                      ),
                      avatarUrl: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'URL of the avatar image, or null if none is set',
                        }),
                      ),
                    }).annotate({ description: 'User avatar' }),
                  ),
                  authenticators: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String.annotate({ description: 'Authenticator ID' }),
                        type: Schema.String.annotate({
                          description: 'Authenticator type, such as totp, sms, u2f or recovery',
                        }),
                        name: Schema.String.annotate({
                          description: 'Display name of the authenticator type',
                        }),
                        dateCreated: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'When the authenticator was added' }),
                        dateUsed: Schema.NullOr(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ).annotate({
                          description: 'When the authenticator was last used, or null',
                        }),
                      }),
                    ).annotate({
                      description:
                        'Two-factor authenticators of the user, without backup methods such as recovery codes',
                    }),
                  ),
                  canReset2fa: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                    }),
                  ),
                  id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                    description: 'User ID',
                  }),
                  name: Schema.String.annotate({
                    description:
                      "Display name: the user's name, or their email or username if no name is set",
                  }),
                  username: Schema.String.annotate({ description: 'Username' }),
                  email: Schema.String.annotate({ description: 'Primary email address' }),
                  avatarUrl: Schema.String.annotate({
                    description: 'Gravatar URL for the primary email address',
                  }),
                  isActive: Schema.Boolean.annotate({
                    description: 'Whether the account is active',
                  }),
                  isSuspended: Schema.Boolean.annotate({
                    description: "Whether the account is suspended. Suspended users can't sign in",
                  }),
                  hasPasswordAuth: Schema.Boolean.annotate({
                    description: 'Whether the user has a password set',
                  }),
                  isManaged: Schema.Boolean.annotate({
                    description:
                      'Whether the account is managed, which stops the user from changing their username, password and similar details',
                  }),
                  dateJoined: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'When the account was created' }),
                  lastLogin: Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({ description: 'When the user last signed in, or null' }),
                  has2fa: Schema.Boolean.annotate({
                    description: 'Whether the user has two-factor authentication enabled',
                  }),
                  lastActive: Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({ description: 'When the user was last active, or null' }),
                  isSuperuser: Schema.Boolean.annotate({
                    description: 'Whether the user is a superuser',
                  }),
                  isStaff: Schema.Boolean.annotate({
                    description: 'Whether the user has staff status',
                  }),
                  experiments: Schema.Record(Schema.String, Schema.String).annotate({
                    description: 'Deprecated. Always an empty object',
                  }),
                  emails: Schema.Array(
                    Schema.Struct({
                      id: Schema.String.annotate({ description: 'Email ID' }),
                      email: Schema.String.annotate({ description: 'Email address' }),
                      is_verified: Schema.Boolean.annotate({
                        description: 'Whether the email address is verified',
                      }),
                    }),
                  ).annotate({
                    description:
                      'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                  }),
                }),
                Schema.Struct({
                  name: Schema.NullOr(Schema.String).annotate({
                    description: 'Commit author name',
                  }),
                  email: Schema.String.annotate({ description: 'Commit author email' }),
                }),
                Schema.Struct({}).annotate({
                  description:
                    "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                }),
              ]).annotate({
                description:
                  'Author of the commit: a Sentry user when the email matches one, otherwise the name and email from the commit',
              }),
            ),
            releases: Schema.Array(
              Schema.Struct({
                version: Schema.String.annotate({ description: 'Version of the release' }),
                shortVersion: Schema.String.annotate({
                  description: 'Short version of the release',
                }),
                ref: Schema.NullOr(Schema.String).annotate({
                  description: 'Commit ref of the release',
                }),
                url: Schema.NullOr(Schema.String).annotate({ description: 'URL of the release' }),
                dateReleased: Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({ description: 'When the release was released (ISO 8601)' }),
                dateCreated: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'When the release was created (ISO 8601)' }),
              }),
            ).annotate({ description: 'Releases that contain the commit' }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          version: Schema.String,
          query: Schema.optionalKey(Schema.Array(Schema.String)),
          checksum: Schema.optionalKey(Schema.Array(Schema.String)),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.Union([
              Schema.String,
              Schema.instanceOf(File),
              Schema.NullOr(Schema.Null),
            ]).annotate({
              description:
                'ID of the release file. Files that only exist in an artifact bundle get a base64-encoded ID built from the dist and file name',
            }),
            name: Schema.String.annotate({ description: 'Name of the file, usually its URL' }),
            dist: Schema.NullOr(Schema.String).annotate({
              description: 'Name of the distribution the file belongs to',
            }),
            headers: Schema.Record(Schema.String, Schema.String).annotate({
              description: 'HTTP headers stored with the file, such as Content-Type and Sourcemap',
            }),
            size: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Size of the file in bytes',
            }),
            sha1: Schema.NullOr(Schema.String).annotate({
              description: 'SHA-1 checksum of the file',
            }),
            dateCreated: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the file was uploaded (ISO 8601)' }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          version: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.String,
            Schema.instanceOf(File),
            Schema.NullOr(Schema.Null),
          ]).annotate({
            description:
              'ID of the release file. Files that only exist in an artifact bundle get a base64-encoded ID built from the dist and file name',
          }),
          name: Schema.String.annotate({ description: 'Name of the file, usually its URL' }),
          dist: Schema.NullOr(Schema.String).annotate({
            description: 'Name of the distribution the file belongs to',
          }),
          headers: Schema.Record(Schema.String, Schema.String).annotate({
            description: 'HTTP headers stored with the file, such as Content-Type and Sourcemap',
          }),
          size: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Size of the file in bytes',
          }),
          sha1: Schema.NullOr(Schema.String).annotate({
            description: 'SHA-1 checksum of the file',
          }),
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the file was uploaded (ISO 8601)' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          version: Schema.String,
          file_id: Schema.String,
          download: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.String,
            Schema.instanceOf(File),
            Schema.NullOr(Schema.Null),
          ]).annotate({
            description:
              'ID of the release file. Files that only exist in an artifact bundle get a base64-encoded ID built from the dist and file name',
          }),
          name: Schema.String.annotate({ description: 'Name of the file, usually its URL' }),
          dist: Schema.NullOr(Schema.String).annotate({
            description: 'Name of the distribution the file belongs to',
          }),
          headers: Schema.Record(Schema.String, Schema.String).annotate({
            description: 'HTTP headers stored with the file, such as Content-Type and Sourcemap',
          }),
          size: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Size of the file in bytes',
          }),
          sha1: Schema.NullOr(Schema.String).annotate({
            description: 'SHA-1 checksum of the file',
          }),
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the file was uploaded (ISO 8601)' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          version: Schema.String,
          file_id: Schema.String,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 200, {
              expected: 'a string of at most 200 characters',
            }),
          ).annotate({ description: 'The new name (full path) of the file.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.String,
            Schema.instanceOf(File),
            Schema.NullOr(Schema.Null),
          ]).annotate({
            description:
              'ID of the release file. Files that only exist in an artifact bundle get a base64-encoded ID built from the dist and file name',
          }),
          name: Schema.String.annotate({ description: 'Name of the file, usually its URL' }),
          dist: Schema.NullOr(Schema.String).annotate({
            description: 'Name of the distribution the file belongs to',
          }),
          headers: Schema.Record(Schema.String, Schema.String).annotate({
            description: 'HTTP headers stored with the file, such as Content-Type and Sourcemap',
          }),
          size: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Size of the file in bytes',
          }),
          sha1: Schema.NullOr(Schema.String).annotate({
            description: 'SHA-1 checksum of the file',
          }),
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the file was uploaded (ISO 8601)' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          version: Schema.String,
          file_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesCompletion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            step: Schema.Literals(['tag', 'repo', 'commit', 'deploy']).annotate({
              description: 'Setup step: tag, repo, commit or deploy',
            }),
            complete: Schema.Boolean.annotate({
              description: 'Whether the project completed the step',
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          replay_id: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdClicks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          replay_id: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          environment: Schema.optionalKey(Schema.Array(Schema.String)),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(
            Schema.Struct({
              node_id: Schema.Number.check(Schema.isInt()).annotate({
                description: 'RRWeb DOM node ID of the clicked element',
              }),
              timestamp: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'When the element was clicked' }),
            }),
          ).annotate({ description: 'Clicks that match the query, in time order' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          replay_id: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Array(Schema.Record(Schema.String, Schema.Unknown))),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsSegmentId:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            organization_id_or_slug: Schema.String,
            project_id_or_slug: Schema.String,
            replay_id: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
            segment_id: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            data: Schema.Struct({
              replayId: Schema.String.annotate({
                description: 'ID of the replay the segment belongs to',
              }),
              segmentId: Schema.Number.check(Schema.isInt()).annotate({
                description: 'ID of the segment within the replay',
              }),
              projectId: Schema.String.annotate({
                description: 'ID of the project the replay belongs to',
              }),
              dateAdded: Schema.NullOr(Schema.String).annotate({
                description: 'When the segment was stored (ISO 8601), or null if unknown',
              }),
            }).annotate({ description: 'Metadata of the recording segment' }),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdViewedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          replay_id: Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            viewed_by: Schema.Array(
              Schema.Struct({
                id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                  description: 'User ID',
                }),
                name: Schema.String.annotate({ description: 'Display name of the user' }),
                username: Schema.String.annotate({ description: 'Username' }),
                email: Schema.String.annotate({ description: 'Primary email address' }),
                avatarUrl: Schema.String.annotate({
                  description: 'Gravatar URL for the primary email address',
                }),
                avatar: Schema.Struct({
                  avatarType: Schema.optionalKey(
                    Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate({
                      description: 'Avatar type',
                    }),
                  ),
                  avatarUuid: Schema.optionalKey(
                    Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/))).annotate(
                      { description: 'ID of the uploaded avatar image, or null' },
                    ),
                  ),
                  avatarUrl: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'URL of the avatar image, or null if none is set',
                    }),
                  ),
                }).annotate({ description: 'User avatar' }),
                isActive: Schema.Boolean.annotate({ description: 'Whether the account is active' }),
                hasPasswordAuth: Schema.Boolean.annotate({
                  description: 'Whether the user has a password set',
                }),
                isManaged: Schema.Boolean.annotate({
                  description:
                    'Whether the account is managed, which stops the user from changing their username, password and similar details',
                }),
                dateJoined: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'When the account was created (ISO 8601)' }),
                lastLogin: Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({ description: 'When the user last signed in (ISO 8601), or null' }),
                has2fa: Schema.Boolean.annotate({
                  description: 'Whether the user has two-factor authentication on',
                }),
                lastActive: Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({ description: 'When the user was last active (ISO 8601), or null' }),
                isSuperuser: Schema.Boolean.annotate({
                  description: 'Whether the user is a superuser',
                }),
                isStaff: Schema.Boolean.annotate({
                  description: 'Whether the user has staff status',
                }),
                experiments: Schema.Record(Schema.String, Schema.String).annotate({
                  description: 'Deprecated. Always an empty object',
                }),
                emails: Schema.Array(
                  Schema.Struct({
                    id: Schema.String.annotate({ description: 'Email ID' }),
                    email: Schema.String.annotate({ description: 'Email address' }),
                    is_verified: Schema.Boolean.annotate({
                      description: 'Whether the email address is verified',
                    }),
                  }),
                ).annotate({
                  description:
                    'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                }),
                type: Schema.Literal('user').annotate({
                  description: 'Kind of viewer. Always user',
                }),
              }),
            ).annotate({ description: 'Users who have viewed the replay' }),
          }).annotate({ description: 'Viewers of the replay' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()).annotate({
                description: 'ID of the deletion job',
              }),
              dateCreated: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'When the job was created' }),
              dateUpdated: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'When the job was last updated' }),
              rangeStart: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Earliest UTC timestamp in the deletion range' }),
              rangeEnd: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Latest UTC timestamp in the deletion range' }),
              environments: Schema.Array(Schema.String).annotate({
                description: 'Environments of the replays to delete. Empty means all environments',
              }),
              status: Schema.String.annotate({
                description: 'Status of the job: `pending`, `in-progress`, `completed` or `failed`',
              }),
              query: Schema.String.annotate({
                description: 'Search query that matches the replays to delete',
              }),
              countDeleted: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of replays the job has deleted',
              }),
            }),
          ).annotate({ description: 'Deletion jobs of the project' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          data: Schema.Struct({
            rangeStart: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            rangeEnd: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            environments: Schema.Array(Schema.String),
            query: Schema.NullOr(Schema.String),
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'ID of the deletion job',
            }),
            dateCreated: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the job was created' }),
            dateUpdated: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the job was last updated' }),
            rangeStart: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Earliest UTC timestamp in the deletion range' }),
            rangeEnd: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Latest UTC timestamp in the deletion range' }),
            environments: Schema.Array(Schema.String).annotate({
              description: 'Environments of the replays to delete. Empty means all environments',
            }),
            status: Schema.String.annotate({
              description: 'Status of the job: `pending`, `in-progress`, `completed` or `failed`',
            }),
            query: Schema.String.annotate({
              description: 'Search query that matches the replays to delete',
            }),
            countDeleted: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of replays the job has deleted',
            }),
          }).annotate({ description: 'The deletion job' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          job_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'ID of the deletion job',
            }),
            dateCreated: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the job was created' }),
            dateUpdated: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the job was last updated' }),
            rangeStart: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Earliest UTC timestamp in the deletion range' }),
            rangeEnd: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Latest UTC timestamp in the deletion range' }),
            environments: Schema.Array(Schema.String).annotate({
              description: 'Environments of the replays to delete. Empty means all environments',
            }),
            status: Schema.String.annotate({
              description: 'Status of the job: `pending`, `in-progress`, `completed` or `failed`',
            }),
            query: Schema.String.annotate({
              description: 'Search query that matches the replays to delete',
            }),
            countDeleted: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of replays the job has deleted',
            }),
          }).annotate({ description: 'The deletion job' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugRepo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          includeMappingCount: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.String.annotate({
              description: 'ID of the link between the project and the repository',
            }),
            integrationId: Schema.NullOr(Schema.String).annotate({
              description: "ID of the repository's integration",
            }),
            externalId: Schema.NullOr(Schema.String).annotate({
              description: 'ID of the repository in the provider',
            }),
            projectId: Schema.String.annotate({ description: 'ID of the project' }),
            repositoryId: Schema.String.annotate({ description: 'ID of the repository' }),
            repoName: Schema.String.annotate({ description: 'Name of the repository' }),
            source: Schema.String.annotate({
              description:
                'How the link was made: manual, scm_onboarding, auto_event, auto_name_match or seer_preference',
            }),
            providerKey: Schema.NullOr(Schema.String).annotate({
              description: "Key of the repository's provider, such as github",
            }),
            mappingCount: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of code mappings between the project and the repository',
              }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugRepo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          repositoryId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of the repository to link.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'ID of the link between the project and the repository.',
          }),
          projectId: Schema.String.annotate({ description: 'ID of the project.' }),
          repositoryId: Schema.String.annotate({ description: 'ID of the repository.' }),
          source: Schema.String.annotate({
            description:
              'How the link was made: manual, scm_onboarding, auto_event, auto_name_match or seer_preference.',
          }),
          created: Schema.Boolean.annotate({
            description: 'Whether the request created the link. False when it already existed.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugSeerRepos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          query: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.Literals(['-name', '-provider', 'name', 'provider'])),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.String.annotate({
              description: 'ID of the link between the project and the repository',
            }),
            repositoryId: Schema.String.annotate({ description: 'ID of the repository' }),
            organizationId: Schema.String.annotate({ description: 'ID of the organization' }),
            provider: Schema.String.annotate({
              description: 'Provider of the repository, such as integrations:github',
            }),
            owner: Schema.String.annotate({ description: 'Owner of the repository' }),
            name: Schema.String.annotate({
              description: 'Name of the repository, without the owner',
            }),
            externalId: Schema.String.annotate({
              description: 'ID of the repository in the provider',
            }),
            integrationId: Schema.NullOr(Schema.String).annotate({
              description: "ID of the repository's integration",
            }),
            branchName: Schema.NullOr(Schema.String).annotate({
              description: 'Branch Seer uses instead of the default branch. Null when not set',
            }),
            branchOverrides: Schema.Array(
              Schema.Struct({
                id: Schema.String.annotate({ description: 'ID of the branch override' }),
                tagName: Schema.String.annotate({ description: 'Event tag key to match' }),
                tagValue: Schema.String.annotate({ description: 'Event tag value to match' }),
                branchName: Schema.String.annotate({
                  description: 'Branch Seer uses for issues whose events have this tag value',
                }),
              }),
            ).annotate({
              description: 'Deprecated. Branches Seer uses for issues with matching event tags',
            }),
            instructions: Schema.NullOr(Schema.String).annotate({
              description: 'Instructions Seer follows when working with the repository',
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugSeerRepos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          repos: Schema.Array(
            Schema.Struct({
              repository_id: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The ID of an active, supported repository in the organization.',
              }),
              branch_name: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "The branch Seer works from in this repository. Leave empty to use the repository's default branch.",
                }),
              ),
              instructions: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Extra context Seer should use when working with this repository.',
                }),
              ),
              branch_overrides: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    tag_name: Schema.String.annotate({ description: 'Event tag key to match.' }),
                    tag_value: Schema.String.annotate({ description: 'Event tag value to match.' }),
                    branch_name: Schema.String.annotate({
                      description:
                        'The repository branch Seer uses for issues whose events have this tag value.',
                    }),
                  }).annotate({
                    description:
                      'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                  }),
                ).annotate({
                  description: 'Deprecated. Branch overrides selected by matching tags.',
                  jsonSchemaDeprecated: true,
                }),
              ),
            }).annotate({
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            }),
          ).annotate({
            description: 'Repositories to link and configure for Seer in this project.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugSeerRepos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          repos: Schema.Array(
            Schema.Struct({
              repository_id: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The ID of an active, supported repository in the organization.',
              }),
              branch_name: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "The branch Seer works from in this repository. Leave empty to use the repository's default branch.",
                }),
              ),
              instructions: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Extra context Seer should use when working with this repository.',
                }),
              ),
              branch_overrides: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    tag_name: Schema.String.annotate({ description: 'Event tag key to match.' }),
                    tag_value: Schema.String.annotate({ description: 'Event tag value to match.' }),
                    branch_name: Schema.String.annotate({
                      description:
                        'The repository branch Seer uses for issues whose events have this tag value.',
                    }),
                  }).annotate({
                    description:
                      'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                  }),
                ).annotate({
                  description: 'Deprecated. Branch overrides selected by matching tags.',
                  jsonSchemaDeprecated: true,
                }),
              ),
            }).annotate({
              description:
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            }),
          ).annotate({
            description: 'Repositories to link and configure for Seer in this project.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugStacktraceLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          file: Schema.String,
          platform: Schema.optionalKey(Schema.String),
          absPath: Schema.optionalKey(Schema.String),
          commitId: Schema.optionalKey(Schema.String),
          sdkName: Schema.optionalKey(Schema.String),
          module: Schema.optionalKey(Schema.String),
          package: Schema.optionalKey(Schema.String),
          lineNo: Schema.optionalKey(Schema.String),
          groupId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourcePath: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Path of the file in the repository after the code mapping is applied',
            }),
          ),
          attemptedUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "URL Sentry tried when it couldn't find the file",
            }),
          ),
          error: Schema.NullOr(Schema.String).annotate({
            description:
              'Why no link was found, such as no_code_mappings_for_project, stack_root_mismatch or file_not_found. Null when a link was found',
          }),
          config: Schema.NullOr(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'ID of the code mapping' }),
              projectId: Schema.String.annotate({ description: 'ID of the project' }),
              projectSlug: Schema.String.annotate({ description: 'Slug of the project' }),
              repoId: Schema.String.annotate({ description: 'ID of the repository' }),
              repoName: Schema.String.annotate({ description: 'Name of the repository' }),
              integrationId: Schema.NullOr(Schema.String).annotate({
                description: "ID of the repository's integration",
              }),
              provider: Schema.NullOr(
                Schema.Struct({
                  key: Schema.String.annotate({
                    description: 'Key of the integration provider, such as github',
                  }),
                  slug: Schema.String.annotate({
                    description: 'Slug of the integration provider, same as key',
                  }),
                  name: Schema.String.annotate({
                    description: 'Display name of the integration provider',
                  }),
                  canAdd: Schema.Boolean.annotate({
                    description: 'Whether the integration can be installed from Sentry',
                  }),
                  canDisable: Schema.Boolean.annotate({
                    description:
                      'Whether the integration must be uninstalled from the provider instead of in Sentry',
                  }),
                  features: Schema.Array(Schema.String).annotate({
                    description:
                      'Features the integration provider supports, such as issue-basic or commits',
                  }),
                  aspects: Schema.Struct({
                    alerts: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          type: Schema.String.annotate({
                            description: 'Style of the alert, such as warning',
                          }),
                          icon: Schema.String.annotate({
                            description: 'Icon shown with the alert, such as icon-warning-sm',
                          }),
                          text: Schema.String.annotate({
                            description: 'Text of the alert, in Markdown',
                          }),
                        }),
                      ).annotate({ description: 'Alerts shown during setup' }),
                    ),
                    configure_integration: Schema.optionalKey(
                      Schema.Struct({
                        title: Schema.String.annotate({
                          description: 'Title of the configuration step',
                        }),
                      }).annotate({ description: 'Configuration step after install' }),
                    ),
                    directEnable: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether the integration is enabled without an install flow',
                      }),
                    ),
                    disable_dialog: Schema.optionalKey(
                      Schema.Struct({
                        actionText: Schema.String.annotate({
                          description: "Label of the dialog's confirm button",
                        }),
                        body: Schema.String.annotate({ description: 'Text of the dialog' }),
                      }).annotate({
                        description: 'Dialog shown before the integration is disabled',
                      }),
                    ),
                    externalInstall: Schema.optionalKey(
                      Schema.Struct({
                        url: Schema.String.annotate({
                          description: 'URL to install the integration from, such as a marketplace',
                        }),
                        buttonText: Schema.String.annotate({
                          description: 'Label of the install button',
                        }),
                        noticeText: Schema.String.annotate({
                          description: 'Notice shown before the user leaves Sentry',
                        }),
                      }).annotate({
                        description:
                          "Where to install the integration when it's installed outside Sentry",
                      }),
                    ),
                    removal_dialog: Schema.optionalKey(
                      Schema.Struct({
                        actionText: Schema.String.annotate({
                          description: "Label of the dialog's confirm button",
                        }),
                        body: Schema.String.annotate({ description: 'Text of the dialog' }),
                      }).annotate({
                        description: 'Dialog shown before the integration is removed',
                      }),
                    ),
                  }).annotate({
                    description:
                      'Extra provider details shown during setup, such as alerts and configuration instructions',
                  }),
                }),
              ).annotate({ description: "Provider of the repository's integration" }),
              stackRoot: Schema.String.annotate({
                description: 'Stack trace path prefix that the mapping replaces',
              }),
              sourceRoot: Schema.String.annotate({
                description: 'Repository path prefix that replaces the stack root',
              }),
              defaultBranch: Schema.NullOr(Schema.String).annotate({
                description: 'Branch to link source files on',
              }),
              automaticallyGenerated: Schema.Boolean.annotate({
                description: 'Whether Sentry created the mapping automatically',
              }),
              hasCodeOwner: Schema.Boolean.annotate({
                description: 'Whether the mapping has a CODEOWNERS file linked',
              }),
            }),
          ).annotate({
            description: 'Code mapping used for the link. Null when no code mapping matches',
          }),
          sourceUrl: Schema.NullOr(Schema.String).annotate({
            description: 'URL of the file in the repository. Null when no link was found',
          }),
          integrations: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'ID of the integration' }),
              name: Schema.String.annotate({
                description: 'Name of the integration, usually the connected account or workspace',
              }),
              icon: Schema.NullOr(Schema.String).annotate({
                description: "URL of the connected account's icon",
              }),
              domainName: Schema.NullOr(Schema.String).annotate({
                description: 'Domain of the connected account, such as github.com/example-org',
              }),
              accountType: Schema.NullOr(Schema.String).annotate({
                description: 'Type of the connected account, such as Organization or User',
              }),
              scopes: Schema.NullOr(Schema.Array(Schema.String)).annotate({
                description: 'Permission scopes granted to the integration',
              }),
              outOfDate: Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'Whether the installation lacks permissions the latest version of the integration needs. Null for providers without a permissions model',
              }),
              missingFeatures: Schema.NullOr(
                Schema.Array(
                  Schema.Struct({
                    key: Schema.String.annotate({ description: 'Key of the missing feature' }),
                    description: Schema.String.annotate({
                      description: 'Description of the missing feature',
                    }),
                  }).annotate({
                    description:
                      'A feature the installation can no longer support, named by the permission\ntier it falls short of, so the update-permissions modal can list them.',
                  }),
                ),
              ).annotate({
                description:
                  "Features the installation can't support because of missing permissions. Null for providers without a permissions model",
              }),
              status: Schema.Literals([
                'active',
                'disabled',
                'pending_deletion',
                'deletion_in_progress',
              ]).annotate({ description: 'Status of the integration' }),
              provider: Schema.Struct({
                key: Schema.String.annotate({
                  description: 'Key of the integration provider, such as github',
                }),
                slug: Schema.String.annotate({
                  description: 'Slug of the integration provider, same as key',
                }),
                name: Schema.String.annotate({
                  description: 'Display name of the integration provider',
                }),
                canAdd: Schema.Boolean.annotate({
                  description: 'Whether the integration can be installed from Sentry',
                }),
                canDisable: Schema.Boolean.annotate({
                  description:
                    'Whether the integration must be uninstalled from the provider instead of in Sentry',
                }),
                features: Schema.Array(Schema.String).annotate({
                  description:
                    'Features the integration provider supports, such as issue-basic or commits',
                }),
                aspects: Schema.Struct({
                  alerts: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        type: Schema.String.annotate({
                          description: 'Style of the alert, such as warning',
                        }),
                        icon: Schema.String.annotate({
                          description: 'Icon shown with the alert, such as icon-warning-sm',
                        }),
                        text: Schema.String.annotate({
                          description: 'Text of the alert, in Markdown',
                        }),
                      }),
                    ).annotate({ description: 'Alerts shown during setup' }),
                  ),
                  configure_integration: Schema.optionalKey(
                    Schema.Struct({
                      title: Schema.String.annotate({
                        description: 'Title of the configuration step',
                      }),
                    }).annotate({ description: 'Configuration step after install' }),
                  ),
                  directEnable: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Whether the integration is enabled without an install flow',
                    }),
                  ),
                  disable_dialog: Schema.optionalKey(
                    Schema.Struct({
                      actionText: Schema.String.annotate({
                        description: "Label of the dialog's confirm button",
                      }),
                      body: Schema.String.annotate({ description: 'Text of the dialog' }),
                    }).annotate({ description: 'Dialog shown before the integration is disabled' }),
                  ),
                  externalInstall: Schema.optionalKey(
                    Schema.Struct({
                      url: Schema.String.annotate({
                        description: 'URL to install the integration from, such as a marketplace',
                      }),
                      buttonText: Schema.String.annotate({
                        description: 'Label of the install button',
                      }),
                      noticeText: Schema.String.annotate({
                        description: 'Notice shown before the user leaves Sentry',
                      }),
                    }).annotate({
                      description:
                        "Where to install the integration when it's installed outside Sentry",
                    }),
                  ),
                  removal_dialog: Schema.optionalKey(
                    Schema.Struct({
                      actionText: Schema.String.annotate({
                        description: "Label of the dialog's confirm button",
                      }),
                      body: Schema.String.annotate({ description: 'Text of the dialog' }),
                    }).annotate({ description: 'Dialog shown before the integration is removed' }),
                  ),
                }).annotate({
                  description:
                    'Extra provider details shown during setup, such as alerts and configuration instructions',
                }),
              }).annotate({ description: 'Integration provider details' }),
            }),
          ).annotate({ description: 'Source code integrations of the organization' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          stat: Schema.optionalKey(
            Schema.Literals(['blacklisted', 'generated', 'received', 'rejected']),
          ),
          since: Schema.optionalKey(Schema.Number),
          until: Schema.optionalKey(Schema.Number),
          resolution: Schema.optionalKey(Schema.Literals(['10s', '1d', '1h'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Array(Schema.Array(Schema.Number.check(Schema.isInt())))),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Union([
            Schema.StructWithRest(
              Schema.Struct({
                type: Schema.Literal('http').annotate({
                  description: 'The source type, always `http`.',
                }),
                url: Schema.String.annotate({ description: 'The base URL of the symbol server.' }),
                username: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The user name for HTTP basic authentication with the symbol server.',
                  }),
                ),
                password: Schema.optionalKey(
                  Schema.Struct({
                    'hidden-secret': Schema.optionalKey(
                      Schema.Literal(true).annotate({
                        description: 'Always `true`. Marks a stored secret whose value is hidden.',
                      }),
                    ),
                  }).annotate({
                    description: 'A secret that is set. Its value is never returned.',
                  }),
                ),
                id: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ description: 'The ID of the source.' }),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The human-readable name of the source.' }),
                ),
                layout: Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literals([
                      'native',
                      'symstore',
                      'symstore_index2',
                      'ssqp',
                      'unified',
                      'debuginfod',
                      'slashsymbols',
                      'nnsymstore',
                    ]).annotate({
                      description: 'The directory layout, for example `native` or `symstore`.',
                    }),
                    casing: Schema.optionalKey(
                      Schema.Literals(['lowercase', 'uppercase', 'default']).annotate({
                        description: 'The casing applied to file paths on the source.',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['type', 'casing'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'The directory layout the source uses to store debug files.',
                  }),
                filters: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      filetypes: Schema.optionalKey(
                        Schema.Array(
                          Schema.Literals([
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
                        ).annotate({
                          description:
                            'The file types requested from the source. Empty means all file types.',
                        }),
                      ),
                      path_patterns: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                        }),
                      ),
                      requires_checksum: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether requests to the source must include a debug checksum.',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['filetypes', 'path_patterns', 'requires_checksum'].includes(key),
                        ),
                      ),
                    )
                    .annotate({
                      description:
                        'Restrictions on which debug files are requested from the source.',
                    }),
                ),
                is_public: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether the source is a public symbol server.',
                  }),
                ),
                has_index: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether the source provides an index of its debug files to Symbolicator.',
                  }),
                ),
                platforms: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'The platforms an organization needs access to before the source is used.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'type',
                    'url',
                    'username',
                    'password',
                    'id',
                    'name',
                    'layout',
                    'filters',
                    'is_public',
                    'has_index',
                    'platforms',
                  ].includes(key),
                ),
              ),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                type: Schema.Literal('s3').annotate({
                  description: 'The source type, always `s3`.',
                }),
                bucket: Schema.String.annotate({ description: 'The name of the S3 bucket.' }),
                region: Schema.String.annotate({ description: 'The AWS region of the S3 bucket.' }),
                access_key: Schema.String.annotate({ description: 'The AWS access key ID.' }),
                secret_key: Schema.Struct({
                  'hidden-secret': Schema.optionalKey(
                    Schema.Literal(true).annotate({
                      description: 'Always `true`. Marks a stored secret whose value is hidden.',
                    }),
                  ),
                }).annotate({ description: 'A secret that is set. Its value is never returned.' }),
                prefix: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path prefix under which debug files are stored in the bucket or container.',
                  }),
                ),
                id: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ description: 'The ID of the source.' }),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The human-readable name of the source.' }),
                ),
                layout: Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literals([
                      'native',
                      'symstore',
                      'symstore_index2',
                      'ssqp',
                      'unified',
                      'debuginfod',
                      'slashsymbols',
                      'nnsymstore',
                    ]).annotate({
                      description: 'The directory layout, for example `native` or `symstore`.',
                    }),
                    casing: Schema.optionalKey(
                      Schema.Literals(['lowercase', 'uppercase', 'default']).annotate({
                        description: 'The casing applied to file paths on the source.',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['type', 'casing'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'The directory layout the source uses to store debug files.',
                  }),
                filters: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      filetypes: Schema.optionalKey(
                        Schema.Array(
                          Schema.Literals([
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
                        ).annotate({
                          description:
                            'The file types requested from the source. Empty means all file types.',
                        }),
                      ),
                      path_patterns: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                        }),
                      ),
                      requires_checksum: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether requests to the source must include a debug checksum.',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['filetypes', 'path_patterns', 'requires_checksum'].includes(key),
                        ),
                      ),
                    )
                    .annotate({
                      description:
                        'Restrictions on which debug files are requested from the source.',
                    }),
                ),
                is_public: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether the source is a public symbol server.',
                  }),
                ),
                has_index: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether the source provides an index of its debug files to Symbolicator.',
                  }),
                ),
                platforms: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'The platforms an organization needs access to before the source is used.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'type',
                    'bucket',
                    'region',
                    'access_key',
                    'secret_key',
                    'prefix',
                    'id',
                    'name',
                    'layout',
                    'filters',
                    'is_public',
                    'has_index',
                    'platforms',
                  ].includes(key),
                ),
              ),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                type: Schema.Literal('gcs').annotate({
                  description: 'The source type, always `gcs`.',
                }),
                bucket: Schema.String.annotate({
                  description: 'The name of the Google Cloud Storage bucket.',
                }),
                client_email: Schema.String.annotate({
                  description: 'The email address of the service account used for authentication.',
                }),
                private_key: Schema.Struct({
                  'hidden-secret': Schema.optionalKey(
                    Schema.Literal(true).annotate({
                      description: 'Always `true`. Marks a stored secret whose value is hidden.',
                    }),
                  ),
                }).annotate({ description: 'A secret that is set. Its value is never returned.' }),
                prefix: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path prefix under which debug files are stored in the bucket or container.',
                  }),
                ),
                id: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ description: 'The ID of the source.' }),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The human-readable name of the source.' }),
                ),
                layout: Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literals([
                      'native',
                      'symstore',
                      'symstore_index2',
                      'ssqp',
                      'unified',
                      'debuginfod',
                      'slashsymbols',
                      'nnsymstore',
                    ]).annotate({
                      description: 'The directory layout, for example `native` or `symstore`.',
                    }),
                    casing: Schema.optionalKey(
                      Schema.Literals(['lowercase', 'uppercase', 'default']).annotate({
                        description: 'The casing applied to file paths on the source.',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['type', 'casing'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'The directory layout the source uses to store debug files.',
                  }),
                filters: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      filetypes: Schema.optionalKey(
                        Schema.Array(
                          Schema.Literals([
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
                        ).annotate({
                          description:
                            'The file types requested from the source. Empty means all file types.',
                        }),
                      ),
                      path_patterns: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                        }),
                      ),
                      requires_checksum: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether requests to the source must include a debug checksum.',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['filetypes', 'path_patterns', 'requires_checksum'].includes(key),
                        ),
                      ),
                    )
                    .annotate({
                      description:
                        'Restrictions on which debug files are requested from the source.',
                    }),
                ),
                is_public: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether the source is a public symbol server.',
                  }),
                ),
                has_index: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether the source provides an index of its debug files to Symbolicator.',
                  }),
                ),
                platforms: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'The platforms an organization needs access to before the source is used.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'type',
                    'bucket',
                    'client_email',
                    'private_key',
                    'prefix',
                    'id',
                    'name',
                    'layout',
                    'filters',
                    'is_public',
                    'has_index',
                    'platforms',
                  ].includes(key),
                ),
              ),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                type: Schema.Literal('azure').annotate({
                  description: 'The source type, always `azure`.',
                }),
                account: Schema.String.check(Schema.isPattern(/^[a-z0-9]{3,24}$/)).annotate({
                  description: 'The name of the Azure storage account.',
                }),
                container: Schema.String.annotate({
                  description: 'The name of the Azure blob container.',
                }),
                tenant_id: Schema.String.annotate({
                  description: 'The Microsoft Entra tenant ID.',
                }),
                client_id: Schema.String.annotate({
                  description: 'The Microsoft Entra application (client) ID.',
                }),
                client_secret: Schema.Struct({
                  'hidden-secret': Schema.optionalKey(
                    Schema.Literal(true).annotate({
                      description: 'Always `true`. Marks a stored secret whose value is hidden.',
                    }),
                  ),
                }).annotate({ description: 'A secret that is set. Its value is never returned.' }),
                prefix: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path prefix under which debug files are stored in the bucket or container.',
                  }),
                ),
                id: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ description: 'The ID of the source.' }),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The human-readable name of the source.' }),
                ),
                layout: Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literals([
                      'native',
                      'symstore',
                      'symstore_index2',
                      'ssqp',
                      'unified',
                      'debuginfod',
                      'slashsymbols',
                      'nnsymstore',
                    ]).annotate({
                      description: 'The directory layout, for example `native` or `symstore`.',
                    }),
                    casing: Schema.optionalKey(
                      Schema.Literals(['lowercase', 'uppercase', 'default']).annotate({
                        description: 'The casing applied to file paths on the source.',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['type', 'casing'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'The directory layout the source uses to store debug files.',
                  }),
                filters: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      filetypes: Schema.optionalKey(
                        Schema.Array(
                          Schema.Literals([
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
                        ).annotate({
                          description:
                            'The file types requested from the source. Empty means all file types.',
                        }),
                      ),
                      path_patterns: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description:
                            'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                        }),
                      ),
                      requires_checksum: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether requests to the source must include a debug checksum.',
                        }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['filetypes', 'path_patterns', 'requires_checksum'].includes(key),
                        ),
                      ),
                    )
                    .annotate({
                      description:
                        'Restrictions on which debug files are requested from the source.',
                    }),
                ),
                is_public: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether the source is a public symbol server.',
                  }),
                ),
                has_index: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether the source provides an index of its debug files to Symbolicator.',
                  }),
                ),
                platforms: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'The platforms an organization needs access to before the source is used.',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'type',
                    'account',
                    'container',
                    'tenant_id',
                    'client_id',
                    'client_secret',
                    'prefix',
                    'id',
                    'name',
                    'layout',
                    'filters',
                    'is_public',
                    'has_index',
                    'platforms',
                  ].includes(key),
                ),
              ),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                type: Schema.Literal('appStoreConnect').annotate({
                  description: 'The source type, always `appStoreConnect`.',
                }),
                id: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ description: 'The ID of the source.' }),
                name: Schema.String.annotate({
                  description: 'The human-readable name of the source.',
                }),
                appconnectIssuer: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length === 36, {
                    expected: 'a string of 36 characters',
                  }),
                ).annotate({ description: 'The issuer ID of the App Store Connect API key.' }),
                appconnectKey: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 2, {
                    expected: 'a string of at least 2 characters',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 20, {
                    expected: 'a string of at most 20 characters',
                  }),
                ).annotate({ description: 'The key ID of the App Store Connect API key.' }),
                appconnectPrivateKey: Schema.String.annotate({
                  description: 'The private key of the App Store Connect API key.',
                }),
                appName: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 512, {
                    expected: 'a string of at most 512 characters',
                  }),
                ).annotate({ description: 'The name of the app in App Store Connect.' }),
                appId: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ description: 'The ID of the app in App Store Connect.' }),
                bundleId: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ).annotate({ description: 'The bundle ID of the app.' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'type',
                    'id',
                    'name',
                    'appconnectIssuer',
                    'appconnectKey',
                    'appconnectPrivateKey',
                    'appName',
                    'appId',
                    'bundleId',
                  ].includes(key),
                ),
              ),
            ),
          ]),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          id: Schema.String,
          type: Schema.Literals(['http', 'gcs', 's3', 'azure']).annotate({
            description:
              'The type of the source.\n\n* `http` - SymbolServer (HTTP)\n* `gcs` - Google Cloud Storage\n* `s3` - Amazon S3\n* `azure` - Azure Blob Storage',
          }),
          name: Schema.String.annotate({ description: 'The human-readable name of the source.' }),
          layout: Schema.optionalKey(
            Schema.Struct({
              type: Schema.Literals([
                'native',
                'symstore',
                'symstore_index2',
                'ssqp',
                'unified',
                'debuginfod',
                'slashsymbols',
                'nnsymstore',
              ]).annotate({
                description:
                  "The source's layout type.\n\n* `native`\n* `symstore`\n* `symstore_index2`\n* `ssqp`\n* `unified`\n* `debuginfod`\n* `slashsymbols`\n* `nnsymstore`",
              }),
              casing: Schema.Literals(['lowercase', 'uppercase', 'default']).annotate({
                description:
                  "The source's casing rules.\n\n* `lowercase`\n* `uppercase`\n* `default`",
              }),
            }).annotate({
              description:
                'Layout settings for the source. This is required for HTTP, GCS, and S3 sources.\n\n**`type`** ***(string)*** - The layout of the folder structure. The options are:\n- `native` - Platform-Specific (SymStore / GDB / LLVM)\n- `symstore` - Microsoft SymStore\n- `symstore_index2` - Microsoft SymStore (with index2.txt)\n- `ssqp` - Microsoft SSQP\n- `unified` - Unified Symbol Server Layout\n- `debuginfod` - debuginfod\n- `nnsymstore` - Nintendo Symbol Store\n\n**`casing`** ***(string)*** - The layout of the folder structure. The options are:\n- `default` - Default (mixed case)\n- `uppercase` - Uppercase\n- `lowercase` - Lowercase\n\n```json\n{\n    "layout": {\n        "type": "native"\n        "casing": "default"\n    }\n}\n```',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Struct({
              filetypes: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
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
                  ]).annotate({
                    description:
                      '* `pe`\n* `pdb`\n* `portablepdb`\n* `mach_debug`\n* `mach_code`\n* `elf_debug`\n* `elf_code`\n* `wasm_debug`\n* `wasm_code`\n* `breakpad`\n* `sourcebundle`\n* `uuidmap`\n* `bcsymbolmap`\n* `il2cpp`\n* `proguard`\n* `dartsymbolmap`',
                  }),
                ).annotate({ description: 'The file types enabled for the source.' }),
              ),
              path_patterns: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The debug and code file paths enabled for the source.',
                }),
              ),
              requires_checksum: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the source requires debug checksums.',
                }),
              ),
            }).annotate({
              description:
                'Filter settings for the source. This is optional for all sources.\n\n**`filetypes`** ***(list)*** - A list of file types that can be found on this source. If this is left empty, all file types will be enabled. The options are:\n- `pe` - Windows executable files\n- `pdb` - Windows debug files\n- `portablepdb` - .NET portable debug files\n- `mach_code` - MacOS executable files\n- `mach_debug` - MacOS debug files\n- `elf_code` - ELF executable files\n- `elf_debug` - ELF debug files\n- `wasm_code` - WASM executable files\n- `wasm_debug` - WASM debug files\n- `breakpad` - Breakpad symbol files\n- `sourcebundle` - Source code bundles\n- `uuidmap` - Apple UUID mapping files\n- `bcsymbolmap` - Apple bitcode symbol maps\n- `il2cpp` - Unity IL2CPP mapping files\n- `proguard` - ProGuard mapping files\n\n**`path_patterns`** ***(list)*** - A list of glob patterns to check against the debug and code file paths of debug files. Only files that match one of these patterns will be requested from the source. If this is left empty, no path-based filtering takes place.\n\n**`requires_checksum`** ***(boolean)*** - Whether this source requires a debug checksum to be sent with each request. Defaults to `false`.\n\n```json\n{\n    "filters": {\n        "filetypes": ["pe", "pdb", "portablepdb"],\n        "path_patterns": ["*ffmpeg*"]\n    }\n}\n```',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: "The source's URL. Optional for HTTP sources, invalid for all others.",
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user name for accessing the source. Optional for HTTP sources, invalid for all others.',
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The password for accessing the source. Optional for HTTP sources, invalid for all others.',
            }),
          ),
          bucket: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources.',
            }),
          ),
          region: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                "The source's [S3 region](https://docs.aws.amazon.com/general/latest/gr/s3.html). Required for S3 sources, invalid for all others.\n\n* `us-east-2` - US East (Ohio)\n* `us-east-1` - US East (N. Virginia)\n* `us-west-1` - US West (N. California)\n* `us-west-2` - US West (Oregon)\n* `ap-east-1` - Asia Pacific (Hong Kong)\n* `ap-south-1` - Asia Pacific (Mumbai)\n* `ap-northeast-2` - Asia Pacific (Seoul)\n* `ap-southeast-1` - Asia Pacific (Singapore)\n* `ap-southeast-2` - Asia Pacific (Sydney)\n* `ap-northeast-1` - Asia Pacific (Tokyo)\n* `ca-central-1` - Canada (Central)\n* `cn-north-1` - China (Beijing)\n* `cn-northwest-1` - China (Ningxia)\n* `eu-central-1` - EU (Frankfurt)\n* `eu-west-1` - EU (Ireland)\n* `eu-west-2` - EU (London)\n* `eu-west-3` - EU (Paris)\n* `eu-north-1` - EU (Stockholm)\n* `sa-east-1` - South America (São Paulo)\n* `us-gov-east-1` - AWS GovCloud (US-East)\n* `us-gov-west-1` - AWS GovCloud (US)",
            }),
          ),
          access_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The [AWS Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
            }),
          ),
          secret_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The [AWS Secret Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
            }),
          ),
          prefix: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The GCS, Azure or [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS, Azure and S3 sources, invalid for HTTP.',
            }),
          ),
          client_email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The GCS email address for authentication. Required for GCS sources, invalid for all others.',
            }),
          ),
          private_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others.',
            }),
          ),
          account: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Azure storage account name. Required for Azure sources, invalid for all others.',
            }),
          ),
          container: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Azure blob container name. Required for Azure sources, invalid for all others.',
            }),
          ),
          tenant_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Microsoft Entra tenant ID. Required for Azure sources, invalid for all others.',
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Microsoft Entra application (client) ID. Required for Azure sources, invalid for all others.',
            }),
          ),
          client_secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Microsoft Entra client secret. Required for Azure sources, invalid for all others.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('http').annotate({
                description: 'The source type, always `http`.',
              }),
              url: Schema.String.annotate({ description: 'The base URL of the symbol server.' }),
              username: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The user name for HTTP basic authentication with the symbol server.',
                }),
              ),
              password: Schema.optionalKey(
                Schema.Struct({
                  'hidden-secret': Schema.optionalKey(
                    Schema.Literal(true).annotate({
                      description: 'Always `true`. Marks a stored secret whose value is hidden.',
                    }),
                  ),
                }).annotate({ description: 'A secret that is set. Its value is never returned.' }),
              ),
              id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ description: 'The ID of the source.' }),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The human-readable name of the source.' }),
              ),
              layout: Schema.StructWithRest(
                Schema.Struct({
                  type: Schema.Literals([
                    'native',
                    'symstore',
                    'symstore_index2',
                    'ssqp',
                    'unified',
                    'debuginfod',
                    'slashsymbols',
                    'nnsymstore',
                  ]).annotate({
                    description: 'The directory layout, for example `native` or `symstore`.',
                  }),
                  casing: Schema.optionalKey(
                    Schema.Literals(['lowercase', 'uppercase', 'default']).annotate({
                      description: 'The casing applied to file paths on the source.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['type', 'casing'].includes(key)),
                  ),
                )
                .annotate({
                  description: 'The directory layout the source uses to store debug files.',
                }),
              filters: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    filetypes: Schema.optionalKey(
                      Schema.Array(
                        Schema.Literals([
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
                      ).annotate({
                        description:
                          'The file types requested from the source. Empty means all file types.',
                      }),
                    ),
                    path_patterns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                      }),
                    ),
                    requires_checksum: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Whether requests to the source must include a debug checksum.',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['filetypes', 'path_patterns', 'requires_checksum'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'Restrictions on which debug files are requested from the source.',
                  }),
              ),
              is_public: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the source is a public symbol server.',
                }),
              ),
              has_index: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the source provides an index of its debug files to Symbolicator.',
                }),
              ),
              platforms: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'The platforms an organization needs access to before the source is used.',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'type',
                  'url',
                  'username',
                  'password',
                  'id',
                  'name',
                  'layout',
                  'filters',
                  'is_public',
                  'has_index',
                  'platforms',
                ].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('s3').annotate({ description: 'The source type, always `s3`.' }),
              bucket: Schema.String.annotate({ description: 'The name of the S3 bucket.' }),
              region: Schema.String.annotate({ description: 'The AWS region of the S3 bucket.' }),
              access_key: Schema.String.annotate({ description: 'The AWS access key ID.' }),
              secret_key: Schema.Struct({
                'hidden-secret': Schema.optionalKey(
                  Schema.Literal(true).annotate({
                    description: 'Always `true`. Marks a stored secret whose value is hidden.',
                  }),
                ),
              }).annotate({ description: 'A secret that is set. Its value is never returned.' }),
              prefix: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The path prefix under which debug files are stored in the bucket or container.',
                }),
              ),
              id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ description: 'The ID of the source.' }),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The human-readable name of the source.' }),
              ),
              layout: Schema.StructWithRest(
                Schema.Struct({
                  type: Schema.Literals([
                    'native',
                    'symstore',
                    'symstore_index2',
                    'ssqp',
                    'unified',
                    'debuginfod',
                    'slashsymbols',
                    'nnsymstore',
                  ]).annotate({
                    description: 'The directory layout, for example `native` or `symstore`.',
                  }),
                  casing: Schema.optionalKey(
                    Schema.Literals(['lowercase', 'uppercase', 'default']).annotate({
                      description: 'The casing applied to file paths on the source.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['type', 'casing'].includes(key)),
                  ),
                )
                .annotate({
                  description: 'The directory layout the source uses to store debug files.',
                }),
              filters: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    filetypes: Schema.optionalKey(
                      Schema.Array(
                        Schema.Literals([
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
                      ).annotate({
                        description:
                          'The file types requested from the source. Empty means all file types.',
                      }),
                    ),
                    path_patterns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                      }),
                    ),
                    requires_checksum: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Whether requests to the source must include a debug checksum.',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['filetypes', 'path_patterns', 'requires_checksum'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'Restrictions on which debug files are requested from the source.',
                  }),
              ),
              is_public: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the source is a public symbol server.',
                }),
              ),
              has_index: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the source provides an index of its debug files to Symbolicator.',
                }),
              ),
              platforms: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'The platforms an organization needs access to before the source is used.',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'type',
                  'bucket',
                  'region',
                  'access_key',
                  'secret_key',
                  'prefix',
                  'id',
                  'name',
                  'layout',
                  'filters',
                  'is_public',
                  'has_index',
                  'platforms',
                ].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('gcs').annotate({
                description: 'The source type, always `gcs`.',
              }),
              bucket: Schema.String.annotate({
                description: 'The name of the Google Cloud Storage bucket.',
              }),
              client_email: Schema.String.annotate({
                description: 'The email address of the service account used for authentication.',
              }),
              private_key: Schema.Struct({
                'hidden-secret': Schema.optionalKey(
                  Schema.Literal(true).annotate({
                    description: 'Always `true`. Marks a stored secret whose value is hidden.',
                  }),
                ),
              }).annotate({ description: 'A secret that is set. Its value is never returned.' }),
              prefix: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The path prefix under which debug files are stored in the bucket or container.',
                }),
              ),
              id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ description: 'The ID of the source.' }),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The human-readable name of the source.' }),
              ),
              layout: Schema.StructWithRest(
                Schema.Struct({
                  type: Schema.Literals([
                    'native',
                    'symstore',
                    'symstore_index2',
                    'ssqp',
                    'unified',
                    'debuginfod',
                    'slashsymbols',
                    'nnsymstore',
                  ]).annotate({
                    description: 'The directory layout, for example `native` or `symstore`.',
                  }),
                  casing: Schema.optionalKey(
                    Schema.Literals(['lowercase', 'uppercase', 'default']).annotate({
                      description: 'The casing applied to file paths on the source.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['type', 'casing'].includes(key)),
                  ),
                )
                .annotate({
                  description: 'The directory layout the source uses to store debug files.',
                }),
              filters: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    filetypes: Schema.optionalKey(
                      Schema.Array(
                        Schema.Literals([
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
                      ).annotate({
                        description:
                          'The file types requested from the source. Empty means all file types.',
                      }),
                    ),
                    path_patterns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                      }),
                    ),
                    requires_checksum: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Whether requests to the source must include a debug checksum.',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['filetypes', 'path_patterns', 'requires_checksum'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'Restrictions on which debug files are requested from the source.',
                  }),
              ),
              is_public: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the source is a public symbol server.',
                }),
              ),
              has_index: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the source provides an index of its debug files to Symbolicator.',
                }),
              ),
              platforms: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'The platforms an organization needs access to before the source is used.',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'type',
                  'bucket',
                  'client_email',
                  'private_key',
                  'prefix',
                  'id',
                  'name',
                  'layout',
                  'filters',
                  'is_public',
                  'has_index',
                  'platforms',
                ].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('azure').annotate({
                description: 'The source type, always `azure`.',
              }),
              account: Schema.String.check(Schema.isPattern(/^[a-z0-9]{3,24}$/)).annotate({
                description: 'The name of the Azure storage account.',
              }),
              container: Schema.String.annotate({
                description: 'The name of the Azure blob container.',
              }),
              tenant_id: Schema.String.annotate({ description: 'The Microsoft Entra tenant ID.' }),
              client_id: Schema.String.annotate({
                description: 'The Microsoft Entra application (client) ID.',
              }),
              client_secret: Schema.Struct({
                'hidden-secret': Schema.optionalKey(
                  Schema.Literal(true).annotate({
                    description: 'Always `true`. Marks a stored secret whose value is hidden.',
                  }),
                ),
              }).annotate({ description: 'A secret that is set. Its value is never returned.' }),
              prefix: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The path prefix under which debug files are stored in the bucket or container.',
                }),
              ),
              id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ description: 'The ID of the source.' }),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The human-readable name of the source.' }),
              ),
              layout: Schema.StructWithRest(
                Schema.Struct({
                  type: Schema.Literals([
                    'native',
                    'symstore',
                    'symstore_index2',
                    'ssqp',
                    'unified',
                    'debuginfod',
                    'slashsymbols',
                    'nnsymstore',
                  ]).annotate({
                    description: 'The directory layout, for example `native` or `symstore`.',
                  }),
                  casing: Schema.optionalKey(
                    Schema.Literals(['lowercase', 'uppercase', 'default']).annotate({
                      description: 'The casing applied to file paths on the source.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['type', 'casing'].includes(key)),
                  ),
                )
                .annotate({
                  description: 'The directory layout the source uses to store debug files.',
                }),
              filters: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    filetypes: Schema.optionalKey(
                      Schema.Array(
                        Schema.Literals([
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
                      ).annotate({
                        description:
                          'The file types requested from the source. Empty means all file types.',
                      }),
                    ),
                    path_patterns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                      }),
                    ),
                    requires_checksum: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Whether requests to the source must include a debug checksum.',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['filetypes', 'path_patterns', 'requires_checksum'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'Restrictions on which debug files are requested from the source.',
                  }),
              ),
              is_public: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the source is a public symbol server.',
                }),
              ),
              has_index: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the source provides an index of its debug files to Symbolicator.',
                }),
              ),
              platforms: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'The platforms an organization needs access to before the source is used.',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'type',
                  'account',
                  'container',
                  'tenant_id',
                  'client_id',
                  'client_secret',
                  'prefix',
                  'id',
                  'name',
                  'layout',
                  'filters',
                  'is_public',
                  'has_index',
                  'platforms',
                ].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('appStoreConnect').annotate({
                description: 'The source type, always `appStoreConnect`.',
              }),
              id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ description: 'The ID of the source.' }),
              name: Schema.String.annotate({
                description: 'The human-readable name of the source.',
              }),
              appconnectIssuer: Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 36, {
                  expected: 'a string of 36 characters',
                }),
              ).annotate({ description: 'The issuer ID of the App Store Connect API key.' }),
              appconnectKey: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 2, {
                  expected: 'a string of at least 2 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 20, {
                  expected: 'a string of at most 20 characters',
                }),
              ).annotate({ description: 'The key ID of the App Store Connect API key.' }),
              appconnectPrivateKey: Schema.String.annotate({
                description: 'The private key of the App Store Connect API key.',
              }),
              appName: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 512, {
                  expected: 'a string of at most 512 characters',
                }),
              ).annotate({ description: 'The name of the app in App Store Connect.' }),
              appId: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ description: 'The ID of the app in App Store Connect.' }),
              bundleId: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ description: 'The bundle ID of the app.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'type',
                  'id',
                  'name',
                  'appconnectIssuer',
                  'appconnectKey',
                  'appconnectPrivateKey',
                  'appName',
                  'appId',
                  'bundleId',
                ].includes(key),
              ),
            ),
          ),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          type: Schema.Literals(['http', 'gcs', 's3', 'azure']).annotate({
            description:
              'The type of the source.\n\n* `http` - SymbolServer (HTTP)\n* `gcs` - Google Cloud Storage\n* `s3` - Amazon S3\n* `azure` - Azure Blob Storage',
          }),
          name: Schema.String.annotate({ description: 'The human-readable name of the source.' }),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The internal ID of the source. Must be distinct from all other source IDs and cannot start with '`sentry:`'. If this is not provided, a new UUID will be generated.",
            }),
          ),
          layout: Schema.optionalKey(
            Schema.Struct({
              type: Schema.Literals([
                'native',
                'symstore',
                'symstore_index2',
                'ssqp',
                'unified',
                'debuginfod',
                'slashsymbols',
                'nnsymstore',
              ]).annotate({
                description:
                  "The source's layout type.\n\n* `native`\n* `symstore`\n* `symstore_index2`\n* `ssqp`\n* `unified`\n* `debuginfod`\n* `slashsymbols`\n* `nnsymstore`",
              }),
              casing: Schema.Literals(['lowercase', 'uppercase', 'default']).annotate({
                description:
                  "The source's casing rules.\n\n* `lowercase`\n* `uppercase`\n* `default`",
              }),
            }).annotate({
              description:
                'Layout settings for the source. This is required for HTTP, GCS, and S3 sources.\n\n**`type`** ***(string)*** - The layout of the folder structure. The options are:\n- `native` - Platform-Specific (SymStore / GDB / LLVM)\n- `symstore` - Microsoft SymStore\n- `symstore_index2` - Microsoft SymStore (with index2.txt)\n- `ssqp` - Microsoft SSQP\n- `unified` - Unified Symbol Server Layout\n- `debuginfod` - debuginfod\n- `nnsymstore` - Nintendo Symbol Store\n\n**`casing`** ***(string)*** - The layout of the folder structure. The options are:\n- `default` - Default (mixed case)\n- `uppercase` - Uppercase\n- `lowercase` - Lowercase\n\n```json\n{\n    "layout": {\n        "type": "native"\n        "casing": "default"\n    }\n}\n```',
            }),
          ),
          filters: Schema.optionalKey(
            Schema.Struct({
              filetypes: Schema.optionalKey(
                Schema.Array(
                  Schema.Literals([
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
                  ]).annotate({
                    description:
                      '* `pe`\n* `pdb`\n* `portablepdb`\n* `mach_debug`\n* `mach_code`\n* `elf_debug`\n* `elf_code`\n* `wasm_debug`\n* `wasm_code`\n* `breakpad`\n* `sourcebundle`\n* `uuidmap`\n* `bcsymbolmap`\n* `il2cpp`\n* `proguard`\n* `dartsymbolmap`',
                  }),
                ).annotate({ description: 'The file types enabled for the source.' }),
              ),
              path_patterns: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'The debug and code file paths enabled for the source.',
                }),
              ),
              requires_checksum: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the source requires debug checksums.',
                }),
              ),
            }).annotate({
              description:
                'Filter settings for the source. This is optional for all sources.\n\n**`filetypes`** ***(list)*** - A list of file types that can be found on this source. If this is left empty, all file types will be enabled. The options are:\n- `pe` - Windows executable files\n- `pdb` - Windows debug files\n- `portablepdb` - .NET portable debug files\n- `mach_code` - MacOS executable files\n- `mach_debug` - MacOS debug files\n- `elf_code` - ELF executable files\n- `elf_debug` - ELF debug files\n- `wasm_code` - WASM executable files\n- `wasm_debug` - WASM debug files\n- `breakpad` - Breakpad symbol files\n- `sourcebundle` - Source code bundles\n- `uuidmap` - Apple UUID mapping files\n- `bcsymbolmap` - Apple bitcode symbol maps\n- `il2cpp` - Unity IL2CPP mapping files\n- `proguard` - ProGuard mapping files\n\n**`path_patterns`** ***(list)*** - A list of glob patterns to check against the debug and code file paths of debug files. Only files that match one of these patterns will be requested from the source. If this is left empty, no path-based filtering takes place.\n\n**`requires_checksum`** ***(boolean)*** - Whether this source requires a debug checksum to be sent with each request. Defaults to `false`.\n\n```json\n{\n    "filters": {\n        "filetypes": ["pe", "pdb", "portablepdb"],\n        "path_patterns": ["*ffmpeg*"]\n    }\n}\n```',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: "The source's URL. Optional for HTTP sources, invalid for all others.",
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user name for accessing the source. Optional for HTTP sources, invalid for all others.',
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The password for accessing the source. Optional for HTTP sources, invalid for all others.',
            }),
          ),
          bucket: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources.',
            }),
          ),
          region: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({
              description:
                "The source's [S3 region](https://docs.aws.amazon.com/general/latest/gr/s3.html). Required for S3 sources, invalid for all others.\n\n* `us-east-2` - US East (Ohio)\n* `us-east-1` - US East (N. Virginia)\n* `us-west-1` - US West (N. California)\n* `us-west-2` - US West (Oregon)\n* `ap-east-1` - Asia Pacific (Hong Kong)\n* `ap-south-1` - Asia Pacific (Mumbai)\n* `ap-northeast-2` - Asia Pacific (Seoul)\n* `ap-southeast-1` - Asia Pacific (Singapore)\n* `ap-southeast-2` - Asia Pacific (Sydney)\n* `ap-northeast-1` - Asia Pacific (Tokyo)\n* `ca-central-1` - Canada (Central)\n* `cn-north-1` - China (Beijing)\n* `cn-northwest-1` - China (Ningxia)\n* `eu-central-1` - EU (Frankfurt)\n* `eu-west-1` - EU (Ireland)\n* `eu-west-2` - EU (London)\n* `eu-west-3` - EU (Paris)\n* `eu-north-1` - EU (Stockholm)\n* `sa-east-1` - South America (São Paulo)\n* `us-gov-east-1` - AWS GovCloud (US-East)\n* `us-gov-west-1` - AWS GovCloud (US)",
            }),
          ),
          access_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The [AWS Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
            }),
          ),
          secret_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The [AWS Secret Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
            }),
          ),
          prefix: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The GCS, Azure or [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS, Azure and S3 sources, invalid for HTTP.',
            }),
          ),
          client_email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The GCS email address for authentication. Required for GCS sources, invalid for all others.',
            }),
          ),
          private_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others.',
            }),
          ),
          account: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Azure storage account name. Required for Azure sources, invalid for all others.',
            }),
          ),
          container: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Azure blob container name. Required for Azure sources, invalid for all others.',
            }),
          ),
          tenant_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Microsoft Entra tenant ID. Required for Azure sources, invalid for all others.',
            }),
          ),
          client_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Microsoft Entra application (client) ID. Required for Azure sources, invalid for all others.',
            }),
          ),
          client_secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Microsoft Entra client secret. Required for Azure sources, invalid for all others.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('http').annotate({
                description: 'The source type, always `http`.',
              }),
              url: Schema.String.annotate({ description: 'The base URL of the symbol server.' }),
              username: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The user name for HTTP basic authentication with the symbol server.',
                }),
              ),
              password: Schema.optionalKey(
                Schema.Struct({
                  'hidden-secret': Schema.optionalKey(
                    Schema.Literal(true).annotate({
                      description: 'Always `true`. Marks a stored secret whose value is hidden.',
                    }),
                  ),
                }).annotate({ description: 'A secret that is set. Its value is never returned.' }),
              ),
              id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ description: 'The ID of the source.' }),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The human-readable name of the source.' }),
              ),
              layout: Schema.StructWithRest(
                Schema.Struct({
                  type: Schema.Literals([
                    'native',
                    'symstore',
                    'symstore_index2',
                    'ssqp',
                    'unified',
                    'debuginfod',
                    'slashsymbols',
                    'nnsymstore',
                  ]).annotate({
                    description: 'The directory layout, for example `native` or `symstore`.',
                  }),
                  casing: Schema.optionalKey(
                    Schema.Literals(['lowercase', 'uppercase', 'default']).annotate({
                      description: 'The casing applied to file paths on the source.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['type', 'casing'].includes(key)),
                  ),
                )
                .annotate({
                  description: 'The directory layout the source uses to store debug files.',
                }),
              filters: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    filetypes: Schema.optionalKey(
                      Schema.Array(
                        Schema.Literals([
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
                      ).annotate({
                        description:
                          'The file types requested from the source. Empty means all file types.',
                      }),
                    ),
                    path_patterns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                      }),
                    ),
                    requires_checksum: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Whether requests to the source must include a debug checksum.',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['filetypes', 'path_patterns', 'requires_checksum'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'Restrictions on which debug files are requested from the source.',
                  }),
              ),
              is_public: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the source is a public symbol server.',
                }),
              ),
              has_index: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the source provides an index of its debug files to Symbolicator.',
                }),
              ),
              platforms: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'The platforms an organization needs access to before the source is used.',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'type',
                  'url',
                  'username',
                  'password',
                  'id',
                  'name',
                  'layout',
                  'filters',
                  'is_public',
                  'has_index',
                  'platforms',
                ].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('s3').annotate({ description: 'The source type, always `s3`.' }),
              bucket: Schema.String.annotate({ description: 'The name of the S3 bucket.' }),
              region: Schema.String.annotate({ description: 'The AWS region of the S3 bucket.' }),
              access_key: Schema.String.annotate({ description: 'The AWS access key ID.' }),
              secret_key: Schema.Struct({
                'hidden-secret': Schema.optionalKey(
                  Schema.Literal(true).annotate({
                    description: 'Always `true`. Marks a stored secret whose value is hidden.',
                  }),
                ),
              }).annotate({ description: 'A secret that is set. Its value is never returned.' }),
              prefix: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The path prefix under which debug files are stored in the bucket or container.',
                }),
              ),
              id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ description: 'The ID of the source.' }),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The human-readable name of the source.' }),
              ),
              layout: Schema.StructWithRest(
                Schema.Struct({
                  type: Schema.Literals([
                    'native',
                    'symstore',
                    'symstore_index2',
                    'ssqp',
                    'unified',
                    'debuginfod',
                    'slashsymbols',
                    'nnsymstore',
                  ]).annotate({
                    description: 'The directory layout, for example `native` or `symstore`.',
                  }),
                  casing: Schema.optionalKey(
                    Schema.Literals(['lowercase', 'uppercase', 'default']).annotate({
                      description: 'The casing applied to file paths on the source.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['type', 'casing'].includes(key)),
                  ),
                )
                .annotate({
                  description: 'The directory layout the source uses to store debug files.',
                }),
              filters: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    filetypes: Schema.optionalKey(
                      Schema.Array(
                        Schema.Literals([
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
                      ).annotate({
                        description:
                          'The file types requested from the source. Empty means all file types.',
                      }),
                    ),
                    path_patterns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                      }),
                    ),
                    requires_checksum: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Whether requests to the source must include a debug checksum.',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['filetypes', 'path_patterns', 'requires_checksum'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'Restrictions on which debug files are requested from the source.',
                  }),
              ),
              is_public: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the source is a public symbol server.',
                }),
              ),
              has_index: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the source provides an index of its debug files to Symbolicator.',
                }),
              ),
              platforms: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'The platforms an organization needs access to before the source is used.',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'type',
                  'bucket',
                  'region',
                  'access_key',
                  'secret_key',
                  'prefix',
                  'id',
                  'name',
                  'layout',
                  'filters',
                  'is_public',
                  'has_index',
                  'platforms',
                ].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('gcs').annotate({
                description: 'The source type, always `gcs`.',
              }),
              bucket: Schema.String.annotate({
                description: 'The name of the Google Cloud Storage bucket.',
              }),
              client_email: Schema.String.annotate({
                description: 'The email address of the service account used for authentication.',
              }),
              private_key: Schema.Struct({
                'hidden-secret': Schema.optionalKey(
                  Schema.Literal(true).annotate({
                    description: 'Always `true`. Marks a stored secret whose value is hidden.',
                  }),
                ),
              }).annotate({ description: 'A secret that is set. Its value is never returned.' }),
              prefix: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The path prefix under which debug files are stored in the bucket or container.',
                }),
              ),
              id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ description: 'The ID of the source.' }),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The human-readable name of the source.' }),
              ),
              layout: Schema.StructWithRest(
                Schema.Struct({
                  type: Schema.Literals([
                    'native',
                    'symstore',
                    'symstore_index2',
                    'ssqp',
                    'unified',
                    'debuginfod',
                    'slashsymbols',
                    'nnsymstore',
                  ]).annotate({
                    description: 'The directory layout, for example `native` or `symstore`.',
                  }),
                  casing: Schema.optionalKey(
                    Schema.Literals(['lowercase', 'uppercase', 'default']).annotate({
                      description: 'The casing applied to file paths on the source.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['type', 'casing'].includes(key)),
                  ),
                )
                .annotate({
                  description: 'The directory layout the source uses to store debug files.',
                }),
              filters: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    filetypes: Schema.optionalKey(
                      Schema.Array(
                        Schema.Literals([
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
                      ).annotate({
                        description:
                          'The file types requested from the source. Empty means all file types.',
                      }),
                    ),
                    path_patterns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                      }),
                    ),
                    requires_checksum: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Whether requests to the source must include a debug checksum.',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['filetypes', 'path_patterns', 'requires_checksum'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'Restrictions on which debug files are requested from the source.',
                  }),
              ),
              is_public: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the source is a public symbol server.',
                }),
              ),
              has_index: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the source provides an index of its debug files to Symbolicator.',
                }),
              ),
              platforms: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'The platforms an organization needs access to before the source is used.',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'type',
                  'bucket',
                  'client_email',
                  'private_key',
                  'prefix',
                  'id',
                  'name',
                  'layout',
                  'filters',
                  'is_public',
                  'has_index',
                  'platforms',
                ].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('azure').annotate({
                description: 'The source type, always `azure`.',
              }),
              account: Schema.String.check(Schema.isPattern(/^[a-z0-9]{3,24}$/)).annotate({
                description: 'The name of the Azure storage account.',
              }),
              container: Schema.String.annotate({
                description: 'The name of the Azure blob container.',
              }),
              tenant_id: Schema.String.annotate({ description: 'The Microsoft Entra tenant ID.' }),
              client_id: Schema.String.annotate({
                description: 'The Microsoft Entra application (client) ID.',
              }),
              client_secret: Schema.Struct({
                'hidden-secret': Schema.optionalKey(
                  Schema.Literal(true).annotate({
                    description: 'Always `true`. Marks a stored secret whose value is hidden.',
                  }),
                ),
              }).annotate({ description: 'A secret that is set. Its value is never returned.' }),
              prefix: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The path prefix under which debug files are stored in the bucket or container.',
                }),
              ),
              id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ description: 'The ID of the source.' }),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The human-readable name of the source.' }),
              ),
              layout: Schema.StructWithRest(
                Schema.Struct({
                  type: Schema.Literals([
                    'native',
                    'symstore',
                    'symstore_index2',
                    'ssqp',
                    'unified',
                    'debuginfod',
                    'slashsymbols',
                    'nnsymstore',
                  ]).annotate({
                    description: 'The directory layout, for example `native` or `symstore`.',
                  }),
                  casing: Schema.optionalKey(
                    Schema.Literals(['lowercase', 'uppercase', 'default']).annotate({
                      description: 'The casing applied to file paths on the source.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['type', 'casing'].includes(key)),
                  ),
                )
                .annotate({
                  description: 'The directory layout the source uses to store debug files.',
                }),
              filters: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    filetypes: Schema.optionalKey(
                      Schema.Array(
                        Schema.Literals([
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
                      ).annotate({
                        description:
                          'The file types requested from the source. Empty means all file types.',
                      }),
                    ),
                    path_patterns: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description:
                          'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                      }),
                    ),
                    requires_checksum: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Whether requests to the source must include a debug checksum.',
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['filetypes', 'path_patterns', 'requires_checksum'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'Restrictions on which debug files are requested from the source.',
                  }),
              ),
              is_public: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the source is a public symbol server.',
                }),
              ),
              has_index: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the source provides an index of its debug files to Symbolicator.',
                }),
              ),
              platforms: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'The platforms an organization needs access to before the source is used.',
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'type',
                  'account',
                  'container',
                  'tenant_id',
                  'client_id',
                  'client_secret',
                  'prefix',
                  'id',
                  'name',
                  'layout',
                  'filters',
                  'is_public',
                  'has_index',
                  'platforms',
                ].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('appStoreConnect').annotate({
                description: 'The source type, always `appStoreConnect`.',
              }),
              id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ description: 'The ID of the source.' }),
              name: Schema.String.annotate({
                description: 'The human-readable name of the source.',
              }),
              appconnectIssuer: Schema.String.check(
                Schema.makeFilter((input) => [...input].length === 36, {
                  expected: 'a string of 36 characters',
                }),
              ).annotate({ description: 'The issuer ID of the App Store Connect API key.' }),
              appconnectKey: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 2, {
                  expected: 'a string of at least 2 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 20, {
                  expected: 'a string of at most 20 characters',
                }),
              ).annotate({ description: 'The key ID of the App Store Connect API key.' }),
              appconnectPrivateKey: Schema.String.annotate({
                description: 'The private key of the App Store Connect API key.',
              }),
              appName: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 512, {
                  expected: 'a string of at most 512 characters',
                }),
              ).annotate({ description: 'The name of the app in App Store Connect.' }),
              appId: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ description: 'The ID of the app in App Store Connect.' }),
              bundleId: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ).annotate({ description: 'The bundle ID of the app.' }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'type',
                  'id',
                  'name',
                  'appconnectIssuer',
                  'appconnectKey',
                  'appconnectPrivateKey',
                  'appName',
                  'appId',
                  'bundleId',
                ].includes(key),
              ),
            ),
          ),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
              description: 'Team ID',
            }),
            slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
              description: 'Team slug, unique within the organization',
            }),
            name: Schema.String.annotate({ description: 'Display name of the team' }),
            dateCreated: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'When the team was created (ISO 8601)' }),
            isMember: Schema.Boolean.annotate({
              description: 'Whether the requesting user is a member of the team',
            }),
            teamRole: Schema.NullOr(Schema.String).annotate({
              description: "The requesting user's role in the team",
            }),
            flags: Schema.Record(Schema.String, Schema.Boolean).annotate({
              description:
                'Team flags. idp:provisioned is true when the team is managed by an identity provider through SCIM',
            }),
            access: Schema.Array(Schema.String).annotate({
              description:
                'Scopes the requesting user has on the team through their team role. Empty if the user has no access',
            }),
            hasAccess: Schema.Boolean.annotate({
              description:
                'Whether the requesting user can access the team, as a member, through open membership or through an organization role with access to all teams',
            }),
            isPending: Schema.Boolean.annotate({
              description: 'Whether the requesting user has a pending request to join the team',
            }),
            memberCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of members in the team',
            }),
            avatar: Schema.Struct({
              avatarType: Schema.optionalKey(
                Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate({
                  description: 'Avatar type',
                }),
              ),
              avatarUuid: Schema.optionalKey(
                Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/))).annotate({
                  description: 'ID of the uploaded avatar image, or null',
                }),
              ),
              avatarUrl: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'URL of the avatar image, or null if none is set',
                }),
              ),
            }).annotate({ description: 'Team avatar' }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          team_id_or_slug: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stats: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.Array(Schema.Number.check(Schema.isInt()))),
              Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
            ]).annotate({
              description:
                'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
            }),
          ),
          transactionStats: Schema.optionalKey(
            Schema.Array(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
              description:
                'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
            }),
          ),
          sessionStats: Schema.optionalKey(
            Schema.Struct({
              currentCrashFreeRate: Schema.NullOr(Schema.Number).annotate({
                description:
                  "Crash-free rate in the current period, as a percentage. Null when there's no session data",
              }),
              previousCrashFreeRate: Schema.NullOr(Schema.Number).annotate({
                description:
                  "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
              }),
              hasHealthData: Schema.Boolean.annotate({
                description: 'Whether the project has release health (session) data',
              }),
            }).annotate({
              description:
                'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
            }),
          ),
          id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
            description: 'ID of the project',
          }),
          slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
            description: 'Slug of the project',
          }),
          name: Schema.String.annotate({ description: 'Name of the project' }),
          platform: Schema.NullOr(Schema.String).annotate({
            description: 'Platform of the project',
          }),
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the project was created (ISO 8601)' }),
          isBookmarked: Schema.Boolean.annotate({
            description: 'Whether the requesting user bookmarked the project',
          }),
          isMember: Schema.Boolean.annotate({
            description:
              'Whether the requesting user is a member of a team with access to the project',
          }),
          features: Schema.Array(Schema.String).annotate({
            description: 'Features enabled for the project',
          }),
          firstEvent: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({ description: 'When the project received its first event (ISO 8601)' }),
          firstTransactionEvent: Schema.Boolean.annotate({
            description: 'Whether the project has sent transactions',
          }),
          access: Schema.Array(Schema.String).annotate({
            description:
              'Scopes the requesting user has on the project through team membership and organization role',
          }),
          hasAccess: Schema.Boolean.annotate({
            description: 'Whether the requesting user has access to the project',
          }),
          hasFeedbacks: Schema.Boolean.annotate({
            description: 'Whether the project has sent user feedback',
          }),
          hasFlags: Schema.Boolean.annotate({
            description: 'Whether the project has sent feature flags',
          }),
          hasMinifiedStackTrace: Schema.Boolean.annotate({
            description: 'Whether the project has sent an event with a minified stack trace',
          }),
          hasMonitors: Schema.Boolean.annotate({
            description: 'Whether the project has cron monitors',
          }),
          hasNewFeedbacks: Schema.Boolean.annotate({
            description: 'Whether the project has sent user feedback from the user feedback widget',
          }),
          hasProfiles: Schema.Boolean.annotate({
            description: 'Whether the project has sent profiles',
          }),
          hasReplays: Schema.Boolean.annotate({
            description: 'Whether the project has sent replays',
          }),
          hasSessions: Schema.Boolean.annotate({
            description: 'Whether the project has sent sessions',
          }),
          hasInsightsHttp: Schema.Boolean.annotate({
            description: 'Whether the project has sent HTTP request spans used by Insights',
          }),
          hasInsightsDb: Schema.Boolean.annotate({
            description: 'Whether the project has sent database spans used by Insights',
          }),
          hasInsightsAssets: Schema.Boolean.annotate({
            description: 'Whether the project has sent asset spans used by Insights',
          }),
          hasInsightsAppStart: Schema.Boolean.annotate({
            description: 'Whether the project has sent app start spans used by Insights',
          }),
          hasInsightsScreenLoad: Schema.Boolean.annotate({
            description: 'Whether the project has sent screen load spans used by Insights',
          }),
          hasInsightsVitals: Schema.Boolean.annotate({
            description: 'Whether the project has sent web vitals spans used by Insights',
          }),
          hasInsightsCaches: Schema.Boolean.annotate({
            description: 'Whether the project has sent cache spans used by Insights',
          }),
          hasInsightsQueues: Schema.Boolean.annotate({
            description: 'Whether the project has sent queue spans used by Insights',
          }),
          hasInsightsAgentMonitoring: Schema.Boolean.annotate({
            description: 'Whether the project has sent AI agent spans used by Insights',
          }),
          hasInsightsMCP: Schema.Boolean.annotate({
            description: 'Whether the project has sent MCP spans used by Insights',
          }),
          hasLogs: Schema.Boolean.annotate({
            description: 'Whether the project has sent logs. Always true outside sentry.io',
          }),
          hasTraceMetrics: Schema.Boolean.annotate({
            description:
              'Whether the project has sent trace metrics. Always true outside sentry.io',
          }),
          isInternal: Schema.Boolean.annotate({
            description: "Whether this is the Sentry install's own internal project",
          }),
          isPublic: Schema.Boolean.annotate({ description: 'Whether the project is public' }),
          avatar: Schema.Struct({
            avatarType: Schema.optionalKey(
              Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate({
                description: 'Avatar type',
              }),
            ),
            avatarUuid: Schema.optionalKey(
              Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/))).annotate({
                description: 'ID of the uploaded avatar image, or null',
              }),
            ),
            avatarUrl: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'URL of the avatar image, or null if none is set',
              }),
            ),
          }).annotate({ description: 'Avatar of the project. Always a letter avatar' }),
          color: Schema.String.annotate({
            description:
              'Hex color code for the project, derived from its slug unless set explicitly',
          }),
          status: Schema.String.annotate({
            description: 'Status of the project: active, deleted, or unknown',
          }),
          team: Schema.optionalKey(
            Schema.Struct({
              id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                description: 'ID of the team',
              }),
              name: Schema.String.annotate({ description: 'Name of the team' }),
              slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
                description: 'Slug of the team',
              }),
            }).annotate({
              description: 'First team with access to the project; use teams instead',
            }),
          ),
          teams: Schema.Array(
            Schema.Struct({
              id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                description: 'ID of the team',
              }),
              name: Schema.String.annotate({ description: 'Name of the team' }),
              slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
                description: 'Slug of the team',
              }),
            }),
          ).annotate({ description: 'Teams with access to the project' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          team_id_or_slug: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stats: Schema.optionalKey(
            Schema.Union([
              Schema.Array(Schema.Array(Schema.Number.check(Schema.isInt()))),
              Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())),
            ]).annotate({
              description:
                'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
            }),
          ),
          transactionStats: Schema.optionalKey(
            Schema.Array(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
              description:
                'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
            }),
          ),
          sessionStats: Schema.optionalKey(
            Schema.Struct({
              currentCrashFreeRate: Schema.NullOr(Schema.Number).annotate({
                description:
                  "Crash-free rate in the current period, as a percentage. Null when there's no session data",
              }),
              previousCrashFreeRate: Schema.NullOr(Schema.Number).annotate({
                description:
                  "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
              }),
              hasHealthData: Schema.Boolean.annotate({
                description: 'Whether the project has release health (session) data',
              }),
            }).annotate({
              description:
                'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
            }),
          ),
          id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
            description: 'ID of the project',
          }),
          slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
            description: 'Slug of the project',
          }),
          name: Schema.String.annotate({ description: 'Name of the project' }),
          platform: Schema.NullOr(Schema.String).annotate({
            description: 'Platform of the project',
          }),
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the project was created (ISO 8601)' }),
          isBookmarked: Schema.Boolean.annotate({
            description: 'Whether the requesting user bookmarked the project',
          }),
          isMember: Schema.Boolean.annotate({
            description:
              'Whether the requesting user is a member of a team with access to the project',
          }),
          features: Schema.Array(Schema.String).annotate({
            description: 'Features enabled for the project',
          }),
          firstEvent: Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({ description: 'When the project received its first event (ISO 8601)' }),
          firstTransactionEvent: Schema.Boolean.annotate({
            description: 'Whether the project has sent transactions',
          }),
          access: Schema.Array(Schema.String).annotate({
            description:
              'Scopes the requesting user has on the project through team membership and organization role',
          }),
          hasAccess: Schema.Boolean.annotate({
            description: 'Whether the requesting user has access to the project',
          }),
          hasFeedbacks: Schema.Boolean.annotate({
            description: 'Whether the project has sent user feedback',
          }),
          hasFlags: Schema.Boolean.annotate({
            description: 'Whether the project has sent feature flags',
          }),
          hasMinifiedStackTrace: Schema.Boolean.annotate({
            description: 'Whether the project has sent an event with a minified stack trace',
          }),
          hasMonitors: Schema.Boolean.annotate({
            description: 'Whether the project has cron monitors',
          }),
          hasNewFeedbacks: Schema.Boolean.annotate({
            description: 'Whether the project has sent user feedback from the user feedback widget',
          }),
          hasProfiles: Schema.Boolean.annotate({
            description: 'Whether the project has sent profiles',
          }),
          hasReplays: Schema.Boolean.annotate({
            description: 'Whether the project has sent replays',
          }),
          hasSessions: Schema.Boolean.annotate({
            description: 'Whether the project has sent sessions',
          }),
          hasInsightsHttp: Schema.Boolean.annotate({
            description: 'Whether the project has sent HTTP request spans used by Insights',
          }),
          hasInsightsDb: Schema.Boolean.annotate({
            description: 'Whether the project has sent database spans used by Insights',
          }),
          hasInsightsAssets: Schema.Boolean.annotate({
            description: 'Whether the project has sent asset spans used by Insights',
          }),
          hasInsightsAppStart: Schema.Boolean.annotate({
            description: 'Whether the project has sent app start spans used by Insights',
          }),
          hasInsightsScreenLoad: Schema.Boolean.annotate({
            description: 'Whether the project has sent screen load spans used by Insights',
          }),
          hasInsightsVitals: Schema.Boolean.annotate({
            description: 'Whether the project has sent web vitals spans used by Insights',
          }),
          hasInsightsCaches: Schema.Boolean.annotate({
            description: 'Whether the project has sent cache spans used by Insights',
          }),
          hasInsightsQueues: Schema.Boolean.annotate({
            description: 'Whether the project has sent queue spans used by Insights',
          }),
          hasInsightsAgentMonitoring: Schema.Boolean.annotate({
            description: 'Whether the project has sent AI agent spans used by Insights',
          }),
          hasInsightsMCP: Schema.Boolean.annotate({
            description: 'Whether the project has sent MCP spans used by Insights',
          }),
          hasLogs: Schema.Boolean.annotate({
            description: 'Whether the project has sent logs. Always true outside sentry.io',
          }),
          hasTraceMetrics: Schema.Boolean.annotate({
            description:
              'Whether the project has sent trace metrics. Always true outside sentry.io',
          }),
          isInternal: Schema.Boolean.annotate({
            description: "Whether this is the Sentry install's own internal project",
          }),
          isPublic: Schema.Boolean.annotate({ description: 'Whether the project is public' }),
          avatar: Schema.Struct({
            avatarType: Schema.optionalKey(
              Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate({
                description: 'Avatar type',
              }),
            ),
            avatarUuid: Schema.optionalKey(
              Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/))).annotate({
                description: 'ID of the uploaded avatar image, or null',
              }),
            ),
            avatarUrl: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'URL of the avatar image, or null if none is set',
              }),
            ),
          }).annotate({ description: 'Avatar of the project. Always a letter avatar' }),
          color: Schema.String.annotate({
            description:
              'Hex color code for the project, derived from its slug unless set explicitly',
          }),
          status: Schema.String.annotate({
            description: 'Status of the project: active, deleted, or unknown',
          }),
          team: Schema.optionalKey(
            Schema.Struct({
              id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                description: 'ID of the team',
              }),
              name: Schema.String.annotate({ description: 'Name of the team' }),
              slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
                description: 'Slug of the team',
              }),
            }).annotate({
              description: 'First team with access to the project; use teams instead',
            }),
          ),
          teams: Schema.Array(
            Schema.Struct({
              id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                description: 'ID of the team',
              }),
              name: Schema.String.annotate({ description: 'Name of the team' }),
              slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
                description: 'Slug of the team',
              }),
            }),
          ).annotate({ description: 'Teams with access to the project' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugTraceItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          item_id: Schema.String,
          trace_id: Schema.String,
          item_type: Schema.Literals([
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
          routing_hint: Schema.optionalKey(Schema.String),
          timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          statsPeriod: Schema.optionalKey(Schema.String),
          start: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.annotate({
            description: 'The ID of the item. For a span, this is the 16-character span ID',
          }),
          timestamp: Schema.String.annotate({
            description: 'When the item happened, as an RFC 3339 UTC timestamp ending in `Z`',
          }),
          attributes: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description:
                  'The public name of the attribute, such as `severity`. A custom number or boolean attribute is named `tags[<name>,number]` or `tags[<name>,boolean]`',
              }),
              rawName: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name the attribute is stored under' }),
              ),
              type: Schema.Union([
                Schema.Literals(['str', 'int', 'float', 'bool']),
                Schema.Literal('array'),
              ]).annotate({
                description:
                  'The type of the attribute value: `str`, `int`, `float`, `bool` or `array`',
              }),
              value: Schema.Union([
                Schema.Number,
                Schema.Boolean,
                Schema.String,
                Schema.Array(Schema.Union([Schema.Number, Schema.Boolean, Schema.String])),
              ]).annotate({
                description:
                  'The attribute value. An `int` value is a string, so 64-bit integers keep their precision. An `array` value is a list of values of one type',
              }),
            }),
          ).annotate({
            description: 'The attributes of the item, sorted by type and then by name',
          }),
          meta: Schema.Record(
            Schema.String,
            Schema.Union([
              Schema.NullOr(Schema.Unknown),
              Schema.Array(Schema.Unknown),
              Schema.String,
              Schema.Number,
              Schema.Boolean,
            ]).annotate({ description: 'Any JSON value' }),
          ).annotate({
            description:
              'Processing metadata, keyed by attribute name, for attributes that were changed during ingestion, such as a value that was trimmed for length',
          }),
          links: Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                itemId: Schema.String.annotate({ description: 'The ID of the linked span' }),
                traceId: Schema.String.annotate({
                  description: 'The ID of the trace the linked span belongs to',
                }),
                sampled: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Whether the linked span was sampled' }),
                ),
                attributes: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      name: Schema.String.annotate({
                        description: 'The name of the link attribute, such as `sentry.link.type`',
                      }),
                      value: Schema.Union([
                        Schema.String,
                        Schema.Number.check(Schema.isInt()),
                        Schema.Number,
                        Schema.Boolean,
                      ]).annotate({ description: 'The link attribute value' }),
                      type: Schema.Literals(['str', 'int', 'float', 'bool']).annotate({
                        description: 'The type of the link attribute value',
                      }),
                    }),
                  ).annotate({
                    description:
                      "The attributes of the link. Attributes with values that aren't a string, number or boolean are left out",
                  }),
                ),
              }),
            ),
          ).annotate({ description: 'The span links of the item, or null if it has none' }),
          event: Schema.optionalKey(
            Schema.Struct({
              contexts: Schema.optionalKey(
                Schema.Union([
                  Schema.NullOr(Schema.Unknown),
                  Schema.Array(Schema.Unknown),
                  Schema.String,
                  Schema.Number,
                  Schema.Boolean,
                ]).annotate({ description: 'The contexts of the event the item came from' }),
              ),
              extra: Schema.optionalKey(
                Schema.Union([
                  Schema.NullOr(Schema.Unknown),
                  Schema.Array(Schema.Unknown),
                  Schema.String,
                  Schema.Number,
                  Schema.Boolean,
                ]).annotate({ description: 'The extra data of the event the item came from' }),
              ),
              breadcrumbs: Schema.optionalKey(
                Schema.Union([
                  Schema.NullOr(Schema.Unknown),
                  Schema.Array(Schema.Unknown),
                  Schema.String,
                  Schema.Number,
                  Schema.Boolean,
                ]).annotate({
                  description:
                    'The breadcrumbs of the event the item came from. Breadcrumb timestamps are ISO 8601 strings',
                }),
              ),
            }).annotate({
              description:
                'Fields of the event the item came from that are stored with it. Only present when at least one of them is',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.String.annotate({ description: 'ID of the feedback' }),
            eventID: Schema.String.annotate({
              description: 'ID of the event the feedback is attached to',
            }),
            name: Schema.NullOr(Schema.String).annotate({
              description:
                "Name of the user who submitted the feedback. Falls back to the feedback's email address, then to the event user's name",
            }),
            email: Schema.NullOr(Schema.String).annotate({
              description:
                "Email address of the user who submitted the feedback. Falls back to the event user's email address",
            }),
            comments: Schema.String.annotate({ description: 'Comments the user submitted' }),
            dateCreated: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When the feedback was submitted (ISO 8601)' }),
            user: Schema.NullOr(
              Schema.Struct({
                id: Schema.String.annotate({
                  description: 'ID of the user, as sent with the event',
                }),
                username: Schema.NullOr(Schema.String).annotate({
                  description: 'Username sent with the event',
                }),
                email: Schema.NullOr(Schema.String).annotate({
                  description: 'Email address sent with the event',
                }),
                name: Schema.NullOr(Schema.String).annotate({
                  description:
                    'Display name of the user: the name, email address or username sent with the event, whichever is set first',
                }),
                ipAddress: Schema.NullOr(Schema.String).annotate({
                  description: 'IP address sent with the event',
                }),
                avatarUrl: Schema.NullOr(Schema.String).annotate({
                  description: "Gravatar URL for the user's email address",
                }),
              }),
            ).annotate({
              description:
                "User recorded on the feedback's event. Null when the event isn't found or has no user",
            }),
            event: Schema.Struct({
              id: Schema.String.annotate({
                description: 'ID of the event the feedback is attached to',
              }),
              eventID: Schema.String.annotate({
                description: 'ID of the event the feedback is attached to',
              }),
            }).annotate({ description: 'Event the feedback is attached to' }),
            issue: Schema.NullOr(
              Schema.Struct({
                isUnhandled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether the issue includes unhandled events',
                  }),
                ),
                count: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Total number of events in the issue' }),
                ),
                userCount: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of users affected by the issue',
                  }),
                ),
                firstSeen: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({ description: 'When the issue was first seen (ISO 8601)' }),
                ),
                lastSeen: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({ description: 'When the issue was last seen (ISO 8601)' }),
                ),
                derivedData: Schema.optionalKey(
                  Schema.Struct({
                    blocker: Schema.String.annotate({
                      description:
                        'Action that blocks progress on the issue: none, approve_root_cause, approve_plan, approve_code_changes or merge_pr',
                    }),
                    progress: Schema.String.annotate({
                      description:
                        'How far the issue is toward resolution: identified, assigned, diagnosed, fix_proposed or fix_applied',
                    }),
                    status: Schema.String.annotate({
                      description: 'Status of the issue from its action log: open or closed',
                    }),
                    viewCount: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Number of times the issue was viewed',
                    }),
                    hasOpenFixPr: Schema.Boolean.annotate({
                      description: 'Whether an open pull request is linked to the issue',
                    }),
                    isAssigned: Schema.Boolean.annotate({
                      description: 'Whether the issue has an assignee',
                    }),
                    hasRootCause: Schema.Boolean.annotate({
                      description: 'Whether a root cause was found for the issue',
                    }),
                    lastCompletedAutofixStep: Schema.String.annotate({
                      description:
                        'Furthest Autofix step completed: none, root_cause, solution, code_changes, pr_created or pr_iteration',
                    }),
                    lastProgressedAt: Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ).annotate({
                      description: "When the issue's progress last advanced (ISO 8601)",
                    }),
                    impact: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.Struct({
                          score: Schema.NullOr(Schema.Number).annotate({
                            description:
                              "Estimated per-occurrence impact on the end user's capability from 0 to 100",
                          }),
                          level: Schema.NullOr(
                            Schema.Literals(['super_low', 'low', 'moderate', 'high', 'super_high']),
                          ).annotate({
                            description: 'Impact level derived from the assessment score',
                          }),
                          description: Schema.String.annotate({
                            description:
                              'Human-readable description of the capability affected by the issue',
                          }),
                          citations: Schema.Array(
                            Schema.Struct({
                              reference: Schema.String.annotate({
                                description:
                                  'Stable identifier for the evidence supporting this claim',
                              }),
                              claim: Schema.String.annotate({
                                description:
                                  'Concise explanation of what the cited evidence establishes',
                              }),
                              source: Schema.String.annotate({
                                description:
                                  'The category of evidence cited, such as an event, trace, replay, or log',
                              }),
                            }),
                          ).annotate({
                            description: 'Evidence-backed claims supporting the impact assessment',
                          }),
                          sourceEventId: Schema.String.annotate({
                            description:
                              'ID of the issue event used to generate the impact assessment',
                          }),
                        }),
                      ).annotate({
                        description:
                          "The issue's impact assessment, or null when no assessment is available",
                      }),
                    ),
                  }).annotate({
                    description:
                      'Additional data derived for the issue. Only included when requested with expand',
                  }),
                ),
                id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                  description: 'ID of the issue',
                }),
                shareId: Schema.NullOr(Schema.String).annotate({
                  description:
                    "ID used in the issue's public share URL. Null when the issue isn't shared",
                }),
                shortId: Schema.NullOr(Schema.String).annotate({
                  description: 'Short ID of the issue, such as PROJECT-1A',
                }),
                title: Schema.String.annotate({ description: 'Title of the issue' }),
                culprit: Schema.NullOr(Schema.String).annotate({
                  description: 'Function or module where the issue occurs',
                }),
                permalink: Schema.String.check(
                  Schema.makeFilter((input) => URL.canParse(input)),
                ).annotate({ description: 'URL of the issue in Sentry' }),
                logger: Schema.NullOr(Schema.String).annotate({
                  description: "Logger of the issue's events",
                }),
                level: Schema.Literals([
                  'sample',
                  'debug',
                  'info',
                  'warning',
                  'error',
                  'fatal',
                  'unknown',
                ]).annotate({ description: 'Severity level of the issue' }),
                status: Schema.Literals([
                  'resolved',
                  'ignored',
                  'pending_deletion',
                  'pending_merge',
                  'reprocessing',
                  'unresolved',
                ]).annotate({ description: 'Issue status' }),
                statusDetails: Schema.Struct({
                  ignoreCount: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description:
                        'Number of additional events after which the issue stops being ignored',
                    }),
                  ),
                  ignoreUntil: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ).annotate({ description: 'When the issue stops being ignored (ISO 8601)' }),
                  ),
                  ignoreUserCount: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description:
                        'Number of additional affected users after which the issue stops being ignored',
                    }),
                  ),
                  ignoreUserWindow: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'Time window in minutes for ignoreUserCount',
                    }),
                  ),
                  ignoreWindow: Schema.optionalKey(
                    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'Time window in minutes for ignoreCount',
                    }),
                  ),
                  actor: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Struct({
                        identities: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              id: Schema.String.annotate({ description: 'SSO identity ID' }),
                              name: Schema.String.annotate({
                                description: "User's identifier at the auth provider",
                              }),
                              organization: Schema.Struct({
                                slug: Schema.String.annotate({ description: 'Organization slug' }),
                                name: Schema.String.annotate({ description: 'Organization name' }),
                              }).annotate({
                                description: 'Organization the auth provider belongs to',
                              }),
                              provider: Schema.Struct({
                                id: Schema.String.annotate({
                                  description: 'Auth provider key, such as google or saml2',
                                }),
                                name: Schema.String.annotate({
                                  description: 'Display name of the auth provider',
                                }),
                              }).annotate({ description: 'Auth provider of the identity' }),
                              dateVerified: Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({
                                description:
                                  'When the identity was last verified by signing in through the auth provider',
                              }),
                              dateSynced: Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({
                                description:
                                  'When the identity was last synced from the auth provider',
                              }),
                            }),
                          ).annotate({
                            description:
                              'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                          }),
                        ),
                        avatar: Schema.optionalKey(
                          Schema.Struct({
                            avatarType: Schema.optionalKey(
                              Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate({
                                description: 'Avatar type',
                              }),
                            ),
                            avatarUuid: Schema.optionalKey(
                              Schema.NullOr(
                                Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
                              ).annotate({
                                description: 'ID of the uploaded avatar image, or null',
                              }),
                            ),
                            avatarUrl: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description: 'URL of the avatar image, or null if none is set',
                              }),
                            ),
                          }).annotate({ description: 'User avatar' }),
                        ),
                        authenticators: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              id: Schema.String.annotate({ description: 'Authenticator ID' }),
                              type: Schema.String.annotate({
                                description:
                                  'Authenticator type, such as totp, sms, u2f or recovery',
                              }),
                              name: Schema.String.annotate({
                                description: 'Display name of the authenticator type',
                              }),
                              dateCreated: Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ).annotate({ description: 'When the authenticator was added' }),
                              dateUsed: Schema.NullOr(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                              ).annotate({
                                description: 'When the authenticator was last used, or null',
                              }),
                            }),
                          ).annotate({
                            description:
                              'Two-factor authenticators of the user, without backup methods such as recovery codes',
                          }),
                        ),
                        canReset2fa: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                          }),
                        ),
                        id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                          description: 'User ID',
                        }),
                        name: Schema.String.annotate({
                          description:
                            "Display name: the user's name, or their email or username if no name is set",
                        }),
                        username: Schema.String.annotate({ description: 'Username' }),
                        email: Schema.String.annotate({ description: 'Primary email address' }),
                        avatarUrl: Schema.String.annotate({
                          description: 'Gravatar URL for the primary email address',
                        }),
                        isActive: Schema.Boolean.annotate({
                          description: 'Whether the account is active',
                        }),
                        isSuspended: Schema.Boolean.annotate({
                          description:
                            "Whether the account is suspended. Suspended users can't sign in",
                        }),
                        hasPasswordAuth: Schema.Boolean.annotate({
                          description: 'Whether the user has a password set',
                        }),
                        isManaged: Schema.Boolean.annotate({
                          description:
                            'Whether the account is managed, which stops the user from changing their username, password and similar details',
                        }),
                        dateJoined: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'When the account was created' }),
                        lastLogin: Schema.NullOr(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ).annotate({ description: 'When the user last signed in, or null' }),
                        has2fa: Schema.Boolean.annotate({
                          description: 'Whether the user has two-factor authentication enabled',
                        }),
                        lastActive: Schema.NullOr(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ).annotate({ description: 'When the user was last active, or null' }),
                        isSuperuser: Schema.Boolean.annotate({
                          description: 'Whether the user is a superuser',
                        }),
                        isStaff: Schema.Boolean.annotate({
                          description: 'Whether the user has staff status',
                        }),
                        experiments: Schema.Record(Schema.String, Schema.String).annotate({
                          description: 'Deprecated. Always an empty object',
                        }),
                        emails: Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({ description: 'Email ID' }),
                            email: Schema.String.annotate({ description: 'Email address' }),
                            is_verified: Schema.Boolean.annotate({
                              description: 'Whether the email address is verified',
                            }),
                          }),
                        ).annotate({
                          description:
                            'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                        }),
                      }),
                    ).annotate({ description: 'User who ignored or resolved the issue' }),
                  ),
                  inNextRelease: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Whether the issue is resolved in the next release',
                    }),
                  ),
                  inRelease: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Version of the release the issue is resolved in',
                    }),
                  ),
                  inCommit: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Commit the issue is resolved in' }),
                  ),
                  pendingEvents: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Number of events still waiting to be reprocessed',
                    }),
                  ),
                  info: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Struct({
                        dateCreated: Schema.String.annotate({
                          description: 'When reprocessing started (ISO 8601)',
                        }),
                        syncCount: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of events in the issue when reprocessing started',
                        }),
                        totalEvents: Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Number of events to reprocess, at most the requested maximum',
                        }),
                      }),
                    ).annotate({ description: 'Reprocessing progress details' }),
                  ),
                }).annotate({
                  description:
                    "Details of the issue's status, such as when an ignore expires or which release resolves it",
                }),
                substatus: Schema.NullOr(
                  Schema.Literals([
                    'archived_until_escalating',
                    'archived_until_condition_met',
                    'archived_forever',
                    'escalating',
                    'ongoing',
                    'regressed',
                    'new',
                  ]),
                ).annotate({
                  description: 'Substatus of the issue, such as ongoing, regressed or escalating',
                }),
                isPublic: Schema.Boolean.annotate({
                  description: 'Whether the issue is shared publicly',
                }),
                platform: Schema.NullOr(Schema.String).annotate({
                  description: "Platform of the issue's events",
                }),
                priority: Schema.NullOr(Schema.Literals(['low', 'medium', 'high'])).annotate({
                  description: 'Priority of the issue: high, medium or low',
                }),
                priorityLockedAt: Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({
                  description:
                    'When the priority was last set manually, which stops automatic priority updates (ISO 8601)',
                }),
                seerFixabilityScore: Schema.NullOr(Schema.Number).annotate({
                  description: "Seer's score for how likely the issue is to be fixable",
                }),
                seerAutofixLastTriggered: Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({
                  description: 'When Seer Autofix was last triggered for the issue (ISO 8601)',
                }),
                seerExplorerAutofixLastTriggered: Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({
                  description:
                    'When the Seer explorer agent last completed an Autofix step for the issue (ISO 8601)',
                }),
                project: Schema.Struct({
                  id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                    description: 'ID of the project',
                  }),
                  name: Schema.String.annotate({ description: 'Name of the project' }),
                  slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
                    description: 'Slug of the project',
                  }),
                  platform: Schema.NullOr(Schema.String).annotate({
                    description: 'Platform of the project',
                  }),
                }).annotate({ description: 'Project the issue belongs to' }),
                type: Schema.Literals([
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
                ]).annotate({ description: 'Event type of the issue, such as error or default' }),
                issueType: Schema.String.annotate({
                  description: 'Issue type, such as error or performance_n_plus_one_db_queries',
                }),
                issueCategory: Schema.String.annotate({
                  description: 'Issue category, such as error or performance',
                }),
                metadata: Schema.Struct({
                  title: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Title of default and issue platform events',
                    }),
                  ),
                  value: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Exception value, or the subtitle of an issue',
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Exception type of error events' }),
                  ),
                  synthetic: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
                    }),
                  ),
                  filename: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'File of the frame where the error happened',
                    }),
                  ),
                  function: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Function of the frame where the error happened',
                    }),
                  ),
                  message: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Message of default, security and feedback events',
                    }),
                  ),
                  uri: Schema.optionalKey(
                    Schema.String.annotate({ description: 'URI that a CSP report blocked' }),
                  ),
                  directive: Schema.optionalKey(
                    Schema.String.annotate({ description: 'CSP directive that was violated' }),
                  ),
                  origin: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Host name of HPKP, Expect-CT and Expect-Staple reports',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Name of the person who sent user feedback',
                    }),
                  ),
                  contact_email: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Email of the person who sent user feedback',
                    }),
                  ),
                  source: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Where user feedback came from, such as a widget',
                    }),
                  ),
                  in_app_frame_mix: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Whether the stacktrace has in-app frames, system frames or both',
                    }),
                  ),
                  stripped_crash: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether a crash report was dropped because the issue already stores the most allowed',
                    }),
                  ),
                  sdk: Schema.optionalKey(
                    Schema.Struct({
                      name: Schema.String.annotate({ description: 'Name of the SDK, or unknown' }),
                      name_normalized: Schema.String.annotate({
                        description: 'Name of the SDK, normalized for grouping',
                      }),
                    }).annotate({ description: "SDK of the issue's first event" }),
                  ),
                  severity: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: "Severity score of the issue's first event",
                    }),
                  ),
                  severity_reason: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Why the severity score is what it is' }),
                  ),
                  initial_priority: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Priority the issue was created with',
                    }),
                  ),
                }).annotate({ description: 'Issue metadata' }),
                numComments: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of comments on the issue',
                }),
                assignedTo: Schema.NullOr(
                  Schema.Struct({
                    type: Schema.Literals(['user', 'team']).annotate({
                      description: 'Whether the actor is a user or a team',
                    }),
                    id: Schema.String.annotate({ description: 'ID of the user or team' }),
                    name: Schema.String.annotate({
                      description: 'Display name of the user, or slug of the team',
                    }),
                    email: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Email address of the user. Only set for users',
                      }),
                    ),
                  }),
                ).annotate({ description: 'User or team the issue is assigned to' }),
                isBookmarked: Schema.Boolean.annotate({
                  description: 'Whether the requesting user bookmarked the issue',
                }),
                isSubscribed: Schema.Boolean.annotate({
                  description: 'Whether the requesting user is subscribed to the issue',
                }),
                subscriptionDetails: Schema.NullOr(
                  Schema.Struct({
                    disabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Whether the requesting user turned off notifications for the issue',
                      }),
                    ),
                    reason: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Why the requesting user is subscribed: commented, assigned, bookmarked, changed_status, mentioned or unknown',
                      }),
                    ),
                  }),
                ).annotate({ description: 'Why the requesting user is subscribed to the issue' }),
                hasSeen: Schema.Boolean.annotate({
                  description:
                    'Whether the requesting user has seen the issue since it last occurred',
                }),
                annotations: Schema.Array(
                  Schema.Struct({
                    displayName: Schema.String.annotate({
                      description: 'Display name of the linked external issue',
                    }),
                    url: Schema.String.annotate({
                      description: 'URL of the linked external issue',
                    }),
                  }),
                ).annotate({ description: 'External issues linked to the issue' }),
              }),
            ).annotate({
              description:
                "Issue the feedback's event belongs to. Null when the feedback isn't linked to an issue",
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: "User's name." }),
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            Schema.makeFilter((input) => [...input].length <= 75, {
              expected: 'a string of at most 75 characters',
            }),
          ).annotate({ description: "User's email address." }),
          comments: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 4096, {
              expected: 'a string of at most 4096 characters',
            }),
          ).annotate({ description: 'Comments supplied by user.' }),
          event_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ).annotate({
            description:
              'The event ID. This can be retrieved from the [beforeSend callback](https://docs.sentry.io/platforms/javascript/configuration/filtering/#using-beforesend).',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'ID of the feedback' }),
          eventID: Schema.String.annotate({
            description: 'ID of the event the feedback is attached to',
          }),
          name: Schema.NullOr(Schema.String).annotate({
            description:
              "Name of the user who submitted the feedback. Falls back to the feedback's email address, then to the event user's name",
          }),
          email: Schema.NullOr(Schema.String).annotate({
            description:
              "Email address of the user who submitted the feedback. Falls back to the event user's email address",
          }),
          comments: Schema.String.annotate({ description: 'Comments the user submitted' }),
          dateCreated: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'When the feedback was submitted (ISO 8601)' }),
          user: Schema.NullOr(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'ID of the user, as sent with the event' }),
              username: Schema.NullOr(Schema.String).annotate({
                description: 'Username sent with the event',
              }),
              email: Schema.NullOr(Schema.String).annotate({
                description: 'Email address sent with the event',
              }),
              name: Schema.NullOr(Schema.String).annotate({
                description:
                  'Display name of the user: the name, email address or username sent with the event, whichever is set first',
              }),
              ipAddress: Schema.NullOr(Schema.String).annotate({
                description: 'IP address sent with the event',
              }),
              avatarUrl: Schema.NullOr(Schema.String).annotate({
                description: "Gravatar URL for the user's email address",
              }),
            }),
          ).annotate({
            description:
              "User recorded on the feedback's event. Null when the event isn't found or has no user",
          }),
          event: Schema.Struct({
            id: Schema.String.annotate({
              description: 'ID of the event the feedback is attached to',
            }),
            eventID: Schema.String.annotate({
              description: 'ID of the event the feedback is attached to',
            }),
          }).annotate({ description: 'Event the feedback is attached to' }),
          issue: Schema.NullOr(
            Schema.Struct({
              isUnhandled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the issue includes unhandled events',
                }),
              ),
              count: Schema.optionalKey(
                Schema.String.annotate({ description: 'Total number of events in the issue' }),
              ),
              userCount: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of users affected by the issue',
                }),
              ),
              firstSeen: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({ description: 'When the issue was first seen (ISO 8601)' }),
              ),
              lastSeen: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({ description: 'When the issue was last seen (ISO 8601)' }),
              ),
              derivedData: Schema.optionalKey(
                Schema.Struct({
                  blocker: Schema.String.annotate({
                    description:
                      'Action that blocks progress on the issue: none, approve_root_cause, approve_plan, approve_code_changes or merge_pr',
                  }),
                  progress: Schema.String.annotate({
                    description:
                      'How far the issue is toward resolution: identified, assigned, diagnosed, fix_proposed or fix_applied',
                  }),
                  status: Schema.String.annotate({
                    description: 'Status of the issue from its action log: open or closed',
                  }),
                  viewCount: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of times the issue was viewed',
                  }),
                  hasOpenFixPr: Schema.Boolean.annotate({
                    description: 'Whether an open pull request is linked to the issue',
                  }),
                  isAssigned: Schema.Boolean.annotate({
                    description: 'Whether the issue has an assignee',
                  }),
                  hasRootCause: Schema.Boolean.annotate({
                    description: 'Whether a root cause was found for the issue',
                  }),
                  lastCompletedAutofixStep: Schema.String.annotate({
                    description:
                      'Furthest Autofix step completed: none, root_cause, solution, code_changes, pr_created or pr_iteration',
                  }),
                  lastProgressedAt: Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({ description: "When the issue's progress last advanced (ISO 8601)" }),
                  impact: Schema.optionalKey(
                    Schema.NullOr(
                      Schema.Struct({
                        score: Schema.NullOr(Schema.Number).annotate({
                          description:
                            "Estimated per-occurrence impact on the end user's capability from 0 to 100",
                        }),
                        level: Schema.NullOr(
                          Schema.Literals(['super_low', 'low', 'moderate', 'high', 'super_high']),
                        ).annotate({
                          description: 'Impact level derived from the assessment score',
                        }),
                        description: Schema.String.annotate({
                          description:
                            'Human-readable description of the capability affected by the issue',
                        }),
                        citations: Schema.Array(
                          Schema.Struct({
                            reference: Schema.String.annotate({
                              description:
                                'Stable identifier for the evidence supporting this claim',
                            }),
                            claim: Schema.String.annotate({
                              description:
                                'Concise explanation of what the cited evidence establishes',
                            }),
                            source: Schema.String.annotate({
                              description:
                                'The category of evidence cited, such as an event, trace, replay, or log',
                            }),
                          }),
                        ).annotate({
                          description: 'Evidence-backed claims supporting the impact assessment',
                        }),
                        sourceEventId: Schema.String.annotate({
                          description:
                            'ID of the issue event used to generate the impact assessment',
                        }),
                      }),
                    ).annotate({
                      description:
                        "The issue's impact assessment, or null when no assessment is available",
                    }),
                  ),
                }).annotate({
                  description:
                    'Additional data derived for the issue. Only included when requested with expand',
                }),
              ),
              id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                description: 'ID of the issue',
              }),
              shareId: Schema.NullOr(Schema.String).annotate({
                description:
                  "ID used in the issue's public share URL. Null when the issue isn't shared",
              }),
              shortId: Schema.NullOr(Schema.String).annotate({
                description: 'Short ID of the issue, such as PROJECT-1A',
              }),
              title: Schema.String.annotate({ description: 'Title of the issue' }),
              culprit: Schema.NullOr(Schema.String).annotate({
                description: 'Function or module where the issue occurs',
              }),
              permalink: Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
              ).annotate({ description: 'URL of the issue in Sentry' }),
              logger: Schema.NullOr(Schema.String).annotate({
                description: "Logger of the issue's events",
              }),
              level: Schema.Literals([
                'sample',
                'debug',
                'info',
                'warning',
                'error',
                'fatal',
                'unknown',
              ]).annotate({ description: 'Severity level of the issue' }),
              status: Schema.Literals([
                'resolved',
                'ignored',
                'pending_deletion',
                'pending_merge',
                'reprocessing',
                'unresolved',
              ]).annotate({ description: 'Issue status' }),
              statusDetails: Schema.Struct({
                ignoreCount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description:
                      'Number of additional events after which the issue stops being ignored',
                  }),
                ),
                ignoreUntil: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({ description: 'When the issue stops being ignored (ISO 8601)' }),
                ),
                ignoreUserCount: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description:
                      'Number of additional affected users after which the issue stops being ignored',
                  }),
                ),
                ignoreUserWindow: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description: 'Time window in minutes for ignoreUserCount',
                  }),
                ),
                ignoreWindow: Schema.optionalKey(
                  Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description: 'Time window in minutes for ignoreCount',
                  }),
                ),
                actor: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      identities: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({ description: 'SSO identity ID' }),
                            name: Schema.String.annotate({
                              description: "User's identifier at the auth provider",
                            }),
                            organization: Schema.Struct({
                              slug: Schema.String.annotate({ description: 'Organization slug' }),
                              name: Schema.String.annotate({ description: 'Organization name' }),
                            }).annotate({
                              description: 'Organization the auth provider belongs to',
                            }),
                            provider: Schema.Struct({
                              id: Schema.String.annotate({
                                description: 'Auth provider key, such as google or saml2',
                              }),
                              name: Schema.String.annotate({
                                description: 'Display name of the auth provider',
                              }),
                            }).annotate({ description: 'Auth provider of the identity' }),
                            dateVerified: Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'When the identity was last verified by signing in through the auth provider',
                            }),
                            dateSynced: Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'When the identity was last synced from the auth provider',
                            }),
                          }),
                        ).annotate({
                          description:
                            'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                        }),
                      ),
                      avatar: Schema.optionalKey(
                        Schema.Struct({
                          avatarType: Schema.optionalKey(
                            Schema.Literals(['letter_avatar', 'upload', 'gravatar']).annotate({
                              description: 'Avatar type',
                            }),
                          ),
                          avatarUuid: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/)),
                            ).annotate({ description: 'ID of the uploaded avatar image, or null' }),
                          ),
                          avatarUrl: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'URL of the avatar image, or null if none is set',
                            }),
                          ),
                        }).annotate({ description: 'User avatar' }),
                      ),
                      authenticators: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({ description: 'Authenticator ID' }),
                            type: Schema.String.annotate({
                              description: 'Authenticator type, such as totp, sms, u2f or recovery',
                            }),
                            name: Schema.String.annotate({
                              description: 'Display name of the authenticator type',
                            }),
                            dateCreated: Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({ description: 'When the authenticator was added' }),
                            dateUsed: Schema.NullOr(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ).annotate({
                              description: 'When the authenticator was last used, or null',
                            }),
                          }),
                        ).annotate({
                          description:
                            'Two-factor authenticators of the user, without backup methods such as recovery codes',
                        }),
                      ),
                      canReset2fa: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                        }),
                      ),
                      id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                        description: 'User ID',
                      }),
                      name: Schema.String.annotate({
                        description:
                          "Display name: the user's name, or their email or username if no name is set",
                      }),
                      username: Schema.String.annotate({ description: 'Username' }),
                      email: Schema.String.annotate({ description: 'Primary email address' }),
                      avatarUrl: Schema.String.annotate({
                        description: 'Gravatar URL for the primary email address',
                      }),
                      isActive: Schema.Boolean.annotate({
                        description: 'Whether the account is active',
                      }),
                      isSuspended: Schema.Boolean.annotate({
                        description:
                          "Whether the account is suspended. Suspended users can't sign in",
                      }),
                      hasPasswordAuth: Schema.Boolean.annotate({
                        description: 'Whether the user has a password set',
                      }),
                      isManaged: Schema.Boolean.annotate({
                        description:
                          'Whether the account is managed, which stops the user from changing their username, password and similar details',
                      }),
                      dateJoined: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'When the account was created' }),
                      lastLogin: Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ).annotate({ description: 'When the user last signed in, or null' }),
                      has2fa: Schema.Boolean.annotate({
                        description: 'Whether the user has two-factor authentication enabled',
                      }),
                      lastActive: Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ).annotate({ description: 'When the user was last active, or null' }),
                      isSuperuser: Schema.Boolean.annotate({
                        description: 'Whether the user is a superuser',
                      }),
                      isStaff: Schema.Boolean.annotate({
                        description: 'Whether the user has staff status',
                      }),
                      experiments: Schema.Record(Schema.String, Schema.String).annotate({
                        description: 'Deprecated. Always an empty object',
                      }),
                      emails: Schema.Array(
                        Schema.Struct({
                          id: Schema.String.annotate({ description: 'Email ID' }),
                          email: Schema.String.annotate({ description: 'Email address' }),
                          is_verified: Schema.Boolean.annotate({
                            description: 'Whether the email address is verified',
                          }),
                        }),
                      ).annotate({
                        description:
                          'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                      }),
                    }),
                  ).annotate({ description: 'User who ignored or resolved the issue' }),
                ),
                inNextRelease: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether the issue is resolved in the next release',
                  }),
                ),
                inRelease: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Version of the release the issue is resolved in',
                  }),
                ),
                inCommit: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Commit the issue is resolved in' }),
                ),
                pendingEvents: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of events still waiting to be reprocessed',
                  }),
                ),
                info: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.Struct({
                      dateCreated: Schema.String.annotate({
                        description: 'When reprocessing started (ISO 8601)',
                      }),
                      syncCount: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of events in the issue when reprocessing started',
                      }),
                      totalEvents: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of events to reprocess, at most the requested maximum',
                      }),
                    }),
                  ).annotate({ description: 'Reprocessing progress details' }),
                ),
              }).annotate({
                description:
                  "Details of the issue's status, such as when an ignore expires or which release resolves it",
              }),
              substatus: Schema.NullOr(
                Schema.Literals([
                  'archived_until_escalating',
                  'archived_until_condition_met',
                  'archived_forever',
                  'escalating',
                  'ongoing',
                  'regressed',
                  'new',
                ]),
              ).annotate({
                description: 'Substatus of the issue, such as ongoing, regressed or escalating',
              }),
              isPublic: Schema.Boolean.annotate({
                description: 'Whether the issue is shared publicly',
              }),
              platform: Schema.NullOr(Schema.String).annotate({
                description: "Platform of the issue's events",
              }),
              priority: Schema.NullOr(Schema.Literals(['low', 'medium', 'high'])).annotate({
                description: 'Priority of the issue: high, medium or low',
              }),
              priorityLockedAt: Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({
                description:
                  'When the priority was last set manually, which stops automatic priority updates (ISO 8601)',
              }),
              seerFixabilityScore: Schema.NullOr(Schema.Number).annotate({
                description: "Seer's score for how likely the issue is to be fixable",
              }),
              seerAutofixLastTriggered: Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({
                description: 'When Seer Autofix was last triggered for the issue (ISO 8601)',
              }),
              seerExplorerAutofixLastTriggered: Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({
                description:
                  'When the Seer explorer agent last completed an Autofix step for the issue (ISO 8601)',
              }),
              project: Schema.Struct({
                id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                  description: 'ID of the project',
                }),
                name: Schema.String.annotate({ description: 'Name of the project' }),
                slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
                  description: 'Slug of the project',
                }),
                platform: Schema.NullOr(Schema.String).annotate({
                  description: 'Platform of the project',
                }),
              }).annotate({ description: 'Project the issue belongs to' }),
              type: Schema.Literals([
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
              ]).annotate({ description: 'Event type of the issue, such as error or default' }),
              issueType: Schema.String.annotate({
                description: 'Issue type, such as error or performance_n_plus_one_db_queries',
              }),
              issueCategory: Schema.String.annotate({
                description: 'Issue category, such as error or performance',
              }),
              metadata: Schema.Struct({
                title: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Title of default and issue platform events',
                  }),
                ),
                value: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Exception value, or the subtitle of an issue',
                  }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Exception type of error events' }),
                ),
                synthetic: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
                  }),
                ),
                filename: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'File of the frame where the error happened',
                  }),
                ),
                function: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Function of the frame where the error happened',
                  }),
                ),
                message: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Message of default, security and feedback events',
                  }),
                ),
                uri: Schema.optionalKey(
                  Schema.String.annotate({ description: 'URI that a CSP report blocked' }),
                ),
                directive: Schema.optionalKey(
                  Schema.String.annotate({ description: 'CSP directive that was violated' }),
                ),
                origin: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Host name of HPKP, Expect-CT and Expect-Staple reports',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Name of the person who sent user feedback',
                  }),
                ),
                contact_email: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Email of the person who sent user feedback',
                  }),
                ),
                source: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Where user feedback came from, such as a widget',
                  }),
                ),
                in_app_frame_mix: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Whether the stacktrace has in-app frames, system frames or both',
                  }),
                ),
                stripped_crash: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether a crash report was dropped because the issue already stores the most allowed',
                  }),
                ),
                sdk: Schema.optionalKey(
                  Schema.Struct({
                    name: Schema.String.annotate({ description: 'Name of the SDK, or unknown' }),
                    name_normalized: Schema.String.annotate({
                      description: 'Name of the SDK, normalized for grouping',
                    }),
                  }).annotate({ description: "SDK of the issue's first event" }),
                ),
                severity: Schema.optionalKey(
                  Schema.Number.annotate({
                    description: "Severity score of the issue's first event",
                  }),
                ),
                severity_reason: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Why the severity score is what it is' }),
                ),
                initial_priority: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Priority the issue was created with',
                  }),
                ),
              }).annotate({ description: 'Issue metadata' }),
              numComments: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of comments on the issue',
              }),
              assignedTo: Schema.NullOr(
                Schema.Struct({
                  type: Schema.Literals(['user', 'team']).annotate({
                    description: 'Whether the actor is a user or a team',
                  }),
                  id: Schema.String.annotate({ description: 'ID of the user or team' }),
                  name: Schema.String.annotate({
                    description: 'Display name of the user, or slug of the team',
                  }),
                  email: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Email address of the user. Only set for users',
                    }),
                  ),
                }),
              ).annotate({ description: 'User or team the issue is assigned to' }),
              isBookmarked: Schema.Boolean.annotate({
                description: 'Whether the requesting user bookmarked the issue',
              }),
              isSubscribed: Schema.Boolean.annotate({
                description: 'Whether the requesting user is subscribed to the issue',
              }),
              subscriptionDetails: Schema.NullOr(
                Schema.Struct({
                  disabled: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Whether the requesting user turned off notifications for the issue',
                    }),
                  ),
                  reason: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Why the requesting user is subscribed: commented, assigned, bookmarked, changed_status, mentioned or unknown',
                    }),
                  ),
                }),
              ).annotate({ description: 'Why the requesting user is subscribed to the issue' }),
              hasSeen: Schema.Boolean.annotate({
                description:
                  'Whether the requesting user has seen the issue since it last occurred',
              }),
              annotations: Schema.Array(
                Schema.Struct({
                  displayName: Schema.String.annotate({
                    description: 'Display name of the linked external issue',
                  }),
                  url: Schema.String.annotate({ description: 'URL of the linked external issue' }),
                }),
              ).annotate({ description: 'External issues linked to the issue' }),
            }),
          ).annotate({
            description:
              "Issue the feedback's event belongs to. Null when the feedback isn't linked to an issue",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          query: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.NullOr(Schema.String).annotate({
              description: 'ID of the legacy EventUser record. Null for users built from events',
            }),
            tagValue: Schema.NullOr(Schema.String).annotate({
              description:
                'Value of the user tag that matches the user, such as id:123 or email:jane@example.com',
            }),
            identifier: Schema.Union([
              Schema.Number.check(Schema.isInt()),
              Schema.String,
              Schema.NullOr(Schema.Null),
            ]).annotate({ description: 'ID the SDK sent for the user' }),
            username: Schema.NullOr(Schema.String).annotate({
              description: 'Username the SDK sent for the user',
            }),
            email: Schema.NullOr(Schema.String).annotate({
              description: 'Email address the SDK sent for the user',
            }),
            name: Schema.NullOr(Schema.String).annotate({
              description: 'Display name of the user',
            }),
            ipAddress: Schema.NullOr(Schema.String).annotate({
              description: 'IP address of the user',
            }),
            avatarUrl: Schema.String.annotate({
              description: "Gravatar URL of the user's email address",
            }),
            hash: Schema.NullOr(Schema.String).annotate({
              description:
                'MD5 hash of the first set user attribute: id, username, email or IP address',
            }),
            dateCreated: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Legacy field, always null' }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugTagsKeyValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          key: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            name: Schema.String.annotate({
              description:
                'The display label of the tag value. For the `sentry:user` tag, the `id:`, `email:`, `username:` or `ip:` prefix is removed.',
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugHooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            dateCreated: Schema.String.annotate({
              description: 'When the service hook was created (ISO 8601).',
            }),
            events: Schema.Array(Schema.String).annotate({
              description:
                'The events the service hook is subscribed to, such as `event.alert` and `event.created`.',
            }),
            id: Schema.String.annotate({ description: 'The ID of the service hook.' }),
            secret: Schema.String.annotate({
              description:
                'The secret used to sign the requests that Sentry sends to the hook URL.',
            }),
            status: Schema.String.annotate({
              description: 'The status of the service hook, such as `active` or `disabled`.',
            }),
            url: Schema.String.annotate({
              description: 'The URL that receives the service hook requests.',
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugHooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          url: Schema.String.annotate({ description: 'The URL for the webhook.' }),
          events: Schema.Array(Schema.String).annotate({
            description: 'The events to subscribe to.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dateCreated: Schema.String.annotate({
            description: 'When the service hook was created (ISO 8601).',
          }),
          events: Schema.Array(Schema.String).annotate({
            description:
              'The events the service hook is subscribed to, such as `event.alert` and `event.created`.',
          }),
          id: Schema.String.annotate({ description: 'The ID of the service hook.' }),
          secret: Schema.String.annotate({
            description: 'The secret used to sign the requests that Sentry sends to the hook URL.',
          }),
          status: Schema.String.annotate({
            description: 'The status of the service hook, such as `active` or `disabled`.',
          }),
          url: Schema.String.annotate({
            description: 'The URL that receives the service hook requests.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          hook_id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dateCreated: Schema.String.annotate({
            description: 'When the service hook was created (ISO 8601).',
          }),
          events: Schema.Array(Schema.String).annotate({
            description:
              'The events the service hook is subscribed to, such as `event.alert` and `event.created`.',
          }),
          id: Schema.String.annotate({ description: 'The ID of the service hook.' }),
          secret: Schema.String.annotate({
            description: 'The secret used to sign the requests that Sentry sends to the hook URL.',
          }),
          status: Schema.String.annotate({
            description: 'The status of the service hook, such as `active` or `disabled`.',
          }),
          url: Schema.String.annotate({
            description: 'The URL that receives the service hook requests.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          hook_id: Schema.String,
          url: Schema.String.annotate({ description: 'The URL for the webhook.' }),
          events: Schema.Array(Schema.String).annotate({
            description: 'The events to subscribe to.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dateCreated: Schema.String.annotate({
            description: 'When the service hook was created (ISO 8601).',
          }),
          events: Schema.Array(Schema.String).annotate({
            description:
              'The events the service hook is subscribed to, such as `event.alert` and `event.created`.',
          }),
          id: Schema.String.annotate({ description: 'The ID of the service hook.' }),
          secret: Schema.String.annotate({
            description: 'The secret used to sign the requests that Sentry sends to the hook URL.',
          }),
          status: Schema.String.annotate({
            description: 'The status of the service hook, such as `active` or `disabled`.',
          }),
          url: Schema.String.annotate({
            description: 'The URL that receives the service hook requests.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          hook_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          statsPeriod: Schema.optionalKey(Schema.String),
          shortIdLookup: Schema.optionalKey(Schema.Literals(['1', '0'])),
          query: Schema.optionalKey(Schema.String),
          hashes: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['date', 'new', 'trends', 'freq', 'user', 'recommended']).pipe(
            Schema.withDecodingDefault(Effect.succeed('date')),
          ),
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            annotations: Schema.Array(Schema.String).annotate({
              description: 'Annotations on the issue, such as links to external issues.',
            }),
            assignedTo: Schema.NullOr(
              Schema.Struct({
                type: Schema.Literals(['user', 'team']).annotate({
                  description: 'Whether the assignee is a user or a team.',
                }),
                id: Schema.String.annotate({ description: 'The ID of the user or team.' }),
                name: Schema.String.annotate({
                  description: 'The display name of the user, or the slug of the team.',
                }),
                email: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The email address of the user. Only set for users.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'The user or team the issue is assigned to. Null when the issue is unassigned.',
            }),
            count: Schema.String.annotate({
              description: 'The total number of events in the issue.',
            }),
            culprit: Schema.String.annotate({
              description: 'The function or module where the issue occurs.',
            }),
            firstSeen: Schema.String.annotate({
              description: 'When the issue was first seen (ISO 8601).',
            }),
            hasSeen: Schema.Boolean.annotate({
              description: 'Whether the requesting user has seen the issue since it last occurred.',
            }),
            id: Schema.String.annotate({ description: 'The ID of the issue.' }),
            isBookmarked: Schema.Boolean.annotate({
              description: 'Whether the requesting user bookmarked the issue.',
            }),
            isPublic: Schema.Boolean.annotate({
              description: 'Whether the issue is shared publicly.',
            }),
            isSubscribed: Schema.Boolean.annotate({
              description: 'Whether the requesting user is subscribed to the issue.',
            }),
            lastSeen: Schema.String.annotate({
              description: 'When the issue was last seen (ISO 8601).',
            }),
            level: Schema.String.annotate({
              description: 'The severity level of the issue, such as `error` or `warning`.',
            }),
            logger: Schema.NullOr(Schema.String).annotate({
              description: "The logger of the issue's events.",
            }),
            metadata: Schema.Union([
              Schema.Struct({
                filename: Schema.String.annotate({
                  description: 'The file where the error was raised.',
                }),
                type: Schema.String.annotate({ description: 'The type of the error.' }),
                value: Schema.String.annotate({ description: 'The error message.' }),
              }),
              Schema.Struct({
                title: Schema.String.annotate({ description: 'The title of the issue.' }),
              }),
            ]).annotate({
              description: 'Metadata of the issue. Its keys depend on the issue type.',
            }),
            numComments: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of comments on the issue.',
            }),
            permalink: Schema.String.annotate({ description: 'The URL of the issue in Sentry.' }),
            project: Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The ID of the project.' }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the project.' }),
              ),
              slug: Schema.optionalKey(
                Schema.String.annotate({ description: 'The slug of the project.' }),
              ),
            }).annotate({ description: 'The project the issue belongs to.' }),
            shareId: Schema.NullOr(Schema.String).annotate({
              description:
                "The ID used in the issue's public share URL. Null when the issue isn't shared.",
            }),
            shortId: Schema.String.annotate({
              description: 'The short ID of the issue, such as `PROJECT-1A`.',
            }),
            stats: Schema.Struct({
              '24h': Schema.optionalKey(
                Schema.Array(Schema.Array(Schema.Number)).annotate({
                  description:
                    'Hourly event counts for the last 24 hours, as [timestamp, count] pairs.',
                }),
              ),
            }).annotate({ description: 'Event counts for the issue over time.' }),
            status: Schema.Literals(['resolved', 'unresolved', 'ignored']).annotate({
              description: 'The status of the issue.',
            }),
            statusDetails: Schema.Struct({
              ignoreCount: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    'Number of additional events after which the issue stops being ignored.',
                }),
              ),
              ignoreUntil: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({ description: 'When the issue stops being ignored.' }),
              ),
              ignoreUserCount: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    'Number of additional affected users after which the issue stops being ignored.',
                }),
              ),
              ignoreUserWindow: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'Time window in minutes for ignoreUserCount.',
                }),
              ),
              ignoreWindow: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'Time window in minutes for ignoreCount.',
                }),
              ),
              actor: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'ID of the user.' }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the user.' }),
                    ),
                    username: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Username of the user.' }),
                    ),
                    email: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Email address of the user.' }),
                    ),
                  }),
                ).annotate({ description: 'User who ignored or resolved the issue.' }),
              ),
              inNextRelease: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the issue is resolved in the next release.',
                }),
              ),
              inRelease: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Version of the release the issue is resolved in.',
                }),
              ),
              inCommit: Schema.optionalKey(
                Schema.String.annotate({ description: 'Commit the issue is resolved in.' }),
              ),
              pendingEvents: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of events still waiting to be reprocessed.',
                }),
              ),
              info: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Struct({
                    dateCreated: Schema.String.annotate({
                      description: 'When reprocessing started (ISO 8601).',
                    }),
                    syncCount: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Number of events in the issue when reprocessing started.',
                    }),
                    totalEvents: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Number of events to reprocess, at most the requested maximum.',
                    }),
                  }),
                ).annotate({ description: 'Reprocessing progress details.' }),
              ),
            }).annotate({
              description:
                "Details of the issue's status, such as when an ignore expires or which release resolves it. Empty when the status has no details.",
            }),
            subscriptionDetails: Schema.NullOr(
              Schema.Struct({
                disabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether the requesting user turned off notifications for the issue.',
                  }),
                ),
                reason: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Why the requesting user is subscribed, such as `commented`, `assigned`, `bookmarked`, `changed_status`, `mentioned` or `unknown`.',
                  }),
                ),
              }),
            ).annotate({
              description:
                "Why the requesting user is subscribed to the issue. Null when there's no subscription.",
            }),
            title: Schema.String.annotate({ description: 'The title of the issue.' }),
            type: Schema.String.annotate({
              description: 'The event type of the issue, such as `error` or `default`.',
            }),
            userCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of users affected by the issue.',
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          query: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The new status for the issues. Valid values are `"resolved"`, `"resolvedInNextRelease"`, `"unresolved"`, and `"ignored"`.',
            }),
          ),
          statusDetails: Schema.optionalKey(
            Schema.Struct({
              inRelease: Schema.optionalKey(Schema.String),
              inNextRelease: Schema.optionalKey(Schema.Boolean),
              inCommit: Schema.optionalKey(Schema.String),
              ignoreDuration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              ignoreCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              ignoreWindow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              ignoreUserCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              ignoreUserWindow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }).annotate({
              description:
                'Additional details about the resolution. Valid values are `"inRelease"`, `"inNextRelease"`, `"inCommit"`, `"ignoreDuration"`, `"ignoreCount"`, `"ignoreWindow"`, `"ignoreUserCount"`, and `"ignoreUserWindow"`.',
            }),
          ),
          ignoreDuration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of minutes to ignore this issue.',
            }),
          ),
          isPublic: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Sets the issue to public or private.' }),
          ),
          merge: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Allows to merge or unmerge different issues.',
            }),
          ),
          assignedTo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The actor ID (or username) of the user or team that should be assigned to this issue.',
            }),
          ),
          hasSeen: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'In case this API call is invoked with a user context this allows changing of the flag that indicates if the user has seen the event.',
            }),
          ),
          isBookmarked: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'In case this API call is invoked with a user context this allows changing of the bookmark flag.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isPublic: Schema.Boolean.annotate({
            description: 'Whether the issues are shared publicly.',
          }),
          status: Schema.Literals(['resolved', 'unresolved', 'ignored']).annotate({
            description: 'The new status of the issues.',
          }),
          statusDetails: Schema.Struct({
            ignoreCount: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  'Number of additional events after which the issues stop being ignored.',
              }),
            ),
            ignoreUntil: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({ description: 'When the issues stop being ignored.' }),
            ),
            ignoreUserCount: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  'Number of additional affected users after which the issues stop being ignored.',
              }),
            ),
            ignoreUserWindow: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Time window in minutes for ignoreUserCount.',
              }),
            ),
            ignoreWindow: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Time window in minutes for ignoreCount.',
              }),
            ),
            ignoreUntilEscalating: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether the issues stay ignored until they escalate.',
              }),
            ),
            actor: Schema.optionalKey(
              Schema.NullOr(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'ID of the user.' }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Name of the user.' }),
                  ),
                  username: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Username of the user.' }),
                  ),
                  email: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Email address of the user.' }),
                  ),
                }),
              ).annotate({ description: 'User who ignored or resolved the issues.' }),
            ),
            inNextRelease: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether the issues are resolved in the next release.',
              }),
            ),
            inRelease: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Version of the release the issues are resolved in.',
              }),
            ),
            inCommit: Schema.optionalKey(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Commit SHA.' })),
                message: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'Commit message.' }),
                ),
                dateCreated: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'When the commit was made.' }),
                ),
              }).annotate({ description: 'Commit the issues are resolved in.' }),
            ),
          }).annotate({
            description:
              'Details of the new status, such as the release that resolves the issues or when an ignore expires. Empty when the new status has no details.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          project_id_or_slug: Schema.String,
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
