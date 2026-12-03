import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjectsOrganizationIdOrSlugProjectIdOrSlug: t.procedure
    .input(v.object({ organization_id_or_slug: v.string(), project_id_or_slug: v.string() }))
    .output(
      v.object({
        stats: v.optional(
          v.pipe(
            v.union([
              v.array(v.array(v.pipe(v.number(), v.integer()))),
              v.record(v.string(), v.pipe(v.number(), v.integer())),
            ]),
            v.description(
              'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
            ),
          ),
        ),
        transactionStats: v.optional(
          v.pipe(
            v.array(v.array(v.pipe(v.number(), v.integer()))),
            v.description(
              'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
            ),
          ),
        ),
        sessionStats: v.optional(
          v.pipe(
            v.object({
              currentCrashFreeRate: v.pipe(
                v.nullable(v.number()),
                v.description(
                  "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                ),
              ),
              previousCrashFreeRate: v.pipe(
                v.nullable(v.number()),
                v.description(
                  "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                ),
              ),
              hasHealthData: v.pipe(
                v.boolean(),
                v.description('Whether the project has release health (session) data'),
              ),
            }),
            v.description(
              'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
            ),
          ),
        ),
        id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('ID of the project')),
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
          v.description('Slug of the project'),
        ),
        name: v.pipe(v.string(), v.description('Name of the project')),
        platform: v.pipe(v.nullable(v.string()), v.description('Platform of the project')),
        dateCreated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the project was created (ISO 8601)'),
        ),
        isBookmarked: v.pipe(
          v.boolean(),
          v.description('Whether the requesting user bookmarked the project'),
        ),
        isMember: v.pipe(
          v.boolean(),
          v.description(
            'Whether the requesting user is a member of a team with access to the project',
          ),
        ),
        features: v.pipe(v.array(v.string()), v.description('Features enabled for the project')),
        firstEvent: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the project received its first event (ISO 8601)'),
        ),
        firstTransactionEvent: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent transactions'),
        ),
        access: v.pipe(
          v.array(v.string()),
          v.description(
            'Scopes the requesting user has on the project through team membership and organization role',
          ),
        ),
        hasAccess: v.pipe(
          v.boolean(),
          v.description('Whether the requesting user has access to the project'),
        ),
        hasFeedbacks: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent user feedback'),
        ),
        hasFlags: v.pipe(v.boolean(), v.description('Whether the project has sent feature flags')),
        hasMinifiedStackTrace: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent an event with a minified stack trace'),
        ),
        hasMonitors: v.pipe(v.boolean(), v.description('Whether the project has cron monitors')),
        hasNewFeedbacks: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent user feedback from the user feedback widget'),
        ),
        hasProfiles: v.pipe(v.boolean(), v.description('Whether the project has sent profiles')),
        hasReplays: v.pipe(v.boolean(), v.description('Whether the project has sent replays')),
        hasSessions: v.pipe(v.boolean(), v.description('Whether the project has sent sessions')),
        hasInsightsHttp: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent HTTP request spans used by Insights'),
        ),
        hasInsightsDb: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent database spans used by Insights'),
        ),
        hasInsightsAssets: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent asset spans used by Insights'),
        ),
        hasInsightsAppStart: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent app start spans used by Insights'),
        ),
        hasInsightsScreenLoad: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent screen load spans used by Insights'),
        ),
        hasInsightsVitals: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent web vitals spans used by Insights'),
        ),
        hasInsightsCaches: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent cache spans used by Insights'),
        ),
        hasInsightsQueues: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent queue spans used by Insights'),
        ),
        hasInsightsAgentMonitoring: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent AI agent spans used by Insights'),
        ),
        hasInsightsMCP: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent MCP spans used by Insights'),
        ),
        hasLogs: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent logs. Always true outside sentry.io'),
        ),
        hasTraceMetrics: v.pipe(
          v.boolean(),
          v.description(
            'Whether the project has sent trace metrics. Always true outside sentry.io',
          ),
        ),
        isInternal: v.pipe(
          v.boolean(),
          v.description("Whether this is the Sentry install's own internal project"),
        ),
        isPublic: v.pipe(v.boolean(), v.description('Whether the project is public')),
        avatar: v.pipe(
          v.partial(
            v.object({
              avatarType: v.pipe(
                v.picklist(['letter_avatar', 'upload', 'gravatar']),
                v.description('Avatar type'),
              ),
              avatarUuid: v.pipe(
                v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                v.description('ID of the uploaded avatar image, or null'),
              ),
              avatarUrl: v.pipe(
                v.nullable(v.string()),
                v.description('URL of the avatar image, or null if none is set'),
              ),
            }),
          ),
          v.description('Avatar of the project. Always a letter avatar'),
        ),
        color: v.pipe(
          v.string(),
          v.description(
            'Hex color code for the project, derived from its slug unless set explicitly',
          ),
        ),
        status: v.pipe(
          v.string(),
          v.description('Status of the project: active, deleted, or unknown'),
        ),
        team: v.optional(
          v.pipe(
            v.object({
              id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('ID of the team')),
              name: v.pipe(v.string(), v.description('Name of the team')),
              slug: v.pipe(
                v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                v.description('Slug of the team'),
              ),
            }),
            v.description('First team with access to the project; use teams instead'),
          ),
        ),
        teams: v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('ID of the team')),
              name: v.pipe(v.string(), v.description('Name of the team')),
              slug: v.pipe(
                v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                v.description('Slug of the team'),
              ),
            }),
          ),
          v.description('Teams with access to the project'),
        ),
        latestRelease: v.pipe(
          v.nullable(
            v.object({ version: v.pipe(v.string(), v.description('Version of the release')) }),
          ),
          v.description('Latest release of the project'),
        ),
        options: v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            'Additional project settings keyed by option name, such as inbound filters and preprod settings',
          ),
        ),
        digestsMinDelay: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Minimum time in seconds to wait before sending an issue digest email'),
        ),
        digestsMaxDelay: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum time in seconds to wait before sending an issue digest email'),
        ),
        subjectPrefix: v.pipe(
          v.string(),
          v.description('Custom prefix for emails from this project'),
        ),
        allowedDomains: v.pipe(
          v.array(v.string()),
          v.description('Origins permitted to send events to this project. `*` allows any'),
        ),
        resolveAge: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Hours after which an issue that hasn't been seen is automatically resolved. 0 disables auto-resolve",
          ),
        ),
        dataScrubber: v.pipe(
          v.boolean(),
          v.description(
            'Whether known sensitive values are removed from events before they are stored',
          ),
        ),
        dataScrubberDefaults: v.pipe(
          v.boolean(),
          v.description("Whether Sentry's built-in list of sensitive field names is also scrubbed"),
        ),
        safeFields: v.pipe(v.array(v.string()), v.description('Field names exempt from scrubbing')),
        storeCrashReports: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'Number of native crash report files stored per issue. -1 means unlimited, 0 stores none, and null inherits the organization setting',
          ),
        ),
        sensitiveFields: v.pipe(
          v.array(v.string()),
          v.description('Additional field names scrubbed from events, beyond the defaults'),
        ),
        subjectTemplate: v.pipe(
          v.string(),
          v.description('Email subject used for individual alerts, excluding the prefix'),
        ),
        securityToken: v.pipe(
          v.string(),
          v.description(
            'Token sent with security reports (CSP, Expect-CT, HPKP) so Sentry can verify their origin',
          ),
        ),
        securityTokenHeader: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Name of the header carrying the security token on inbound security reports',
          ),
        ),
        verifySSL: v.pipe(
          v.boolean(),
          v.description(
            'Whether SSL certificates are verified when delivering outbound webhooks and service hooks',
          ),
        ),
        scrubIPAddresses: v.pipe(
          v.boolean(),
          v.description('Whether client IP addresses are discarded rather than stored on events'),
        ),
        scrapeJavaScript: v.pipe(
          v.boolean(),
          v.description('Whether Sentry may fetch source files and source maps from your servers'),
        ),
        enableAutoReleaseCreation: v.pipe(
          v.boolean(),
          v.description('Whether releases are created automatically from ingested events'),
        ),
        highlightTags: v.pipe(
          v.array(v.string()),
          v.description("Tag keys highlighted on the project's issues"),
        ),
        highlightContext: v.pipe(
          v.record(v.string(), v.array(v.string())),
          v.description(
            "Context keys highlighted on the project's issues, as a mapping of context types to lists of keys",
          ),
        ),
        highlightPreset: v.pipe(
          v.object({
            tags: v.pipe(v.array(v.string()), v.description('Tag keys to highlight by default')),
            context: v.pipe(
              v.record(v.string(), v.array(v.string())),
              v.description('Context keys to highlight by default, by context name'),
            ),
          }),
          v.description("Default highlighted tags and context for the project's platform"),
        ),
        groupingConfig: v.pipe(
          v.string(),
          v.description('Identifier of the grouping algorithm used to assign events to issues'),
        ),
        derivedGroupingEnhancements: v.pipe(
          v.string(),
          v.description(
            "Stack trace rules that Sentry derives from the project's code mappings, as a newline-delimited config string",
          ),
        ),
        groupingEnhancements: v.pipe(
          v.string(),
          v.description(
            'Grouping enhancement rules, as a newline-delimited config string, adjusting which stack frames contribute to an issue',
          ),
        ),
        secondaryGroupingExpiry: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Unix timestamp after which the secondary grouping algorithm stops running',
          ),
        ),
        secondaryGroupingConfig: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Grouping algorithm run alongside the primary one during a grouping migration',
          ),
        ),
        fingerprintingRules: v.pipe(
          v.string(),
          v.description(
            'Fingerprinting rules, as a newline-delimited config string, controlling how events are grouped into issues',
          ),
        ),
        organization: v.pipe(
          v.object({
            features: v.optional(
              v.pipe(v.array(v.string()), v.description('Features enabled for the organization')),
            ),
            extraOptions: v.optional(
              v.pipe(
                v.record(v.string(), v.record(v.string(), v.any())),
                v.description('Server-wide options that the Sentry UI reads'),
              ),
            ),
            access: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description('Scopes the requesting user has in the organization'),
              ),
            ),
            onboardingTasks: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    task: v.pipe(
                      v.nullable(v.string()),
                      v.description('Onboarding task key, such as create_project'),
                    ),
                    status: v.pipe(v.string(), v.description('Task status: complete or skipped')),
                    completionSeen: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description("When the task's completion was marked as seen, or null"),
                    ),
                    dateCompleted: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('When the task was completed or skipped'),
                    ),
                    data: v.pipe(
                      v.partial(
                        v.object({
                          invited_member_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'ID of the member whose invite completed the invite_member task',
                            ),
                          ),
                          platform: v.pipe(
                            v.nullable(v.string()),
                            v.description('Platform of the first event, for the first_event task'),
                          ),
                          plugin: v.pipe(
                            v.string(),
                            v.description('Slug of the plugin enabled for the task'),
                          ),
                          providers: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'Integration providers installed for the integrations task',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Data recorded for the task. Most tasks record none, so it's often empty",
                      ),
                    ),
                  }),
                ),
                v.description('Onboarding tasks the organization has completed or skipped'),
              ),
            ),
            id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('Organization ID')),
            slug: v.pipe(
              v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
              v.description('Organization slug'),
            ),
            status: v.pipe(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description(
                    'Status ID: active, pending_deletion, deletion_in_progress or relocation_pending_approval',
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('Status label, such as active or pending deletion'),
                ),
              }),
              v.description('Organization status'),
            ),
            name: v.pipe(
              v.string(),
              v.description('Organization name, or its slug when it has no name'),
            ),
            dateCreated: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When the organization was created (ISO 8601)'),
            ),
            isEarlyAdopter: v.pipe(
              v.boolean(),
              v.description('Whether the organization is an early adopter'),
            ),
            require2FA: v.pipe(
              v.boolean(),
              v.description('Whether members must use two-factor authentication'),
            ),
            avatar: v.pipe(
              v.partial(
                v.object({
                  avatarType: v.pipe(
                    v.picklist(['letter_avatar', 'upload', 'gravatar']),
                    v.description('Avatar type'),
                  ),
                  avatarUuid: v.pipe(
                    v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                    v.description('ID of the uploaded avatar image, or null'),
                  ),
                  avatarUrl: v.pipe(
                    v.nullable(v.string()),
                    v.description('URL of the avatar image, or null if none is set'),
                  ),
                }),
              ),
              v.description('Organization avatar'),
            ),
            links: v.pipe(
              v.object({
                organizationUrl: v.pipe(v.string(), v.description('Base URL of the organization')),
                regionUrl: v.pipe(
                  v.string(),
                  v.description("Base URL of the API for the organization's region"),
                ),
              }),
              v.description('Organization and region URLs'),
            ),
            hasAuthProvider: v.pipe(
              v.boolean(),
              v.description('Whether SSO is configured for the organization'),
            ),
            allowMemberInvite: v.pipe(
              v.boolean(),
              v.description('Whether members can invite other members'),
            ),
            allowMemberProjectCreation: v.pipe(
              v.boolean(),
              v.description('Whether members can create projects'),
            ),
            allowSuperuserAccess: v.pipe(
              v.boolean(),
              v.description('Whether Sentry superusers can access the organization'),
            ),
          }),
          v.description('Organization that owns the project'),
        ),
        platforms: v.pipe(
          v.array(v.string()),
          v.description("Platforms seen in the project's events"),
        ),
        processingIssues: v.pipe(v.pipe(v.number(), v.integer()), v.description('Always 0')),
        defaultEnvironment: v.pipe(
          v.nullable(v.string()),
          v.description('Environment selected by default when viewing this project'),
        ),
        relayPiiConfig: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Advanced data scrubbing rules, as a JSON string, applied before events are stored',
          ),
        ),
        builtinSymbolSources: v.pipe(
          v.array(v.string()),
          v.description(
            'Identifiers of Sentry-hosted symbol sources used when symbolicating events',
          ),
        ),
        enableNativeSourceServerMapping: v.pipe(
          v.boolean(),
          v.description(
            'Whether source server (srcsrv) information from native debug files is applied to symbolicated frames',
          ),
        ),
        dynamicSamplingBiases: v.pipe(
          v.nullable(v.array(v.record(v.string(), v.union([v.string(), v.boolean()])))),
          v.description(
            'Per-bias toggles adjusting which transactions dynamic sampling favors retaining',
          ),
        ),
        symbolSources: v.pipe(
          v.string(),
          v.description('Custom symbol sources as a JSON string, with secrets redacted'),
        ),
        isDynamicallySampled: v.pipe(
          v.boolean(),
          v.description(
            "Whether dynamic sampling retains less than 100% of the project's transactions",
          ),
        ),
        tempestFetchScreenshots: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether screenshots attached to console crash reports are fetched. Only included when the organization has Tempest access',
            ),
          ),
        ),
        autofixAutomationTuning: v.optional(
          v.pipe(v.string(), v.description('How aggressively Seer runs Autofix on new issues')),
        ),
        seerScannerAutomation: v.optional(
          v.pipe(v.boolean(), v.description('Whether Seer scans new issues automatically')),
        ),
        seerNightshiftTweaks: v.optional(
          v.pipe(v.any(), v.description('Experimental Seer settings with no stable shape')),
        ),
        scmSourceContextEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether source context is fetched on demand from SCM integrations for stack traces',
            ),
          ),
        ),
        debugFilesRole: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Role required to download debug information files, ProGuard mappings and source maps. Null inherits the organization setting',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlug: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        digestsMinDelay: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(3600)),
          v.description('Minimum time in seconds to wait before sending an issue digest email.'),
        ),
        digestsMaxDelay: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(3600)),
          v.description('Maximum time in seconds to wait before sending an issue digest email.'),
        ),
        securityToken: v.pipe(
          v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9+\/=\s]+$/), v.maxCodePoints(255)),
          v.description(
            'Token sent with security reports (CSP, Expect-CT, HPKP) so Sentry can verify their origin.',
          ),
        ),
        securityTokenHeader: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\-]+$/), v.maxCodePoints(64)),
          v.description(
            'Name of the header carrying the security token on inbound security reports.',
          ),
        ),
        isBookmarked: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enables starring the project within the projects tab. Can be updated with **`project:read`** permission.',
            ),
          ),
        ),
        autofixAutomationTuning: v.optional(
          v.pipe(
            v.picklist(['off', 'super_low', 'low', 'medium', 'high', 'always']),
            v.description(
              'How aggressively Seer runs Autofix on new issues. Can be updated with **`project:read`** permission.\n\n* `off`\n* `super_low`\n* `low`\n* `medium`\n* `high`\n* `always`',
            ),
          ),
        ),
        seerScannerAutomation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Let Seer scan new issues automatically. Can be updated with **`project:read`** permission.',
            ),
          ),
        ),
        preprodSizeStatusChecksEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable preprod size status checks. Can be updated with **`project:read`** permission.',
            ),
          ),
        ),
        preprodSizeStatusChecksRules: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              'Rules controlling when preprod size status checks fail. Can be updated with **`project:read`** permission.',
            ),
          ),
        ),
        preprodSizePrCommentsEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable preprod size PR comments. Can be updated with **`project:read`** permission.',
            ),
          ),
        ),
        preprodSizePrCommentsRules: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              'Rules controlling which preprod size changes are posted as PR comments. Can be updated with **`project:read`** permission.',
            ),
          ),
        ),
        preprodSnapshotStatusChecksEnabled: v.optional(
          v.pipe(v.boolean(), v.description('Enable preprod snapshot status checks.')),
        ),
        preprodSnapshotStatusChecksFailOnAdded: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Fail the preprod snapshot status check when snapshots are added.'),
          ),
        ),
        preprodSnapshotStatusChecksFailOnRemoved: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Fail the preprod snapshot status check when snapshots are removed.'),
          ),
        ),
        preprodSnapshotStatusChecksFailOnChanged: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Fail the preprod snapshot status check when snapshots change.'),
          ),
        ),
        preprodSnapshotStatusChecksFailOnRenamed: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Fail the preprod snapshot status check when snapshots are renamed.'),
          ),
        ),
        preprodSizeEnabledByCustomer: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Enable preprod size analysis. Can be updated with **`project:read`** permission.',
            ),
          ),
        ),
        preprodDistributionEnabledByCustomer: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Enable preprod build distribution. Can be updated with **`project:read`** permission.',
            ),
          ),
        ),
        preprodDistributionPrCommentsEnabledByCustomer: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Post preprod distribution updates as PR comments. Can be updated with **`project:read`** permission.',
            ),
          ),
        ),
        preprodSnapshotPrCommentsEnabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Post preprod snapshot changes as PR comments.'),
          ),
        ),
        preprodSnapshotPrCommentsPostOnAdded: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Include added snapshots in preprod snapshot PR comments.'),
          ),
        ),
        preprodSnapshotPrCommentsPostOnRemoved: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Include removed snapshots in preprod snapshot PR comments.'),
          ),
        ),
        preprodSnapshotPrCommentsPostOnChanged: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Include changed snapshots in preprod snapshot PR comments.'),
          ),
        ),
        preprodSnapshotPrCommentsPostOnRenamed: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Include renamed snapshots in preprod snapshot PR comments.'),
          ),
        ),
        preprodSizeEnabledQuery: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Query selecting which preprod builds are size-analyzed. Can be updated with **`project:read`** permission.',
            ),
          ),
        ),
        preprodDistributionEnabledQuery: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Query selecting which preprod builds are distributed. Can be updated with **`project:read`** permission.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(200)),
            v.description('The name for the project'),
          ),
        ),
        slug: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(?![0-9]+$)[a-z0-9_\-]+$/), v.maxCodePoints(100)),
            v.description('Uniquely identifies a project and is used for the interface.'),
          ),
        ),
        platform: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The platform for the project')),
        ),
        subjectPrefix: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(200)),
            v.description('Custom prefix for emails from this project.'),
          ),
        ),
        subjectTemplate: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(200)),
            v.description(
              'The email subject to use (excluding the prefix) for individual alerts. Here are the list of variables you can use:\n- `$title`\n- `$shortID`\n- `$projectID`\n- `$orgID`\n- `${tag:key}` - such as `${tag:environment}` or `${tag:release}`.',
            ),
          ),
        ),
        resolveAge: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              "Automatically resolve an issue if it hasn't been seen for this many hours. Set to `0` to disable auto-resolve.",
            ),
          ),
        ),
        highlightContext: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              "A JSON mapping of context types to lists of strings for their keys.\nE.g. `{'user': ['id', 'email']}`",
            ),
          ),
        ),
        highlightTags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "A list of strings with tag keys to highlight on this project's issues.\nE.g. `['release', 'environment']`",
            ),
          ),
        ),
        verifySSL: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Verify SSL certificates when delivering outbound webhooks and service hooks.',
            ),
          ),
        ),
        defaultEnvironment: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Environment selected by default when viewing this project.'),
          ),
        ),
        dataScrubber: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Remove known sensitive values from events before storing them.'),
          ),
        ),
        dataScrubberDefaults: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Also scrub Sentry's built-in list of sensitive field names."),
          ),
        ),
        sensitiveFields: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Additional field names to scrub from events, beyond the defaults.'),
          ),
        ),
        safeFields: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Field names to exempt from scrubbing, including the built-in defaults.'),
          ),
        ),
        storeCrashReports: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(100))),
            v.description(
              'Number of native crash report files to store per issue. Use `-1` for unlimited or `0` to store none.',
            ),
          ),
        ),
        relayPiiConfig: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Advanced data scrubbing rules, as a JSON string, applied before events are stored.',
            ),
          ),
        ),
        builtinSymbolSources: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Identifiers of Sentry-hosted symbol sources to use when symbolicating events.',
            ),
          ),
        ),
        symbolSources: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Custom symbol sources, as a JSON string, to use when symbolicating events.',
            ),
          ),
        ),
        enableNativeSourceServerMapping: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Apply source server (srcsrv) information from native debug files to symbolicated frames.',
            ),
          ),
        ),
        scrubIPAddresses: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Discard client IP addresses rather than storing them on events.'),
          ),
        ),
        groupingConfig: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Identifier of the grouping algorithm used to assign events to issues.'),
          ),
        ),
        groupingEnhancements: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Grouping enhancement rules, as a newline-delimited config string, adjusting which stack frames contribute to an issue.',
            ),
          ),
        ),
        fingerprintingRules: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Fingerprinting rules, as a newline-delimited config string, controlling how events are grouped into issues.',
            ),
          ),
        ),
        secondaryGroupingConfig: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Grouping algorithm run alongside the primary one during a grouping migration.',
            ),
          ),
        ),
        secondaryGroupingExpiry: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
            v.description(
              'Unix timestamp after which the secondary grouping algorithm stops running.',
            ),
          ),
        ),
        scrapeJavaScript: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Allow Sentry to fetch source files and source maps from your servers.'),
          ),
        ),
        enableAutoReleaseCreation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Automatically create releases from ingested events. When disabled, releases must be created manually (e.g. via the Sentry CLI).',
            ),
          ),
        ),
        allowedDomains: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Origins permitted to send events to this project. Use `*` to allow any.',
            ),
          ),
        ),
        copy_from_project: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'ID of a project whose settings, teams, and keys should be copied into this one.',
            ),
          ),
        ),
        dynamicSamplingBiases: v.optional(
          v.pipe(
            v.array(
              v.object({
                id: v.pipe(
                  v.picklist([
                    'boostEnvironments',
                    'boostKeyTransactions',
                    'boostLatestRelease',
                    'boostLowVolumeTransactions',
                    'boostReplayId',
                    'ignoreHealthChecks',
                    'minimumSampleRate',
                    'recalibrationRule',
                  ]),
                  v.description(
                    '* `boostEnvironments`\n* `boostKeyTransactions`\n* `boostLatestRelease`\n* `boostLowVolumeTransactions`\n* `boostReplayId`\n* `ignoreHealthChecks`\n* `minimumSampleRate`\n* `recalibrationRule`',
                  ),
                ),
                active: v.optional(v.boolean(), false),
              }),
            ),
            v.description(
              'Per-bias toggles adjusting which transactions dynamic sampling favors retaining.',
            ),
          ),
        ),
        tempestFetchScreenshots: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Fetch screenshots attached to console crash reports. Requires the Tempest feature.',
            ),
          ),
        ),
        scmSourceContextEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable on-demand source context fetching from SCM integrations for stack traces.',
            ),
          ),
        ),
        debugFilesRole: v.optional(
          v.pipe(
            v.nullable(v.picklist(['member', 'admin', 'manager', 'owner'])),
            v.description(
              'The role required to download debug information files, ProGuard mappings and source maps. If not set, inherits from organization setting.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        stats: v.optional(
          v.pipe(
            v.union([
              v.array(v.array(v.pipe(v.number(), v.integer()))),
              v.record(v.string(), v.pipe(v.number(), v.integer())),
            ]),
            v.description(
              'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
            ),
          ),
        ),
        transactionStats: v.optional(
          v.pipe(
            v.array(v.array(v.pipe(v.number(), v.integer()))),
            v.description(
              'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
            ),
          ),
        ),
        sessionStats: v.optional(
          v.pipe(
            v.object({
              currentCrashFreeRate: v.pipe(
                v.nullable(v.number()),
                v.description(
                  "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                ),
              ),
              previousCrashFreeRate: v.pipe(
                v.nullable(v.number()),
                v.description(
                  "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                ),
              ),
              hasHealthData: v.pipe(
                v.boolean(),
                v.description('Whether the project has release health (session) data'),
              ),
            }),
            v.description(
              'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
            ),
          ),
        ),
        id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('ID of the project')),
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
          v.description('Slug of the project'),
        ),
        name: v.pipe(v.string(), v.description('Name of the project')),
        platform: v.pipe(v.nullable(v.string()), v.description('Platform of the project')),
        dateCreated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the project was created (ISO 8601)'),
        ),
        isBookmarked: v.pipe(
          v.boolean(),
          v.description('Whether the requesting user bookmarked the project'),
        ),
        isMember: v.pipe(
          v.boolean(),
          v.description(
            'Whether the requesting user is a member of a team with access to the project',
          ),
        ),
        features: v.pipe(v.array(v.string()), v.description('Features enabled for the project')),
        firstEvent: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the project received its first event (ISO 8601)'),
        ),
        firstTransactionEvent: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent transactions'),
        ),
        access: v.pipe(
          v.array(v.string()),
          v.description(
            'Scopes the requesting user has on the project through team membership and organization role',
          ),
        ),
        hasAccess: v.pipe(
          v.boolean(),
          v.description('Whether the requesting user has access to the project'),
        ),
        hasFeedbacks: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent user feedback'),
        ),
        hasFlags: v.pipe(v.boolean(), v.description('Whether the project has sent feature flags')),
        hasMinifiedStackTrace: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent an event with a minified stack trace'),
        ),
        hasMonitors: v.pipe(v.boolean(), v.description('Whether the project has cron monitors')),
        hasNewFeedbacks: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent user feedback from the user feedback widget'),
        ),
        hasProfiles: v.pipe(v.boolean(), v.description('Whether the project has sent profiles')),
        hasReplays: v.pipe(v.boolean(), v.description('Whether the project has sent replays')),
        hasSessions: v.pipe(v.boolean(), v.description('Whether the project has sent sessions')),
        hasInsightsHttp: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent HTTP request spans used by Insights'),
        ),
        hasInsightsDb: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent database spans used by Insights'),
        ),
        hasInsightsAssets: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent asset spans used by Insights'),
        ),
        hasInsightsAppStart: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent app start spans used by Insights'),
        ),
        hasInsightsScreenLoad: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent screen load spans used by Insights'),
        ),
        hasInsightsVitals: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent web vitals spans used by Insights'),
        ),
        hasInsightsCaches: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent cache spans used by Insights'),
        ),
        hasInsightsQueues: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent queue spans used by Insights'),
        ),
        hasInsightsAgentMonitoring: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent AI agent spans used by Insights'),
        ),
        hasInsightsMCP: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent MCP spans used by Insights'),
        ),
        hasLogs: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent logs. Always true outside sentry.io'),
        ),
        hasTraceMetrics: v.pipe(
          v.boolean(),
          v.description(
            'Whether the project has sent trace metrics. Always true outside sentry.io',
          ),
        ),
        isInternal: v.pipe(
          v.boolean(),
          v.description("Whether this is the Sentry install's own internal project"),
        ),
        isPublic: v.pipe(v.boolean(), v.description('Whether the project is public')),
        avatar: v.pipe(
          v.partial(
            v.object({
              avatarType: v.pipe(
                v.picklist(['letter_avatar', 'upload', 'gravatar']),
                v.description('Avatar type'),
              ),
              avatarUuid: v.pipe(
                v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                v.description('ID of the uploaded avatar image, or null'),
              ),
              avatarUrl: v.pipe(
                v.nullable(v.string()),
                v.description('URL of the avatar image, or null if none is set'),
              ),
            }),
          ),
          v.description('Avatar of the project. Always a letter avatar'),
        ),
        color: v.pipe(
          v.string(),
          v.description(
            'Hex color code for the project, derived from its slug unless set explicitly',
          ),
        ),
        status: v.pipe(
          v.string(),
          v.description('Status of the project: active, deleted, or unknown'),
        ),
        team: v.optional(
          v.pipe(
            v.object({
              id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('ID of the team')),
              name: v.pipe(v.string(), v.description('Name of the team')),
              slug: v.pipe(
                v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                v.description('Slug of the team'),
              ),
            }),
            v.description('First team with access to the project; use teams instead'),
          ),
        ),
        teams: v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('ID of the team')),
              name: v.pipe(v.string(), v.description('Name of the team')),
              slug: v.pipe(
                v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                v.description('Slug of the team'),
              ),
            }),
          ),
          v.description('Teams with access to the project'),
        ),
        latestRelease: v.pipe(
          v.nullable(
            v.object({ version: v.pipe(v.string(), v.description('Version of the release')) }),
          ),
          v.description('Latest release of the project'),
        ),
        options: v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            'Additional project settings keyed by option name, such as inbound filters and preprod settings',
          ),
        ),
        digestsMinDelay: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Minimum time in seconds to wait before sending an issue digest email'),
        ),
        digestsMaxDelay: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum time in seconds to wait before sending an issue digest email'),
        ),
        subjectPrefix: v.pipe(
          v.string(),
          v.description('Custom prefix for emails from this project'),
        ),
        allowedDomains: v.pipe(
          v.array(v.string()),
          v.description('Origins permitted to send events to this project. `*` allows any'),
        ),
        resolveAge: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Hours after which an issue that hasn't been seen is automatically resolved. 0 disables auto-resolve",
          ),
        ),
        dataScrubber: v.pipe(
          v.boolean(),
          v.description(
            'Whether known sensitive values are removed from events before they are stored',
          ),
        ),
        dataScrubberDefaults: v.pipe(
          v.boolean(),
          v.description("Whether Sentry's built-in list of sensitive field names is also scrubbed"),
        ),
        safeFields: v.pipe(v.array(v.string()), v.description('Field names exempt from scrubbing')),
        storeCrashReports: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description(
            'Number of native crash report files stored per issue. -1 means unlimited, 0 stores none, and null inherits the organization setting',
          ),
        ),
        sensitiveFields: v.pipe(
          v.array(v.string()),
          v.description('Additional field names scrubbed from events, beyond the defaults'),
        ),
        subjectTemplate: v.pipe(
          v.string(),
          v.description('Email subject used for individual alerts, excluding the prefix'),
        ),
        securityToken: v.pipe(
          v.string(),
          v.description(
            'Token sent with security reports (CSP, Expect-CT, HPKP) so Sentry can verify their origin',
          ),
        ),
        securityTokenHeader: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Name of the header carrying the security token on inbound security reports',
          ),
        ),
        verifySSL: v.pipe(
          v.boolean(),
          v.description(
            'Whether SSL certificates are verified when delivering outbound webhooks and service hooks',
          ),
        ),
        scrubIPAddresses: v.pipe(
          v.boolean(),
          v.description('Whether client IP addresses are discarded rather than stored on events'),
        ),
        scrapeJavaScript: v.pipe(
          v.boolean(),
          v.description('Whether Sentry may fetch source files and source maps from your servers'),
        ),
        enableAutoReleaseCreation: v.pipe(
          v.boolean(),
          v.description('Whether releases are created automatically from ingested events'),
        ),
        highlightTags: v.pipe(
          v.array(v.string()),
          v.description("Tag keys highlighted on the project's issues"),
        ),
        highlightContext: v.pipe(
          v.record(v.string(), v.array(v.string())),
          v.description(
            "Context keys highlighted on the project's issues, as a mapping of context types to lists of keys",
          ),
        ),
        highlightPreset: v.pipe(
          v.object({
            tags: v.pipe(v.array(v.string()), v.description('Tag keys to highlight by default')),
            context: v.pipe(
              v.record(v.string(), v.array(v.string())),
              v.description('Context keys to highlight by default, by context name'),
            ),
          }),
          v.description("Default highlighted tags and context for the project's platform"),
        ),
        groupingConfig: v.pipe(
          v.string(),
          v.description('Identifier of the grouping algorithm used to assign events to issues'),
        ),
        derivedGroupingEnhancements: v.pipe(
          v.string(),
          v.description(
            "Stack trace rules that Sentry derives from the project's code mappings, as a newline-delimited config string",
          ),
        ),
        groupingEnhancements: v.pipe(
          v.string(),
          v.description(
            'Grouping enhancement rules, as a newline-delimited config string, adjusting which stack frames contribute to an issue',
          ),
        ),
        secondaryGroupingExpiry: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Unix timestamp after which the secondary grouping algorithm stops running',
          ),
        ),
        secondaryGroupingConfig: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Grouping algorithm run alongside the primary one during a grouping migration',
          ),
        ),
        fingerprintingRules: v.pipe(
          v.string(),
          v.description(
            'Fingerprinting rules, as a newline-delimited config string, controlling how events are grouped into issues',
          ),
        ),
        organization: v.pipe(
          v.object({
            features: v.optional(
              v.pipe(v.array(v.string()), v.description('Features enabled for the organization')),
            ),
            extraOptions: v.optional(
              v.pipe(
                v.record(v.string(), v.record(v.string(), v.any())),
                v.description('Server-wide options that the Sentry UI reads'),
              ),
            ),
            access: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description('Scopes the requesting user has in the organization'),
              ),
            ),
            onboardingTasks: v.optional(
              v.pipe(
                v.array(
                  v.object({
                    task: v.pipe(
                      v.nullable(v.string()),
                      v.description('Onboarding task key, such as create_project'),
                    ),
                    status: v.pipe(v.string(), v.description('Task status: complete or skipped')),
                    completionSeen: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description("When the task's completion was marked as seen, or null"),
                    ),
                    dateCompleted: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('When the task was completed or skipped'),
                    ),
                    data: v.pipe(
                      v.partial(
                        v.object({
                          invited_member_id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'ID of the member whose invite completed the invite_member task',
                            ),
                          ),
                          platform: v.pipe(
                            v.nullable(v.string()),
                            v.description('Platform of the first event, for the first_event task'),
                          ),
                          plugin: v.pipe(
                            v.string(),
                            v.description('Slug of the plugin enabled for the task'),
                          ),
                          providers: v.pipe(
                            v.array(v.string()),
                            v.description(
                              'Integration providers installed for the integrations task',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Data recorded for the task. Most tasks record none, so it's often empty",
                      ),
                    ),
                  }),
                ),
                v.description('Onboarding tasks the organization has completed or skipped'),
              ),
            ),
            id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('Organization ID')),
            slug: v.pipe(
              v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
              v.description('Organization slug'),
            ),
            status: v.pipe(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description(
                    'Status ID: active, pending_deletion, deletion_in_progress or relocation_pending_approval',
                  ),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('Status label, such as active or pending deletion'),
                ),
              }),
              v.description('Organization status'),
            ),
            name: v.pipe(
              v.string(),
              v.description('Organization name, or its slug when it has no name'),
            ),
            dateCreated: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When the organization was created (ISO 8601)'),
            ),
            isEarlyAdopter: v.pipe(
              v.boolean(),
              v.description('Whether the organization is an early adopter'),
            ),
            require2FA: v.pipe(
              v.boolean(),
              v.description('Whether members must use two-factor authentication'),
            ),
            avatar: v.pipe(
              v.partial(
                v.object({
                  avatarType: v.pipe(
                    v.picklist(['letter_avatar', 'upload', 'gravatar']),
                    v.description('Avatar type'),
                  ),
                  avatarUuid: v.pipe(
                    v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                    v.description('ID of the uploaded avatar image, or null'),
                  ),
                  avatarUrl: v.pipe(
                    v.nullable(v.string()),
                    v.description('URL of the avatar image, or null if none is set'),
                  ),
                }),
              ),
              v.description('Organization avatar'),
            ),
            links: v.pipe(
              v.object({
                organizationUrl: v.pipe(v.string(), v.description('Base URL of the organization')),
                regionUrl: v.pipe(
                  v.string(),
                  v.description("Base URL of the API for the organization's region"),
                ),
              }),
              v.description('Organization and region URLs'),
            ),
            hasAuthProvider: v.pipe(
              v.boolean(),
              v.description('Whether SSO is configured for the organization'),
            ),
            allowMemberInvite: v.pipe(
              v.boolean(),
              v.description('Whether members can invite other members'),
            ),
            allowMemberProjectCreation: v.pipe(
              v.boolean(),
              v.description('Whether members can create projects'),
            ),
            allowSuperuserAccess: v.pipe(
              v.boolean(),
              v.description('Whether Sentry superusers can access the organization'),
            ),
          }),
          v.description('Organization that owns the project'),
        ),
        platforms: v.pipe(
          v.array(v.string()),
          v.description("Platforms seen in the project's events"),
        ),
        processingIssues: v.pipe(v.pipe(v.number(), v.integer()), v.description('Always 0')),
        defaultEnvironment: v.pipe(
          v.nullable(v.string()),
          v.description('Environment selected by default when viewing this project'),
        ),
        relayPiiConfig: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Advanced data scrubbing rules, as a JSON string, applied before events are stored',
          ),
        ),
        builtinSymbolSources: v.pipe(
          v.array(v.string()),
          v.description(
            'Identifiers of Sentry-hosted symbol sources used when symbolicating events',
          ),
        ),
        enableNativeSourceServerMapping: v.pipe(
          v.boolean(),
          v.description(
            'Whether source server (srcsrv) information from native debug files is applied to symbolicated frames',
          ),
        ),
        dynamicSamplingBiases: v.pipe(
          v.nullable(v.array(v.record(v.string(), v.union([v.string(), v.boolean()])))),
          v.description(
            'Per-bias toggles adjusting which transactions dynamic sampling favors retaining',
          ),
        ),
        symbolSources: v.pipe(
          v.string(),
          v.description('Custom symbol sources as a JSON string, with secrets redacted'),
        ),
        isDynamicallySampled: v.pipe(
          v.boolean(),
          v.description(
            "Whether dynamic sampling retains less than 100% of the project's transactions",
          ),
        ),
        tempestFetchScreenshots: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether screenshots attached to console crash reports are fetched. Only included when the organization has Tempest access',
            ),
          ),
        ),
        autofixAutomationTuning: v.optional(
          v.pipe(v.string(), v.description('How aggressively Seer runs Autofix on new issues')),
        ),
        seerScannerAutomation: v.optional(
          v.pipe(v.boolean(), v.description('Whether Seer scans new issues automatically')),
        ),
        seerNightshiftTweaks: v.optional(
          v.pipe(v.any(), v.description('Experimental Seer settings with no stable shape')),
        ),
        scmSourceContextEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether source context is fetched on demand from SCM integrations for stack traces',
            ),
          ),
        ),
        debugFilesRole: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Role required to download debug information files, ProGuard mappings and source maps. Null inherits the organization setting',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlug: t.procedure
    .input(v.object({ organization_id_or_slug: v.string(), project_id_or_slug: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeMappingPrefixesStack: t.procedure
    .input(v.object({ organization_id_or_slug: v.string(), project_id_or_slug: v.string() }))
    .output(
      v.object({
        prefixes: v.pipe(
          v.array(
            v.object({
              path: v.pipe(v.string(), v.description('Path prefix')),
              fileCount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of files under the prefix'),
              ),
            }),
          ),
          v.description("Path prefixes of the project's stack trace frames"),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeowners: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        expand: v.optional(v.array(v.picklist(['codeMapping', 'ownershipSyntax']))),
      }),
    )
    .output(
      v.array(
        v.object({
          codeMapping: v.optional(
            v.pipe(
              v.object({
                id: v.pipe(v.string(), v.description('ID of the code mapping')),
                projectId: v.pipe(v.string(), v.description('ID of the project')),
                projectSlug: v.pipe(v.string(), v.description('Slug of the project')),
                repoId: v.pipe(v.string(), v.description('ID of the repository')),
                repoName: v.pipe(v.string(), v.description('Name of the repository')),
                integrationId: v.pipe(
                  v.nullable(v.string()),
                  v.description("ID of the repository's integration"),
                ),
                provider: v.pipe(
                  v.nullable(
                    v.object({
                      key: v.pipe(
                        v.string(),
                        v.description('Key of the integration provider, such as github'),
                      ),
                      slug: v.pipe(
                        v.string(),
                        v.description('Slug of the integration provider, same as key'),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Display name of the integration provider'),
                      ),
                      canAdd: v.pipe(
                        v.boolean(),
                        v.description('Whether the integration can be installed from Sentry'),
                      ),
                      canDisable: v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether the integration must be uninstalled from the provider instead of in Sentry',
                        ),
                      ),
                      features: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'Features the integration provider supports, such as issue-basic or commits',
                        ),
                      ),
                      aspects: v.pipe(
                        v.partial(
                          v.object({
                            alerts: v.pipe(
                              v.array(
                                v.object({
                                  type: v.pipe(
                                    v.string(),
                                    v.description('Style of the alert, such as warning'),
                                  ),
                                  icon: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Icon shown with the alert, such as icon-warning-sm',
                                    ),
                                  ),
                                  text: v.pipe(
                                    v.string(),
                                    v.description('Text of the alert, in Markdown'),
                                  ),
                                }),
                              ),
                              v.description('Alerts shown during setup'),
                            ),
                            configure_integration: v.pipe(
                              v.object({
                                title: v.pipe(
                                  v.string(),
                                  v.description('Title of the configuration step'),
                                ),
                              }),
                              v.description('Configuration step after install'),
                            ),
                            directEnable: v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether the integration is enabled without an install flow',
                              ),
                            ),
                            disable_dialog: v.pipe(
                              v.object({
                                actionText: v.pipe(
                                  v.string(),
                                  v.description("Label of the dialog's confirm button"),
                                ),
                                body: v.pipe(v.string(), v.description('Text of the dialog')),
                              }),
                              v.description('Dialog shown before the integration is disabled'),
                            ),
                            externalInstall: v.pipe(
                              v.object({
                                url: v.pipe(
                                  v.string(),
                                  v.description(
                                    'URL to install the integration from, such as a marketplace',
                                  ),
                                ),
                                buttonText: v.pipe(
                                  v.string(),
                                  v.description('Label of the install button'),
                                ),
                                noticeText: v.pipe(
                                  v.string(),
                                  v.description('Notice shown before the user leaves Sentry'),
                                ),
                              }),
                              v.description(
                                "Where to install the integration when it's installed outside Sentry",
                              ),
                            ),
                            removal_dialog: v.pipe(
                              v.object({
                                actionText: v.pipe(
                                  v.string(),
                                  v.description("Label of the dialog's confirm button"),
                                ),
                                body: v.pipe(v.string(), v.description('Text of the dialog')),
                              }),
                              v.description('Dialog shown before the integration is removed'),
                            ),
                          }),
                        ),
                        v.description(
                          'Extra provider details shown during setup, such as alerts and configuration instructions',
                        ),
                      ),
                    }),
                  ),
                  v.description("Provider of the repository's integration"),
                ),
                stackRoot: v.pipe(
                  v.string(),
                  v.description('Stack trace path prefix that the mapping replaces'),
                ),
                sourceRoot: v.pipe(
                  v.string(),
                  v.description('Repository path prefix that replaces the stack root'),
                ),
                defaultBranch: v.pipe(
                  v.nullable(v.string()),
                  v.description('Branch to link source files on'),
                ),
                automaticallyGenerated: v.pipe(
                  v.boolean(),
                  v.description('Whether Sentry created the mapping automatically'),
                ),
                hasCodeOwner: v.pipe(
                  v.boolean(),
                  v.description('Whether the mapping has a CODEOWNERS file linked'),
                ),
              }),
              v.description(
                'Code mapping of the CODEOWNERS file. Only set when expand includes codeMapping',
              ),
            ),
          ),
          ownershipSyntax: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'CODEOWNERS rules translated to Sentry ownership rules. Only set when expand includes ownershipSyntax',
              ),
            ),
          ),
          errors: v.optional(
            v.pipe(
              v.object({
                missing_user_emails: v.pipe(
                  v.array(v.string()),
                  v.description('Email owners in the CODEOWNERS file with no matching Sentry user'),
                ),
                missing_external_users: v.pipe(
                  v.array(v.string()),
                  v.description('User owners in the CODEOWNERS file with no external user mapping'),
                ),
                missing_external_teams: v.pipe(
                  v.array(v.string()),
                  v.description('Team owners in the CODEOWNERS file with no external team mapping'),
                ),
                teams_without_access: v.pipe(
                  v.array(v.string()),
                  v.description(
                    "Teams in the CODEOWNERS file that don't have access to the project",
                  ),
                ),
                users_without_access: v.pipe(
                  v.array(v.string()),
                  v.description(
                    "Users in the CODEOWNERS file who aren't members of a team with access to the project",
                  ),
                ),
              }),
              v.description(
                "Owners that couldn't be associated, by reason. Only set when expand includes errors",
              ),
            ),
          ),
          schema: v.optional(
            v.pipe(
              v.union([
                v.object({
                  $version: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Version of the ownership rules schema'),
                  ),
                  rules: v.pipe(
                    v.array(
                      v.object({
                        matcher: v.pipe(
                          v.object({
                            type: v.pipe(
                              v.string(),
                              v.description(
                                'What the rule matches on, path, module, url, codeowners or tags.<key>',
                              ),
                            ),
                            pattern: v.pipe(
                              v.string(),
                              v.description('Pattern the value is matched against'),
                            ),
                          }),
                          v.description('What the rule matches'),
                        ),
                        owners: v.pipe(
                          v.array(
                            v.pipe(
                              v.object({
                                type: v.pipe(
                                  v.string(),
                                  v.description('Whether the owner is a user or a team'),
                                ),
                                name: v.pipe(
                                  v.string(),
                                  v.description('Email of the user, or slug of the team'),
                                ),
                                id: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description(
                                      'ID of the user or team. Only set when the owner was resolved',
                                    ),
                                  ),
                                ),
                              }),
                              v.description(
                                'Owner as it appears in the API response (after identifier->name rename).',
                              ),
                            ),
                          ),
                          v.description('Owners the rule assigns'),
                        ),
                      }),
                    ),
                    v.description('Ownership rules, in order'),
                  ),
                }),
                v.pipe(
                  v.object({}),
                  v.description(
                    'Legacy CODEOWNERS records can have an empty schema before it is built.',
                  ),
                ),
              ]),
              v.description(
                'Parsed rules of the CODEOWNERS file. Only set when expand includes hasTargetingContext',
              ),
            ),
          ),
          codeOwnersUrl: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'URL of the CODEOWNERS file in the repository, or unknown. Only set when expand includes hasTargetingContext',
              ),
            ),
          ),
          id: v.pipe(v.string(), v.description('ID of the CODEOWNERS record')),
          raw: v.pipe(v.string(), v.description('Contents of the CODEOWNERS file')),
          dateCreated: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the CODEOWNERS file was added (ISO 8601)'),
          ),
          dateUpdated: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the record was last updated (ISO 8601)'),
          ),
          dateSynced: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'When the file was last synced from the repository (ISO 8601). Null when it was never synced',
            ),
          ),
          codeMappingId: v.pipe(
            v.string(),
            v.description('ID of the code mapping of the CODEOWNERS file'),
          ),
          provider: v.pipe(
            v.string(),
            v.description("Provider of the repository's integration, such as github, or unknown"),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugCodeowners: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        raw: v.pipe(v.string(), v.description('The raw contents of the CODEOWNERS file.')),
        codeMappingId: v.pipe(
          v.string(),
          v.description(
            'The ID of the code mapping used to translate repository paths to stack trace paths.',
          ),
        ),
      }),
    )
    .output(
      v.object({
        codeMapping: v.optional(
          v.pipe(
            v.object({
              id: v.pipe(v.string(), v.description('ID of the code mapping')),
              projectId: v.pipe(v.string(), v.description('ID of the project')),
              projectSlug: v.pipe(v.string(), v.description('Slug of the project')),
              repoId: v.pipe(v.string(), v.description('ID of the repository')),
              repoName: v.pipe(v.string(), v.description('Name of the repository')),
              integrationId: v.pipe(
                v.nullable(v.string()),
                v.description("ID of the repository's integration"),
              ),
              provider: v.pipe(
                v.nullable(
                  v.object({
                    key: v.pipe(
                      v.string(),
                      v.description('Key of the integration provider, such as github'),
                    ),
                    slug: v.pipe(
                      v.string(),
                      v.description('Slug of the integration provider, same as key'),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('Display name of the integration provider'),
                    ),
                    canAdd: v.pipe(
                      v.boolean(),
                      v.description('Whether the integration can be installed from Sentry'),
                    ),
                    canDisable: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the integration must be uninstalled from the provider instead of in Sentry',
                      ),
                    ),
                    features: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Features the integration provider supports, such as issue-basic or commits',
                      ),
                    ),
                    aspects: v.pipe(
                      v.partial(
                        v.object({
                          alerts: v.pipe(
                            v.array(
                              v.object({
                                type: v.pipe(
                                  v.string(),
                                  v.description('Style of the alert, such as warning'),
                                ),
                                icon: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Icon shown with the alert, such as icon-warning-sm',
                                  ),
                                ),
                                text: v.pipe(
                                  v.string(),
                                  v.description('Text of the alert, in Markdown'),
                                ),
                              }),
                            ),
                            v.description('Alerts shown during setup'),
                          ),
                          configure_integration: v.pipe(
                            v.object({
                              title: v.pipe(
                                v.string(),
                                v.description('Title of the configuration step'),
                              ),
                            }),
                            v.description('Configuration step after install'),
                          ),
                          directEnable: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the integration is enabled without an install flow',
                            ),
                          ),
                          disable_dialog: v.pipe(
                            v.object({
                              actionText: v.pipe(
                                v.string(),
                                v.description("Label of the dialog's confirm button"),
                              ),
                              body: v.pipe(v.string(), v.description('Text of the dialog')),
                            }),
                            v.description('Dialog shown before the integration is disabled'),
                          ),
                          externalInstall: v.pipe(
                            v.object({
                              url: v.pipe(
                                v.string(),
                                v.description(
                                  'URL to install the integration from, such as a marketplace',
                                ),
                              ),
                              buttonText: v.pipe(
                                v.string(),
                                v.description('Label of the install button'),
                              ),
                              noticeText: v.pipe(
                                v.string(),
                                v.description('Notice shown before the user leaves Sentry'),
                              ),
                            }),
                            v.description(
                              "Where to install the integration when it's installed outside Sentry",
                            ),
                          ),
                          removal_dialog: v.pipe(
                            v.object({
                              actionText: v.pipe(
                                v.string(),
                                v.description("Label of the dialog's confirm button"),
                              ),
                              body: v.pipe(v.string(), v.description('Text of the dialog')),
                            }),
                            v.description('Dialog shown before the integration is removed'),
                          ),
                        }),
                      ),
                      v.description(
                        'Extra provider details shown during setup, such as alerts and configuration instructions',
                      ),
                    ),
                  }),
                ),
                v.description("Provider of the repository's integration"),
              ),
              stackRoot: v.pipe(
                v.string(),
                v.description('Stack trace path prefix that the mapping replaces'),
              ),
              sourceRoot: v.pipe(
                v.string(),
                v.description('Repository path prefix that replaces the stack root'),
              ),
              defaultBranch: v.pipe(
                v.nullable(v.string()),
                v.description('Branch to link source files on'),
              ),
              automaticallyGenerated: v.pipe(
                v.boolean(),
                v.description('Whether Sentry created the mapping automatically'),
              ),
              hasCodeOwner: v.pipe(
                v.boolean(),
                v.description('Whether the mapping has a CODEOWNERS file linked'),
              ),
            }),
            v.description(
              'Code mapping of the CODEOWNERS file. Only set when expand includes codeMapping',
            ),
          ),
        ),
        ownershipSyntax: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'CODEOWNERS rules translated to Sentry ownership rules. Only set when expand includes ownershipSyntax',
            ),
          ),
        ),
        errors: v.optional(
          v.pipe(
            v.object({
              missing_user_emails: v.pipe(
                v.array(v.string()),
                v.description('Email owners in the CODEOWNERS file with no matching Sentry user'),
              ),
              missing_external_users: v.pipe(
                v.array(v.string()),
                v.description('User owners in the CODEOWNERS file with no external user mapping'),
              ),
              missing_external_teams: v.pipe(
                v.array(v.string()),
                v.description('Team owners in the CODEOWNERS file with no external team mapping'),
              ),
              teams_without_access: v.pipe(
                v.array(v.string()),
                v.description("Teams in the CODEOWNERS file that don't have access to the project"),
              ),
              users_without_access: v.pipe(
                v.array(v.string()),
                v.description(
                  "Users in the CODEOWNERS file who aren't members of a team with access to the project",
                ),
              ),
            }),
            v.description(
              "Owners that couldn't be associated, by reason. Only set when expand includes errors",
            ),
          ),
        ),
        schema: v.optional(
          v.pipe(
            v.union([
              v.object({
                $version: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Version of the ownership rules schema'),
                ),
                rules: v.pipe(
                  v.array(
                    v.object({
                      matcher: v.pipe(
                        v.object({
                          type: v.pipe(
                            v.string(),
                            v.description(
                              'What the rule matches on, path, module, url, codeowners or tags.<key>',
                            ),
                          ),
                          pattern: v.pipe(
                            v.string(),
                            v.description('Pattern the value is matched against'),
                          ),
                        }),
                        v.description('What the rule matches'),
                      ),
                      owners: v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              type: v.pipe(
                                v.string(),
                                v.description('Whether the owner is a user or a team'),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Email of the user, or slug of the team'),
                              ),
                              id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    'ID of the user or team. Only set when the owner was resolved',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Owner as it appears in the API response (after identifier->name rename).',
                            ),
                          ),
                        ),
                        v.description('Owners the rule assigns'),
                      ),
                    }),
                  ),
                  v.description('Ownership rules, in order'),
                ),
              }),
              v.pipe(
                v.object({}),
                v.description(
                  'Legacy CODEOWNERS records can have an empty schema before it is built.',
                ),
              ),
            ]),
            v.description(
              'Parsed rules of the CODEOWNERS file. Only set when expand includes hasTargetingContext',
            ),
          ),
        ),
        codeOwnersUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL of the CODEOWNERS file in the repository, or unknown. Only set when expand includes hasTargetingContext',
            ),
          ),
        ),
        id: v.pipe(v.string(), v.description('ID of the CODEOWNERS record')),
        raw: v.pipe(v.string(), v.description('Contents of the CODEOWNERS file')),
        dateCreated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the CODEOWNERS file was added (ISO 8601)'),
        ),
        dateUpdated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the record was last updated (ISO 8601)'),
        ),
        dateSynced: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'When the file was last synced from the repository (ISO 8601). Null when it was never synced',
          ),
        ),
        codeMappingId: v.pipe(
          v.string(),
          v.description('ID of the code mapping of the CODEOWNERS file'),
        ),
        provider: v.pipe(
          v.string(),
          v.description("Provider of the repository's integration, such as github, or unknown"),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        codeowners_id: v.string(),
      }),
    )
    .output(
      v.object({
        codeMapping: v.optional(
          v.pipe(
            v.object({
              id: v.pipe(v.string(), v.description('ID of the code mapping')),
              projectId: v.pipe(v.string(), v.description('ID of the project')),
              projectSlug: v.pipe(v.string(), v.description('Slug of the project')),
              repoId: v.pipe(v.string(), v.description('ID of the repository')),
              repoName: v.pipe(v.string(), v.description('Name of the repository')),
              integrationId: v.pipe(
                v.nullable(v.string()),
                v.description("ID of the repository's integration"),
              ),
              provider: v.pipe(
                v.nullable(
                  v.object({
                    key: v.pipe(
                      v.string(),
                      v.description('Key of the integration provider, such as github'),
                    ),
                    slug: v.pipe(
                      v.string(),
                      v.description('Slug of the integration provider, same as key'),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('Display name of the integration provider'),
                    ),
                    canAdd: v.pipe(
                      v.boolean(),
                      v.description('Whether the integration can be installed from Sentry'),
                    ),
                    canDisable: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the integration must be uninstalled from the provider instead of in Sentry',
                      ),
                    ),
                    features: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Features the integration provider supports, such as issue-basic or commits',
                      ),
                    ),
                    aspects: v.pipe(
                      v.partial(
                        v.object({
                          alerts: v.pipe(
                            v.array(
                              v.object({
                                type: v.pipe(
                                  v.string(),
                                  v.description('Style of the alert, such as warning'),
                                ),
                                icon: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Icon shown with the alert, such as icon-warning-sm',
                                  ),
                                ),
                                text: v.pipe(
                                  v.string(),
                                  v.description('Text of the alert, in Markdown'),
                                ),
                              }),
                            ),
                            v.description('Alerts shown during setup'),
                          ),
                          configure_integration: v.pipe(
                            v.object({
                              title: v.pipe(
                                v.string(),
                                v.description('Title of the configuration step'),
                              ),
                            }),
                            v.description('Configuration step after install'),
                          ),
                          directEnable: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the integration is enabled without an install flow',
                            ),
                          ),
                          disable_dialog: v.pipe(
                            v.object({
                              actionText: v.pipe(
                                v.string(),
                                v.description("Label of the dialog's confirm button"),
                              ),
                              body: v.pipe(v.string(), v.description('Text of the dialog')),
                            }),
                            v.description('Dialog shown before the integration is disabled'),
                          ),
                          externalInstall: v.pipe(
                            v.object({
                              url: v.pipe(
                                v.string(),
                                v.description(
                                  'URL to install the integration from, such as a marketplace',
                                ),
                              ),
                              buttonText: v.pipe(
                                v.string(),
                                v.description('Label of the install button'),
                              ),
                              noticeText: v.pipe(
                                v.string(),
                                v.description('Notice shown before the user leaves Sentry'),
                              ),
                            }),
                            v.description(
                              "Where to install the integration when it's installed outside Sentry",
                            ),
                          ),
                          removal_dialog: v.pipe(
                            v.object({
                              actionText: v.pipe(
                                v.string(),
                                v.description("Label of the dialog's confirm button"),
                              ),
                              body: v.pipe(v.string(), v.description('Text of the dialog')),
                            }),
                            v.description('Dialog shown before the integration is removed'),
                          ),
                        }),
                      ),
                      v.description(
                        'Extra provider details shown during setup, such as alerts and configuration instructions',
                      ),
                    ),
                  }),
                ),
                v.description("Provider of the repository's integration"),
              ),
              stackRoot: v.pipe(
                v.string(),
                v.description('Stack trace path prefix that the mapping replaces'),
              ),
              sourceRoot: v.pipe(
                v.string(),
                v.description('Repository path prefix that replaces the stack root'),
              ),
              defaultBranch: v.pipe(
                v.nullable(v.string()),
                v.description('Branch to link source files on'),
              ),
              automaticallyGenerated: v.pipe(
                v.boolean(),
                v.description('Whether Sentry created the mapping automatically'),
              ),
              hasCodeOwner: v.pipe(
                v.boolean(),
                v.description('Whether the mapping has a CODEOWNERS file linked'),
              ),
            }),
            v.description(
              'Code mapping of the CODEOWNERS file. Only set when expand includes codeMapping',
            ),
          ),
        ),
        ownershipSyntax: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'CODEOWNERS rules translated to Sentry ownership rules. Only set when expand includes ownershipSyntax',
            ),
          ),
        ),
        errors: v.optional(
          v.pipe(
            v.object({
              missing_user_emails: v.pipe(
                v.array(v.string()),
                v.description('Email owners in the CODEOWNERS file with no matching Sentry user'),
              ),
              missing_external_users: v.pipe(
                v.array(v.string()),
                v.description('User owners in the CODEOWNERS file with no external user mapping'),
              ),
              missing_external_teams: v.pipe(
                v.array(v.string()),
                v.description('Team owners in the CODEOWNERS file with no external team mapping'),
              ),
              teams_without_access: v.pipe(
                v.array(v.string()),
                v.description("Teams in the CODEOWNERS file that don't have access to the project"),
              ),
              users_without_access: v.pipe(
                v.array(v.string()),
                v.description(
                  "Users in the CODEOWNERS file who aren't members of a team with access to the project",
                ),
              ),
            }),
            v.description(
              "Owners that couldn't be associated, by reason. Only set when expand includes errors",
            ),
          ),
        ),
        schema: v.optional(
          v.pipe(
            v.union([
              v.object({
                $version: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Version of the ownership rules schema'),
                ),
                rules: v.pipe(
                  v.array(
                    v.object({
                      matcher: v.pipe(
                        v.object({
                          type: v.pipe(
                            v.string(),
                            v.description(
                              'What the rule matches on, path, module, url, codeowners or tags.<key>',
                            ),
                          ),
                          pattern: v.pipe(
                            v.string(),
                            v.description('Pattern the value is matched against'),
                          ),
                        }),
                        v.description('What the rule matches'),
                      ),
                      owners: v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              type: v.pipe(
                                v.string(),
                                v.description('Whether the owner is a user or a team'),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Email of the user, or slug of the team'),
                              ),
                              id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    'ID of the user or team. Only set when the owner was resolved',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Owner as it appears in the API response (after identifier->name rename).',
                            ),
                          ),
                        ),
                        v.description('Owners the rule assigns'),
                      ),
                    }),
                  ),
                  v.description('Ownership rules, in order'),
                ),
              }),
              v.pipe(
                v.object({}),
                v.description(
                  'Legacy CODEOWNERS records can have an empty schema before it is built.',
                ),
              ),
            ]),
            v.description(
              'Parsed rules of the CODEOWNERS file. Only set when expand includes hasTargetingContext',
            ),
          ),
        ),
        codeOwnersUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL of the CODEOWNERS file in the repository, or unknown. Only set when expand includes hasTargetingContext',
            ),
          ),
        ),
        id: v.pipe(v.string(), v.description('ID of the CODEOWNERS record')),
        raw: v.pipe(v.string(), v.description('Contents of the CODEOWNERS file')),
        dateCreated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the CODEOWNERS file was added (ISO 8601)'),
        ),
        dateUpdated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the record was last updated (ISO 8601)'),
        ),
        dateSynced: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'When the file was last synced from the repository (ISO 8601). Null when it was never synced',
          ),
        ),
        codeMappingId: v.pipe(
          v.string(),
          v.description('ID of the code mapping of the CODEOWNERS file'),
        ),
        provider: v.pipe(
          v.string(),
          v.description("Provider of the repository's integration, such as github, or unknown"),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        codeowners_id: v.string(),
        raw: v.optional(
          v.pipe(v.string(), v.description('The raw contents of the CODEOWNERS file.')),
        ),
        codeMappingId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the code mapping used to translate repository paths to stack trace paths.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        codeMapping: v.optional(
          v.pipe(
            v.object({
              id: v.pipe(v.string(), v.description('ID of the code mapping')),
              projectId: v.pipe(v.string(), v.description('ID of the project')),
              projectSlug: v.pipe(v.string(), v.description('Slug of the project')),
              repoId: v.pipe(v.string(), v.description('ID of the repository')),
              repoName: v.pipe(v.string(), v.description('Name of the repository')),
              integrationId: v.pipe(
                v.nullable(v.string()),
                v.description("ID of the repository's integration"),
              ),
              provider: v.pipe(
                v.nullable(
                  v.object({
                    key: v.pipe(
                      v.string(),
                      v.description('Key of the integration provider, such as github'),
                    ),
                    slug: v.pipe(
                      v.string(),
                      v.description('Slug of the integration provider, same as key'),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('Display name of the integration provider'),
                    ),
                    canAdd: v.pipe(
                      v.boolean(),
                      v.description('Whether the integration can be installed from Sentry'),
                    ),
                    canDisable: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the integration must be uninstalled from the provider instead of in Sentry',
                      ),
                    ),
                    features: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Features the integration provider supports, such as issue-basic or commits',
                      ),
                    ),
                    aspects: v.pipe(
                      v.partial(
                        v.object({
                          alerts: v.pipe(
                            v.array(
                              v.object({
                                type: v.pipe(
                                  v.string(),
                                  v.description('Style of the alert, such as warning'),
                                ),
                                icon: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Icon shown with the alert, such as icon-warning-sm',
                                  ),
                                ),
                                text: v.pipe(
                                  v.string(),
                                  v.description('Text of the alert, in Markdown'),
                                ),
                              }),
                            ),
                            v.description('Alerts shown during setup'),
                          ),
                          configure_integration: v.pipe(
                            v.object({
                              title: v.pipe(
                                v.string(),
                                v.description('Title of the configuration step'),
                              ),
                            }),
                            v.description('Configuration step after install'),
                          ),
                          directEnable: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the integration is enabled without an install flow',
                            ),
                          ),
                          disable_dialog: v.pipe(
                            v.object({
                              actionText: v.pipe(
                                v.string(),
                                v.description("Label of the dialog's confirm button"),
                              ),
                              body: v.pipe(v.string(), v.description('Text of the dialog')),
                            }),
                            v.description('Dialog shown before the integration is disabled'),
                          ),
                          externalInstall: v.pipe(
                            v.object({
                              url: v.pipe(
                                v.string(),
                                v.description(
                                  'URL to install the integration from, such as a marketplace',
                                ),
                              ),
                              buttonText: v.pipe(
                                v.string(),
                                v.description('Label of the install button'),
                              ),
                              noticeText: v.pipe(
                                v.string(),
                                v.description('Notice shown before the user leaves Sentry'),
                              ),
                            }),
                            v.description(
                              "Where to install the integration when it's installed outside Sentry",
                            ),
                          ),
                          removal_dialog: v.pipe(
                            v.object({
                              actionText: v.pipe(
                                v.string(),
                                v.description("Label of the dialog's confirm button"),
                              ),
                              body: v.pipe(v.string(), v.description('Text of the dialog')),
                            }),
                            v.description('Dialog shown before the integration is removed'),
                          ),
                        }),
                      ),
                      v.description(
                        'Extra provider details shown during setup, such as alerts and configuration instructions',
                      ),
                    ),
                  }),
                ),
                v.description("Provider of the repository's integration"),
              ),
              stackRoot: v.pipe(
                v.string(),
                v.description('Stack trace path prefix that the mapping replaces'),
              ),
              sourceRoot: v.pipe(
                v.string(),
                v.description('Repository path prefix that replaces the stack root'),
              ),
              defaultBranch: v.pipe(
                v.nullable(v.string()),
                v.description('Branch to link source files on'),
              ),
              automaticallyGenerated: v.pipe(
                v.boolean(),
                v.description('Whether Sentry created the mapping automatically'),
              ),
              hasCodeOwner: v.pipe(
                v.boolean(),
                v.description('Whether the mapping has a CODEOWNERS file linked'),
              ),
            }),
            v.description(
              'Code mapping of the CODEOWNERS file. Only set when expand includes codeMapping',
            ),
          ),
        ),
        ownershipSyntax: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'CODEOWNERS rules translated to Sentry ownership rules. Only set when expand includes ownershipSyntax',
            ),
          ),
        ),
        errors: v.optional(
          v.pipe(
            v.object({
              missing_user_emails: v.pipe(
                v.array(v.string()),
                v.description('Email owners in the CODEOWNERS file with no matching Sentry user'),
              ),
              missing_external_users: v.pipe(
                v.array(v.string()),
                v.description('User owners in the CODEOWNERS file with no external user mapping'),
              ),
              missing_external_teams: v.pipe(
                v.array(v.string()),
                v.description('Team owners in the CODEOWNERS file with no external team mapping'),
              ),
              teams_without_access: v.pipe(
                v.array(v.string()),
                v.description("Teams in the CODEOWNERS file that don't have access to the project"),
              ),
              users_without_access: v.pipe(
                v.array(v.string()),
                v.description(
                  "Users in the CODEOWNERS file who aren't members of a team with access to the project",
                ),
              ),
            }),
            v.description(
              "Owners that couldn't be associated, by reason. Only set when expand includes errors",
            ),
          ),
        ),
        schema: v.optional(
          v.pipe(
            v.union([
              v.object({
                $version: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Version of the ownership rules schema'),
                ),
                rules: v.pipe(
                  v.array(
                    v.object({
                      matcher: v.pipe(
                        v.object({
                          type: v.pipe(
                            v.string(),
                            v.description(
                              'What the rule matches on, path, module, url, codeowners or tags.<key>',
                            ),
                          ),
                          pattern: v.pipe(
                            v.string(),
                            v.description('Pattern the value is matched against'),
                          ),
                        }),
                        v.description('What the rule matches'),
                      ),
                      owners: v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              type: v.pipe(
                                v.string(),
                                v.description('Whether the owner is a user or a team'),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Email of the user, or slug of the team'),
                              ),
                              id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    'ID of the user or team. Only set when the owner was resolved',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Owner as it appears in the API response (after identifier->name rename).',
                            ),
                          ),
                        ),
                        v.description('Owners the rule assigns'),
                      ),
                    }),
                  ),
                  v.description('Ownership rules, in order'),
                ),
              }),
              v.pipe(
                v.object({}),
                v.description(
                  'Legacy CODEOWNERS records can have an empty schema before it is built.',
                ),
              ),
            ]),
            v.description(
              'Parsed rules of the CODEOWNERS file. Only set when expand includes hasTargetingContext',
            ),
          ),
        ),
        codeOwnersUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL of the CODEOWNERS file in the repository, or unknown. Only set when expand includes hasTargetingContext',
            ),
          ),
        ),
        id: v.pipe(v.string(), v.description('ID of the CODEOWNERS record')),
        raw: v.pipe(v.string(), v.description('Contents of the CODEOWNERS file')),
        dateCreated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the CODEOWNERS file was added (ISO 8601)'),
        ),
        dateUpdated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the record was last updated (ISO 8601)'),
        ),
        dateSynced: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description(
            'When the file was last synced from the repository (ISO 8601). Null when it was never synced',
          ),
        ),
        codeMappingId: v.pipe(
          v.string(),
          v.description('ID of the code mapping of the CODEOWNERS file'),
        ),
        provider: v.pipe(
          v.string(),
          v.description("Provider of the repository's integration, such as github, or unknown"),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        codeowners_id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFilters: t.procedure
    .input(v.object({ organization_id_or_slug: v.string(), project_id_or_slug: v.string() }))
    .output(
      v.array(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The ID of the filter.'),
            v.metadata({ readOnly: true }),
          ),
          dataType: v.pipe(
            v.picklist(['all', 'error', 'log', 'metric', 'span']),
            v.description(
              'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
            ),
          ),
          conditions: v.pipe(
            v.array(
              v.object({
                type: v.pipe(
                  v.picklist([
                    'error_type',
                    'error_message',
                    'log_message',
                    'metric_name',
                    'release',
                    'environment',
                    'ip_address',
                    'geo_country_code',
                  ]),
                  v.description(
                    'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
                  ),
                ),
                operator: v.optional(
                  v.pipe(
                    v.picklist([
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
                    ]),
                    v.description(
                      'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                    ),
                  ),
                ),
                value: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
                  ),
                ),
              }),
            ),
            v.description(
              "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
            ),
          ),
          dateCreated: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the filter was created.'),
            v.metadata({ readOnly: true }),
          ),
          dateUpdated: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the filter was last changed.'),
            v.metadata({ readOnly: true }),
          ),
          legacyFilter: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
            ),
            v.metadata({ readOnly: true }),
          ),
          name: v.optional(
            v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
              v.description('A human-readable label for the filter.'),
            ),
          ),
          active: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether the filter drops matching data. An inactive filter is kept but ignored.',
              ),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFilters: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        id: v.pipe(
          v.string(),
          v.description('The ID of the filter.'),
          v.metadata({ readOnly: true }),
        ),
        dataType: v.pipe(
          v.picklist(['all', 'error', 'log', 'metric', 'span']),
          v.description(
            'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
          ),
        ),
        conditions: v.pipe(
          v.array(
            v.object({
              type: v.pipe(
                v.picklist([
                  'error_type',
                  'error_message',
                  'log_message',
                  'metric_name',
                  'release',
                  'environment',
                  'ip_address',
                  'geo_country_code',
                ]),
                v.description(
                  'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
                ),
              ),
              operator: v.optional(
                v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                  ),
                ),
              ),
              value: v.pipe(
                v.array(v.string()),
                v.description(
                  'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
                ),
              ),
            }),
          ),
          v.description(
            "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          ),
        ),
        dateCreated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the filter was created.'),
          v.metadata({ readOnly: true }),
        ),
        dateUpdated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the filter was last changed.'),
          v.metadata({ readOnly: true }),
        ),
        legacyFilter: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description('A human-readable label for the filter.'),
          ),
        ),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the filter drops matching data. An inactive filter is kept but ignored.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the filter.'),
          v.metadata({ readOnly: true }),
        ),
        dataType: v.pipe(
          v.picklist(['all', 'error', 'log', 'metric', 'span']),
          v.description(
            'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
          ),
        ),
        conditions: v.pipe(
          v.array(
            v.object({
              type: v.pipe(
                v.picklist([
                  'error_type',
                  'error_message',
                  'log_message',
                  'metric_name',
                  'release',
                  'environment',
                  'ip_address',
                  'geo_country_code',
                ]),
                v.description(
                  'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
                ),
              ),
              operator: v.optional(
                v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                  ),
                ),
              ),
              value: v.pipe(
                v.array(v.string()),
                v.description(
                  'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
                ),
              ),
            }),
          ),
          v.description(
            "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          ),
        ),
        dateCreated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the filter was created.'),
          v.metadata({ readOnly: true }),
        ),
        dateUpdated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the filter was last changed.'),
          v.metadata({ readOnly: true }),
        ),
        legacyFilter: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description('A human-readable label for the filter.'),
          ),
        ),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the filter drops matching data. An inactive filter is kept but ignored.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        filter_id: v.string(),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the filter.'),
          v.metadata({ readOnly: true }),
        ),
        dataType: v.pipe(
          v.picklist(['all', 'error', 'log', 'metric', 'span']),
          v.description(
            'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
          ),
        ),
        conditions: v.pipe(
          v.array(
            v.object({
              type: v.pipe(
                v.picklist([
                  'error_type',
                  'error_message',
                  'log_message',
                  'metric_name',
                  'release',
                  'environment',
                  'ip_address',
                  'geo_country_code',
                ]),
                v.description(
                  'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
                ),
              ),
              operator: v.optional(
                v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                  ),
                ),
              ),
              value: v.pipe(
                v.array(v.string()),
                v.description(
                  'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
                ),
              ),
            }),
          ),
          v.description(
            "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          ),
        ),
        dateCreated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the filter was created.'),
          v.metadata({ readOnly: true }),
        ),
        dateUpdated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the filter was last changed.'),
          v.metadata({ readOnly: true }),
        ),
        legacyFilter: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description('A human-readable label for the filter.'),
          ),
        ),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the filter drops matching data. An inactive filter is kept but ignored.',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        filter_id: v.string(),
        id: v.pipe(
          v.string(),
          v.description('The ID of the filter.'),
          v.metadata({ readOnly: true }),
        ),
        dataType: v.pipe(
          v.picklist(['all', 'error', 'log', 'metric', 'span']),
          v.description(
            'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
          ),
        ),
        conditions: v.pipe(
          v.array(
            v.object({
              type: v.pipe(
                v.picklist([
                  'error_type',
                  'error_message',
                  'log_message',
                  'metric_name',
                  'release',
                  'environment',
                  'ip_address',
                  'geo_country_code',
                ]),
                v.description(
                  'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
                ),
              ),
              operator: v.optional(
                v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                  ),
                ),
              ),
              value: v.pipe(
                v.array(v.string()),
                v.description(
                  'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
                ),
              ),
            }),
          ),
          v.description(
            "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          ),
        ),
        dateCreated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the filter was created.'),
          v.metadata({ readOnly: true }),
        ),
        dateUpdated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the filter was last changed.'),
          v.metadata({ readOnly: true }),
        ),
        legacyFilter: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description('A human-readable label for the filter.'),
          ),
        ),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the filter drops matching data. An inactive filter is kept but ignored.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('The ID of the filter.'),
          v.metadata({ readOnly: true }),
        ),
        dataType: v.pipe(
          v.picklist(['all', 'error', 'log', 'metric', 'span']),
          v.description(
            'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
          ),
        ),
        conditions: v.pipe(
          v.array(
            v.object({
              type: v.pipe(
                v.picklist([
                  'error_type',
                  'error_message',
                  'log_message',
                  'metric_name',
                  'release',
                  'environment',
                  'ip_address',
                  'geo_country_code',
                ]),
                v.description(
                  'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
                ),
              ),
              operator: v.optional(
                v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
                  ),
                ),
              ),
              value: v.pipe(
                v.array(v.string()),
                v.description(
                  'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
                ),
              ),
            }),
          ),
          v.description(
            "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          ),
        ),
        dateCreated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the filter was created.'),
          v.metadata({ readOnly: true }),
        ),
        dateUpdated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the filter was last changed.'),
          v.metadata({ readOnly: true }),
        ),
        legacyFilter: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            v.description('A human-readable label for the filter.'),
          ),
        ),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the filter drops matching data. An inactive filter is kept but ignored.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        filter_id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironments: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        visibility: v.optional(v.picklist(['all', 'hidden', 'visible']), 'visible'),
      }),
    )
    .output(
      v.array(
        v.object({
          id: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.description('ID of the environment'),
          ),
          name: v.pipe(v.string(), v.description('Name of the environment')),
          isHidden: v.pipe(
            v.boolean(),
            v.description('Whether the environment is hidden in the project'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironments: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        environmentNames: v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(1000)),
          v.description('List of environment names to update. Maximum 1000.'),
        ),
        isHidden: v.pipe(
          v.boolean(),
          v.description('Specify `true` to hide or `false` to show the specified environments.'),
        ),
      }),
    )
    .output(
      v.array(
        v.object({
          id: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.description('ID of the environment'),
          ),
          name: v.pipe(v.string(), v.description('Name of the environment')),
          isHidden: v.pipe(
            v.boolean(),
            v.description('Whether the environment is hidden in the project'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironment: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        environment: v.string(),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('ID of the environment')),
        name: v.pipe(v.string(), v.description('Name of the environment')),
        isHidden: v.pipe(
          v.boolean(),
          v.description('Whether the environment is hidden in the project'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironment: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        environment: v.string(),
        isHidden: v.pipe(
          v.boolean(),
          v.description(
            'Specify `true` to make the environment visible or `false` to make the environment hidden.',
          ),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('ID of the environment')),
        name: v.pipe(v.string(), v.description('Name of the environment')),
        isHidden: v.pipe(
          v.boolean(),
          v.description('Whether the environment is hidden in the project'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEvents: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        statsPeriod: v.optional(v.string()),
        statsPeriodStart: v.optional(v.string()),
        statsPeriodEnd: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        full: v.optional(v.boolean(), false),
        sample: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.array(
        v.object({
          id: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
            v.description('ID of the event'),
          ),
          'event.type': v.pipe(
            v.string(),
            v.description('Event type, such as error, default or transaction'),
          ),
          groupID: v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^[0-9]+$/))),
            v.description('ID of the issue the event belongs to'),
          ),
          eventID: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
            v.description('ID of the event'),
          ),
          projectID: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
            v.description('ID of the project the event belongs to'),
          ),
          message: v.pipe(v.string(), v.description('Event message')),
          title: v.pipe(v.string(), v.description('Event title')),
          location: v.pipe(
            v.nullable(v.string()),
            v.description('Source location of the event, such as a file and line'),
          ),
          culprit: v.pipe(
            v.nullable(v.string()),
            v.description('Function or module that caused the event'),
          ),
          user: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  id: v.pipe(v.nullable(v.string()), v.description('ID the SDK sent for the user')),
                  email: v.pipe(v.nullable(v.string()), v.description('Email address of the user')),
                  username: v.pipe(v.nullable(v.string()), v.description('Username of the user')),
                  ip_address: v.pipe(
                    v.nullable(v.string()),
                    v.description('IP address of the user'),
                  ),
                  name: v.pipe(v.nullable(v.string()), v.description('Name of the user')),
                  geo: v.pipe(
                    v.nullable(v.record(v.string(), v.string())),
                    v.description(
                      'Location of the user, with keys such as country_code, city and region',
                    ),
                  ),
                  data: v.pipe(
                    v.nullable(v.record(v.string(), v.any())),
                    v.description('Extra data the SDK sent about the user'),
                  ),
                }),
              ),
            ),
            v.description('User context of the event'),
          ),
          tags: v.pipe(
            v.array(
              v.object({
                query: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Search query that matches this tag\'s user, such as user.email:"user@example.com". Only set for user tags',
                    ),
                  ),
                ),
                key: v.pipe(v.string(), v.description('Tag key')),
                value: v.pipe(v.string(), v.description('Tag value')),
              }),
            ),
            v.description('Tags attached to the event'),
          ),
          platform: v.pipe(
            v.nullable(v.string()),
            v.description('Platform of the event, such as python or javascript'),
          ),
          dateCreated: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the event occurred (ISO 8601)'),
          ),
          crashFile: v.pipe(
            v.nullable(v.string()),
            v.description('Crash report attachment of the event, if any'),
          ),
          metadata: v.pipe(
            v.partial(
              v.object({
                title: v.pipe(
                  v.string(),
                  v.description('Title of default and issue platform events'),
                ),
                value: v.pipe(
                  v.string(),
                  v.description('Exception value, or the subtitle of an issue'),
                ),
                type: v.pipe(v.string(), v.description('Exception type of error events')),
                synthetic: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
                  ),
                ),
                filename: v.pipe(
                  v.string(),
                  v.description('File of the frame where the error happened'),
                ),
                function: v.pipe(
                  v.string(),
                  v.description('Function of the frame where the error happened'),
                ),
                message: v.pipe(
                  v.string(),
                  v.description('Message of default, security and feedback events'),
                ),
                uri: v.pipe(v.string(), v.description('URI that a CSP report blocked')),
                directive: v.pipe(v.string(), v.description('CSP directive that was violated')),
                origin: v.pipe(
                  v.string(),
                  v.description('Host name of HPKP, Expect-CT and Expect-Staple reports'),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('Name of the person who sent user feedback'),
                ),
                contact_email: v.pipe(
                  v.string(),
                  v.description('Email of the person who sent user feedback'),
                ),
                source: v.pipe(
                  v.string(),
                  v.description('Where user feedback came from, such as a widget'),
                ),
                in_app_frame_mix: v.pipe(
                  v.string(),
                  v.description('Whether the stacktrace has in-app frames, system frames or both'),
                ),
                stripped_crash: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether a crash report was dropped because the issue already stores the most allowed',
                  ),
                ),
                sdk: v.pipe(
                  v.object({
                    name: v.pipe(v.string(), v.description('Name of the SDK, or unknown')),
                    name_normalized: v.pipe(
                      v.string(),
                      v.description('Name of the SDK, normalized for grouping'),
                    ),
                  }),
                  v.description("SDK of the issue's first event"),
                ),
                severity: v.pipe(
                  v.number(),
                  v.description("Severity score of the issue's first event"),
                ),
                severity_reason: v.pipe(
                  v.string(),
                  v.description('Why the severity score is what it is'),
                ),
                initial_priority: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Priority the issue was created with'),
                ),
              }),
            ),
            v.description('Event metadata'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        event_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
        environment: v.optional(v.array(v.string())),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        statsPeriod: v.optional(v.string()),
        statsPeriodStart: v.optional(v.string()),
        statsPeriodEnd: v.optional(v.string()),
        collapse: v.optional(v.array(v.literal('adjacentEvents'))),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)), v.description('ID of the event')),
        groupID: v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^[0-9]+$/))),
          v.description('ID of the issue the event belongs to'),
        ),
        eventID: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
          v.description('ID of the event'),
        ),
        projectID: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/)),
          v.description('ID of the project the event belongs to'),
        ),
        message: v.pipe(v.nullable(v.string()), v.description('Event message')),
        title: v.pipe(v.string(), v.description('Event title')),
        location: v.pipe(
          v.nullable(v.string()),
          v.description('Source location of the event, such as a file and line'),
        ),
        platform: v.pipe(
          v.nullable(v.string()),
          v.description('Platform of the event, such as python or javascript'),
        ),
        dateReceived: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When Sentry received the event (ISO 8601)'),
        ),
        size: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Size of the event payload in bytes'),
        ),
        entries: v.pipe(
          v.array(v.any()),
          v.description(
            'Event interfaces, such as exception, breadcrumbs and request, each with a type and data',
          ),
        ),
        dist: v.pipe(
          v.nullable(v.string()),
          v.description('Distribution of the release the event was sent with'),
        ),
        packages: v.pipe(
          v.record(v.string(), v.nullable(v.string())),
          v.description(
            'Modules loaded when the event occurred, keyed by module name with their versions',
          ),
        ),
        type: v.pipe(
          v.picklist([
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
          ]),
          v.description('Event type, such as error, default or transaction'),
        ),
        metadata: v.pipe(
          v.partial(
            v.object({
              title: v.pipe(
                v.string(),
                v.description('Title of default and issue platform events'),
              ),
              value: v.pipe(
                v.string(),
                v.description('Exception value, or the subtitle of an issue'),
              ),
              type: v.pipe(v.string(), v.description('Exception type of error events')),
              synthetic: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
                ),
              ),
              filename: v.pipe(
                v.string(),
                v.description('File of the frame where the error happened'),
              ),
              function: v.pipe(
                v.string(),
                v.description('Function of the frame where the error happened'),
              ),
              message: v.pipe(
                v.string(),
                v.description('Message of default, security and feedback events'),
              ),
              uri: v.pipe(v.string(), v.description('URI that a CSP report blocked')),
              directive: v.pipe(v.string(), v.description('CSP directive that was violated')),
              origin: v.pipe(
                v.string(),
                v.description('Host name of HPKP, Expect-CT and Expect-Staple reports'),
              ),
              name: v.pipe(v.string(), v.description('Name of the person who sent user feedback')),
              contact_email: v.pipe(
                v.string(),
                v.description('Email of the person who sent user feedback'),
              ),
              source: v.pipe(
                v.string(),
                v.description('Where user feedback came from, such as a widget'),
              ),
              in_app_frame_mix: v.pipe(
                v.string(),
                v.description('Whether the stacktrace has in-app frames, system frames or both'),
              ),
              stripped_crash: v.pipe(
                v.boolean(),
                v.description(
                  'Whether a crash report was dropped because the issue already stores the most allowed',
                ),
              ),
              sdk: v.pipe(
                v.object({
                  name: v.pipe(v.string(), v.description('Name of the SDK, or unknown')),
                  name_normalized: v.pipe(
                    v.string(),
                    v.description('Name of the SDK, normalized for grouping'),
                  ),
                }),
                v.description("SDK of the issue's first event"),
              ),
              severity: v.pipe(
                v.number(),
                v.description("Severity score of the issue's first event"),
              ),
              severity_reason: v.pipe(
                v.string(),
                v.description('Why the severity score is what it is'),
              ),
              initial_priority: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Priority the issue was created with'),
              ),
            }),
          ),
          v.description('Event metadata'),
        ),
        occurrence: v.pipe(
          v.union([
            v.pipe(
              v.object({
                id: v.pipe(v.string(), v.description('ID of the occurrence')),
                projectId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('ID of the project'),
                ),
                eventId: v.pipe(
                  v.string(),
                  v.description('ID of the event the occurrence belongs to'),
                ),
                fingerprint: v.pipe(
                  v.array(v.string()),
                  v.description('Fingerprint that groups the occurrence into an issue'),
                ),
                issueTitle: v.pipe(v.string(), v.description('Title of the issue')),
                subtitle: v.pipe(v.string(), v.description('Subtitle of the issue')),
                resourceId: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'ID of the resource the occurrence is about, such as a monitor. Null when not set',
                  ),
                ),
                evidenceDisplay: v.pipe(
                  v.array(
                    v.object({
                      name: v.pipe(v.string(), v.description('Name of the evidence')),
                      value: v.pipe(v.string(), v.description('Value of the evidence')),
                      important: v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether to show the evidence first. At most one evidence of an occurrence is important',
                        ),
                      ),
                    }),
                  ),
                  v.description('Evidence to show on the issue'),
                ),
                detectionTime: v.pipe(
                  v.number(),
                  v.description('When the problem was detected, as a Unix timestamp in seconds'),
                ),
                level: v.pipe(
                  v.nullable(v.string()),
                  v.description('Level of the occurrence, such as error or warning'),
                ),
                culprit: v.pipe(v.nullable(v.string()), v.description('Culprit of the occurrence')),
                assignee: v.pipe(
                  v.nullable(v.string()),
                  v.description('Actor the issue is assigned to, such as user:1 or team:1'),
                ),
                priority: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('Initial priority of the issue: 25 low, 50 medium or 75 high'),
                ),
                type: v.pipe(
                  v.literal(8001),
                  v.description('Group type ID of metric issues, always 8001'),
                ),
                evidenceData: v.pipe(
                  v.object({
                    detectorId: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('ID of the detector that created the occurrence'),
                    ),
                    alertId: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description(
                        "ID of the metric alert rule the detector replaces. Null when there's none",
                      ),
                    ),
                    value: v.pipe(
                      v.union([
                        v.number(),
                        v.object({
                          value: v.pipe(
                            v.number(),
                            v.description('Metric value the anomaly detection model scored'),
                          ),
                          sourceId: v.pipe(
                            v.string(),
                            v.description('ID of the data source that produced the value'),
                          ),
                          subscriptionId: v.pipe(
                            v.string(),
                            v.description('ID of the query subscription that produced the value'),
                          ),
                          timestamp: v.pipe(
                            v.string(),
                            v.description('When the value was measured'),
                          ),
                        }),
                        v.nullable(v.null()),
                      ]),
                      v.description(
                        'Metric value that triggered the detector, or the anomaly detection result for dynamic detectors',
                      ),
                    ),
                    dataPacketSourceId: v.pipe(
                      v.string(),
                      v.description('ID of the query subscription that sent the data'),
                    ),
                    conditions: v.pipe(
                      v.array(
                        v.object({
                          id: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('ID of the detector condition'),
                          ),
                          type: v.pipe(
                            v.string(),
                            v.description(
                              'Type of the condition, such as gt, lt or anomaly_detection',
                            ),
                          ),
                          comparison: v.pipe(
                            v.union([
                              v.number(),
                              v.object({
                                sensitivity: v.pipe(
                                  v.picklist(['low', 'medium', 'high']),
                                  v.description('How sensitive the anomaly detection is'),
                                ),
                                seasonality: v.pipe(
                                  v.picklist([
                                    'auto',
                                    'hourly',
                                    'daily',
                                    'weekly',
                                    'hourly_daily',
                                    'hourly_weekly',
                                    'hourly_daily_weekly',
                                    'daily_weekly',
                                  ]),
                                  v.description('Seasonality the anomaly detection model uses'),
                                ),
                                thresholdType: v.pipe(
                                  v.union([v.literal(0), v.literal(1), v.literal(2)]),
                                  v.description(
                                    'Direction of anomalies to detect: 0 above, 1 below, 2 above and below',
                                  ),
                                ),
                              }),
                            ]),
                            v.description(
                              'Threshold the value is compared with, or the anomaly detection settings for an anomaly_detection condition',
                            ),
                          ),
                          conditionResult: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Priority the detector reports when the condition matches: 0 ok, 25 low, 50 medium or 75 high',
                            ),
                          ),
                        }),
                      ),
                      v.description('Conditions of the detector'),
                    ),
                    config: v.pipe(
                      v.object({
                        detectionType: v.pipe(
                          v.picklist(['static', 'percent', 'dynamic']),
                          v.description(
                            'How the detector evaluates the metric: static thresholds, percent change or dynamic anomaly detection',
                          ),
                        ),
                        comparisonDelta: v.optional(
                          v.pipe(
                            v.nullable(v.pipe(v.number(), v.integer())),
                            v.description(
                              'Time window in seconds that a percent change detector compares with',
                            ),
                          ),
                        ),
                      }),
                      v.description('Configuration of the detector'),
                    ),
                    dataSources: v.pipe(
                      v.array(
                        v.object({
                          id: v.pipe(v.string(), v.description('ID of the data source')),
                          organizationId: v.pipe(
                            v.string(),
                            v.description('ID of the organization'),
                          ),
                          type: v.pipe(
                            v.string(),
                            v.description(
                              'Type of the data source, such as snuba_query_subscription',
                            ),
                          ),
                          sourceId: v.pipe(
                            v.string(),
                            v.description(
                              'ID of the source object, such as the query subscription',
                            ),
                          ),
                          queryObj: v.pipe(
                            v.object({
                              id: v.pipe(v.string(), v.description('ID of the query subscription')),
                              status: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Status of the subscription: 0 active, 1 creating, 2 updating, 3 deleting or 4 disabled',
                                ),
                              ),
                              subscription: v.pipe(
                                v.nullable(v.string()),
                                v.description(
                                  "ID of the subscription in Snuba. Null while it's being created",
                                ),
                              ),
                              snubaQuery: v.pipe(
                                v.object({
                                  id: v.pipe(v.string(), v.description('ID of the query')),
                                  dataset: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Dataset the query runs on, such as events or events_analytics_platform',
                                    ),
                                  ),
                                  query: v.pipe(
                                    v.string(),
                                    v.description('Search query that filters the data'),
                                  ),
                                  aggregate: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Aggregate function the query computes, such as count()',
                                    ),
                                  ),
                                  timeWindow: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Time window of the query in seconds'),
                                  ),
                                  environment: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'Environment the query is limited to. Null for all environments',
                                    ),
                                  ),
                                  eventTypes: v.pipe(
                                    v.array(v.string()),
                                    v.description(
                                      'Event types the query includes, such as error or transaction',
                                    ),
                                  ),
                                  extrapolationMode: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'How sampled data is extrapolated, unknown, none, client_and_server_weighted or server_weighted. Null when not set',
                                    ),
                                  ),
                                }),
                                v.description('Query the subscription runs'),
                              ),
                            }),
                            v.description('Query subscription the data source reads'),
                          ),
                        }),
                      ),
                      v.description('Data sources of the detector'),
                    ),
                  }),
                  v.description('Detector and query that created the occurrence'),
                ),
              }),
              v.description(
                'A metric issue occurrence. `evidenceData` describes the detector and query that fired.',
              ),
            ),
            v.pipe(
              v.object({
                id: v.pipe(v.string(), v.description('ID of the occurrence')),
                projectId: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('ID of the project'),
                ),
                eventId: v.pipe(
                  v.string(),
                  v.description('ID of the event the occurrence belongs to'),
                ),
                fingerprint: v.pipe(
                  v.array(v.string()),
                  v.description('Fingerprint that groups the occurrence into an issue'),
                ),
                issueTitle: v.pipe(v.string(), v.description('Title of the issue')),
                subtitle: v.pipe(v.string(), v.description('Subtitle of the issue')),
                resourceId: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'ID of the resource the occurrence is about, such as a monitor. Null when not set',
                  ),
                ),
                evidenceDisplay: v.pipe(
                  v.array(
                    v.object({
                      name: v.pipe(v.string(), v.description('Name of the evidence')),
                      value: v.pipe(v.string(), v.description('Value of the evidence')),
                      important: v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether to show the evidence first. At most one evidence of an occurrence is important',
                        ),
                      ),
                    }),
                  ),
                  v.description('Evidence to show on the issue'),
                ),
                detectionTime: v.pipe(
                  v.number(),
                  v.description('When the problem was detected, as a Unix timestamp in seconds'),
                ),
                level: v.pipe(
                  v.nullable(v.string()),
                  v.description('Level of the occurrence, such as error or warning'),
                ),
                culprit: v.pipe(v.nullable(v.string()), v.description('Culprit of the occurrence')),
                assignee: v.pipe(
                  v.nullable(v.string()),
                  v.description('Actor the issue is assigned to, such as user:1 or team:1'),
                ),
                priority: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('Initial priority of the issue: 25 low, 50 medium or 75 high'),
                ),
                type: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Group type ID of the occurrence'),
                ),
                evidenceData: v.pipe(
                  v.record(v.string(), v.any()),
                  v.description('Data of the occurrence. Its keys depend on the group type'),
                ),
              }),
              v.description('An issue occurrence of any type. `evidenceData` keys are camelCase.'),
            ),
            v.nullable(v.null()),
          ]),
          v.description(
            'Issue occurrence data for events in non-error issues, such as performance issues. Null otherwise',
          ),
        ),
        _meta: v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            "Metadata about changes Sentry made to the event's fields, such as data scrubbing or trimming",
          ),
        ),
        user: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                id: v.pipe(v.nullable(v.string()), v.description('ID the SDK sent for the user')),
                email: v.pipe(v.nullable(v.string()), v.description('Email address of the user')),
                username: v.pipe(v.nullable(v.string()), v.description('Username of the user')),
                ip_address: v.pipe(v.nullable(v.string()), v.description('IP address of the user')),
                name: v.pipe(v.nullable(v.string()), v.description('Name of the user')),
                geo: v.pipe(
                  v.nullable(v.record(v.string(), v.string())),
                  v.description(
                    'Location of the user, with keys such as country_code, city and region',
                  ),
                ),
                data: v.pipe(
                  v.nullable(v.record(v.string(), v.any())),
                  v.description('Extra data the SDK sent about the user'),
                ),
              }),
            ),
          ),
          v.description('User context of the event'),
        ),
        tags: v.pipe(
          v.array(
            v.object({
              query: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Search query that matches this tag\'s user, such as user.email:"user@example.com". Only set for user tags',
                  ),
                ),
              ),
              key: v.pipe(v.string(), v.description('Tag key')),
              value: v.pipe(v.string(), v.description('Tag value')),
            }),
          ),
          v.description('Tags attached to the event'),
        ),
        contexts: v.pipe(
          v.nullable(
            v.record(
              v.string(),
              v.union([
                v.pipe(
                  v.looseObject({
                    app_build: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('Internal build ID as it appears on the platform.'),
                      ),
                    ),
                    app_identifier: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Version-independent application identifier, often a dotted bundle ID.',
                        ),
                      ),
                    ),
                    app_memory: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(0n),
                            v.maxValue(18446744073709551615n),
                            v.minValue(0n),
                          ),
                          v.string(),
                          v.nullable(v.null()),
                        ]),
                        v.description('Amount of memory used by the application in bytes.'),
                      ),
                    ),
                    app_name: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('Application name as it appears on the platform.'),
                      ),
                    ),
                    app_start_time: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Start time of the app.\n\n Formatted UTC timestamp when the user started the application.',
                        ),
                      ),
                    ),
                    app_version: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('Application version as it appears on the platform.'),
                      ),
                    ),
                    build_type: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'String identifying the kind of build. For example, `testflight`.',
                        ),
                      ),
                    ),
                    device_app_hash: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('Application-specific device identifier.'),
                      ),
                    ),
                    in_foreground: v.optional(
                      v.pipe(
                        v.nullable(v.boolean()),
                        v.description(
                          "A flag indicating whether the app is in foreground or not. An app is in foreground when it's visible to the user.",
                        ),
                      ),
                    ),
                    view_names: v.optional(
                      v.pipe(
                        v.nullable(v.array(v.nullable(v.string()))),
                        v.description('The names of the currently visible views.'),
                      ),
                    ),
                    type: v.pipe(v.literal('app'), v.description('Type of the context')),
                  }),
                  v.description(
                    'Application information.\n\n App context describes the application. As opposed to the runtime, this is the actual\n application that was running and carries metadata about the current session.',
                  ),
                ),
                v.pipe(
                  v.looseObject({
                    name: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('Display name of the browser application.'),
                      ),
                    ),
                    version: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('Version string of the browser.'),
                      ),
                    ),
                    type: v.pipe(v.literal('browser'), v.description('Type of the context')),
                  }),
                  v.description('Web browser information.'),
                ),
                v.looseObject({
                  type: v.pipe(v.literal('default'), v.description('Type of the context')),
                }),
                v.pipe(
                  v.looseObject({
                    arch: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('Native cpu architecture of the device.'),
                      ),
                    ),
                    battery_level: v.optional(
                      v.pipe(
                        v.union([v.number(), v.string(), v.nullable(v.null())]),
                        v.description(
                          'Current battery level in %.\n\n If the device has a battery, this can be a floating point value defining the battery level\n (in the range 0-100).',
                        ),
                      ),
                    ),
                    battery_status: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          "Status of the device's battery.\n\n For example, `Unknown`, `Charging`, `Discharging`, `NotCharging`, `Full`.",
                        ),
                      ),
                    ),
                    boot_time: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('Indicator when the device was booted.'),
                      ),
                    ),
                    brand: v.optional(
                      v.pipe(v.nullable(v.string()), v.description('Brand of the device.')),
                    ),
                    charging: v.optional(
                      v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Whether the device was charging or not.'),
                      ),
                    ),
                    cpu_description: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'CPU description.\n\n For example, Intel(R) Core(TM)2 Quad CPU Q6600 @ 2.40GHz.',
                        ),
                      ),
                    ),
                    device_type: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Kind of device the application is running on.\n\n For example, `Unknown`, `Handheld`, `Console`, `Desktop`.',
                        ),
                      ),
                    ),
                    device_unique_identifier: v.optional(
                      v.pipe(v.nullable(v.string()), v.description('Unique device identifier.')),
                    ),
                    external_free_storage: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(0n),
                            v.maxValue(18446744073709551615n),
                            v.minValue(0n),
                          ),
                          v.string(),
                          v.nullable(v.null()),
                        ]),
                        v.description(
                          'Free size of the attached external storage in bytes (eg: android SDK card).',
                        ),
                      ),
                    ),
                    external_storage_size: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(0n),
                            v.maxValue(18446744073709551615n),
                            v.minValue(0n),
                          ),
                          v.string(),
                          v.nullable(v.null()),
                        ]),
                        v.description(
                          'Total size of the attached external storage in bytes (eg: android SDK card).',
                        ),
                      ),
                    ),
                    family: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Family of the device model.\n\n This is usually the common part of model names across generations. For instance, `iPhone`\n would be a reasonable family, so would be `Samsung Galaxy`.',
                        ),
                      ),
                    ),
                    free_memory: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(0n),
                            v.maxValue(18446744073709551615n),
                            v.minValue(0n),
                          ),
                          v.string(),
                          v.nullable(v.null()),
                        ]),
                        v.description('How much memory is still available in bytes.'),
                      ),
                    ),
                    free_storage: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(0n),
                            v.maxValue(18446744073709551615n),
                            v.minValue(0n),
                          ),
                          v.string(),
                          v.nullable(v.null()),
                        ]),
                        v.description('How much storage is free in bytes.'),
                      ),
                    ),
                    locale: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('ISO 639-1 code of the locale the device is set to.'),
                      ),
                    ),
                    low_memory: v.optional(
                      v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Whether the device was low on memory.'),
                      ),
                    ),
                    manufacturer: v.optional(
                      v.pipe(v.nullable(v.string()), v.description('Manufacturer of the device.')),
                    ),
                    memory_size: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(0n),
                            v.maxValue(18446744073709551615n),
                            v.minValue(0n),
                          ),
                          v.string(),
                          v.nullable(v.null()),
                        ]),
                        v.description('Total memory available in bytes.'),
                      ),
                    ),
                    model: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Device model.\n\n This, for example, can be `Samsung Galaxy S3`.',
                        ),
                      ),
                    ),
                    model_id: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Device model (internal identifier).\n\n An internal hardware revision to identify the device exactly.',
                        ),
                      ),
                    ),
                    name: v.optional(
                      v.pipe(v.nullable(v.string()), v.description('Name of the device.')),
                    ),
                    online: v.optional(
                      v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Whether the device was online or not.'),
                      ),
                    ),
                    orientation: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Current screen orientation.\n\n This can be a string `portrait` or `landscape` to define the orientation of a device.',
                        ),
                      ),
                    ),
                    processor_count: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(0n),
                            v.maxValue(18446744073709551615n),
                            v.minValue(0n),
                          ),
                          v.string(),
                          v.nullable(v.null()),
                        ]),
                        v.description('Number of "logical processors".\n\n For example, 8.'),
                      ),
                    ),
                    processor_frequency: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(0n),
                            v.maxValue(18446744073709551615n),
                            v.minValue(0n),
                          ),
                          v.string(),
                          v.nullable(v.null()),
                        ]),
                        v.description(
                          'Processor frequency in MHz.\n\n Note that the actual CPU frequency might vary depending on current load and\n power conditions, especially on low-powered devices like phones and laptops.',
                        ),
                      ),
                    ),
                    screen_density: v.optional(
                      v.pipe(
                        v.union([v.number(), v.string(), v.nullable(v.null())]),
                        v.description('Device screen density.'),
                      ),
                    ),
                    screen_dpi: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(0n),
                            v.maxValue(18446744073709551615n),
                            v.minValue(0n),
                          ),
                          v.string(),
                          v.nullable(v.null()),
                        ]),
                        v.description('Screen density as dots-per-inch.'),
                      ),
                    ),
                    screen_height_pixels: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(0n),
                            v.maxValue(18446744073709551615n),
                            v.minValue(0n),
                          ),
                          v.string(),
                          v.nullable(v.null()),
                        ]),
                        v.description('Height of the screen in pixels.'),
                      ),
                    ),
                    screen_resolution: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('Device screen resolution.\n\n (e.g.: 800x600, 3040x1444)'),
                      ),
                    ),
                    screen_width_pixels: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(0n),
                            v.maxValue(18446744073709551615n),
                            v.minValue(0n),
                          ),
                          v.string(),
                          v.nullable(v.null()),
                        ]),
                        v.description('Width of the screen in pixels.'),
                      ),
                    ),
                    simulator: v.optional(
                      v.pipe(v.nullable(v.boolean()), v.description('Simulator/prod indicator.')),
                    ),
                    storage_size: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(0n),
                            v.maxValue(18446744073709551615n),
                            v.minValue(0n),
                          ),
                          v.string(),
                          v.nullable(v.null()),
                        ]),
                        v.description('Total storage size of the device in bytes.'),
                      ),
                    ),
                    supports_accelerometer: v.optional(
                      v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Whether the accelerometer is available on the device.'),
                      ),
                    ),
                    supports_audio: v.optional(
                      v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Whether audio is available on the device.'),
                      ),
                    ),
                    supports_gyroscope: v.optional(
                      v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Whether the gyroscope is available on the device.'),
                      ),
                    ),
                    supports_location_service: v.optional(
                      v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Whether location support is available on the device.'),
                      ),
                    ),
                    supports_vibration: v.optional(
                      v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Whether vibration is available on the device.'),
                      ),
                    ),
                    timezone: v.optional(
                      v.pipe(v.nullable(v.string()), v.description('Timezone of the device.')),
                    ),
                    usable_memory: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(0n),
                            v.maxValue(18446744073709551615n),
                            v.minValue(0n),
                          ),
                          v.string(),
                          v.nullable(v.null()),
                        ]),
                        v.description('How much memory is usable for the app in bytes.'),
                      ),
                    ),
                    uuid: v.optional(
                      v.pipe(
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                            ),
                          ),
                        ),
                        v.description('UUID of the device.'),
                      ),
                    ),
                    type: v.pipe(v.literal('device'), v.description('Type of the context')),
                  }),
                  v.description(
                    'Device information.\n\n Device context describes the device that caused the event. This is most appropriate for mobile\n applications.',
                  ),
                ),
                v.pipe(
                  v.looseObject({
                    api_type: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The device low-level API type.\n\n Examples: `"Apple Metal"` or `"Direct3D11"`',
                        ),
                      ),
                    ),
                    graphics_shader_level: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Approximate "shader capability" level of the graphics device.\n\n For Example: Shader Model 2.0, OpenGL ES 3.0, Metal / OpenGL ES 3.1, 27 (unknown)',
                        ),
                      ),
                    ),
                    id: v.optional(
                      v.pipe(
                        v.union([v.pipe(v.number(), v.integer()), v.string()]),
                        v.description('The PCI identifier of the graphics device.'),
                      ),
                    ),
                    max_texture_size: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(0n),
                            v.maxValue(18446744073709551615n),
                            v.minValue(0n),
                          ),
                          v.string(),
                          v.nullable(v.null()),
                        ]),
                        v.description(
                          'Largest size of a texture that is supported by the graphics hardware.\n\n For Example: 16384',
                        ),
                      ),
                    ),
                    memory_size: v.optional(
                      v.pipe(
                        v.union([
                          v.pipe(
                            v.union([
                              v.bigint(),
                              v.pipe(v.number(), v.integer()),
                              v.pipe(v.string(), v.regex(/^-?\d+$/)),
                            ]),
                            v.transform((input) => BigInt(input)),
                            v.minValue(0n),
                            v.maxValue(18446744073709551615n),
                            v.minValue(0n),
                          ),
                          v.string(),
                          v.nullable(v.null()),
                        ]),
                        v.description('The total GPU memory available in Megabytes.'),
                      ),
                    ),
                    multi_threaded_rendering: v.optional(
                      v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Whether the GPU has multi-threaded rendering or not.'),
                      ),
                    ),
                    name: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('The name of the graphics device.'),
                      ),
                    ),
                    npot_support: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('The Non-Power-Of-Two support.'),
                      ),
                    ),
                    supports_compute_shaders: v.optional(
                      v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Whether compute shaders are available on the device.'),
                      ),
                    ),
                    supports_draw_call_instancing: v.optional(
                      v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Whether GPU draw call instancing is supported.'),
                      ),
                    ),
                    supports_geometry_shaders: v.optional(
                      v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Whether geometry shaders are available on the device.'),
                      ),
                    ),
                    supports_ray_tracing: v.optional(
                      v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Whether ray tracing is available on the device.'),
                      ),
                    ),
                    vendor_id: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('The PCI vendor identifier of the graphics device.'),
                      ),
                    ),
                    vendor_name: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('The vendor name as reported by the graphics device.'),
                      ),
                    ),
                    version: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('The Version of the graphics device.'),
                      ),
                    ),
                    type: v.pipe(v.literal('gpu'), v.description('Type of the context')),
                  }),
                  v.description(
                    'GPU information.\n\n Example:\n\n ```json\n "gpu": {\n   "name": "AMD Radeon Pro 560",\n   "vendor_name": "Apple",\n   "memory_size": 4096,\n   "api_type": "Metal",\n   "multi_threaded_rendering": true,\n   "version": "Metal",\n   "npot_support": "Full"\n }\n ```',
                  ),
                ),
                v.pipe(
                  v.looseObject({
                    type: v.pipe(v.literal('monitor'), v.description('Type of the context')),
                  }),
                  v.description('Monitor information.'),
                ),
                v.pipe(
                  v.looseObject({
                    build: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('Internal build number of the operating system.'),
                      ),
                    ),
                    kernel_version: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Current kernel version.\n\n This is typically the entire output of the `uname` syscall.',
                        ),
                      ),
                    ),
                    name: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('Name of the operating system.'),
                      ),
                    ),
                    raw_description: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Unprocessed operating system info.\n\n An unprocessed description string obtained by the operating system. For some well-known\n runtimes, Sentry will attempt to parse `name` and `version` from this string, if they are\n not explicitly given.',
                        ),
                      ),
                    ),
                    rooted: v.optional(
                      v.pipe(
                        v.nullable(v.boolean()),
                        v.description('Indicator if the OS is rooted (mobile mostly).'),
                      ),
                    ),
                    version: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('Version of the operating system.'),
                      ),
                    ),
                    type: v.pipe(v.literal('os'), v.description('Type of the context')),
                  }),
                  v.description(
                    'Operating system information.\n\n OS context describes the operating system on which the event was created. In web contexts, this\n is the operating system of the browser (generally pulled from the User-Agent string).',
                  ),
                ),
                v.pipe(
                  v.looseObject({
                    attributes: v.optional(
                      v.pipe(
                        v.nullable(
                          v.record(
                            v.string(),
                            v.union([
                              v.string(),
                              v.boolean(),
                              v.pipe(v.number(), v.integer()),
                              v.number(),
                              v.array(
                                v.union([
                                  v.string(),
                                  v.boolean(),
                                  v.pipe(v.number(), v.integer()),
                                  v.number(),
                                ]),
                              ),
                            ]),
                          ),
                        ),
                        v.description(
                          'Attributes of the OpenTelemetry span that maps to a Sentry event.\n\n <https://github.com/open-telemetry/opentelemetry-proto/blob/724e427879e3d2bae2edc0218fff06e37b9eb46e/opentelemetry/proto/trace/v1/trace.proto#L174-L186>',
                        ),
                      ),
                    ),
                    resource: v.optional(
                      v.pipe(
                        v.nullable(
                          v.record(
                            v.string(),
                            v.union([
                              v.string(),
                              v.boolean(),
                              v.pipe(v.number(), v.integer()),
                              v.number(),
                              v.array(
                                v.union([
                                  v.string(),
                                  v.boolean(),
                                  v.pipe(v.number(), v.integer()),
                                  v.number(),
                                ]),
                              ),
                            ]),
                          ),
                        ),
                        v.description(
                          'Information about an OpenTelemetry resource.\n\n <https://github.com/open-telemetry/opentelemetry-proto/blob/724e427879e3d2bae2edc0218fff06e37b9eb46e/opentelemetry/proto/resource/v1/resource.proto>',
                        ),
                      ),
                    ),
                    type: v.pipe(v.literal('otel'), v.description('Type of the context')),
                  }),
                  v.description(
                    'OpenTelemetry Context\n\n If an event has this context, it was generated from an OpenTelemetry signal (trace, metric, log).',
                  ),
                ),
                v.pipe(
                  v.looseObject({
                    build: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Application build string, if it is separate from the version.',
                        ),
                      ),
                    ),
                    name: v.optional(
                      v.pipe(v.nullable(v.string()), v.description('Runtime name.')),
                    ),
                    raw_description: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Unprocessed runtime info.\n\n An unprocessed description string obtained by the runtime. For some well-known runtimes,\n Sentry will attempt to parse `name` and `version` from this string, if they are not\n explicitly given.',
                        ),
                      ),
                    ),
                    version: v.optional(
                      v.pipe(v.nullable(v.string()), v.description('Runtime version string.')),
                    ),
                    type: v.pipe(v.literal('runtime'), v.description('Type of the context')),
                  }),
                  v.description(
                    'Runtime information.\n\n Runtime context describes a runtime in more detail. Typically, this context is present in\n `contexts` multiple times if multiple runtimes are involved (for instance, if you have a\n JavaScript application running on top of JVM).',
                  ),
                ),
                v.pipe(
                  v.looseObject({
                    client_sample_rate: v.optional(
                      v.pipe(
                        v.union([v.number(), v.string(), v.nullable(v.null())]),
                        v.description(
                          "The client-side sample rate as reported in the envelope's `trace.sample_rate` header.\n\n The server takes this field from envelope headers and writes it back into the event. Clients\n should not ever send this value.",
                        ),
                      ),
                    ),
                    exclusive_time: v.optional(
                      v.pipe(
                        v.union([v.number(), v.string(), v.nullable(v.null())]),
                        v.description(
                          'The amount of time in milliseconds spent in this transaction span,\n excluding its immediate child spans.',
                        ),
                      ),
                    ),
                    op: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('Span type (see `OperationType` docs).'),
                      ),
                    ),
                    origin: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The origin of the trace indicates what created the trace (see [OriginType] docs).',
                        ),
                      ),
                    ),
                    parent_span_id: v.optional(
                      v.pipe(
                        v.union([v.string(), v.nullable(v.null())]),
                        v.description('The ID of the span enclosing this span.'),
                      ),
                    ),
                    sampled: v.optional(
                      v.pipe(
                        v.nullable(v.boolean()),
                        v.description(
                          'Track whether the trace connected to this event has been sampled entirely.\n\n This flag only applies to events with [`Error`] type that have an associated dynamic sampling context.',
                        ),
                      ),
                    ),
                    span_id: v.optional(
                      v.pipe(
                        v.union([v.string(), v.nullable(v.null())]),
                        v.description('The ID of the span.'),
                      ),
                    ),
                    status: v.optional(
                      v.pipe(
                        v.nullable(
                          v.picklist([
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
                        ),
                        v.description(
                          'Whether the trace failed or succeeded. Currently only used to indicate status of individual\n transactions.',
                        ),
                      ),
                    ),
                    trace_id: v.optional(
                      v.pipe(
                        v.union([v.string(), v.nullable(v.null())]),
                        v.description('The trace ID.'),
                      ),
                    ),
                    type: v.pipe(v.literal('trace'), v.description('Type of the context')),
                  }),
                  v.description('Trace context'),
                ),
                v.looseObject({
                  type: v.pipe(v.literal('unity'), v.description('Type of the context')),
                }),
              ]),
            ),
          ),
          v.description(
            'Contexts of the event, such as device, os, browser and runtime, keyed by alias',
          ),
        ),
        sdk: v.pipe(
          v.nullable(
            v.object({
              name: v.pipe(
                v.nullable(v.string()),
                v.description('Name of the SDK that sent the event, such as sentry.python'),
              ),
              version: v.pipe(v.nullable(v.string()), v.description('Version of the SDK')),
            }),
          ),
          v.description('SDK that sent the event'),
        ),
        context: v.pipe(
          v.nullable(v.record(v.string(), v.any())),
          v.description('Additional data sent with the event in its extra field'),
        ),
        errors: v.pipe(
          v.array(
            v.object({
              type: v.pipe(
                v.string(),
                v.description('Type of the processing error, such as invalid_data or js_no_source'),
              ),
              message: v.pipe(v.string(), v.description('Human-readable message of the error')),
              data: v.pipe(
                v.partial(
                  v.object({
                    name: v.pipe(
                      v.nullable(v.string()),
                      v.description('Affected key or path in the event'),
                    ),
                    message: v.pipe(
                      v.string(),
                      v.description('Details of the error from the processor that hit it'),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description("URL that couldn't be fetched, such as a source file"),
                    ),
                    image_path: v.pipe(
                      v.string(),
                      v.description('Path of the debug image the error is about'),
                    ),
                    image_name: v.pipe(
                      v.string(),
                      v.description('Name of the debug image the error is about'),
                    ),
                    image_uuid: v.pipe(
                      v.string(),
                      v.description('Debug ID of the image the error is about'),
                    ),
                    image_arch: v.pipe(
                      v.string(),
                      v.description('CPU architecture of the image the error is about'),
                    ),
                    symbolicator_type: v.pipe(
                      v.string(),
                      v.description('Error type Symbolicator reported, such as missing_source'),
                    ),
                    source: v.pipe(
                      v.string(),
                      v.description('Source file or URL the error is about'),
                    ),
                    sourcemap: v.pipe(v.string(), v.description('Source map the error is about')),
                    row: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description("Line of the location that couldn't be mapped"),
                    ),
                    column: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description("Column of the location that couldn't be mapped"),
                    ),
                    sdk_time: v.pipe(
                      v.string(),
                      v.description('Time the SDK reported, for clock drift errors'),
                    ),
                    server_time: v.pipe(
                      v.string(),
                      v.description('Time the server received the event, for clock drift errors'),
                    ),
                  }),
                ),
                v.description(
                  'Details of the error, such as the name of the invalid field. Other keys depend on the error type',
                ),
              ),
            }),
          ),
          v.description('Errors Sentry found while processing the event'),
        ),
        crashFile: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Crash report attachment of the event, if any'),
          ),
        ),
        culprit: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Function or module that caused the event')),
        ),
        dateCreated: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the event occurred (ISO 8601)'),
          ),
        ),
        fingerprints: v.optional(
          v.pipe(v.array(v.string()), v.description('Grouping hashes calculated for the event')),
        ),
        groupingConfig: v.optional(
          v.pipe(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('ID of the grouping config, such as newstyle:2026-01-20'),
              ),
              enhancements: v.pipe(
                v.string(),
                v.description('Stack trace rules of the project, as an encoded string'),
              ),
            }),
            v.description('Grouping configuration used to group the event'),
          ),
        ),
        startTimestamp: v.optional(
          v.pipe(
            v.number(),
            v.description('When the transaction started, as a Unix timestamp in seconds'),
          ),
        ),
        endTimestamp: v.optional(
          v.pipe(
            v.number(),
            v.description('When the transaction ended, as a Unix timestamp in seconds'),
          ),
        ),
        measurements: v.optional(
          v.pipe(
            v.nullable(
              v.record(
                v.string(),
                v.object({
                  value: v.pipe(v.number(), v.description('Measurement value')),
                  unit: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description('Unit of the measurement, such as millisecond'),
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'Measurements recorded for the transaction, such as web vitals, keyed by name',
            ),
          ),
        ),
        breakdowns: v.optional(
          v.pipe(
            v.nullable(
              v.record(
                v.string(),
                v.record(
                  v.string(),
                  v.object({
                    value: v.pipe(v.number(), v.description('Measurement value')),
                    unit: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('Unit of the measurement, such as millisecond'),
                      ),
                    ),
                  }),
                ),
              ),
            ),
            v.description('Span operation breakdowns for the transaction, keyed by breakdown name'),
          ),
        ),
        release: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Release ID')),
                commitCount: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of commits in the release'),
                ),
                data: v.pipe(
                  v.record(v.string(), v.any()),
                  v.description('Extra data stored on the release'),
                ),
                dateCreated: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('When the release was created (ISO 8601)'),
                ),
                dateReleased: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description('When the release went live (ISO 8601)'),
                ),
                deployCount: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of deploys of the release'),
                ),
                ref: v.pipe(
                  v.nullable(v.string()),
                  v.description('Version control reference, such as a commit SHA or tag'),
                ),
                lastCommit: v.pipe(
                  v.nullable(
                    v.object({
                      id: v.pipe(v.string(), v.description('Commit SHA')),
                      message: v.pipe(v.nullable(v.string()), v.description('Commit message')),
                      dateCreated: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('When the commit was made (ISO 8601)'),
                      ),
                      pullRequest: v.pipe(
                        v.nullable(
                          v.object({
                            id: v.pipe(
                              v.string(),
                              v.description('Number or key of the pull request in the provider'),
                            ),
                            title: v.pipe(
                              v.nullable(v.string()),
                              v.description('Title of the pull request'),
                            ),
                            message: v.pipe(
                              v.nullable(v.string()),
                              v.description('Description of the pull request'),
                            ),
                            dateCreated: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description('When Sentry recorded the pull request (ISO 8601)'),
                            ),
                            mergedAt: v.pipe(
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                              ),
                              v.description(
                                "When the pull request was merged (ISO 8601). Null when it isn't merged",
                              ),
                            ),
                            status: v.pipe(
                              v.nullable(
                                v.picklist(['merged', 'open', 'closed', 'draft', 'unknown']),
                              ),
                              v.description(
                                'State of the pull request: merged, open, closed, draft or unknown. Null when not known',
                              ),
                            ),
                            repository: v.pipe(
                              v.object({
                                url: v.optional(
                                  v.pipe(
                                    v.nullable(v.string()),
                                    v.description('URL of the repository'),
                                  ),
                                ),
                                provider: v.optional(
                                  v.pipe(
                                    v.record(v.string(), v.string()),
                                    v.description(
                                      'Provider of the repository, with its id and name',
                                    ),
                                  ),
                                ),
                                status: v.optional(
                                  v.pipe(
                                    v.picklist([
                                      'active',
                                      'disabled',
                                      'pending_deletion',
                                      'deletion_in_progress',
                                    ]),
                                    v.description('Status of the repository'),
                                  ),
                                ),
                                integrationId: v.optional(
                                  v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      "ID of the repository's integration. Null for repositories added without an integration",
                                    ),
                                  ),
                                ),
                                externalSlug: v.optional(
                                  v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'Identifier of the repository in the provider, such as owner/name',
                                    ),
                                  ),
                                ),
                                externalId: v.optional(
                                  v.pipe(
                                    v.nullable(v.string()),
                                    v.description('ID of the repository in the provider'),
                                  ),
                                ),
                                settings: v.optional(
                                  v.pipe(
                                    v.nullable(
                                      v.object({
                                        enabledCodeReview: v.pipe(
                                          v.boolean(),
                                          v.description(
                                            'Whether AI code review is on for the repository',
                                          ),
                                        ),
                                        codeReviewTriggers: v.pipe(
                                          v.array(v.string()),
                                          v.description(
                                            'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'Settings of the repository. Only set when expand includes settings. Null when it has none',
                                    ),
                                  ),
                                ),
                                id: v.pipe(v.string(), v.description('ID of the repository')),
                                name: v.pipe(
                                  v.string(),
                                  v.description('Name of the repository, such as owner/name'),
                                ),
                                dateCreated: v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  v.description(
                                    'When the repository was added to Sentry (ISO 8601)',
                                  ),
                                ),
                              }),
                              v.description('Repository of the pull request'),
                            ),
                            author: v.pipe(
                              v.union([
                                v.object({
                                  identities: v.optional(
                                    v.pipe(
                                      v.array(
                                        v.object({
                                          id: v.pipe(v.string(), v.description('SSO identity ID')),
                                          name: v.pipe(
                                            v.string(),
                                            v.description("User's identifier at the auth provider"),
                                          ),
                                          organization: v.pipe(
                                            v.object({
                                              slug: v.pipe(
                                                v.string(),
                                                v.description('Organization slug'),
                                              ),
                                              name: v.pipe(
                                                v.string(),
                                                v.description('Organization name'),
                                              ),
                                            }),
                                            v.description(
                                              'Organization the auth provider belongs to',
                                            ),
                                          ),
                                          provider: v.pipe(
                                            v.object({
                                              id: v.pipe(
                                                v.string(),
                                                v.description(
                                                  'Auth provider key, such as google or saml2',
                                                ),
                                              ),
                                              name: v.pipe(
                                                v.string(),
                                                v.description('Display name of the auth provider'),
                                              ),
                                            }),
                                            v.description('Auth provider of the identity'),
                                          ),
                                          dateVerified: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                              ),
                                            ),
                                            v.description(
                                              'When the identity was last verified by signing in through the auth provider',
                                            ),
                                          ),
                                          dateSynced: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                              ),
                                            ),
                                            v.description(
                                              'When the identity was last synced from the auth provider',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                                      ),
                                    ),
                                  ),
                                  avatar: v.optional(
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          avatarType: v.pipe(
                                            v.picklist(['letter_avatar', 'upload', 'gravatar']),
                                            v.description('Avatar type'),
                                          ),
                                          avatarUuid: v.pipe(
                                            v.nullable(
                                              v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
                                            ),
                                            v.description(
                                              'ID of the uploaded avatar image, or null',
                                            ),
                                          ),
                                          avatarUrl: v.pipe(
                                            v.nullable(v.string()),
                                            v.description(
                                              'URL of the avatar image, or null if none is set',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description('User avatar'),
                                    ),
                                  ),
                                  authenticators: v.optional(
                                    v.pipe(
                                      v.array(
                                        v.object({
                                          id: v.pipe(v.string(), v.description('Authenticator ID')),
                                          type: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Authenticator type, such as totp, sms, u2f or recovery',
                                            ),
                                          ),
                                          name: v.pipe(
                                            v.string(),
                                            v.description('Display name of the authenticator type'),
                                          ),
                                          dateCreated: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                              ),
                                            ),
                                            v.description('When the authenticator was added'),
                                          ),
                                          dateUsed: v.pipe(
                                            v.nullable(
                                              v.pipe(
                                                v.string(),
                                                v.regex(
                                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                                ),
                                              ),
                                            ),
                                            v.description(
                                              'When the authenticator was last used, or null',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'Two-factor authenticators of the user, without backup methods such as recovery codes',
                                      ),
                                    ),
                                  ),
                                  canReset2fa: v.optional(
                                    v.pipe(
                                      v.boolean(),
                                      v.description(
                                        "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                                      ),
                                    ),
                                  ),
                                  id: v.pipe(
                                    v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                                    v.description('User ID'),
                                  ),
                                  name: v.pipe(
                                    v.string(),
                                    v.description(
                                      "Display name: the user's name, or their email or username if no name is set",
                                    ),
                                  ),
                                  username: v.pipe(v.string(), v.description('Username')),
                                  email: v.pipe(v.string(), v.description('Primary email address')),
                                  avatarUrl: v.pipe(
                                    v.string(),
                                    v.description('Gravatar URL for the primary email address'),
                                  ),
                                  isActive: v.pipe(
                                    v.boolean(),
                                    v.description('Whether the account is active'),
                                  ),
                                  isSuspended: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      "Whether the account is suspended. Suspended users can't sign in",
                                    ),
                                  ),
                                  hasPasswordAuth: v.pipe(
                                    v.boolean(),
                                    v.description('Whether the user has a password set'),
                                  ),
                                  isManaged: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'Whether the account is managed, which stops the user from changing their username, password and similar details',
                                    ),
                                  ),
                                  dateJoined: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                    ),
                                    v.description('When the account was created'),
                                  ),
                                  lastLogin: v.pipe(
                                    v.nullable(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                        ),
                                      ),
                                    ),
                                    v.description('When the user last signed in, or null'),
                                  ),
                                  has2fa: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'Whether the user has two-factor authentication enabled',
                                    ),
                                  ),
                                  lastActive: v.pipe(
                                    v.nullable(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                        ),
                                      ),
                                    ),
                                    v.description('When the user was last active, or null'),
                                  ),
                                  isSuperuser: v.pipe(
                                    v.boolean(),
                                    v.description('Whether the user is a superuser'),
                                  ),
                                  isStaff: v.pipe(
                                    v.boolean(),
                                    v.description('Whether the user has staff status'),
                                  ),
                                  experiments: v.pipe(
                                    v.record(v.string(), v.string()),
                                    v.description('Deprecated. Always an empty object'),
                                  ),
                                  emails: v.pipe(
                                    v.array(
                                      v.object({
                                        id: v.pipe(v.string(), v.description('Email ID')),
                                        email: v.pipe(v.string(), v.description('Email address')),
                                        is_verified: v.pipe(
                                          v.boolean(),
                                          v.description('Whether the email address is verified'),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                                    ),
                                  ),
                                }),
                                v.object({
                                  name: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Commit author name'),
                                  ),
                                  email: v.pipe(v.string(), v.description('Commit author email')),
                                }),
                                v.pipe(
                                  v.object({}),
                                  v.description(
                                    "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                                  ),
                                ),
                              ]),
                              v.description(
                                'Author of the pull request, or an empty object when it has none',
                              ),
                            ),
                            externalUrl: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                "URL of the pull request in the provider, or null when the provider can't build one",
                              ),
                            ),
                          }),
                        ),
                        v.description('Pull request the commit belongs to'),
                      ),
                      suspectCommitType: v.pipe(
                        v.string(),
                        v.description(
                          'How the commit was found as a suspect commit: via commit in release or via SCM integration. Empty for other commits',
                        ),
                      ),
                      repository: v.optional(
                        v.pipe(
                          v.object({
                            url: v.optional(
                              v.pipe(
                                v.nullable(v.string()),
                                v.description('URL of the repository'),
                              ),
                            ),
                            provider: v.optional(
                              v.pipe(
                                v.record(v.string(), v.string()),
                                v.description('Provider of the repository, with its id and name'),
                              ),
                            ),
                            status: v.optional(
                              v.pipe(
                                v.picklist([
                                  'active',
                                  'disabled',
                                  'pending_deletion',
                                  'deletion_in_progress',
                                ]),
                                v.description('Status of the repository'),
                              ),
                            ),
                            integrationId: v.optional(
                              v.pipe(
                                v.nullable(v.string()),
                                v.description(
                                  "ID of the repository's integration. Null for repositories added without an integration",
                                ),
                              ),
                            ),
                            externalSlug: v.optional(
                              v.pipe(
                                v.nullable(v.string()),
                                v.description(
                                  'Identifier of the repository in the provider, such as owner/name',
                                ),
                              ),
                            ),
                            externalId: v.optional(
                              v.pipe(
                                v.nullable(v.string()),
                                v.description('ID of the repository in the provider'),
                              ),
                            ),
                            settings: v.optional(
                              v.pipe(
                                v.nullable(
                                  v.object({
                                    enabledCodeReview: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Whether AI code review is on for the repository',
                                      ),
                                    ),
                                    codeReviewTriggers: v.pipe(
                                      v.array(v.string()),
                                      v.description(
                                        'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Settings of the repository. Only set when expand includes settings. Null when it has none',
                                ),
                              ),
                            ),
                            id: v.pipe(v.string(), v.description('ID of the repository')),
                            name: v.pipe(
                              v.string(),
                              v.description('Name of the repository, such as owner/name'),
                            ),
                            dateCreated: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description('When the repository was added to Sentry (ISO 8601)'),
                            ),
                          }),
                          v.description('Repository the commit belongs to'),
                        ),
                      ),
                      author: v.optional(
                        v.pipe(
                          v.union([
                            v.object({
                              identities: v.optional(
                                v.pipe(
                                  v.array(
                                    v.object({
                                      id: v.pipe(v.string(), v.description('SSO identity ID')),
                                      name: v.pipe(
                                        v.string(),
                                        v.description("User's identifier at the auth provider"),
                                      ),
                                      organization: v.pipe(
                                        v.object({
                                          slug: v.pipe(
                                            v.string(),
                                            v.description('Organization slug'),
                                          ),
                                          name: v.pipe(
                                            v.string(),
                                            v.description('Organization name'),
                                          ),
                                        }),
                                        v.description('Organization the auth provider belongs to'),
                                      ),
                                      provider: v.pipe(
                                        v.object({
                                          id: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Auth provider key, such as google or saml2',
                                            ),
                                          ),
                                          name: v.pipe(
                                            v.string(),
                                            v.description('Display name of the auth provider'),
                                          ),
                                        }),
                                        v.description('Auth provider of the identity'),
                                      ),
                                      dateVerified: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                          ),
                                        ),
                                        v.description(
                                          'When the identity was last verified by signing in through the auth provider',
                                        ),
                                      ),
                                      dateSynced: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                          ),
                                        ),
                                        v.description(
                                          'When the identity was last synced from the auth provider',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                                  ),
                                ),
                              ),
                              avatar: v.optional(
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      avatarType: v.pipe(
                                        v.picklist(['letter_avatar', 'upload', 'gravatar']),
                                        v.description('Avatar type'),
                                      ),
                                      avatarUuid: v.pipe(
                                        v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                                        v.description('ID of the uploaded avatar image, or null'),
                                      ),
                                      avatarUrl: v.pipe(
                                        v.nullable(v.string()),
                                        v.description(
                                          'URL of the avatar image, or null if none is set',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('User avatar'),
                                ),
                              ),
                              authenticators: v.optional(
                                v.pipe(
                                  v.array(
                                    v.object({
                                      id: v.pipe(v.string(), v.description('Authenticator ID')),
                                      type: v.pipe(
                                        v.string(),
                                        v.description(
                                          'Authenticator type, such as totp, sms, u2f or recovery',
                                        ),
                                      ),
                                      name: v.pipe(
                                        v.string(),
                                        v.description('Display name of the authenticator type'),
                                      ),
                                      dateCreated: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                          ),
                                        ),
                                        v.description('When the authenticator was added'),
                                      ),
                                      dateUsed: v.pipe(
                                        v.nullable(
                                          v.pipe(
                                            v.string(),
                                            v.regex(
                                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                            ),
                                          ),
                                        ),
                                        v.description(
                                          'When the authenticator was last used, or null',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'Two-factor authenticators of the user, without backup methods such as recovery codes',
                                  ),
                                ),
                              ),
                              canReset2fa: v.optional(
                                v.pipe(
                                  v.boolean(),
                                  v.description(
                                    "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                                  ),
                                ),
                              ),
                              id: v.pipe(
                                v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                                v.description('User ID'),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description(
                                  "Display name: the user's name, or their email or username if no name is set",
                                ),
                              ),
                              username: v.pipe(v.string(), v.description('Username')),
                              email: v.pipe(v.string(), v.description('Primary email address')),
                              avatarUrl: v.pipe(
                                v.string(),
                                v.description('Gravatar URL for the primary email address'),
                              ),
                              isActive: v.pipe(
                                v.boolean(),
                                v.description('Whether the account is active'),
                              ),
                              isSuspended: v.pipe(
                                v.boolean(),
                                v.description(
                                  "Whether the account is suspended. Suspended users can't sign in",
                                ),
                              ),
                              hasPasswordAuth: v.pipe(
                                v.boolean(),
                                v.description('Whether the user has a password set'),
                              ),
                              isManaged: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Whether the account is managed, which stops the user from changing their username, password and similar details',
                                ),
                              ),
                              dateJoined: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description('When the account was created'),
                              ),
                              lastLogin: v.pipe(
                                v.nullable(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                ),
                                v.description('When the user last signed in, or null'),
                              ),
                              has2fa: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Whether the user has two-factor authentication enabled',
                                ),
                              ),
                              lastActive: v.pipe(
                                v.nullable(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                ),
                                v.description('When the user was last active, or null'),
                              ),
                              isSuperuser: v.pipe(
                                v.boolean(),
                                v.description('Whether the user is a superuser'),
                              ),
                              isStaff: v.pipe(
                                v.boolean(),
                                v.description('Whether the user has staff status'),
                              ),
                              experiments: v.pipe(
                                v.record(v.string(), v.string()),
                                v.description('Deprecated. Always an empty object'),
                              ),
                              emails: v.pipe(
                                v.array(
                                  v.object({
                                    id: v.pipe(v.string(), v.description('Email ID')),
                                    email: v.pipe(v.string(), v.description('Email address')),
                                    is_verified: v.pipe(
                                      v.boolean(),
                                      v.description('Whether the email address is verified'),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                                ),
                              ),
                            }),
                            v.object({
                              name: v.pipe(
                                v.nullable(v.string()),
                                v.description('Commit author name'),
                              ),
                              email: v.pipe(v.string(), v.description('Commit author email')),
                            }),
                            v.pipe(
                              v.object({}),
                              v.description(
                                "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                              ),
                            ),
                          ]),
                          v.description(
                            'Author of the commit: a Sentry user when the email matches one, otherwise the name and email from the commit',
                          ),
                        ),
                      ),
                    }),
                  ),
                  v.description('Most recent commit in the release'),
                ),
                lastDeploy: v.pipe(
                  v.nullable(
                    v.object({
                      dateStarted: v.optional(
                        v.pipe(
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ),
                          v.description('When the deploy started (ISO 8601)'),
                        ),
                      ),
                      url: v.optional(
                        v.pipe(v.nullable(v.string()), v.description('URL of the deploy')),
                      ),
                      id: v.pipe(v.string(), v.description('ID of the deploy')),
                      environment: v.pipe(
                        v.string(),
                        v.description('Environment the release was deployed to'),
                      ),
                      dateFinished: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('When the deploy finished (ISO 8601)'),
                      ),
                      name: v.pipe(v.nullable(v.string()), v.description('Name of the deploy')),
                    }),
                  ),
                  v.description('Most recent deploy of the release'),
                ),
                status: v.pipe(v.picklist(['open', 'archived']), v.description('Release status')),
                url: v.pipe(v.nullable(v.string()), v.description('Release URL')),
                userAgent: v.pipe(
                  v.nullable(v.string()),
                  v.description('User agent of the client that created the release'),
                ),
                version: v.pipe(v.nullable(v.string()), v.description('Version of the release')),
                versionInfo: v.pipe(
                  v.nullable(
                    v.object({
                      description: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('Human-readable version, such as 1.0.0 (123)'),
                        ),
                      ),
                      package: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Package name parsed from the release version, such as com.example.app',
                        ),
                      ),
                      version: v.pipe(
                        v.object({
                          major: v.optional(
                            v.pipe(v.pipe(v.number(), v.integer()), v.description('Major version')),
                          ),
                          minor: v.optional(
                            v.pipe(v.pipe(v.number(), v.integer()), v.description('Minor version')),
                          ),
                          patch: v.optional(
                            v.pipe(v.pipe(v.number(), v.integer()), v.description('Patch version')),
                          ),
                          pre: v.optional(
                            v.pipe(
                              v.nullable(v.string()),
                              v.description('Pre-release identifier, such as rc1'),
                            ),
                          ),
                          buildCode: v.optional(
                            v.pipe(
                              v.nullable(v.string()),
                              v.description('Build code, such as 123'),
                            ),
                          ),
                          components: v.optional(
                            v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Number of version components given'),
                            ),
                          ),
                          raw: v.pipe(
                            v.string(),
                            v.description('Version string the release was created with'),
                          ),
                        }),
                        v.description(
                          "Parsed version: the raw string, plus major, minor, patch, pre, buildCode and components when it's a semantic version",
                        ),
                      ),
                      buildHash: v.pipe(
                        v.nullable(v.string()),
                        v.description('Build hash parsed from the release version'),
                      ),
                    }),
                  ),
                  v.description('Parsed version information'),
                ),
              }),
            ),
          ),
          v.description('Release the event was sent with. Null when the event has no release'),
        ),
        userReport: v.pipe(
          v.nullable(
            v.object({
              id: v.pipe(v.string(), v.description('ID of the feedback')),
              eventID: v.pipe(
                v.string(),
                v.description('ID of the event the feedback is attached to'),
              ),
              name: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "Name of the user who submitted the feedback. Falls back to the feedback's email address, then to the event user's name",
                ),
              ),
              email: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "Email address of the user who submitted the feedback. Falls back to the event user's email address",
                ),
              ),
              comments: v.pipe(v.string(), v.description('Comments the user submitted')),
              dateCreated: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('When the feedback was submitted (ISO 8601)'),
              ),
              user: v.pipe(
                v.nullable(
                  v.object({
                    id: v.pipe(v.string(), v.description('ID of the user, as sent with the event')),
                    username: v.pipe(
                      v.nullable(v.string()),
                      v.description('Username sent with the event'),
                    ),
                    email: v.pipe(
                      v.nullable(v.string()),
                      v.description('Email address sent with the event'),
                    ),
                    name: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Display name of the user: the name, email address or username sent with the event, whichever is set first',
                      ),
                    ),
                    ipAddress: v.pipe(
                      v.nullable(v.string()),
                      v.description('IP address sent with the event'),
                    ),
                    avatarUrl: v.pipe(
                      v.nullable(v.string()),
                      v.description("Gravatar URL for the user's email address"),
                    ),
                  }),
                ),
                v.description(
                  "User recorded on the feedback's event. Null when the event isn't found or has no user",
                ),
              ),
              event: v.pipe(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('ID of the event the feedback is attached to'),
                  ),
                  eventID: v.pipe(
                    v.string(),
                    v.description('ID of the event the feedback is attached to'),
                  ),
                }),
                v.description('Event the feedback is attached to'),
              ),
            }),
          ),
          v.description("User feedback submitted for the event. Null when there's none"),
        ),
        sdkUpdates: v.pipe(
          v.array(
            v.union([
              v.object({
                type: v.pipe(v.literal('enableIntegration'), v.description('Kind of suggestion')),
                integrationName: v.pipe(
                  v.string(),
                  v.description('Name of the SDK integration to enable'),
                ),
                integrationUrl: v.pipe(
                  v.string(),
                  v.description('Documentation URL of the integration'),
                ),
                enables: v.pipe(
                  v.array(
                    v.union([
                      v.pipe(
                        v.object({}),
                        v.description(
                          "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                        ),
                      ),
                      v.object({
                        type: v.pipe(v.literal('updateSdk'), v.description('Kind of suggestion')),
                        sdkName: v.pipe(v.string(), v.description('Name of the SDK to update')),
                        newSdkVersion: v.pipe(
                          v.nullable(v.string()),
                          v.description('SDK version to update to'),
                        ),
                        sdkUrl: v.pipe(
                          v.nullable(v.string()),
                          v.description("Documentation URL of the SDK. Null when it isn't known"),
                        ),
                        enables: v.pipe(
                          v.array(
                            v.union([
                              v.pipe(
                                v.object({}),
                                v.description(
                                  "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                ),
                              ),
                              v.pipe(
                                v.object({}),
                                v.description(
                                  "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                ),
                              ),
                              v.object({
                                type: v.pipe(
                                  v.literal('changeSdk'),
                                  v.description('Kind of suggestion'),
                                ),
                                newSdkName: v.pipe(
                                  v.string(),
                                  v.description('Name of the SDK to switch to'),
                                ),
                                sdkUrl: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    "Documentation URL of the SDK. Null when it isn't known",
                                  ),
                                ),
                                enables: v.pipe(
                                  v.array(
                                    v.union([
                                      v.pipe(
                                        v.object({}),
                                        v.description(
                                          "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        ),
                                      ),
                                      v.pipe(
                                        v.object({}),
                                        v.description(
                                          "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        ),
                                      ),
                                      v.pipe(
                                        v.object({}),
                                        v.description(
                                          "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        ),
                                      ),
                                    ]),
                                  ),
                                  v.description(
                                    'Suggestions that become possible after this one is applied',
                                  ),
                                ),
                              }),
                            ]),
                          ),
                          v.description(
                            'Suggestions that become possible after this one is applied',
                          ),
                        ),
                      }),
                      v.object({
                        type: v.pipe(v.literal('changeSdk'), v.description('Kind of suggestion')),
                        newSdkName: v.pipe(
                          v.string(),
                          v.description('Name of the SDK to switch to'),
                        ),
                        sdkUrl: v.pipe(
                          v.nullable(v.string()),
                          v.description("Documentation URL of the SDK. Null when it isn't known"),
                        ),
                        enables: v.pipe(
                          v.array(
                            v.union([
                              v.pipe(
                                v.object({}),
                                v.description(
                                  "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                ),
                              ),
                              v.object({
                                type: v.pipe(
                                  v.literal('updateSdk'),
                                  v.description('Kind of suggestion'),
                                ),
                                sdkName: v.pipe(
                                  v.string(),
                                  v.description('Name of the SDK to update'),
                                ),
                                newSdkVersion: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('SDK version to update to'),
                                ),
                                sdkUrl: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    "Documentation URL of the SDK. Null when it isn't known",
                                  ),
                                ),
                                enables: v.pipe(
                                  v.array(
                                    v.union([
                                      v.pipe(
                                        v.object({}),
                                        v.description(
                                          "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        ),
                                      ),
                                      v.pipe(
                                        v.object({}),
                                        v.description(
                                          "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        ),
                                      ),
                                      v.pipe(
                                        v.object({}),
                                        v.description(
                                          "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        ),
                                      ),
                                    ]),
                                  ),
                                  v.description(
                                    'Suggestions that become possible after this one is applied',
                                  ),
                                ),
                              }),
                              v.pipe(
                                v.object({}),
                                v.description(
                                  "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                ),
                              ),
                            ]),
                          ),
                          v.description(
                            'Suggestions that become possible after this one is applied',
                          ),
                        ),
                      }),
                    ]),
                  ),
                  v.description('Suggestions that become possible after this one is applied'),
                ),
              }),
              v.object({
                type: v.pipe(v.literal('updateSdk'), v.description('Kind of suggestion')),
                sdkName: v.pipe(v.string(), v.description('Name of the SDK to update')),
                newSdkVersion: v.pipe(
                  v.nullable(v.string()),
                  v.description('SDK version to update to'),
                ),
                sdkUrl: v.pipe(
                  v.nullable(v.string()),
                  v.description("Documentation URL of the SDK. Null when it isn't known"),
                ),
                enables: v.pipe(
                  v.array(
                    v.union([
                      v.object({
                        type: v.pipe(
                          v.literal('enableIntegration'),
                          v.description('Kind of suggestion'),
                        ),
                        integrationName: v.pipe(
                          v.string(),
                          v.description('Name of the SDK integration to enable'),
                        ),
                        integrationUrl: v.pipe(
                          v.string(),
                          v.description('Documentation URL of the integration'),
                        ),
                        enables: v.pipe(
                          v.array(
                            v.union([
                              v.pipe(
                                v.object({}),
                                v.description(
                                  "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                ),
                              ),
                              v.pipe(
                                v.object({}),
                                v.description(
                                  "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                ),
                              ),
                              v.object({
                                type: v.pipe(
                                  v.literal('changeSdk'),
                                  v.description('Kind of suggestion'),
                                ),
                                newSdkName: v.pipe(
                                  v.string(),
                                  v.description('Name of the SDK to switch to'),
                                ),
                                sdkUrl: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    "Documentation URL of the SDK. Null when it isn't known",
                                  ),
                                ),
                                enables: v.pipe(
                                  v.array(
                                    v.union([
                                      v.pipe(
                                        v.object({}),
                                        v.description(
                                          "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        ),
                                      ),
                                      v.pipe(
                                        v.object({}),
                                        v.description(
                                          "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        ),
                                      ),
                                      v.pipe(
                                        v.object({}),
                                        v.description(
                                          "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        ),
                                      ),
                                    ]),
                                  ),
                                  v.description(
                                    'Suggestions that become possible after this one is applied',
                                  ),
                                ),
                              }),
                            ]),
                          ),
                          v.description(
                            'Suggestions that become possible after this one is applied',
                          ),
                        ),
                      }),
                      v.pipe(
                        v.object({}),
                        v.description(
                          "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                        ),
                      ),
                      v.object({
                        type: v.pipe(v.literal('changeSdk'), v.description('Kind of suggestion')),
                        newSdkName: v.pipe(
                          v.string(),
                          v.description('Name of the SDK to switch to'),
                        ),
                        sdkUrl: v.pipe(
                          v.nullable(v.string()),
                          v.description("Documentation URL of the SDK. Null when it isn't known"),
                        ),
                        enables: v.pipe(
                          v.array(
                            v.union([
                              v.object({
                                type: v.pipe(
                                  v.literal('enableIntegration'),
                                  v.description('Kind of suggestion'),
                                ),
                                integrationName: v.pipe(
                                  v.string(),
                                  v.description('Name of the SDK integration to enable'),
                                ),
                                integrationUrl: v.pipe(
                                  v.string(),
                                  v.description('Documentation URL of the integration'),
                                ),
                                enables: v.pipe(
                                  v.array(
                                    v.union([
                                      v.pipe(
                                        v.object({}),
                                        v.description(
                                          "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        ),
                                      ),
                                      v.pipe(
                                        v.object({}),
                                        v.description(
                                          "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        ),
                                      ),
                                      v.pipe(
                                        v.object({}),
                                        v.description(
                                          "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        ),
                                      ),
                                    ]),
                                  ),
                                  v.description(
                                    'Suggestions that become possible after this one is applied',
                                  ),
                                ),
                              }),
                              v.pipe(
                                v.object({}),
                                v.description(
                                  "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                ),
                              ),
                              v.pipe(
                                v.object({}),
                                v.description(
                                  "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                ),
                              ),
                            ]),
                          ),
                          v.description(
                            'Suggestions that become possible after this one is applied',
                          ),
                        ),
                      }),
                    ]),
                  ),
                  v.description('Suggestions that become possible after this one is applied'),
                ),
              }),
              v.object({
                type: v.pipe(v.literal('changeSdk'), v.description('Kind of suggestion')),
                newSdkName: v.pipe(v.string(), v.description('Name of the SDK to switch to')),
                sdkUrl: v.pipe(
                  v.nullable(v.string()),
                  v.description("Documentation URL of the SDK. Null when it isn't known"),
                ),
                enables: v.pipe(
                  v.array(
                    v.union([
                      v.object({
                        type: v.pipe(
                          v.literal('enableIntegration'),
                          v.description('Kind of suggestion'),
                        ),
                        integrationName: v.pipe(
                          v.string(),
                          v.description('Name of the SDK integration to enable'),
                        ),
                        integrationUrl: v.pipe(
                          v.string(),
                          v.description('Documentation URL of the integration'),
                        ),
                        enables: v.pipe(
                          v.array(
                            v.union([
                              v.pipe(
                                v.object({}),
                                v.description(
                                  "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                ),
                              ),
                              v.object({
                                type: v.pipe(
                                  v.literal('updateSdk'),
                                  v.description('Kind of suggestion'),
                                ),
                                sdkName: v.pipe(
                                  v.string(),
                                  v.description('Name of the SDK to update'),
                                ),
                                newSdkVersion: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('SDK version to update to'),
                                ),
                                sdkUrl: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    "Documentation URL of the SDK. Null when it isn't known",
                                  ),
                                ),
                                enables: v.pipe(
                                  v.array(
                                    v.union([
                                      v.pipe(
                                        v.object({}),
                                        v.description(
                                          "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        ),
                                      ),
                                      v.pipe(
                                        v.object({}),
                                        v.description(
                                          "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        ),
                                      ),
                                      v.pipe(
                                        v.object({}),
                                        v.description(
                                          "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        ),
                                      ),
                                    ]),
                                  ),
                                  v.description(
                                    'Suggestions that become possible after this one is applied',
                                  ),
                                ),
                              }),
                              v.pipe(
                                v.object({}),
                                v.description(
                                  "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                ),
                              ),
                            ]),
                          ),
                          v.description(
                            'Suggestions that become possible after this one is applied',
                          ),
                        ),
                      }),
                      v.object({
                        type: v.pipe(v.literal('updateSdk'), v.description('Kind of suggestion')),
                        sdkName: v.pipe(v.string(), v.description('Name of the SDK to update')),
                        newSdkVersion: v.pipe(
                          v.nullable(v.string()),
                          v.description('SDK version to update to'),
                        ),
                        sdkUrl: v.pipe(
                          v.nullable(v.string()),
                          v.description("Documentation URL of the SDK. Null when it isn't known"),
                        ),
                        enables: v.pipe(
                          v.array(
                            v.union([
                              v.object({
                                type: v.pipe(
                                  v.literal('enableIntegration'),
                                  v.description('Kind of suggestion'),
                                ),
                                integrationName: v.pipe(
                                  v.string(),
                                  v.description('Name of the SDK integration to enable'),
                                ),
                                integrationUrl: v.pipe(
                                  v.string(),
                                  v.description('Documentation URL of the integration'),
                                ),
                                enables: v.pipe(
                                  v.array(
                                    v.union([
                                      v.pipe(
                                        v.object({}),
                                        v.description(
                                          "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        ),
                                      ),
                                      v.pipe(
                                        v.object({}),
                                        v.description(
                                          "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        ),
                                      ),
                                      v.pipe(
                                        v.object({}),
                                        v.description(
                                          "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                        ),
                                      ),
                                    ]),
                                  ),
                                  v.description(
                                    'Suggestions that become possible after this one is applied',
                                  ),
                                ),
                              }),
                              v.pipe(
                                v.object({}),
                                v.description(
                                  "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                ),
                              ),
                              v.pipe(
                                v.object({}),
                                v.description(
                                  "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                ),
                              ),
                            ]),
                          ),
                          v.description(
                            'Suggestions that become possible after this one is applied',
                          ),
                        ),
                      }),
                      v.pipe(
                        v.object({}),
                        v.description(
                          "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                        ),
                      ),
                    ]),
                  ),
                  v.description('Suggestions that become possible after this one is applied'),
                ),
              }),
            ]),
          ),
          v.description('Suggested updates for the SDK that sent the event'),
        ),
        resolvedWith: v.pipe(
          v.array(v.string()),
          v.description(
            "How the event's stack frames were resolved during processing, such as which source map lookup method was used",
          ),
        ),
        nextEventID: v.pipe(
          v.nullable(v.string()),
          v.description(
            'ID of the next event in the issue. Null for the latest event or when adjacentEvents is collapsed',
          ),
        ),
        previousEventID: v.pipe(
          v.nullable(v.string()),
          v.description(
            'ID of the previous event in the issue. Null for the first event or when adjacentEvents is collapsed',
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachments: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        event_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
        query: v.optional(v.string()),
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(
      v.array(
        v.object({
          id: v.pipe(v.string(), v.description('ID of the attachment')),
          event_id: v.pipe(v.string(), v.description('ID of the event the attachment belongs to')),
          type: v.pipe(
            v.string(),
            v.description('Type of the attachment, such as event.attachment or event.minidump'),
          ),
          name: v.pipe(v.string(), v.description('File name of the attachment')),
          mimetype: v.pipe(v.nullable(v.string()), v.description('MIME type of the attachment')),
          dateCreated: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the attachment was stored (ISO 8601)'),
          ),
          size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Size of the attachment in bytes'),
          ),
          headers: v.pipe(
            v.record(v.string(), v.nullable(v.string())),
            v.description('Legacy field. Only contains Content-Type, which matches mimetype'),
          ),
          sha1: v.pipe(v.nullable(v.string()), v.description('Legacy field, always null')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsAttachmentId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        event_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
        attachment_id: v.string(),
        download: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.string(), v.description('ID of the attachment')),
        event_id: v.pipe(v.string(), v.description('ID of the event the attachment belongs to')),
        type: v.pipe(
          v.string(),
          v.description('Type of the attachment, such as event.attachment or event.minidump'),
        ),
        name: v.pipe(v.string(), v.description('File name of the attachment')),
        mimetype: v.pipe(v.nullable(v.string()), v.description('MIME type of the attachment')),
        dateCreated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the attachment was stored (ISO 8601)'),
        ),
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Size of the attachment in bytes'),
        ),
        headers: v.pipe(
          v.record(v.string(), v.nullable(v.string())),
          v.description('Legacy field. Only contains Content-Type, which matches mimetype'),
        ),
        sha1: v.pipe(v.nullable(v.string()), v.description('Legacy field, always null')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdSourceMapDebug: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        event_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
      }),
    )
    .output(
      v.object({
        dist: v.pipe(v.nullable(v.string()), v.description('Distribution of the event')),
        release: v.pipe(v.nullable(v.string()), v.description('Release of the event')),
        exceptions: v.pipe(
          v.array(
            v.object({
              frames: v.pipe(
                v.array(
                  v.object({
                    debug_id_process: v.pipe(
                      v.object({
                        debug_id: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            "Debug ID of the frame's source file. Null when the frame has none",
                          ),
                        ),
                        uploaded_source_file_with_correct_debug_id: v.pipe(
                          v.boolean(),
                          v.description(
                            "Whether a source file with the frame's debug ID was uploaded",
                          ),
                        ),
                        uploaded_source_map_with_correct_debug_id: v.pipe(
                          v.boolean(),
                          v.description(
                            "Whether a source map with the frame's debug ID was uploaded",
                          ),
                        ),
                      }),
                      v.description('Results of resolving the frame with debug IDs'),
                    ),
                    release_process: v.pipe(
                      v.nullable(
                        v.object({
                          abs_path: v.pipe(
                            v.string(),
                            v.description("Absolute path of the frame's file"),
                          ),
                          matching_source_file_names: v.pipe(
                            v.array(v.string()),
                            v.description("Uploaded file names that could match the frame's file"),
                          ),
                          matching_source_map_name: v.pipe(
                            v.nullable(v.string()),
                            v.description(
                              "Name of the uploaded source map that matches the frame's file",
                            ),
                          ),
                          source_map_reference: v.pipe(
                            v.nullable(v.string()),
                            v.description(
                              'Source map the source file refers to, from its sourceMappingURL or SourceMap header',
                            ),
                          ),
                          source_file_lookup_result: v.pipe(
                            v.picklist(['found', 'wrong-dist', 'unsuccessful']),
                            v.description(
                              'Result of looking up the source file in the release: found, wrong-dist or unsuccessful',
                            ),
                          ),
                          source_map_lookup_result: v.pipe(
                            v.picklist(['found', 'wrong-dist', 'unsuccessful']),
                            v.description(
                              'Result of looking up the source map in the release: found, wrong-dist or unsuccessful',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Results of resolving the frame with release artifacts. Null when the event has no release',
                      ),
                    ),
                    scraping_process: v.pipe(
                      v.object({
                        source_file: v.pipe(
                          v.union([
                            v.object({
                              url: v.pipe(
                                v.pipe(v.string(), v.url()),
                                v.description('URL Sentry fetched'),
                              ),
                              status: v.pipe(
                                v.literal('success'),
                                v.description('Result of fetching the file, always success'),
                              ),
                            }),
                            v.object({
                              url: v.pipe(
                                v.pipe(v.string(), v.url()),
                                v.description("URL Sentry didn't fetch"),
                              ),
                              status: v.pipe(
                                v.literal('not_attempted'),
                                v.description('Result of fetching the file, always not_attempted'),
                              ),
                            }),
                            v.object({
                              url: v.pipe(
                                v.pipe(v.string(), v.url()),
                                v.description('URL Sentry failed to fetch'),
                              ),
                              status: v.pipe(
                                v.literal('failure'),
                                v.description('Result of fetching the file, always failure'),
                              ),
                              reason: v.pipe(
                                v.picklist([
                                  'not_found',
                                  'disabled',
                                  'invalid_host',
                                  'permission_denied',
                                  'timeout',
                                  'download_error',
                                  'other',
                                ]),
                                v.description(
                                  'Why fetching failed, such as not_found, disabled, invalid_host, permission_denied or timeout',
                                ),
                              ),
                              details: v.pipe(
                                v.nullable(v.string()),
                                v.description('More details about the failure'),
                              ),
                            }),
                            v.nullable(v.null()),
                          ]),
                          v.description(
                            "Result of fetching the frame's source file from the web. Null when there's no data",
                          ),
                        ),
                        source_map: v.pipe(
                          v.union([
                            v.object({
                              url: v.pipe(
                                v.pipe(v.string(), v.url()),
                                v.description('URL Sentry fetched'),
                              ),
                              status: v.pipe(
                                v.literal('success'),
                                v.description('Result of fetching the file, always success'),
                              ),
                            }),
                            v.object({
                              url: v.pipe(
                                v.pipe(v.string(), v.url()),
                                v.description("URL Sentry didn't fetch"),
                              ),
                              status: v.pipe(
                                v.literal('not_attempted'),
                                v.description('Result of fetching the file, always not_attempted'),
                              ),
                            }),
                            v.object({
                              url: v.pipe(
                                v.pipe(v.string(), v.url()),
                                v.description('URL Sentry failed to fetch'),
                              ),
                              status: v.pipe(
                                v.literal('failure'),
                                v.description('Result of fetching the file, always failure'),
                              ),
                              reason: v.pipe(
                                v.picklist([
                                  'not_found',
                                  'disabled',
                                  'invalid_host',
                                  'permission_denied',
                                  'timeout',
                                  'download_error',
                                  'other',
                                ]),
                                v.description(
                                  'Why fetching failed, such as not_found, disabled, invalid_host, permission_denied or timeout',
                                ),
                              ),
                              details: v.pipe(
                                v.nullable(v.string()),
                                v.description('More details about the failure'),
                              ),
                            }),
                            v.nullable(v.null()),
                          ]),
                          v.description(
                            "Result of fetching the frame's source map from the web. Null when there's no data",
                          ),
                        ),
                      }),
                      v.description("Results of fetching the frame's files from the web"),
                    ),
                  }),
                ),
                v.description('Source map debug results for each frame of the exception'),
              ),
            }),
          ),
          v.description('Source map debug results for each exception in the event'),
        ),
        has_debug_ids: v.pipe(v.boolean(), v.description('Whether the event has debug IDs')),
        min_debug_id_sdk_version: v.pipe(
          v.nullable(v.string()),
          v.description("Minimum SDK version that supports debug IDs. Null when there's none"),
        ),
        sdk_version: v.pipe(
          v.nullable(v.string()),
          v.description('Version of the SDK that sent the event'),
        ),
        project_has_some_artifact_bundle: v.pipe(
          v.boolean(),
          v.description('Whether the project has any artifact bundles'),
        ),
        release_has_some_artifact: v.pipe(
          v.boolean(),
          v.description("Whether the event's release has any uploaded artifacts"),
        ),
        has_uploaded_some_artifact_with_a_debug_id: v.pipe(
          v.boolean(),
          v.description('Whether any artifact with a debug ID was uploaded for the project'),
        ),
        sdk_debug_id_support: v.pipe(
          v.picklist(['not-supported', 'unofficial-sdk', 'needs-upgrade', 'full']),
          v.description(
            "Whether the event's SDK supports debug IDs: not-supported, unofficial-sdk, needs-upgrade or full",
          ),
        ),
        has_scraping_data: v.pipe(
          v.boolean(),
          v.description('Whether the event has data about fetching source files from the web'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDifsAssemble: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        body: v.pipe(
          v.record(
            v.string(),
            v.looseObject({
              name: v.pipe(
                v.string(),
                v.description(
                  'The file name. A ProGuard mapping without `debug_id` can carry it in the name, as in `/proguard/mapping-<uuid>.txt`.',
                ),
              ),
              chunks: v.pipe(
                v.array(v.pipe(v.string(), v.regex(/^[0-9a-f]{40}$/))),
                v.description(
                  "The SHA-1 checksums of the file's chunks, in order. Upload missing chunks with the chunk upload endpoint. Send an empty list to poll the file's state.",
                ),
              ),
              debug_id: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.regex(/^[A-Fa-f0-9-]+$/)),
                  v.description(
                    'The debug ID to store the file under, overriding the one read from the file.',
                  ),
                ),
              ),
            }),
          ),
          v.description('The files to assemble, keyed by the SHA-1 checksum of each whole file.'),
        ),
      }),
    )
    .output(
      v.record(
        v.string(),
        v.object({
          state: v.pipe(
            v.string(),
            v.description('State of the file: ok, not_found, created, assembling or error'),
          ),
          missingChunks: v.pipe(
            v.array(v.string()),
            v.description("Checksums of the chunks the server doesn't have yet"),
          ),
          detail: v.optional(
            v.pipe(v.nullable(v.string()), v.description('Error message when the state is error')),
          ),
          dif: v.optional(
            v.pipe(
              v.object({
                id: v.pipe(v.string(), v.description('ID of the debug file')),
                uuid: v.pipe(
                  v.string(),
                  v.description('Debug ID without the age suffix, as a UUID'),
                ),
                debugId: v.pipe(v.string(), v.description('Debug ID of the file')),
                codeId: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Code ID of the file, such as the GNU build ID. Null when the file has none',
                  ),
                ),
                cpuName: v.pipe(
                  v.string(),
                  v.description('CPU architecture of the file, such as x86_64 or arm64'),
                ),
                objectName: v.pipe(v.string(), v.description('Name of the object file')),
                symbolType: v.pipe(
                  v.string(),
                  v.description(
                    'Format of the file, such as macho, elf, pe, pdb, breakpad or proguard',
                  ),
                ),
                headers: v.pipe(
                  v.record(v.string(), v.string()),
                  v.description('HTTP headers to download the file with, such as Content-Type'),
                ),
                size: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Size of the file in bytes'),
                ),
                sha1: v.pipe(v.string(), v.description('SHA-1 checksum of the file')),
                dateCreated: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('When the file was uploaded (ISO 8601)'),
                ),
                data: v.pipe(
                  v.partial(
                    v.object({
                      type: v.pipe(
                        v.string(),
                        v.description(
                          'Kind of the object, such as executable, debug companion or library. Left out for mapping files',
                        ),
                      ),
                      features: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'Debug features the file provides, such as symtab, debug, unwind, sources or mapping',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Extra data about the file, such as its features. Empty when not known',
                  ),
                ),
              }),
              v.description('Debug file created from the chunks. Only set when the state is ok'),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDsyms: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        query: v.optional(v.string()),
        debug_id: v.optional(v.string()),
        code_id: v.optional(v.string()),
        file_formats: v.optional(v.array(v.string())),
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(
      v.array(
        v.object({
          id: v.pipe(v.string(), v.description('ID of the debug file')),
          uuid: v.pipe(v.string(), v.description('Debug ID without the age suffix, as a UUID')),
          debugId: v.pipe(v.string(), v.description('Debug ID of the file')),
          codeId: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Code ID of the file, such as the GNU build ID. Null when the file has none',
            ),
          ),
          cpuName: v.pipe(
            v.string(),
            v.description('CPU architecture of the file, such as x86_64 or arm64'),
          ),
          objectName: v.pipe(v.string(), v.description('Name of the object file')),
          symbolType: v.pipe(
            v.string(),
            v.description('Format of the file, such as macho, elf, pe, pdb, breakpad or proguard'),
          ),
          headers: v.pipe(
            v.record(v.string(), v.string()),
            v.description('HTTP headers to download the file with, such as Content-Type'),
          ),
          size: v.pipe(v.pipe(v.number(), v.integer()), v.description('Size of the file in bytes')),
          sha1: v.pipe(v.string(), v.description('SHA-1 checksum of the file')),
          dateCreated: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the file was uploaded (ISO 8601)'),
          ),
          data: v.pipe(
            v.partial(
              v.object({
                type: v.pipe(
                  v.string(),
                  v.description(
                    'Kind of the object, such as executable, debug companion or library. Left out for mapping files',
                  ),
                ),
                features: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Debug features the file provides, such as symtab, debug, unwind, sources or mapping',
                  ),
                ),
              }),
            ),
            v.description('Extra data about the file, such as its features. Empty when not known'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugFilesPreprodartifactsAssemble: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        checksum: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{40}$/)),
          v.description('SHA-1 checksum of the whole build file.'),
        ),
        chunks: v.pipe(
          v.array(v.pipe(v.string(), v.regex(/^[0-9a-f]{40}$/))),
          v.description(
            "SHA-1 checksums of the file's chunks, in order. Upload missing chunks with the chunk upload endpoint first.",
          ),
        ),
        build_configuration: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the build configuration, such as `Release` or `Debug`.'),
          ),
        ),
        release_notes: v.optional(
          v.pipe(v.string(), v.description('Release notes to show with the build.')),
        ),
        install_groups: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
              v.minLength(1),
              v.maxLength(16),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Install groups that can install the build.'),
          ),
        ),
        head_sha: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(|[0-9a-f]{40})$/)),
            v.description('SHA of the commit the build was made from.'),
          ),
        ),
        base_sha: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(|[0-9a-f]{40})$/)),
            v.description(
              'SHA of the commit to compare against, such as the merge base of a pull request. Requires `head_sha`.',
            ),
          ),
        ),
        provider: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('VCS provider of the repository, such as `github`.'),
          ),
        ),
        head_repo_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Name of the repository the build was made from, such as `owner/repo`.'),
          ),
        ),
        base_repo_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Name of the repository of the base commit, such as `owner/repo`.'),
          ),
        ),
        head_ref: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
              ),
              v.maxCodePoints(255),
            ),
            v.description('Branch or ref the build was made from, such as `feature/xyz`.'),
          ),
        ),
        base_ref: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
              ),
              v.maxCodePoints(255),
            ),
            v.description('Branch or ref of the base commit, such as `main`.'),
          ),
        ),
        pr_number: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('Number of the pull request the build belongs to.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        state: v.pipe(
          v.string(),
          v.description(
            'State of the build file: not_found if chunks are missing or none were sent, created once the build is queued for assembly',
          ),
        ),
        missingChunks: v.pipe(
          v.array(v.string()),
          v.description("Checksums of the chunks the server doesn't have yet"),
        ),
        artifactUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('URL of the build in Sentry. Only set when the state is created'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugFilters: t.procedure
    .input(v.object({ organization_id_or_slug: v.string(), project_id_or_slug: v.string() }))
    .output(
      v.array(
        v.object({
          id: v.pipe(
            v.string(),
            v.description(
              'ID of the inbound filter, such as browser-extensions or legacy-browsers',
            ),
          ),
          active: v.pipe(
            v.union([v.boolean(), v.array(v.string())]),
            v.description(
              'Whether the filter is on. For legacy-browsers, the list of browsers it filters',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugFiltersFilterId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        filter_id: v.string(),
        active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Toggle the browser-extensions, localhost, filtered-transaction, or web-crawlers filter on or off.',
            ),
          ),
        ),
        subfilters: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.picklist([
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
                ]),
                v.description(
                  '* `ie`\n* `edge`\n* `safari`\n* `firefox`\n* `chrome`\n* `opera`\n* `android`\n* `opera_mini`\n* `ie_pre_9`\n* `ie9`\n* `ie10`\n* `ie11`\n* `opera_pre_15`\n* `android_pre_4`\n* `safari_pre_6`\n* `opera_mini_pre_8`\n* `edge_pre_79`',
                ),
              ),
            ),
            v.description(
              '\nSpecifies which legacy browser filters should be active. Anything excluded from the list will be\ndisabled. The options are:\n- `ie` - Internet Explorer Version 11 and lower\n- `edge` - Edge Version 110 and lower\n- `safari` - Safari Version 15 and lower\n- `firefox` - Firefox Version 110 and lower\n- `chrome` - Chrome Version 110 and lower\n- `opera` - Opera Version 99 and lower\n- `android` - Android Version 3 and lower\n- `opera_mini` - Opera Mini Version 34 and lower\n\nDeprecated options:\n- `ie_pre_9` - Internet Explorer Version 8 and lower\n- `ie9` - Internet Explorer Version 9\n- `ie10` - Internet Explorer Version 10\n- `ie11` - Internet Explorer Version 11\n- `safari_pre_6` - Safari Version 5 and lower\n- `opera_pre_15` - Opera Version 14 and lower\n- `opera_mini_pre_8` - Opera Mini Version 8 and lower\n- `android_pre_4` - Android Version 3 and lower\n- `edge_pre_79` - Edge Version 18 and lower (non Chromium based)\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugKeys: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        status: v.optional(v.string()),
      }),
    )
    .output(
      v.array(
        v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('ID of the client key, same as its public key')),
            name: v.pipe(v.string(), v.description('Name of the client key')),
            label: v.pipe(v.string(), v.description('Name of the client key, same as name')),
            public: v.pipe(v.nullable(v.string()), v.description('Public key')),
            secret: v.pipe(v.nullable(v.string()), v.description('Secret key')),
            projectId: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('ID of the project the key belongs to'),
            ),
            isActive: v.pipe(v.boolean(), v.description('Whether the client key accepts events')),
            rateLimit: v.pipe(
              v.nullable(
                v.object({
                  window: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Rate limit window in seconds'),
                  ),
                  count: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of events accepted per window'),
                  ),
                }),
              ),
              v.description("Rate limit for events sent with the key. Null when there's none"),
            ),
            dsn: v.pipe(
              v.object({
                secret: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('DSN that includes the secret key'),
                ),
                public: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('Public DSN to configure SDKs with'),
                ),
                csp: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('Endpoint for Content Security Policy reports'),
                ),
                security: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('Endpoint for security reports'),
                ),
                minidump: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('Endpoint for minidump crash reports'),
                ),
                nel: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('Endpoint for Network Error Logging reports'),
                ),
                unreal: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('Endpoint for Unreal Engine crash reports'),
                ),
                crons: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('Endpoint for cron monitor check-ins'),
                ),
                cdn: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('URL of the JavaScript SDK Loader script'),
                ),
                playstation: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('Endpoint for PlayStation crash reports'),
                ),
                integration: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description(
                    'Base URL for integration endpoints, such as the OpenTelemetry endpoints',
                  ),
                ),
                otlp_traces: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('OpenTelemetry (OTLP) endpoint for traces'),
                ),
                otlp_logs: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('OpenTelemetry (OTLP) endpoint for logs'),
                ),
              }),
              v.description('DSN and ingestion endpoints for the key'),
            ),
            browserSdkVersion: v.pipe(
              v.string(),
              v.description('JavaScript SDK version the Loader serves'),
            ),
            browserSdk: v.pipe(
              v.object({
                choices: v.pipe(
                  v.array(v.array(v.string())),
                  v.description(
                    'JavaScript SDK versions the Loader can serve, as [value, label] pairs',
                  ),
                ),
              }),
              v.description('JavaScript SDK versions the Loader can serve'),
            ),
            dateCreated: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('When the client key was created (ISO 8601)'),
            ),
            dynamicSdkLoaderOptions: v.pipe(
              v.object({
                hasReplay: v.pipe(
                  v.boolean(),
                  v.description('Whether the Loader enables Session Replay'),
                ),
                hasPerformance: v.pipe(
                  v.boolean(),
                  v.description('Whether the Loader enables tracing'),
                ),
                hasDebug: v.pipe(
                  v.boolean(),
                  v.description('Whether the Loader loads the debug bundle'),
                ),
                hasFeedback: v.pipe(
                  v.boolean(),
                  v.description('Whether the Loader enables User Feedback'),
                ),
                hasLogsAndMetrics: v.pipe(
                  v.boolean(),
                  v.description('Whether the Loader enables logs and metrics'),
                ),
              }),
              v.description('Features the JavaScript SDK Loader enables'),
            ),
            useCase: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'What the key is used for, such as user or profiling. Only included for superusers',
                ),
              ),
            ),
          }),
          v.description('This represents a Sentry Project Client Key.'),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugKeys: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(64))),
            v.description(
              'The optional name of the key. If not provided it will be automatically generated.',
            ),
          ),
        ),
        rateLimit: v.optional(
          v.pipe(
            v.partial(
              v.object({
                count: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
                window: v.nullable(
                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(86400)),
                ),
              }),
            ),
            v.description(
              'Applies a rate limit to cap the number of errors accepted during a given time window. To\ndisable entirely set `rateLimit` to null.\n```json\n{\n    "rateLimit": {\n        "window": 7200, // time in seconds\n        "count": 1000 // error cap\n    }\n}\n```',
            ),
          ),
        ),
        useCase: v.pipe(
          v.optional(v.picklist(['user', 'profiling', 'tempest', 'demo']), 'user'),
          v.description('* `user`\n* `profiling`\n* `tempest`\n* `demo`'),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          id: v.pipe(v.string(), v.description('ID of the client key, same as its public key')),
          name: v.pipe(v.string(), v.description('Name of the client key')),
          label: v.pipe(v.string(), v.description('Name of the client key, same as name')),
          public: v.pipe(v.nullable(v.string()), v.description('Public key')),
          secret: v.pipe(v.nullable(v.string()), v.description('Secret key')),
          projectId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('ID of the project the key belongs to'),
          ),
          isActive: v.pipe(v.boolean(), v.description('Whether the client key accepts events')),
          rateLimit: v.pipe(
            v.nullable(
              v.object({
                window: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Rate limit window in seconds'),
                ),
                count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of events accepted per window'),
                ),
              }),
            ),
            v.description("Rate limit for events sent with the key. Null when there's none"),
          ),
          dsn: v.pipe(
            v.object({
              secret: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('DSN that includes the secret key'),
              ),
              public: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Public DSN to configure SDKs with'),
              ),
              csp: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Endpoint for Content Security Policy reports'),
              ),
              security: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Endpoint for security reports'),
              ),
              minidump: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Endpoint for minidump crash reports'),
              ),
              nel: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Endpoint for Network Error Logging reports'),
              ),
              unreal: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Endpoint for Unreal Engine crash reports'),
              ),
              crons: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Endpoint for cron monitor check-ins'),
              ),
              cdn: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('URL of the JavaScript SDK Loader script'),
              ),
              playstation: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Endpoint for PlayStation crash reports'),
              ),
              integration: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description(
                  'Base URL for integration endpoints, such as the OpenTelemetry endpoints',
                ),
              ),
              otlp_traces: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('OpenTelemetry (OTLP) endpoint for traces'),
              ),
              otlp_logs: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('OpenTelemetry (OTLP) endpoint for logs'),
              ),
            }),
            v.description('DSN and ingestion endpoints for the key'),
          ),
          browserSdkVersion: v.pipe(
            v.string(),
            v.description('JavaScript SDK version the Loader serves'),
          ),
          browserSdk: v.pipe(
            v.object({
              choices: v.pipe(
                v.array(v.array(v.string())),
                v.description(
                  'JavaScript SDK versions the Loader can serve, as [value, label] pairs',
                ),
              ),
            }),
            v.description('JavaScript SDK versions the Loader can serve'),
          ),
          dateCreated: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('When the client key was created (ISO 8601)'),
          ),
          dynamicSdkLoaderOptions: v.pipe(
            v.object({
              hasReplay: v.pipe(
                v.boolean(),
                v.description('Whether the Loader enables Session Replay'),
              ),
              hasPerformance: v.pipe(
                v.boolean(),
                v.description('Whether the Loader enables tracing'),
              ),
              hasDebug: v.pipe(
                v.boolean(),
                v.description('Whether the Loader loads the debug bundle'),
              ),
              hasFeedback: v.pipe(
                v.boolean(),
                v.description('Whether the Loader enables User Feedback'),
              ),
              hasLogsAndMetrics: v.pipe(
                v.boolean(),
                v.description('Whether the Loader enables logs and metrics'),
              ),
            }),
            v.description('Features the JavaScript SDK Loader enables'),
          ),
          useCase: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'What the key is used for, such as user or profiling. Only included for superusers',
              ),
            ),
          ),
        }),
        v.description('This represents a Sentry Project Client Key.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        key_id: v.string(),
      }),
    )
    .output(
      v.pipe(
        v.object({
          id: v.pipe(v.string(), v.description('ID of the client key, same as its public key')),
          name: v.pipe(v.string(), v.description('Name of the client key')),
          label: v.pipe(v.string(), v.description('Name of the client key, same as name')),
          public: v.pipe(v.nullable(v.string()), v.description('Public key')),
          secret: v.pipe(v.nullable(v.string()), v.description('Secret key')),
          projectId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('ID of the project the key belongs to'),
          ),
          isActive: v.pipe(v.boolean(), v.description('Whether the client key accepts events')),
          rateLimit: v.pipe(
            v.nullable(
              v.object({
                window: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Rate limit window in seconds'),
                ),
                count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of events accepted per window'),
                ),
              }),
            ),
            v.description("Rate limit for events sent with the key. Null when there's none"),
          ),
          dsn: v.pipe(
            v.object({
              secret: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('DSN that includes the secret key'),
              ),
              public: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Public DSN to configure SDKs with'),
              ),
              csp: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Endpoint for Content Security Policy reports'),
              ),
              security: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Endpoint for security reports'),
              ),
              minidump: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Endpoint for minidump crash reports'),
              ),
              nel: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Endpoint for Network Error Logging reports'),
              ),
              unreal: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Endpoint for Unreal Engine crash reports'),
              ),
              crons: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Endpoint for cron monitor check-ins'),
              ),
              cdn: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('URL of the JavaScript SDK Loader script'),
              ),
              playstation: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Endpoint for PlayStation crash reports'),
              ),
              integration: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description(
                  'Base URL for integration endpoints, such as the OpenTelemetry endpoints',
                ),
              ),
              otlp_traces: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('OpenTelemetry (OTLP) endpoint for traces'),
              ),
              otlp_logs: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('OpenTelemetry (OTLP) endpoint for logs'),
              ),
            }),
            v.description('DSN and ingestion endpoints for the key'),
          ),
          browserSdkVersion: v.pipe(
            v.string(),
            v.description('JavaScript SDK version the Loader serves'),
          ),
          browserSdk: v.pipe(
            v.object({
              choices: v.pipe(
                v.array(v.array(v.string())),
                v.description(
                  'JavaScript SDK versions the Loader can serve, as [value, label] pairs',
                ),
              ),
            }),
            v.description('JavaScript SDK versions the Loader can serve'),
          ),
          dateCreated: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('When the client key was created (ISO 8601)'),
          ),
          dynamicSdkLoaderOptions: v.pipe(
            v.object({
              hasReplay: v.pipe(
                v.boolean(),
                v.description('Whether the Loader enables Session Replay'),
              ),
              hasPerformance: v.pipe(
                v.boolean(),
                v.description('Whether the Loader enables tracing'),
              ),
              hasDebug: v.pipe(
                v.boolean(),
                v.description('Whether the Loader loads the debug bundle'),
              ),
              hasFeedback: v.pipe(
                v.boolean(),
                v.description('Whether the Loader enables User Feedback'),
              ),
              hasLogsAndMetrics: v.pipe(
                v.boolean(),
                v.description('Whether the Loader enables logs and metrics'),
              ),
            }),
            v.description('Features the JavaScript SDK Loader enables'),
          ),
          useCase: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'What the key is used for, such as user or profiling. Only included for superusers',
              ),
            ),
          ),
        }),
        v.description('This represents a Sentry Project Client Key.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        key_id: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('The name for the client key'))),
        isActive: v.optional(
          v.pipe(v.boolean(), v.description('Activate or deactivate the client key.')),
        ),
        rateLimit: v.optional(
          v.pipe(
            v.partial(
              v.object({
                count: v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
                window: v.nullable(
                  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(86400)),
                ),
              }),
            ),
            v.description(
              'Applies a rate limit to cap the number of errors accepted during a given time window. To\ndisable entirely set `rateLimit` to null.\n```json\n{\n    "rateLimit": {\n        "window": 7200, // time in seconds\n        "count": 1000 // error cap\n    }\n}\n```',
            ),
          ),
        ),
        browserSdkVersion: v.optional(
          v.pipe(
            v.picklist(['latest', '7.x']),
            v.description(
              'The Sentry Javascript SDK version to use. The currently supported options are:\n\n* `latest` - Most recent version\n* `7.x` - Version 7 releases',
            ),
          ),
        ),
        dynamicSdkLoaderOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                hasReplay: v.boolean(),
                hasPerformance: v.boolean(),
                hasDebug: v.boolean(),
                hasFeedback: v.boolean(),
                hasLogsAndMetrics: v.boolean(),
              }),
            ),
            v.description(
              'Configures multiple options for the Javascript Loader Script.\n- `Performance Monitoring`\n- `Debug Bundles & Logging`\n- `Session Replay` - Note that the loader will load the ES6 bundle instead of the ES5 bundle.\n- `User Feedback` - Note that the loader will load the ES6 bundle instead of the ES5 bundle.\n- `Logs and Metrics` - Note that the loader will load the ES6 bundle instead of the ES5 bundle. Requires SDK >= 10.0.0.\n```json\n{\n    "dynamicSdkLoaderOptions": {\n        "hasReplay": true,\n        "hasPerformance": true,\n        "hasDebug": true,\n        "hasFeedback": true,\n        "hasLogsAndMetrics": true\n    }\n}\n```',
            ),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          id: v.pipe(v.string(), v.description('ID of the client key, same as its public key')),
          name: v.pipe(v.string(), v.description('Name of the client key')),
          label: v.pipe(v.string(), v.description('Name of the client key, same as name')),
          public: v.pipe(v.nullable(v.string()), v.description('Public key')),
          secret: v.pipe(v.nullable(v.string()), v.description('Secret key')),
          projectId: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('ID of the project the key belongs to'),
          ),
          isActive: v.pipe(v.boolean(), v.description('Whether the client key accepts events')),
          rateLimit: v.pipe(
            v.nullable(
              v.object({
                window: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Rate limit window in seconds'),
                ),
                count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of events accepted per window'),
                ),
              }),
            ),
            v.description("Rate limit for events sent with the key. Null when there's none"),
          ),
          dsn: v.pipe(
            v.object({
              secret: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('DSN that includes the secret key'),
              ),
              public: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Public DSN to configure SDKs with'),
              ),
              csp: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Endpoint for Content Security Policy reports'),
              ),
              security: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Endpoint for security reports'),
              ),
              minidump: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Endpoint for minidump crash reports'),
              ),
              nel: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Endpoint for Network Error Logging reports'),
              ),
              unreal: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Endpoint for Unreal Engine crash reports'),
              ),
              crons: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Endpoint for cron monitor check-ins'),
              ),
              cdn: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('URL of the JavaScript SDK Loader script'),
              ),
              playstation: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('Endpoint for PlayStation crash reports'),
              ),
              integration: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description(
                  'Base URL for integration endpoints, such as the OpenTelemetry endpoints',
                ),
              ),
              otlp_traces: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('OpenTelemetry (OTLP) endpoint for traces'),
              ),
              otlp_logs: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('OpenTelemetry (OTLP) endpoint for logs'),
              ),
            }),
            v.description('DSN and ingestion endpoints for the key'),
          ),
          browserSdkVersion: v.pipe(
            v.string(),
            v.description('JavaScript SDK version the Loader serves'),
          ),
          browserSdk: v.pipe(
            v.object({
              choices: v.pipe(
                v.array(v.array(v.string())),
                v.description(
                  'JavaScript SDK versions the Loader can serve, as [value, label] pairs',
                ),
              ),
            }),
            v.description('JavaScript SDK versions the Loader can serve'),
          ),
          dateCreated: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('When the client key was created (ISO 8601)'),
          ),
          dynamicSdkLoaderOptions: v.pipe(
            v.object({
              hasReplay: v.pipe(
                v.boolean(),
                v.description('Whether the Loader enables Session Replay'),
              ),
              hasPerformance: v.pipe(
                v.boolean(),
                v.description('Whether the Loader enables tracing'),
              ),
              hasDebug: v.pipe(
                v.boolean(),
                v.description('Whether the Loader loads the debug bundle'),
              ),
              hasFeedback: v.pipe(
                v.boolean(),
                v.description('Whether the Loader enables User Feedback'),
              ),
              hasLogsAndMetrics: v.pipe(
                v.boolean(),
                v.description('Whether the Loader enables logs and metrics'),
              ),
            }),
            v.description('Features the JavaScript SDK Loader enables'),
          ),
          useCase: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'What the key is used for, such as user or profiling. Only included for superusers',
              ),
            ),
          ),
        }),
        v.description('This represents a Sentry Project Client Key.'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        key_id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugMembers: t.procedure
    .input(v.object({ organization_id_or_slug: v.string(), project_id_or_slug: v.string() }))
    .output(
      v.array(
        v.object({
          externalUsers: v.optional(
            v.pipe(
              v.array(
                v.object({
                  externalId: v.optional(
                    v.pipe(v.string(), v.description('ID of the user or team in the provider')),
                  ),
                  userId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('ID of the Sentry user. Only set for user mappings'),
                    ),
                  ),
                  teamId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('ID of the Sentry team. Only set for team mappings'),
                    ),
                  ),
                  id: v.pipe(v.string(), v.description('ID of the external actor mapping')),
                  provider: v.pipe(
                    v.string(),
                    v.description('Provider of the external actor, such as github or slack'),
                  ),
                  externalName: v.pipe(
                    v.string(),
                    v.description('Name of the user or team in the provider, such as @octocat'),
                  ),
                  integrationId: v.pipe(
                    v.string(),
                    v.description('ID of the integration the mapping belongs to'),
                  ),
                }),
              ),
              v.description(
                "Users in external providers, such as Slack or GitHub, linked to the member's user. Included only when requested",
              ),
            ),
          ),
          id: v.pipe(v.string(), v.description('Organization member ID')),
          email: v.pipe(
            v.string(),
            v.description(
              "Email address of the member's user, or the invited email address if they have no account yet",
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              "Display name of the member's user, or their email address if they have no account yet",
            ),
          ),
          user: v.pipe(
            v.nullable(
              v.object({
                identities: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        id: v.pipe(v.string(), v.description('SSO identity ID')),
                        name: v.pipe(
                          v.string(),
                          v.description("User's identifier at the auth provider"),
                        ),
                        organization: v.pipe(
                          v.object({
                            slug: v.pipe(v.string(), v.description('Organization slug')),
                            name: v.pipe(v.string(), v.description('Organization name')),
                          }),
                          v.description('Organization the auth provider belongs to'),
                        ),
                        provider: v.pipe(
                          v.object({
                            id: v.pipe(
                              v.string(),
                              v.description('Auth provider key, such as google or saml2'),
                            ),
                            name: v.pipe(
                              v.string(),
                              v.description('Display name of the auth provider'),
                            ),
                          }),
                          v.description('Auth provider of the identity'),
                        ),
                        dateVerified: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'When the identity was last verified by signing in through the auth provider',
                          ),
                        ),
                        dateSynced: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('When the identity was last synced from the auth provider'),
                        ),
                      }),
                    ),
                    v.description(
                      'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                    ),
                  ),
                ),
                avatar: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        avatarType: v.pipe(
                          v.picklist(['letter_avatar', 'upload', 'gravatar']),
                          v.description('Avatar type'),
                        ),
                        avatarUuid: v.pipe(
                          v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                          v.description('ID of the uploaded avatar image, or null'),
                        ),
                        avatarUrl: v.pipe(
                          v.nullable(v.string()),
                          v.description('URL of the avatar image, or null if none is set'),
                        ),
                      }),
                    ),
                    v.description('User avatar'),
                  ),
                ),
                authenticators: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        id: v.pipe(v.string(), v.description('Authenticator ID')),
                        type: v.pipe(
                          v.string(),
                          v.description('Authenticator type, such as totp, sms, u2f or recovery'),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.description('Display name of the authenticator type'),
                        ),
                        dateCreated: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('When the authenticator was added'),
                        ),
                        dateUsed: v.pipe(
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ),
                          v.description('When the authenticator was last used, or null'),
                        ),
                      }),
                    ),
                    v.description(
                      'Two-factor authenticators of the user, without backup methods such as recovery codes',
                    ),
                  ),
                ),
                canReset2fa: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                    ),
                  ),
                ),
                id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('User ID')),
                name: v.pipe(
                  v.string(),
                  v.description(
                    "Display name: the user's name, or their email or username if no name is set",
                  ),
                ),
                username: v.pipe(v.string(), v.description('Username')),
                email: v.pipe(v.string(), v.description('Primary email address')),
                avatarUrl: v.pipe(
                  v.string(),
                  v.description('Gravatar URL for the primary email address'),
                ),
                isActive: v.pipe(v.boolean(), v.description('Whether the account is active')),
                isSuspended: v.pipe(
                  v.boolean(),
                  v.description("Whether the account is suspended. Suspended users can't sign in"),
                ),
                hasPasswordAuth: v.pipe(
                  v.boolean(),
                  v.description('Whether the user has a password set'),
                ),
                isManaged: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the account is managed, which stops the user from changing their username, password and similar details',
                  ),
                ),
                dateJoined: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('When the account was created'),
                ),
                lastLogin: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description('When the user last signed in, or null'),
                ),
                has2fa: v.pipe(
                  v.boolean(),
                  v.description('Whether the user has two-factor authentication enabled'),
                ),
                lastActive: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description('When the user was last active, or null'),
                ),
                isSuperuser: v.pipe(v.boolean(), v.description('Whether the user is a superuser')),
                isStaff: v.pipe(v.boolean(), v.description('Whether the user has staff status')),
                experiments: v.pipe(
                  v.record(v.string(), v.string()),
                  v.description('Deprecated. Always an empty object'),
                ),
                emails: v.pipe(
                  v.array(
                    v.object({
                      id: v.pipe(v.string(), v.description('Email ID')),
                      email: v.pipe(v.string(), v.description('Email address')),
                      is_verified: v.pipe(
                        v.boolean(),
                        v.description('Whether the email address is verified'),
                      ),
                    }),
                  ),
                  v.description(
                    'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                  ),
                ),
              }),
            ),
            v.description(
              "The member's user. Null for invited members without an account, or if the user can't be found",
            ),
          ),
          orgRole: v.pipe(v.string(), v.description("ID of the member's organization role")),
          pending: v.pipe(
            v.boolean(),
            v.description(
              "Whether the member has no user account linked yet, as with an invite that hasn't been accepted",
            ),
          ),
          expired: v.pipe(v.boolean(), v.description("Whether the member's invite has expired")),
          flags: v.pipe(
            v.object({
              'idp:provisioned': v.pipe(
                v.boolean(),
                v.description(
                  "Whether the member is provisioned and managed through the organization's identity provider (SCIM)",
                ),
              ),
              'idp:role-restricted': v.pipe(
                v.boolean(),
                v.description(
                  "Whether the member's organization role is set by the identity provider through SCIM",
                ),
              ),
              'sso:linked': v.pipe(
                v.boolean(),
                v.description(
                  "Whether the member has linked their account to the organization's SSO provider",
                ),
              ),
              'sso:invalid': v.pipe(
                v.boolean(),
                v.description("Whether the member's SSO link is invalid"),
              ),
              'member-limit:restricted': v.pipe(
                v.boolean(),
                v.description("Whether the member is restricted by the plan's member limit"),
              ),
              'partnership:restricted': v.pipe(
                v.boolean(),
                v.description(
                  "Whether the member is managed by an active partnership and can't be changed until it ends",
                ),
              ),
            }),
            v.description('Member flags'),
          ),
          dateCreated: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the member was added or invited'),
          ),
          inviteStatus: v.pipe(
            v.nullable(v.picklist(['approved', 'requested_to_be_invited', 'requested_to_join'])),
            v.description('Invite status'),
          ),
          inviterName: v.pipe(
            v.nullable(v.string()),
            v.description('Name of the user who invited the member, or null'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlug: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        monitor_id_or_slug: v.string(),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.string(), v.description('ID of the monitor')),
        name: v.pipe(v.string(), v.description('Name of the monitor')),
        slug: v.pipe(
          v.string(),
          v.description('Slug that identifies the monitor in the organization'),
        ),
        status: v.pipe(
          v.picklist(['active', 'disabled', 'pending_deletion', 'deletion_in_progress']),
          v.description("Status of the monitor. Disabled monitors don't accept check-ins"),
        ),
        isMuted: v.pipe(
          v.boolean(),
          v.description("Whether incidents are muted in all of the monitor's environments"),
        ),
        isUpserting: v.pipe(
          v.boolean(),
          v.description('Whether the most recent check-in was an upsert check-in'),
        ),
        config: v.pipe(
          v.object({
            schedule_type: v.pipe(
              v.picklist(['crontab', 'interval']),
              v.description('Type of schedule: crontab or interval'),
            ),
            schedule: v.pipe(
              v.union([
                v.string(),
                v.array(
                  v.union([
                    v.pipe(v.number(), v.integer()),
                    v.picklist(['year', 'month', 'week', 'day', 'hour', 'minute']),
                  ]),
                ),
              ]),
              v.description(
                'Schedule of the monitor: a crontab string, or a [value, unit] pair for intervals, such as [1, "day"]',
              ),
            ),
            checkin_margin: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'How long in minutes after the expected check-in time to wait before the check-in counts as missed',
              ),
            ),
            max_runtime: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'How long in minutes a check-in can stay in progress before it counts as failed',
              ),
            ),
            timezone: v.pipe(
              v.nullable(v.string()),
              v.description('Timezone the schedule is evaluated in, as a tz database name'),
            ),
            failure_issue_threshold: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'Number of consecutive missed or failed check-ins before an issue is created',
              ),
            ),
            recovery_threshold: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'Number of consecutive successful check-ins before the issue is resolved',
              ),
            ),
            alert_rule_id: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('ID of the alert rule linked to the monitor'),
            ),
          }),
          v.description('Configuration of the monitor'),
        ),
        dateCreated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the monitor was created (ISO 8601)'),
        ),
        project: v.pipe(
          v.object({
            stats: v.optional(
              v.pipe(
                v.union([
                  v.array(v.array(v.pipe(v.number(), v.integer()))),
                  v.record(v.string(), v.pipe(v.number(), v.integer())),
                ]),
                v.description(
                  'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
                ),
              ),
            ),
            transactionStats: v.optional(
              v.pipe(
                v.array(v.array(v.pipe(v.number(), v.integer()))),
                v.description(
                  'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
                ),
              ),
            ),
            sessionStats: v.optional(
              v.pipe(
                v.object({
                  currentCrashFreeRate: v.pipe(
                    v.nullable(v.number()),
                    v.description(
                      "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                    ),
                  ),
                  previousCrashFreeRate: v.pipe(
                    v.nullable(v.number()),
                    v.description(
                      "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                    ),
                  ),
                  hasHealthData: v.pipe(
                    v.boolean(),
                    v.description('Whether the project has release health (session) data'),
                  ),
                }),
                v.description(
                  'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
                ),
              ),
            ),
            id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('ID of the project')),
            slug: v.pipe(
              v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
              v.description('Slug of the project'),
            ),
            name: v.pipe(v.string(), v.description('Name of the project')),
            platform: v.pipe(v.nullable(v.string()), v.description('Platform of the project')),
            dateCreated: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When the project was created (ISO 8601)'),
            ),
            isBookmarked: v.pipe(
              v.boolean(),
              v.description('Whether the requesting user bookmarked the project'),
            ),
            isMember: v.pipe(
              v.boolean(),
              v.description(
                'Whether the requesting user is a member of a team with access to the project',
              ),
            ),
            features: v.pipe(
              v.array(v.string()),
              v.description('Features enabled for the project'),
            ),
            firstEvent: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('When the project received its first event (ISO 8601)'),
            ),
            firstTransactionEvent: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent transactions'),
            ),
            access: v.pipe(
              v.array(v.string()),
              v.description(
                'Scopes the requesting user has on the project through team membership and organization role',
              ),
            ),
            hasAccess: v.pipe(
              v.boolean(),
              v.description('Whether the requesting user has access to the project'),
            ),
            hasFeedbacks: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent user feedback'),
            ),
            hasFlags: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent feature flags'),
            ),
            hasMinifiedStackTrace: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent an event with a minified stack trace'),
            ),
            hasMonitors: v.pipe(
              v.boolean(),
              v.description('Whether the project has cron monitors'),
            ),
            hasNewFeedbacks: v.pipe(
              v.boolean(),
              v.description(
                'Whether the project has sent user feedback from the user feedback widget',
              ),
            ),
            hasProfiles: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent profiles'),
            ),
            hasReplays: v.pipe(v.boolean(), v.description('Whether the project has sent replays')),
            hasSessions: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent sessions'),
            ),
            hasInsightsHttp: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent HTTP request spans used by Insights'),
            ),
            hasInsightsDb: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent database spans used by Insights'),
            ),
            hasInsightsAssets: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent asset spans used by Insights'),
            ),
            hasInsightsAppStart: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent app start spans used by Insights'),
            ),
            hasInsightsScreenLoad: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent screen load spans used by Insights'),
            ),
            hasInsightsVitals: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent web vitals spans used by Insights'),
            ),
            hasInsightsCaches: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent cache spans used by Insights'),
            ),
            hasInsightsQueues: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent queue spans used by Insights'),
            ),
            hasInsightsAgentMonitoring: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent AI agent spans used by Insights'),
            ),
            hasInsightsMCP: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent MCP spans used by Insights'),
            ),
            hasLogs: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent logs. Always true outside sentry.io'),
            ),
            hasTraceMetrics: v.pipe(
              v.boolean(),
              v.description(
                'Whether the project has sent trace metrics. Always true outside sentry.io',
              ),
            ),
            isInternal: v.pipe(
              v.boolean(),
              v.description("Whether this is the Sentry install's own internal project"),
            ),
            isPublic: v.pipe(v.boolean(), v.description('Whether the project is public')),
            avatar: v.pipe(
              v.partial(
                v.object({
                  avatarType: v.pipe(
                    v.picklist(['letter_avatar', 'upload', 'gravatar']),
                    v.description('Avatar type'),
                  ),
                  avatarUuid: v.pipe(
                    v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                    v.description('ID of the uploaded avatar image, or null'),
                  ),
                  avatarUrl: v.pipe(
                    v.nullable(v.string()),
                    v.description('URL of the avatar image, or null if none is set'),
                  ),
                }),
              ),
              v.description('Avatar of the project. Always a letter avatar'),
            ),
            color: v.pipe(
              v.string(),
              v.description(
                'Hex color code for the project, derived from its slug unless set explicitly',
              ),
            ),
            status: v.pipe(
              v.string(),
              v.description('Status of the project: active, deleted, or unknown'),
            ),
          }),
          v.description('Project the monitor belongs to'),
        ),
        environments: v.pipe(
          v.array(
            v.object({
              name: v.pipe(v.string(), v.description('Name of the environment')),
              status: v.pipe(
                v.picklist([
                  'active',
                  'disabled',
                  'pending_deletion',
                  'deletion_in_progress',
                  'ok',
                  'error',
                ]),
                v.description('Status of the monitor in the environment'),
              ),
              isMuted: v.pipe(
                v.boolean(),
                v.description('Whether incidents are muted for the monitor in the environment'),
              ),
              dateCreated: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('When the monitor was created (ISO 8601)'),
              ),
              lastCheckIn: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description(
                  'When the most recent check-in was received, not counting missed check-ins (ISO 8601)',
                ),
              ),
              nextCheckIn: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description('When the next check-in is expected (ISO 8601)'),
              ),
              nextCheckInLatest: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description(
                  'Latest time the next check-in can arrive before it counts as missed (ISO 8601)',
                ),
              ),
              activeIncident: v.pipe(
                v.nullable(
                  v.object({
                    startingTimestamp: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description('When the incident started (ISO 8601)'),
                    ),
                    resolvingTimestamp: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description('When the incident was resolved (ISO 8601)'),
                    ),
                    brokenNotice: v.pipe(
                      v.nullable(
                        v.object({
                          userNotifiedTimestamp: v.pipe(
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            v.description(
                              'When users were notified that the monitor environment looks broken (ISO 8601)',
                            ),
                          ),
                          environmentMutedTimestamp: v.pipe(
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            v.description(
                              'When the broken monitor environment was muted (ISO 8601)',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Details of the broken monitor notice for the incident. Null when there's none",
                      ),
                    ),
                  }),
                ),
                v.description(
                  "Unresolved incident for the monitor in the environment. Null when there's none",
                ),
              ),
            }),
          ),
          v.description('Environments the monitor has received check-ins for'),
        ),
        owner: v.pipe(
          v.nullable(
            v.object({
              type: v.pipe(
                v.picklist(['user', 'team']),
                v.description('Whether the actor is a user or a team'),
              ),
              id: v.pipe(v.string(), v.description('ID of the user or team')),
              name: v.pipe(
                v.string(),
                v.description('Display name of the user, or slug of the team'),
              ),
              email: v.optional(
                v.pipe(v.string(), v.description('Email address of the user. Only set for users')),
              ),
            }),
          ),
          v.description("Team or user that owns the monitor. Null when there's no owner"),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlug: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        monitor_id_or_slug: v.string(),
        project: v.pipe(
          v.string(),
          v.description('The project ID or slug to associate the monitor to.'),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description(
            'Name of the monitor. Used for notifications. If not set the slug will be derived from your monitor name.',
          ),
        ),
        config: v.pipe(
          v.object({
            schedule_type: v.optional(
              v.pipe(
                v.picklist(['crontab', 'interval']),
                v.description(
                  'Currently supports "crontab" or "interval"\n\n* `crontab`\n* `interval`',
                ),
              ),
            ),
            schedule: v.pipe(
              v.any(),
              v.description(
                "Varies depending on the schedule_type. Is either a crontab string, or a 2 element tuple for intervals (e.g. [1, 'day'])",
              ),
            ),
            checkin_margin: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(40320))),
                v.description(
                  'How long (in minutes) after the expected checkin time will we wait until we consider the checkin to have been missed.',
                ),
              ),
            ),
            max_runtime: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10080))),
                v.description(
                  'How long (in minutes) is the checkin allowed to run for in CheckInStatus.IN_PROGRESS before it is considered failed. Maximum 10080 (7 days).',
                ),
              ),
            ),
            timezone: v.optional(
              v.pipe(
                v.picklist([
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
                ]),
                v.description(
                  'tz database style timezone string\n\n* `Africa/Abidjan`\n* `Africa/Accra`\n* `Africa/Addis_Ababa`\n* `Africa/Algiers`\n* `Africa/Asmara`\n* `Africa/Asmera`\n* `Africa/Bamako`\n* `Africa/Bangui`\n* `Africa/Banjul`\n* `Africa/Bissau`\n* `Africa/Blantyre`\n* `Africa/Brazzaville`\n* `Africa/Bujumbura`\n* `Africa/Cairo`\n* `Africa/Casablanca`\n* `Africa/Ceuta`\n* `Africa/Conakry`\n* `Africa/Dakar`\n* `Africa/Dar_es_Salaam`\n* `Africa/Djibouti`\n* `Africa/Douala`\n* `Africa/El_Aaiun`\n* `Africa/Freetown`\n* `Africa/Gaborone`\n* `Africa/Harare`\n* `Africa/Johannesburg`\n* `Africa/Juba`\n* `Africa/Kampala`\n* `Africa/Khartoum`\n* `Africa/Kigali`\n* `Africa/Kinshasa`\n* `Africa/Lagos`\n* `Africa/Libreville`\n* `Africa/Lome`\n* `Africa/Luanda`\n* `Africa/Lubumbashi`\n* `Africa/Lusaka`\n* `Africa/Malabo`\n* `Africa/Maputo`\n* `Africa/Maseru`\n* `Africa/Mbabane`\n* `Africa/Mogadishu`\n* `Africa/Monrovia`\n* `Africa/Nairobi`\n* `Africa/Ndjamena`\n* `Africa/Niamey`\n* `Africa/Nouakchott`\n* `Africa/Ouagadougou`\n* `Africa/Porto-Novo`\n* `Africa/Sao_Tome`\n* `Africa/Timbuktu`\n* `Africa/Tripoli`\n* `Africa/Tunis`\n* `Africa/Windhoek`\n* `America/Adak`\n* `America/Anchorage`\n* `America/Anguilla`\n* `America/Antigua`\n* `America/Araguaina`\n* `America/Argentina/Buenos_Aires`\n* `America/Argentina/Catamarca`\n* `America/Argentina/ComodRivadavia`\n* `America/Argentina/Cordoba`\n* `America/Argentina/Jujuy`\n* `America/Argentina/La_Rioja`\n* `America/Argentina/Mendoza`\n* `America/Argentina/Rio_Gallegos`\n* `America/Argentina/Salta`\n* `America/Argentina/San_Juan`\n* `America/Argentina/San_Luis`\n* `America/Argentina/Tucuman`\n* `America/Argentina/Ushuaia`\n* `America/Aruba`\n* `America/Asuncion`\n* `America/Atikokan`\n* `America/Atka`\n* `America/Bahia`\n* `America/Bahia_Banderas`\n* `America/Barbados`\n* `America/Belem`\n* `America/Belize`\n* `America/Blanc-Sablon`\n* `America/Boa_Vista`\n* `America/Bogota`\n* `America/Boise`\n* `America/Buenos_Aires`\n* `America/Cambridge_Bay`\n* `America/Campo_Grande`\n* `America/Cancun`\n* `America/Caracas`\n* `America/Catamarca`\n* `America/Cayenne`\n* `America/Cayman`\n* `America/Chicago`\n* `America/Chihuahua`\n* `America/Ciudad_Juarez`\n* `America/Coral_Harbour`\n* `America/Cordoba`\n* `America/Costa_Rica`\n* `America/Coyhaique`\n* `America/Creston`\n* `America/Cuiaba`\n* `America/Curacao`\n* `America/Danmarkshavn`\n* `America/Dawson`\n* `America/Dawson_Creek`\n* `America/Denver`\n* `America/Detroit`\n* `America/Dominica`\n* `America/Edmonton`\n* `America/Eirunepe`\n* `America/El_Salvador`\n* `America/Ensenada`\n* `America/Fort_Nelson`\n* `America/Fort_Wayne`\n* `America/Fortaleza`\n* `America/Glace_Bay`\n* `America/Godthab`\n* `America/Goose_Bay`\n* `America/Grand_Turk`\n* `America/Grenada`\n* `America/Guadeloupe`\n* `America/Guatemala`\n* `America/Guayaquil`\n* `America/Guyana`\n* `America/Halifax`\n* `America/Havana`\n* `America/Hermosillo`\n* `America/Indiana/Indianapolis`\n* `America/Indiana/Knox`\n* `America/Indiana/Marengo`\n* `America/Indiana/Petersburg`\n* `America/Indiana/Tell_City`\n* `America/Indiana/Vevay`\n* `America/Indiana/Vincennes`\n* `America/Indiana/Winamac`\n* `America/Indianapolis`\n* `America/Inuvik`\n* `America/Iqaluit`\n* `America/Jamaica`\n* `America/Jujuy`\n* `America/Juneau`\n* `America/Kentucky/Louisville`\n* `America/Kentucky/Monticello`\n* `America/Knox_IN`\n* `America/Kralendijk`\n* `America/La_Paz`\n* `America/Lima`\n* `America/Los_Angeles`\n* `America/Louisville`\n* `America/Lower_Princes`\n* `America/Maceio`\n* `America/Managua`\n* `America/Manaus`\n* `America/Marigot`\n* `America/Martinique`\n* `America/Matamoros`\n* `America/Mazatlan`\n* `America/Mendoza`\n* `America/Menominee`\n* `America/Merida`\n* `America/Metlakatla`\n* `America/Mexico_City`\n* `America/Miquelon`\n* `America/Moncton`\n* `America/Monterrey`\n* `America/Montevideo`\n* `America/Montreal`\n* `America/Montserrat`\n* `America/Nassau`\n* `America/New_York`\n* `America/Nipigon`\n* `America/Nome`\n* `America/Noronha`\n* `America/North_Dakota/Beulah`\n* `America/North_Dakota/Center`\n* `America/North_Dakota/New_Salem`\n* `America/Nuuk`\n* `America/Ojinaga`\n* `America/Panama`\n* `America/Pangnirtung`\n* `America/Paramaribo`\n* `America/Phoenix`\n* `America/Port-au-Prince`\n* `America/Port_of_Spain`\n* `America/Porto_Acre`\n* `America/Porto_Velho`\n* `America/Puerto_Rico`\n* `America/Punta_Arenas`\n* `America/Rainy_River`\n* `America/Rankin_Inlet`\n* `America/Recife`\n* `America/Regina`\n* `America/Resolute`\n* `America/Rio_Branco`\n* `America/Rosario`\n* `America/Santa_Isabel`\n* `America/Santarem`\n* `America/Santiago`\n* `America/Santo_Domingo`\n* `America/Sao_Paulo`\n* `America/Scoresbysund`\n* `America/Shiprock`\n* `America/Sitka`\n* `America/St_Barthelemy`\n* `America/St_Johns`\n* `America/St_Kitts`\n* `America/St_Lucia`\n* `America/St_Thomas`\n* `America/St_Vincent`\n* `America/Swift_Current`\n* `America/Tegucigalpa`\n* `America/Thule`\n* `America/Thunder_Bay`\n* `America/Tijuana`\n* `America/Toronto`\n* `America/Tortola`\n* `America/Vancouver`\n* `America/Virgin`\n* `America/Whitehorse`\n* `America/Winnipeg`\n* `America/Yakutat`\n* `America/Yellowknife`\n* `Antarctica/Casey`\n* `Antarctica/Davis`\n* `Antarctica/DumontDUrville`\n* `Antarctica/Macquarie`\n* `Antarctica/Mawson`\n* `Antarctica/McMurdo`\n* `Antarctica/Palmer`\n* `Antarctica/Rothera`\n* `Antarctica/South_Pole`\n* `Antarctica/Syowa`\n* `Antarctica/Troll`\n* `Antarctica/Vostok`\n* `Arctic/Longyearbyen`\n* `Asia/Aden`\n* `Asia/Almaty`\n* `Asia/Amman`\n* `Asia/Anadyr`\n* `Asia/Aqtau`\n* `Asia/Aqtobe`\n* `Asia/Ashgabat`\n* `Asia/Ashkhabad`\n* `Asia/Atyrau`\n* `Asia/Baghdad`\n* `Asia/Bahrain`\n* `Asia/Baku`\n* `Asia/Bangkok`\n* `Asia/Barnaul`\n* `Asia/Beirut`\n* `Asia/Bishkek`\n* `Asia/Brunei`\n* `Asia/Calcutta`\n* `Asia/Chita`\n* `Asia/Choibalsan`\n* `Asia/Chongqing`\n* `Asia/Chungking`\n* `Asia/Colombo`\n* `Asia/Dacca`\n* `Asia/Damascus`\n* `Asia/Dhaka`\n* `Asia/Dili`\n* `Asia/Dubai`\n* `Asia/Dushanbe`\n* `Asia/Famagusta`\n* `Asia/Gaza`\n* `Asia/Harbin`\n* `Asia/Hebron`\n* `Asia/Ho_Chi_Minh`\n* `Asia/Hong_Kong`\n* `Asia/Hovd`\n* `Asia/Irkutsk`\n* `Asia/Istanbul`\n* `Asia/Jakarta`\n* `Asia/Jayapura`\n* `Asia/Jerusalem`\n* `Asia/Kabul`\n* `Asia/Kamchatka`\n* `Asia/Karachi`\n* `Asia/Kashgar`\n* `Asia/Kathmandu`\n* `Asia/Katmandu`\n* `Asia/Khandyga`\n* `Asia/Kolkata`\n* `Asia/Krasnoyarsk`\n* `Asia/Kuala_Lumpur`\n* `Asia/Kuching`\n* `Asia/Kuwait`\n* `Asia/Macao`\n* `Asia/Macau`\n* `Asia/Magadan`\n* `Asia/Makassar`\n* `Asia/Manila`\n* `Asia/Muscat`\n* `Asia/Nicosia`\n* `Asia/Novokuznetsk`\n* `Asia/Novosibirsk`\n* `Asia/Omsk`\n* `Asia/Oral`\n* `Asia/Phnom_Penh`\n* `Asia/Pontianak`\n* `Asia/Pyongyang`\n* `Asia/Qatar`\n* `Asia/Qostanay`\n* `Asia/Qyzylorda`\n* `Asia/Rangoon`\n* `Asia/Riyadh`\n* `Asia/Saigon`\n* `Asia/Sakhalin`\n* `Asia/Samarkand`\n* `Asia/Seoul`\n* `Asia/Shanghai`\n* `Asia/Singapore`\n* `Asia/Srednekolymsk`\n* `Asia/Taipei`\n* `Asia/Tashkent`\n* `Asia/Tbilisi`\n* `Asia/Tehran`\n* `Asia/Tel_Aviv`\n* `Asia/Thimbu`\n* `Asia/Thimphu`\n* `Asia/Tokyo`\n* `Asia/Tomsk`\n* `Asia/Ujung_Pandang`\n* `Asia/Ulaanbaatar`\n* `Asia/Ulan_Bator`\n* `Asia/Urumqi`\n* `Asia/Ust-Nera`\n* `Asia/Vientiane`\n* `Asia/Vladivostok`\n* `Asia/Yakutsk`\n* `Asia/Yangon`\n* `Asia/Yekaterinburg`\n* `Asia/Yerevan`\n* `Atlantic/Azores`\n* `Atlantic/Bermuda`\n* `Atlantic/Canary`\n* `Atlantic/Cape_Verde`\n* `Atlantic/Faeroe`\n* `Atlantic/Faroe`\n* `Atlantic/Jan_Mayen`\n* `Atlantic/Madeira`\n* `Atlantic/Reykjavik`\n* `Atlantic/South_Georgia`\n* `Atlantic/St_Helena`\n* `Atlantic/Stanley`\n* `Australia/ACT`\n* `Australia/Adelaide`\n* `Australia/Brisbane`\n* `Australia/Broken_Hill`\n* `Australia/Canberra`\n* `Australia/Currie`\n* `Australia/Darwin`\n* `Australia/Eucla`\n* `Australia/Hobart`\n* `Australia/LHI`\n* `Australia/Lindeman`\n* `Australia/Lord_Howe`\n* `Australia/Melbourne`\n* `Australia/NSW`\n* `Australia/North`\n* `Australia/Perth`\n* `Australia/Queensland`\n* `Australia/South`\n* `Australia/Sydney`\n* `Australia/Tasmania`\n* `Australia/Victoria`\n* `Australia/West`\n* `Australia/Yancowinna`\n* `Brazil/Acre`\n* `Brazil/DeNoronha`\n* `Brazil/East`\n* `Brazil/West`\n* `CET`\n* `CST6CDT`\n* `Canada/Atlantic`\n* `Canada/Central`\n* `Canada/Eastern`\n* `Canada/Mountain`\n* `Canada/Newfoundland`\n* `Canada/Pacific`\n* `Canada/Saskatchewan`\n* `Canada/Yukon`\n* `Chile/Continental`\n* `Chile/EasterIsland`\n* `Cuba`\n* `EET`\n* `EST`\n* `EST5EDT`\n* `Egypt`\n* `Eire`\n* `Etc/GMT`\n* `Etc/GMT+0`\n* `Etc/GMT+1`\n* `Etc/GMT+10`\n* `Etc/GMT+11`\n* `Etc/GMT+12`\n* `Etc/GMT+2`\n* `Etc/GMT+3`\n* `Etc/GMT+4`\n* `Etc/GMT+5`\n* `Etc/GMT+6`\n* `Etc/GMT+7`\n* `Etc/GMT+8`\n* `Etc/GMT+9`\n* `Etc/GMT-0`\n* `Etc/GMT-1`\n* `Etc/GMT-10`\n* `Etc/GMT-11`\n* `Etc/GMT-12`\n* `Etc/GMT-13`\n* `Etc/GMT-14`\n* `Etc/GMT-2`\n* `Etc/GMT-3`\n* `Etc/GMT-4`\n* `Etc/GMT-5`\n* `Etc/GMT-6`\n* `Etc/GMT-7`\n* `Etc/GMT-8`\n* `Etc/GMT-9`\n* `Etc/GMT0`\n* `Etc/Greenwich`\n* `Etc/UCT`\n* `Etc/UTC`\n* `Etc/Universal`\n* `Etc/Zulu`\n* `Europe/Amsterdam`\n* `Europe/Andorra`\n* `Europe/Astrakhan`\n* `Europe/Athens`\n* `Europe/Belfast`\n* `Europe/Belgrade`\n* `Europe/Berlin`\n* `Europe/Bratislava`\n* `Europe/Brussels`\n* `Europe/Bucharest`\n* `Europe/Budapest`\n* `Europe/Busingen`\n* `Europe/Chisinau`\n* `Europe/Copenhagen`\n* `Europe/Dublin`\n* `Europe/Gibraltar`\n* `Europe/Guernsey`\n* `Europe/Helsinki`\n* `Europe/Isle_of_Man`\n* `Europe/Istanbul`\n* `Europe/Jersey`\n* `Europe/Kaliningrad`\n* `Europe/Kiev`\n* `Europe/Kirov`\n* `Europe/Kyiv`\n* `Europe/Lisbon`\n* `Europe/Ljubljana`\n* `Europe/London`\n* `Europe/Luxembourg`\n* `Europe/Madrid`\n* `Europe/Malta`\n* `Europe/Mariehamn`\n* `Europe/Minsk`\n* `Europe/Monaco`\n* `Europe/Moscow`\n* `Europe/Nicosia`\n* `Europe/Oslo`\n* `Europe/Paris`\n* `Europe/Podgorica`\n* `Europe/Prague`\n* `Europe/Riga`\n* `Europe/Rome`\n* `Europe/Samara`\n* `Europe/San_Marino`\n* `Europe/Sarajevo`\n* `Europe/Saratov`\n* `Europe/Simferopol`\n* `Europe/Skopje`\n* `Europe/Sofia`\n* `Europe/Stockholm`\n* `Europe/Tallinn`\n* `Europe/Tirane`\n* `Europe/Tiraspol`\n* `Europe/Ulyanovsk`\n* `Europe/Uzhgorod`\n* `Europe/Vaduz`\n* `Europe/Vatican`\n* `Europe/Vienna`\n* `Europe/Vilnius`\n* `Europe/Volgograd`\n* `Europe/Warsaw`\n* `Europe/Zagreb`\n* `Europe/Zaporozhye`\n* `Europe/Zurich`\n* `GB`\n* `GB-Eire`\n* `GMT`\n* `GMT+0`\n* `GMT-0`\n* `GMT0`\n* `Greenwich`\n* `HST`\n* `Hongkong`\n* `Iceland`\n* `Indian/Antananarivo`\n* `Indian/Chagos`\n* `Indian/Christmas`\n* `Indian/Cocos`\n* `Indian/Comoro`\n* `Indian/Kerguelen`\n* `Indian/Mahe`\n* `Indian/Maldives`\n* `Indian/Mauritius`\n* `Indian/Mayotte`\n* `Indian/Reunion`\n* `Iran`\n* `Israel`\n* `Jamaica`\n* `Japan`\n* `Kwajalein`\n* `Libya`\n* `MET`\n* `MST`\n* `MST7MDT`\n* `Mexico/BajaNorte`\n* `Mexico/BajaSur`\n* `Mexico/General`\n* `NZ`\n* `NZ-CHAT`\n* `Navajo`\n* `PRC`\n* `PST8PDT`\n* `Pacific/Apia`\n* `Pacific/Auckland`\n* `Pacific/Bougainville`\n* `Pacific/Chatham`\n* `Pacific/Chuuk`\n* `Pacific/Easter`\n* `Pacific/Efate`\n* `Pacific/Enderbury`\n* `Pacific/Fakaofo`\n* `Pacific/Fiji`\n* `Pacific/Funafuti`\n* `Pacific/Galapagos`\n* `Pacific/Gambier`\n* `Pacific/Guadalcanal`\n* `Pacific/Guam`\n* `Pacific/Honolulu`\n* `Pacific/Johnston`\n* `Pacific/Kanton`\n* `Pacific/Kiritimati`\n* `Pacific/Kosrae`\n* `Pacific/Kwajalein`\n* `Pacific/Majuro`\n* `Pacific/Marquesas`\n* `Pacific/Midway`\n* `Pacific/Nauru`\n* `Pacific/Niue`\n* `Pacific/Norfolk`\n* `Pacific/Noumea`\n* `Pacific/Pago_Pago`\n* `Pacific/Palau`\n* `Pacific/Pitcairn`\n* `Pacific/Pohnpei`\n* `Pacific/Ponape`\n* `Pacific/Port_Moresby`\n* `Pacific/Rarotonga`\n* `Pacific/Saipan`\n* `Pacific/Samoa`\n* `Pacific/Tahiti`\n* `Pacific/Tarawa`\n* `Pacific/Tongatapu`\n* `Pacific/Truk`\n* `Pacific/Wake`\n* `Pacific/Wallis`\n* `Pacific/Yap`\n* `Poland`\n* `Portugal`\n* `ROC`\n* `ROK`\n* `Singapore`\n* `Turkey`\n* `UCT`\n* `US/Alaska`\n* `US/Aleutian`\n* `US/Arizona`\n* `US/Central`\n* `US/East-Indiana`\n* `US/Eastern`\n* `US/Hawaii`\n* `US/Indiana-Starke`\n* `US/Michigan`\n* `US/Mountain`\n* `US/Pacific`\n* `US/Samoa`\n* `UTC`\n* `Universal`\n* `W-SU`\n* `WET`\n* `Zulu`\n* `localtime`',
                ),
              ),
            ),
            failure_issue_threshold: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(720))),
                v.description(
                  'How many consecutive missed or failed check-ins in a row before creating a new issue.',
                ),
              ),
            ),
            recovery_threshold: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(720))),
                v.description('How many successful check-ins in a row before resolving an issue.'),
              ),
            ),
          }),
          v.description('The configuration for the monitor.'),
        ),
        slug: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(?![0-9]+$)[a-z0-9_\-]+$/), v.maxCodePoints(50)),
            v.description(
              'Uniquely identifies your monitor within your organization. Changing this slug will require updates to any instrumented check-in calls.',
            ),
          ),
        ),
        status: v.pipe(
          v.optional(v.picklist(['active', 'disabled']), 'active'),
          v.description(
            'Status of the monitor. Disabled monitors will not accept events and will not count towards the monitor quota.\n\n* `active`\n* `disabled`',
          ),
        ),
        owner: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the team or user that owns the monitor. (eg. user:51 or team:6)',
            ),
          ),
        ),
        is_muted: v.optional(
          v.pipe(v.boolean(), v.description('Disable creation of monitor incidents')),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.string(), v.description('ID of the monitor')),
        name: v.pipe(v.string(), v.description('Name of the monitor')),
        slug: v.pipe(
          v.string(),
          v.description('Slug that identifies the monitor in the organization'),
        ),
        status: v.pipe(
          v.picklist(['active', 'disabled', 'pending_deletion', 'deletion_in_progress']),
          v.description("Status of the monitor. Disabled monitors don't accept check-ins"),
        ),
        isMuted: v.pipe(
          v.boolean(),
          v.description("Whether incidents are muted in all of the monitor's environments"),
        ),
        isUpserting: v.pipe(
          v.boolean(),
          v.description('Whether the most recent check-in was an upsert check-in'),
        ),
        config: v.pipe(
          v.object({
            schedule_type: v.pipe(
              v.picklist(['crontab', 'interval']),
              v.description('Type of schedule: crontab or interval'),
            ),
            schedule: v.pipe(
              v.union([
                v.string(),
                v.array(
                  v.union([
                    v.pipe(v.number(), v.integer()),
                    v.picklist(['year', 'month', 'week', 'day', 'hour', 'minute']),
                  ]),
                ),
              ]),
              v.description(
                'Schedule of the monitor: a crontab string, or a [value, unit] pair for intervals, such as [1, "day"]',
              ),
            ),
            checkin_margin: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'How long in minutes after the expected check-in time to wait before the check-in counts as missed',
              ),
            ),
            max_runtime: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'How long in minutes a check-in can stay in progress before it counts as failed',
              ),
            ),
            timezone: v.pipe(
              v.nullable(v.string()),
              v.description('Timezone the schedule is evaluated in, as a tz database name'),
            ),
            failure_issue_threshold: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'Number of consecutive missed or failed check-ins before an issue is created',
              ),
            ),
            recovery_threshold: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'Number of consecutive successful check-ins before the issue is resolved',
              ),
            ),
            alert_rule_id: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('ID of the alert rule linked to the monitor'),
            ),
          }),
          v.description('Configuration of the monitor'),
        ),
        dateCreated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the monitor was created (ISO 8601)'),
        ),
        project: v.pipe(
          v.object({
            stats: v.optional(
              v.pipe(
                v.union([
                  v.array(v.array(v.pipe(v.number(), v.integer()))),
                  v.record(v.string(), v.pipe(v.number(), v.integer())),
                ]),
                v.description(
                  'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
                ),
              ),
            ),
            transactionStats: v.optional(
              v.pipe(
                v.array(v.array(v.pipe(v.number(), v.integer()))),
                v.description(
                  'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
                ),
              ),
            ),
            sessionStats: v.optional(
              v.pipe(
                v.object({
                  currentCrashFreeRate: v.pipe(
                    v.nullable(v.number()),
                    v.description(
                      "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                    ),
                  ),
                  previousCrashFreeRate: v.pipe(
                    v.nullable(v.number()),
                    v.description(
                      "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                    ),
                  ),
                  hasHealthData: v.pipe(
                    v.boolean(),
                    v.description('Whether the project has release health (session) data'),
                  ),
                }),
                v.description(
                  'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
                ),
              ),
            ),
            id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('ID of the project')),
            slug: v.pipe(
              v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
              v.description('Slug of the project'),
            ),
            name: v.pipe(v.string(), v.description('Name of the project')),
            platform: v.pipe(v.nullable(v.string()), v.description('Platform of the project')),
            dateCreated: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When the project was created (ISO 8601)'),
            ),
            isBookmarked: v.pipe(
              v.boolean(),
              v.description('Whether the requesting user bookmarked the project'),
            ),
            isMember: v.pipe(
              v.boolean(),
              v.description(
                'Whether the requesting user is a member of a team with access to the project',
              ),
            ),
            features: v.pipe(
              v.array(v.string()),
              v.description('Features enabled for the project'),
            ),
            firstEvent: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('When the project received its first event (ISO 8601)'),
            ),
            firstTransactionEvent: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent transactions'),
            ),
            access: v.pipe(
              v.array(v.string()),
              v.description(
                'Scopes the requesting user has on the project through team membership and organization role',
              ),
            ),
            hasAccess: v.pipe(
              v.boolean(),
              v.description('Whether the requesting user has access to the project'),
            ),
            hasFeedbacks: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent user feedback'),
            ),
            hasFlags: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent feature flags'),
            ),
            hasMinifiedStackTrace: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent an event with a minified stack trace'),
            ),
            hasMonitors: v.pipe(
              v.boolean(),
              v.description('Whether the project has cron monitors'),
            ),
            hasNewFeedbacks: v.pipe(
              v.boolean(),
              v.description(
                'Whether the project has sent user feedback from the user feedback widget',
              ),
            ),
            hasProfiles: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent profiles'),
            ),
            hasReplays: v.pipe(v.boolean(), v.description('Whether the project has sent replays')),
            hasSessions: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent sessions'),
            ),
            hasInsightsHttp: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent HTTP request spans used by Insights'),
            ),
            hasInsightsDb: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent database spans used by Insights'),
            ),
            hasInsightsAssets: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent asset spans used by Insights'),
            ),
            hasInsightsAppStart: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent app start spans used by Insights'),
            ),
            hasInsightsScreenLoad: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent screen load spans used by Insights'),
            ),
            hasInsightsVitals: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent web vitals spans used by Insights'),
            ),
            hasInsightsCaches: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent cache spans used by Insights'),
            ),
            hasInsightsQueues: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent queue spans used by Insights'),
            ),
            hasInsightsAgentMonitoring: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent AI agent spans used by Insights'),
            ),
            hasInsightsMCP: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent MCP spans used by Insights'),
            ),
            hasLogs: v.pipe(
              v.boolean(),
              v.description('Whether the project has sent logs. Always true outside sentry.io'),
            ),
            hasTraceMetrics: v.pipe(
              v.boolean(),
              v.description(
                'Whether the project has sent trace metrics. Always true outside sentry.io',
              ),
            ),
            isInternal: v.pipe(
              v.boolean(),
              v.description("Whether this is the Sentry install's own internal project"),
            ),
            isPublic: v.pipe(v.boolean(), v.description('Whether the project is public')),
            avatar: v.pipe(
              v.partial(
                v.object({
                  avatarType: v.pipe(
                    v.picklist(['letter_avatar', 'upload', 'gravatar']),
                    v.description('Avatar type'),
                  ),
                  avatarUuid: v.pipe(
                    v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                    v.description('ID of the uploaded avatar image, or null'),
                  ),
                  avatarUrl: v.pipe(
                    v.nullable(v.string()),
                    v.description('URL of the avatar image, or null if none is set'),
                  ),
                }),
              ),
              v.description('Avatar of the project. Always a letter avatar'),
            ),
            color: v.pipe(
              v.string(),
              v.description(
                'Hex color code for the project, derived from its slug unless set explicitly',
              ),
            ),
            status: v.pipe(
              v.string(),
              v.description('Status of the project: active, deleted, or unknown'),
            ),
          }),
          v.description('Project the monitor belongs to'),
        ),
        environments: v.pipe(
          v.array(
            v.object({
              name: v.pipe(v.string(), v.description('Name of the environment')),
              status: v.pipe(
                v.picklist([
                  'active',
                  'disabled',
                  'pending_deletion',
                  'deletion_in_progress',
                  'ok',
                  'error',
                ]),
                v.description('Status of the monitor in the environment'),
              ),
              isMuted: v.pipe(
                v.boolean(),
                v.description('Whether incidents are muted for the monitor in the environment'),
              ),
              dateCreated: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('When the monitor was created (ISO 8601)'),
              ),
              lastCheckIn: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description(
                  'When the most recent check-in was received, not counting missed check-ins (ISO 8601)',
                ),
              ),
              nextCheckIn: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description('When the next check-in is expected (ISO 8601)'),
              ),
              nextCheckInLatest: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description(
                  'Latest time the next check-in can arrive before it counts as missed (ISO 8601)',
                ),
              ),
              activeIncident: v.pipe(
                v.nullable(
                  v.object({
                    startingTimestamp: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description('When the incident started (ISO 8601)'),
                    ),
                    resolvingTimestamp: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description('When the incident was resolved (ISO 8601)'),
                    ),
                    brokenNotice: v.pipe(
                      v.nullable(
                        v.object({
                          userNotifiedTimestamp: v.pipe(
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            v.description(
                              'When users were notified that the monitor environment looks broken (ISO 8601)',
                            ),
                          ),
                          environmentMutedTimestamp: v.pipe(
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            v.description(
                              'When the broken monitor environment was muted (ISO 8601)',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        "Details of the broken monitor notice for the incident. Null when there's none",
                      ),
                    ),
                  }),
                ),
                v.description(
                  "Unresolved incident for the monitor in the environment. Null when there's none",
                ),
              ),
            }),
          ),
          v.description('Environments the monitor has received check-ins for'),
        ),
        owner: v.pipe(
          v.nullable(
            v.object({
              type: v.pipe(
                v.picklist(['user', 'team']),
                v.description('Whether the actor is a user or a team'),
              ),
              id: v.pipe(v.string(), v.description('ID of the user or team')),
              name: v.pipe(
                v.string(),
                v.description('Display name of the user, or slug of the team'),
              ),
              email: v.optional(
                v.pipe(v.string(), v.description('Email address of the user. Only set for users')),
              ),
            }),
          ),
          v.description("Team or user that owns the monitor. Null when there's no owner"),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlug: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        monitor_id_or_slug: v.string(),
        environment: v.optional(v.array(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugCheckins: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        monitor_id_or_slug: v.string(),
      }),
    )
    .output(
      v.array(
        v.object({
          groups: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                "Issues linked to the check-in's trace. Only included when requested with expand=groups",
              ),
            ),
          ),
          id: v.pipe(v.string(), v.description('ID of the check-in')),
          environment: v.pipe(
            v.string(),
            v.description('Name of the environment the check-in belongs to'),
          ),
          status: v.pipe(
            v.picklist(['unknown', 'ok', 'error', 'in_progress', 'missed', 'timeout']),
            v.description('Status of the check-in'),
          ),
          duration: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Duration of the job run in milliseconds'),
          ),
          dateCreated: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('When the check-in was stored (ISO 8601)'),
          ),
          dateAdded: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the check-in was received (ISO 8601)'),
          ),
          dateUpdated: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the check-in was last updated (ISO 8601)'),
          ),
          dateInProgress: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'When the first in_progress check-in was received (ISO 8601). Null when none was sent',
            ),
          ),
          dateClock: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Clock time the check-in was processed at, relative to other check-in tasks (ISO 8601)',
            ),
          ),
          expectedTime: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('When the check-in was expected (ISO 8601)'),
          ),
          monitorConfig: v.pipe(
            v.object({
              schedule_type: v.pipe(
                v.picklist(['crontab', 'interval']),
                v.description('Type of schedule: crontab or interval'),
              ),
              schedule: v.pipe(
                v.union([
                  v.string(),
                  v.array(
                    v.union([
                      v.pipe(v.number(), v.integer()),
                      v.picklist(['year', 'month', 'week', 'day', 'hour', 'minute']),
                    ]),
                  ),
                ]),
                v.description(
                  'Schedule of the monitor: a crontab string, or a [value, unit] pair for intervals, such as [1, "day"]',
                ),
              ),
              checkin_margin: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'How long in minutes after the expected check-in time to wait before the check-in counts as missed',
                ),
              ),
              max_runtime: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'How long in minutes a check-in can stay in progress before it counts as failed',
                ),
              ),
              timezone: v.pipe(
                v.nullable(v.string()),
                v.description('Timezone the schedule is evaluated in, as a tz database name'),
              ),
              failure_issue_threshold: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'Number of consecutive missed or failed check-ins before an issue is created',
                ),
              ),
              recovery_threshold: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'Number of consecutive successful check-ins before the issue is resolved',
                ),
              ),
              alert_rule_id: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description('ID of the alert rule linked to the monitor'),
              ),
            }),
            v.description('Monitor configuration when the check-in was received'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugOwnership: t.procedure
    .input(v.object({ organization_id_or_slug: v.string(), project_id_or_slug: v.string() }))
    .output(
      v.object({
        schema: v.optional(
          v.pipe(
            v.nullable(
              v.object({
                $version: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Version of the ownership rules schema'),
                ),
                rules: v.pipe(
                  v.array(
                    v.object({
                      matcher: v.pipe(
                        v.object({
                          type: v.pipe(
                            v.string(),
                            v.description(
                              'What the rule matches on, path, module, url, codeowners or tags.<key>',
                            ),
                          ),
                          pattern: v.pipe(
                            v.string(),
                            v.description('Pattern the value is matched against'),
                          ),
                        }),
                        v.description('What the rule matches'),
                      ),
                      owners: v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              type: v.pipe(
                                v.string(),
                                v.description('Whether the owner is a user or a team'),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Email of the user, or slug of the team'),
                              ),
                              id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    'ID of the user or team. Only set when the owner was resolved',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Owner as it appears in the API response (after identifier->name rename).',
                            ),
                          ),
                        ),
                        v.description('Owners the rule assigns'),
                      ),
                    }),
                  ),
                  v.description('Ownership rules, in order'),
                ),
              }),
            ),
            v.description('Parsed ownership rules. Null when there are no rules'),
          ),
        ),
        raw: v.pipe(v.nullable(v.string()), v.description('Ownership rules as text')),
        fallthrough: v.pipe(
          v.boolean(),
          v.description('Whether issues that match no rule are assigned to all project members'),
        ),
        dateCreated: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the ownership rules were created (ISO 8601)'),
        ),
        lastUpdated: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the ownership rules were last updated (ISO 8601)'),
        ),
        isActive: v.pipe(v.boolean(), v.description('Whether the ownership rules are active')),
        autoAssignment: v.pipe(
          v.string(),
          v.description(
            'Auto-assignment setting: Auto Assign to Suspect Commits, Auto Assign to Issue Owner or Turn off Auto-Assignment',
          ),
        ),
        codeownersAutoSync: v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether CODEOWNERS files sync automatically when they change'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugOwnership: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        raw: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Raw input for ownership configuration. See the [Ownership Rules Documentation](/product/issues/ownership-rules/) to learn more.',
            ),
          ),
        ),
        fallthrough: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'A boolean determining who to assign ownership to when an ownership rule has no match. If set to `True`, all project members are made owners. Otherwise, no owners are set.',
            ),
          ),
        ),
        autoAssignment: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Auto-assignment settings. The available options are:\n- Auto Assign to Issue Owner\n- Auto Assign to Suspect Commits\n- Turn off Auto-Assignment',
            ),
          ),
        ),
        codeownersAutoSync: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Set to `True` to sync issue owners with CODEOWNERS updates in a release.'),
        ),
      }),
    )
    .output(
      v.object({
        schema: v.optional(
          v.pipe(
            v.nullable(
              v.object({
                $version: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Version of the ownership rules schema'),
                ),
                rules: v.pipe(
                  v.array(
                    v.object({
                      matcher: v.pipe(
                        v.object({
                          type: v.pipe(
                            v.string(),
                            v.description(
                              'What the rule matches on, path, module, url, codeowners or tags.<key>',
                            ),
                          ),
                          pattern: v.pipe(
                            v.string(),
                            v.description('Pattern the value is matched against'),
                          ),
                        }),
                        v.description('What the rule matches'),
                      ),
                      owners: v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              type: v.pipe(
                                v.string(),
                                v.description('Whether the owner is a user or a team'),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Email of the user, or slug of the team'),
                              ),
                              id: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    'ID of the user or team. Only set when the owner was resolved',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Owner as it appears in the API response (after identifier->name rename).',
                            ),
                          ),
                        ),
                        v.description('Owners the rule assigns'),
                      ),
                    }),
                  ),
                  v.description('Ownership rules, in order'),
                ),
              }),
            ),
            v.description('Parsed ownership rules. Null when there are no rules'),
          ),
        ),
        raw: v.pipe(v.nullable(v.string()), v.description('Ownership rules as text')),
        fallthrough: v.pipe(
          v.boolean(),
          v.description('Whether issues that match no rule are assigned to all project members'),
        ),
        dateCreated: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the ownership rules were created (ISO 8601)'),
        ),
        lastUpdated: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the ownership rules were last updated (ISO 8601)'),
        ),
        isActive: v.pipe(v.boolean(), v.description('Whether the ownership rules are active')),
        autoAssignment: v.pipe(
          v.string(),
          v.description(
            'Auto-assignment setting: Auto Assign to Suspect Commits, Auto Assign to Issue Owner or Turn off Auto-Assignment',
          ),
        ),
        codeownersAutoSync: v.pipe(
          v.nullable(v.boolean()),
          v.description('Whether CODEOWNERS files sync automatically when they change'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusCheckRules: t.procedure
    .input(v.object({ organization_id_or_slug: v.string(), project_id_or_slug: v.string() }))
    .output(
      v.object({
        enabled: v.pipe(
          v.boolean(),
          v.description('Whether size status checks are enabled for the project'),
        ),
        rules: v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.string(), v.description('ID of the rule')),
              metric: v.pipe(
                v.picklist(['install_size', 'download_size']),
                v.description('Size metric the rule checks: install_size or download_size'),
              ),
              measurement: v.pipe(
                v.picklist(['absolute', 'absolute_diff', 'relative_diff']),
                v.description(
                  'How the rule measures size: absolute (size in bytes), absolute_diff (increase in bytes) or relative_diff (increase in percent)',
                ),
              ),
              value: v.pipe(
                v.string(),
                v.description(
                  'Threshold that makes the status check fail, in bytes or percent depending on measurement',
                ),
              ),
              filterQuery: v.pipe(
                v.string(),
                v.description('Search query that selects the builds the rule applies to'),
              ),
              filters: v.pipe(
                v.nullable(
                  v.array(
                    v.object({
                      key: v.pipe(
                        v.picklist([
                          'app_id',
                          'build_configuration_name',
                          'git_head_ref',
                          'platform_name',
                        ]),
                        v.description(
                          'Build field the filter checks: app_id, build_configuration_name, git_head_ref or platform_name',
                        ),
                      ),
                      conditions: v.pipe(
                        v.array(
                          v.object({
                            operator: v.pipe(
                              v.picklist([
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
                              ]),
                              v.description(
                                "How the condition compares the build's value, such as equals or startsWith",
                              ),
                            ),
                            values: v.pipe(
                              v.array(v.string()),
                              v.description('Values the condition compares against'),
                            ),
                          }),
                        ),
                        v.description('Conditions on the field'),
                      ),
                    }),
                  ),
                ),
                v.description(
                  "filterQuery parsed into filters. Null when the query can't be parsed",
                ),
              ),
              artifactType: v.pipe(
                v.picklist([
                  'main_artifact',
                  'watch_artifact',
                  'android_dynamic_feature_artifact',
                  'app_clip_artifact',
                  'all_artifacts',
                ]),
                v.description(
                  'Components the rule applies to, such as main_artifact or all_artifacts',
                ),
              ),
            }),
          ),
          v.description('Rules that make the size status check fail'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusChecksSkip: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        sha: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{40}$/), v.maxCodePoints(40)),
          v.description('The full 40-character lowercase commit SHA.'),
        ),
        repository: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The repository name in `owner/name` format.'),
        ),
        provider: v.pipe(
          v.picklist(['github', 'github_enterprise']),
          v.description(
            'The repository integration provider.\n\n* `github`\n* `github_enterprise`',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusCheckRules: t.procedure
    .input(v.object({ organization_id_or_slug: v.string(), project_id_or_slug: v.string() }))
    .output(
      v.object({
        enabled: v.pipe(
          v.boolean(),
          v.description('Whether snapshot status checks are enabled for the project'),
        ),
        rules: v.pipe(
          v.object({
            failOnAdded: v.pipe(
              v.boolean(),
              v.description('Whether the snapshot status check fails when snapshots are added'),
            ),
            failOnRemoved: v.pipe(
              v.boolean(),
              v.description('Whether the snapshot status check fails when snapshots are removed'),
            ),
            failOnChanged: v.pipe(
              v.boolean(),
              v.description('Whether the snapshot status check fails when snapshots change'),
            ),
            failOnRenamed: v.pipe(
              v.boolean(),
              v.description('Whether the snapshot status check fails when snapshots are renamed'),
            ),
          }),
          v.description('Which snapshot changes make the status check fail'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusChecksSkip: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        sha: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9a-f]{40}$/), v.maxCodePoints(40)),
          v.description('The full 40-character lowercase commit SHA.'),
        ),
        repository: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The repository name in `owner/name` format.'),
        ),
        provider: v.pipe(
          v.picklist(['github', 'github_enterprise']),
          v.description(
            'The repository integration provider.\n\n* `github`\n* `github_enterprise`',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsBuildDistributionLatest: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        appId: v.pipe(v.string(), v.minCodePoints(1)),
        platform: v.picklist(['apple', 'android']),
        buildVersion: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        buildNumber: v.optional(v.union([v.pipe(v.number(), v.integer()), v.string()])),
        mainBinaryIdentifier: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        buildConfiguration: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        codesigningType: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        installGroups: v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.object({
        latestArtifact: v.pipe(
          v.nullable(
            v.object({
              buildId: v.pipe(v.string(), v.description('ID of the build')),
              state: v.pipe(
                v.picklist(['UPLOADING', 'UPLOADED', 'PROCESSED', 'FAILED']),
                v.description('State of the build'),
              ),
              appInfo: v.pipe(
                v.object({
                  appId: v.pipe(
                    v.nullable(v.string()),
                    v.description('App identifier of the build'),
                  ),
                  name: v.pipe(v.nullable(v.string()), v.description('App name')),
                  version: v.pipe(v.nullable(v.string()), v.description('Version of the build')),
                  buildNumber: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description('Build number'),
                  ),
                  artifactType: v.pipe(
                    v.nullable(v.picklist(['XCARCHIVE', 'AAB', 'APK'])),
                    v.description('Type of the build file'),
                  ),
                  dateAdded: v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description('When the build was uploaded (ISO 8601)'),
                  ),
                  dateBuilt: v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description('When the build was built (ISO 8601)'),
                  ),
                }),
                v.description('App details of the build'),
              ),
              gitInfo: v.pipe(
                v.nullable(
                  v.object({
                    headSha: v.pipe(
                      v.nullable(v.string()),
                      v.description('Commit SHA of the build'),
                    ),
                    baseSha: v.pipe(
                      v.nullable(v.string()),
                      v.description('Commit SHA of the base the build is compared against'),
                    ),
                    provider: v.pipe(
                      v.nullable(v.string()),
                      v.description('Version control provider, such as github'),
                    ),
                    headRepoName: v.pipe(
                      v.nullable(v.string()),
                      v.description('Repository name of the head commit'),
                    ),
                    baseRepoName: v.pipe(
                      v.nullable(v.string()),
                      v.description('Repository name of the base commit'),
                    ),
                    headRef: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
                          ),
                          v.maxCodePoints(255),
                        ),
                      ),
                      v.description('Branch or ref of the head commit'),
                    ),
                    baseRef: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
                          ),
                          v.maxCodePoints(255),
                        ),
                      ),
                      v.description('Branch or ref of the base commit'),
                    ),
                    prNumber: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Pull request number'),
                    ),
                  }),
                ),
                v.description('Version control details of the build. Null when the build has none'),
              ),
              platform: v.pipe(
                v.nullable(v.string()),
                v.description('Platform of the build, in uppercase'),
              ),
              projectId: v.pipe(
                v.string(),
                v.description('ID of the project the build belongs to'),
              ),
              projectSlug: v.pipe(
                v.string(),
                v.description('Slug of the project the build belongs to'),
              ),
              buildConfiguration: v.pipe(
                v.nullable(v.string()),
                v.description('Name of the build configuration, such as Release'),
              ),
              isInstallable: v.pipe(
                v.boolean(),
                v.description('Whether the build can be installed'),
              ),
              installUrl: v.pipe(
                v.nullable(v.pipe(v.string(), v.url())),
                v.description("URL to install the build. Null when the build isn't installable"),
              ),
              installUrlExpiresAt: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description('When installUrl expires (ISO 8601)'),
              ),
              downloadCount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of times the build was downloaded'),
              ),
              releaseNotes: v.pipe(
                v.nullable(v.string()),
                v.description('Release notes uploaded with the build'),
              ),
              installGroups: v.pipe(
                v.nullable(v.array(v.string())),
                v.description('Install groups the build belongs to'),
              ),
              isCodeSignatureValid: v.pipe(
                v.nullable(v.boolean()),
                v.description(
                  "Whether the build's code signature is valid. Only set for Apple builds",
                ),
              ),
              profileName: v.pipe(
                v.nullable(v.string()),
                v.description('Name of the provisioning profile. Only set for Apple builds'),
              ),
              codesigningType: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Code signing type, such as development or app-store. Only set for Apple builds',
                ),
              ),
            }),
          ),
          v.description(
            "Latest installable build that matches the filters. Null when there's none",
          ),
        ),
        currentArtifact: v.pipe(
          v.nullable(
            v.object({
              buildId: v.pipe(v.string(), v.description('ID of the build')),
              state: v.pipe(
                v.picklist(['UPLOADING', 'UPLOADED', 'PROCESSED', 'FAILED']),
                v.description('State of the build'),
              ),
              appInfo: v.pipe(
                v.object({
                  appId: v.pipe(
                    v.nullable(v.string()),
                    v.description('App identifier of the build'),
                  ),
                  name: v.pipe(v.nullable(v.string()), v.description('App name')),
                  version: v.pipe(v.nullable(v.string()), v.description('Version of the build')),
                  buildNumber: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description('Build number'),
                  ),
                  artifactType: v.pipe(
                    v.nullable(v.picklist(['XCARCHIVE', 'AAB', 'APK'])),
                    v.description('Type of the build file'),
                  ),
                  dateAdded: v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description('When the build was uploaded (ISO 8601)'),
                  ),
                  dateBuilt: v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description('When the build was built (ISO 8601)'),
                  ),
                }),
                v.description('App details of the build'),
              ),
              gitInfo: v.pipe(
                v.nullable(
                  v.object({
                    headSha: v.pipe(
                      v.nullable(v.string()),
                      v.description('Commit SHA of the build'),
                    ),
                    baseSha: v.pipe(
                      v.nullable(v.string()),
                      v.description('Commit SHA of the base the build is compared against'),
                    ),
                    provider: v.pipe(
                      v.nullable(v.string()),
                      v.description('Version control provider, such as github'),
                    ),
                    headRepoName: v.pipe(
                      v.nullable(v.string()),
                      v.description('Repository name of the head commit'),
                    ),
                    baseRepoName: v.pipe(
                      v.nullable(v.string()),
                      v.description('Repository name of the base commit'),
                    ),
                    headRef: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
                          ),
                          v.maxCodePoints(255),
                        ),
                      ),
                      v.description('Branch or ref of the head commit'),
                    ),
                    baseRef: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
                          ),
                          v.maxCodePoints(255),
                        ),
                      ),
                      v.description('Branch or ref of the base commit'),
                    ),
                    prNumber: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Pull request number'),
                    ),
                  }),
                ),
                v.description('Version control details of the build. Null when the build has none'),
              ),
              platform: v.pipe(
                v.nullable(v.string()),
                v.description('Platform of the build, in uppercase'),
              ),
              projectId: v.pipe(
                v.string(),
                v.description('ID of the project the build belongs to'),
              ),
              projectSlug: v.pipe(
                v.string(),
                v.description('Slug of the project the build belongs to'),
              ),
              buildConfiguration: v.pipe(
                v.nullable(v.string()),
                v.description('Name of the build configuration, such as Release'),
              ),
              isInstallable: v.pipe(
                v.boolean(),
                v.description('Whether the build can be installed'),
              ),
              installUrl: v.pipe(
                v.nullable(v.pipe(v.string(), v.url())),
                v.description("URL to install the build. Null when the build isn't installable"),
              ),
              installUrlExpiresAt: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description('When installUrl expires (ISO 8601)'),
              ),
              downloadCount: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of times the build was downloaded'),
              ),
              releaseNotes: v.pipe(
                v.nullable(v.string()),
                v.description('Release notes uploaded with the build'),
              ),
              installGroups: v.pipe(
                v.nullable(v.array(v.string())),
                v.description('Install groups the build belongs to'),
              ),
              isCodeSignatureValid: v.pipe(
                v.nullable(v.boolean()),
                v.description(
                  "Whether the build's code signature is valid. Only set for Apple builds",
                ),
              ),
              profileName: v.pipe(
                v.nullable(v.string()),
                v.description('Name of the provisioning profile. Only set for Apple builds'),
              ),
              codesigningType: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Code signing type, such as development or app-store. Only set for Apple builds',
                ),
              ),
            }),
          ),
          v.description(
            "Build that matches the given buildVersion. Null when buildVersion isn't given or no build matches",
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsSnapshots: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        app_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('ID of the app the snapshot belongs to, such as `com.example.app`.'),
        ),
        images: v.pipe(
          v.record(
            v.string(),
            v.looseObject({
              content_hash: v.pipe(
                v.string(),
                v.description('Hash of the uploaded image file, which identifies the image.'),
              ),
              display_name: v.optional(
                v.pipe(v.nullable(v.string()), v.description('Name to show for the image.')),
              ),
              group: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('Group to show the image in, such as a device name.'),
                ),
              ),
              width: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('Width in pixels.'),
              ),
              height: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(0)),
                v.description('Height in pixels.'),
              ),
              diff_threshold: v.optional(
                v.pipe(
                  v.nullable(v.pipe(v.number(), v.minValue(0), v.ltValue(1))),
                  v.description("Overrides the snapshot's `diff_threshold` for this image."),
                ),
              ),
              description: v.optional(
                v.pipe(v.nullable(v.string()), v.description('Description of the image.')),
              ),
              tags: v.optional(
                v.pipe(
                  v.nullable(v.union([v.record(v.string(), v.string()), v.array(v.string())])),
                  v.description(
                    'Tags of the image, as an object of names to values or a list of names.',
                  ),
                ),
              ),
              canvas_theme: v.optional(
                v.pipe(
                  v.nullable(v.picklist(['light', 'dark'])),
                  v.description('Theme the image was rendered in. Other values count as not set.'),
                ),
              ),
            }),
          ),
          v.description("Metadata of the snapshot's images, keyed by image file name."),
        ),
        diff_threshold: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0), v.ltValue(1)),
            v.description(
              'Fraction of changed pixels, from 0 up to but not including 1, above which an image counts as changed. Images can override it.',
            ),
          ),
        ),
        selective: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Whether the snapshot holds only some of the app's images. Requires `base_sha`.",
            ),
          ),
        ),
        all_image_file_names: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(100000)),
            v.description(
              "File names of all the app's images, including the ones a selective snapshot leaves out. Requires `selective`, and must include every key of `images`.",
            ),
          ),
        ),
        head_sha: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(|[0-9a-f]{40})$/)),
            v.description('SHA of the commit the build was made from.'),
          ),
        ),
        base_sha: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^(|[0-9a-f]{40})$/)),
            v.description(
              'SHA of the commit to compare against, such as the merge base of a pull request. Requires `head_sha`.',
            ),
          ),
        ),
        provider: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('VCS provider of the repository, such as `github`.'),
          ),
        ),
        head_repo_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Name of the repository the build was made from, such as `owner/repo`.'),
          ),
        ),
        base_repo_name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Name of the repository of the base commit, such as `owner/repo`.'),
          ),
        ),
        head_ref: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
              ),
              v.maxCodePoints(255),
            ),
            v.description('Branch or ref the build was made from, such as `feature/xyz`.'),
          ),
        ),
        base_ref: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
              ),
              v.maxCodePoints(255),
            ),
            v.description('Branch or ref of the base commit, such as `main`.'),
          ),
        ),
        pr_number: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1)),
            v.description('Number of the pull request the build belongs to.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        artifactId: v.pipe(v.string(), v.description('ID of the build created for the snapshot')),
        snapshotMetricsId: v.pipe(v.string(), v.description('ID of the snapshot')),
        imageCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of images in the snapshot'),
        ),
        snapshotUrl: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('URL of the snapshot in Sentry'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugProfilingProfilesProfileId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        profile_id: v.string(),
      }),
    )
    .output(v.record(v.string(), v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReleases: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        environment: v.optional(v.array(v.string())),
        query: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(
      v.array(
        v.object({
          ref: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('Version control reference, such as a commit SHA or tag'),
            ),
          ),
          url: v.optional(v.pipe(v.nullable(v.string()), v.description('Release URL'))),
          dateReleased: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('When the release went live (ISO 8601)'),
            ),
          ),
          dateCreated: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('When the release was created (ISO 8601)'),
            ),
          ),
          dateStarted: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('When the release started (ISO 8601)'),
            ),
          ),
          owner: v.optional(
            v.pipe(
              v.nullable(
                v.object({
                  identities: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          id: v.pipe(v.string(), v.description('SSO identity ID')),
                          name: v.pipe(
                            v.string(),
                            v.description("User's identifier at the auth provider"),
                          ),
                          organization: v.pipe(
                            v.object({
                              slug: v.pipe(v.string(), v.description('Organization slug')),
                              name: v.pipe(v.string(), v.description('Organization name')),
                            }),
                            v.description('Organization the auth provider belongs to'),
                          ),
                          provider: v.pipe(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('Auth provider key, such as google or saml2'),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Display name of the auth provider'),
                              ),
                            }),
                            v.description('Auth provider of the identity'),
                          ),
                          dateVerified: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'When the identity was last verified by signing in through the auth provider',
                            ),
                          ),
                          dateSynced: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'When the identity was last synced from the auth provider',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                      ),
                    ),
                  ),
                  avatar: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          avatarType: v.pipe(
                            v.picklist(['letter_avatar', 'upload', 'gravatar']),
                            v.description('Avatar type'),
                          ),
                          avatarUuid: v.pipe(
                            v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                            v.description('ID of the uploaded avatar image, or null'),
                          ),
                          avatarUrl: v.pipe(
                            v.nullable(v.string()),
                            v.description('URL of the avatar image, or null if none is set'),
                          ),
                        }),
                      ),
                      v.description('User avatar'),
                    ),
                  ),
                  authenticators: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          id: v.pipe(v.string(), v.description('Authenticator ID')),
                          type: v.pipe(
                            v.string(),
                            v.description('Authenticator type, such as totp, sms, u2f or recovery'),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('Display name of the authenticator type'),
                          ),
                          dateCreated: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('When the authenticator was added'),
                          ),
                          dateUsed: v.pipe(
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            v.description('When the authenticator was last used, or null'),
                          ),
                        }),
                      ),
                      v.description(
                        'Two-factor authenticators of the user, without backup methods such as recovery codes',
                      ),
                    ),
                  ),
                  canReset2fa: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                      ),
                    ),
                  ),
                  id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('User ID')),
                  name: v.pipe(
                    v.string(),
                    v.description(
                      "Display name: the user's name, or their email or username if no name is set",
                    ),
                  ),
                  username: v.pipe(v.string(), v.description('Username')),
                  email: v.pipe(v.string(), v.description('Primary email address')),
                  avatarUrl: v.pipe(
                    v.string(),
                    v.description('Gravatar URL for the primary email address'),
                  ),
                  isActive: v.pipe(v.boolean(), v.description('Whether the account is active')),
                  isSuspended: v.pipe(
                    v.boolean(),
                    v.description(
                      "Whether the account is suspended. Suspended users can't sign in",
                    ),
                  ),
                  hasPasswordAuth: v.pipe(
                    v.boolean(),
                    v.description('Whether the user has a password set'),
                  ),
                  isManaged: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the account is managed, which stops the user from changing their username, password and similar details',
                    ),
                  ),
                  dateJoined: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('When the account was created'),
                  ),
                  lastLogin: v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description('When the user last signed in, or null'),
                  ),
                  has2fa: v.pipe(
                    v.boolean(),
                    v.description('Whether the user has two-factor authentication enabled'),
                  ),
                  lastActive: v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description('When the user was last active, or null'),
                  ),
                  isSuperuser: v.pipe(
                    v.boolean(),
                    v.description('Whether the user is a superuser'),
                  ),
                  isStaff: v.pipe(v.boolean(), v.description('Whether the user has staff status')),
                  experiments: v.pipe(
                    v.record(v.string(), v.string()),
                    v.description('Deprecated. Always an empty object'),
                  ),
                  emails: v.pipe(
                    v.array(
                      v.object({
                        id: v.pipe(v.string(), v.description('Email ID')),
                        email: v.pipe(v.string(), v.description('Email address')),
                        is_verified: v.pipe(
                          v.boolean(),
                          v.description('Whether the email address is verified'),
                        ),
                      }),
                    ),
                    v.description(
                      'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                    ),
                  ),
                }),
              ),
              v.description('Release owner'),
            ),
          ),
          lastCommit: v.optional(
            v.pipe(
              v.nullable(
                v.object({
                  id: v.pipe(v.string(), v.description('Commit SHA')),
                  message: v.pipe(v.nullable(v.string()), v.description('Commit message')),
                  dateCreated: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('When the commit was made (ISO 8601)'),
                  ),
                  pullRequest: v.pipe(
                    v.nullable(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description('Number or key of the pull request in the provider'),
                        ),
                        title: v.pipe(
                          v.nullable(v.string()),
                          v.description('Title of the pull request'),
                        ),
                        message: v.pipe(
                          v.nullable(v.string()),
                          v.description('Description of the pull request'),
                        ),
                        dateCreated: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('When Sentry recorded the pull request (ISO 8601)'),
                        ),
                        mergedAt: v.pipe(
                          v.nullable(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ),
                          v.description(
                            "When the pull request was merged (ISO 8601). Null when it isn't merged",
                          ),
                        ),
                        status: v.pipe(
                          v.nullable(v.picklist(['merged', 'open', 'closed', 'draft', 'unknown'])),
                          v.description(
                            'State of the pull request: merged, open, closed, draft or unknown. Null when not known',
                          ),
                        ),
                        repository: v.pipe(
                          v.object({
                            url: v.optional(
                              v.pipe(
                                v.nullable(v.string()),
                                v.description('URL of the repository'),
                              ),
                            ),
                            provider: v.optional(
                              v.pipe(
                                v.record(v.string(), v.string()),
                                v.description('Provider of the repository, with its id and name'),
                              ),
                            ),
                            status: v.optional(
                              v.pipe(
                                v.picklist([
                                  'active',
                                  'disabled',
                                  'pending_deletion',
                                  'deletion_in_progress',
                                ]),
                                v.description('Status of the repository'),
                              ),
                            ),
                            integrationId: v.optional(
                              v.pipe(
                                v.nullable(v.string()),
                                v.description(
                                  "ID of the repository's integration. Null for repositories added without an integration",
                                ),
                              ),
                            ),
                            externalSlug: v.optional(
                              v.pipe(
                                v.nullable(v.string()),
                                v.description(
                                  'Identifier of the repository in the provider, such as owner/name',
                                ),
                              ),
                            ),
                            externalId: v.optional(
                              v.pipe(
                                v.nullable(v.string()),
                                v.description('ID of the repository in the provider'),
                              ),
                            ),
                            settings: v.optional(
                              v.pipe(
                                v.nullable(
                                  v.object({
                                    enabledCodeReview: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Whether AI code review is on for the repository',
                                      ),
                                    ),
                                    codeReviewTriggers: v.pipe(
                                      v.array(v.string()),
                                      v.description(
                                        'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Settings of the repository. Only set when expand includes settings. Null when it has none',
                                ),
                              ),
                            ),
                            id: v.pipe(v.string(), v.description('ID of the repository')),
                            name: v.pipe(
                              v.string(),
                              v.description('Name of the repository, such as owner/name'),
                            ),
                            dateCreated: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description('When the repository was added to Sentry (ISO 8601)'),
                            ),
                          }),
                          v.description('Repository of the pull request'),
                        ),
                        author: v.pipe(
                          v.union([
                            v.object({
                              identities: v.optional(
                                v.pipe(
                                  v.array(
                                    v.object({
                                      id: v.pipe(v.string(), v.description('SSO identity ID')),
                                      name: v.pipe(
                                        v.string(),
                                        v.description("User's identifier at the auth provider"),
                                      ),
                                      organization: v.pipe(
                                        v.object({
                                          slug: v.pipe(
                                            v.string(),
                                            v.description('Organization slug'),
                                          ),
                                          name: v.pipe(
                                            v.string(),
                                            v.description('Organization name'),
                                          ),
                                        }),
                                        v.description('Organization the auth provider belongs to'),
                                      ),
                                      provider: v.pipe(
                                        v.object({
                                          id: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Auth provider key, such as google or saml2',
                                            ),
                                          ),
                                          name: v.pipe(
                                            v.string(),
                                            v.description('Display name of the auth provider'),
                                          ),
                                        }),
                                        v.description('Auth provider of the identity'),
                                      ),
                                      dateVerified: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                          ),
                                        ),
                                        v.description(
                                          'When the identity was last verified by signing in through the auth provider',
                                        ),
                                      ),
                                      dateSynced: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                          ),
                                        ),
                                        v.description(
                                          'When the identity was last synced from the auth provider',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                                  ),
                                ),
                              ),
                              avatar: v.optional(
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      avatarType: v.pipe(
                                        v.picklist(['letter_avatar', 'upload', 'gravatar']),
                                        v.description('Avatar type'),
                                      ),
                                      avatarUuid: v.pipe(
                                        v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                                        v.description('ID of the uploaded avatar image, or null'),
                                      ),
                                      avatarUrl: v.pipe(
                                        v.nullable(v.string()),
                                        v.description(
                                          'URL of the avatar image, or null if none is set',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('User avatar'),
                                ),
                              ),
                              authenticators: v.optional(
                                v.pipe(
                                  v.array(
                                    v.object({
                                      id: v.pipe(v.string(), v.description('Authenticator ID')),
                                      type: v.pipe(
                                        v.string(),
                                        v.description(
                                          'Authenticator type, such as totp, sms, u2f or recovery',
                                        ),
                                      ),
                                      name: v.pipe(
                                        v.string(),
                                        v.description('Display name of the authenticator type'),
                                      ),
                                      dateCreated: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                          ),
                                        ),
                                        v.description('When the authenticator was added'),
                                      ),
                                      dateUsed: v.pipe(
                                        v.nullable(
                                          v.pipe(
                                            v.string(),
                                            v.regex(
                                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                            ),
                                          ),
                                        ),
                                        v.description(
                                          'When the authenticator was last used, or null',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'Two-factor authenticators of the user, without backup methods such as recovery codes',
                                  ),
                                ),
                              ),
                              canReset2fa: v.optional(
                                v.pipe(
                                  v.boolean(),
                                  v.description(
                                    "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                                  ),
                                ),
                              ),
                              id: v.pipe(
                                v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                                v.description('User ID'),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description(
                                  "Display name: the user's name, or their email or username if no name is set",
                                ),
                              ),
                              username: v.pipe(v.string(), v.description('Username')),
                              email: v.pipe(v.string(), v.description('Primary email address')),
                              avatarUrl: v.pipe(
                                v.string(),
                                v.description('Gravatar URL for the primary email address'),
                              ),
                              isActive: v.pipe(
                                v.boolean(),
                                v.description('Whether the account is active'),
                              ),
                              isSuspended: v.pipe(
                                v.boolean(),
                                v.description(
                                  "Whether the account is suspended. Suspended users can't sign in",
                                ),
                              ),
                              hasPasswordAuth: v.pipe(
                                v.boolean(),
                                v.description('Whether the user has a password set'),
                              ),
                              isManaged: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Whether the account is managed, which stops the user from changing their username, password and similar details',
                                ),
                              ),
                              dateJoined: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description('When the account was created'),
                              ),
                              lastLogin: v.pipe(
                                v.nullable(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                ),
                                v.description('When the user last signed in, or null'),
                              ),
                              has2fa: v.pipe(
                                v.boolean(),
                                v.description(
                                  'Whether the user has two-factor authentication enabled',
                                ),
                              ),
                              lastActive: v.pipe(
                                v.nullable(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                ),
                                v.description('When the user was last active, or null'),
                              ),
                              isSuperuser: v.pipe(
                                v.boolean(),
                                v.description('Whether the user is a superuser'),
                              ),
                              isStaff: v.pipe(
                                v.boolean(),
                                v.description('Whether the user has staff status'),
                              ),
                              experiments: v.pipe(
                                v.record(v.string(), v.string()),
                                v.description('Deprecated. Always an empty object'),
                              ),
                              emails: v.pipe(
                                v.array(
                                  v.object({
                                    id: v.pipe(v.string(), v.description('Email ID')),
                                    email: v.pipe(v.string(), v.description('Email address')),
                                    is_verified: v.pipe(
                                      v.boolean(),
                                      v.description('Whether the email address is verified'),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                                ),
                              ),
                            }),
                            v.object({
                              name: v.pipe(
                                v.nullable(v.string()),
                                v.description('Commit author name'),
                              ),
                              email: v.pipe(v.string(), v.description('Commit author email')),
                            }),
                            v.pipe(
                              v.object({}),
                              v.description(
                                "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                              ),
                            ),
                          ]),
                          v.description(
                            'Author of the pull request, or an empty object when it has none',
                          ),
                        ),
                        externalUrl: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            "URL of the pull request in the provider, or null when the provider can't build one",
                          ),
                        ),
                      }),
                    ),
                    v.description('Pull request the commit belongs to'),
                  ),
                  suspectCommitType: v.pipe(
                    v.string(),
                    v.description(
                      'How the commit was found as a suspect commit: via commit in release or via SCM integration. Empty for other commits',
                    ),
                  ),
                  repository: v.optional(
                    v.pipe(
                      v.object({
                        url: v.optional(
                          v.pipe(v.nullable(v.string()), v.description('URL of the repository')),
                        ),
                        provider: v.optional(
                          v.pipe(
                            v.record(v.string(), v.string()),
                            v.description('Provider of the repository, with its id and name'),
                          ),
                        ),
                        status: v.optional(
                          v.pipe(
                            v.picklist([
                              'active',
                              'disabled',
                              'pending_deletion',
                              'deletion_in_progress',
                            ]),
                            v.description('Status of the repository'),
                          ),
                        ),
                        integrationId: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description(
                              "ID of the repository's integration. Null for repositories added without an integration",
                            ),
                          ),
                        ),
                        externalSlug: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description(
                              'Identifier of the repository in the provider, such as owner/name',
                            ),
                          ),
                        ),
                        externalId: v.optional(
                          v.pipe(
                            v.nullable(v.string()),
                            v.description('ID of the repository in the provider'),
                          ),
                        ),
                        settings: v.optional(
                          v.pipe(
                            v.nullable(
                              v.object({
                                enabledCodeReview: v.pipe(
                                  v.boolean(),
                                  v.description('Whether AI code review is on for the repository'),
                                ),
                                codeReviewTriggers: v.pipe(
                                  v.array(v.string()),
                                  v.description(
                                    'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Settings of the repository. Only set when expand includes settings. Null when it has none',
                            ),
                          ),
                        ),
                        id: v.pipe(v.string(), v.description('ID of the repository')),
                        name: v.pipe(
                          v.string(),
                          v.description('Name of the repository, such as owner/name'),
                        ),
                        dateCreated: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('When the repository was added to Sentry (ISO 8601)'),
                        ),
                      }),
                      v.description('Repository the commit belongs to'),
                    ),
                  ),
                  author: v.optional(
                    v.pipe(
                      v.union([
                        v.object({
                          identities: v.optional(
                            v.pipe(
                              v.array(
                                v.object({
                                  id: v.pipe(v.string(), v.description('SSO identity ID')),
                                  name: v.pipe(
                                    v.string(),
                                    v.description("User's identifier at the auth provider"),
                                  ),
                                  organization: v.pipe(
                                    v.object({
                                      slug: v.pipe(v.string(), v.description('Organization slug')),
                                      name: v.pipe(v.string(), v.description('Organization name')),
                                    }),
                                    v.description('Organization the auth provider belongs to'),
                                  ),
                                  provider: v.pipe(
                                    v.object({
                                      id: v.pipe(
                                        v.string(),
                                        v.description('Auth provider key, such as google or saml2'),
                                      ),
                                      name: v.pipe(
                                        v.string(),
                                        v.description('Display name of the auth provider'),
                                      ),
                                    }),
                                    v.description('Auth provider of the identity'),
                                  ),
                                  dateVerified: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                    ),
                                    v.description(
                                      'When the identity was last verified by signing in through the auth provider',
                                    ),
                                  ),
                                  dateSynced: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                    ),
                                    v.description(
                                      'When the identity was last synced from the auth provider',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                              ),
                            ),
                          ),
                          avatar: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  avatarType: v.pipe(
                                    v.picklist(['letter_avatar', 'upload', 'gravatar']),
                                    v.description('Avatar type'),
                                  ),
                                  avatarUuid: v.pipe(
                                    v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                                    v.description('ID of the uploaded avatar image, or null'),
                                  ),
                                  avatarUrl: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'URL of the avatar image, or null if none is set',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('User avatar'),
                            ),
                          ),
                          authenticators: v.optional(
                            v.pipe(
                              v.array(
                                v.object({
                                  id: v.pipe(v.string(), v.description('Authenticator ID')),
                                  type: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Authenticator type, such as totp, sms, u2f or recovery',
                                    ),
                                  ),
                                  name: v.pipe(
                                    v.string(),
                                    v.description('Display name of the authenticator type'),
                                  ),
                                  dateCreated: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                    ),
                                    v.description('When the authenticator was added'),
                                  ),
                                  dateUsed: v.pipe(
                                    v.nullable(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                        ),
                                      ),
                                    ),
                                    v.description('When the authenticator was last used, or null'),
                                  ),
                                }),
                              ),
                              v.description(
                                'Two-factor authenticators of the user, without backup methods such as recovery codes',
                              ),
                            ),
                          ),
                          canReset2fa: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                              ),
                            ),
                          ),
                          id: v.pipe(
                            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                            v.description('User ID'),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description(
                              "Display name: the user's name, or their email or username if no name is set",
                            ),
                          ),
                          username: v.pipe(v.string(), v.description('Username')),
                          email: v.pipe(v.string(), v.description('Primary email address')),
                          avatarUrl: v.pipe(
                            v.string(),
                            v.description('Gravatar URL for the primary email address'),
                          ),
                          isActive: v.pipe(
                            v.boolean(),
                            v.description('Whether the account is active'),
                          ),
                          isSuspended: v.pipe(
                            v.boolean(),
                            v.description(
                              "Whether the account is suspended. Suspended users can't sign in",
                            ),
                          ),
                          hasPasswordAuth: v.pipe(
                            v.boolean(),
                            v.description('Whether the user has a password set'),
                          ),
                          isManaged: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the account is managed, which stops the user from changing their username, password and similar details',
                            ),
                          ),
                          dateJoined: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('When the account was created'),
                          ),
                          lastLogin: v.pipe(
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            v.description('When the user last signed in, or null'),
                          ),
                          has2fa: v.pipe(
                            v.boolean(),
                            v.description('Whether the user has two-factor authentication enabled'),
                          ),
                          lastActive: v.pipe(
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            v.description('When the user was last active, or null'),
                          ),
                          isSuperuser: v.pipe(
                            v.boolean(),
                            v.description('Whether the user is a superuser'),
                          ),
                          isStaff: v.pipe(
                            v.boolean(),
                            v.description('Whether the user has staff status'),
                          ),
                          experiments: v.pipe(
                            v.record(v.string(), v.string()),
                            v.description('Deprecated. Always an empty object'),
                          ),
                          emails: v.pipe(
                            v.array(
                              v.object({
                                id: v.pipe(v.string(), v.description('Email ID')),
                                email: v.pipe(v.string(), v.description('Email address')),
                                is_verified: v.pipe(
                                  v.boolean(),
                                  v.description('Whether the email address is verified'),
                                ),
                              }),
                            ),
                            v.description(
                              'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                            ),
                          ),
                        }),
                        v.object({
                          name: v.pipe(v.nullable(v.string()), v.description('Commit author name')),
                          email: v.pipe(v.string(), v.description('Commit author email')),
                        }),
                        v.pipe(
                          v.object({}),
                          v.description(
                            "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                          ),
                        ),
                      ]),
                      v.description(
                        'Author of the commit: a Sentry user when the email matches one, otherwise the name and email from the commit',
                      ),
                    ),
                  ),
                }),
              ),
              v.description('Most recent commit in the release'),
            ),
          ),
          lastDeploy: v.optional(
            v.pipe(
              v.nullable(
                v.object({
                  dateStarted: v.optional(
                    v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description('When the deploy started (ISO 8601)'),
                    ),
                  ),
                  url: v.optional(
                    v.pipe(v.nullable(v.string()), v.description('URL of the deploy')),
                  ),
                  id: v.pipe(v.string(), v.description('ID of the deploy')),
                  environment: v.pipe(
                    v.string(),
                    v.description('Environment the release was deployed to'),
                  ),
                  dateFinished: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('When the deploy finished (ISO 8601)'),
                  ),
                  name: v.pipe(v.nullable(v.string()), v.description('Name of the deploy')),
                }),
              ),
              v.description('Most recent deploy of the release'),
            ),
          ),
          firstEvent: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('When the release received its first event (ISO 8601)'),
            ),
          ),
          lastEvent: v.optional(
            v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('When the release received its most recent event (ISO 8601)'),
            ),
          ),
          currentProjectMeta: v.optional(
            v.pipe(
              v.nullable(
                v.partial(
                  v.object({
                    sessionsLowerBound: v.pipe(
                      v.nullable(v.string()),
                      v.description("Start of the release's sessions in the project (ISO 8601)"),
                    ),
                    sessionsUpperBound: v.pipe(
                      v.nullable(v.string()),
                      v.description("End of the release's sessions in the project (ISO 8601)"),
                    ),
                    nextReleaseVersion: v.pipe(
                      v.nullable(v.string()),
                      v.description('Version of the next release in the project'),
                    ),
                    prevReleaseVersion: v.pipe(
                      v.nullable(v.string()),
                      v.description('Version of the previous release in the project'),
                    ),
                    firstReleaseVersion: v.pipe(
                      v.nullable(v.string()),
                      v.description('Version of the first release in the project'),
                    ),
                    lastReleaseVersion: v.pipe(
                      v.nullable(v.string()),
                      v.description('Version of the latest release in the project'),
                    ),
                  }),
                ),
              ),
              v.description(
                'Session bounds and neighboring release versions in the current project, when a project is requested',
              ),
            ),
          ),
          userAgent: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('User agent of the client that created the release'),
            ),
          ),
          adoptionStages: v.optional(
            v.pipe(
              v.nullable(
                v.record(
                  v.string(),
                  v.object({
                    stage: v.pipe(
                      v.picklist(['adopted', 'low_adoption', 'replaced']),
                      v.description('Adoption stage of the release'),
                    ),
                    adopted: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description('When the release was adopted (ISO 8601)'),
                    ),
                    unadopted: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description('When the release stopped being adopted (ISO 8601)'),
                    ),
                  }),
                ),
              ),
              v.description('Adoption stage of the release in each project, keyed by project slug'),
            ),
          ),
          id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Release ID')),
          version: v.pipe(v.string(), v.description('Version of the release')),
          newGroups: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of new issues first seen in the release'),
          ),
          status: v.pipe(v.picklist(['open', 'archived']), v.description('Release status')),
          shortVersion: v.pipe(v.string(), v.description('Shortened release version')),
          versionInfo: v.pipe(
            v.nullable(
              v.object({
                description: v.optional(
                  v.pipe(v.string(), v.description('Human-readable version, such as 1.0.0 (123)')),
                ),
                package: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Package name parsed from the release version, such as com.example.app',
                  ),
                ),
                version: v.pipe(
                  v.object({
                    major: v.optional(
                      v.pipe(v.pipe(v.number(), v.integer()), v.description('Major version')),
                    ),
                    minor: v.optional(
                      v.pipe(v.pipe(v.number(), v.integer()), v.description('Minor version')),
                    ),
                    patch: v.optional(
                      v.pipe(v.pipe(v.number(), v.integer()), v.description('Patch version')),
                    ),
                    pre: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('Pre-release identifier, such as rc1'),
                      ),
                    ),
                    buildCode: v.optional(
                      v.pipe(v.nullable(v.string()), v.description('Build code, such as 123')),
                    ),
                    components: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of version components given'),
                      ),
                    ),
                    raw: v.pipe(
                      v.string(),
                      v.description('Version string the release was created with'),
                    ),
                  }),
                  v.description(
                    "Parsed version: the raw string, plus major, minor, patch, pre, buildCode and components when it's a semantic version",
                  ),
                ),
                buildHash: v.pipe(
                  v.nullable(v.string()),
                  v.description('Build hash parsed from the release version'),
                ),
              }),
            ),
            v.description('Parsed version information'),
          ),
          data: v.pipe(
            v.record(v.string(), v.any()),
            v.description('Extra data stored on the release'),
          ),
          commitCount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of commits in the release'),
          ),
          deployCount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of deploys of the release'),
          ),
          authors: v.pipe(
            v.array(
              v.union([
                v.object({
                  identities: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          id: v.pipe(v.string(), v.description('SSO identity ID')),
                          name: v.pipe(
                            v.string(),
                            v.description("User's identifier at the auth provider"),
                          ),
                          organization: v.pipe(
                            v.object({
                              slug: v.pipe(v.string(), v.description('Organization slug')),
                              name: v.pipe(v.string(), v.description('Organization name')),
                            }),
                            v.description('Organization the auth provider belongs to'),
                          ),
                          provider: v.pipe(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('Auth provider key, such as google or saml2'),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Display name of the auth provider'),
                              ),
                            }),
                            v.description('Auth provider of the identity'),
                          ),
                          dateVerified: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'When the identity was last verified by signing in through the auth provider',
                            ),
                          ),
                          dateSynced: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'When the identity was last synced from the auth provider',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                      ),
                    ),
                  ),
                  avatar: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          avatarType: v.pipe(
                            v.picklist(['letter_avatar', 'upload', 'gravatar']),
                            v.description('Avatar type'),
                          ),
                          avatarUuid: v.pipe(
                            v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                            v.description('ID of the uploaded avatar image, or null'),
                          ),
                          avatarUrl: v.pipe(
                            v.nullable(v.string()),
                            v.description('URL of the avatar image, or null if none is set'),
                          ),
                        }),
                      ),
                      v.description('User avatar'),
                    ),
                  ),
                  authenticators: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          id: v.pipe(v.string(), v.description('Authenticator ID')),
                          type: v.pipe(
                            v.string(),
                            v.description('Authenticator type, such as totp, sms, u2f or recovery'),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('Display name of the authenticator type'),
                          ),
                          dateCreated: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('When the authenticator was added'),
                          ),
                          dateUsed: v.pipe(
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            v.description('When the authenticator was last used, or null'),
                          ),
                        }),
                      ),
                      v.description(
                        'Two-factor authenticators of the user, without backup methods such as recovery codes',
                      ),
                    ),
                  ),
                  canReset2fa: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                      ),
                    ),
                  ),
                  id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('User ID')),
                  name: v.pipe(
                    v.string(),
                    v.description(
                      "Display name: the user's name, or their email or username if no name is set",
                    ),
                  ),
                  username: v.pipe(v.string(), v.description('Username')),
                  email: v.pipe(v.string(), v.description('Primary email address')),
                  avatarUrl: v.pipe(
                    v.string(),
                    v.description('Gravatar URL for the primary email address'),
                  ),
                  isActive: v.pipe(v.boolean(), v.description('Whether the account is active')),
                  isSuspended: v.pipe(
                    v.boolean(),
                    v.description(
                      "Whether the account is suspended. Suspended users can't sign in",
                    ),
                  ),
                  hasPasswordAuth: v.pipe(
                    v.boolean(),
                    v.description('Whether the user has a password set'),
                  ),
                  isManaged: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the account is managed, which stops the user from changing their username, password and similar details',
                    ),
                  ),
                  dateJoined: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('When the account was created'),
                  ),
                  lastLogin: v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description('When the user last signed in, or null'),
                  ),
                  has2fa: v.pipe(
                    v.boolean(),
                    v.description('Whether the user has two-factor authentication enabled'),
                  ),
                  lastActive: v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description('When the user was last active, or null'),
                  ),
                  isSuperuser: v.pipe(
                    v.boolean(),
                    v.description('Whether the user is a superuser'),
                  ),
                  isStaff: v.pipe(v.boolean(), v.description('Whether the user has staff status')),
                  experiments: v.pipe(
                    v.record(v.string(), v.string()),
                    v.description('Deprecated. Always an empty object'),
                  ),
                  emails: v.pipe(
                    v.array(
                      v.object({
                        id: v.pipe(v.string(), v.description('Email ID')),
                        email: v.pipe(v.string(), v.description('Email address')),
                        is_verified: v.pipe(
                          v.boolean(),
                          v.description('Whether the email address is verified'),
                        ),
                      }),
                    ),
                    v.description(
                      'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                    ),
                  ),
                }),
                v.object({
                  name: v.pipe(v.nullable(v.string()), v.description('Commit author name')),
                  email: v.pipe(v.string(), v.description('Commit author email')),
                }),
              ]),
            ),
            v.description("Authors of the release's commits"),
          ),
          projects: v.pipe(
            v.array(
              v.object({
                healthData: v.optional(
                  v.pipe(
                    v.nullable(
                      v.object({
                        durationP50: v.optional(
                          v.pipe(
                            v.nullable(v.number()),
                            v.description('Median session duration in seconds'),
                          ),
                        ),
                        durationP90: v.optional(
                          v.pipe(
                            v.nullable(v.number()),
                            v.description('90th percentile session duration in seconds'),
                          ),
                        ),
                        crashFreeUsers: v.optional(
                          v.pipe(
                            v.nullable(v.number()),
                            v.description("Percentage of users who didn't experience a crash"),
                          ),
                        ),
                        crashFreeSessions: v.optional(
                          v.pipe(
                            v.nullable(v.number()),
                            v.description("Percentage of sessions that didn't crash"),
                          ),
                        ),
                        totalUsers: v.optional(
                          v.pipe(
                            v.nullable(v.pipe(v.number(), v.integer())),
                            v.description('Total number of users in the release'),
                          ),
                        ),
                        totalUsers24h: v.optional(
                          v.pipe(
                            v.nullable(v.pipe(v.number(), v.integer())),
                            v.description('Number of users in the release over the last 24 hours'),
                          ),
                        ),
                        totalProjectUsers24h: v.optional(
                          v.pipe(
                            v.nullable(v.pipe(v.number(), v.integer())),
                            v.description('Number of users in the project over the last 24 hours'),
                          ),
                        ),
                        totalSessions: v.optional(
                          v.pipe(
                            v.nullable(v.pipe(v.number(), v.integer())),
                            v.description('Total number of sessions in the release'),
                          ),
                        ),
                        totalSessions24h: v.optional(
                          v.pipe(
                            v.nullable(v.pipe(v.number(), v.integer())),
                            v.description(
                              'Number of sessions in the release over the last 24 hours',
                            ),
                          ),
                        ),
                        totalProjectSessions24h: v.optional(
                          v.pipe(
                            v.nullable(v.pipe(v.number(), v.integer())),
                            v.description(
                              'Number of sessions in the project over the last 24 hours',
                            ),
                          ),
                        ),
                        adoption: v.optional(
                          v.pipe(
                            v.nullable(v.number()),
                            v.description(
                              "Percentage of the project's users over the last 24 hours that were on the release",
                            ),
                          ),
                        ),
                        sessionsAdoption: v.optional(
                          v.pipe(
                            v.nullable(v.number()),
                            v.description(
                              "Percentage of the project's sessions over the last 24 hours that were on the release",
                            ),
                          ),
                        ),
                        sessionsCrashed: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of crashed sessions'),
                        ),
                        sessionsErrored: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of sessions with errors'),
                        ),
                        hasHealthData: v.pipe(
                          v.boolean(),
                          v.description('Whether the release has session data'),
                        ),
                        stats: v.pipe(
                          v.record(v.string(), v.array(v.array(v.pipe(v.number(), v.integer())))),
                          v.description('Session or user counts over time, keyed by stats period'),
                        ),
                      }),
                    ),
                    v.description(
                      'Release health data for the project. Only included when health data is requested',
                    ),
                  ),
                ),
                dateReleased: v.optional(
                  v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description('When the release was released in the project (ISO 8601)'),
                  ),
                ),
                dateCreated: v.optional(
                  v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description('When the release was created (ISO 8601)'),
                  ),
                ),
                dateStarted: v.optional(
                  v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description('When work on the release started (ISO 8601)'),
                  ),
                ),
                id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the project')),
                slug: v.pipe(v.string(), v.description('Slug of the project')),
                name: v.pipe(v.string(), v.description('Name of the project')),
                platform: v.pipe(v.nullable(v.string()), v.description('Platform of the project')),
                platforms: v.pipe(
                  v.nullable(v.array(v.string())),
                  v.description('Platforms of the project'),
                ),
                hasHealthData: v.pipe(
                  v.boolean(),
                  v.description('Whether the release has session data in the project'),
                ),
                newGroups: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of new issues first seen in the release in the project'),
                ),
              }),
            ),
            v.description('Projects in the release'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionCommits: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        version: v.string(),
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(
      v.array(
        v.object({
          id: v.pipe(v.string(), v.description('Commit SHA')),
          message: v.pipe(v.nullable(v.string()), v.description('Commit message')),
          dateCreated: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the commit was made (ISO 8601)'),
          ),
          pullRequest: v.pipe(
            v.nullable(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('Number or key of the pull request in the provider'),
                ),
                title: v.pipe(v.nullable(v.string()), v.description('Title of the pull request')),
                message: v.pipe(
                  v.nullable(v.string()),
                  v.description('Description of the pull request'),
                ),
                dateCreated: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('When Sentry recorded the pull request (ISO 8601)'),
                ),
                mergedAt: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description(
                    "When the pull request was merged (ISO 8601). Null when it isn't merged",
                  ),
                ),
                status: v.pipe(
                  v.nullable(v.picklist(['merged', 'open', 'closed', 'draft', 'unknown'])),
                  v.description(
                    'State of the pull request: merged, open, closed, draft or unknown. Null when not known',
                  ),
                ),
                repository: v.pipe(
                  v.object({
                    url: v.optional(
                      v.pipe(v.nullable(v.string()), v.description('URL of the repository')),
                    ),
                    provider: v.optional(
                      v.pipe(
                        v.record(v.string(), v.string()),
                        v.description('Provider of the repository, with its id and name'),
                      ),
                    ),
                    status: v.optional(
                      v.pipe(
                        v.picklist([
                          'active',
                          'disabled',
                          'pending_deletion',
                          'deletion_in_progress',
                        ]),
                        v.description('Status of the repository'),
                      ),
                    ),
                    integrationId: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          "ID of the repository's integration. Null for repositories added without an integration",
                        ),
                      ),
                    ),
                    externalSlug: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Identifier of the repository in the provider, such as owner/name',
                        ),
                      ),
                    ),
                    externalId: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description('ID of the repository in the provider'),
                      ),
                    ),
                    settings: v.optional(
                      v.pipe(
                        v.nullable(
                          v.object({
                            enabledCodeReview: v.pipe(
                              v.boolean(),
                              v.description('Whether AI code review is on for the repository'),
                            ),
                            codeReviewTriggers: v.pipe(
                              v.array(v.string()),
                              v.description(
                                'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          'Settings of the repository. Only set when expand includes settings. Null when it has none',
                        ),
                      ),
                    ),
                    id: v.pipe(v.string(), v.description('ID of the repository')),
                    name: v.pipe(
                      v.string(),
                      v.description('Name of the repository, such as owner/name'),
                    ),
                    dateCreated: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('When the repository was added to Sentry (ISO 8601)'),
                    ),
                  }),
                  v.description('Repository of the pull request'),
                ),
                author: v.pipe(
                  v.union([
                    v.object({
                      identities: v.optional(
                        v.pipe(
                          v.array(
                            v.object({
                              id: v.pipe(v.string(), v.description('SSO identity ID')),
                              name: v.pipe(
                                v.string(),
                                v.description("User's identifier at the auth provider"),
                              ),
                              organization: v.pipe(
                                v.object({
                                  slug: v.pipe(v.string(), v.description('Organization slug')),
                                  name: v.pipe(v.string(), v.description('Organization name')),
                                }),
                                v.description('Organization the auth provider belongs to'),
                              ),
                              provider: v.pipe(
                                v.object({
                                  id: v.pipe(
                                    v.string(),
                                    v.description('Auth provider key, such as google or saml2'),
                                  ),
                                  name: v.pipe(
                                    v.string(),
                                    v.description('Display name of the auth provider'),
                                  ),
                                }),
                                v.description('Auth provider of the identity'),
                              ),
                              dateVerified: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description(
                                  'When the identity was last verified by signing in through the auth provider',
                                ),
                              ),
                              dateSynced: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description(
                                  'When the identity was last synced from the auth provider',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                          ),
                        ),
                      ),
                      avatar: v.optional(
                        v.pipe(
                          v.partial(
                            v.object({
                              avatarType: v.pipe(
                                v.picklist(['letter_avatar', 'upload', 'gravatar']),
                                v.description('Avatar type'),
                              ),
                              avatarUuid: v.pipe(
                                v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                                v.description('ID of the uploaded avatar image, or null'),
                              ),
                              avatarUrl: v.pipe(
                                v.nullable(v.string()),
                                v.description('URL of the avatar image, or null if none is set'),
                              ),
                            }),
                          ),
                          v.description('User avatar'),
                        ),
                      ),
                      authenticators: v.optional(
                        v.pipe(
                          v.array(
                            v.object({
                              id: v.pipe(v.string(), v.description('Authenticator ID')),
                              type: v.pipe(
                                v.string(),
                                v.description(
                                  'Authenticator type, such as totp, sms, u2f or recovery',
                                ),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Display name of the authenticator type'),
                              ),
                              dateCreated: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                                v.description('When the authenticator was added'),
                              ),
                              dateUsed: v.pipe(
                                v.nullable(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                ),
                                v.description('When the authenticator was last used, or null'),
                              ),
                            }),
                          ),
                          v.description(
                            'Two-factor authenticators of the user, without backup methods such as recovery codes',
                          ),
                        ),
                      ),
                      canReset2fa: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                          ),
                        ),
                      ),
                      id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('User ID')),
                      name: v.pipe(
                        v.string(),
                        v.description(
                          "Display name: the user's name, or their email or username if no name is set",
                        ),
                      ),
                      username: v.pipe(v.string(), v.description('Username')),
                      email: v.pipe(v.string(), v.description('Primary email address')),
                      avatarUrl: v.pipe(
                        v.string(),
                        v.description('Gravatar URL for the primary email address'),
                      ),
                      isActive: v.pipe(v.boolean(), v.description('Whether the account is active')),
                      isSuspended: v.pipe(
                        v.boolean(),
                        v.description(
                          "Whether the account is suspended. Suspended users can't sign in",
                        ),
                      ),
                      hasPasswordAuth: v.pipe(
                        v.boolean(),
                        v.description('Whether the user has a password set'),
                      ),
                      isManaged: v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether the account is managed, which stops the user from changing their username, password and similar details',
                        ),
                      ),
                      dateJoined: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('When the account was created'),
                      ),
                      lastLogin: v.pipe(
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        v.description('When the user last signed in, or null'),
                      ),
                      has2fa: v.pipe(
                        v.boolean(),
                        v.description('Whether the user has two-factor authentication enabled'),
                      ),
                      lastActive: v.pipe(
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        v.description('When the user was last active, or null'),
                      ),
                      isSuperuser: v.pipe(
                        v.boolean(),
                        v.description('Whether the user is a superuser'),
                      ),
                      isStaff: v.pipe(
                        v.boolean(),
                        v.description('Whether the user has staff status'),
                      ),
                      experiments: v.pipe(
                        v.record(v.string(), v.string()),
                        v.description('Deprecated. Always an empty object'),
                      ),
                      emails: v.pipe(
                        v.array(
                          v.object({
                            id: v.pipe(v.string(), v.description('Email ID')),
                            email: v.pipe(v.string(), v.description('Email address')),
                            is_verified: v.pipe(
                              v.boolean(),
                              v.description('Whether the email address is verified'),
                            ),
                          }),
                        ),
                        v.description(
                          'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                        ),
                      ),
                    }),
                    v.object({
                      name: v.pipe(v.nullable(v.string()), v.description('Commit author name')),
                      email: v.pipe(v.string(), v.description('Commit author email')),
                    }),
                    v.pipe(
                      v.object({}),
                      v.description(
                        "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                      ),
                    ),
                  ]),
                  v.description('Author of the pull request, or an empty object when it has none'),
                ),
                externalUrl: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "URL of the pull request in the provider, or null when the provider can't build one",
                  ),
                ),
              }),
            ),
            v.description('Pull request the commit belongs to'),
          ),
          suspectCommitType: v.pipe(
            v.string(),
            v.description(
              'How the commit was found as a suspect commit: via commit in release or via SCM integration. Empty for other commits',
            ),
          ),
          repository: v.optional(
            v.pipe(
              v.object({
                url: v.optional(
                  v.pipe(v.nullable(v.string()), v.description('URL of the repository')),
                ),
                provider: v.optional(
                  v.pipe(
                    v.record(v.string(), v.string()),
                    v.description('Provider of the repository, with its id and name'),
                  ),
                ),
                status: v.optional(
                  v.pipe(
                    v.picklist(['active', 'disabled', 'pending_deletion', 'deletion_in_progress']),
                    v.description('Status of the repository'),
                  ),
                ),
                integrationId: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      "ID of the repository's integration. Null for repositories added without an integration",
                    ),
                  ),
                ),
                externalSlug: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Identifier of the repository in the provider, such as owner/name',
                    ),
                  ),
                ),
                externalId: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description('ID of the repository in the provider'),
                  ),
                ),
                settings: v.optional(
                  v.pipe(
                    v.nullable(
                      v.object({
                        enabledCodeReview: v.pipe(
                          v.boolean(),
                          v.description('Whether AI code review is on for the repository'),
                        ),
                        codeReviewTriggers: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Settings of the repository. Only set when expand includes settings. Null when it has none',
                    ),
                  ),
                ),
                id: v.pipe(v.string(), v.description('ID of the repository')),
                name: v.pipe(
                  v.string(),
                  v.description('Name of the repository, such as owner/name'),
                ),
                dateCreated: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('When the repository was added to Sentry (ISO 8601)'),
                ),
              }),
              v.description('Repository the commit belongs to'),
            ),
          ),
          author: v.optional(
            v.pipe(
              v.union([
                v.object({
                  identities: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          id: v.pipe(v.string(), v.description('SSO identity ID')),
                          name: v.pipe(
                            v.string(),
                            v.description("User's identifier at the auth provider"),
                          ),
                          organization: v.pipe(
                            v.object({
                              slug: v.pipe(v.string(), v.description('Organization slug')),
                              name: v.pipe(v.string(), v.description('Organization name')),
                            }),
                            v.description('Organization the auth provider belongs to'),
                          ),
                          provider: v.pipe(
                            v.object({
                              id: v.pipe(
                                v.string(),
                                v.description('Auth provider key, such as google or saml2'),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Display name of the auth provider'),
                              ),
                            }),
                            v.description('Auth provider of the identity'),
                          ),
                          dateVerified: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'When the identity was last verified by signing in through the auth provider',
                            ),
                          ),
                          dateSynced: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'When the identity was last synced from the auth provider',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                      ),
                    ),
                  ),
                  avatar: v.optional(
                    v.pipe(
                      v.partial(
                        v.object({
                          avatarType: v.pipe(
                            v.picklist(['letter_avatar', 'upload', 'gravatar']),
                            v.description('Avatar type'),
                          ),
                          avatarUuid: v.pipe(
                            v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                            v.description('ID of the uploaded avatar image, or null'),
                          ),
                          avatarUrl: v.pipe(
                            v.nullable(v.string()),
                            v.description('URL of the avatar image, or null if none is set'),
                          ),
                        }),
                      ),
                      v.description('User avatar'),
                    ),
                  ),
                  authenticators: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          id: v.pipe(v.string(), v.description('Authenticator ID')),
                          type: v.pipe(
                            v.string(),
                            v.description('Authenticator type, such as totp, sms, u2f or recovery'),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('Display name of the authenticator type'),
                          ),
                          dateCreated: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('When the authenticator was added'),
                          ),
                          dateUsed: v.pipe(
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            v.description('When the authenticator was last used, or null'),
                          ),
                        }),
                      ),
                      v.description(
                        'Two-factor authenticators of the user, without backup methods such as recovery codes',
                      ),
                    ),
                  ),
                  canReset2fa: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                      ),
                    ),
                  ),
                  id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('User ID')),
                  name: v.pipe(
                    v.string(),
                    v.description(
                      "Display name: the user's name, or their email or username if no name is set",
                    ),
                  ),
                  username: v.pipe(v.string(), v.description('Username')),
                  email: v.pipe(v.string(), v.description('Primary email address')),
                  avatarUrl: v.pipe(
                    v.string(),
                    v.description('Gravatar URL for the primary email address'),
                  ),
                  isActive: v.pipe(v.boolean(), v.description('Whether the account is active')),
                  isSuspended: v.pipe(
                    v.boolean(),
                    v.description(
                      "Whether the account is suspended. Suspended users can't sign in",
                    ),
                  ),
                  hasPasswordAuth: v.pipe(
                    v.boolean(),
                    v.description('Whether the user has a password set'),
                  ),
                  isManaged: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the account is managed, which stops the user from changing their username, password and similar details',
                    ),
                  ),
                  dateJoined: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('When the account was created'),
                  ),
                  lastLogin: v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description('When the user last signed in, or null'),
                  ),
                  has2fa: v.pipe(
                    v.boolean(),
                    v.description('Whether the user has two-factor authentication enabled'),
                  ),
                  lastActive: v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description('When the user was last active, or null'),
                  ),
                  isSuperuser: v.pipe(
                    v.boolean(),
                    v.description('Whether the user is a superuser'),
                  ),
                  isStaff: v.pipe(v.boolean(), v.description('Whether the user has staff status')),
                  experiments: v.pipe(
                    v.record(v.string(), v.string()),
                    v.description('Deprecated. Always an empty object'),
                  ),
                  emails: v.pipe(
                    v.array(
                      v.object({
                        id: v.pipe(v.string(), v.description('Email ID')),
                        email: v.pipe(v.string(), v.description('Email address')),
                        is_verified: v.pipe(
                          v.boolean(),
                          v.description('Whether the email address is verified'),
                        ),
                      }),
                    ),
                    v.description(
                      'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                    ),
                  ),
                }),
                v.object({
                  name: v.pipe(v.nullable(v.string()), v.description('Commit author name')),
                  email: v.pipe(v.string(), v.description('Commit author email')),
                }),
                v.pipe(
                  v.object({}),
                  v.description(
                    "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                  ),
                ),
              ]),
              v.description(
                'Author of the commit: a Sentry user when the email matches one, otherwise the name and email from the commit',
              ),
            ),
          ),
          releases: v.pipe(
            v.array(
              v.object({
                version: v.pipe(v.string(), v.description('Version of the release')),
                shortVersion: v.pipe(v.string(), v.description('Short version of the release')),
                ref: v.pipe(v.nullable(v.string()), v.description('Commit ref of the release')),
                url: v.pipe(v.nullable(v.string()), v.description('URL of the release')),
                dateReleased: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description('When the release was released (ISO 8601)'),
                ),
                dateCreated: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('When the release was created (ISO 8601)'),
                ),
              }),
            ),
            v.description('Releases that contain the commit'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFiles: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        version: v.string(),
        query: v.optional(v.array(v.string())),
        checksum: v.optional(v.array(v.string())),
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(
      v.array(
        v.object({
          id: v.pipe(
            v.union([v.string(), v.file(), v.nullable(v.null())]),
            v.description(
              'ID of the release file. Files that only exist in an artifact bundle get a base64-encoded ID built from the dist and file name',
            ),
          ),
          name: v.pipe(v.string(), v.description('Name of the file, usually its URL')),
          dist: v.pipe(
            v.nullable(v.string()),
            v.description('Name of the distribution the file belongs to'),
          ),
          headers: v.pipe(
            v.record(v.string(), v.string()),
            v.description('HTTP headers stored with the file, such as Content-Type and Sourcemap'),
          ),
          size: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Size of the file in bytes'),
          ),
          sha1: v.pipe(v.nullable(v.string()), v.description('SHA-1 checksum of the file')),
          dateCreated: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the file was uploaded (ISO 8601)'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFiles: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        version: v.string(),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.union([v.string(), v.file(), v.nullable(v.null())]),
          v.description(
            'ID of the release file. Files that only exist in an artifact bundle get a base64-encoded ID built from the dist and file name',
          ),
        ),
        name: v.pipe(v.string(), v.description('Name of the file, usually its URL')),
        dist: v.pipe(
          v.nullable(v.string()),
          v.description('Name of the distribution the file belongs to'),
        ),
        headers: v.pipe(
          v.record(v.string(), v.string()),
          v.description('HTTP headers stored with the file, such as Content-Type and Sourcemap'),
        ),
        size: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Size of the file in bytes'),
        ),
        sha1: v.pipe(v.nullable(v.string()), v.description('SHA-1 checksum of the file')),
        dateCreated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the file was uploaded (ISO 8601)'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        version: v.string(),
        file_id: v.string(),
        download: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.union([v.string(), v.file(), v.nullable(v.null())]),
          v.description(
            'ID of the release file. Files that only exist in an artifact bundle get a base64-encoded ID built from the dist and file name',
          ),
        ),
        name: v.pipe(v.string(), v.description('Name of the file, usually its URL')),
        dist: v.pipe(
          v.nullable(v.string()),
          v.description('Name of the distribution the file belongs to'),
        ),
        headers: v.pipe(
          v.record(v.string(), v.string()),
          v.description('HTTP headers stored with the file, such as Content-Type and Sourcemap'),
        ),
        size: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Size of the file in bytes'),
        ),
        sha1: v.pipe(v.nullable(v.string()), v.description('SHA-1 checksum of the file')),
        dateCreated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the file was uploaded (ISO 8601)'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        version: v.string(),
        file_id: v.string(),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(200)),
          v.description('The new name (full path) of the file.'),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.union([v.string(), v.file(), v.nullable(v.null())]),
          v.description(
            'ID of the release file. Files that only exist in an artifact bundle get a base64-encoded ID built from the dist and file name',
          ),
        ),
        name: v.pipe(v.string(), v.description('Name of the file, usually its URL')),
        dist: v.pipe(
          v.nullable(v.string()),
          v.description('Name of the distribution the file belongs to'),
        ),
        headers: v.pipe(
          v.record(v.string(), v.string()),
          v.description('HTTP headers stored with the file, such as Content-Type and Sourcemap'),
        ),
        size: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description('Size of the file in bytes'),
        ),
        sha1: v.pipe(v.nullable(v.string()), v.description('SHA-1 checksum of the file')),
        dateCreated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the file was uploaded (ISO 8601)'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        version: v.string(),
        file_id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesCompletion: t.procedure
    .input(v.object({ organization_id_or_slug: v.string(), project_id_or_slug: v.string() }))
    .output(
      v.array(
        v.object({
          step: v.pipe(
            v.picklist(['tag', 'repo', 'commit', 'deploy']),
            v.description('Setup step: tag, repo, commit or deploy'),
          ),
          complete: v.pipe(v.boolean(), v.description('Whether the project completed the step')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        replay_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdClicks: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        replay_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        environment: v.optional(v.array(v.string())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        query: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        data: v.pipe(
          v.array(
            v.object({
              node_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('RRWeb DOM node ID of the clicked element'),
              ),
              timestamp: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('When the element was clicked'),
              ),
            }),
          ),
          v.description('Clicks that match the query, in time order'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegments: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        replay_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(v.array(v.record(v.string(), v.any()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsSegmentId:
    t.procedure
      .input(
        v.object({
          organization_id_or_slug: v.string(),
          project_id_or_slug: v.string(),
          replay_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
          segment_id: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(
        v.object({
          data: v.pipe(
            v.object({
              replayId: v.pipe(
                v.string(),
                v.description('ID of the replay the segment belongs to'),
              ),
              segmentId: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('ID of the segment within the replay'),
              ),
              projectId: v.pipe(
                v.string(),
                v.description('ID of the project the replay belongs to'),
              ),
              dateAdded: v.pipe(
                v.nullable(v.string()),
                v.description('When the segment was stored (ISO 8601), or null if unknown'),
              ),
            }),
            v.description('Metadata of the recording segment'),
          ),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdViewedBy: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        replay_id: v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
      }),
    )
    .output(
      v.object({
        data: v.pipe(
          v.object({
            viewed_by: v.pipe(
              v.array(
                v.object({
                  id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('User ID')),
                  name: v.pipe(v.string(), v.description('Display name of the user')),
                  username: v.pipe(v.string(), v.description('Username')),
                  email: v.pipe(v.string(), v.description('Primary email address')),
                  avatarUrl: v.pipe(
                    v.string(),
                    v.description('Gravatar URL for the primary email address'),
                  ),
                  avatar: v.pipe(
                    v.partial(
                      v.object({
                        avatarType: v.pipe(
                          v.picklist(['letter_avatar', 'upload', 'gravatar']),
                          v.description('Avatar type'),
                        ),
                        avatarUuid: v.pipe(
                          v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                          v.description('ID of the uploaded avatar image, or null'),
                        ),
                        avatarUrl: v.pipe(
                          v.nullable(v.string()),
                          v.description('URL of the avatar image, or null if none is set'),
                        ),
                      }),
                    ),
                    v.description('User avatar'),
                  ),
                  isActive: v.pipe(v.boolean(), v.description('Whether the account is active')),
                  hasPasswordAuth: v.pipe(
                    v.boolean(),
                    v.description('Whether the user has a password set'),
                  ),
                  isManaged: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the account is managed, which stops the user from changing their username, password and similar details',
                    ),
                  ),
                  dateJoined: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('When the account was created (ISO 8601)'),
                  ),
                  lastLogin: v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description('When the user last signed in (ISO 8601), or null'),
                  ),
                  has2fa: v.pipe(
                    v.boolean(),
                    v.description('Whether the user has two-factor authentication on'),
                  ),
                  lastActive: v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description('When the user was last active (ISO 8601), or null'),
                  ),
                  isSuperuser: v.pipe(
                    v.boolean(),
                    v.description('Whether the user is a superuser'),
                  ),
                  isStaff: v.pipe(v.boolean(), v.description('Whether the user has staff status')),
                  experiments: v.pipe(
                    v.record(v.string(), v.string()),
                    v.description('Deprecated. Always an empty object'),
                  ),
                  emails: v.pipe(
                    v.array(
                      v.object({
                        id: v.pipe(v.string(), v.description('Email ID')),
                        email: v.pipe(v.string(), v.description('Email address')),
                        is_verified: v.pipe(
                          v.boolean(),
                          v.description('Whether the email address is verified'),
                        ),
                      }),
                    ),
                    v.description(
                      'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                    ),
                  ),
                  type: v.pipe(v.literal('user'), v.description('Kind of viewer. Always user')),
                }),
              ),
              v.description('Users who have viewed the replay'),
            ),
          }),
          v.description('Viewers of the replay'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDelete: t.procedure
    .input(v.object({ organization_id_or_slug: v.string(), project_id_or_slug: v.string() }))
    .output(
      v.object({
        data: v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the deletion job')),
              dateCreated: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('When the job was created'),
              ),
              dateUpdated: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('When the job was last updated'),
              ),
              rangeStart: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Earliest UTC timestamp in the deletion range'),
              ),
              rangeEnd: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('Latest UTC timestamp in the deletion range'),
              ),
              environments: v.pipe(
                v.array(v.string()),
                v.description(
                  'Environments of the replays to delete. Empty means all environments',
                ),
              ),
              status: v.pipe(
                v.string(),
                v.description(
                  'Status of the job: `pending`, `in-progress`, `completed` or `failed`',
                ),
              ),
              query: v.pipe(
                v.string(),
                v.description('Search query that matches the replays to delete'),
              ),
              countDeleted: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of replays the job has deleted'),
              ),
            }),
          ),
          v.description('Deletion jobs of the project'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDelete: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        data: v.object({
          rangeStart: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          rangeEnd: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          environments: v.array(v.string()),
          query: v.nullable(v.string()),
        }),
      }),
    )
    .output(
      v.object({
        data: v.pipe(
          v.object({
            id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the deletion job')),
            dateCreated: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When the job was created'),
            ),
            dateUpdated: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When the job was last updated'),
            ),
            rangeStart: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Earliest UTC timestamp in the deletion range'),
            ),
            rangeEnd: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Latest UTC timestamp in the deletion range'),
            ),
            environments: v.pipe(
              v.array(v.string()),
              v.description('Environments of the replays to delete. Empty means all environments'),
            ),
            status: v.pipe(
              v.string(),
              v.description('Status of the job: `pending`, `in-progress`, `completed` or `failed`'),
            ),
            query: v.pipe(
              v.string(),
              v.description('Search query that matches the replays to delete'),
            ),
            countDeleted: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of replays the job has deleted'),
            ),
          }),
          v.description('The deletion job'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteJobId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        job_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(
      v.object({
        data: v.pipe(
          v.object({
            id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the deletion job')),
            dateCreated: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When the job was created'),
            ),
            dateUpdated: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When the job was last updated'),
            ),
            rangeStart: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Earliest UTC timestamp in the deletion range'),
            ),
            rangeEnd: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Latest UTC timestamp in the deletion range'),
            ),
            environments: v.pipe(
              v.array(v.string()),
              v.description('Environments of the replays to delete. Empty means all environments'),
            ),
            status: v.pipe(
              v.string(),
              v.description('Status of the job: `pending`, `in-progress`, `completed` or `failed`'),
            ),
            query: v.pipe(
              v.string(),
              v.description('Search query that matches the replays to delete'),
            ),
            countDeleted: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of replays the job has deleted'),
            ),
          }),
          v.description('The deletion job'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugRepo: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        includeMappingCount: v.optional(v.string()),
      }),
    )
    .output(
      v.array(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('ID of the link between the project and the repository'),
          ),
          integrationId: v.pipe(
            v.nullable(v.string()),
            v.description("ID of the repository's integration"),
          ),
          externalId: v.pipe(
            v.nullable(v.string()),
            v.description('ID of the repository in the provider'),
          ),
          projectId: v.pipe(v.string(), v.description('ID of the project')),
          repositoryId: v.pipe(v.string(), v.description('ID of the repository')),
          repoName: v.pipe(v.string(), v.description('Name of the repository')),
          source: v.pipe(
            v.string(),
            v.description(
              'How the link was made: manual, scm_onboarding, auto_event, auto_name_match or seer_preference',
            ),
          ),
          providerKey: v.pipe(
            v.nullable(v.string()),
            v.description("Key of the repository's provider, such as github"),
          ),
          mappingCount: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of code mappings between the project and the repository'),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugRepo: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        repositoryId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the repository to link.'),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('ID of the link between the project and the repository.'),
        ),
        projectId: v.pipe(v.string(), v.description('ID of the project.')),
        repositoryId: v.pipe(v.string(), v.description('ID of the repository.')),
        source: v.pipe(
          v.string(),
          v.description(
            'How the link was made: manual, scm_onboarding, auto_event, auto_name_match or seer_preference.',
          ),
        ),
        created: v.pipe(
          v.boolean(),
          v.description('Whether the request created the link. False when it already existed.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugSeerRepos: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        query: v.optional(v.string()),
        sortBy: v.optional(v.picklist(['-name', '-provider', 'name', 'provider'])),
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.array(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('ID of the link between the project and the repository'),
          ),
          repositoryId: v.pipe(v.string(), v.description('ID of the repository')),
          organizationId: v.pipe(v.string(), v.description('ID of the organization')),
          provider: v.pipe(
            v.string(),
            v.description('Provider of the repository, such as integrations:github'),
          ),
          owner: v.pipe(v.string(), v.description('Owner of the repository')),
          name: v.pipe(v.string(), v.description('Name of the repository, without the owner')),
          externalId: v.pipe(v.string(), v.description('ID of the repository in the provider')),
          integrationId: v.pipe(
            v.nullable(v.string()),
            v.description("ID of the repository's integration"),
          ),
          branchName: v.pipe(
            v.nullable(v.string()),
            v.description('Branch Seer uses instead of the default branch. Null when not set'),
          ),
          branchOverrides: v.pipe(
            v.array(
              v.object({
                id: v.pipe(v.string(), v.description('ID of the branch override')),
                tagName: v.pipe(v.string(), v.description('Event tag key to match')),
                tagValue: v.pipe(v.string(), v.description('Event tag value to match')),
                branchName: v.pipe(
                  v.string(),
                  v.description('Branch Seer uses for issues whose events have this tag value'),
                ),
              }),
            ),
            v.description('Deprecated. Branches Seer uses for issues with matching event tags'),
          ),
          instructions: v.pipe(
            v.nullable(v.string()),
            v.description('Instructions Seer follows when working with the repository'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugSeerRepos: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        repos: v.pipe(
          v.array(
            v.pipe(
              v.object({
                repository_id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The ID of an active, supported repository in the organization.'),
                ),
                branch_name: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      "The branch Seer works from in this repository. Leave empty to use the repository's default branch.",
                    ),
                  ),
                ),
                instructions: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Extra context Seer should use when working with this repository.',
                    ),
                  ),
                ),
                branch_overrides: v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.object({
                          tag_name: v.pipe(v.string(), v.description('Event tag key to match.')),
                          tag_value: v.pipe(v.string(), v.description('Event tag value to match.')),
                          branch_name: v.pipe(
                            v.string(),
                            v.description(
                              'The repository branch Seer uses for issues whose events have this tag value.',
                            ),
                          ),
                        }),
                        v.description(
                          'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                        ),
                      ),
                    ),
                    v.description('Deprecated. Branch overrides selected by matching tags.'),
                    v.metadata({ deprecated: true }),
                  ),
                ),
              }),
              v.description(
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              ),
            ),
          ),
          v.description('Repositories to link and configure for Seer in this project.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugSeerRepos: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        repos: v.pipe(
          v.array(
            v.pipe(
              v.object({
                repository_id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The ID of an active, supported repository in the organization.'),
                ),
                branch_name: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      "The branch Seer works from in this repository. Leave empty to use the repository's default branch.",
                    ),
                  ),
                ),
                instructions: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Extra context Seer should use when working with this repository.',
                    ),
                  ),
                ),
                branch_overrides: v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.object({
                          tag_name: v.pipe(v.string(), v.description('Event tag key to match.')),
                          tag_value: v.pipe(v.string(), v.description('Event tag value to match.')),
                          branch_name: v.pipe(
                            v.string(),
                            v.description(
                              'The repository branch Seer uses for issues whose events have this tag value.',
                            ),
                          ),
                        }),
                        v.description(
                          'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
                        ),
                      ),
                    ),
                    v.description('Deprecated. Branch overrides selected by matching tags.'),
                    v.metadata({ deprecated: true }),
                  ),
                ),
              }),
              v.description(
                'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
              ),
            ),
          ),
          v.description('Repositories to link and configure for Seer in this project.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugStacktraceLink: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        file: v.string(),
        platform: v.optional(v.string()),
        absPath: v.optional(v.string()),
        commitId: v.optional(v.string()),
        sdkName: v.optional(v.string()),
        module: v.optional(v.string()),
        package: v.optional(v.string()),
        lineNo: v.optional(v.string()),
        groupId: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        sourcePath: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Path of the file in the repository after the code mapping is applied'),
          ),
        ),
        attemptedUrl: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description("URL Sentry tried when it couldn't find the file"),
          ),
        ),
        error: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Why no link was found, such as no_code_mappings_for_project, stack_root_mismatch or file_not_found. Null when a link was found',
          ),
        ),
        config: v.pipe(
          v.nullable(
            v.object({
              id: v.pipe(v.string(), v.description('ID of the code mapping')),
              projectId: v.pipe(v.string(), v.description('ID of the project')),
              projectSlug: v.pipe(v.string(), v.description('Slug of the project')),
              repoId: v.pipe(v.string(), v.description('ID of the repository')),
              repoName: v.pipe(v.string(), v.description('Name of the repository')),
              integrationId: v.pipe(
                v.nullable(v.string()),
                v.description("ID of the repository's integration"),
              ),
              provider: v.pipe(
                v.nullable(
                  v.object({
                    key: v.pipe(
                      v.string(),
                      v.description('Key of the integration provider, such as github'),
                    ),
                    slug: v.pipe(
                      v.string(),
                      v.description('Slug of the integration provider, same as key'),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('Display name of the integration provider'),
                    ),
                    canAdd: v.pipe(
                      v.boolean(),
                      v.description('Whether the integration can be installed from Sentry'),
                    ),
                    canDisable: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the integration must be uninstalled from the provider instead of in Sentry',
                      ),
                    ),
                    features: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Features the integration provider supports, such as issue-basic or commits',
                      ),
                    ),
                    aspects: v.pipe(
                      v.partial(
                        v.object({
                          alerts: v.pipe(
                            v.array(
                              v.object({
                                type: v.pipe(
                                  v.string(),
                                  v.description('Style of the alert, such as warning'),
                                ),
                                icon: v.pipe(
                                  v.string(),
                                  v.description(
                                    'Icon shown with the alert, such as icon-warning-sm',
                                  ),
                                ),
                                text: v.pipe(
                                  v.string(),
                                  v.description('Text of the alert, in Markdown'),
                                ),
                              }),
                            ),
                            v.description('Alerts shown during setup'),
                          ),
                          configure_integration: v.pipe(
                            v.object({
                              title: v.pipe(
                                v.string(),
                                v.description('Title of the configuration step'),
                              ),
                            }),
                            v.description('Configuration step after install'),
                          ),
                          directEnable: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the integration is enabled without an install flow',
                            ),
                          ),
                          disable_dialog: v.pipe(
                            v.object({
                              actionText: v.pipe(
                                v.string(),
                                v.description("Label of the dialog's confirm button"),
                              ),
                              body: v.pipe(v.string(), v.description('Text of the dialog')),
                            }),
                            v.description('Dialog shown before the integration is disabled'),
                          ),
                          externalInstall: v.pipe(
                            v.object({
                              url: v.pipe(
                                v.string(),
                                v.description(
                                  'URL to install the integration from, such as a marketplace',
                                ),
                              ),
                              buttonText: v.pipe(
                                v.string(),
                                v.description('Label of the install button'),
                              ),
                              noticeText: v.pipe(
                                v.string(),
                                v.description('Notice shown before the user leaves Sentry'),
                              ),
                            }),
                            v.description(
                              "Where to install the integration when it's installed outside Sentry",
                            ),
                          ),
                          removal_dialog: v.pipe(
                            v.object({
                              actionText: v.pipe(
                                v.string(),
                                v.description("Label of the dialog's confirm button"),
                              ),
                              body: v.pipe(v.string(), v.description('Text of the dialog')),
                            }),
                            v.description('Dialog shown before the integration is removed'),
                          ),
                        }),
                      ),
                      v.description(
                        'Extra provider details shown during setup, such as alerts and configuration instructions',
                      ),
                    ),
                  }),
                ),
                v.description("Provider of the repository's integration"),
              ),
              stackRoot: v.pipe(
                v.string(),
                v.description('Stack trace path prefix that the mapping replaces'),
              ),
              sourceRoot: v.pipe(
                v.string(),
                v.description('Repository path prefix that replaces the stack root'),
              ),
              defaultBranch: v.pipe(
                v.nullable(v.string()),
                v.description('Branch to link source files on'),
              ),
              automaticallyGenerated: v.pipe(
                v.boolean(),
                v.description('Whether Sentry created the mapping automatically'),
              ),
              hasCodeOwner: v.pipe(
                v.boolean(),
                v.description('Whether the mapping has a CODEOWNERS file linked'),
              ),
            }),
          ),
          v.description('Code mapping used for the link. Null when no code mapping matches'),
        ),
        sourceUrl: v.pipe(
          v.nullable(v.string()),
          v.description('URL of the file in the repository. Null when no link was found'),
        ),
        integrations: v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.string(), v.description('ID of the integration')),
              name: v.pipe(
                v.string(),
                v.description(
                  'Name of the integration, usually the connected account or workspace',
                ),
              ),
              icon: v.pipe(
                v.nullable(v.string()),
                v.description("URL of the connected account's icon"),
              ),
              domainName: v.pipe(
                v.nullable(v.string()),
                v.description('Domain of the connected account, such as github.com/example-org'),
              ),
              accountType: v.pipe(
                v.nullable(v.string()),
                v.description('Type of the connected account, such as Organization or User'),
              ),
              scopes: v.pipe(
                v.nullable(v.array(v.string())),
                v.description('Permission scopes granted to the integration'),
              ),
              outOfDate: v.pipe(
                v.nullable(v.boolean()),
                v.description(
                  'Whether the installation lacks permissions the latest version of the integration needs. Null for providers without a permissions model',
                ),
              ),
              missingFeatures: v.pipe(
                v.nullable(
                  v.array(
                    v.pipe(
                      v.object({
                        key: v.pipe(v.string(), v.description('Key of the missing feature')),
                        description: v.pipe(
                          v.string(),
                          v.description('Description of the missing feature'),
                        ),
                      }),
                      v.description(
                        'A feature the installation can no longer support, named by the permission\ntier it falls short of, so the update-permissions modal can list them.',
                      ),
                    ),
                  ),
                ),
                v.description(
                  "Features the installation can't support because of missing permissions. Null for providers without a permissions model",
                ),
              ),
              status: v.pipe(
                v.picklist(['active', 'disabled', 'pending_deletion', 'deletion_in_progress']),
                v.description('Status of the integration'),
              ),
              provider: v.pipe(
                v.object({
                  key: v.pipe(
                    v.string(),
                    v.description('Key of the integration provider, such as github'),
                  ),
                  slug: v.pipe(
                    v.string(),
                    v.description('Slug of the integration provider, same as key'),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('Display name of the integration provider'),
                  ),
                  canAdd: v.pipe(
                    v.boolean(),
                    v.description('Whether the integration can be installed from Sentry'),
                  ),
                  canDisable: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the integration must be uninstalled from the provider instead of in Sentry',
                    ),
                  ),
                  features: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Features the integration provider supports, such as issue-basic or commits',
                    ),
                  ),
                  aspects: v.pipe(
                    v.partial(
                      v.object({
                        alerts: v.pipe(
                          v.array(
                            v.object({
                              type: v.pipe(
                                v.string(),
                                v.description('Style of the alert, such as warning'),
                              ),
                              icon: v.pipe(
                                v.string(),
                                v.description('Icon shown with the alert, such as icon-warning-sm'),
                              ),
                              text: v.pipe(
                                v.string(),
                                v.description('Text of the alert, in Markdown'),
                              ),
                            }),
                          ),
                          v.description('Alerts shown during setup'),
                        ),
                        configure_integration: v.pipe(
                          v.object({
                            title: v.pipe(
                              v.string(),
                              v.description('Title of the configuration step'),
                            ),
                          }),
                          v.description('Configuration step after install'),
                        ),
                        directEnable: v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the integration is enabled without an install flow',
                          ),
                        ),
                        disable_dialog: v.pipe(
                          v.object({
                            actionText: v.pipe(
                              v.string(),
                              v.description("Label of the dialog's confirm button"),
                            ),
                            body: v.pipe(v.string(), v.description('Text of the dialog')),
                          }),
                          v.description('Dialog shown before the integration is disabled'),
                        ),
                        externalInstall: v.pipe(
                          v.object({
                            url: v.pipe(
                              v.string(),
                              v.description(
                                'URL to install the integration from, such as a marketplace',
                              ),
                            ),
                            buttonText: v.pipe(
                              v.string(),
                              v.description('Label of the install button'),
                            ),
                            noticeText: v.pipe(
                              v.string(),
                              v.description('Notice shown before the user leaves Sentry'),
                            ),
                          }),
                          v.description(
                            "Where to install the integration when it's installed outside Sentry",
                          ),
                        ),
                        removal_dialog: v.pipe(
                          v.object({
                            actionText: v.pipe(
                              v.string(),
                              v.description("Label of the dialog's confirm button"),
                            ),
                            body: v.pipe(v.string(), v.description('Text of the dialog')),
                          }),
                          v.description('Dialog shown before the integration is removed'),
                        ),
                      }),
                    ),
                    v.description(
                      'Extra provider details shown during setup, such as alerts and configuration instructions',
                    ),
                  ),
                }),
                v.description('Integration provider details'),
              ),
            }),
          ),
          v.description('Source code integrations of the organization'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugStats: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        stat: v.optional(v.picklist(['blacklisted', 'generated', 'received', 'rejected'])),
        since: v.optional(v.number()),
        until: v.optional(v.number()),
        resolution: v.optional(v.picklist(['10s', '1d', '1h'])),
      }),
    )
    .output(v.array(v.array(v.pipe(v.number(), v.integer()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSources: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        id: v.optional(v.string()),
      }),
    )
    .output(
      v.array(
        v.union([
          v.strictObject({
            type: v.pipe(v.literal('http'), v.description('The source type, always `http`.')),
            url: v.pipe(v.string(), v.description('The base URL of the symbol server.')),
            username: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The user name for HTTP basic authentication with the symbol server.',
                ),
              ),
            ),
            password: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    'hidden-secret': v.pipe(
                      v.literal(true),
                      v.description('Always `true`. Marks a stored secret whose value is hidden.'),
                    ),
                  }),
                ),
                v.description('A secret that is set. Its value is never returned.'),
              ),
            ),
            id: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1)),
              v.description('The ID of the source.'),
            ),
            name: v.optional(
              v.pipe(v.string(), v.description('The human-readable name of the source.')),
            ),
            layout: v.pipe(
              v.strictObject({
                type: v.pipe(
                  v.picklist([
                    'native',
                    'symstore',
                    'symstore_index2',
                    'ssqp',
                    'unified',
                    'debuginfod',
                    'slashsymbols',
                    'nnsymstore',
                  ]),
                  v.description('The directory layout, for example `native` or `symstore`.'),
                ),
                casing: v.optional(
                  v.pipe(
                    v.picklist(['lowercase', 'uppercase', 'default']),
                    v.description('The casing applied to file paths on the source.'),
                  ),
                ),
              }),
              v.description('The directory layout the source uses to store debug files.'),
            ),
            filters: v.optional(
              v.pipe(
                v.partial(
                  v.strictObject({
                    filetypes: v.pipe(
                      v.array(
                        v.picklist([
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
                      ),
                      v.description(
                        'The file types requested from the source. Empty means all file types.',
                      ),
                    ),
                    path_patterns: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                      ),
                    ),
                    requires_checksum: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether requests to the source must include a debug checksum.',
                      ),
                    ),
                  }),
                ),
                v.description('Restrictions on which debug files are requested from the source.'),
              ),
            ),
            is_public: v.optional(
              v.pipe(v.boolean(), v.description('Whether the source is a public symbol server.')),
            ),
            has_index: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the source provides an index of its debug files to Symbolicator.',
                ),
              ),
            ),
            platforms: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'The platforms an organization needs access to before the source is used.',
                ),
              ),
            ),
          }),
          v.strictObject({
            type: v.pipe(v.literal('s3'), v.description('The source type, always `s3`.')),
            bucket: v.pipe(v.string(), v.description('The name of the S3 bucket.')),
            region: v.pipe(v.string(), v.description('The AWS region of the S3 bucket.')),
            access_key: v.pipe(v.string(), v.description('The AWS access key ID.')),
            secret_key: v.pipe(
              v.partial(
                v.object({
                  'hidden-secret': v.pipe(
                    v.literal(true),
                    v.description('Always `true`. Marks a stored secret whose value is hidden.'),
                  ),
                }),
              ),
              v.description('A secret that is set. Its value is never returned.'),
            ),
            prefix: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The path prefix under which debug files are stored in the bucket or container.',
                ),
              ),
            ),
            id: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1)),
              v.description('The ID of the source.'),
            ),
            name: v.optional(
              v.pipe(v.string(), v.description('The human-readable name of the source.')),
            ),
            layout: v.pipe(
              v.strictObject({
                type: v.pipe(
                  v.picklist([
                    'native',
                    'symstore',
                    'symstore_index2',
                    'ssqp',
                    'unified',
                    'debuginfod',
                    'slashsymbols',
                    'nnsymstore',
                  ]),
                  v.description('The directory layout, for example `native` or `symstore`.'),
                ),
                casing: v.optional(
                  v.pipe(
                    v.picklist(['lowercase', 'uppercase', 'default']),
                    v.description('The casing applied to file paths on the source.'),
                  ),
                ),
              }),
              v.description('The directory layout the source uses to store debug files.'),
            ),
            filters: v.optional(
              v.pipe(
                v.partial(
                  v.strictObject({
                    filetypes: v.pipe(
                      v.array(
                        v.picklist([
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
                      ),
                      v.description(
                        'The file types requested from the source. Empty means all file types.',
                      ),
                    ),
                    path_patterns: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                      ),
                    ),
                    requires_checksum: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether requests to the source must include a debug checksum.',
                      ),
                    ),
                  }),
                ),
                v.description('Restrictions on which debug files are requested from the source.'),
              ),
            ),
            is_public: v.optional(
              v.pipe(v.boolean(), v.description('Whether the source is a public symbol server.')),
            ),
            has_index: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the source provides an index of its debug files to Symbolicator.',
                ),
              ),
            ),
            platforms: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'The platforms an organization needs access to before the source is used.',
                ),
              ),
            ),
          }),
          v.strictObject({
            type: v.pipe(v.literal('gcs'), v.description('The source type, always `gcs`.')),
            bucket: v.pipe(
              v.string(),
              v.description('The name of the Google Cloud Storage bucket.'),
            ),
            client_email: v.pipe(
              v.string(),
              v.description('The email address of the service account used for authentication.'),
            ),
            private_key: v.pipe(
              v.partial(
                v.object({
                  'hidden-secret': v.pipe(
                    v.literal(true),
                    v.description('Always `true`. Marks a stored secret whose value is hidden.'),
                  ),
                }),
              ),
              v.description('A secret that is set. Its value is never returned.'),
            ),
            prefix: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The path prefix under which debug files are stored in the bucket or container.',
                ),
              ),
            ),
            id: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1)),
              v.description('The ID of the source.'),
            ),
            name: v.optional(
              v.pipe(v.string(), v.description('The human-readable name of the source.')),
            ),
            layout: v.pipe(
              v.strictObject({
                type: v.pipe(
                  v.picklist([
                    'native',
                    'symstore',
                    'symstore_index2',
                    'ssqp',
                    'unified',
                    'debuginfod',
                    'slashsymbols',
                    'nnsymstore',
                  ]),
                  v.description('The directory layout, for example `native` or `symstore`.'),
                ),
                casing: v.optional(
                  v.pipe(
                    v.picklist(['lowercase', 'uppercase', 'default']),
                    v.description('The casing applied to file paths on the source.'),
                  ),
                ),
              }),
              v.description('The directory layout the source uses to store debug files.'),
            ),
            filters: v.optional(
              v.pipe(
                v.partial(
                  v.strictObject({
                    filetypes: v.pipe(
                      v.array(
                        v.picklist([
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
                      ),
                      v.description(
                        'The file types requested from the source. Empty means all file types.',
                      ),
                    ),
                    path_patterns: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                      ),
                    ),
                    requires_checksum: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether requests to the source must include a debug checksum.',
                      ),
                    ),
                  }),
                ),
                v.description('Restrictions on which debug files are requested from the source.'),
              ),
            ),
            is_public: v.optional(
              v.pipe(v.boolean(), v.description('Whether the source is a public symbol server.')),
            ),
            has_index: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the source provides an index of its debug files to Symbolicator.',
                ),
              ),
            ),
            platforms: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'The platforms an organization needs access to before the source is used.',
                ),
              ),
            ),
          }),
          v.strictObject({
            type: v.pipe(v.literal('azure'), v.description('The source type, always `azure`.')),
            account: v.pipe(
              v.pipe(v.string(), v.regex(/^[a-z0-9]{3,24}$/)),
              v.description('The name of the Azure storage account.'),
            ),
            container: v.pipe(v.string(), v.description('The name of the Azure blob container.')),
            tenant_id: v.pipe(v.string(), v.description('The Microsoft Entra tenant ID.')),
            client_id: v.pipe(
              v.string(),
              v.description('The Microsoft Entra application (client) ID.'),
            ),
            client_secret: v.pipe(
              v.partial(
                v.object({
                  'hidden-secret': v.pipe(
                    v.literal(true),
                    v.description('Always `true`. Marks a stored secret whose value is hidden.'),
                  ),
                }),
              ),
              v.description('A secret that is set. Its value is never returned.'),
            ),
            prefix: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The path prefix under which debug files are stored in the bucket or container.',
                ),
              ),
            ),
            id: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1)),
              v.description('The ID of the source.'),
            ),
            name: v.optional(
              v.pipe(v.string(), v.description('The human-readable name of the source.')),
            ),
            layout: v.pipe(
              v.strictObject({
                type: v.pipe(
                  v.picklist([
                    'native',
                    'symstore',
                    'symstore_index2',
                    'ssqp',
                    'unified',
                    'debuginfod',
                    'slashsymbols',
                    'nnsymstore',
                  ]),
                  v.description('The directory layout, for example `native` or `symstore`.'),
                ),
                casing: v.optional(
                  v.pipe(
                    v.picklist(['lowercase', 'uppercase', 'default']),
                    v.description('The casing applied to file paths on the source.'),
                  ),
                ),
              }),
              v.description('The directory layout the source uses to store debug files.'),
            ),
            filters: v.optional(
              v.pipe(
                v.partial(
                  v.strictObject({
                    filetypes: v.pipe(
                      v.array(
                        v.picklist([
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
                      ),
                      v.description(
                        'The file types requested from the source. Empty means all file types.',
                      ),
                    ),
                    path_patterns: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                      ),
                    ),
                    requires_checksum: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether requests to the source must include a debug checksum.',
                      ),
                    ),
                  }),
                ),
                v.description('Restrictions on which debug files are requested from the source.'),
              ),
            ),
            is_public: v.optional(
              v.pipe(v.boolean(), v.description('Whether the source is a public symbol server.')),
            ),
            has_index: v.optional(
              v.pipe(
                v.boolean(),
                v.description(
                  'Whether the source provides an index of its debug files to Symbolicator.',
                ),
              ),
            ),
            platforms: v.optional(
              v.pipe(
                v.array(v.string()),
                v.description(
                  'The platforms an organization needs access to before the source is used.',
                ),
              ),
            ),
          }),
          v.strictObject({
            type: v.pipe(
              v.literal('appStoreConnect'),
              v.description('The source type, always `appStoreConnect`.'),
            ),
            id: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1)),
              v.description('The ID of the source.'),
            ),
            name: v.pipe(v.string(), v.description('The human-readable name of the source.')),
            appconnectIssuer: v.pipe(
              v.pipe(v.string(), v.codePoints(36)),
              v.description('The issuer ID of the App Store Connect API key.'),
            ),
            appconnectKey: v.pipe(
              v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(20)),
              v.description('The key ID of the App Store Connect API key.'),
            ),
            appconnectPrivateKey: v.pipe(
              v.string(),
              v.description('The private key of the App Store Connect API key.'),
            ),
            appName: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
              v.description('The name of the app in App Store Connect.'),
            ),
            appId: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1)),
              v.description('The ID of the app in App Store Connect.'),
            ),
            bundleId: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1)),
              v.description('The bundle ID of the app.'),
            ),
          }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSources: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        id: v.string(),
        type: v.pipe(
          v.picklist(['http', 'gcs', 's3', 'azure']),
          v.description(
            'The type of the source.\n\n* `http` - SymbolServer (HTTP)\n* `gcs` - Google Cloud Storage\n* `s3` - Amazon S3\n* `azure` - Azure Blob Storage',
          ),
        ),
        name: v.pipe(v.string(), v.description('The human-readable name of the source.')),
        layout: v.optional(
          v.pipe(
            v.object({
              type: v.pipe(
                v.picklist([
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ]),
                v.description(
                  "The source's layout type.\n\n* `native`\n* `symstore`\n* `symstore_index2`\n* `ssqp`\n* `unified`\n* `debuginfod`\n* `slashsymbols`\n* `nnsymstore`",
                ),
              ),
              casing: v.pipe(
                v.picklist(['lowercase', 'uppercase', 'default']),
                v.description(
                  "The source's casing rules.\n\n* `lowercase`\n* `uppercase`\n* `default`",
                ),
              ),
            }),
            v.description(
              'Layout settings for the source. This is required for HTTP, GCS, and S3 sources.\n\n**`type`** ***(string)*** - The layout of the folder structure. The options are:\n- `native` - Platform-Specific (SymStore / GDB / LLVM)\n- `symstore` - Microsoft SymStore\n- `symstore_index2` - Microsoft SymStore (with index2.txt)\n- `ssqp` - Microsoft SSQP\n- `unified` - Unified Symbol Server Layout\n- `debuginfod` - debuginfod\n- `nnsymstore` - Nintendo Symbol Store\n\n**`casing`** ***(string)*** - The layout of the folder structure. The options are:\n- `default` - Default (mixed case)\n- `uppercase` - Uppercase\n- `lowercase` - Lowercase\n\n```json\n{\n    "layout": {\n        "type": "native"\n        "casing": "default"\n    }\n}\n```',
            ),
          ),
        ),
        filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                filetypes: v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist([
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
                      v.description(
                        '* `pe`\n* `pdb`\n* `portablepdb`\n* `mach_debug`\n* `mach_code`\n* `elf_debug`\n* `elf_code`\n* `wasm_debug`\n* `wasm_code`\n* `breakpad`\n* `sourcebundle`\n* `uuidmap`\n* `bcsymbolmap`\n* `il2cpp`\n* `proguard`\n* `dartsymbolmap`',
                      ),
                    ),
                  ),
                  v.description('The file types enabled for the source.'),
                ),
                path_patterns: v.pipe(
                  v.array(v.string()),
                  v.description('The debug and code file paths enabled for the source.'),
                ),
                requires_checksum: v.pipe(
                  v.boolean(),
                  v.description('Whether the source requires debug checksums.'),
                ),
              }),
            ),
            v.description(
              'Filter settings for the source. This is optional for all sources.\n\n**`filetypes`** ***(list)*** - A list of file types that can be found on this source. If this is left empty, all file types will be enabled. The options are:\n- `pe` - Windows executable files\n- `pdb` - Windows debug files\n- `portablepdb` - .NET portable debug files\n- `mach_code` - MacOS executable files\n- `mach_debug` - MacOS debug files\n- `elf_code` - ELF executable files\n- `elf_debug` - ELF debug files\n- `wasm_code` - WASM executable files\n- `wasm_debug` - WASM debug files\n- `breakpad` - Breakpad symbol files\n- `sourcebundle` - Source code bundles\n- `uuidmap` - Apple UUID mapping files\n- `bcsymbolmap` - Apple bitcode symbol maps\n- `il2cpp` - Unity IL2CPP mapping files\n- `proguard` - ProGuard mapping files\n\n**`path_patterns`** ***(list)*** - A list of glob patterns to check against the debug and code file paths of debug files. Only files that match one of these patterns will be requested from the source. If this is left empty, no path-based filtering takes place.\n\n**`requires_checksum`** ***(boolean)*** - Whether this source requires a debug checksum to be sent with each request. Defaults to `false`.\n\n```json\n{\n    "filters": {\n        "filetypes": ["pe", "pdb", "portablepdb"],\n        "path_patterns": ["*ffmpeg*"]\n    }\n}\n```',
            ),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description("The source's URL. Optional for HTTP sources, invalid for all others."),
          ),
        ),
        username: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user name for accessing the source. Optional for HTTP sources, invalid for all others.',
            ),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The password for accessing the source. Optional for HTTP sources, invalid for all others.',
            ),
          ),
        ),
        bucket: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources.',
            ),
          ),
        ),
        region: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              "The source's [S3 region](https://docs.aws.amazon.com/general/latest/gr/s3.html). Required for S3 sources, invalid for all others.\n\n* `us-east-2` - US East (Ohio)\n* `us-east-1` - US East (N. Virginia)\n* `us-west-1` - US West (N. California)\n* `us-west-2` - US West (Oregon)\n* `ap-east-1` - Asia Pacific (Hong Kong)\n* `ap-south-1` - Asia Pacific (Mumbai)\n* `ap-northeast-2` - Asia Pacific (Seoul)\n* `ap-southeast-1` - Asia Pacific (Singapore)\n* `ap-southeast-2` - Asia Pacific (Sydney)\n* `ap-northeast-1` - Asia Pacific (Tokyo)\n* `ca-central-1` - Canada (Central)\n* `cn-north-1` - China (Beijing)\n* `cn-northwest-1` - China (Ningxia)\n* `eu-central-1` - EU (Frankfurt)\n* `eu-west-1` - EU (Ireland)\n* `eu-west-2` - EU (London)\n* `eu-west-3` - EU (Paris)\n* `eu-north-1` - EU (Stockholm)\n* `sa-east-1` - South America (São Paulo)\n* `us-gov-east-1` - AWS GovCloud (US-East)\n* `us-gov-west-1` - AWS GovCloud (US)",
            ),
          ),
        ),
        access_key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The [AWS Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
            ),
          ),
        ),
        secret_key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The [AWS Secret Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
            ),
          ),
        ),
        prefix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The GCS, Azure or [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS, Azure and S3 sources, invalid for HTTP.',
            ),
          ),
        ),
        client_email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The GCS email address for authentication. Required for GCS sources, invalid for all others.',
            ),
          ),
        ),
        private_key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others.',
            ),
          ),
        ),
        account: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Azure storage account name. Required for Azure sources, invalid for all others.',
            ),
          ),
        ),
        container: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Azure blob container name. Required for Azure sources, invalid for all others.',
            ),
          ),
        ),
        tenant_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Microsoft Entra tenant ID. Required for Azure sources, invalid for all others.',
            ),
          ),
        ),
        client_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Microsoft Entra application (client) ID. Required for Azure sources, invalid for all others.',
            ),
          ),
        ),
        client_secret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Microsoft Entra client secret. Required for Azure sources, invalid for all others.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.union([
        v.strictObject({
          type: v.pipe(v.literal('http'), v.description('The source type, always `http`.')),
          url: v.pipe(v.string(), v.description('The base URL of the symbol server.')),
          username: v.optional(
            v.pipe(
              v.string(),
              v.description('The user name for HTTP basic authentication with the symbol server.'),
            ),
          ),
          password: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  'hidden-secret': v.pipe(
                    v.literal(true),
                    v.description('Always `true`. Marks a stored secret whose value is hidden.'),
                  ),
                }),
              ),
              v.description('A secret that is set. Its value is never returned.'),
            ),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The ID of the source.'),
          ),
          name: v.optional(
            v.pipe(v.string(), v.description('The human-readable name of the source.')),
          ),
          layout: v.pipe(
            v.strictObject({
              type: v.pipe(
                v.picklist([
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ]),
                v.description('The directory layout, for example `native` or `symstore`.'),
              ),
              casing: v.optional(
                v.pipe(
                  v.picklist(['lowercase', 'uppercase', 'default']),
                  v.description('The casing applied to file paths on the source.'),
                ),
              ),
            }),
            v.description('The directory layout the source uses to store debug files.'),
          ),
          filters: v.optional(
            v.pipe(
              v.partial(
                v.strictObject({
                  filetypes: v.pipe(
                    v.array(
                      v.picklist([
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
                    ),
                    v.description(
                      'The file types requested from the source. Empty means all file types.',
                    ),
                  ),
                  path_patterns: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                    ),
                  ),
                  requires_checksum: v.pipe(
                    v.boolean(),
                    v.description('Whether requests to the source must include a debug checksum.'),
                  ),
                }),
              ),
              v.description('Restrictions on which debug files are requested from the source.'),
            ),
          ),
          is_public: v.optional(
            v.pipe(v.boolean(), v.description('Whether the source is a public symbol server.')),
          ),
          has_index: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether the source provides an index of its debug files to Symbolicator.',
              ),
            ),
          ),
          platforms: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'The platforms an organization needs access to before the source is used.',
              ),
            ),
          ),
        }),
        v.strictObject({
          type: v.pipe(v.literal('s3'), v.description('The source type, always `s3`.')),
          bucket: v.pipe(v.string(), v.description('The name of the S3 bucket.')),
          region: v.pipe(v.string(), v.description('The AWS region of the S3 bucket.')),
          access_key: v.pipe(v.string(), v.description('The AWS access key ID.')),
          secret_key: v.pipe(
            v.partial(
              v.object({
                'hidden-secret': v.pipe(
                  v.literal(true),
                  v.description('Always `true`. Marks a stored secret whose value is hidden.'),
                ),
              }),
            ),
            v.description('A secret that is set. Its value is never returned.'),
          ),
          prefix: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The path prefix under which debug files are stored in the bucket or container.',
              ),
            ),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The ID of the source.'),
          ),
          name: v.optional(
            v.pipe(v.string(), v.description('The human-readable name of the source.')),
          ),
          layout: v.pipe(
            v.strictObject({
              type: v.pipe(
                v.picklist([
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ]),
                v.description('The directory layout, for example `native` or `symstore`.'),
              ),
              casing: v.optional(
                v.pipe(
                  v.picklist(['lowercase', 'uppercase', 'default']),
                  v.description('The casing applied to file paths on the source.'),
                ),
              ),
            }),
            v.description('The directory layout the source uses to store debug files.'),
          ),
          filters: v.optional(
            v.pipe(
              v.partial(
                v.strictObject({
                  filetypes: v.pipe(
                    v.array(
                      v.picklist([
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
                    ),
                    v.description(
                      'The file types requested from the source. Empty means all file types.',
                    ),
                  ),
                  path_patterns: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                    ),
                  ),
                  requires_checksum: v.pipe(
                    v.boolean(),
                    v.description('Whether requests to the source must include a debug checksum.'),
                  ),
                }),
              ),
              v.description('Restrictions on which debug files are requested from the source.'),
            ),
          ),
          is_public: v.optional(
            v.pipe(v.boolean(), v.description('Whether the source is a public symbol server.')),
          ),
          has_index: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether the source provides an index of its debug files to Symbolicator.',
              ),
            ),
          ),
          platforms: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'The platforms an organization needs access to before the source is used.',
              ),
            ),
          ),
        }),
        v.strictObject({
          type: v.pipe(v.literal('gcs'), v.description('The source type, always `gcs`.')),
          bucket: v.pipe(v.string(), v.description('The name of the Google Cloud Storage bucket.')),
          client_email: v.pipe(
            v.string(),
            v.description('The email address of the service account used for authentication.'),
          ),
          private_key: v.pipe(
            v.partial(
              v.object({
                'hidden-secret': v.pipe(
                  v.literal(true),
                  v.description('Always `true`. Marks a stored secret whose value is hidden.'),
                ),
              }),
            ),
            v.description('A secret that is set. Its value is never returned.'),
          ),
          prefix: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The path prefix under which debug files are stored in the bucket or container.',
              ),
            ),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The ID of the source.'),
          ),
          name: v.optional(
            v.pipe(v.string(), v.description('The human-readable name of the source.')),
          ),
          layout: v.pipe(
            v.strictObject({
              type: v.pipe(
                v.picklist([
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ]),
                v.description('The directory layout, for example `native` or `symstore`.'),
              ),
              casing: v.optional(
                v.pipe(
                  v.picklist(['lowercase', 'uppercase', 'default']),
                  v.description('The casing applied to file paths on the source.'),
                ),
              ),
            }),
            v.description('The directory layout the source uses to store debug files.'),
          ),
          filters: v.optional(
            v.pipe(
              v.partial(
                v.strictObject({
                  filetypes: v.pipe(
                    v.array(
                      v.picklist([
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
                    ),
                    v.description(
                      'The file types requested from the source. Empty means all file types.',
                    ),
                  ),
                  path_patterns: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                    ),
                  ),
                  requires_checksum: v.pipe(
                    v.boolean(),
                    v.description('Whether requests to the source must include a debug checksum.'),
                  ),
                }),
              ),
              v.description('Restrictions on which debug files are requested from the source.'),
            ),
          ),
          is_public: v.optional(
            v.pipe(v.boolean(), v.description('Whether the source is a public symbol server.')),
          ),
          has_index: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether the source provides an index of its debug files to Symbolicator.',
              ),
            ),
          ),
          platforms: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'The platforms an organization needs access to before the source is used.',
              ),
            ),
          ),
        }),
        v.strictObject({
          type: v.pipe(v.literal('azure'), v.description('The source type, always `azure`.')),
          account: v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z0-9]{3,24}$/)),
            v.description('The name of the Azure storage account.'),
          ),
          container: v.pipe(v.string(), v.description('The name of the Azure blob container.')),
          tenant_id: v.pipe(v.string(), v.description('The Microsoft Entra tenant ID.')),
          client_id: v.pipe(
            v.string(),
            v.description('The Microsoft Entra application (client) ID.'),
          ),
          client_secret: v.pipe(
            v.partial(
              v.object({
                'hidden-secret': v.pipe(
                  v.literal(true),
                  v.description('Always `true`. Marks a stored secret whose value is hidden.'),
                ),
              }),
            ),
            v.description('A secret that is set. Its value is never returned.'),
          ),
          prefix: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The path prefix under which debug files are stored in the bucket or container.',
              ),
            ),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The ID of the source.'),
          ),
          name: v.optional(
            v.pipe(v.string(), v.description('The human-readable name of the source.')),
          ),
          layout: v.pipe(
            v.strictObject({
              type: v.pipe(
                v.picklist([
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ]),
                v.description('The directory layout, for example `native` or `symstore`.'),
              ),
              casing: v.optional(
                v.pipe(
                  v.picklist(['lowercase', 'uppercase', 'default']),
                  v.description('The casing applied to file paths on the source.'),
                ),
              ),
            }),
            v.description('The directory layout the source uses to store debug files.'),
          ),
          filters: v.optional(
            v.pipe(
              v.partial(
                v.strictObject({
                  filetypes: v.pipe(
                    v.array(
                      v.picklist([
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
                    ),
                    v.description(
                      'The file types requested from the source. Empty means all file types.',
                    ),
                  ),
                  path_patterns: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                    ),
                  ),
                  requires_checksum: v.pipe(
                    v.boolean(),
                    v.description('Whether requests to the source must include a debug checksum.'),
                  ),
                }),
              ),
              v.description('Restrictions on which debug files are requested from the source.'),
            ),
          ),
          is_public: v.optional(
            v.pipe(v.boolean(), v.description('Whether the source is a public symbol server.')),
          ),
          has_index: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether the source provides an index of its debug files to Symbolicator.',
              ),
            ),
          ),
          platforms: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'The platforms an organization needs access to before the source is used.',
              ),
            ),
          ),
        }),
        v.strictObject({
          type: v.pipe(
            v.literal('appStoreConnect'),
            v.description('The source type, always `appStoreConnect`.'),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The ID of the source.'),
          ),
          name: v.pipe(v.string(), v.description('The human-readable name of the source.')),
          appconnectIssuer: v.pipe(
            v.pipe(v.string(), v.codePoints(36)),
            v.description('The issuer ID of the App Store Connect API key.'),
          ),
          appconnectKey: v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(20)),
            v.description('The key ID of the App Store Connect API key.'),
          ),
          appconnectPrivateKey: v.pipe(
            v.string(),
            v.description('The private key of the App Store Connect API key.'),
          ),
          appName: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description('The name of the app in App Store Connect.'),
          ),
          appId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The ID of the app in App Store Connect.'),
          ),
          bundleId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The bundle ID of the app.'),
          ),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSources: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        type: v.pipe(
          v.picklist(['http', 'gcs', 's3', 'azure']),
          v.description(
            'The type of the source.\n\n* `http` - SymbolServer (HTTP)\n* `gcs` - Google Cloud Storage\n* `s3` - Amazon S3\n* `azure` - Azure Blob Storage',
          ),
        ),
        name: v.pipe(v.string(), v.description('The human-readable name of the source.')),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The internal ID of the source. Must be distinct from all other source IDs and cannot start with '`sentry:`'. If this is not provided, a new UUID will be generated.",
            ),
          ),
        ),
        layout: v.optional(
          v.pipe(
            v.object({
              type: v.pipe(
                v.picklist([
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ]),
                v.description(
                  "The source's layout type.\n\n* `native`\n* `symstore`\n* `symstore_index2`\n* `ssqp`\n* `unified`\n* `debuginfod`\n* `slashsymbols`\n* `nnsymstore`",
                ),
              ),
              casing: v.pipe(
                v.picklist(['lowercase', 'uppercase', 'default']),
                v.description(
                  "The source's casing rules.\n\n* `lowercase`\n* `uppercase`\n* `default`",
                ),
              ),
            }),
            v.description(
              'Layout settings for the source. This is required for HTTP, GCS, and S3 sources.\n\n**`type`** ***(string)*** - The layout of the folder structure. The options are:\n- `native` - Platform-Specific (SymStore / GDB / LLVM)\n- `symstore` - Microsoft SymStore\n- `symstore_index2` - Microsoft SymStore (with index2.txt)\n- `ssqp` - Microsoft SSQP\n- `unified` - Unified Symbol Server Layout\n- `debuginfod` - debuginfod\n- `nnsymstore` - Nintendo Symbol Store\n\n**`casing`** ***(string)*** - The layout of the folder structure. The options are:\n- `default` - Default (mixed case)\n- `uppercase` - Uppercase\n- `lowercase` - Lowercase\n\n```json\n{\n    "layout": {\n        "type": "native"\n        "casing": "default"\n    }\n}\n```',
            ),
          ),
        ),
        filters: v.optional(
          v.pipe(
            v.partial(
              v.object({
                filetypes: v.pipe(
                  v.array(
                    v.pipe(
                      v.picklist([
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
                      v.description(
                        '* `pe`\n* `pdb`\n* `portablepdb`\n* `mach_debug`\n* `mach_code`\n* `elf_debug`\n* `elf_code`\n* `wasm_debug`\n* `wasm_code`\n* `breakpad`\n* `sourcebundle`\n* `uuidmap`\n* `bcsymbolmap`\n* `il2cpp`\n* `proguard`\n* `dartsymbolmap`',
                      ),
                    ),
                  ),
                  v.description('The file types enabled for the source.'),
                ),
                path_patterns: v.pipe(
                  v.array(v.string()),
                  v.description('The debug and code file paths enabled for the source.'),
                ),
                requires_checksum: v.pipe(
                  v.boolean(),
                  v.description('Whether the source requires debug checksums.'),
                ),
              }),
            ),
            v.description(
              'Filter settings for the source. This is optional for all sources.\n\n**`filetypes`** ***(list)*** - A list of file types that can be found on this source. If this is left empty, all file types will be enabled. The options are:\n- `pe` - Windows executable files\n- `pdb` - Windows debug files\n- `portablepdb` - .NET portable debug files\n- `mach_code` - MacOS executable files\n- `mach_debug` - MacOS debug files\n- `elf_code` - ELF executable files\n- `elf_debug` - ELF debug files\n- `wasm_code` - WASM executable files\n- `wasm_debug` - WASM debug files\n- `breakpad` - Breakpad symbol files\n- `sourcebundle` - Source code bundles\n- `uuidmap` - Apple UUID mapping files\n- `bcsymbolmap` - Apple bitcode symbol maps\n- `il2cpp` - Unity IL2CPP mapping files\n- `proguard` - ProGuard mapping files\n\n**`path_patterns`** ***(list)*** - A list of glob patterns to check against the debug and code file paths of debug files. Only files that match one of these patterns will be requested from the source. If this is left empty, no path-based filtering takes place.\n\n**`requires_checksum`** ***(boolean)*** - Whether this source requires a debug checksum to be sent with each request. Defaults to `false`.\n\n```json\n{\n    "filters": {\n        "filetypes": ["pe", "pdb", "portablepdb"],\n        "path_patterns": ["*ffmpeg*"]\n    }\n}\n```',
            ),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description("The source's URL. Optional for HTTP sources, invalid for all others."),
          ),
        ),
        username: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The user name for accessing the source. Optional for HTTP sources, invalid for all others.',
            ),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The password for accessing the source. Optional for HTTP sources, invalid for all others.',
            ),
          ),
        ),
        bucket: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources.',
            ),
          ),
        ),
        region: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              "The source's [S3 region](https://docs.aws.amazon.com/general/latest/gr/s3.html). Required for S3 sources, invalid for all others.\n\n* `us-east-2` - US East (Ohio)\n* `us-east-1` - US East (N. Virginia)\n* `us-west-1` - US West (N. California)\n* `us-west-2` - US West (Oregon)\n* `ap-east-1` - Asia Pacific (Hong Kong)\n* `ap-south-1` - Asia Pacific (Mumbai)\n* `ap-northeast-2` - Asia Pacific (Seoul)\n* `ap-southeast-1` - Asia Pacific (Singapore)\n* `ap-southeast-2` - Asia Pacific (Sydney)\n* `ap-northeast-1` - Asia Pacific (Tokyo)\n* `ca-central-1` - Canada (Central)\n* `cn-north-1` - China (Beijing)\n* `cn-northwest-1` - China (Ningxia)\n* `eu-central-1` - EU (Frankfurt)\n* `eu-west-1` - EU (Ireland)\n* `eu-west-2` - EU (London)\n* `eu-west-3` - EU (Paris)\n* `eu-north-1` - EU (Stockholm)\n* `sa-east-1` - South America (São Paulo)\n* `us-gov-east-1` - AWS GovCloud (US-East)\n* `us-gov-west-1` - AWS GovCloud (US)",
            ),
          ),
        ),
        access_key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The [AWS Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
            ),
          ),
        ),
        secret_key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The [AWS Secret Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
            ),
          ),
        ),
        prefix: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The GCS, Azure or [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS, Azure and S3 sources, invalid for HTTP.',
            ),
          ),
        ),
        client_email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The GCS email address for authentication. Required for GCS sources, invalid for all others.',
            ),
          ),
        ),
        private_key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others.',
            ),
          ),
        ),
        account: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Azure storage account name. Required for Azure sources, invalid for all others.',
            ),
          ),
        ),
        container: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Azure blob container name. Required for Azure sources, invalid for all others.',
            ),
          ),
        ),
        tenant_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Microsoft Entra tenant ID. Required for Azure sources, invalid for all others.',
            ),
          ),
        ),
        client_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Microsoft Entra application (client) ID. Required for Azure sources, invalid for all others.',
            ),
          ),
        ),
        client_secret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Microsoft Entra client secret. Required for Azure sources, invalid for all others.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.union([
        v.strictObject({
          type: v.pipe(v.literal('http'), v.description('The source type, always `http`.')),
          url: v.pipe(v.string(), v.description('The base URL of the symbol server.')),
          username: v.optional(
            v.pipe(
              v.string(),
              v.description('The user name for HTTP basic authentication with the symbol server.'),
            ),
          ),
          password: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  'hidden-secret': v.pipe(
                    v.literal(true),
                    v.description('Always `true`. Marks a stored secret whose value is hidden.'),
                  ),
                }),
              ),
              v.description('A secret that is set. Its value is never returned.'),
            ),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The ID of the source.'),
          ),
          name: v.optional(
            v.pipe(v.string(), v.description('The human-readable name of the source.')),
          ),
          layout: v.pipe(
            v.strictObject({
              type: v.pipe(
                v.picklist([
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ]),
                v.description('The directory layout, for example `native` or `symstore`.'),
              ),
              casing: v.optional(
                v.pipe(
                  v.picklist(['lowercase', 'uppercase', 'default']),
                  v.description('The casing applied to file paths on the source.'),
                ),
              ),
            }),
            v.description('The directory layout the source uses to store debug files.'),
          ),
          filters: v.optional(
            v.pipe(
              v.partial(
                v.strictObject({
                  filetypes: v.pipe(
                    v.array(
                      v.picklist([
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
                    ),
                    v.description(
                      'The file types requested from the source. Empty means all file types.',
                    ),
                  ),
                  path_patterns: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                    ),
                  ),
                  requires_checksum: v.pipe(
                    v.boolean(),
                    v.description('Whether requests to the source must include a debug checksum.'),
                  ),
                }),
              ),
              v.description('Restrictions on which debug files are requested from the source.'),
            ),
          ),
          is_public: v.optional(
            v.pipe(v.boolean(), v.description('Whether the source is a public symbol server.')),
          ),
          has_index: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether the source provides an index of its debug files to Symbolicator.',
              ),
            ),
          ),
          platforms: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'The platforms an organization needs access to before the source is used.',
              ),
            ),
          ),
        }),
        v.strictObject({
          type: v.pipe(v.literal('s3'), v.description('The source type, always `s3`.')),
          bucket: v.pipe(v.string(), v.description('The name of the S3 bucket.')),
          region: v.pipe(v.string(), v.description('The AWS region of the S3 bucket.')),
          access_key: v.pipe(v.string(), v.description('The AWS access key ID.')),
          secret_key: v.pipe(
            v.partial(
              v.object({
                'hidden-secret': v.pipe(
                  v.literal(true),
                  v.description('Always `true`. Marks a stored secret whose value is hidden.'),
                ),
              }),
            ),
            v.description('A secret that is set. Its value is never returned.'),
          ),
          prefix: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The path prefix under which debug files are stored in the bucket or container.',
              ),
            ),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The ID of the source.'),
          ),
          name: v.optional(
            v.pipe(v.string(), v.description('The human-readable name of the source.')),
          ),
          layout: v.pipe(
            v.strictObject({
              type: v.pipe(
                v.picklist([
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ]),
                v.description('The directory layout, for example `native` or `symstore`.'),
              ),
              casing: v.optional(
                v.pipe(
                  v.picklist(['lowercase', 'uppercase', 'default']),
                  v.description('The casing applied to file paths on the source.'),
                ),
              ),
            }),
            v.description('The directory layout the source uses to store debug files.'),
          ),
          filters: v.optional(
            v.pipe(
              v.partial(
                v.strictObject({
                  filetypes: v.pipe(
                    v.array(
                      v.picklist([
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
                    ),
                    v.description(
                      'The file types requested from the source. Empty means all file types.',
                    ),
                  ),
                  path_patterns: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                    ),
                  ),
                  requires_checksum: v.pipe(
                    v.boolean(),
                    v.description('Whether requests to the source must include a debug checksum.'),
                  ),
                }),
              ),
              v.description('Restrictions on which debug files are requested from the source.'),
            ),
          ),
          is_public: v.optional(
            v.pipe(v.boolean(), v.description('Whether the source is a public symbol server.')),
          ),
          has_index: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether the source provides an index of its debug files to Symbolicator.',
              ),
            ),
          ),
          platforms: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'The platforms an organization needs access to before the source is used.',
              ),
            ),
          ),
        }),
        v.strictObject({
          type: v.pipe(v.literal('gcs'), v.description('The source type, always `gcs`.')),
          bucket: v.pipe(v.string(), v.description('The name of the Google Cloud Storage bucket.')),
          client_email: v.pipe(
            v.string(),
            v.description('The email address of the service account used for authentication.'),
          ),
          private_key: v.pipe(
            v.partial(
              v.object({
                'hidden-secret': v.pipe(
                  v.literal(true),
                  v.description('Always `true`. Marks a stored secret whose value is hidden.'),
                ),
              }),
            ),
            v.description('A secret that is set. Its value is never returned.'),
          ),
          prefix: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The path prefix under which debug files are stored in the bucket or container.',
              ),
            ),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The ID of the source.'),
          ),
          name: v.optional(
            v.pipe(v.string(), v.description('The human-readable name of the source.')),
          ),
          layout: v.pipe(
            v.strictObject({
              type: v.pipe(
                v.picklist([
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ]),
                v.description('The directory layout, for example `native` or `symstore`.'),
              ),
              casing: v.optional(
                v.pipe(
                  v.picklist(['lowercase', 'uppercase', 'default']),
                  v.description('The casing applied to file paths on the source.'),
                ),
              ),
            }),
            v.description('The directory layout the source uses to store debug files.'),
          ),
          filters: v.optional(
            v.pipe(
              v.partial(
                v.strictObject({
                  filetypes: v.pipe(
                    v.array(
                      v.picklist([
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
                    ),
                    v.description(
                      'The file types requested from the source. Empty means all file types.',
                    ),
                  ),
                  path_patterns: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                    ),
                  ),
                  requires_checksum: v.pipe(
                    v.boolean(),
                    v.description('Whether requests to the source must include a debug checksum.'),
                  ),
                }),
              ),
              v.description('Restrictions on which debug files are requested from the source.'),
            ),
          ),
          is_public: v.optional(
            v.pipe(v.boolean(), v.description('Whether the source is a public symbol server.')),
          ),
          has_index: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether the source provides an index of its debug files to Symbolicator.',
              ),
            ),
          ),
          platforms: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'The platforms an organization needs access to before the source is used.',
              ),
            ),
          ),
        }),
        v.strictObject({
          type: v.pipe(v.literal('azure'), v.description('The source type, always `azure`.')),
          account: v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z0-9]{3,24}$/)),
            v.description('The name of the Azure storage account.'),
          ),
          container: v.pipe(v.string(), v.description('The name of the Azure blob container.')),
          tenant_id: v.pipe(v.string(), v.description('The Microsoft Entra tenant ID.')),
          client_id: v.pipe(
            v.string(),
            v.description('The Microsoft Entra application (client) ID.'),
          ),
          client_secret: v.pipe(
            v.partial(
              v.object({
                'hidden-secret': v.pipe(
                  v.literal(true),
                  v.description('Always `true`. Marks a stored secret whose value is hidden.'),
                ),
              }),
            ),
            v.description('A secret that is set. Its value is never returned.'),
          ),
          prefix: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The path prefix under which debug files are stored in the bucket or container.',
              ),
            ),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The ID of the source.'),
          ),
          name: v.optional(
            v.pipe(v.string(), v.description('The human-readable name of the source.')),
          ),
          layout: v.pipe(
            v.strictObject({
              type: v.pipe(
                v.picklist([
                  'native',
                  'symstore',
                  'symstore_index2',
                  'ssqp',
                  'unified',
                  'debuginfod',
                  'slashsymbols',
                  'nnsymstore',
                ]),
                v.description('The directory layout, for example `native` or `symstore`.'),
              ),
              casing: v.optional(
                v.pipe(
                  v.picklist(['lowercase', 'uppercase', 'default']),
                  v.description('The casing applied to file paths on the source.'),
                ),
              ),
            }),
            v.description('The directory layout the source uses to store debug files.'),
          ),
          filters: v.optional(
            v.pipe(
              v.partial(
                v.strictObject({
                  filetypes: v.pipe(
                    v.array(
                      v.picklist([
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
                    ),
                    v.description(
                      'The file types requested from the source. Empty means all file types.',
                    ),
                  ),
                  path_patterns: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                    ),
                  ),
                  requires_checksum: v.pipe(
                    v.boolean(),
                    v.description('Whether requests to the source must include a debug checksum.'),
                  ),
                }),
              ),
              v.description('Restrictions on which debug files are requested from the source.'),
            ),
          ),
          is_public: v.optional(
            v.pipe(v.boolean(), v.description('Whether the source is a public symbol server.')),
          ),
          has_index: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether the source provides an index of its debug files to Symbolicator.',
              ),
            ),
          ),
          platforms: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'The platforms an organization needs access to before the source is used.',
              ),
            ),
          ),
        }),
        v.strictObject({
          type: v.pipe(
            v.literal('appStoreConnect'),
            v.description('The source type, always `appStoreConnect`.'),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The ID of the source.'),
          ),
          name: v.pipe(v.string(), v.description('The human-readable name of the source.')),
          appconnectIssuer: v.pipe(
            v.pipe(v.string(), v.codePoints(36)),
            v.description('The issuer ID of the App Store Connect API key.'),
          ),
          appconnectKey: v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(20)),
            v.description('The key ID of the App Store Connect API key.'),
          ),
          appconnectPrivateKey: v.pipe(
            v.string(),
            v.description('The private key of the App Store Connect API key.'),
          ),
          appName: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
            v.description('The name of the app in App Store Connect.'),
          ),
          appId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The ID of the app in App Store Connect.'),
          ),
          bundleId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The bundle ID of the app.'),
          ),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSources: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugTeams: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(
      v.array(
        v.object({
          id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('Team ID')),
          slug: v.pipe(
            v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
            v.description('Team slug, unique within the organization'),
          ),
          name: v.pipe(v.string(), v.description('Display name of the team')),
          dateCreated: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('When the team was created (ISO 8601)'),
          ),
          isMember: v.pipe(
            v.boolean(),
            v.description('Whether the requesting user is a member of the team'),
          ),
          teamRole: v.pipe(
            v.nullable(v.string()),
            v.description("The requesting user's role in the team"),
          ),
          flags: v.pipe(
            v.record(v.string(), v.boolean()),
            v.description(
              'Team flags. idp:provisioned is true when the team is managed by an identity provider through SCIM',
            ),
          ),
          access: v.pipe(
            v.array(v.string()),
            v.description(
              'Scopes the requesting user has on the team through their team role. Empty if the user has no access',
            ),
          ),
          hasAccess: v.pipe(
            v.boolean(),
            v.description(
              'Whether the requesting user can access the team, as a member, through open membership or through an organization role with access to all teams',
            ),
          ),
          isPending: v.pipe(
            v.boolean(),
            v.description('Whether the requesting user has a pending request to join the team'),
          ),
          memberCount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of members in the team'),
          ),
          avatar: v.pipe(
            v.partial(
              v.object({
                avatarType: v.pipe(
                  v.picklist(['letter_avatar', 'upload', 'gravatar']),
                  v.description('Avatar type'),
                ),
                avatarUuid: v.pipe(
                  v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                  v.description('ID of the uploaded avatar image, or null'),
                ),
                avatarUrl: v.pipe(
                  v.nullable(v.string()),
                  v.description('URL of the avatar image, or null if none is set'),
                ),
              }),
            ),
            v.description('Team avatar'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlug: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        team_id_or_slug: v.string(),
      }),
    )
    .output(
      v.object({
        stats: v.optional(
          v.pipe(
            v.union([
              v.array(v.array(v.pipe(v.number(), v.integer()))),
              v.record(v.string(), v.pipe(v.number(), v.integer())),
            ]),
            v.description(
              'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
            ),
          ),
        ),
        transactionStats: v.optional(
          v.pipe(
            v.array(v.array(v.pipe(v.number(), v.integer()))),
            v.description(
              'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
            ),
          ),
        ),
        sessionStats: v.optional(
          v.pipe(
            v.object({
              currentCrashFreeRate: v.pipe(
                v.nullable(v.number()),
                v.description(
                  "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                ),
              ),
              previousCrashFreeRate: v.pipe(
                v.nullable(v.number()),
                v.description(
                  "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                ),
              ),
              hasHealthData: v.pipe(
                v.boolean(),
                v.description('Whether the project has release health (session) data'),
              ),
            }),
            v.description(
              'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
            ),
          ),
        ),
        id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('ID of the project')),
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
          v.description('Slug of the project'),
        ),
        name: v.pipe(v.string(), v.description('Name of the project')),
        platform: v.pipe(v.nullable(v.string()), v.description('Platform of the project')),
        dateCreated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the project was created (ISO 8601)'),
        ),
        isBookmarked: v.pipe(
          v.boolean(),
          v.description('Whether the requesting user bookmarked the project'),
        ),
        isMember: v.pipe(
          v.boolean(),
          v.description(
            'Whether the requesting user is a member of a team with access to the project',
          ),
        ),
        features: v.pipe(v.array(v.string()), v.description('Features enabled for the project')),
        firstEvent: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the project received its first event (ISO 8601)'),
        ),
        firstTransactionEvent: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent transactions'),
        ),
        access: v.pipe(
          v.array(v.string()),
          v.description(
            'Scopes the requesting user has on the project through team membership and organization role',
          ),
        ),
        hasAccess: v.pipe(
          v.boolean(),
          v.description('Whether the requesting user has access to the project'),
        ),
        hasFeedbacks: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent user feedback'),
        ),
        hasFlags: v.pipe(v.boolean(), v.description('Whether the project has sent feature flags')),
        hasMinifiedStackTrace: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent an event with a minified stack trace'),
        ),
        hasMonitors: v.pipe(v.boolean(), v.description('Whether the project has cron monitors')),
        hasNewFeedbacks: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent user feedback from the user feedback widget'),
        ),
        hasProfiles: v.pipe(v.boolean(), v.description('Whether the project has sent profiles')),
        hasReplays: v.pipe(v.boolean(), v.description('Whether the project has sent replays')),
        hasSessions: v.pipe(v.boolean(), v.description('Whether the project has sent sessions')),
        hasInsightsHttp: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent HTTP request spans used by Insights'),
        ),
        hasInsightsDb: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent database spans used by Insights'),
        ),
        hasInsightsAssets: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent asset spans used by Insights'),
        ),
        hasInsightsAppStart: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent app start spans used by Insights'),
        ),
        hasInsightsScreenLoad: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent screen load spans used by Insights'),
        ),
        hasInsightsVitals: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent web vitals spans used by Insights'),
        ),
        hasInsightsCaches: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent cache spans used by Insights'),
        ),
        hasInsightsQueues: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent queue spans used by Insights'),
        ),
        hasInsightsAgentMonitoring: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent AI agent spans used by Insights'),
        ),
        hasInsightsMCP: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent MCP spans used by Insights'),
        ),
        hasLogs: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent logs. Always true outside sentry.io'),
        ),
        hasTraceMetrics: v.pipe(
          v.boolean(),
          v.description(
            'Whether the project has sent trace metrics. Always true outside sentry.io',
          ),
        ),
        isInternal: v.pipe(
          v.boolean(),
          v.description("Whether this is the Sentry install's own internal project"),
        ),
        isPublic: v.pipe(v.boolean(), v.description('Whether the project is public')),
        avatar: v.pipe(
          v.partial(
            v.object({
              avatarType: v.pipe(
                v.picklist(['letter_avatar', 'upload', 'gravatar']),
                v.description('Avatar type'),
              ),
              avatarUuid: v.pipe(
                v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                v.description('ID of the uploaded avatar image, or null'),
              ),
              avatarUrl: v.pipe(
                v.nullable(v.string()),
                v.description('URL of the avatar image, or null if none is set'),
              ),
            }),
          ),
          v.description('Avatar of the project. Always a letter avatar'),
        ),
        color: v.pipe(
          v.string(),
          v.description(
            'Hex color code for the project, derived from its slug unless set explicitly',
          ),
        ),
        status: v.pipe(
          v.string(),
          v.description('Status of the project: active, deleted, or unknown'),
        ),
        team: v.optional(
          v.pipe(
            v.object({
              id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('ID of the team')),
              name: v.pipe(v.string(), v.description('Name of the team')),
              slug: v.pipe(
                v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                v.description('Slug of the team'),
              ),
            }),
            v.description('First team with access to the project; use teams instead'),
          ),
        ),
        teams: v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('ID of the team')),
              name: v.pipe(v.string(), v.description('Name of the team')),
              slug: v.pipe(
                v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                v.description('Slug of the team'),
              ),
            }),
          ),
          v.description('Teams with access to the project'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlug: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        team_id_or_slug: v.string(),
      }),
    )
    .output(
      v.object({
        stats: v.optional(
          v.pipe(
            v.union([
              v.array(v.array(v.pipe(v.number(), v.integer()))),
              v.record(v.string(), v.pipe(v.number(), v.integer())),
            ]),
            v.description(
              'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
            ),
          ),
        ),
        transactionStats: v.optional(
          v.pipe(
            v.array(v.array(v.pipe(v.number(), v.integer()))),
            v.description(
              'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
            ),
          ),
        ),
        sessionStats: v.optional(
          v.pipe(
            v.object({
              currentCrashFreeRate: v.pipe(
                v.nullable(v.number()),
                v.description(
                  "Crash-free rate in the current period, as a percentage. Null when there's no session data",
                ),
              ),
              previousCrashFreeRate: v.pipe(
                v.nullable(v.number()),
                v.description(
                  "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
                ),
              ),
              hasHealthData: v.pipe(
                v.boolean(),
                v.description('Whether the project has release health (session) data'),
              ),
            }),
            v.description(
              'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
            ),
          ),
        ),
        id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('ID of the project')),
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
          v.description('Slug of the project'),
        ),
        name: v.pipe(v.string(), v.description('Name of the project')),
        platform: v.pipe(v.nullable(v.string()), v.description('Platform of the project')),
        dateCreated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the project was created (ISO 8601)'),
        ),
        isBookmarked: v.pipe(
          v.boolean(),
          v.description('Whether the requesting user bookmarked the project'),
        ),
        isMember: v.pipe(
          v.boolean(),
          v.description(
            'Whether the requesting user is a member of a team with access to the project',
          ),
        ),
        features: v.pipe(v.array(v.string()), v.description('Features enabled for the project')),
        firstEvent: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.description('When the project received its first event (ISO 8601)'),
        ),
        firstTransactionEvent: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent transactions'),
        ),
        access: v.pipe(
          v.array(v.string()),
          v.description(
            'Scopes the requesting user has on the project through team membership and organization role',
          ),
        ),
        hasAccess: v.pipe(
          v.boolean(),
          v.description('Whether the requesting user has access to the project'),
        ),
        hasFeedbacks: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent user feedback'),
        ),
        hasFlags: v.pipe(v.boolean(), v.description('Whether the project has sent feature flags')),
        hasMinifiedStackTrace: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent an event with a minified stack trace'),
        ),
        hasMonitors: v.pipe(v.boolean(), v.description('Whether the project has cron monitors')),
        hasNewFeedbacks: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent user feedback from the user feedback widget'),
        ),
        hasProfiles: v.pipe(v.boolean(), v.description('Whether the project has sent profiles')),
        hasReplays: v.pipe(v.boolean(), v.description('Whether the project has sent replays')),
        hasSessions: v.pipe(v.boolean(), v.description('Whether the project has sent sessions')),
        hasInsightsHttp: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent HTTP request spans used by Insights'),
        ),
        hasInsightsDb: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent database spans used by Insights'),
        ),
        hasInsightsAssets: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent asset spans used by Insights'),
        ),
        hasInsightsAppStart: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent app start spans used by Insights'),
        ),
        hasInsightsScreenLoad: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent screen load spans used by Insights'),
        ),
        hasInsightsVitals: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent web vitals spans used by Insights'),
        ),
        hasInsightsCaches: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent cache spans used by Insights'),
        ),
        hasInsightsQueues: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent queue spans used by Insights'),
        ),
        hasInsightsAgentMonitoring: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent AI agent spans used by Insights'),
        ),
        hasInsightsMCP: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent MCP spans used by Insights'),
        ),
        hasLogs: v.pipe(
          v.boolean(),
          v.description('Whether the project has sent logs. Always true outside sentry.io'),
        ),
        hasTraceMetrics: v.pipe(
          v.boolean(),
          v.description(
            'Whether the project has sent trace metrics. Always true outside sentry.io',
          ),
        ),
        isInternal: v.pipe(
          v.boolean(),
          v.description("Whether this is the Sentry install's own internal project"),
        ),
        isPublic: v.pipe(v.boolean(), v.description('Whether the project is public')),
        avatar: v.pipe(
          v.partial(
            v.object({
              avatarType: v.pipe(
                v.picklist(['letter_avatar', 'upload', 'gravatar']),
                v.description('Avatar type'),
              ),
              avatarUuid: v.pipe(
                v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                v.description('ID of the uploaded avatar image, or null'),
              ),
              avatarUrl: v.pipe(
                v.nullable(v.string()),
                v.description('URL of the avatar image, or null if none is set'),
              ),
            }),
          ),
          v.description('Avatar of the project. Always a letter avatar'),
        ),
        color: v.pipe(
          v.string(),
          v.description(
            'Hex color code for the project, derived from its slug unless set explicitly',
          ),
        ),
        status: v.pipe(
          v.string(),
          v.description('Status of the project: active, deleted, or unknown'),
        ),
        team: v.optional(
          v.pipe(
            v.object({
              id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('ID of the team')),
              name: v.pipe(v.string(), v.description('Name of the team')),
              slug: v.pipe(
                v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                v.description('Slug of the team'),
              ),
            }),
            v.description('First team with access to the project; use teams instead'),
          ),
        ),
        teams: v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('ID of the team')),
              name: v.pipe(v.string(), v.description('Name of the team')),
              slug: v.pipe(
                v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                v.description('Slug of the team'),
              ),
            }),
          ),
          v.description('Teams with access to the project'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugTraceItemsItemId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        item_id: v.string(),
        trace_id: v.string(),
        item_type: v.picklist([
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
        routing_hint: v.optional(v.string()),
        timestamp: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        statsPeriod: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.description('The ID of the item. For a span, this is the 16-character span ID'),
        ),
        timestamp: v.pipe(
          v.string(),
          v.description('When the item happened, as an RFC 3339 UTC timestamp ending in `Z`'),
        ),
        attributes: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description(
                  'The public name of the attribute, such as `severity`. A custom number or boolean attribute is named `tags[<name>,number]` or `tags[<name>,boolean]`',
                ),
              ),
              rawName: v.optional(
                v.pipe(v.string(), v.description('The name the attribute is stored under')),
              ),
              type: v.pipe(
                v.union([v.picklist(['str', 'int', 'float', 'bool']), v.literal('array')]),
                v.description(
                  'The type of the attribute value: `str`, `int`, `float`, `bool` or `array`',
                ),
              ),
              value: v.pipe(
                v.union([
                  v.number(),
                  v.boolean(),
                  v.string(),
                  v.array(v.union([v.number(), v.boolean(), v.string()])),
                ]),
                v.description(
                  'The attribute value. An `int` value is a string, so 64-bit integers keep their precision. An `array` value is a list of values of one type',
                ),
              ),
            }),
          ),
          v.description('The attributes of the item, sorted by type and then by name'),
        ),
        meta: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.union([v.nullable(v.any()), v.array(v.any()), v.string(), v.number(), v.boolean()]),
              v.description('Any JSON value'),
            ),
          ),
          v.description(
            'Processing metadata, keyed by attribute name, for attributes that were changed during ingestion, such as a value that was trimmed for length',
          ),
        ),
        links: v.pipe(
          v.nullable(
            v.array(
              v.object({
                itemId: v.pipe(v.string(), v.description('The ID of the linked span')),
                traceId: v.pipe(
                  v.string(),
                  v.description('The ID of the trace the linked span belongs to'),
                ),
                sampled: v.optional(
                  v.pipe(v.boolean(), v.description('Whether the linked span was sampled')),
                ),
                attributes: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        name: v.pipe(
                          v.string(),
                          v.description(
                            'The name of the link attribute, such as `sentry.link.type`',
                          ),
                        ),
                        value: v.pipe(
                          v.union([
                            v.string(),
                            v.pipe(v.number(), v.integer()),
                            v.number(),
                            v.boolean(),
                          ]),
                          v.description('The link attribute value'),
                        ),
                        type: v.pipe(
                          v.picklist(['str', 'int', 'float', 'bool']),
                          v.description('The type of the link attribute value'),
                        ),
                      }),
                    ),
                    v.description(
                      "The attributes of the link. Attributes with values that aren't a string, number or boolean are left out",
                    ),
                  ),
                ),
              }),
            ),
          ),
          v.description('The span links of the item, or null if it has none'),
        ),
        event: v.optional(
          v.pipe(
            v.partial(
              v.object({
                contexts: v.pipe(
                  v.union([
                    v.nullable(v.any()),
                    v.array(v.any()),
                    v.string(),
                    v.number(),
                    v.boolean(),
                  ]),
                  v.description('The contexts of the event the item came from'),
                ),
                extra: v.pipe(
                  v.union([
                    v.nullable(v.any()),
                    v.array(v.any()),
                    v.string(),
                    v.number(),
                    v.boolean(),
                  ]),
                  v.description('The extra data of the event the item came from'),
                ),
                breadcrumbs: v.pipe(
                  v.union([
                    v.nullable(v.any()),
                    v.array(v.any()),
                    v.string(),
                    v.number(),
                    v.boolean(),
                  ]),
                  v.description(
                    'The breadcrumbs of the event the item came from. Breadcrumb timestamps are ISO 8601 strings',
                  ),
                ),
              }),
            ),
            v.description(
              'Fields of the event the item came from that are stored with it. Only present when at least one of them is',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedback: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(
      v.array(
        v.object({
          id: v.pipe(v.string(), v.description('ID of the feedback')),
          eventID: v.pipe(v.string(), v.description('ID of the event the feedback is attached to')),
          name: v.pipe(
            v.nullable(v.string()),
            v.description(
              "Name of the user who submitted the feedback. Falls back to the feedback's email address, then to the event user's name",
            ),
          ),
          email: v.pipe(
            v.nullable(v.string()),
            v.description(
              "Email address of the user who submitted the feedback. Falls back to the event user's email address",
            ),
          ),
          comments: v.pipe(v.string(), v.description('Comments the user submitted')),
          dateCreated: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When the feedback was submitted (ISO 8601)'),
          ),
          user: v.pipe(
            v.nullable(
              v.object({
                id: v.pipe(v.string(), v.description('ID of the user, as sent with the event')),
                username: v.pipe(
                  v.nullable(v.string()),
                  v.description('Username sent with the event'),
                ),
                email: v.pipe(
                  v.nullable(v.string()),
                  v.description('Email address sent with the event'),
                ),
                name: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Display name of the user: the name, email address or username sent with the event, whichever is set first',
                  ),
                ),
                ipAddress: v.pipe(
                  v.nullable(v.string()),
                  v.description('IP address sent with the event'),
                ),
                avatarUrl: v.pipe(
                  v.nullable(v.string()),
                  v.description("Gravatar URL for the user's email address"),
                ),
              }),
            ),
            v.description(
              "User recorded on the feedback's event. Null when the event isn't found or has no user",
            ),
          ),
          event: v.pipe(
            v.object({
              id: v.pipe(v.string(), v.description('ID of the event the feedback is attached to')),
              eventID: v.pipe(
                v.string(),
                v.description('ID of the event the feedback is attached to'),
              ),
            }),
            v.description('Event the feedback is attached to'),
          ),
          issue: v.pipe(
            v.nullable(
              v.object({
                isUnhandled: v.optional(
                  v.pipe(v.boolean(), v.description('Whether the issue includes unhandled events')),
                ),
                count: v.optional(
                  v.pipe(v.string(), v.description('Total number of events in the issue')),
                ),
                userCount: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of users affected by the issue'),
                  ),
                ),
                firstSeen: v.optional(
                  v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description('When the issue was first seen (ISO 8601)'),
                  ),
                ),
                lastSeen: v.optional(
                  v.pipe(
                    v.nullable(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                    ),
                    v.description('When the issue was last seen (ISO 8601)'),
                  ),
                ),
                derivedData: v.optional(
                  v.pipe(
                    v.object({
                      blocker: v.pipe(
                        v.string(),
                        v.description(
                          'Action that blocks progress on the issue: none, approve_root_cause, approve_plan, approve_code_changes or merge_pr',
                        ),
                      ),
                      progress: v.pipe(
                        v.string(),
                        v.description(
                          'How far the issue is toward resolution: identified, assigned, diagnosed, fix_proposed or fix_applied',
                        ),
                      ),
                      status: v.pipe(
                        v.string(),
                        v.description('Status of the issue from its action log: open or closed'),
                      ),
                      viewCount: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of times the issue was viewed'),
                      ),
                      hasOpenFixPr: v.pipe(
                        v.boolean(),
                        v.description('Whether an open pull request is linked to the issue'),
                      ),
                      isAssigned: v.pipe(
                        v.boolean(),
                        v.description('Whether the issue has an assignee'),
                      ),
                      hasRootCause: v.pipe(
                        v.boolean(),
                        v.description('Whether a root cause was found for the issue'),
                      ),
                      lastCompletedAutofixStep: v.pipe(
                        v.string(),
                        v.description(
                          'Furthest Autofix step completed: none, root_cause, solution, code_changes, pr_created or pr_iteration',
                        ),
                      ),
                      lastProgressedAt: v.pipe(
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        v.description("When the issue's progress last advanced (ISO 8601)"),
                      ),
                      impact: v.optional(
                        v.pipe(
                          v.nullable(
                            v.object({
                              score: v.pipe(
                                v.nullable(v.number()),
                                v.description(
                                  "Estimated per-occurrence impact on the end user's capability from 0 to 100",
                                ),
                              ),
                              level: v.pipe(
                                v.nullable(
                                  v.picklist([
                                    'super_low',
                                    'low',
                                    'moderate',
                                    'high',
                                    'super_high',
                                  ]),
                                ),
                                v.description('Impact level derived from the assessment score'),
                              ),
                              description: v.pipe(
                                v.string(),
                                v.description(
                                  'Human-readable description of the capability affected by the issue',
                                ),
                              ),
                              citations: v.pipe(
                                v.array(
                                  v.object({
                                    reference: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Stable identifier for the evidence supporting this claim',
                                      ),
                                    ),
                                    claim: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Concise explanation of what the cited evidence establishes',
                                      ),
                                    ),
                                    source: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The category of evidence cited, such as an event, trace, replay, or log',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Evidence-backed claims supporting the impact assessment',
                                ),
                              ),
                              sourceEventId: v.pipe(
                                v.string(),
                                v.description(
                                  'ID of the issue event used to generate the impact assessment',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            "The issue's impact assessment, or null when no assessment is available",
                          ),
                        ),
                      ),
                    }),
                    v.description(
                      'Additional data derived for the issue. Only included when requested with expand',
                    ),
                  ),
                ),
                id: v.pipe(
                  v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                  v.description('ID of the issue'),
                ),
                shareId: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "ID used in the issue's public share URL. Null when the issue isn't shared",
                  ),
                ),
                shortId: v.pipe(
                  v.nullable(v.string()),
                  v.description('Short ID of the issue, such as PROJECT-1A'),
                ),
                title: v.pipe(v.string(), v.description('Title of the issue')),
                culprit: v.pipe(
                  v.nullable(v.string()),
                  v.description('Function or module where the issue occurs'),
                ),
                permalink: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description('URL of the issue in Sentry'),
                ),
                logger: v.pipe(
                  v.nullable(v.string()),
                  v.description("Logger of the issue's events"),
                ),
                level: v.pipe(
                  v.picklist(['sample', 'debug', 'info', 'warning', 'error', 'fatal', 'unknown']),
                  v.description('Severity level of the issue'),
                ),
                status: v.pipe(
                  v.picklist([
                    'resolved',
                    'ignored',
                    'pending_deletion',
                    'pending_merge',
                    'reprocessing',
                    'unresolved',
                  ]),
                  v.description('Issue status'),
                ),
                statusDetails: v.pipe(
                  v.partial(
                    v.object({
                      ignoreCount: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description(
                          'Number of additional events after which the issue stops being ignored',
                        ),
                      ),
                      ignoreUntil: v.pipe(
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        v.description('When the issue stops being ignored (ISO 8601)'),
                      ),
                      ignoreUserCount: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description(
                          'Number of additional affected users after which the issue stops being ignored',
                        ),
                      ),
                      ignoreUserWindow: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description('Time window in minutes for ignoreUserCount'),
                      ),
                      ignoreWindow: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description('Time window in minutes for ignoreCount'),
                      ),
                      actor: v.pipe(
                        v.nullable(
                          v.object({
                            identities: v.optional(
                              v.pipe(
                                v.array(
                                  v.object({
                                    id: v.pipe(v.string(), v.description('SSO identity ID')),
                                    name: v.pipe(
                                      v.string(),
                                      v.description("User's identifier at the auth provider"),
                                    ),
                                    organization: v.pipe(
                                      v.object({
                                        slug: v.pipe(
                                          v.string(),
                                          v.description('Organization slug'),
                                        ),
                                        name: v.pipe(
                                          v.string(),
                                          v.description('Organization name'),
                                        ),
                                      }),
                                      v.description('Organization the auth provider belongs to'),
                                    ),
                                    provider: v.pipe(
                                      v.object({
                                        id: v.pipe(
                                          v.string(),
                                          v.description(
                                            'Auth provider key, such as google or saml2',
                                          ),
                                        ),
                                        name: v.pipe(
                                          v.string(),
                                          v.description('Display name of the auth provider'),
                                        ),
                                      }),
                                      v.description('Auth provider of the identity'),
                                    ),
                                    dateVerified: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                        ),
                                      ),
                                      v.description(
                                        'When the identity was last verified by signing in through the auth provider',
                                      ),
                                    ),
                                    dateSynced: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                        ),
                                      ),
                                      v.description(
                                        'When the identity was last synced from the auth provider',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                                ),
                              ),
                            ),
                            avatar: v.optional(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    avatarType: v.pipe(
                                      v.picklist(['letter_avatar', 'upload', 'gravatar']),
                                      v.description('Avatar type'),
                                    ),
                                    avatarUuid: v.pipe(
                                      v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                                      v.description('ID of the uploaded avatar image, or null'),
                                    ),
                                    avatarUrl: v.pipe(
                                      v.nullable(v.string()),
                                      v.description(
                                        'URL of the avatar image, or null if none is set',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('User avatar'),
                              ),
                            ),
                            authenticators: v.optional(
                              v.pipe(
                                v.array(
                                  v.object({
                                    id: v.pipe(v.string(), v.description('Authenticator ID')),
                                    type: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Authenticator type, such as totp, sms, u2f or recovery',
                                      ),
                                    ),
                                    name: v.pipe(
                                      v.string(),
                                      v.description('Display name of the authenticator type'),
                                    ),
                                    dateCreated: v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                        ),
                                      ),
                                      v.description('When the authenticator was added'),
                                    ),
                                    dateUsed: v.pipe(
                                      v.nullable(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                          ),
                                        ),
                                      ),
                                      v.description(
                                        'When the authenticator was last used, or null',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  'Two-factor authenticators of the user, without backup methods such as recovery codes',
                                ),
                              ),
                            ),
                            canReset2fa: v.optional(
                              v.pipe(
                                v.boolean(),
                                v.description(
                                  "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                                ),
                              ),
                            ),
                            id: v.pipe(
                              v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                              v.description('User ID'),
                            ),
                            name: v.pipe(
                              v.string(),
                              v.description(
                                "Display name: the user's name, or their email or username if no name is set",
                              ),
                            ),
                            username: v.pipe(v.string(), v.description('Username')),
                            email: v.pipe(v.string(), v.description('Primary email address')),
                            avatarUrl: v.pipe(
                              v.string(),
                              v.description('Gravatar URL for the primary email address'),
                            ),
                            isActive: v.pipe(
                              v.boolean(),
                              v.description('Whether the account is active'),
                            ),
                            isSuspended: v.pipe(
                              v.boolean(),
                              v.description(
                                "Whether the account is suspended. Suspended users can't sign in",
                              ),
                            ),
                            hasPasswordAuth: v.pipe(
                              v.boolean(),
                              v.description('Whether the user has a password set'),
                            ),
                            isManaged: v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether the account is managed, which stops the user from changing their username, password and similar details',
                              ),
                            ),
                            dateJoined: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description('When the account was created'),
                            ),
                            lastLogin: v.pipe(
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                              ),
                              v.description('When the user last signed in, or null'),
                            ),
                            has2fa: v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether the user has two-factor authentication enabled',
                              ),
                            ),
                            lastActive: v.pipe(
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                              ),
                              v.description('When the user was last active, or null'),
                            ),
                            isSuperuser: v.pipe(
                              v.boolean(),
                              v.description('Whether the user is a superuser'),
                            ),
                            isStaff: v.pipe(
                              v.boolean(),
                              v.description('Whether the user has staff status'),
                            ),
                            experiments: v.pipe(
                              v.record(v.string(), v.string()),
                              v.description('Deprecated. Always an empty object'),
                            ),
                            emails: v.pipe(
                              v.array(
                                v.object({
                                  id: v.pipe(v.string(), v.description('Email ID')),
                                  email: v.pipe(v.string(), v.description('Email address')),
                                  is_verified: v.pipe(
                                    v.boolean(),
                                    v.description('Whether the email address is verified'),
                                  ),
                                }),
                              ),
                              v.description(
                                'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                              ),
                            ),
                          }),
                        ),
                        v.description('User who ignored or resolved the issue'),
                      ),
                      inNextRelease: v.pipe(
                        v.boolean(),
                        v.description('Whether the issue is resolved in the next release'),
                      ),
                      inRelease: v.pipe(
                        v.string(),
                        v.description('Version of the release the issue is resolved in'),
                      ),
                      inCommit: v.pipe(
                        v.string(),
                        v.description('Commit the issue is resolved in'),
                      ),
                      pendingEvents: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of events still waiting to be reprocessed'),
                      ),
                      info: v.pipe(
                        v.nullable(
                          v.object({
                            dateCreated: v.pipe(
                              v.string(),
                              v.description('When reprocessing started (ISO 8601)'),
                            ),
                            syncCount: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Number of events in the issue when reprocessing started',
                              ),
                            ),
                            totalEvents: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Number of events to reprocess, at most the requested maximum',
                              ),
                            ),
                          }),
                        ),
                        v.description('Reprocessing progress details'),
                      ),
                    }),
                  ),
                  v.description(
                    "Details of the issue's status, such as when an ignore expires or which release resolves it",
                  ),
                ),
                substatus: v.pipe(
                  v.nullable(
                    v.picklist([
                      'archived_until_escalating',
                      'archived_until_condition_met',
                      'archived_forever',
                      'escalating',
                      'ongoing',
                      'regressed',
                      'new',
                    ]),
                  ),
                  v.description('Substatus of the issue, such as ongoing, regressed or escalating'),
                ),
                isPublic: v.pipe(
                  v.boolean(),
                  v.description('Whether the issue is shared publicly'),
                ),
                platform: v.pipe(
                  v.nullable(v.string()),
                  v.description("Platform of the issue's events"),
                ),
                priority: v.pipe(
                  v.nullable(v.picklist(['low', 'medium', 'high'])),
                  v.description('Priority of the issue: high, medium or low'),
                ),
                priorityLockedAt: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description(
                    'When the priority was last set manually, which stops automatic priority updates (ISO 8601)',
                  ),
                ),
                seerFixabilityScore: v.pipe(
                  v.nullable(v.number()),
                  v.description("Seer's score for how likely the issue is to be fixable"),
                ),
                seerAutofixLastTriggered: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description('When Seer Autofix was last triggered for the issue (ISO 8601)'),
                ),
                seerExplorerAutofixLastTriggered: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description(
                    'When the Seer explorer agent last completed an Autofix step for the issue (ISO 8601)',
                  ),
                ),
                project: v.pipe(
                  v.object({
                    id: v.pipe(
                      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                      v.description('ID of the project'),
                    ),
                    name: v.pipe(v.string(), v.description('Name of the project')),
                    slug: v.pipe(
                      v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                      v.description('Slug of the project'),
                    ),
                    platform: v.pipe(
                      v.nullable(v.string()),
                      v.description('Platform of the project'),
                    ),
                  }),
                  v.description('Project the issue belongs to'),
                ),
                type: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description('Event type of the issue, such as error or default'),
                ),
                issueType: v.pipe(
                  v.string(),
                  v.description('Issue type, such as error or performance_n_plus_one_db_queries'),
                ),
                issueCategory: v.pipe(
                  v.string(),
                  v.description('Issue category, such as error or performance'),
                ),
                metadata: v.pipe(
                  v.partial(
                    v.object({
                      title: v.pipe(
                        v.string(),
                        v.description('Title of default and issue platform events'),
                      ),
                      value: v.pipe(
                        v.string(),
                        v.description('Exception value, or the subtitle of an issue'),
                      ),
                      type: v.pipe(v.string(), v.description('Exception type of error events')),
                      synthetic: v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
                        ),
                      ),
                      filename: v.pipe(
                        v.string(),
                        v.description('File of the frame where the error happened'),
                      ),
                      function: v.pipe(
                        v.string(),
                        v.description('Function of the frame where the error happened'),
                      ),
                      message: v.pipe(
                        v.string(),
                        v.description('Message of default, security and feedback events'),
                      ),
                      uri: v.pipe(v.string(), v.description('URI that a CSP report blocked')),
                      directive: v.pipe(
                        v.string(),
                        v.description('CSP directive that was violated'),
                      ),
                      origin: v.pipe(
                        v.string(),
                        v.description('Host name of HPKP, Expect-CT and Expect-Staple reports'),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Name of the person who sent user feedback'),
                      ),
                      contact_email: v.pipe(
                        v.string(),
                        v.description('Email of the person who sent user feedback'),
                      ),
                      source: v.pipe(
                        v.string(),
                        v.description('Where user feedback came from, such as a widget'),
                      ),
                      in_app_frame_mix: v.pipe(
                        v.string(),
                        v.description(
                          'Whether the stacktrace has in-app frames, system frames or both',
                        ),
                      ),
                      stripped_crash: v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether a crash report was dropped because the issue already stores the most allowed',
                        ),
                      ),
                      sdk: v.pipe(
                        v.object({
                          name: v.pipe(v.string(), v.description('Name of the SDK, or unknown')),
                          name_normalized: v.pipe(
                            v.string(),
                            v.description('Name of the SDK, normalized for grouping'),
                          ),
                        }),
                        v.description("SDK of the issue's first event"),
                      ),
                      severity: v.pipe(
                        v.number(),
                        v.description("Severity score of the issue's first event"),
                      ),
                      severity_reason: v.pipe(
                        v.string(),
                        v.description('Why the severity score is what it is'),
                      ),
                      initial_priority: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Priority the issue was created with'),
                      ),
                    }),
                  ),
                  v.description('Issue metadata'),
                ),
                numComments: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of comments on the issue'),
                ),
                assignedTo: v.pipe(
                  v.nullable(
                    v.object({
                      type: v.pipe(
                        v.picklist(['user', 'team']),
                        v.description('Whether the actor is a user or a team'),
                      ),
                      id: v.pipe(v.string(), v.description('ID of the user or team')),
                      name: v.pipe(
                        v.string(),
                        v.description('Display name of the user, or slug of the team'),
                      ),
                      email: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('Email address of the user. Only set for users'),
                        ),
                      ),
                    }),
                  ),
                  v.description('User or team the issue is assigned to'),
                ),
                isBookmarked: v.pipe(
                  v.boolean(),
                  v.description('Whether the requesting user bookmarked the issue'),
                ),
                isSubscribed: v.pipe(
                  v.boolean(),
                  v.description('Whether the requesting user is subscribed to the issue'),
                ),
                subscriptionDetails: v.pipe(
                  v.nullable(
                    v.partial(
                      v.object({
                        disabled: v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether the requesting user turned off notifications for the issue',
                          ),
                        ),
                        reason: v.pipe(
                          v.string(),
                          v.description(
                            'Why the requesting user is subscribed: commented, assigned, bookmarked, changed_status, mentioned or unknown',
                          ),
                        ),
                      }),
                    ),
                  ),
                  v.description('Why the requesting user is subscribed to the issue'),
                ),
                hasSeen: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the requesting user has seen the issue since it last occurred',
                  ),
                ),
                annotations: v.pipe(
                  v.array(
                    v.object({
                      displayName: v.pipe(
                        v.string(),
                        v.description('Display name of the linked external issue'),
                      ),
                      url: v.pipe(v.string(), v.description('URL of the linked external issue')),
                    }),
                  ),
                  v.description('External issues linked to the issue'),
                ),
              }),
            ),
            v.description(
              "Issue the feedback's event belongs to. Null when the feedback isn't linked to an issue",
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedback: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        name: v.pipe(v.pipe(v.string(), v.maxCodePoints(128)), v.description("User's name.")),
        email: v.pipe(
          v.pipe(v.string(), v.email(), v.maxCodePoints(75)),
          v.description("User's email address."),
        ),
        comments: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(4096)),
          v.description('Comments supplied by user.'),
        ),
        event_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(32)),
          v.description(
            'The event ID. This can be retrieved from the [beforeSend callback](https://docs.sentry.io/platforms/javascript/configuration/filtering/#using-beforesend).',
          ),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.string(), v.description('ID of the feedback')),
        eventID: v.pipe(v.string(), v.description('ID of the event the feedback is attached to')),
        name: v.pipe(
          v.nullable(v.string()),
          v.description(
            "Name of the user who submitted the feedback. Falls back to the feedback's email address, then to the event user's name",
          ),
        ),
        email: v.pipe(
          v.nullable(v.string()),
          v.description(
            "Email address of the user who submitted the feedback. Falls back to the event user's email address",
          ),
        ),
        comments: v.pipe(v.string(), v.description('Comments the user submitted')),
        dateCreated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When the feedback was submitted (ISO 8601)'),
        ),
        user: v.pipe(
          v.nullable(
            v.object({
              id: v.pipe(v.string(), v.description('ID of the user, as sent with the event')),
              username: v.pipe(
                v.nullable(v.string()),
                v.description('Username sent with the event'),
              ),
              email: v.pipe(
                v.nullable(v.string()),
                v.description('Email address sent with the event'),
              ),
              name: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Display name of the user: the name, email address or username sent with the event, whichever is set first',
                ),
              ),
              ipAddress: v.pipe(
                v.nullable(v.string()),
                v.description('IP address sent with the event'),
              ),
              avatarUrl: v.pipe(
                v.nullable(v.string()),
                v.description("Gravatar URL for the user's email address"),
              ),
            }),
          ),
          v.description(
            "User recorded on the feedback's event. Null when the event isn't found or has no user",
          ),
        ),
        event: v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('ID of the event the feedback is attached to')),
            eventID: v.pipe(
              v.string(),
              v.description('ID of the event the feedback is attached to'),
            ),
          }),
          v.description('Event the feedback is attached to'),
        ),
        issue: v.pipe(
          v.nullable(
            v.object({
              isUnhandled: v.optional(
                v.pipe(v.boolean(), v.description('Whether the issue includes unhandled events')),
              ),
              count: v.optional(
                v.pipe(v.string(), v.description('Total number of events in the issue')),
              ),
              userCount: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of users affected by the issue'),
                ),
              ),
              firstSeen: v.optional(
                v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description('When the issue was first seen (ISO 8601)'),
                ),
              ),
              lastSeen: v.optional(
                v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description('When the issue was last seen (ISO 8601)'),
                ),
              ),
              derivedData: v.optional(
                v.pipe(
                  v.object({
                    blocker: v.pipe(
                      v.string(),
                      v.description(
                        'Action that blocks progress on the issue: none, approve_root_cause, approve_plan, approve_code_changes or merge_pr',
                      ),
                    ),
                    progress: v.pipe(
                      v.string(),
                      v.description(
                        'How far the issue is toward resolution: identified, assigned, diagnosed, fix_proposed or fix_applied',
                      ),
                    ),
                    status: v.pipe(
                      v.string(),
                      v.description('Status of the issue from its action log: open or closed'),
                    ),
                    viewCount: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of times the issue was viewed'),
                    ),
                    hasOpenFixPr: v.pipe(
                      v.boolean(),
                      v.description('Whether an open pull request is linked to the issue'),
                    ),
                    isAssigned: v.pipe(
                      v.boolean(),
                      v.description('Whether the issue has an assignee'),
                    ),
                    hasRootCause: v.pipe(
                      v.boolean(),
                      v.description('Whether a root cause was found for the issue'),
                    ),
                    lastCompletedAutofixStep: v.pipe(
                      v.string(),
                      v.description(
                        'Furthest Autofix step completed: none, root_cause, solution, code_changes, pr_created or pr_iteration',
                      ),
                    ),
                    lastProgressedAt: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description("When the issue's progress last advanced (ISO 8601)"),
                    ),
                    impact: v.optional(
                      v.pipe(
                        v.nullable(
                          v.object({
                            score: v.pipe(
                              v.nullable(v.number()),
                              v.description(
                                "Estimated per-occurrence impact on the end user's capability from 0 to 100",
                              ),
                            ),
                            level: v.pipe(
                              v.nullable(
                                v.picklist(['super_low', 'low', 'moderate', 'high', 'super_high']),
                              ),
                              v.description('Impact level derived from the assessment score'),
                            ),
                            description: v.pipe(
                              v.string(),
                              v.description(
                                'Human-readable description of the capability affected by the issue',
                              ),
                            ),
                            citations: v.pipe(
                              v.array(
                                v.object({
                                  reference: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Stable identifier for the evidence supporting this claim',
                                    ),
                                  ),
                                  claim: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Concise explanation of what the cited evidence establishes',
                                    ),
                                  ),
                                  source: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The category of evidence cited, such as an event, trace, replay, or log',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'Evidence-backed claims supporting the impact assessment',
                              ),
                            ),
                            sourceEventId: v.pipe(
                              v.string(),
                              v.description(
                                'ID of the issue event used to generate the impact assessment',
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          "The issue's impact assessment, or null when no assessment is available",
                        ),
                      ),
                    ),
                  }),
                  v.description(
                    'Additional data derived for the issue. Only included when requested with expand',
                  ),
                ),
              ),
              id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('ID of the issue')),
              shareId: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "ID used in the issue's public share URL. Null when the issue isn't shared",
                ),
              ),
              shortId: v.pipe(
                v.nullable(v.string()),
                v.description('Short ID of the issue, such as PROJECT-1A'),
              ),
              title: v.pipe(v.string(), v.description('Title of the issue')),
              culprit: v.pipe(
                v.nullable(v.string()),
                v.description('Function or module where the issue occurs'),
              ),
              permalink: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('URL of the issue in Sentry'),
              ),
              logger: v.pipe(v.nullable(v.string()), v.description("Logger of the issue's events")),
              level: v.pipe(
                v.picklist(['sample', 'debug', 'info', 'warning', 'error', 'fatal', 'unknown']),
                v.description('Severity level of the issue'),
              ),
              status: v.pipe(
                v.picklist([
                  'resolved',
                  'ignored',
                  'pending_deletion',
                  'pending_merge',
                  'reprocessing',
                  'unresolved',
                ]),
                v.description('Issue status'),
              ),
              statusDetails: v.pipe(
                v.partial(
                  v.object({
                    ignoreCount: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description(
                        'Number of additional events after which the issue stops being ignored',
                      ),
                    ),
                    ignoreUntil: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.description('When the issue stops being ignored (ISO 8601)'),
                    ),
                    ignoreUserCount: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description(
                        'Number of additional affected users after which the issue stops being ignored',
                      ),
                    ),
                    ignoreUserWindow: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Time window in minutes for ignoreUserCount'),
                    ),
                    ignoreWindow: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Time window in minutes for ignoreCount'),
                    ),
                    actor: v.pipe(
                      v.nullable(
                        v.object({
                          identities: v.optional(
                            v.pipe(
                              v.array(
                                v.object({
                                  id: v.pipe(v.string(), v.description('SSO identity ID')),
                                  name: v.pipe(
                                    v.string(),
                                    v.description("User's identifier at the auth provider"),
                                  ),
                                  organization: v.pipe(
                                    v.object({
                                      slug: v.pipe(v.string(), v.description('Organization slug')),
                                      name: v.pipe(v.string(), v.description('Organization name')),
                                    }),
                                    v.description('Organization the auth provider belongs to'),
                                  ),
                                  provider: v.pipe(
                                    v.object({
                                      id: v.pipe(
                                        v.string(),
                                        v.description('Auth provider key, such as google or saml2'),
                                      ),
                                      name: v.pipe(
                                        v.string(),
                                        v.description('Display name of the auth provider'),
                                      ),
                                    }),
                                    v.description('Auth provider of the identity'),
                                  ),
                                  dateVerified: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                    ),
                                    v.description(
                                      'When the identity was last verified by signing in through the auth provider',
                                    ),
                                  ),
                                  dateSynced: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                    ),
                                    v.description(
                                      'When the identity was last synced from the auth provider',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                              ),
                            ),
                          ),
                          avatar: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  avatarType: v.pipe(
                                    v.picklist(['letter_avatar', 'upload', 'gravatar']),
                                    v.description('Avatar type'),
                                  ),
                                  avatarUuid: v.pipe(
                                    v.nullable(v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/))),
                                    v.description('ID of the uploaded avatar image, or null'),
                                  ),
                                  avatarUrl: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'URL of the avatar image, or null if none is set',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('User avatar'),
                            ),
                          ),
                          authenticators: v.optional(
                            v.pipe(
                              v.array(
                                v.object({
                                  id: v.pipe(v.string(), v.description('Authenticator ID')),
                                  type: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Authenticator type, such as totp, sms, u2f or recovery',
                                    ),
                                  ),
                                  name: v.pipe(
                                    v.string(),
                                    v.description('Display name of the authenticator type'),
                                  ),
                                  dateCreated: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                      ),
                                    ),
                                    v.description('When the authenticator was added'),
                                  ),
                                  dateUsed: v.pipe(
                                    v.nullable(
                                      v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                        ),
                                      ),
                                    ),
                                    v.description('When the authenticator was last used, or null'),
                                  ),
                                }),
                              ),
                              v.description(
                                'Two-factor authenticators of the user, without backup methods such as recovery codes',
                              ),
                            ),
                          ),
                          canReset2fa: v.optional(
                            v.pipe(
                              v.boolean(),
                              v.description(
                                "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                              ),
                            ),
                          ),
                          id: v.pipe(
                            v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                            v.description('User ID'),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description(
                              "Display name: the user's name, or their email or username if no name is set",
                            ),
                          ),
                          username: v.pipe(v.string(), v.description('Username')),
                          email: v.pipe(v.string(), v.description('Primary email address')),
                          avatarUrl: v.pipe(
                            v.string(),
                            v.description('Gravatar URL for the primary email address'),
                          ),
                          isActive: v.pipe(
                            v.boolean(),
                            v.description('Whether the account is active'),
                          ),
                          isSuspended: v.pipe(
                            v.boolean(),
                            v.description(
                              "Whether the account is suspended. Suspended users can't sign in",
                            ),
                          ),
                          hasPasswordAuth: v.pipe(
                            v.boolean(),
                            v.description('Whether the user has a password set'),
                          ),
                          isManaged: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether the account is managed, which stops the user from changing their username, password and similar details',
                            ),
                          ),
                          dateJoined: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description('When the account was created'),
                          ),
                          lastLogin: v.pipe(
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            v.description('When the user last signed in, or null'),
                          ),
                          has2fa: v.pipe(
                            v.boolean(),
                            v.description('Whether the user has two-factor authentication enabled'),
                          ),
                          lastActive: v.pipe(
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            v.description('When the user was last active, or null'),
                          ),
                          isSuperuser: v.pipe(
                            v.boolean(),
                            v.description('Whether the user is a superuser'),
                          ),
                          isStaff: v.pipe(
                            v.boolean(),
                            v.description('Whether the user has staff status'),
                          ),
                          experiments: v.pipe(
                            v.record(v.string(), v.string()),
                            v.description('Deprecated. Always an empty object'),
                          ),
                          emails: v.pipe(
                            v.array(
                              v.object({
                                id: v.pipe(v.string(), v.description('Email ID')),
                                email: v.pipe(v.string(), v.description('Email address')),
                                is_verified: v.pipe(
                                  v.boolean(),
                                  v.description('Whether the email address is verified'),
                                ),
                              }),
                            ),
                            v.description(
                              'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                            ),
                          ),
                        }),
                      ),
                      v.description('User who ignored or resolved the issue'),
                    ),
                    inNextRelease: v.pipe(
                      v.boolean(),
                      v.description('Whether the issue is resolved in the next release'),
                    ),
                    inRelease: v.pipe(
                      v.string(),
                      v.description('Version of the release the issue is resolved in'),
                    ),
                    inCommit: v.pipe(v.string(), v.description('Commit the issue is resolved in')),
                    pendingEvents: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of events still waiting to be reprocessed'),
                    ),
                    info: v.pipe(
                      v.nullable(
                        v.object({
                          dateCreated: v.pipe(
                            v.string(),
                            v.description('When reprocessing started (ISO 8601)'),
                          ),
                          syncCount: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Number of events in the issue when reprocessing started',
                            ),
                          ),
                          totalEvents: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Number of events to reprocess, at most the requested maximum',
                            ),
                          ),
                        }),
                      ),
                      v.description('Reprocessing progress details'),
                    ),
                  }),
                ),
                v.description(
                  "Details of the issue's status, such as when an ignore expires or which release resolves it",
                ),
              ),
              substatus: v.pipe(
                v.nullable(
                  v.picklist([
                    'archived_until_escalating',
                    'archived_until_condition_met',
                    'archived_forever',
                    'escalating',
                    'ongoing',
                    'regressed',
                    'new',
                  ]),
                ),
                v.description('Substatus of the issue, such as ongoing, regressed or escalating'),
              ),
              isPublic: v.pipe(v.boolean(), v.description('Whether the issue is shared publicly')),
              platform: v.pipe(
                v.nullable(v.string()),
                v.description("Platform of the issue's events"),
              ),
              priority: v.pipe(
                v.nullable(v.picklist(['low', 'medium', 'high'])),
                v.description('Priority of the issue: high, medium or low'),
              ),
              priorityLockedAt: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description(
                  'When the priority was last set manually, which stops automatic priority updates (ISO 8601)',
                ),
              ),
              seerFixabilityScore: v.pipe(
                v.nullable(v.number()),
                v.description("Seer's score for how likely the issue is to be fixable"),
              ),
              seerAutofixLastTriggered: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description('When Seer Autofix was last triggered for the issue (ISO 8601)'),
              ),
              seerExplorerAutofixLastTriggered: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description(
                  'When the Seer explorer agent last completed an Autofix step for the issue (ISO 8601)',
                ),
              ),
              project: v.pipe(
                v.object({
                  id: v.pipe(
                    v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                    v.description('ID of the project'),
                  ),
                  name: v.pipe(v.string(), v.description('Name of the project')),
                  slug: v.pipe(
                    v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                    v.description('Slug of the project'),
                  ),
                  platform: v.pipe(
                    v.nullable(v.string()),
                    v.description('Platform of the project'),
                  ),
                }),
                v.description('Project the issue belongs to'),
              ),
              type: v.pipe(
                v.picklist([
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
                ]),
                v.description('Event type of the issue, such as error or default'),
              ),
              issueType: v.pipe(
                v.string(),
                v.description('Issue type, such as error or performance_n_plus_one_db_queries'),
              ),
              issueCategory: v.pipe(
                v.string(),
                v.description('Issue category, such as error or performance'),
              ),
              metadata: v.pipe(
                v.partial(
                  v.object({
                    title: v.pipe(
                      v.string(),
                      v.description('Title of default and issue platform events'),
                    ),
                    value: v.pipe(
                      v.string(),
                      v.description('Exception value, or the subtitle of an issue'),
                    ),
                    type: v.pipe(v.string(), v.description('Exception type of error events')),
                    synthetic: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
                      ),
                    ),
                    filename: v.pipe(
                      v.string(),
                      v.description('File of the frame where the error happened'),
                    ),
                    function: v.pipe(
                      v.string(),
                      v.description('Function of the frame where the error happened'),
                    ),
                    message: v.pipe(
                      v.string(),
                      v.description('Message of default, security and feedback events'),
                    ),
                    uri: v.pipe(v.string(), v.description('URI that a CSP report blocked')),
                    directive: v.pipe(v.string(), v.description('CSP directive that was violated')),
                    origin: v.pipe(
                      v.string(),
                      v.description('Host name of HPKP, Expect-CT and Expect-Staple reports'),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('Name of the person who sent user feedback'),
                    ),
                    contact_email: v.pipe(
                      v.string(),
                      v.description('Email of the person who sent user feedback'),
                    ),
                    source: v.pipe(
                      v.string(),
                      v.description('Where user feedback came from, such as a widget'),
                    ),
                    in_app_frame_mix: v.pipe(
                      v.string(),
                      v.description(
                        'Whether the stacktrace has in-app frames, system frames or both',
                      ),
                    ),
                    stripped_crash: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether a crash report was dropped because the issue already stores the most allowed',
                      ),
                    ),
                    sdk: v.pipe(
                      v.object({
                        name: v.pipe(v.string(), v.description('Name of the SDK, or unknown')),
                        name_normalized: v.pipe(
                          v.string(),
                          v.description('Name of the SDK, normalized for grouping'),
                        ),
                      }),
                      v.description("SDK of the issue's first event"),
                    ),
                    severity: v.pipe(
                      v.number(),
                      v.description("Severity score of the issue's first event"),
                    ),
                    severity_reason: v.pipe(
                      v.string(),
                      v.description('Why the severity score is what it is'),
                    ),
                    initial_priority: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Priority the issue was created with'),
                    ),
                  }),
                ),
                v.description('Issue metadata'),
              ),
              numComments: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of comments on the issue'),
              ),
              assignedTo: v.pipe(
                v.nullable(
                  v.object({
                    type: v.pipe(
                      v.picklist(['user', 'team']),
                      v.description('Whether the actor is a user or a team'),
                    ),
                    id: v.pipe(v.string(), v.description('ID of the user or team')),
                    name: v.pipe(
                      v.string(),
                      v.description('Display name of the user, or slug of the team'),
                    ),
                    email: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('Email address of the user. Only set for users'),
                      ),
                    ),
                  }),
                ),
                v.description('User or team the issue is assigned to'),
              ),
              isBookmarked: v.pipe(
                v.boolean(),
                v.description('Whether the requesting user bookmarked the issue'),
              ),
              isSubscribed: v.pipe(
                v.boolean(),
                v.description('Whether the requesting user is subscribed to the issue'),
              ),
              subscriptionDetails: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      disabled: v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether the requesting user turned off notifications for the issue',
                        ),
                      ),
                      reason: v.pipe(
                        v.string(),
                        v.description(
                          'Why the requesting user is subscribed: commented, assigned, bookmarked, changed_status, mentioned or unknown',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Why the requesting user is subscribed to the issue'),
              ),
              hasSeen: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the requesting user has seen the issue since it last occurred',
                ),
              ),
              annotations: v.pipe(
                v.array(
                  v.object({
                    displayName: v.pipe(
                      v.string(),
                      v.description('Display name of the linked external issue'),
                    ),
                    url: v.pipe(v.string(), v.description('URL of the linked external issue')),
                  }),
                ),
                v.description('External issues linked to the issue'),
              ),
            }),
          ),
          v.description(
            "Issue the feedback's event belongs to. Null when the feedback isn't linked to an issue",
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugUsers: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        query: v.optional(v.string()),
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(
      v.array(
        v.object({
          id: v.pipe(
            v.nullable(v.string()),
            v.description('ID of the legacy EventUser record. Null for users built from events'),
          ),
          tagValue: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Value of the user tag that matches the user, such as id:123 or email:jane@example.com',
            ),
          ),
          identifier: v.pipe(
            v.union([v.pipe(v.number(), v.integer()), v.string(), v.nullable(v.null())]),
            v.description('ID the SDK sent for the user'),
          ),
          username: v.pipe(
            v.nullable(v.string()),
            v.description('Username the SDK sent for the user'),
          ),
          email: v.pipe(
            v.nullable(v.string()),
            v.description('Email address the SDK sent for the user'),
          ),
          name: v.pipe(v.nullable(v.string()), v.description('Display name of the user')),
          ipAddress: v.pipe(v.nullable(v.string()), v.description('IP address of the user')),
          avatarUrl: v.pipe(v.string(), v.description("Gravatar URL of the user's email address")),
          hash: v.pipe(
            v.nullable(v.string()),
            v.description(
              'MD5 hash of the first set user attribute: id, username, email or IP address',
            ),
          ),
          dateCreated: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Legacy field, always null'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugTagsKeyValues: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        key: v.string(),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.array(
        v.object({
          name: v.pipe(
            v.string(),
            v.description(
              'The display label of the tag value. For the `sentry:user` tag, the `id:`, `email:`, `username:` or `ip:` prefix is removed.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugHooks: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.array(
        v.object({
          dateCreated: v.pipe(
            v.string(),
            v.description('When the service hook was created (ISO 8601).'),
          ),
          events: v.pipe(
            v.array(v.string()),
            v.description(
              'The events the service hook is subscribed to, such as `event.alert` and `event.created`.',
            ),
          ),
          id: v.pipe(v.string(), v.description('The ID of the service hook.')),
          secret: v.pipe(
            v.string(),
            v.description(
              'The secret used to sign the requests that Sentry sends to the hook URL.',
            ),
          ),
          status: v.pipe(
            v.string(),
            v.description('The status of the service hook, such as `active` or `disabled`.'),
          ),
          url: v.pipe(
            v.string(),
            v.description('The URL that receives the service hook requests.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsOrganizationIdOrSlugProjectIdOrSlugHooks: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        url: v.pipe(v.string(), v.description('The URL for the webhook.')),
        events: v.pipe(v.array(v.string()), v.description('The events to subscribe to.')),
      }),
    )
    .output(
      v.object({
        dateCreated: v.pipe(
          v.string(),
          v.description('When the service hook was created (ISO 8601).'),
        ),
        events: v.pipe(
          v.array(v.string()),
          v.description(
            'The events the service hook is subscribed to, such as `event.alert` and `event.created`.',
          ),
        ),
        id: v.pipe(v.string(), v.description('The ID of the service hook.')),
        secret: v.pipe(
          v.string(),
          v.description('The secret used to sign the requests that Sentry sends to the hook URL.'),
        ),
        status: v.pipe(
          v.string(),
          v.description('The status of the service hook, such as `active` or `disabled`.'),
        ),
        url: v.pipe(v.string(), v.description('The URL that receives the service hook requests.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        hook_id: v.string(),
      }),
    )
    .output(
      v.object({
        dateCreated: v.pipe(
          v.string(),
          v.description('When the service hook was created (ISO 8601).'),
        ),
        events: v.pipe(
          v.array(v.string()),
          v.description(
            'The events the service hook is subscribed to, such as `event.alert` and `event.created`.',
          ),
        ),
        id: v.pipe(v.string(), v.description('The ID of the service hook.')),
        secret: v.pipe(
          v.string(),
          v.description('The secret used to sign the requests that Sentry sends to the hook URL.'),
        ),
        status: v.pipe(
          v.string(),
          v.description('The status of the service hook, such as `active` or `disabled`.'),
        ),
        url: v.pipe(v.string(), v.description('The URL that receives the service hook requests.')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        hook_id: v.string(),
        url: v.pipe(v.string(), v.description('The URL for the webhook.')),
        events: v.pipe(v.array(v.string()), v.description('The events to subscribe to.')),
      }),
    )
    .output(
      v.object({
        dateCreated: v.pipe(
          v.string(),
          v.description('When the service hook was created (ISO 8601).'),
        ),
        events: v.pipe(
          v.array(v.string()),
          v.description(
            'The events the service hook is subscribed to, such as `event.alert` and `event.created`.',
          ),
        ),
        id: v.pipe(v.string(), v.description('The ID of the service hook.')),
        secret: v.pipe(
          v.string(),
          v.description('The secret used to sign the requests that Sentry sends to the hook URL.'),
        ),
        status: v.pipe(
          v.string(),
          v.description('The status of the service hook, such as `active` or `disabled`.'),
        ),
        url: v.pipe(v.string(), v.description('The URL that receives the service hook requests.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        hook_id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsOrganizationIdOrSlugProjectIdOrSlugIssues: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        statsPeriod: v.optional(v.string()),
        shortIdLookup: v.optional(v.picklist(['1', '0'])),
        query: v.optional(v.string()),
        hashes: v.optional(v.string()),
        sort: v.optional(
          v.picklist(['date', 'new', 'trends', 'freq', 'user', 'recommended']),
          'date',
        ),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.array(
        v.object({
          annotations: v.pipe(
            v.array(v.string()),
            v.description('Annotations on the issue, such as links to external issues.'),
          ),
          assignedTo: v.pipe(
            v.nullable(
              v.object({
                type: v.pipe(
                  v.picklist(['user', 'team']),
                  v.description('Whether the assignee is a user or a team.'),
                ),
                id: v.pipe(v.string(), v.description('The ID of the user or team.')),
                name: v.pipe(
                  v.string(),
                  v.description('The display name of the user, or the slug of the team.'),
                ),
                email: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('The email address of the user. Only set for users.'),
                  ),
                ),
              }),
            ),
            v.description(
              'The user or team the issue is assigned to. Null when the issue is unassigned.',
            ),
          ),
          count: v.pipe(v.string(), v.description('The total number of events in the issue.')),
          culprit: v.pipe(
            v.string(),
            v.description('The function or module where the issue occurs.'),
          ),
          firstSeen: v.pipe(v.string(), v.description('When the issue was first seen (ISO 8601).')),
          hasSeen: v.pipe(
            v.boolean(),
            v.description('Whether the requesting user has seen the issue since it last occurred.'),
          ),
          id: v.pipe(v.string(), v.description('The ID of the issue.')),
          isBookmarked: v.pipe(
            v.boolean(),
            v.description('Whether the requesting user bookmarked the issue.'),
          ),
          isPublic: v.pipe(v.boolean(), v.description('Whether the issue is shared publicly.')),
          isSubscribed: v.pipe(
            v.boolean(),
            v.description('Whether the requesting user is subscribed to the issue.'),
          ),
          lastSeen: v.pipe(v.string(), v.description('When the issue was last seen (ISO 8601).')),
          level: v.pipe(
            v.string(),
            v.description('The severity level of the issue, such as `error` or `warning`.'),
          ),
          logger: v.pipe(
            v.nullable(v.string()),
            v.description("The logger of the issue's events."),
          ),
          metadata: v.pipe(
            v.union([
              v.object({
                filename: v.pipe(v.string(), v.description('The file where the error was raised.')),
                type: v.pipe(v.string(), v.description('The type of the error.')),
                value: v.pipe(v.string(), v.description('The error message.')),
              }),
              v.object({ title: v.pipe(v.string(), v.description('The title of the issue.')) }),
            ]),
            v.description('Metadata of the issue. Its keys depend on the issue type.'),
          ),
          numComments: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of comments on the issue.'),
          ),
          permalink: v.pipe(v.string(), v.description('The URL of the issue in Sentry.')),
          project: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.description('The ID of the project.')),
                name: v.pipe(v.string(), v.description('The name of the project.')),
                slug: v.pipe(v.string(), v.description('The slug of the project.')),
              }),
            ),
            v.description('The project the issue belongs to.'),
          ),
          shareId: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The ID used in the issue's public share URL. Null when the issue isn't shared.",
            ),
          ),
          shortId: v.pipe(
            v.string(),
            v.description('The short ID of the issue, such as `PROJECT-1A`.'),
          ),
          stats: v.pipe(
            v.partial(
              v.object({
                '24h': v.pipe(
                  v.array(v.array(v.number())),
                  v.description(
                    'Hourly event counts for the last 24 hours, as [timestamp, count] pairs.',
                  ),
                ),
              }),
            ),
            v.description('Event counts for the issue over time.'),
          ),
          status: v.pipe(
            v.picklist(['resolved', 'unresolved', 'ignored']),
            v.description('The status of the issue.'),
          ),
          statusDetails: v.pipe(
            v.partial(
              v.object({
                ignoreCount: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'Number of additional events after which the issue stops being ignored.',
                  ),
                ),
                ignoreUntil: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description('When the issue stops being ignored.'),
                ),
                ignoreUserCount: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'Number of additional affected users after which the issue stops being ignored.',
                  ),
                ),
                ignoreUserWindow: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('Time window in minutes for ignoreUserCount.'),
                ),
                ignoreWindow: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('Time window in minutes for ignoreCount.'),
                ),
                actor: v.pipe(
                  v.nullable(
                    v.partial(
                      v.object({
                        id: v.pipe(v.string(), v.description('ID of the user.')),
                        name: v.pipe(v.string(), v.description('Name of the user.')),
                        username: v.pipe(v.string(), v.description('Username of the user.')),
                        email: v.pipe(v.string(), v.description('Email address of the user.')),
                      }),
                    ),
                  ),
                  v.description('User who ignored or resolved the issue.'),
                ),
                inNextRelease: v.pipe(
                  v.boolean(),
                  v.description('Whether the issue is resolved in the next release.'),
                ),
                inRelease: v.pipe(
                  v.string(),
                  v.description('Version of the release the issue is resolved in.'),
                ),
                inCommit: v.pipe(v.string(), v.description('Commit the issue is resolved in.')),
                pendingEvents: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of events still waiting to be reprocessed.'),
                ),
                info: v.pipe(
                  v.nullable(
                    v.object({
                      dateCreated: v.pipe(
                        v.string(),
                        v.description('When reprocessing started (ISO 8601).'),
                      ),
                      syncCount: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of events in the issue when reprocessing started.'),
                      ),
                      totalEvents: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Number of events to reprocess, at most the requested maximum.',
                        ),
                      ),
                    }),
                  ),
                  v.description('Reprocessing progress details.'),
                ),
              }),
            ),
            v.description(
              "Details of the issue's status, such as when an ignore expires or which release resolves it. Empty when the status has no details.",
            ),
          ),
          subscriptionDetails: v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  disabled: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether the requesting user turned off notifications for the issue.',
                    ),
                  ),
                  reason: v.pipe(
                    v.string(),
                    v.description(
                      'Why the requesting user is subscribed, such as `commented`, `assigned`, `bookmarked`, `changed_status`, `mentioned` or `unknown`.',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              "Why the requesting user is subscribed to the issue. Null when there's no subscription.",
            ),
          ),
          title: v.pipe(v.string(), v.description('The title of the issue.')),
          type: v.pipe(
            v.string(),
            v.description('The event type of the issue, such as `error` or `default`.'),
          ),
          userCount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of users affected by the issue.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsOrganizationIdOrSlugProjectIdOrSlugIssues: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        id: v.optional(v.pipe(v.number(), v.integer())),
        query: v.optional(v.string()),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The new status for the issues. Valid values are `"resolved"`, `"resolvedInNextRelease"`, `"unresolved"`, and `"ignored"`.',
            ),
          ),
        ),
        statusDetails: v.optional(
          v.pipe(
            v.partial(
              v.object({
                inRelease: v.string(),
                inNextRelease: v.boolean(),
                inCommit: v.string(),
                ignoreDuration: v.pipe(v.number(), v.integer()),
                ignoreCount: v.pipe(v.number(), v.integer()),
                ignoreWindow: v.pipe(v.number(), v.integer()),
                ignoreUserCount: v.pipe(v.number(), v.integer()),
                ignoreUserWindow: v.pipe(v.number(), v.integer()),
              }),
            ),
            v.description(
              'Additional details about the resolution. Valid values are `"inRelease"`, `"inNextRelease"`, `"inCommit"`, `"ignoreDuration"`, `"ignoreCount"`, `"ignoreWindow"`, `"ignoreUserCount"`, and `"ignoreUserWindow"`.',
            ),
          ),
        ),
        ignoreDuration: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of minutes to ignore this issue.'),
          ),
        ),
        isPublic: v.optional(
          v.pipe(v.boolean(), v.description('Sets the issue to public or private.')),
        ),
        merge: v.optional(
          v.pipe(v.boolean(), v.description('Allows to merge or unmerge different issues.')),
        ),
        assignedTo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The actor ID (or username) of the user or team that should be assigned to this issue.',
            ),
          ),
        ),
        hasSeen: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'In case this API call is invoked with a user context this allows changing of the flag that indicates if the user has seen the event.',
            ),
          ),
        ),
        isBookmarked: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'In case this API call is invoked with a user context this allows changing of the bookmark flag.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        isPublic: v.pipe(v.boolean(), v.description('Whether the issues are shared publicly.')),
        status: v.pipe(
          v.picklist(['resolved', 'unresolved', 'ignored']),
          v.description('The new status of the issues.'),
        ),
        statusDetails: v.pipe(
          v.partial(
            v.object({
              ignoreCount: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'Number of additional events after which the issues stop being ignored.',
                ),
              ),
              ignoreUntil: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description('When the issues stop being ignored.'),
              ),
              ignoreUserCount: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'Number of additional affected users after which the issues stop being ignored.',
                ),
              ),
              ignoreUserWindow: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description('Time window in minutes for ignoreUserCount.'),
              ),
              ignoreWindow: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description('Time window in minutes for ignoreCount.'),
              ),
              ignoreUntilEscalating: v.pipe(
                v.boolean(),
                v.description('Whether the issues stay ignored until they escalate.'),
              ),
              actor: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      id: v.pipe(v.string(), v.description('ID of the user.')),
                      name: v.pipe(v.string(), v.description('Name of the user.')),
                      username: v.pipe(v.string(), v.description('Username of the user.')),
                      email: v.pipe(v.string(), v.description('Email address of the user.')),
                    }),
                  ),
                ),
                v.description('User who ignored or resolved the issues.'),
              ),
              inNextRelease: v.pipe(
                v.boolean(),
                v.description('Whether the issues are resolved in the next release.'),
              ),
              inRelease: v.pipe(
                v.string(),
                v.description('Version of the release the issues are resolved in.'),
              ),
              inCommit: v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('Commit SHA.')),
                    message: v.pipe(v.nullable(v.string()), v.description('Commit message.')),
                    dateCreated: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('When the commit was made.'),
                    ),
                  }),
                ),
                v.description('Commit the issues are resolved in.'),
              ),
            }),
          ),
          v.description(
            'Details of the new status, such as the release that resolves the issues or when an ignore expires. Empty when the new status has no details.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsOrganizationIdOrSlugProjectIdOrSlugIssues: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        project_id_or_slug: v.string(),
        id: v.optional(v.pipe(v.number(), v.integer())),
        query: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
