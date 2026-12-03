import { os } from '@orpc/server'
import { type } from 'arktype'

export const getProjectsOrganizationIdOrSlugProjectIdOrSlug = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/',
    tags: ['Projects'],
    summary: 'Retrieve a Project',
    description: 'Return details on an individual project.',
  })
  .input(type({ organization_id_or_slug: type('string'), project_id_or_slug: type('string') }))
  .output(
    type({
      'stats?': type('number.integer[][]')
        .or(type({ '[string]': 'number.integer' }))
        .describe(
          'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
        ),
      'transactionStats?': type('number.integer[][]').describe(
        'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
      ),
      'sessionStats?': type({
        currentCrashFreeRate: type('number | null').describe(
          "Crash-free rate in the current period, as a percentage. Null when there's no session data",
        ),
        previousCrashFreeRate: type('number | null').describe(
          "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
        ),
        hasHealthData: type('boolean').describe(
          'Whether the project has release health (session) data',
        ),
      }).describe(
        'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
      ),
      id: type('string')
        .and(/^[0-9]+$/)
        .describe('ID of the project'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .describe('Slug of the project'),
      name: type('string').describe('Name of the project'),
      platform: type('string | null').describe('Platform of the project'),
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the project was created (ISO 8601)'),
      isBookmarked: type('boolean').describe('Whether the requesting user bookmarked the project'),
      isMember: type('boolean').describe(
        'Whether the requesting user is a member of a team with access to the project',
      ),
      features: type('string[]').describe('Features enabled for the project'),
      firstEvent: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the project received its first event (ISO 8601)'),
      firstTransactionEvent: type('boolean').describe('Whether the project has sent transactions'),
      access: type('string[]').describe(
        'Scopes the requesting user has on the project through team membership and organization role',
      ),
      hasAccess: type('boolean').describe('Whether the requesting user has access to the project'),
      hasFeedbacks: type('boolean').describe('Whether the project has sent user feedback'),
      hasFlags: type('boolean').describe('Whether the project has sent feature flags'),
      hasMinifiedStackTrace: type('boolean').describe(
        'Whether the project has sent an event with a minified stack trace',
      ),
      hasMonitors: type('boolean').describe('Whether the project has cron monitors'),
      hasNewFeedbacks: type('boolean').describe(
        'Whether the project has sent user feedback from the user feedback widget',
      ),
      hasProfiles: type('boolean').describe('Whether the project has sent profiles'),
      hasReplays: type('boolean').describe('Whether the project has sent replays'),
      hasSessions: type('boolean').describe('Whether the project has sent sessions'),
      hasInsightsHttp: type('boolean').describe(
        'Whether the project has sent HTTP request spans used by Insights',
      ),
      hasInsightsDb: type('boolean').describe(
        'Whether the project has sent database spans used by Insights',
      ),
      hasInsightsAssets: type('boolean').describe(
        'Whether the project has sent asset spans used by Insights',
      ),
      hasInsightsAppStart: type('boolean').describe(
        'Whether the project has sent app start spans used by Insights',
      ),
      hasInsightsScreenLoad: type('boolean').describe(
        'Whether the project has sent screen load spans used by Insights',
      ),
      hasInsightsVitals: type('boolean').describe(
        'Whether the project has sent web vitals spans used by Insights',
      ),
      hasInsightsCaches: type('boolean').describe(
        'Whether the project has sent cache spans used by Insights',
      ),
      hasInsightsQueues: type('boolean').describe(
        'Whether the project has sent queue spans used by Insights',
      ),
      hasInsightsAgentMonitoring: type('boolean').describe(
        'Whether the project has sent AI agent spans used by Insights',
      ),
      hasInsightsMCP: type('boolean').describe(
        'Whether the project has sent MCP spans used by Insights',
      ),
      hasLogs: type('boolean').describe(
        'Whether the project has sent logs. Always true outside sentry.io',
      ),
      hasTraceMetrics: type('boolean').describe(
        'Whether the project has sent trace metrics. Always true outside sentry.io',
      ),
      isInternal: type('boolean').describe(
        "Whether this is the Sentry install's own internal project",
      ),
      isPublic: type('boolean').describe('Whether the project is public'),
      avatar: type({
        'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe('Avatar type'),
        'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
          .or('null')
          .describe('ID of the uploaded avatar image, or null'),
        'avatarUrl?': type('string | null').describe(
          'URL of the avatar image, or null if none is set',
        ),
      }).describe('Avatar of the project. Always a letter avatar'),
      color: type('string').describe(
        'Hex color code for the project, derived from its slug unless set explicitly',
      ),
      status: type('string').describe('Status of the project: active, deleted, or unknown'),
      'team?': type({
        id: type('string')
          .and(/^[0-9]+$/)
          .describe('ID of the team'),
        name: type('string').describe('Name of the team'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .describe('Slug of the team'),
      }).describe('First team with access to the project; use teams instead'),
      teams: type(
        type({
          id: type('string')
            .and(/^[0-9]+$/)
            .describe('ID of the team'),
          name: type('string').describe('Name of the team'),
          slug: type('string')
            .and(/^[-a-zA-Z0-9_]+$/)
            .describe('Slug of the team'),
        }),
      )
        .array()
        .describe('Teams with access to the project'),
      latestRelease: type(type({ version: type('string').describe('Version of the release') }))
        .or('null')
        .describe('Latest release of the project'),
      options: type({ '[string]': 'unknown' }).describe(
        'Additional project settings keyed by option name, such as inbound filters and preprod settings',
      ),
      digestsMinDelay: type('number.integer').describe(
        'Minimum time in seconds to wait before sending an issue digest email',
      ),
      digestsMaxDelay: type('number.integer').describe(
        'Maximum time in seconds to wait before sending an issue digest email',
      ),
      subjectPrefix: type('string').describe('Custom prefix for emails from this project'),
      allowedDomains: type('string[]').describe(
        'Origins permitted to send events to this project. `*` allows any',
      ),
      resolveAge: type('number.integer').describe(
        "Hours after which an issue that hasn't been seen is automatically resolved. 0 disables auto-resolve",
      ),
      dataScrubber: type('boolean').describe(
        'Whether known sensitive values are removed from events before they are stored',
      ),
      dataScrubberDefaults: type('boolean').describe(
        "Whether Sentry's built-in list of sensitive field names is also scrubbed",
      ),
      safeFields: type('string[]').describe('Field names exempt from scrubbing'),
      storeCrashReports: type('number.integer | null').describe(
        'Number of native crash report files stored per issue. -1 means unlimited, 0 stores none, and null inherits the organization setting',
      ),
      sensitiveFields: type('string[]').describe(
        'Additional field names scrubbed from events, beyond the defaults',
      ),
      subjectTemplate: type('string').describe(
        'Email subject used for individual alerts, excluding the prefix',
      ),
      securityToken: type('string').describe(
        'Token sent with security reports (CSP, Expect-CT, HPKP) so Sentry can verify their origin',
      ),
      securityTokenHeader: type('string | null').describe(
        'Name of the header carrying the security token on inbound security reports',
      ),
      verifySSL: type('boolean').describe(
        'Whether SSL certificates are verified when delivering outbound webhooks and service hooks',
      ),
      scrubIPAddresses: type('boolean').describe(
        'Whether client IP addresses are discarded rather than stored on events',
      ),
      scrapeJavaScript: type('boolean').describe(
        'Whether Sentry may fetch source files and source maps from your servers',
      ),
      enableAutoReleaseCreation: type('boolean').describe(
        'Whether releases are created automatically from ingested events',
      ),
      highlightTags: type('string[]').describe("Tag keys highlighted on the project's issues"),
      highlightContext: type({ '[string]': 'string[]' }).describe(
        "Context keys highlighted on the project's issues, as a mapping of context types to lists of keys",
      ),
      highlightPreset: type({
        tags: type('string[]').describe('Tag keys to highlight by default'),
        context: type({ '[string]': 'string[]' }).describe(
          'Context keys to highlight by default, by context name',
        ),
      }).describe("Default highlighted tags and context for the project's platform"),
      groupingConfig: type('string').describe(
        'Identifier of the grouping algorithm used to assign events to issues',
      ),
      derivedGroupingEnhancements: type('string').describe(
        "Stack trace rules that Sentry derives from the project's code mappings, as a newline-delimited config string",
      ),
      groupingEnhancements: type('string').describe(
        'Grouping enhancement rules, as a newline-delimited config string, adjusting which stack frames contribute to an issue',
      ),
      secondaryGroupingExpiry: type('number.integer').describe(
        'Unix timestamp after which the secondary grouping algorithm stops running',
      ),
      secondaryGroupingConfig: type('string | null').describe(
        'Grouping algorithm run alongside the primary one during a grouping migration',
      ),
      fingerprintingRules: type('string').describe(
        'Fingerprinting rules, as a newline-delimited config string, controlling how events are grouped into issues',
      ),
      organization: type({
        'features?': type('string[]').describe('Features enabled for the organization'),
        'extraOptions?': type({ '[string]': type({ '[string]': 'unknown' }) }).describe(
          'Server-wide options that the Sentry UI reads',
        ),
        'access?': type('string[]').describe('Scopes the requesting user has in the organization'),
        'onboardingTasks?': type(
          type({
            task: type('string | null').describe('Onboarding task key, such as create_project'),
            status: type('string').describe('Task status: complete or skipped'),
            completionSeen: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe("When the task's completion was marked as seen, or null"),
            dateCompleted: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('When the task was completed or skipped'),
            data: type({
              'invited_member_id?': type('number.integer').describe(
                'ID of the member whose invite completed the invite_member task',
              ),
              'platform?': type('string | null').describe(
                'Platform of the first event, for the first_event task',
              ),
              'plugin?': type('string').describe('Slug of the plugin enabled for the task'),
              'providers?': type('string[]').describe(
                'Integration providers installed for the integrations task',
              ),
            }).describe("Data recorded for the task. Most tasks record none, so it's often empty"),
          }),
        )
          .array()
          .describe('Onboarding tasks the organization has completed or skipped'),
        id: type('string')
          .and(/^[0-9]+$/)
          .describe('Organization ID'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .describe('Organization slug'),
        status: type({
          id: type('string').describe(
            'Status ID: active, pending_deletion, deletion_in_progress or relocation_pending_approval',
          ),
          name: type('string').describe('Status label, such as active or pending deletion'),
        }).describe('Organization status'),
        name: type('string').describe('Organization name, or its slug when it has no name'),
        dateCreated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the organization was created (ISO 8601)'),
        isEarlyAdopter: type('boolean').describe('Whether the organization is an early adopter'),
        require2FA: type('boolean').describe('Whether members must use two-factor authentication'),
        avatar: type({
          'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe('Avatar type'),
          'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
            .or('null')
            .describe('ID of the uploaded avatar image, or null'),
          'avatarUrl?': type('string | null').describe(
            'URL of the avatar image, or null if none is set',
          ),
        }).describe('Organization avatar'),
        links: type({
          organizationUrl: type('string').describe('Base URL of the organization'),
          regionUrl: type('string').describe("Base URL of the API for the organization's region"),
        }).describe('Organization and region URLs'),
        hasAuthProvider: type('boolean').describe('Whether SSO is configured for the organization'),
        allowMemberInvite: type('boolean').describe('Whether members can invite other members'),
        allowMemberProjectCreation: type('boolean').describe('Whether members can create projects'),
        allowSuperuserAccess: type('boolean').describe(
          'Whether Sentry superusers can access the organization',
        ),
      }).describe('Organization that owns the project'),
      platforms: type('string[]').describe("Platforms seen in the project's events"),
      processingIssues: type('number.integer').describe('Always 0'),
      defaultEnvironment: type('string | null').describe(
        'Environment selected by default when viewing this project',
      ),
      relayPiiConfig: type('string | null').describe(
        'Advanced data scrubbing rules, as a JSON string, applied before events are stored',
      ),
      builtinSymbolSources: type('string[]').describe(
        'Identifiers of Sentry-hosted symbol sources used when symbolicating events',
      ),
      enableNativeSourceServerMapping: type('boolean').describe(
        'Whether source server (srcsrv) information from native debug files is applied to symbolicated frames',
      ),
      dynamicSamplingBiases: type(type(type({ '[string]': 'string | boolean' })).array())
        .or('null')
        .describe(
          'Per-bias toggles adjusting which transactions dynamic sampling favors retaining',
        ),
      symbolSources: type('string').describe(
        'Custom symbol sources as a JSON string, with secrets redacted',
      ),
      isDynamicallySampled: type('boolean').describe(
        "Whether dynamic sampling retains less than 100% of the project's transactions",
      ),
      'tempestFetchScreenshots?': type('boolean').describe(
        'Whether screenshots attached to console crash reports are fetched. Only included when the organization has Tempest access',
      ),
      'autofixAutomationTuning?': type('string').describe(
        'How aggressively Seer runs Autofix on new issues',
      ),
      'seerScannerAutomation?': type('boolean').describe(
        'Whether Seer scans new issues automatically',
      ),
      'seerNightshiftTweaks?': type('unknown').describe(
        'Experimental Seer settings with no stable shape',
      ),
      'scmSourceContextEnabled?': type('boolean').describe(
        'Whether source context is fetched on demand from SCM integrations for stack traces',
      ),
      'debugFilesRole?': type('string | null').describe(
        'Role required to download debug information files, ProGuard mappings and source maps. Null inherits the organization setting',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsOrganizationIdOrSlugProjectIdOrSlug = os
  .route({
    method: 'PUT',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/',
    tags: ['Projects'],
    summary: 'Update a Project',
    description:
      'Update various attributes and configurable settings for the given project.\n\nNote that solely having the **`project:read`** scope restricts updatable settings to\n`isBookmarked`, `autofixAutomationTuning`, `seerScannerAutomation`,\n`preprodSizeStatusChecksEnabled`, `preprodSizeStatusChecksRules`,\n`preprodSizePrCommentsEnabled`, `preprodSizePrCommentsRules`,\n`preprodSizeEnabledQuery`, `preprodDistributionEnabledQuery`,\n`preprodSizeEnabledByCustomer`, `preprodDistributionEnabledByCustomer`,\nand `preprodDistributionPrCommentsEnabledByCustomer`.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      digestsMinDelay: type('number.integer >= 60 & number.integer <= 3600').describe(
        'Minimum time in seconds to wait before sending an issue digest email.',
      ),
      digestsMaxDelay: type('number.integer >= 60 & number.integer <= 3600').describe(
        'Maximum time in seconds to wait before sending an issue digest email.',
      ),
      securityToken: type('string')
        .and(/^[-a-zA-Z0-9+\/=\s]+$/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe(
          'Token sent with security reports (CSP, Expect-CT, HPKP) so Sentry can verify their origin.',
        ),
      securityTokenHeader: type('string')
        .and(/^[a-zA-Z0-9_\-]+$/)
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Name of the header carrying the security token on inbound security reports.'),
      'isBookmarked?': type('boolean').describe(
        'Enables starring the project within the projects tab. Can be updated with **`project:read`** permission.',
      ),
      'autofixAutomationTuning?': type(
        "'off' | 'super_low' | 'low' | 'medium' | 'high' | 'always'",
      ).describe(
        'How aggressively Seer runs Autofix on new issues. Can be updated with **`project:read`** permission.\n\n* `off`\n* `super_low`\n* `low`\n* `medium`\n* `high`\n* `always`',
      ),
      'seerScannerAutomation?': type('boolean').describe(
        'Let Seer scan new issues automatically. Can be updated with **`project:read`** permission.',
      ),
      'preprodSizeStatusChecksEnabled?': type('boolean').describe(
        'Enable preprod size status checks. Can be updated with **`project:read`** permission.',
      ),
      'preprodSizeStatusChecksRules?': type({ '[string]': 'unknown' }).describe(
        'Rules controlling when preprod size status checks fail. Can be updated with **`project:read`** permission.',
      ),
      'preprodSizePrCommentsEnabled?': type('boolean').describe(
        'Enable preprod size PR comments. Can be updated with **`project:read`** permission.',
      ),
      'preprodSizePrCommentsRules?': type({ '[string]': 'unknown' }).describe(
        'Rules controlling which preprod size changes are posted as PR comments. Can be updated with **`project:read`** permission.',
      ),
      'preprodSnapshotStatusChecksEnabled?': type('boolean').describe(
        'Enable preprod snapshot status checks.',
      ),
      'preprodSnapshotStatusChecksFailOnAdded?': type('boolean').describe(
        'Fail the preprod snapshot status check when snapshots are added.',
      ),
      'preprodSnapshotStatusChecksFailOnRemoved?': type('boolean').describe(
        'Fail the preprod snapshot status check when snapshots are removed.',
      ),
      'preprodSnapshotStatusChecksFailOnChanged?': type('boolean').describe(
        'Fail the preprod snapshot status check when snapshots change.',
      ),
      'preprodSnapshotStatusChecksFailOnRenamed?': type('boolean').describe(
        'Fail the preprod snapshot status check when snapshots are renamed.',
      ),
      'preprodSizeEnabledByCustomer?': type('boolean | null').describe(
        'Enable preprod size analysis. Can be updated with **`project:read`** permission.',
      ),
      'preprodDistributionEnabledByCustomer?': type('boolean | null').describe(
        'Enable preprod build distribution. Can be updated with **`project:read`** permission.',
      ),
      'preprodDistributionPrCommentsEnabledByCustomer?': type('boolean | null').describe(
        'Post preprod distribution updates as PR comments. Can be updated with **`project:read`** permission.',
      ),
      'preprodSnapshotPrCommentsEnabled?': type('boolean | null').describe(
        'Post preprod snapshot changes as PR comments.',
      ),
      'preprodSnapshotPrCommentsPostOnAdded?': type('boolean | null').describe(
        'Include added snapshots in preprod snapshot PR comments.',
      ),
      'preprodSnapshotPrCommentsPostOnRemoved?': type('boolean | null').describe(
        'Include removed snapshots in preprod snapshot PR comments.',
      ),
      'preprodSnapshotPrCommentsPostOnChanged?': type('boolean | null').describe(
        'Include changed snapshots in preprod snapshot PR comments.',
      ),
      'preprodSnapshotPrCommentsPostOnRenamed?': type('boolean | null').describe(
        'Include renamed snapshots in preprod snapshot PR comments.',
      ),
      'preprodSizeEnabledQuery?': type('string | null').describe(
        'Query selecting which preprod builds are size-analyzed. Can be updated with **`project:read`** permission.',
      ),
      'preprodDistributionEnabledQuery?': type('string | null').describe(
        'Query selecting which preprod builds are distributed. Can be updated with **`project:read`** permission.',
      ),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The name for the project'),
      'slug?': type('string')
        .and(/^(?![0-9]+$)[a-z0-9_\-]+$/)
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Uniquely identifies a project and is used for the interface.'),
      'platform?': type('string | null').describe('The platform for the project'),
      'subjectPrefix?': type('string')
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('Custom prefix for emails from this project.'),
      'subjectTemplate?': type('string')
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe(
          'The email subject to use (excluding the prefix) for individual alerts. Here are the list of variables you can use:\n- `$title`\n- `$shortID`\n- `$projectID`\n- `$orgID`\n- `${tag:key}` - such as `${tag:environment}` or `${tag:release}`.',
        ),
      'resolveAge?': type('number.integer | null').describe(
        "Automatically resolve an issue if it hasn't been seen for this many hours. Set to `0` to disable auto-resolve.",
      ),
      'highlightContext?': type({ '[string]': 'unknown' }).describe(
        "A JSON mapping of context types to lists of strings for their keys.\nE.g. `{'user': ['id', 'email']}`",
      ),
      'highlightTags?': type('string[]').describe(
        "A list of strings with tag keys to highlight on this project's issues.\nE.g. `['release', 'environment']`",
      ),
      'verifySSL?': type('boolean').describe(
        'Verify SSL certificates when delivering outbound webhooks and service hooks.',
      ),
      'defaultEnvironment?': type('string | null').describe(
        'Environment selected by default when viewing this project.',
      ),
      'dataScrubber?': type('boolean').describe(
        'Remove known sensitive values from events before storing them.',
      ),
      'dataScrubberDefaults?': type('boolean').describe(
        "Also scrub Sentry's built-in list of sensitive field names.",
      ),
      'sensitiveFields?': type('string[]').describe(
        'Additional field names to scrub from events, beyond the defaults.',
      ),
      'safeFields?': type('string[]').describe(
        'Field names to exempt from scrubbing, including the built-in defaults.',
      ),
      'storeCrashReports?': type('number.integer >= -1 & number.integer <= 100 | null').describe(
        'Number of native crash report files to store per issue. Use `-1` for unlimited or `0` to store none.',
      ),
      'relayPiiConfig?': type('string | null').describe(
        'Advanced data scrubbing rules, as a JSON string, applied before events are stored.',
      ),
      'builtinSymbolSources?': type('string[]').describe(
        'Identifiers of Sentry-hosted symbol sources to use when symbolicating events.',
      ),
      'symbolSources?': type('string | null').describe(
        'Custom symbol sources, as a JSON string, to use when symbolicating events.',
      ),
      'enableNativeSourceServerMapping?': type('boolean').describe(
        'Apply source server (srcsrv) information from native debug files to symbolicated frames.',
      ),
      'scrubIPAddresses?': type('boolean').describe(
        'Discard client IP addresses rather than storing them on events.',
      ),
      'groupingConfig?': type('string | null').describe(
        'Identifier of the grouping algorithm used to assign events to issues.',
      ),
      'groupingEnhancements?': type('string | null').describe(
        'Grouping enhancement rules, as a newline-delimited config string, adjusting which stack frames contribute to an issue.',
      ),
      'fingerprintingRules?': type('string | null').describe(
        'Fingerprinting rules, as a newline-delimited config string, controlling how events are grouped into issues.',
      ),
      'secondaryGroupingConfig?': type('string | null').describe(
        'Grouping algorithm run alongside the primary one during a grouping migration.',
      ),
      'secondaryGroupingExpiry?': type('number.integer >= 1 | null').describe(
        'Unix timestamp after which the secondary grouping algorithm stops running.',
      ),
      'scrapeJavaScript?': type('boolean').describe(
        'Allow Sentry to fetch source files and source maps from your servers.',
      ),
      'enableAutoReleaseCreation?': type('boolean').describe(
        'Automatically create releases from ingested events. When disabled, releases must be created manually (e.g. via the Sentry CLI).',
      ),
      'allowedDomains?': type('string[]').describe(
        'Origins permitted to send events to this project. Use `*` to allow any.',
      ),
      'copy_from_project?': type('number.integer').describe(
        'ID of a project whose settings, teams, and keys should be copied into this one.',
      ),
      'dynamicSamplingBiases?': type(
        type({
          id: type(
            "'boostEnvironments' | 'boostKeyTransactions' | 'boostLatestRelease' | 'boostLowVolumeTransactions' | 'boostReplayId' | 'ignoreHealthChecks' | 'minimumSampleRate' | 'recalibrationRule'",
          ).describe(
            '* `boostEnvironments`\n* `boostKeyTransactions`\n* `boostLatestRelease`\n* `boostLowVolumeTransactions`\n* `boostReplayId`\n* `ignoreHealthChecks`\n* `minimumSampleRate`\n* `recalibrationRule`',
          ),
          'active?': 'boolean',
        }),
      )
        .array()
        .describe(
          'Per-bias toggles adjusting which transactions dynamic sampling favors retaining.',
        ),
      'tempestFetchScreenshots?': type('boolean').describe(
        'Fetch screenshots attached to console crash reports. Requires the Tempest feature.',
      ),
      'scmSourceContextEnabled?': type('boolean').describe(
        'Enable on-demand source context fetching from SCM integrations for stack traces.',
      ),
      'debugFilesRole?': type("'member' | 'admin' | 'manager' | 'owner' | null").describe(
        'The role required to download debug information files, ProGuard mappings and source maps. If not set, inherits from organization setting.\n\n* `member` - Member\n* `admin` - Admin\n* `manager` - Manager\n* `owner` - Owner',
      ),
    }),
  )
  .output(
    type({
      'stats?': type('number.integer[][]')
        .or(type({ '[string]': 'number.integer' }))
        .describe(
          'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
        ),
      'transactionStats?': type('number.integer[][]').describe(
        'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
      ),
      'sessionStats?': type({
        currentCrashFreeRate: type('number | null').describe(
          "Crash-free rate in the current period, as a percentage. Null when there's no session data",
        ),
        previousCrashFreeRate: type('number | null').describe(
          "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
        ),
        hasHealthData: type('boolean').describe(
          'Whether the project has release health (session) data',
        ),
      }).describe(
        'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
      ),
      id: type('string')
        .and(/^[0-9]+$/)
        .describe('ID of the project'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .describe('Slug of the project'),
      name: type('string').describe('Name of the project'),
      platform: type('string | null').describe('Platform of the project'),
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the project was created (ISO 8601)'),
      isBookmarked: type('boolean').describe('Whether the requesting user bookmarked the project'),
      isMember: type('boolean').describe(
        'Whether the requesting user is a member of a team with access to the project',
      ),
      features: type('string[]').describe('Features enabled for the project'),
      firstEvent: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the project received its first event (ISO 8601)'),
      firstTransactionEvent: type('boolean').describe('Whether the project has sent transactions'),
      access: type('string[]').describe(
        'Scopes the requesting user has on the project through team membership and organization role',
      ),
      hasAccess: type('boolean').describe('Whether the requesting user has access to the project'),
      hasFeedbacks: type('boolean').describe('Whether the project has sent user feedback'),
      hasFlags: type('boolean').describe('Whether the project has sent feature flags'),
      hasMinifiedStackTrace: type('boolean').describe(
        'Whether the project has sent an event with a minified stack trace',
      ),
      hasMonitors: type('boolean').describe('Whether the project has cron monitors'),
      hasNewFeedbacks: type('boolean').describe(
        'Whether the project has sent user feedback from the user feedback widget',
      ),
      hasProfiles: type('boolean').describe('Whether the project has sent profiles'),
      hasReplays: type('boolean').describe('Whether the project has sent replays'),
      hasSessions: type('boolean').describe('Whether the project has sent sessions'),
      hasInsightsHttp: type('boolean').describe(
        'Whether the project has sent HTTP request spans used by Insights',
      ),
      hasInsightsDb: type('boolean').describe(
        'Whether the project has sent database spans used by Insights',
      ),
      hasInsightsAssets: type('boolean').describe(
        'Whether the project has sent asset spans used by Insights',
      ),
      hasInsightsAppStart: type('boolean').describe(
        'Whether the project has sent app start spans used by Insights',
      ),
      hasInsightsScreenLoad: type('boolean').describe(
        'Whether the project has sent screen load spans used by Insights',
      ),
      hasInsightsVitals: type('boolean').describe(
        'Whether the project has sent web vitals spans used by Insights',
      ),
      hasInsightsCaches: type('boolean').describe(
        'Whether the project has sent cache spans used by Insights',
      ),
      hasInsightsQueues: type('boolean').describe(
        'Whether the project has sent queue spans used by Insights',
      ),
      hasInsightsAgentMonitoring: type('boolean').describe(
        'Whether the project has sent AI agent spans used by Insights',
      ),
      hasInsightsMCP: type('boolean').describe(
        'Whether the project has sent MCP spans used by Insights',
      ),
      hasLogs: type('boolean').describe(
        'Whether the project has sent logs. Always true outside sentry.io',
      ),
      hasTraceMetrics: type('boolean').describe(
        'Whether the project has sent trace metrics. Always true outside sentry.io',
      ),
      isInternal: type('boolean').describe(
        "Whether this is the Sentry install's own internal project",
      ),
      isPublic: type('boolean').describe('Whether the project is public'),
      avatar: type({
        'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe('Avatar type'),
        'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
          .or('null')
          .describe('ID of the uploaded avatar image, or null'),
        'avatarUrl?': type('string | null').describe(
          'URL of the avatar image, or null if none is set',
        ),
      }).describe('Avatar of the project. Always a letter avatar'),
      color: type('string').describe(
        'Hex color code for the project, derived from its slug unless set explicitly',
      ),
      status: type('string').describe('Status of the project: active, deleted, or unknown'),
      'team?': type({
        id: type('string')
          .and(/^[0-9]+$/)
          .describe('ID of the team'),
        name: type('string').describe('Name of the team'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .describe('Slug of the team'),
      }).describe('First team with access to the project; use teams instead'),
      teams: type(
        type({
          id: type('string')
            .and(/^[0-9]+$/)
            .describe('ID of the team'),
          name: type('string').describe('Name of the team'),
          slug: type('string')
            .and(/^[-a-zA-Z0-9_]+$/)
            .describe('Slug of the team'),
        }),
      )
        .array()
        .describe('Teams with access to the project'),
      latestRelease: type(type({ version: type('string').describe('Version of the release') }))
        .or('null')
        .describe('Latest release of the project'),
      options: type({ '[string]': 'unknown' }).describe(
        'Additional project settings keyed by option name, such as inbound filters and preprod settings',
      ),
      digestsMinDelay: type('number.integer').describe(
        'Minimum time in seconds to wait before sending an issue digest email',
      ),
      digestsMaxDelay: type('number.integer').describe(
        'Maximum time in seconds to wait before sending an issue digest email',
      ),
      subjectPrefix: type('string').describe('Custom prefix for emails from this project'),
      allowedDomains: type('string[]').describe(
        'Origins permitted to send events to this project. `*` allows any',
      ),
      resolveAge: type('number.integer').describe(
        "Hours after which an issue that hasn't been seen is automatically resolved. 0 disables auto-resolve",
      ),
      dataScrubber: type('boolean').describe(
        'Whether known sensitive values are removed from events before they are stored',
      ),
      dataScrubberDefaults: type('boolean').describe(
        "Whether Sentry's built-in list of sensitive field names is also scrubbed",
      ),
      safeFields: type('string[]').describe('Field names exempt from scrubbing'),
      storeCrashReports: type('number.integer | null').describe(
        'Number of native crash report files stored per issue. -1 means unlimited, 0 stores none, and null inherits the organization setting',
      ),
      sensitiveFields: type('string[]').describe(
        'Additional field names scrubbed from events, beyond the defaults',
      ),
      subjectTemplate: type('string').describe(
        'Email subject used for individual alerts, excluding the prefix',
      ),
      securityToken: type('string').describe(
        'Token sent with security reports (CSP, Expect-CT, HPKP) so Sentry can verify their origin',
      ),
      securityTokenHeader: type('string | null').describe(
        'Name of the header carrying the security token on inbound security reports',
      ),
      verifySSL: type('boolean').describe(
        'Whether SSL certificates are verified when delivering outbound webhooks and service hooks',
      ),
      scrubIPAddresses: type('boolean').describe(
        'Whether client IP addresses are discarded rather than stored on events',
      ),
      scrapeJavaScript: type('boolean').describe(
        'Whether Sentry may fetch source files and source maps from your servers',
      ),
      enableAutoReleaseCreation: type('boolean').describe(
        'Whether releases are created automatically from ingested events',
      ),
      highlightTags: type('string[]').describe("Tag keys highlighted on the project's issues"),
      highlightContext: type({ '[string]': 'string[]' }).describe(
        "Context keys highlighted on the project's issues, as a mapping of context types to lists of keys",
      ),
      highlightPreset: type({
        tags: type('string[]').describe('Tag keys to highlight by default'),
        context: type({ '[string]': 'string[]' }).describe(
          'Context keys to highlight by default, by context name',
        ),
      }).describe("Default highlighted tags and context for the project's platform"),
      groupingConfig: type('string').describe(
        'Identifier of the grouping algorithm used to assign events to issues',
      ),
      derivedGroupingEnhancements: type('string').describe(
        "Stack trace rules that Sentry derives from the project's code mappings, as a newline-delimited config string",
      ),
      groupingEnhancements: type('string').describe(
        'Grouping enhancement rules, as a newline-delimited config string, adjusting which stack frames contribute to an issue',
      ),
      secondaryGroupingExpiry: type('number.integer').describe(
        'Unix timestamp after which the secondary grouping algorithm stops running',
      ),
      secondaryGroupingConfig: type('string | null').describe(
        'Grouping algorithm run alongside the primary one during a grouping migration',
      ),
      fingerprintingRules: type('string').describe(
        'Fingerprinting rules, as a newline-delimited config string, controlling how events are grouped into issues',
      ),
      organization: type({
        'features?': type('string[]').describe('Features enabled for the organization'),
        'extraOptions?': type({ '[string]': type({ '[string]': 'unknown' }) }).describe(
          'Server-wide options that the Sentry UI reads',
        ),
        'access?': type('string[]').describe('Scopes the requesting user has in the organization'),
        'onboardingTasks?': type(
          type({
            task: type('string | null').describe('Onboarding task key, such as create_project'),
            status: type('string').describe('Task status: complete or skipped'),
            completionSeen: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe("When the task's completion was marked as seen, or null"),
            dateCompleted: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('When the task was completed or skipped'),
            data: type({
              'invited_member_id?': type('number.integer').describe(
                'ID of the member whose invite completed the invite_member task',
              ),
              'platform?': type('string | null').describe(
                'Platform of the first event, for the first_event task',
              ),
              'plugin?': type('string').describe('Slug of the plugin enabled for the task'),
              'providers?': type('string[]').describe(
                'Integration providers installed for the integrations task',
              ),
            }).describe("Data recorded for the task. Most tasks record none, so it's often empty"),
          }),
        )
          .array()
          .describe('Onboarding tasks the organization has completed or skipped'),
        id: type('string')
          .and(/^[0-9]+$/)
          .describe('Organization ID'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .describe('Organization slug'),
        status: type({
          id: type('string').describe(
            'Status ID: active, pending_deletion, deletion_in_progress or relocation_pending_approval',
          ),
          name: type('string').describe('Status label, such as active or pending deletion'),
        }).describe('Organization status'),
        name: type('string').describe('Organization name, or its slug when it has no name'),
        dateCreated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the organization was created (ISO 8601)'),
        isEarlyAdopter: type('boolean').describe('Whether the organization is an early adopter'),
        require2FA: type('boolean').describe('Whether members must use two-factor authentication'),
        avatar: type({
          'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe('Avatar type'),
          'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
            .or('null')
            .describe('ID of the uploaded avatar image, or null'),
          'avatarUrl?': type('string | null').describe(
            'URL of the avatar image, or null if none is set',
          ),
        }).describe('Organization avatar'),
        links: type({
          organizationUrl: type('string').describe('Base URL of the organization'),
          regionUrl: type('string').describe("Base URL of the API for the organization's region"),
        }).describe('Organization and region URLs'),
        hasAuthProvider: type('boolean').describe('Whether SSO is configured for the organization'),
        allowMemberInvite: type('boolean').describe('Whether members can invite other members'),
        allowMemberProjectCreation: type('boolean').describe('Whether members can create projects'),
        allowSuperuserAccess: type('boolean').describe(
          'Whether Sentry superusers can access the organization',
        ),
      }).describe('Organization that owns the project'),
      platforms: type('string[]').describe("Platforms seen in the project's events"),
      processingIssues: type('number.integer').describe('Always 0'),
      defaultEnvironment: type('string | null').describe(
        'Environment selected by default when viewing this project',
      ),
      relayPiiConfig: type('string | null').describe(
        'Advanced data scrubbing rules, as a JSON string, applied before events are stored',
      ),
      builtinSymbolSources: type('string[]').describe(
        'Identifiers of Sentry-hosted symbol sources used when symbolicating events',
      ),
      enableNativeSourceServerMapping: type('boolean').describe(
        'Whether source server (srcsrv) information from native debug files is applied to symbolicated frames',
      ),
      dynamicSamplingBiases: type(type(type({ '[string]': 'string | boolean' })).array())
        .or('null')
        .describe(
          'Per-bias toggles adjusting which transactions dynamic sampling favors retaining',
        ),
      symbolSources: type('string').describe(
        'Custom symbol sources as a JSON string, with secrets redacted',
      ),
      isDynamicallySampled: type('boolean').describe(
        "Whether dynamic sampling retains less than 100% of the project's transactions",
      ),
      'tempestFetchScreenshots?': type('boolean').describe(
        'Whether screenshots attached to console crash reports are fetched. Only included when the organization has Tempest access',
      ),
      'autofixAutomationTuning?': type('string').describe(
        'How aggressively Seer runs Autofix on new issues',
      ),
      'seerScannerAutomation?': type('boolean').describe(
        'Whether Seer scans new issues automatically',
      ),
      'seerNightshiftTweaks?': type('unknown').describe(
        'Experimental Seer settings with no stable shape',
      ),
      'scmSourceContextEnabled?': type('boolean').describe(
        'Whether source context is fetched on demand from SCM integrations for stack traces',
      ),
      'debugFilesRole?': type('string | null').describe(
        'Role required to download debug information files, ProGuard mappings and source maps. Null inherits the organization setting',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsOrganizationIdOrSlugProjectIdOrSlug = os
  .route({
    method: 'DELETE',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/',
    tags: ['Projects'],
    summary: 'Delete a Project',
    description:
      'Schedules a project for deletion.\n\nDeletion happens asynchronously and therefore is not immediate. However once deletion has\nbegun the state of a project changes and will be hidden from most public views.',
    successStatus: 204,
  })
  .input(type({ organization_id_or_slug: type('string'), project_id_or_slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeMappingPrefixesStack = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/code-mapping-prefixes/stack/',
    tags: ['Integrations'],
    summary: 'List Stack Trace Directory Prefixes for Code Mapping Autocomplete',
    description:
      'Return ranked directory prefixes from stack traces and existing mappings to help configure a code mapping.',
  })
  .input(type({ organization_id_or_slug: type('string'), project_id_or_slug: type('string') }))
  .output(
    type({
      prefixes: type(
        type({
          path: type('string').describe('Path prefix'),
          fileCount: type('number.integer').describe('Number of files under the prefix'),
        }),
      )
        .array()
        .describe("Path prefixes of the project's stack trace frames"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeowners = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/codeowners/',
    tags: ['Projects'],
    summary: "List a Project's CODEOWNERS Configurations",
    description: 'Return the CODEOWNERS configurations for a project.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'codeMapping' | 'ownershipSyntax'").array(),
      ),
    }),
  )
  .output(
    type(
      type({
        'codeMapping?': type({
          id: type('string').describe('ID of the code mapping'),
          projectId: type('string').describe('ID of the project'),
          projectSlug: type('string').describe('Slug of the project'),
          repoId: type('string').describe('ID of the repository'),
          repoName: type('string').describe('Name of the repository'),
          integrationId: type('string | null').describe("ID of the repository's integration"),
          provider: type(
            type({
              key: type('string').describe('Key of the integration provider, such as github'),
              slug: type('string').describe('Slug of the integration provider, same as key'),
              name: type('string').describe('Display name of the integration provider'),
              canAdd: type('boolean').describe(
                'Whether the integration can be installed from Sentry',
              ),
              canDisable: type('boolean').describe(
                'Whether the integration must be uninstalled from the provider instead of in Sentry',
              ),
              features: type('string[]').describe(
                'Features the integration provider supports, such as issue-basic or commits',
              ),
              aspects: type({
                'alerts?': type(
                  type({
                    type: type('string').describe('Style of the alert, such as warning'),
                    icon: type('string').describe(
                      'Icon shown with the alert, such as icon-warning-sm',
                    ),
                    text: type('string').describe('Text of the alert, in Markdown'),
                  }),
                )
                  .array()
                  .describe('Alerts shown during setup'),
                'configure_integration?': type({
                  title: type('string').describe('Title of the configuration step'),
                }).describe('Configuration step after install'),
                'directEnable?': type('boolean').describe(
                  'Whether the integration is enabled without an install flow',
                ),
                'disable_dialog?': type({
                  actionText: type('string').describe("Label of the dialog's confirm button"),
                  body: type('string').describe('Text of the dialog'),
                }).describe('Dialog shown before the integration is disabled'),
                'externalInstall?': type({
                  url: type('string').describe(
                    'URL to install the integration from, such as a marketplace',
                  ),
                  buttonText: type('string').describe('Label of the install button'),
                  noticeText: type('string').describe('Notice shown before the user leaves Sentry'),
                }).describe("Where to install the integration when it's installed outside Sentry"),
                'removal_dialog?': type({
                  actionText: type('string').describe("Label of the dialog's confirm button"),
                  body: type('string').describe('Text of the dialog'),
                }).describe('Dialog shown before the integration is removed'),
              }).describe(
                'Extra provider details shown during setup, such as alerts and configuration instructions',
              ),
            }),
          )
            .or('null')
            .describe("Provider of the repository's integration"),
          stackRoot: type('string').describe('Stack trace path prefix that the mapping replaces'),
          sourceRoot: type('string').describe(
            'Repository path prefix that replaces the stack root',
          ),
          defaultBranch: type('string | null').describe('Branch to link source files on'),
          automaticallyGenerated: type('boolean').describe(
            'Whether Sentry created the mapping automatically',
          ),
          hasCodeOwner: type('boolean').describe(
            'Whether the mapping has a CODEOWNERS file linked',
          ),
        }).describe(
          'Code mapping of the CODEOWNERS file. Only set when expand includes codeMapping',
        ),
        'ownershipSyntax?': type('string').describe(
          'CODEOWNERS rules translated to Sentry ownership rules. Only set when expand includes ownershipSyntax',
        ),
        'errors?': type({
          missing_user_emails: type('string[]').describe(
            'Email owners in the CODEOWNERS file with no matching Sentry user',
          ),
          missing_external_users: type('string[]').describe(
            'User owners in the CODEOWNERS file with no external user mapping',
          ),
          missing_external_teams: type('string[]').describe(
            'Team owners in the CODEOWNERS file with no external team mapping',
          ),
          teams_without_access: type('string[]').describe(
            "Teams in the CODEOWNERS file that don't have access to the project",
          ),
          users_without_access: type('string[]').describe(
            "Users in the CODEOWNERS file who aren't members of a team with access to the project",
          ),
        }).describe(
          "Owners that couldn't be associated, by reason. Only set when expand includes errors",
        ),
        'schema?': type(
          type({
            $version: type('number.integer').describe('Version of the ownership rules schema'),
            rules: type(
              type({
                matcher: type({
                  type: type('string').describe(
                    'What the rule matches on, path, module, url, codeowners or tags.<key>',
                  ),
                  pattern: type('string').describe('Pattern the value is matched against'),
                }).describe('What the rule matches'),
                owners: type(
                  type({
                    type: type('string').describe('Whether the owner is a user or a team'),
                    name: type('string').describe('Email of the user, or slug of the team'),
                    'id?': type('string').describe(
                      'ID of the user or team. Only set when the owner was resolved',
                    ),
                  }).describe(
                    'Owner as it appears in the API response (after identifier->name rename).',
                  ),
                )
                  .array()
                  .describe('Owners the rule assigns'),
              }),
            )
              .array()
              .describe('Ownership rules, in order'),
          }),
        )
          .or(
            type({}).describe(
              'Legacy CODEOWNERS records can have an empty schema before it is built.',
            ),
          )
          .describe(
            'Parsed rules of the CODEOWNERS file. Only set when expand includes hasTargetingContext',
          ),
        'codeOwnersUrl?': type('string').describe(
          'URL of the CODEOWNERS file in the repository, or unknown. Only set when expand includes hasTargetingContext',
        ),
        id: type('string').describe('ID of the CODEOWNERS record'),
        raw: type('string').describe('Contents of the CODEOWNERS file'),
        dateCreated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the CODEOWNERS file was added (ISO 8601)'),
        dateUpdated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the record was last updated (ISO 8601)'),
        dateSynced: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'When the file was last synced from the repository (ISO 8601). Null when it was never synced',
          ),
        codeMappingId: type('string').describe('ID of the code mapping of the CODEOWNERS file'),
        provider: type('string').describe(
          "Provider of the repository's integration, such as github, or unknown",
        ),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsOrganizationIdOrSlugProjectIdOrSlugCodeowners = os
  .route({
    method: 'POST',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/codeowners/',
    tags: ['Projects'],
    summary: 'Create a CODEOWNERS Configuration for a Project',
    description: 'Create a CODEOWNERS configuration for a project.',
    successStatus: 201,
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      raw: type('string').describe('The raw contents of the CODEOWNERS file.'),
      codeMappingId: type('string').describe(
        'The ID of the code mapping used to translate repository paths to stack trace paths.',
      ),
    }),
  )
  .output(
    type({
      'codeMapping?': type({
        id: type('string').describe('ID of the code mapping'),
        projectId: type('string').describe('ID of the project'),
        projectSlug: type('string').describe('Slug of the project'),
        repoId: type('string').describe('ID of the repository'),
        repoName: type('string').describe('Name of the repository'),
        integrationId: type('string | null').describe("ID of the repository's integration"),
        provider: type(
          type({
            key: type('string').describe('Key of the integration provider, such as github'),
            slug: type('string').describe('Slug of the integration provider, same as key'),
            name: type('string').describe('Display name of the integration provider'),
            canAdd: type('boolean').describe(
              'Whether the integration can be installed from Sentry',
            ),
            canDisable: type('boolean').describe(
              'Whether the integration must be uninstalled from the provider instead of in Sentry',
            ),
            features: type('string[]').describe(
              'Features the integration provider supports, such as issue-basic or commits',
            ),
            aspects: type({
              'alerts?': type(
                type({
                  type: type('string').describe('Style of the alert, such as warning'),
                  icon: type('string').describe(
                    'Icon shown with the alert, such as icon-warning-sm',
                  ),
                  text: type('string').describe('Text of the alert, in Markdown'),
                }),
              )
                .array()
                .describe('Alerts shown during setup'),
              'configure_integration?': type({
                title: type('string').describe('Title of the configuration step'),
              }).describe('Configuration step after install'),
              'directEnable?': type('boolean').describe(
                'Whether the integration is enabled without an install flow',
              ),
              'disable_dialog?': type({
                actionText: type('string').describe("Label of the dialog's confirm button"),
                body: type('string').describe('Text of the dialog'),
              }).describe('Dialog shown before the integration is disabled'),
              'externalInstall?': type({
                url: type('string').describe(
                  'URL to install the integration from, such as a marketplace',
                ),
                buttonText: type('string').describe('Label of the install button'),
                noticeText: type('string').describe('Notice shown before the user leaves Sentry'),
              }).describe("Where to install the integration when it's installed outside Sentry"),
              'removal_dialog?': type({
                actionText: type('string').describe("Label of the dialog's confirm button"),
                body: type('string').describe('Text of the dialog'),
              }).describe('Dialog shown before the integration is removed'),
            }).describe(
              'Extra provider details shown during setup, such as alerts and configuration instructions',
            ),
          }),
        )
          .or('null')
          .describe("Provider of the repository's integration"),
        stackRoot: type('string').describe('Stack trace path prefix that the mapping replaces'),
        sourceRoot: type('string').describe('Repository path prefix that replaces the stack root'),
        defaultBranch: type('string | null').describe('Branch to link source files on'),
        automaticallyGenerated: type('boolean').describe(
          'Whether Sentry created the mapping automatically',
        ),
        hasCodeOwner: type('boolean').describe('Whether the mapping has a CODEOWNERS file linked'),
      }).describe('Code mapping of the CODEOWNERS file. Only set when expand includes codeMapping'),
      'ownershipSyntax?': type('string').describe(
        'CODEOWNERS rules translated to Sentry ownership rules. Only set when expand includes ownershipSyntax',
      ),
      'errors?': type({
        missing_user_emails: type('string[]').describe(
          'Email owners in the CODEOWNERS file with no matching Sentry user',
        ),
        missing_external_users: type('string[]').describe(
          'User owners in the CODEOWNERS file with no external user mapping',
        ),
        missing_external_teams: type('string[]').describe(
          'Team owners in the CODEOWNERS file with no external team mapping',
        ),
        teams_without_access: type('string[]').describe(
          "Teams in the CODEOWNERS file that don't have access to the project",
        ),
        users_without_access: type('string[]').describe(
          "Users in the CODEOWNERS file who aren't members of a team with access to the project",
        ),
      }).describe(
        "Owners that couldn't be associated, by reason. Only set when expand includes errors",
      ),
      'schema?': type(
        type({
          $version: type('number.integer').describe('Version of the ownership rules schema'),
          rules: type(
            type({
              matcher: type({
                type: type('string').describe(
                  'What the rule matches on, path, module, url, codeowners or tags.<key>',
                ),
                pattern: type('string').describe('Pattern the value is matched against'),
              }).describe('What the rule matches'),
              owners: type(
                type({
                  type: type('string').describe('Whether the owner is a user or a team'),
                  name: type('string').describe('Email of the user, or slug of the team'),
                  'id?': type('string').describe(
                    'ID of the user or team. Only set when the owner was resolved',
                  ),
                }).describe(
                  'Owner as it appears in the API response (after identifier->name rename).',
                ),
              )
                .array()
                .describe('Owners the rule assigns'),
            }),
          )
            .array()
            .describe('Ownership rules, in order'),
        }),
      )
        .or(
          type({}).describe(
            'Legacy CODEOWNERS records can have an empty schema before it is built.',
          ),
        )
        .describe(
          'Parsed rules of the CODEOWNERS file. Only set when expand includes hasTargetingContext',
        ),
      'codeOwnersUrl?': type('string').describe(
        'URL of the CODEOWNERS file in the repository, or unknown. Only set when expand includes hasTargetingContext',
      ),
      id: type('string').describe('ID of the CODEOWNERS record'),
      raw: type('string').describe('Contents of the CODEOWNERS file'),
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the CODEOWNERS file was added (ISO 8601)'),
      dateUpdated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the record was last updated (ISO 8601)'),
      dateSynced: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'When the file was last synced from the repository (ISO 8601). Null when it was never synced',
        ),
      codeMappingId: type('string').describe('ID of the code mapping of the CODEOWNERS file'),
      provider: type('string').describe(
        "Provider of the repository's integration, such as github, or unknown",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersId = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/codeowners/{codeowners_id}/',
    tags: ['Projects'],
    summary: "Retrieve a Project's CODEOWNERS Configuration",
    description: 'Return a single CODEOWNERS configuration.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      codeowners_id: type('string'),
    }),
  )
  .output(
    type({
      'codeMapping?': type({
        id: type('string').describe('ID of the code mapping'),
        projectId: type('string').describe('ID of the project'),
        projectSlug: type('string').describe('Slug of the project'),
        repoId: type('string').describe('ID of the repository'),
        repoName: type('string').describe('Name of the repository'),
        integrationId: type('string | null').describe("ID of the repository's integration"),
        provider: type(
          type({
            key: type('string').describe('Key of the integration provider, such as github'),
            slug: type('string').describe('Slug of the integration provider, same as key'),
            name: type('string').describe('Display name of the integration provider'),
            canAdd: type('boolean').describe(
              'Whether the integration can be installed from Sentry',
            ),
            canDisable: type('boolean').describe(
              'Whether the integration must be uninstalled from the provider instead of in Sentry',
            ),
            features: type('string[]').describe(
              'Features the integration provider supports, such as issue-basic or commits',
            ),
            aspects: type({
              'alerts?': type(
                type({
                  type: type('string').describe('Style of the alert, such as warning'),
                  icon: type('string').describe(
                    'Icon shown with the alert, such as icon-warning-sm',
                  ),
                  text: type('string').describe('Text of the alert, in Markdown'),
                }),
              )
                .array()
                .describe('Alerts shown during setup'),
              'configure_integration?': type({
                title: type('string').describe('Title of the configuration step'),
              }).describe('Configuration step after install'),
              'directEnable?': type('boolean').describe(
                'Whether the integration is enabled without an install flow',
              ),
              'disable_dialog?': type({
                actionText: type('string').describe("Label of the dialog's confirm button"),
                body: type('string').describe('Text of the dialog'),
              }).describe('Dialog shown before the integration is disabled'),
              'externalInstall?': type({
                url: type('string').describe(
                  'URL to install the integration from, such as a marketplace',
                ),
                buttonText: type('string').describe('Label of the install button'),
                noticeText: type('string').describe('Notice shown before the user leaves Sentry'),
              }).describe("Where to install the integration when it's installed outside Sentry"),
              'removal_dialog?': type({
                actionText: type('string').describe("Label of the dialog's confirm button"),
                body: type('string').describe('Text of the dialog'),
              }).describe('Dialog shown before the integration is removed'),
            }).describe(
              'Extra provider details shown during setup, such as alerts and configuration instructions',
            ),
          }),
        )
          .or('null')
          .describe("Provider of the repository's integration"),
        stackRoot: type('string').describe('Stack trace path prefix that the mapping replaces'),
        sourceRoot: type('string').describe('Repository path prefix that replaces the stack root'),
        defaultBranch: type('string | null').describe('Branch to link source files on'),
        automaticallyGenerated: type('boolean').describe(
          'Whether Sentry created the mapping automatically',
        ),
        hasCodeOwner: type('boolean').describe('Whether the mapping has a CODEOWNERS file linked'),
      }).describe('Code mapping of the CODEOWNERS file. Only set when expand includes codeMapping'),
      'ownershipSyntax?': type('string').describe(
        'CODEOWNERS rules translated to Sentry ownership rules. Only set when expand includes ownershipSyntax',
      ),
      'errors?': type({
        missing_user_emails: type('string[]').describe(
          'Email owners in the CODEOWNERS file with no matching Sentry user',
        ),
        missing_external_users: type('string[]').describe(
          'User owners in the CODEOWNERS file with no external user mapping',
        ),
        missing_external_teams: type('string[]').describe(
          'Team owners in the CODEOWNERS file with no external team mapping',
        ),
        teams_without_access: type('string[]').describe(
          "Teams in the CODEOWNERS file that don't have access to the project",
        ),
        users_without_access: type('string[]').describe(
          "Users in the CODEOWNERS file who aren't members of a team with access to the project",
        ),
      }).describe(
        "Owners that couldn't be associated, by reason. Only set when expand includes errors",
      ),
      'schema?': type(
        type({
          $version: type('number.integer').describe('Version of the ownership rules schema'),
          rules: type(
            type({
              matcher: type({
                type: type('string').describe(
                  'What the rule matches on, path, module, url, codeowners or tags.<key>',
                ),
                pattern: type('string').describe('Pattern the value is matched against'),
              }).describe('What the rule matches'),
              owners: type(
                type({
                  type: type('string').describe('Whether the owner is a user or a team'),
                  name: type('string').describe('Email of the user, or slug of the team'),
                  'id?': type('string').describe(
                    'ID of the user or team. Only set when the owner was resolved',
                  ),
                }).describe(
                  'Owner as it appears in the API response (after identifier->name rename).',
                ),
              )
                .array()
                .describe('Owners the rule assigns'),
            }),
          )
            .array()
            .describe('Ownership rules, in order'),
        }),
      )
        .or(
          type({}).describe(
            'Legacy CODEOWNERS records can have an empty schema before it is built.',
          ),
        )
        .describe(
          'Parsed rules of the CODEOWNERS file. Only set when expand includes hasTargetingContext',
        ),
      'codeOwnersUrl?': type('string').describe(
        'URL of the CODEOWNERS file in the repository, or unknown. Only set when expand includes hasTargetingContext',
      ),
      id: type('string').describe('ID of the CODEOWNERS record'),
      raw: type('string').describe('Contents of the CODEOWNERS file'),
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the CODEOWNERS file was added (ISO 8601)'),
      dateUpdated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the record was last updated (ISO 8601)'),
      dateSynced: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'When the file was last synced from the repository (ISO 8601). Null when it was never synced',
        ),
      codeMappingId: type('string').describe('ID of the code mapping of the CODEOWNERS file'),
      provider: type('string').describe(
        "Provider of the repository's integration, such as github, or unknown",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersId = os
  .route({
    method: 'PUT',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/codeowners/{codeowners_id}/',
    tags: ['Projects'],
    summary: "Update a Project's CODEOWNERS Configuration",
    description: 'Update a CODEOWNERS configuration.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      codeowners_id: type('string'),
      'raw?': type('string').describe('The raw contents of the CODEOWNERS file.'),
      'codeMappingId?': type('string').describe(
        'The ID of the code mapping used to translate repository paths to stack trace paths.',
      ),
    }),
  )
  .output(
    type({
      'codeMapping?': type({
        id: type('string').describe('ID of the code mapping'),
        projectId: type('string').describe('ID of the project'),
        projectSlug: type('string').describe('Slug of the project'),
        repoId: type('string').describe('ID of the repository'),
        repoName: type('string').describe('Name of the repository'),
        integrationId: type('string | null').describe("ID of the repository's integration"),
        provider: type(
          type({
            key: type('string').describe('Key of the integration provider, such as github'),
            slug: type('string').describe('Slug of the integration provider, same as key'),
            name: type('string').describe('Display name of the integration provider'),
            canAdd: type('boolean').describe(
              'Whether the integration can be installed from Sentry',
            ),
            canDisable: type('boolean').describe(
              'Whether the integration must be uninstalled from the provider instead of in Sentry',
            ),
            features: type('string[]').describe(
              'Features the integration provider supports, such as issue-basic or commits',
            ),
            aspects: type({
              'alerts?': type(
                type({
                  type: type('string').describe('Style of the alert, such as warning'),
                  icon: type('string').describe(
                    'Icon shown with the alert, such as icon-warning-sm',
                  ),
                  text: type('string').describe('Text of the alert, in Markdown'),
                }),
              )
                .array()
                .describe('Alerts shown during setup'),
              'configure_integration?': type({
                title: type('string').describe('Title of the configuration step'),
              }).describe('Configuration step after install'),
              'directEnable?': type('boolean').describe(
                'Whether the integration is enabled without an install flow',
              ),
              'disable_dialog?': type({
                actionText: type('string').describe("Label of the dialog's confirm button"),
                body: type('string').describe('Text of the dialog'),
              }).describe('Dialog shown before the integration is disabled'),
              'externalInstall?': type({
                url: type('string').describe(
                  'URL to install the integration from, such as a marketplace',
                ),
                buttonText: type('string').describe('Label of the install button'),
                noticeText: type('string').describe('Notice shown before the user leaves Sentry'),
              }).describe("Where to install the integration when it's installed outside Sentry"),
              'removal_dialog?': type({
                actionText: type('string').describe("Label of the dialog's confirm button"),
                body: type('string').describe('Text of the dialog'),
              }).describe('Dialog shown before the integration is removed'),
            }).describe(
              'Extra provider details shown during setup, such as alerts and configuration instructions',
            ),
          }),
        )
          .or('null')
          .describe("Provider of the repository's integration"),
        stackRoot: type('string').describe('Stack trace path prefix that the mapping replaces'),
        sourceRoot: type('string').describe('Repository path prefix that replaces the stack root'),
        defaultBranch: type('string | null').describe('Branch to link source files on'),
        automaticallyGenerated: type('boolean').describe(
          'Whether Sentry created the mapping automatically',
        ),
        hasCodeOwner: type('boolean').describe('Whether the mapping has a CODEOWNERS file linked'),
      }).describe('Code mapping of the CODEOWNERS file. Only set when expand includes codeMapping'),
      'ownershipSyntax?': type('string').describe(
        'CODEOWNERS rules translated to Sentry ownership rules. Only set when expand includes ownershipSyntax',
      ),
      'errors?': type({
        missing_user_emails: type('string[]').describe(
          'Email owners in the CODEOWNERS file with no matching Sentry user',
        ),
        missing_external_users: type('string[]').describe(
          'User owners in the CODEOWNERS file with no external user mapping',
        ),
        missing_external_teams: type('string[]').describe(
          'Team owners in the CODEOWNERS file with no external team mapping',
        ),
        teams_without_access: type('string[]').describe(
          "Teams in the CODEOWNERS file that don't have access to the project",
        ),
        users_without_access: type('string[]').describe(
          "Users in the CODEOWNERS file who aren't members of a team with access to the project",
        ),
      }).describe(
        "Owners that couldn't be associated, by reason. Only set when expand includes errors",
      ),
      'schema?': type(
        type({
          $version: type('number.integer').describe('Version of the ownership rules schema'),
          rules: type(
            type({
              matcher: type({
                type: type('string').describe(
                  'What the rule matches on, path, module, url, codeowners or tags.<key>',
                ),
                pattern: type('string').describe('Pattern the value is matched against'),
              }).describe('What the rule matches'),
              owners: type(
                type({
                  type: type('string').describe('Whether the owner is a user or a team'),
                  name: type('string').describe('Email of the user, or slug of the team'),
                  'id?': type('string').describe(
                    'ID of the user or team. Only set when the owner was resolved',
                  ),
                }).describe(
                  'Owner as it appears in the API response (after identifier->name rename).',
                ),
              )
                .array()
                .describe('Owners the rule assigns'),
            }),
          )
            .array()
            .describe('Ownership rules, in order'),
        }),
      )
        .or(
          type({}).describe(
            'Legacy CODEOWNERS records can have an empty schema before it is built.',
          ),
        )
        .describe(
          'Parsed rules of the CODEOWNERS file. Only set when expand includes hasTargetingContext',
        ),
      'codeOwnersUrl?': type('string').describe(
        'URL of the CODEOWNERS file in the repository, or unknown. Only set when expand includes hasTargetingContext',
      ),
      id: type('string').describe('ID of the CODEOWNERS record'),
      raw: type('string').describe('Contents of the CODEOWNERS file'),
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the CODEOWNERS file was added (ISO 8601)'),
      dateUpdated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the record was last updated (ISO 8601)'),
      dateSynced: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe(
          'When the file was last synced from the repository (ISO 8601). Null when it was never synced',
        ),
      codeMappingId: type('string').describe('ID of the code mapping of the CODEOWNERS file'),
      provider: type('string').describe(
        "Provider of the repository's integration, such as github, or unknown",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsOrganizationIdOrSlugProjectIdOrSlugCodeownersCodeownersId = os
  .route({
    method: 'DELETE',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/codeowners/{codeowners_id}/',
    tags: ['Projects'],
    summary: "Delete a Project's CODEOWNERS Configuration",
    description: 'Delete a CODEOWNERS configuration.',
    successStatus: 204,
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      codeowners_id: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFilters = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/custom-inbound-filters/',
    tags: ['Projects'],
    description:
      '**Experimental:** This API is under active development and may change.\n\nList the custom inbound filters configured for a project.',
  })
  .input(type({ organization_id_or_slug: type('string'), project_id_or_slug: type('string') }))
  .output(
    type(
      type({
        id: type('string').describe('The ID of the filter.'),
        dataType: type("'all' | 'error' | 'log' | 'metric' | 'span'").describe(
          'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
        ),
        conditions: type(
          type({
            type: type(
              "'error_type' | 'error_message' | 'log_message' | 'metric_name' | 'release' | 'environment' | 'ip_address' | 'geo_country_code'",
            ).describe(
              'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
            ),
            'operator?': type(
              "'glob' | 'equals' | 'starts_with' | 'contains' | 'ends_with' | 'does_not_start_with' | 'does_not_contain' | 'does_not_end_with' | 'cidr' | 'not_cidr' | 'gt' | 'gte' | 'lt' | 'lte'",
            ).describe(
              'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
            ),
            value: type('string[]').describe(
              'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
            ),
          }),
        )
          .array()
          .describe(
            "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
          ),
        dateCreated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the filter was created.'),
        dateUpdated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the filter was last changed.'),
        legacyFilter: type('string | null').describe(
          'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
        ),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe('A human-readable label for the filter.'),
        'active?': type('boolean').describe(
          'Whether the filter drops matching data. An inactive filter is kept but ignored.',
        ),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFilters = os
  .route({
    method: 'POST',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/custom-inbound-filters/',
    tags: ['Projects'],
    description:
      '**Experimental:** This API is under active development and may change.\n\nCreate a custom inbound filter for a project.',
    successStatus: 201,
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      id: type('string').describe('The ID of the filter.'),
      dataType: type("'all' | 'error' | 'log' | 'metric' | 'span'").describe(
        'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
      ),
      conditions: type(
        type({
          type: type(
            "'error_type' | 'error_message' | 'log_message' | 'metric_name' | 'release' | 'environment' | 'ip_address' | 'geo_country_code'",
          ).describe(
            'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
          ),
          'operator?': type(
            "'glob' | 'equals' | 'starts_with' | 'contains' | 'ends_with' | 'does_not_start_with' | 'does_not_contain' | 'does_not_end_with' | 'cidr' | 'not_cidr' | 'gt' | 'gte' | 'lt' | 'lte'",
          ).describe(
            'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
          ),
          value: type('string[]').describe(
            'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
          ),
        }),
      )
        .array()
        .describe(
          "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
        ),
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the filter was created.'),
      dateUpdated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the filter was last changed.'),
      legacyFilter: type('string | null').describe(
        'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
      ),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      )
        .or('null')
        .describe('A human-readable label for the filter.'),
      'active?': type('boolean').describe(
        'Whether the filter drops matching data. An inactive filter is kept but ignored.',
      ),
    }),
  )
  .output(
    type({
      id: type('string').describe('The ID of the filter.'),
      dataType: type("'all' | 'error' | 'log' | 'metric' | 'span'").describe(
        'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
      ),
      conditions: type(
        type({
          type: type(
            "'error_type' | 'error_message' | 'log_message' | 'metric_name' | 'release' | 'environment' | 'ip_address' | 'geo_country_code'",
          ).describe(
            'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
          ),
          'operator?': type(
            "'glob' | 'equals' | 'starts_with' | 'contains' | 'ends_with' | 'does_not_start_with' | 'does_not_contain' | 'does_not_end_with' | 'cidr' | 'not_cidr' | 'gt' | 'gte' | 'lt' | 'lte'",
          ).describe(
            'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
          ),
          value: type('string[]').describe(
            'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
          ),
        }),
      )
        .array()
        .describe(
          "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
        ),
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the filter was created.'),
      dateUpdated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the filter was last changed.'),
      legacyFilter: type('string | null').describe(
        'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
      ),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      )
        .or('null')
        .describe('A human-readable label for the filter.'),
      'active?': type('boolean').describe(
        'Whether the filter drops matching data. An inactive filter is kept but ignored.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterId = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/custom-inbound-filters/{filter_id}/',
    tags: ['Projects'],
    description:
      '**Experimental:** This API is under active development and may change.\n\nRetrieve a single custom inbound filter.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      filter_id: type('string'),
    }),
  )
  .output(
    type({
      id: type('string').describe('The ID of the filter.'),
      dataType: type("'all' | 'error' | 'log' | 'metric' | 'span'").describe(
        'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
      ),
      conditions: type(
        type({
          type: type(
            "'error_type' | 'error_message' | 'log_message' | 'metric_name' | 'release' | 'environment' | 'ip_address' | 'geo_country_code'",
          ).describe(
            'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
          ),
          'operator?': type(
            "'glob' | 'equals' | 'starts_with' | 'contains' | 'ends_with' | 'does_not_start_with' | 'does_not_contain' | 'does_not_end_with' | 'cidr' | 'not_cidr' | 'gt' | 'gte' | 'lt' | 'lte'",
          ).describe(
            'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
          ),
          value: type('string[]').describe(
            'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
          ),
        }),
      )
        .array()
        .describe(
          "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
        ),
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the filter was created.'),
      dateUpdated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the filter was last changed.'),
      legacyFilter: type('string | null').describe(
        'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
      ),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      )
        .or('null')
        .describe('A human-readable label for the filter.'),
      'active?': type('boolean').describe(
        'Whether the filter drops matching data. An inactive filter is kept but ignored.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterId = os
  .route({
    method: 'PUT',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/custom-inbound-filters/{filter_id}/',
    tags: ['Projects'],
    description:
      "**Experimental:** This API is under active development and may change.\n\nUpdate a custom inbound filter's name, active state, or conditions.",
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      filter_id: type('string'),
      id: type('string').describe('The ID of the filter.'),
      dataType: type("'all' | 'error' | 'log' | 'metric' | 'span'").describe(
        'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
      ),
      conditions: type(
        type({
          type: type(
            "'error_type' | 'error_message' | 'log_message' | 'metric_name' | 'release' | 'environment' | 'ip_address' | 'geo_country_code'",
          ).describe(
            'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
          ),
          'operator?': type(
            "'glob' | 'equals' | 'starts_with' | 'contains' | 'ends_with' | 'does_not_start_with' | 'does_not_contain' | 'does_not_end_with' | 'cidr' | 'not_cidr' | 'gt' | 'gte' | 'lt' | 'lte'",
          ).describe(
            'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
          ),
          value: type('string[]').describe(
            'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
          ),
        }),
      )
        .array()
        .describe(
          "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
        ),
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the filter was created.'),
      dateUpdated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the filter was last changed.'),
      legacyFilter: type('string | null').describe(
        'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
      ),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      )
        .or('null')
        .describe('A human-readable label for the filter.'),
      'active?': type('boolean').describe(
        'Whether the filter drops matching data. An inactive filter is kept but ignored.',
      ),
    }),
  )
  .output(
    type({
      id: type('string').describe('The ID of the filter.'),
      dataType: type("'all' | 'error' | 'log' | 'metric' | 'span'").describe(
        'The data the filter matches against. `all` is the catch-all: it filters every data type Sentry ingests, including ones added later, and accepts only the conditions that every data type carries a field for.\n\n* `all`\n* `error`\n* `log`\n* `metric`\n* `span`',
      ),
      conditions: type(
        type({
          type: type(
            "'error_type' | 'error_message' | 'log_message' | 'metric_name' | 'release' | 'environment' | 'ip_address' | 'geo_country_code'",
          ).describe(
            'The field the condition matches against. Every `dataType` accepts `release`, `environment` and `ip_address`. In addition, `error` accepts `error_type`, `error_message` and `geo_country_code`, `log` accepts `log_message`, and `metric` accepts `metric_name`. `span` and `all` accept no other types.\n\n* `error_type`\n* `error_message`\n* `log_message`\n* `metric_name`\n* `release`\n* `environment`\n* `ip_address`\n* `geo_country_code`',
          ),
          'operator?': type(
            "'glob' | 'equals' | 'starts_with' | 'contains' | 'ends_with' | 'does_not_start_with' | 'does_not_contain' | 'does_not_end_with' | 'cidr' | 'not_cidr' | 'gt' | 'gte' | 'lt' | 'lte'",
          ).describe(
            'How the field compares to `value`. `glob` matches the field against each value as a glob pattern. `equals`, `starts_with`, `contains` and `ends_with` match the field against each value case-insensitively, with every character read literally; `does_not_start_with`, `does_not_contain` and `does_not_end_with` match when the field is set and no value does. `cidr` matches `ip_address` against each value as an address or a CIDR range, and `not_cidr` matches when no value does. `gt`, `gte`, `lt` and `lte` compare one value as a version and only apply to `release`.\n\n* `glob`\n* `equals`\n* `starts_with`\n* `contains`\n* `ends_with`\n* `does_not_start_with`\n* `does_not_contain`\n* `does_not_end_with`\n* `cidr`\n* `not_cidr`\n* `gt`\n* `gte`\n* `lt`\n* `lte`',
          ),
          value: type('string[]').describe(
            'The values the field is compared to. The condition matches when any value matches, so multiple values act as OR; a negated operator matches when none does. A version comparison takes one release with a version such as `1.2.0` or `myapp@1.2.0`. A comparison with a package only applies to releases of that package.',
          ),
        }),
      )
        .array()
        .describe(
          "Conditions are combined with AND: an event must match every condition to be filtered out. There is no OR between conditions, so e.g. two release conditions can express a range (`gte 2.0` and `lt 4.0`). To broaden matching, widen a condition's values or add separate filters.",
        ),
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the filter was created.'),
      dateUpdated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the filter was last changed.'),
      legacyFilter: type('string | null').describe(
        'Set on a filter that holds one of the filter lists of the project settings, to the id its outcomes are reported under. Such a filter keeps its data type and its one condition: only the name, the active flag and the condition values can change, and deleting it empties the list.',
      ),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      )
        .or('null')
        .describe('A human-readable label for the filter.'),
      'active?': type('boolean').describe(
        'Whether the filter drops matching data. An inactive filter is kept but ignored.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsOrganizationIdOrSlugProjectIdOrSlugCustomInboundFiltersFilterId = os
  .route({
    method: 'DELETE',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/custom-inbound-filters/{filter_id}/',
    tags: ['Projects'],
    description:
      '**Experimental:** This API is under active development and may change.\n\nDelete a custom inbound filter.',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      filter_id: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironments = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/environments/',
    tags: ['Environments'],
    summary: "List a Project's Environments",
    description: "Lists a project's environments.",
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      'visibility?': type("'all' | 'hidden' | 'visible'"),
    }),
  )
  .output(
    type(
      type({
        id: type('string')
          .and(/^[0-9]+$/)
          .describe('ID of the environment'),
        name: type('string').describe('Name of the environment'),
        isHidden: type('boolean').describe('Whether the environment is hidden in the project'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironments = os
  .route({
    method: 'PUT',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/environments/',
    tags: ['Environments'],
    description: "Bulk update the visibility for a project's environments.",
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      environmentNames: type('string[]')
        .and(type('unknown[] <= 1000'))
        .describe('List of environment names to update. Maximum 1000.'),
      isHidden: type('boolean').describe(
        'Specify `true` to hide or `false` to show the specified environments.',
      ),
    }),
  )
  .output(
    type(
      type({
        id: type('string')
          .and(/^[0-9]+$/)
          .describe('ID of the environment'),
        name: type('string').describe('Name of the environment'),
        isHidden: type('boolean').describe('Whether the environment is hidden in the project'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironment = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/environments/{environment}/',
    tags: ['Environments'],
    summary: 'Retrieve a Project Environment',
    description: 'Return details on a project environment.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      environment: type('string'),
    }),
  )
  .output(
    type({
      id: type('string')
        .and(/^[0-9]+$/)
        .describe('ID of the environment'),
      name: type('string').describe('Name of the environment'),
      isHidden: type('boolean').describe('Whether the environment is hidden in the project'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsOrganizationIdOrSlugProjectIdOrSlugEnvironmentsEnvironment = os
  .route({
    method: 'PUT',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/environments/{environment}/',
    tags: ['Environments'],
    summary: 'Update a Project Environment',
    description: 'Update the visibility for a project environment.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      environment: type('string'),
      isHidden: type('boolean').describe(
        'Specify `true` to make the environment visible or `false` to make the environment hidden.',
      ),
    }),
  )
  .output(
    type({
      id: type('string')
        .and(/^[0-9]+$/)
        .describe('ID of the environment'),
      name: type('string').describe('Name of the environment'),
      isHidden: type('boolean').describe('Whether the environment is hidden in the project'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugEvents = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/events/',
    tags: ['Events'],
    summary: "List a Project's Error Events",
    description: 'Return a list of events bound to a project.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      'statsPeriod?': type('string'),
      'statsPeriodStart?': type('string'),
      'statsPeriodEnd?': type('string'),
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sample?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(
      type({
        id: type('string')
          .and(/^[0-9a-f]{32}$/)
          .describe('ID of the event'),
        'event.type': type('string').describe('Event type, such as error, default or transaction'),
        groupID: type(type('string').and(/^[0-9]+$/))
          .or('null')
          .describe('ID of the issue the event belongs to'),
        eventID: type('string')
          .and(/^[0-9a-f]{32}$/)
          .describe('ID of the event'),
        projectID: type('string')
          .and(/^[0-9]+$/)
          .describe('ID of the project the event belongs to'),
        message: type('string').describe('Event message'),
        title: type('string').describe('Event title'),
        location: type('string | null').describe(
          'Source location of the event, such as a file and line',
        ),
        culprit: type('string | null').describe('Function or module that caused the event'),
        user: type(
          type({
            'id?': type('string | null').describe('ID the SDK sent for the user'),
            'email?': type('string | null').describe('Email address of the user'),
            'username?': type('string | null').describe('Username of the user'),
            'ip_address?': type('string | null').describe('IP address of the user'),
            'name?': type('string | null').describe('Name of the user'),
            'geo?': type(type({ '[string]': 'string' }))
              .or('null')
              .describe('Location of the user, with keys such as country_code, city and region'),
            'data?': type(type({ '[string]': 'unknown' }))
              .or('null')
              .describe('Extra data the SDK sent about the user'),
          }),
        )
          .or('null')
          .describe('User context of the event'),
        tags: type(
          type({
            'query?': type('string').describe(
              'Search query that matches this tag\'s user, such as user.email:"user@example.com". Only set for user tags',
            ),
            key: type('string').describe('Tag key'),
            value: type('string').describe('Tag value'),
          }),
        )
          .array()
          .describe('Tags attached to the event'),
        platform: type('string | null').describe(
          'Platform of the event, such as python or javascript',
        ),
        dateCreated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the event occurred (ISO 8601)'),
        crashFile: type('string | null').describe('Crash report attachment of the event, if any'),
        metadata: type({
          'title?': type('string').describe('Title of default and issue platform events'),
          'value?': type('string').describe('Exception value, or the subtitle of an issue'),
          'type?': type('string').describe('Exception type of error events'),
          'synthetic?': type('boolean').describe(
            'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
          ),
          'filename?': type('string').describe('File of the frame where the error happened'),
          'function?': type('string').describe('Function of the frame where the error happened'),
          'message?': type('string').describe('Message of default, security and feedback events'),
          'uri?': type('string').describe('URI that a CSP report blocked'),
          'directive?': type('string').describe('CSP directive that was violated'),
          'origin?': type('string').describe(
            'Host name of HPKP, Expect-CT and Expect-Staple reports',
          ),
          'name?': type('string').describe('Name of the person who sent user feedback'),
          'contact_email?': type('string').describe('Email of the person who sent user feedback'),
          'source?': type('string').describe('Where user feedback came from, such as a widget'),
          'in_app_frame_mix?': type('string').describe(
            'Whether the stacktrace has in-app frames, system frames or both',
          ),
          'stripped_crash?': type('boolean').describe(
            'Whether a crash report was dropped because the issue already stores the most allowed',
          ),
          'sdk?': type({
            name: type('string').describe('Name of the SDK, or unknown'),
            name_normalized: type('string').describe('Name of the SDK, normalized for grouping'),
          }).describe("SDK of the issue's first event"),
          'severity?': type('number').describe("Severity score of the issue's first event"),
          'severity_reason?': type('string').describe('Why the severity score is what it is'),
          'initial_priority?': type('number.integer').describe(
            'Priority the issue was created with',
          ),
        }).describe('Event metadata'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventId = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/events/{event_id}/',
    tags: ['Events'],
    summary: 'Retrieve an Event for a Project',
    description: 'Return details on an individual event.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      event_id: type('string').and(/^[0-9a-f]{32}$/),
      'environment?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'statsPeriod?': type('string'),
      'statsPeriodStart?': type('string'),
      'statsPeriodEnd?': type('string'),
      'collapse?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'adjacentEvents'[]"),
    }),
  )
  .output(
    type({
      id: type('string')
        .and(/^[0-9a-f]{32}$/)
        .describe('ID of the event'),
      groupID: type(type('string').and(/^[0-9]+$/))
        .or('null')
        .describe('ID of the issue the event belongs to'),
      eventID: type('string')
        .and(/^[0-9a-f]{32}$/)
        .describe('ID of the event'),
      projectID: type('string')
        .and(/^[0-9]+$/)
        .describe('ID of the project the event belongs to'),
      message: type('string | null').describe('Event message'),
      title: type('string').describe('Event title'),
      location: type('string | null').describe(
        'Source location of the event, such as a file and line',
      ),
      platform: type('string | null').describe(
        'Platform of the event, such as python or javascript',
      ),
      dateReceived: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When Sentry received the event (ISO 8601)'),
      size: type('number.integer | null').describe('Size of the event payload in bytes'),
      entries: type('unknown[]').describe(
        'Event interfaces, such as exception, breadcrumbs and request, each with a type and data',
      ),
      dist: type('string | null').describe('Distribution of the release the event was sent with'),
      packages: type({ '[string]': 'string | null' }).describe(
        'Modules loaded when the event occurred, keyed by module name with their versions',
      ),
      type: type(
        "'default' | 'error' | 'csp' | 'nel' | 'hpkp' | 'expectct' | 'expectstaple' | 'transaction' | 'generic' | 'feedback'",
      ).describe('Event type, such as error, default or transaction'),
      metadata: type({
        'title?': type('string').describe('Title of default and issue platform events'),
        'value?': type('string').describe('Exception value, or the subtitle of an issue'),
        'type?': type('string').describe('Exception type of error events'),
        'synthetic?': type('boolean').describe(
          'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
        ),
        'filename?': type('string').describe('File of the frame where the error happened'),
        'function?': type('string').describe('Function of the frame where the error happened'),
        'message?': type('string').describe('Message of default, security and feedback events'),
        'uri?': type('string').describe('URI that a CSP report blocked'),
        'directive?': type('string').describe('CSP directive that was violated'),
        'origin?': type('string').describe(
          'Host name of HPKP, Expect-CT and Expect-Staple reports',
        ),
        'name?': type('string').describe('Name of the person who sent user feedback'),
        'contact_email?': type('string').describe('Email of the person who sent user feedback'),
        'source?': type('string').describe('Where user feedback came from, such as a widget'),
        'in_app_frame_mix?': type('string').describe(
          'Whether the stacktrace has in-app frames, system frames or both',
        ),
        'stripped_crash?': type('boolean').describe(
          'Whether a crash report was dropped because the issue already stores the most allowed',
        ),
        'sdk?': type({
          name: type('string').describe('Name of the SDK, or unknown'),
          name_normalized: type('string').describe('Name of the SDK, normalized for grouping'),
        }).describe("SDK of the issue's first event"),
        'severity?': type('number').describe("Severity score of the issue's first event"),
        'severity_reason?': type('string').describe('Why the severity score is what it is'),
        'initial_priority?': type('number.integer').describe('Priority the issue was created with'),
      }).describe('Event metadata'),
      occurrence: type(
        type(
          type({
            id: type('string').describe('ID of the occurrence'),
            projectId: type('number.integer').describe('ID of the project'),
            eventId: type('string').describe('ID of the event the occurrence belongs to'),
            fingerprint: type('string[]').describe(
              'Fingerprint that groups the occurrence into an issue',
            ),
            issueTitle: type('string').describe('Title of the issue'),
            subtitle: type('string').describe('Subtitle of the issue'),
            resourceId: type('string | null').describe(
              'ID of the resource the occurrence is about, such as a monitor. Null when not set',
            ),
            evidenceDisplay: type(
              type({
                name: type('string').describe('Name of the evidence'),
                value: type('string').describe('Value of the evidence'),
                important: type('boolean').describe(
                  'Whether to show the evidence first. At most one evidence of an occurrence is important',
                ),
              }),
            )
              .array()
              .describe('Evidence to show on the issue'),
            detectionTime: type('number').describe(
              'When the problem was detected, as a Unix timestamp in seconds',
            ),
            level: type('string | null').describe(
              'Level of the occurrence, such as error or warning',
            ),
            culprit: type('string | null').describe('Culprit of the occurrence'),
            assignee: type('string | null').describe(
              'Actor the issue is assigned to, such as user:1 or team:1',
            ),
            priority: type('number.integer | null').describe(
              'Initial priority of the issue: 25 low, 50 medium or 75 high',
            ),
            type: type('8001').describe('Group type ID of metric issues, always 8001'),
            evidenceData: type({
              detectorId: type('number.integer').describe(
                'ID of the detector that created the occurrence',
              ),
              alertId: type('number.integer | null').describe(
                "ID of the metric alert rule the detector replaces. Null when there's none",
              ),
              value: type(
                type('number').or(
                  type({
                    value: type('number').describe(
                      'Metric value the anomaly detection model scored',
                    ),
                    sourceId: type('string').describe(
                      'ID of the data source that produced the value',
                    ),
                    subscriptionId: type('string').describe(
                      'ID of the query subscription that produced the value',
                    ),
                    timestamp: type('string').describe('When the value was measured'),
                  }),
                ),
              )
                .or('null | null')
                .describe(
                  'Metric value that triggered the detector, or the anomaly detection result for dynamic detectors',
                ),
              dataPacketSourceId: type('string').describe(
                'ID of the query subscription that sent the data',
              ),
              conditions: type(
                type({
                  id: type('number.integer').describe('ID of the detector condition'),
                  type: type('string').describe(
                    'Type of the condition, such as gt, lt or anomaly_detection',
                  ),
                  comparison: type('number')
                    .or(
                      type({
                        sensitivity: type("'low' | 'medium' | 'high'").describe(
                          'How sensitive the anomaly detection is',
                        ),
                        seasonality: type(
                          "'auto' | 'hourly' | 'daily' | 'weekly' | 'hourly_daily' | 'hourly_weekly' | 'hourly_daily_weekly' | 'daily_weekly'",
                        ).describe('Seasonality the anomaly detection model uses'),
                        thresholdType: type('0 | 1 | 2').describe(
                          'Direction of anomalies to detect: 0 above, 1 below, 2 above and below',
                        ),
                      }),
                    )
                    .describe(
                      'Threshold the value is compared with, or the anomaly detection settings for an anomaly_detection condition',
                    ),
                  conditionResult: type('number.integer').describe(
                    'Priority the detector reports when the condition matches: 0 ok, 25 low, 50 medium or 75 high',
                  ),
                }),
              )
                .array()
                .describe('Conditions of the detector'),
              config: type({
                detectionType: type("'static' | 'percent' | 'dynamic'").describe(
                  'How the detector evaluates the metric: static thresholds, percent change or dynamic anomaly detection',
                ),
                'comparisonDelta?': type('number.integer | null').describe(
                  'Time window in seconds that a percent change detector compares with',
                ),
              }).describe('Configuration of the detector'),
              dataSources: type(
                type({
                  id: type('string').describe('ID of the data source'),
                  organizationId: type('string').describe('ID of the organization'),
                  type: type('string').describe(
                    'Type of the data source, such as snuba_query_subscription',
                  ),
                  sourceId: type('string').describe(
                    'ID of the source object, such as the query subscription',
                  ),
                  queryObj: type({
                    id: type('string').describe('ID of the query subscription'),
                    status: type('number.integer').describe(
                      'Status of the subscription: 0 active, 1 creating, 2 updating, 3 deleting or 4 disabled',
                    ),
                    subscription: type('string | null').describe(
                      "ID of the subscription in Snuba. Null while it's being created",
                    ),
                    snubaQuery: type({
                      id: type('string').describe('ID of the query'),
                      dataset: type('string').describe(
                        'Dataset the query runs on, such as events or events_analytics_platform',
                      ),
                      query: type('string').describe('Search query that filters the data'),
                      aggregate: type('string').describe(
                        'Aggregate function the query computes, such as count()',
                      ),
                      timeWindow: type('number.integer').describe(
                        'Time window of the query in seconds',
                      ),
                      environment: type('string | null').describe(
                        'Environment the query is limited to. Null for all environments',
                      ),
                      eventTypes: type('string[]').describe(
                        'Event types the query includes, such as error or transaction',
                      ),
                      extrapolationMode: type('string | null').describe(
                        'How sampled data is extrapolated, unknown, none, client_and_server_weighted or server_weighted. Null when not set',
                      ),
                    }).describe('Query the subscription runs'),
                  }).describe('Query subscription the data source reads'),
                }),
              )
                .array()
                .describe('Data sources of the detector'),
            }).describe('Detector and query that created the occurrence'),
          }).describe(
            'A metric issue occurrence. `evidenceData` describes the detector and query that fired.',
          ),
        ).or(
          type({
            id: type('string').describe('ID of the occurrence'),
            projectId: type('number.integer').describe('ID of the project'),
            eventId: type('string').describe('ID of the event the occurrence belongs to'),
            fingerprint: type('string[]').describe(
              'Fingerprint that groups the occurrence into an issue',
            ),
            issueTitle: type('string').describe('Title of the issue'),
            subtitle: type('string').describe('Subtitle of the issue'),
            resourceId: type('string | null').describe(
              'ID of the resource the occurrence is about, such as a monitor. Null when not set',
            ),
            evidenceDisplay: type(
              type({
                name: type('string').describe('Name of the evidence'),
                value: type('string').describe('Value of the evidence'),
                important: type('boolean').describe(
                  'Whether to show the evidence first. At most one evidence of an occurrence is important',
                ),
              }),
            )
              .array()
              .describe('Evidence to show on the issue'),
            detectionTime: type('number').describe(
              'When the problem was detected, as a Unix timestamp in seconds',
            ),
            level: type('string | null').describe(
              'Level of the occurrence, such as error or warning',
            ),
            culprit: type('string | null').describe('Culprit of the occurrence'),
            assignee: type('string | null').describe(
              'Actor the issue is assigned to, such as user:1 or team:1',
            ),
            priority: type('number.integer | null').describe(
              'Initial priority of the issue: 25 low, 50 medium or 75 high',
            ),
            type: type('number.integer').describe('Group type ID of the occurrence'),
            evidenceData: type({ '[string]': 'unknown' }).describe(
              'Data of the occurrence. Its keys depend on the group type',
            ),
          }).describe('An issue occurrence of any type. `evidenceData` keys are camelCase.'),
        ),
      )
        .or('null | null')
        .describe(
          'Issue occurrence data for events in non-error issues, such as performance issues. Null otherwise',
        ),
      _meta: type({ '[string]': 'unknown' }).describe(
        "Metadata about changes Sentry made to the event's fields, such as data scrubbing or trimming",
      ),
      user: type(
        type({
          'id?': type('string | null').describe('ID the SDK sent for the user'),
          'email?': type('string | null').describe('Email address of the user'),
          'username?': type('string | null').describe('Username of the user'),
          'ip_address?': type('string | null').describe('IP address of the user'),
          'name?': type('string | null').describe('Name of the user'),
          'geo?': type(type({ '[string]': 'string' }))
            .or('null')
            .describe('Location of the user, with keys such as country_code, city and region'),
          'data?': type(type({ '[string]': 'unknown' }))
            .or('null')
            .describe('Extra data the SDK sent about the user'),
        }),
      )
        .or('null')
        .describe('User context of the event'),
      tags: type(
        type({
          'query?': type('string').describe(
            'Search query that matches this tag\'s user, such as user.email:"user@example.com". Only set for user tags',
          ),
          key: type('string').describe('Tag key'),
          value: type('string').describe('Tag value'),
        }),
      )
        .array()
        .describe('Tags attached to the event'),
      contexts: type(
        type({
          '[string]': type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type({
                                'app_build?': type('string | null').describe(
                                  'Internal build ID as it appears on the platform.',
                                ),
                                'app_identifier?': type('string | null').describe(
                                  'Version-independent application identifier, often a dotted bundle ID.',
                                ),
                                'app_memory?': type(
                                  type(
                                    type('bigint | number.integer')
                                      .or(/^-?\d+$/)
                                      .pipe((data) => BigInt(data))
                                      .narrow(
                                        (data, ctx) =>
                                          (data >= 0n && data <= 18446744073709551615n) ||
                                          ctx.mustBe('a uint64'),
                                      )
                                      .narrow(
                                        (data, ctx) => data >= 0n || ctx.mustBe('at least 0'),
                                      ),
                                  ).or('string'),
                                )
                                  .or('null | null')
                                  .describe('Amount of memory used by the application in bytes.'),
                                'app_name?': type('string | null').describe(
                                  'Application name as it appears on the platform.',
                                ),
                                'app_start_time?': type('string | null').describe(
                                  'Start time of the app.\n\n Formatted UTC timestamp when the user started the application.',
                                ),
                                'app_version?': type('string | null').describe(
                                  'Application version as it appears on the platform.',
                                ),
                                'build_type?': type('string | null').describe(
                                  'String identifying the kind of build. For example, `testflight`.',
                                ),
                                'device_app_hash?': type('string | null').describe(
                                  'Application-specific device identifier.',
                                ),
                                'in_foreground?': type('boolean | null').describe(
                                  "A flag indicating whether the app is in foreground or not. An app is in foreground when it's visible to the user.",
                                ),
                                'view_names?': type(type('string | null').array())
                                  .or('null')
                                  .describe('The names of the currently visible views.'),
                                type: type("'app'").describe('Type of the context'),
                                '+': 'delete',
                              }).describe(
                                'Application information.\n\n App context describes the application. As opposed to the runtime, this is the actual\n application that was running and carries metadata about the current session.',
                              ),
                            ).or(
                              type({
                                'name?': type('string | null').describe(
                                  'Display name of the browser application.',
                                ),
                                'version?': type('string | null').describe(
                                  'Version string of the browser.',
                                ),
                                type: type("'browser'").describe('Type of the context'),
                                '+': 'delete',
                              }).describe('Web browser information.'),
                            ),
                          ).or(
                            type({
                              type: type("'default'").describe('Type of the context'),
                              '+': 'delete',
                            }),
                          ),
                        ).or(
                          type({
                            'arch?': type('string | null').describe(
                              'Native cpu architecture of the device.',
                            ),
                            'battery_level?': type('number | string | null | null').describe(
                              'Current battery level in %.\n\n If the device has a battery, this can be a floating point value defining the battery level\n (in the range 0-100).',
                            ),
                            'battery_status?': type('string | null').describe(
                              "Status of the device's battery.\n\n For example, `Unknown`, `Charging`, `Discharging`, `NotCharging`, `Full`.",
                            ),
                            'boot_time?': type('string | null').describe(
                              'Indicator when the device was booted.',
                            ),
                            'brand?': type('string | null').describe('Brand of the device.'),
                            'charging?': type('boolean | null').describe(
                              'Whether the device was charging or not.',
                            ),
                            'cpu_description?': type('string | null').describe(
                              'CPU description.\n\n For example, Intel(R) Core(TM)2 Quad CPU Q6600 @ 2.40GHz.',
                            ),
                            'device_type?': type('string | null').describe(
                              'Kind of device the application is running on.\n\n For example, `Unknown`, `Handheld`, `Console`, `Desktop`.',
                            ),
                            'device_unique_identifier?': type('string | null').describe(
                              'Unique device identifier.',
                            ),
                            'external_free_storage?': type(
                              type(
                                type('bigint | number.integer')
                                  .or(/^-?\d+$/)
                                  .pipe((data) => BigInt(data))
                                  .narrow(
                                    (data, ctx) =>
                                      (data >= 0n && data <= 18446744073709551615n) ||
                                      ctx.mustBe('a uint64'),
                                  )
                                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                              ).or('string'),
                            )
                              .or('null | null')
                              .describe(
                                'Free size of the attached external storage in bytes (eg: android SDK card).',
                              ),
                            'external_storage_size?': type(
                              type(
                                type('bigint | number.integer')
                                  .or(/^-?\d+$/)
                                  .pipe((data) => BigInt(data))
                                  .narrow(
                                    (data, ctx) =>
                                      (data >= 0n && data <= 18446744073709551615n) ||
                                      ctx.mustBe('a uint64'),
                                  )
                                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                              ).or('string'),
                            )
                              .or('null | null')
                              .describe(
                                'Total size of the attached external storage in bytes (eg: android SDK card).',
                              ),
                            'family?': type('string | null').describe(
                              'Family of the device model.\n\n This is usually the common part of model names across generations. For instance, `iPhone`\n would be a reasonable family, so would be `Samsung Galaxy`.',
                            ),
                            'free_memory?': type(
                              type(
                                type('bigint | number.integer')
                                  .or(/^-?\d+$/)
                                  .pipe((data) => BigInt(data))
                                  .narrow(
                                    (data, ctx) =>
                                      (data >= 0n && data <= 18446744073709551615n) ||
                                      ctx.mustBe('a uint64'),
                                  )
                                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                              ).or('string'),
                            )
                              .or('null | null')
                              .describe('How much memory is still available in bytes.'),
                            'free_storage?': type(
                              type(
                                type('bigint | number.integer')
                                  .or(/^-?\d+$/)
                                  .pipe((data) => BigInt(data))
                                  .narrow(
                                    (data, ctx) =>
                                      (data >= 0n && data <= 18446744073709551615n) ||
                                      ctx.mustBe('a uint64'),
                                  )
                                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                              ).or('string'),
                            )
                              .or('null | null')
                              .describe('How much storage is free in bytes.'),
                            'locale?': type('string | null').describe(
                              'ISO 639-1 code of the locale the device is set to.',
                            ),
                            'low_memory?': type('boolean | null').describe(
                              'Whether the device was low on memory.',
                            ),
                            'manufacturer?': type('string | null').describe(
                              'Manufacturer of the device.',
                            ),
                            'memory_size?': type(
                              type(
                                type('bigint | number.integer')
                                  .or(/^-?\d+$/)
                                  .pipe((data) => BigInt(data))
                                  .narrow(
                                    (data, ctx) =>
                                      (data >= 0n && data <= 18446744073709551615n) ||
                                      ctx.mustBe('a uint64'),
                                  )
                                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                              ).or('string'),
                            )
                              .or('null | null')
                              .describe('Total memory available in bytes.'),
                            'model?': type('string | null').describe(
                              'Device model.\n\n This, for example, can be `Samsung Galaxy S3`.',
                            ),
                            'model_id?': type('string | null').describe(
                              'Device model (internal identifier).\n\n An internal hardware revision to identify the device exactly.',
                            ),
                            'name?': type('string | null').describe('Name of the device.'),
                            'online?': type('boolean | null').describe(
                              'Whether the device was online or not.',
                            ),
                            'orientation?': type('string | null').describe(
                              'Current screen orientation.\n\n This can be a string `portrait` or `landscape` to define the orientation of a device.',
                            ),
                            'processor_count?': type(
                              type(
                                type('bigint | number.integer')
                                  .or(/^-?\d+$/)
                                  .pipe((data) => BigInt(data))
                                  .narrow(
                                    (data, ctx) =>
                                      (data >= 0n && data <= 18446744073709551615n) ||
                                      ctx.mustBe('a uint64'),
                                  )
                                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                              ).or('string'),
                            )
                              .or('null | null')
                              .describe('Number of "logical processors".\n\n For example, 8.'),
                            'processor_frequency?': type(
                              type(
                                type('bigint | number.integer')
                                  .or(/^-?\d+$/)
                                  .pipe((data) => BigInt(data))
                                  .narrow(
                                    (data, ctx) =>
                                      (data >= 0n && data <= 18446744073709551615n) ||
                                      ctx.mustBe('a uint64'),
                                  )
                                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                              ).or('string'),
                            )
                              .or('null | null')
                              .describe(
                                'Processor frequency in MHz.\n\n Note that the actual CPU frequency might vary depending on current load and\n power conditions, especially on low-powered devices like phones and laptops.',
                              ),
                            'screen_density?': type('number | string | null | null').describe(
                              'Device screen density.',
                            ),
                            'screen_dpi?': type(
                              type(
                                type('bigint | number.integer')
                                  .or(/^-?\d+$/)
                                  .pipe((data) => BigInt(data))
                                  .narrow(
                                    (data, ctx) =>
                                      (data >= 0n && data <= 18446744073709551615n) ||
                                      ctx.mustBe('a uint64'),
                                  )
                                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                              ).or('string'),
                            )
                              .or('null | null')
                              .describe('Screen density as dots-per-inch.'),
                            'screen_height_pixels?': type(
                              type(
                                type('bigint | number.integer')
                                  .or(/^-?\d+$/)
                                  .pipe((data) => BigInt(data))
                                  .narrow(
                                    (data, ctx) =>
                                      (data >= 0n && data <= 18446744073709551615n) ||
                                      ctx.mustBe('a uint64'),
                                  )
                                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                              ).or('string'),
                            )
                              .or('null | null')
                              .describe('Height of the screen in pixels.'),
                            'screen_resolution?': type('string | null').describe(
                              'Device screen resolution.\n\n (e.g.: 800x600, 3040x1444)',
                            ),
                            'screen_width_pixels?': type(
                              type(
                                type('bigint | number.integer')
                                  .or(/^-?\d+$/)
                                  .pipe((data) => BigInt(data))
                                  .narrow(
                                    (data, ctx) =>
                                      (data >= 0n && data <= 18446744073709551615n) ||
                                      ctx.mustBe('a uint64'),
                                  )
                                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                              ).or('string'),
                            )
                              .or('null | null')
                              .describe('Width of the screen in pixels.'),
                            'simulator?': type('boolean | null').describe(
                              'Simulator/prod indicator.',
                            ),
                            'storage_size?': type(
                              type(
                                type('bigint | number.integer')
                                  .or(/^-?\d+$/)
                                  .pipe((data) => BigInt(data))
                                  .narrow(
                                    (data, ctx) =>
                                      (data >= 0n && data <= 18446744073709551615n) ||
                                      ctx.mustBe('a uint64'),
                                  )
                                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                              ).or('string'),
                            )
                              .or('null | null')
                              .describe('Total storage size of the device in bytes.'),
                            'supports_accelerometer?': type('boolean | null').describe(
                              'Whether the accelerometer is available on the device.',
                            ),
                            'supports_audio?': type('boolean | null').describe(
                              'Whether audio is available on the device.',
                            ),
                            'supports_gyroscope?': type('boolean | null').describe(
                              'Whether the gyroscope is available on the device.',
                            ),
                            'supports_location_service?': type('boolean | null').describe(
                              'Whether location support is available on the device.',
                            ),
                            'supports_vibration?': type('boolean | null').describe(
                              'Whether vibration is available on the device.',
                            ),
                            'timezone?': type('string | null').describe('Timezone of the device.'),
                            'usable_memory?': type(
                              type(
                                type('bigint | number.integer')
                                  .or(/^-?\d+$/)
                                  .pipe((data) => BigInt(data))
                                  .narrow(
                                    (data, ctx) =>
                                      (data >= 0n && data <= 18446744073709551615n) ||
                                      ctx.mustBe('a uint64'),
                                  )
                                  .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                              ).or('string'),
                            )
                              .or('null | null')
                              .describe('How much memory is usable for the app in bytes.'),
                            'uuid?': type('string.uuid | null').describe('UUID of the device.'),
                            type: type("'device'").describe('Type of the context'),
                            '+': 'delete',
                          }).describe(
                            'Device information.\n\n Device context describes the device that caused the event. This is most appropriate for mobile\n applications.',
                          ),
                        ),
                      ).or(
                        type({
                          'api_type?': type('string | null').describe(
                            'The device low-level API type.\n\n Examples: `"Apple Metal"` or `"Direct3D11"`',
                          ),
                          'graphics_shader_level?': type('string | null').describe(
                            'Approximate "shader capability" level of the graphics device.\n\n For Example: Shader Model 2.0, OpenGL ES 3.0, Metal / OpenGL ES 3.1, 27 (unknown)',
                          ),
                          'id?': type('number.integer | string').describe(
                            'The PCI identifier of the graphics device.',
                          ),
                          'max_texture_size?': type(
                            type(
                              type('bigint | number.integer')
                                .or(/^-?\d+$/)
                                .pipe((data) => BigInt(data))
                                .narrow(
                                  (data, ctx) =>
                                    (data >= 0n && data <= 18446744073709551615n) ||
                                    ctx.mustBe('a uint64'),
                                )
                                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                            ).or('string'),
                          )
                            .or('null | null')
                            .describe(
                              'Largest size of a texture that is supported by the graphics hardware.\n\n For Example: 16384',
                            ),
                          'memory_size?': type(
                            type(
                              type('bigint | number.integer')
                                .or(/^-?\d+$/)
                                .pipe((data) => BigInt(data))
                                .narrow(
                                  (data, ctx) =>
                                    (data >= 0n && data <= 18446744073709551615n) ||
                                    ctx.mustBe('a uint64'),
                                )
                                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
                            ).or('string'),
                          )
                            .or('null | null')
                            .describe('The total GPU memory available in Megabytes.'),
                          'multi_threaded_rendering?': type('boolean | null').describe(
                            'Whether the GPU has multi-threaded rendering or not.',
                          ),
                          'name?': type('string | null').describe(
                            'The name of the graphics device.',
                          ),
                          'npot_support?': type('string | null').describe(
                            'The Non-Power-Of-Two support.',
                          ),
                          'supports_compute_shaders?': type('boolean | null').describe(
                            'Whether compute shaders are available on the device.',
                          ),
                          'supports_draw_call_instancing?': type('boolean | null').describe(
                            'Whether GPU draw call instancing is supported.',
                          ),
                          'supports_geometry_shaders?': type('boolean | null').describe(
                            'Whether geometry shaders are available on the device.',
                          ),
                          'supports_ray_tracing?': type('boolean | null').describe(
                            'Whether ray tracing is available on the device.',
                          ),
                          'vendor_id?': type('string | null').describe(
                            'The PCI vendor identifier of the graphics device.',
                          ),
                          'vendor_name?': type('string | null').describe(
                            'The vendor name as reported by the graphics device.',
                          ),
                          'version?': type('string | null').describe(
                            'The Version of the graphics device.',
                          ),
                          type: type("'gpu'").describe('Type of the context'),
                          '+': 'delete',
                        }).describe(
                          'GPU information.\n\n Example:\n\n ```json\n "gpu": {\n   "name": "AMD Radeon Pro 560",\n   "vendor_name": "Apple",\n   "memory_size": 4096,\n   "api_type": "Metal",\n   "multi_threaded_rendering": true,\n   "version": "Metal",\n   "npot_support": "Full"\n }\n ```',
                        ),
                      ),
                    ).or(
                      type({
                        type: type("'monitor'").describe('Type of the context'),
                        '+': 'delete',
                      }).describe('Monitor information.'),
                    ),
                  ).or(
                    type({
                      'build?': type('string | null').describe(
                        'Internal build number of the operating system.',
                      ),
                      'kernel_version?': type('string | null').describe(
                        'Current kernel version.\n\n This is typically the entire output of the `uname` syscall.',
                      ),
                      'name?': type('string | null').describe('Name of the operating system.'),
                      'raw_description?': type('string | null').describe(
                        'Unprocessed operating system info.\n\n An unprocessed description string obtained by the operating system. For some well-known\n runtimes, Sentry will attempt to parse `name` and `version` from this string, if they are\n not explicitly given.',
                      ),
                      'rooted?': type('boolean | null').describe(
                        'Indicator if the OS is rooted (mobile mostly).',
                      ),
                      'version?': type('string | null').describe(
                        'Version of the operating system.',
                      ),
                      type: type("'os'").describe('Type of the context'),
                      '+': 'delete',
                    }).describe(
                      'Operating system information.\n\n OS context describes the operating system on which the event was created. In web contexts, this\n is the operating system of the browser (generally pulled from the User-Agent string).',
                    ),
                  ),
                ).or(
                  type({
                    'attributes?': type(
                      type({
                        '[string]': type(
                          type(type(type('string').or('boolean')).or('number.integer')).or(
                            'number',
                          ),
                        ).or(type('string | boolean | number.integer | number').array()),
                      }),
                    )
                      .or('null')
                      .describe(
                        'Attributes of the OpenTelemetry span that maps to a Sentry event.\n\n <https://github.com/open-telemetry/opentelemetry-proto/blob/724e427879e3d2bae2edc0218fff06e37b9eb46e/opentelemetry/proto/trace/v1/trace.proto#L174-L186>',
                      ),
                    'resource?': type(
                      type({
                        '[string]': type(
                          type(type(type('string').or('boolean')).or('number.integer')).or(
                            'number',
                          ),
                        ).or(type('string | boolean | number.integer | number').array()),
                      }),
                    )
                      .or('null')
                      .describe(
                        'Information about an OpenTelemetry resource.\n\n <https://github.com/open-telemetry/opentelemetry-proto/blob/724e427879e3d2bae2edc0218fff06e37b9eb46e/opentelemetry/proto/resource/v1/resource.proto>',
                      ),
                    type: type("'otel'").describe('Type of the context'),
                    '+': 'delete',
                  }).describe(
                    'OpenTelemetry Context\n\n If an event has this context, it was generated from an OpenTelemetry signal (trace, metric, log).',
                  ),
                ),
              ).or(
                type({
                  'build?': type('string | null').describe(
                    'Application build string, if it is separate from the version.',
                  ),
                  'name?': type('string | null').describe('Runtime name.'),
                  'raw_description?': type('string | null').describe(
                    'Unprocessed runtime info.\n\n An unprocessed description string obtained by the runtime. For some well-known runtimes,\n Sentry will attempt to parse `name` and `version` from this string, if they are not\n explicitly given.',
                  ),
                  'version?': type('string | null').describe('Runtime version string.'),
                  type: type("'runtime'").describe('Type of the context'),
                  '+': 'delete',
                }).describe(
                  'Runtime information.\n\n Runtime context describes a runtime in more detail. Typically, this context is present in\n `contexts` multiple times if multiple runtimes are involved (for instance, if you have a\n JavaScript application running on top of JVM).',
                ),
              ),
            ).or(
              type({
                'client_sample_rate?': type('number | string | null | null').describe(
                  "The client-side sample rate as reported in the envelope's `trace.sample_rate` header.\n\n The server takes this field from envelope headers and writes it back into the event. Clients\n should not ever send this value.",
                ),
                'exclusive_time?': type('number | string | null | null').describe(
                  'The amount of time in milliseconds spent in this transaction span,\n excluding its immediate child spans.',
                ),
                'op?': type('string | null').describe('Span type (see `OperationType` docs).'),
                'origin?': type('string | null').describe(
                  'The origin of the trace indicates what created the trace (see [OriginType] docs).',
                ),
                'parent_span_id?': type('string | null | null').describe(
                  'The ID of the span enclosing this span.',
                ),
                'sampled?': type('boolean | null').describe(
                  'Track whether the trace connected to this event has been sampled entirely.\n\n This flag only applies to events with [`Error`] type that have an associated dynamic sampling context.',
                ),
                'span_id?': type('string | null | null').describe('The ID of the span.'),
                'status?': type(
                  type.enumerated(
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
                  ),
                )
                  .or('null')
                  .describe(
                    'Whether the trace failed or succeeded. Currently only used to indicate status of individual\n transactions.',
                  ),
                'trace_id?': type('string | null | null').describe('The trace ID.'),
                type: type("'trace'").describe('Type of the context'),
                '+': 'delete',
              }).describe('Trace context'),
            ),
          ).or(type({ type: type("'unity'").describe('Type of the context'), '+': 'delete' })),
        }),
      )
        .or('null')
        .describe('Contexts of the event, such as device, os, browser and runtime, keyed by alias'),
      sdk: type(
        type({
          name: type('string | null').describe(
            'Name of the SDK that sent the event, such as sentry.python',
          ),
          version: type('string | null').describe('Version of the SDK'),
        }),
      )
        .or('null')
        .describe('SDK that sent the event'),
      context: type(type({ '[string]': 'unknown' }))
        .or('null')
        .describe('Additional data sent with the event in its extra field'),
      errors: type(
        type({
          type: type('string').describe(
            'Type of the processing error, such as invalid_data or js_no_source',
          ),
          message: type('string').describe('Human-readable message of the error'),
          data: type({
            'name?': type('string | null').describe('Affected key or path in the event'),
            'message?': type('string').describe(
              'Details of the error from the processor that hit it',
            ),
            'url?': type('string').describe("URL that couldn't be fetched, such as a source file"),
            'image_path?': type('string').describe('Path of the debug image the error is about'),
            'image_name?': type('string').describe('Name of the debug image the error is about'),
            'image_uuid?': type('string').describe('Debug ID of the image the error is about'),
            'image_arch?': type('string').describe(
              'CPU architecture of the image the error is about',
            ),
            'symbolicator_type?': type('string').describe(
              'Error type Symbolicator reported, such as missing_source',
            ),
            'source?': type('string').describe('Source file or URL the error is about'),
            'sourcemap?': type('string').describe('Source map the error is about'),
            'row?': type('number.integer').describe("Line of the location that couldn't be mapped"),
            'column?': type('number.integer').describe(
              "Column of the location that couldn't be mapped",
            ),
            'sdk_time?': type('string').describe('Time the SDK reported, for clock drift errors'),
            'server_time?': type('string').describe(
              'Time the server received the event, for clock drift errors',
            ),
          }).describe(
            'Details of the error, such as the name of the invalid field. Other keys depend on the error type',
          ),
        }),
      )
        .array()
        .describe('Errors Sentry found while processing the event'),
      'crashFile?': type('string | null').describe('Crash report attachment of the event, if any'),
      'culprit?': type('string | null').describe('Function or module that caused the event'),
      'dateCreated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the event occurred (ISO 8601)'),
      'fingerprints?': type('string[]').describe('Grouping hashes calculated for the event'),
      'groupingConfig?': type({
        id: type('string').describe('ID of the grouping config, such as newstyle:2026-01-20'),
        enhancements: type('string').describe(
          'Stack trace rules of the project, as an encoded string',
        ),
      }).describe('Grouping configuration used to group the event'),
      'startTimestamp?': type('number').describe(
        'When the transaction started, as a Unix timestamp in seconds',
      ),
      'endTimestamp?': type('number').describe(
        'When the transaction ended, as a Unix timestamp in seconds',
      ),
      'measurements?': type(
        type({
          '[string]': type({
            value: type('number').describe('Measurement value'),
            'unit?': type('string | null').describe('Unit of the measurement, such as millisecond'),
          }),
        }),
      )
        .or('null')
        .describe('Measurements recorded for the transaction, such as web vitals, keyed by name'),
      'breakdowns?': type(
        type({
          '[string]': type({
            '[string]': type({
              value: type('number').describe('Measurement value'),
              'unit?': type('string | null').describe(
                'Unit of the measurement, such as millisecond',
              ),
            }),
          }),
        }),
      )
        .or('null')
        .describe('Span operation breakdowns for the transaction, keyed by breakdown name'),
      release: type(
        type({
          'id?': type('number.integer').describe('Release ID'),
          'commitCount?': type('number.integer').describe('Number of commits in the release'),
          'data?': type({ '[string]': 'unknown' }).describe('Extra data stored on the release'),
          'dateCreated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When the release was created (ISO 8601)'),
          'dateReleased?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('When the release went live (ISO 8601)'),
          'deployCount?': type('number.integer').describe('Number of deploys of the release'),
          'ref?': type('string | null').describe(
            'Version control reference, such as a commit SHA or tag',
          ),
          'lastCommit?': type(
            type({
              id: type('string').describe('Commit SHA'),
              message: type('string | null').describe('Commit message'),
              dateCreated: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('When the commit was made (ISO 8601)'),
              pullRequest: type(
                type({
                  id: type('string').describe('Number or key of the pull request in the provider'),
                  title: type('string | null').describe('Title of the pull request'),
                  message: type('string | null').describe('Description of the pull request'),
                  dateCreated: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('When Sentry recorded the pull request (ISO 8601)'),
                  mergedAt: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  )
                    .or('null')
                    .describe(
                      "When the pull request was merged (ISO 8601). Null when it isn't merged",
                    ),
                  status: type(
                    "'merged' | 'open' | 'closed' | 'draft' | 'unknown' | null",
                  ).describe(
                    'State of the pull request: merged, open, closed, draft or unknown. Null when not known',
                  ),
                  repository: type({
                    'url?': type('string | null').describe('URL of the repository'),
                    'provider?': type({ '[string]': 'string' }).describe(
                      'Provider of the repository, with its id and name',
                    ),
                    'status?': type(
                      "'active' | 'disabled' | 'pending_deletion' | 'deletion_in_progress'",
                    ).describe('Status of the repository'),
                    'integrationId?': type('string | null').describe(
                      "ID of the repository's integration. Null for repositories added without an integration",
                    ),
                    'externalSlug?': type('string | null').describe(
                      'Identifier of the repository in the provider, such as owner/name',
                    ),
                    'externalId?': type('string | null').describe(
                      'ID of the repository in the provider',
                    ),
                    'settings?': type(
                      type({
                        enabledCodeReview: type('boolean').describe(
                          'Whether AI code review is on for the repository',
                        ),
                        codeReviewTriggers: type('string[]').describe(
                          'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                        ),
                      }),
                    )
                      .or('null')
                      .describe(
                        'Settings of the repository. Only set when expand includes settings. Null when it has none',
                      ),
                    id: type('string').describe('ID of the repository'),
                    name: type('string').describe('Name of the repository, such as owner/name'),
                    dateCreated: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('When the repository was added to Sentry (ISO 8601)'),
                  }).describe('Repository of the pull request'),
                  author: type(
                    type(
                      type({
                        'identities?': type(
                          type({
                            id: type('string').describe('SSO identity ID'),
                            name: type('string').describe("User's identifier at the auth provider"),
                            organization: type({
                              slug: type('string').describe('Organization slug'),
                              name: type('string').describe('Organization name'),
                            }).describe('Organization the auth provider belongs to'),
                            provider: type({
                              id: type('string').describe(
                                'Auth provider key, such as google or saml2',
                              ),
                              name: type('string').describe('Display name of the auth provider'),
                            }).describe('Auth provider of the identity'),
                            dateVerified: type(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ).describe(
                              'When the identity was last verified by signing in through the auth provider',
                            ),
                            dateSynced: type(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ).describe('When the identity was last synced from the auth provider'),
                          }),
                        )
                          .array()
                          .describe(
                            'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                          ),
                        'avatar?': type({
                          'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe(
                            'Avatar type',
                          ),
                          'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
                            .or('null')
                            .describe('ID of the uploaded avatar image, or null'),
                          'avatarUrl?': type('string | null').describe(
                            'URL of the avatar image, or null if none is set',
                          ),
                        }).describe('User avatar'),
                        'authenticators?': type(
                          type({
                            id: type('string').describe('Authenticator ID'),
                            type: type('string').describe(
                              'Authenticator type, such as totp, sms, u2f or recovery',
                            ),
                            name: type('string').describe('Display name of the authenticator type'),
                            dateCreated: type(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ).describe('When the authenticator was added'),
                            dateUsed: type(
                              type(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            )
                              .or('null')
                              .describe('When the authenticator was last used, or null'),
                          }),
                        )
                          .array()
                          .describe(
                            'Two-factor authenticators of the user, without backup methods such as recovery codes',
                          ),
                        'canReset2fa?': type('boolean').describe(
                          "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                        ),
                        id: type('string')
                          .and(/^[0-9]+$/)
                          .describe('User ID'),
                        name: type('string').describe(
                          "Display name: the user's name, or their email or username if no name is set",
                        ),
                        username: type('string').describe('Username'),
                        email: type('string').describe('Primary email address'),
                        avatarUrl: type('string').describe(
                          'Gravatar URL for the primary email address',
                        ),
                        isActive: type('boolean').describe('Whether the account is active'),
                        isSuspended: type('boolean').describe(
                          "Whether the account is suspended. Suspended users can't sign in",
                        ),
                        hasPasswordAuth: type('boolean').describe(
                          'Whether the user has a password set',
                        ),
                        isManaged: type('boolean').describe(
                          'Whether the account is managed, which stops the user from changing their username, password and similar details',
                        ),
                        dateJoined: type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ).describe('When the account was created'),
                        lastLogin: type(
                          type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        )
                          .or('null')
                          .describe('When the user last signed in, or null'),
                        has2fa: type('boolean').describe(
                          'Whether the user has two-factor authentication enabled',
                        ),
                        lastActive: type(
                          type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        )
                          .or('null')
                          .describe('When the user was last active, or null'),
                        isSuperuser: type('boolean').describe('Whether the user is a superuser'),
                        isStaff: type('boolean').describe('Whether the user has staff status'),
                        experiments: type({ '[string]': 'string' }).describe(
                          'Deprecated. Always an empty object',
                        ),
                        emails: type(
                          type({
                            id: type('string').describe('Email ID'),
                            email: type('string').describe('Email address'),
                            is_verified: type('boolean').describe(
                              'Whether the email address is verified',
                            ),
                          }),
                        )
                          .array()
                          .describe(
                            'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                          ),
                      }),
                    ).or(
                      type({
                        name: type('string | null').describe('Commit author name'),
                        email: type('string').describe('Commit author email'),
                      }),
                    ),
                  )
                    .or(
                      type({}).describe(
                        "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                      ),
                    )
                    .describe('Author of the pull request, or an empty object when it has none'),
                  externalUrl: type('string | null').describe(
                    "URL of the pull request in the provider, or null when the provider can't build one",
                  ),
                }),
              )
                .or('null')
                .describe('Pull request the commit belongs to'),
              suspectCommitType: type('string').describe(
                'How the commit was found as a suspect commit: via commit in release or via SCM integration. Empty for other commits',
              ),
              'repository?': type({
                'url?': type('string | null').describe('URL of the repository'),
                'provider?': type({ '[string]': 'string' }).describe(
                  'Provider of the repository, with its id and name',
                ),
                'status?': type(
                  "'active' | 'disabled' | 'pending_deletion' | 'deletion_in_progress'",
                ).describe('Status of the repository'),
                'integrationId?': type('string | null').describe(
                  "ID of the repository's integration. Null for repositories added without an integration",
                ),
                'externalSlug?': type('string | null').describe(
                  'Identifier of the repository in the provider, such as owner/name',
                ),
                'externalId?': type('string | null').describe(
                  'ID of the repository in the provider',
                ),
                'settings?': type(
                  type({
                    enabledCodeReview: type('boolean').describe(
                      'Whether AI code review is on for the repository',
                    ),
                    codeReviewTriggers: type('string[]').describe(
                      'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                    ),
                  }),
                )
                  .or('null')
                  .describe(
                    'Settings of the repository. Only set when expand includes settings. Null when it has none',
                  ),
                id: type('string').describe('ID of the repository'),
                name: type('string').describe('Name of the repository, such as owner/name'),
                dateCreated: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('When the repository was added to Sentry (ISO 8601)'),
              }).describe('Repository the commit belongs to'),
              'author?': type(
                type(
                  type({
                    'identities?': type(
                      type({
                        id: type('string').describe('SSO identity ID'),
                        name: type('string').describe("User's identifier at the auth provider"),
                        organization: type({
                          slug: type('string').describe('Organization slug'),
                          name: type('string').describe('Organization name'),
                        }).describe('Organization the auth provider belongs to'),
                        provider: type({
                          id: type('string').describe('Auth provider key, such as google or saml2'),
                          name: type('string').describe('Display name of the auth provider'),
                        }).describe('Auth provider of the identity'),
                        dateVerified: type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ).describe(
                          'When the identity was last verified by signing in through the auth provider',
                        ),
                        dateSynced: type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ).describe('When the identity was last synced from the auth provider'),
                      }),
                    )
                      .array()
                      .describe(
                        'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                      ),
                    'avatar?': type({
                      'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe(
                        'Avatar type',
                      ),
                      'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
                        .or('null')
                        .describe('ID of the uploaded avatar image, or null'),
                      'avatarUrl?': type('string | null').describe(
                        'URL of the avatar image, or null if none is set',
                      ),
                    }).describe('User avatar'),
                    'authenticators?': type(
                      type({
                        id: type('string').describe('Authenticator ID'),
                        type: type('string').describe(
                          'Authenticator type, such as totp, sms, u2f or recovery',
                        ),
                        name: type('string').describe('Display name of the authenticator type'),
                        dateCreated: type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ).describe('When the authenticator was added'),
                        dateUsed: type(
                          type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        )
                          .or('null')
                          .describe('When the authenticator was last used, or null'),
                      }),
                    )
                      .array()
                      .describe(
                        'Two-factor authenticators of the user, without backup methods such as recovery codes',
                      ),
                    'canReset2fa?': type('boolean').describe(
                      "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                    ),
                    id: type('string')
                      .and(/^[0-9]+$/)
                      .describe('User ID'),
                    name: type('string').describe(
                      "Display name: the user's name, or their email or username if no name is set",
                    ),
                    username: type('string').describe('Username'),
                    email: type('string').describe('Primary email address'),
                    avatarUrl: type('string').describe(
                      'Gravatar URL for the primary email address',
                    ),
                    isActive: type('boolean').describe('Whether the account is active'),
                    isSuspended: type('boolean').describe(
                      "Whether the account is suspended. Suspended users can't sign in",
                    ),
                    hasPasswordAuth: type('boolean').describe(
                      'Whether the user has a password set',
                    ),
                    isManaged: type('boolean').describe(
                      'Whether the account is managed, which stops the user from changing their username, password and similar details',
                    ),
                    dateJoined: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('When the account was created'),
                    lastLogin: type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    )
                      .or('null')
                      .describe('When the user last signed in, or null'),
                    has2fa: type('boolean').describe(
                      'Whether the user has two-factor authentication enabled',
                    ),
                    lastActive: type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    )
                      .or('null')
                      .describe('When the user was last active, or null'),
                    isSuperuser: type('boolean').describe('Whether the user is a superuser'),
                    isStaff: type('boolean').describe('Whether the user has staff status'),
                    experiments: type({ '[string]': 'string' }).describe(
                      'Deprecated. Always an empty object',
                    ),
                    emails: type(
                      type({
                        id: type('string').describe('Email ID'),
                        email: type('string').describe('Email address'),
                        is_verified: type('boolean').describe(
                          'Whether the email address is verified',
                        ),
                      }),
                    )
                      .array()
                      .describe(
                        'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                      ),
                  }),
                ).or(
                  type({
                    name: type('string | null').describe('Commit author name'),
                    email: type('string').describe('Commit author email'),
                  }),
                ),
              )
                .or(
                  type({}).describe(
                    "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                  ),
                )
                .describe(
                  'Author of the commit: a Sentry user when the email matches one, otherwise the name and email from the commit',
                ),
            }),
          )
            .or('null')
            .describe('Most recent commit in the release'),
          'lastDeploy?': type(
            type({
              'dateStarted?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe('When the deploy started (ISO 8601)'),
              'url?': type('string | null').describe('URL of the deploy'),
              id: type('string').describe('ID of the deploy'),
              environment: type('string').describe('Environment the release was deployed to'),
              dateFinished: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('When the deploy finished (ISO 8601)'),
              name: type('string | null').describe('Name of the deploy'),
            }),
          )
            .or('null')
            .describe('Most recent deploy of the release'),
          'status?': type("'open' | 'archived'").describe('Release status'),
          'url?': type('string | null').describe('Release URL'),
          'userAgent?': type('string | null').describe(
            'User agent of the client that created the release',
          ),
          'version?': type('string | null').describe('Version of the release'),
          'versionInfo?': type(
            type({
              'description?': type('string').describe(
                'Human-readable version, such as 1.0.0 (123)',
              ),
              package: type('string | null').describe(
                'Package name parsed from the release version, such as com.example.app',
              ),
              version: type({
                'major?': type('number.integer').describe('Major version'),
                'minor?': type('number.integer').describe('Minor version'),
                'patch?': type('number.integer').describe('Patch version'),
                'pre?': type('string | null').describe('Pre-release identifier, such as rc1'),
                'buildCode?': type('string | null').describe('Build code, such as 123'),
                'components?': type('number.integer').describe(
                  'Number of version components given',
                ),
                raw: type('string').describe('Version string the release was created with'),
              }).describe(
                "Parsed version: the raw string, plus major, minor, patch, pre, buildCode and components when it's a semantic version",
              ),
              buildHash: type('string | null').describe(
                'Build hash parsed from the release version',
              ),
            }),
          )
            .or('null')
            .describe('Parsed version information'),
        }),
      )
        .or('null')
        .describe('Release the event was sent with. Null when the event has no release'),
      userReport: type(
        type({
          id: type('string').describe('ID of the feedback'),
          eventID: type('string').describe('ID of the event the feedback is attached to'),
          name: type('string | null').describe(
            "Name of the user who submitted the feedback. Falls back to the feedback's email address, then to the event user's name",
          ),
          email: type('string | null').describe(
            "Email address of the user who submitted the feedback. Falls back to the event user's email address",
          ),
          comments: type('string').describe('Comments the user submitted'),
          dateCreated: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When the feedback was submitted (ISO 8601)'),
          user: type(
            type({
              id: type('string').describe('ID of the user, as sent with the event'),
              username: type('string | null').describe('Username sent with the event'),
              email: type('string | null').describe('Email address sent with the event'),
              name: type('string | null').describe(
                'Display name of the user: the name, email address or username sent with the event, whichever is set first',
              ),
              ipAddress: type('string | null').describe('IP address sent with the event'),
              avatarUrl: type('string | null').describe(
                "Gravatar URL for the user's email address",
              ),
            }),
          )
            .or('null')
            .describe(
              "User recorded on the feedback's event. Null when the event isn't found or has no user",
            ),
          event: type({
            id: type('string').describe('ID of the event the feedback is attached to'),
            eventID: type('string').describe('ID of the event the feedback is attached to'),
          }).describe('Event the feedback is attached to'),
        }),
      )
        .or('null')
        .describe("User feedback submitted for the event. Null when there's none"),
      sdkUpdates: type(
        type(
          type(
            type({
              type: type("'enableIntegration'").describe('Kind of suggestion'),
              integrationName: type('string').describe('Name of the SDK integration to enable'),
              integrationUrl: type('string').describe('Documentation URL of the integration'),
              enables: type(
                type(
                  type(
                    type({}).describe(
                      "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                    ),
                  ).or(
                    type({
                      type: type("'updateSdk'").describe('Kind of suggestion'),
                      sdkName: type('string').describe('Name of the SDK to update'),
                      newSdkVersion: type('string | null').describe('SDK version to update to'),
                      sdkUrl: type('string | null').describe(
                        "Documentation URL of the SDK. Null when it isn't known",
                      ),
                      enables: type(
                        type(
                          type(
                            type({}).describe(
                              "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            ),
                          ).or(
                            type({}).describe(
                              "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            ),
                          ),
                        ).or(
                          type({
                            type: type("'changeSdk'").describe('Kind of suggestion'),
                            newSdkName: type('string').describe('Name of the SDK to switch to'),
                            sdkUrl: type('string | null').describe(
                              "Documentation URL of the SDK. Null when it isn't known",
                            ),
                            enables: type(
                              type(
                                type(
                                  type({}).describe(
                                    "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                  ),
                                ).or(
                                  type({}).describe(
                                    "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                  ),
                                ),
                              ).or(
                                type({}).describe(
                                  "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                ),
                              ),
                            )
                              .array()
                              .describe(
                                'Suggestions that become possible after this one is applied',
                              ),
                          }),
                        ),
                      )
                        .array()
                        .describe('Suggestions that become possible after this one is applied'),
                    }),
                  ),
                ).or(
                  type({
                    type: type("'changeSdk'").describe('Kind of suggestion'),
                    newSdkName: type('string').describe('Name of the SDK to switch to'),
                    sdkUrl: type('string | null').describe(
                      "Documentation URL of the SDK. Null when it isn't known",
                    ),
                    enables: type(
                      type(
                        type(
                          type({}).describe(
                            "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                          ),
                        ).or(
                          type({
                            type: type("'updateSdk'").describe('Kind of suggestion'),
                            sdkName: type('string').describe('Name of the SDK to update'),
                            newSdkVersion: type('string | null').describe(
                              'SDK version to update to',
                            ),
                            sdkUrl: type('string | null').describe(
                              "Documentation URL of the SDK. Null when it isn't known",
                            ),
                            enables: type(
                              type(
                                type(
                                  type({}).describe(
                                    "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                  ),
                                ).or(
                                  type({}).describe(
                                    "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                  ),
                                ),
                              ).or(
                                type({}).describe(
                                  "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                ),
                              ),
                            )
                              .array()
                              .describe(
                                'Suggestions that become possible after this one is applied',
                              ),
                          }),
                        ),
                      ).or(
                        type({}).describe(
                          "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                        ),
                      ),
                    )
                      .array()
                      .describe('Suggestions that become possible after this one is applied'),
                  }),
                ),
              )
                .array()
                .describe('Suggestions that become possible after this one is applied'),
            }),
          ).or(
            type({
              type: type("'updateSdk'").describe('Kind of suggestion'),
              sdkName: type('string').describe('Name of the SDK to update'),
              newSdkVersion: type('string | null').describe('SDK version to update to'),
              sdkUrl: type('string | null').describe(
                "Documentation URL of the SDK. Null when it isn't known",
              ),
              enables: type(
                type(
                  type(
                    type({
                      type: type("'enableIntegration'").describe('Kind of suggestion'),
                      integrationName: type('string').describe(
                        'Name of the SDK integration to enable',
                      ),
                      integrationUrl: type('string').describe(
                        'Documentation URL of the integration',
                      ),
                      enables: type(
                        type(
                          type(
                            type({}).describe(
                              "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            ),
                          ).or(
                            type({}).describe(
                              "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                            ),
                          ),
                        ).or(
                          type({
                            type: type("'changeSdk'").describe('Kind of suggestion'),
                            newSdkName: type('string').describe('Name of the SDK to switch to'),
                            sdkUrl: type('string | null').describe(
                              "Documentation URL of the SDK. Null when it isn't known",
                            ),
                            enables: type(
                              type(
                                type(
                                  type({}).describe(
                                    "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                  ),
                                ).or(
                                  type({}).describe(
                                    "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                  ),
                                ),
                              ).or(
                                type({}).describe(
                                  "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                ),
                              ),
                            )
                              .array()
                              .describe(
                                'Suggestions that become possible after this one is applied',
                              ),
                          }),
                        ),
                      )
                        .array()
                        .describe('Suggestions that become possible after this one is applied'),
                    }),
                  ).or(
                    type({}).describe(
                      "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                    ),
                  ),
                ).or(
                  type({
                    type: type("'changeSdk'").describe('Kind of suggestion'),
                    newSdkName: type('string').describe('Name of the SDK to switch to'),
                    sdkUrl: type('string | null').describe(
                      "Documentation URL of the SDK. Null when it isn't known",
                    ),
                    enables: type(
                      type(
                        type(
                          type({
                            type: type("'enableIntegration'").describe('Kind of suggestion'),
                            integrationName: type('string').describe(
                              'Name of the SDK integration to enable',
                            ),
                            integrationUrl: type('string').describe(
                              'Documentation URL of the integration',
                            ),
                            enables: type(
                              type(
                                type(
                                  type({}).describe(
                                    "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                  ),
                                ).or(
                                  type({}).describe(
                                    "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                  ),
                                ),
                              ).or(
                                type({}).describe(
                                  "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                ),
                              ),
                            )
                              .array()
                              .describe(
                                'Suggestions that become possible after this one is applied',
                              ),
                          }),
                        ).or(
                          type({}).describe(
                            "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                          ),
                        ),
                      ).or(
                        type({}).describe(
                          "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                        ),
                      ),
                    )
                      .array()
                      .describe('Suggestions that become possible after this one is applied'),
                  }),
                ),
              )
                .array()
                .describe('Suggestions that become possible after this one is applied'),
            }),
          ),
        ).or(
          type({
            type: type("'changeSdk'").describe('Kind of suggestion'),
            newSdkName: type('string').describe('Name of the SDK to switch to'),
            sdkUrl: type('string | null').describe(
              "Documentation URL of the SDK. Null when it isn't known",
            ),
            enables: type(
              type(
                type(
                  type({
                    type: type("'enableIntegration'").describe('Kind of suggestion'),
                    integrationName: type('string').describe(
                      'Name of the SDK integration to enable',
                    ),
                    integrationUrl: type('string').describe('Documentation URL of the integration'),
                    enables: type(
                      type(
                        type(
                          type({}).describe(
                            "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                          ),
                        ).or(
                          type({
                            type: type("'updateSdk'").describe('Kind of suggestion'),
                            sdkName: type('string').describe('Name of the SDK to update'),
                            newSdkVersion: type('string | null').describe(
                              'SDK version to update to',
                            ),
                            sdkUrl: type('string | null').describe(
                              "Documentation URL of the SDK. Null when it isn't known",
                            ),
                            enables: type(
                              type(
                                type(
                                  type({}).describe(
                                    "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                  ),
                                ).or(
                                  type({}).describe(
                                    "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                  ),
                                ),
                              ).or(
                                type({}).describe(
                                  "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                ),
                              ),
                            )
                              .array()
                              .describe(
                                'Suggestions that become possible after this one is applied',
                              ),
                          }),
                        ),
                      ).or(
                        type({}).describe(
                          "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                        ),
                      ),
                    )
                      .array()
                      .describe('Suggestions that become possible after this one is applied'),
                  }),
                ).or(
                  type({
                    type: type("'updateSdk'").describe('Kind of suggestion'),
                    sdkName: type('string').describe('Name of the SDK to update'),
                    newSdkVersion: type('string | null').describe('SDK version to update to'),
                    sdkUrl: type('string | null').describe(
                      "Documentation URL of the SDK. Null when it isn't known",
                    ),
                    enables: type(
                      type(
                        type(
                          type({
                            type: type("'enableIntegration'").describe('Kind of suggestion'),
                            integrationName: type('string').describe(
                              'Name of the SDK integration to enable',
                            ),
                            integrationUrl: type('string').describe(
                              'Documentation URL of the integration',
                            ),
                            enables: type(
                              type(
                                type(
                                  type({}).describe(
                                    "Same as the EnableIntegrationSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                  ),
                                ).or(
                                  type({}).describe(
                                    "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                  ),
                                ),
                              ).or(
                                type({}).describe(
                                  "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                                ),
                              ),
                            )
                              .array()
                              .describe(
                                'Suggestions that become possible after this one is applied',
                              ),
                          }),
                        ).or(
                          type({}).describe(
                            "Same as the UpdateSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                          ),
                        ),
                      ).or(
                        type({}).describe(
                          "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                        ),
                      ),
                    )
                      .array()
                      .describe('Suggestions that become possible after this one is applied'),
                  }),
                ),
              ).or(
                type({}).describe(
                  "Same as the ChangeSdkSuggestionResponse this is inside. Its fields are left out here so it doesn't repeat forever.",
                ),
              ),
            )
              .array()
              .describe('Suggestions that become possible after this one is applied'),
          }),
        ),
      )
        .array()
        .describe('Suggested updates for the SDK that sent the event'),
      resolvedWith: type('string[]').describe(
        "How the event's stack frames were resolved during processing, such as which source map lookup method was used",
      ),
      nextEventID: type('string | null').describe(
        'ID of the next event in the issue. Null for the latest event or when adjacentEvents is collapsed',
      ),
      previousEventID: type('string | null').describe(
        'ID of the previous event in the issue. Null for the first event or when adjacentEvents is collapsed',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachments = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/events/{event_id}/attachments/',
    tags: ['Events'],
    summary: "List an Event's Attachments",
    description:
      'Retrieve a list of attachments uploaded for a given event.\n\nRequires the `event-attachments` organization feature.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      event_id: type('string').and(/^[0-9a-f]{32}$/),
      'query?': type('string'),
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(
    type(
      type({
        id: type('string').describe('ID of the attachment'),
        event_id: type('string').describe('ID of the event the attachment belongs to'),
        type: type('string').describe(
          'Type of the attachment, such as event.attachment or event.minidump',
        ),
        name: type('string').describe('File name of the attachment'),
        mimetype: type('string | null').describe('MIME type of the attachment'),
        dateCreated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the attachment was stored (ISO 8601)'),
        size: type('number.integer').describe('Size of the attachment in bytes'),
        headers: type({ '[string]': 'string | null' }).describe(
          'Legacy field. Only contains Content-Type, which matches mimetype',
        ),
        sha1: type('string | null').describe('Legacy field, always null'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdAttachmentsAttachmentId = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/events/{event_id}/attachments/{attachment_id}/',
    tags: ['Events'],
    summary: 'Retrieve an Event Attachment',
    description:
      'Retrieve metadata for a single attachment on an event, or download its\ncontents by passing the `download` query parameter.\n\nRequires the `event-attachments` organization feature.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      event_id: type('string').and(/^[0-9a-f]{32}$/),
      attachment_id: type('string'),
      'download?': type('string'),
    }),
  )
  .output(
    type({
      id: type('string').describe('ID of the attachment'),
      event_id: type('string').describe('ID of the event the attachment belongs to'),
      type: type('string').describe(
        'Type of the attachment, such as event.attachment or event.minidump',
      ),
      name: type('string').describe('File name of the attachment'),
      mimetype: type('string | null').describe('MIME type of the attachment'),
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the attachment was stored (ISO 8601)'),
      size: type('number.integer').describe('Size of the attachment in bytes'),
      headers: type({ '[string]': 'string | null' }).describe(
        'Legacy field. Only contains Content-Type, which matches mimetype',
      ),
      sha1: type('string | null').describe('Legacy field, always null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugEventsEventIdSourceMapDebug = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/events/{event_id}/source-map-debug/',
    tags: ['Events'],
    summary: 'Get Debug Information Related to Source Maps for a Given Event',
    description: 'Return a list of source map errors for a given event.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      event_id: type('string').and(/^[0-9a-f]{32}$/),
    }),
  )
  .output(
    type({
      dist: type('string | null').describe('Distribution of the event'),
      release: type('string | null').describe('Release of the event'),
      exceptions: type(
        type({
          frames: type(
            type({
              debug_id_process: type({
                debug_id: type('string | null').describe(
                  "Debug ID of the frame's source file. Null when the frame has none",
                ),
                uploaded_source_file_with_correct_debug_id: type('boolean').describe(
                  "Whether a source file with the frame's debug ID was uploaded",
                ),
                uploaded_source_map_with_correct_debug_id: type('boolean').describe(
                  "Whether a source map with the frame's debug ID was uploaded",
                ),
              }).describe('Results of resolving the frame with debug IDs'),
              release_process: type(
                type({
                  abs_path: type('string').describe("Absolute path of the frame's file"),
                  matching_source_file_names: type('string[]').describe(
                    "Uploaded file names that could match the frame's file",
                  ),
                  matching_source_map_name: type('string | null').describe(
                    "Name of the uploaded source map that matches the frame's file",
                  ),
                  source_map_reference: type('string | null').describe(
                    'Source map the source file refers to, from its sourceMappingURL or SourceMap header',
                  ),
                  source_file_lookup_result: type(
                    "'found' | 'wrong-dist' | 'unsuccessful'",
                  ).describe(
                    'Result of looking up the source file in the release: found, wrong-dist or unsuccessful',
                  ),
                  source_map_lookup_result: type(
                    "'found' | 'wrong-dist' | 'unsuccessful'",
                  ).describe(
                    'Result of looking up the source map in the release: found, wrong-dist or unsuccessful',
                  ),
                }),
              )
                .or('null')
                .describe(
                  'Results of resolving the frame with release artifacts. Null when the event has no release',
                ),
              scraping_process: type({
                source_file: type(
                  type(
                    type(
                      type({
                        url: type('string.url').describe('URL Sentry fetched'),
                        status: type("'success'").describe(
                          'Result of fetching the file, always success',
                        ),
                      }),
                    ).or(
                      type({
                        url: type('string.url').describe("URL Sentry didn't fetch"),
                        status: type("'not_attempted'").describe(
                          'Result of fetching the file, always not_attempted',
                        ),
                      }),
                    ),
                  ).or(
                    type({
                      url: type('string.url').describe('URL Sentry failed to fetch'),
                      status: type("'failure'").describe(
                        'Result of fetching the file, always failure',
                      ),
                      reason: type(
                        "'not_found' | 'disabled' | 'invalid_host' | 'permission_denied' | 'timeout' | 'download_error' | 'other'",
                      ).describe(
                        'Why fetching failed, such as not_found, disabled, invalid_host, permission_denied or timeout',
                      ),
                      details: type('string | null').describe('More details about the failure'),
                    }),
                  ),
                )
                  .or('null | null')
                  .describe(
                    "Result of fetching the frame's source file from the web. Null when there's no data",
                  ),
                source_map: type(
                  type(
                    type(
                      type({
                        url: type('string.url').describe('URL Sentry fetched'),
                        status: type("'success'").describe(
                          'Result of fetching the file, always success',
                        ),
                      }),
                    ).or(
                      type({
                        url: type('string.url').describe("URL Sentry didn't fetch"),
                        status: type("'not_attempted'").describe(
                          'Result of fetching the file, always not_attempted',
                        ),
                      }),
                    ),
                  ).or(
                    type({
                      url: type('string.url').describe('URL Sentry failed to fetch'),
                      status: type("'failure'").describe(
                        'Result of fetching the file, always failure',
                      ),
                      reason: type(
                        "'not_found' | 'disabled' | 'invalid_host' | 'permission_denied' | 'timeout' | 'download_error' | 'other'",
                      ).describe(
                        'Why fetching failed, such as not_found, disabled, invalid_host, permission_denied or timeout',
                      ),
                      details: type('string | null').describe('More details about the failure'),
                    }),
                  ),
                )
                  .or('null | null')
                  .describe(
                    "Result of fetching the frame's source map from the web. Null when there's no data",
                  ),
              }).describe("Results of fetching the frame's files from the web"),
            }),
          )
            .array()
            .describe('Source map debug results for each frame of the exception'),
        }),
      )
        .array()
        .describe('Source map debug results for each exception in the event'),
      has_debug_ids: type('boolean').describe('Whether the event has debug IDs'),
      min_debug_id_sdk_version: type('string | null').describe(
        "Minimum SDK version that supports debug IDs. Null when there's none",
      ),
      sdk_version: type('string | null').describe('Version of the SDK that sent the event'),
      project_has_some_artifact_bundle: type('boolean').describe(
        'Whether the project has any artifact bundles',
      ),
      release_has_some_artifact: type('boolean').describe(
        "Whether the event's release has any uploaded artifacts",
      ),
      has_uploaded_some_artifact_with_a_debug_id: type('boolean').describe(
        'Whether any artifact with a debug ID was uploaded for the project',
      ),
      sdk_debug_id_support: type(
        "'not-supported' | 'unofficial-sdk' | 'needs-upgrade' | 'full'",
      ).describe(
        "Whether the event's SDK supports debug IDs: not-supported, unofficial-sdk, needs-upgrade or full",
      ),
      has_scraping_data: type('boolean').describe(
        'Whether the event has data about fetching source files from the web',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDifsAssemble = os
  .route({
    method: 'POST',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/files/difs/assemble/',
    tags: ['Projects'],
    summary: 'Assemble Debug Information Files',
    description:
      "**Experimental:** This API is under active development and may change.\n\nAssemble previously uploaded chunks into debug information files.\n\nThe response reports each file's `state`, keyed by the same checksums. If chunks are\nmissing, upload them and send the request again. Repeat the request to poll until the\nstate is `ok` or `error`. Resending an identical request is safe: a file that is\nalready assembling or assembled reports its state instead of starting a new job.",
  })
  .input(type({ organization_id_or_slug: type('string'), project_id_or_slug: type('string') }))
  .output(
    type({
      '[string]': type({
        state: type('string').describe(
          'State of the file: ok, not_found, created, assembling or error',
        ),
        missingChunks: type('string[]').describe(
          "Checksums of the chunks the server doesn't have yet",
        ),
        'detail?': type('string | null').describe('Error message when the state is error'),
        'dif?': type({
          id: type('string').describe('ID of the debug file'),
          uuid: type('string').describe('Debug ID without the age suffix, as a UUID'),
          debugId: type('string').describe('Debug ID of the file'),
          codeId: type('string | null').describe(
            'Code ID of the file, such as the GNU build ID. Null when the file has none',
          ),
          cpuName: type('string').describe('CPU architecture of the file, such as x86_64 or arm64'),
          objectName: type('string').describe('Name of the object file'),
          symbolType: type('string').describe(
            'Format of the file, such as macho, elf, pe, pdb, breakpad or proguard',
          ),
          headers: type({ '[string]': 'string' }).describe(
            'HTTP headers to download the file with, such as Content-Type',
          ),
          size: type('number.integer').describe('Size of the file in bytes'),
          sha1: type('string').describe('SHA-1 checksum of the file'),
          dateCreated: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When the file was uploaded (ISO 8601)'),
          data: type({
            'type?': type('string').describe(
              'Kind of the object, such as executable, debug companion or library. Left out for mapping files',
            ),
            'features?': type('string[]').describe(
              'Debug features the file provides, such as symtab, debug, unwind, sources or mapping',
            ),
          }).describe('Extra data about the file, such as its features. Empty when not known'),
        }).describe('Debug file created from the chunks. Only set when the state is ok'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugFilesDsyms = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/files/dsyms/',
    tags: ['Projects'],
    summary: "List a Project's Debug Information Files",
    description: 'Retrieve a list of debug information files for a given project.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      'query?': type('string'),
      'debug_id?': type('string'),
      'code_id?': type('string'),
      'file_formats?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(
    type(
      type({
        id: type('string').describe('ID of the debug file'),
        uuid: type('string').describe('Debug ID without the age suffix, as a UUID'),
        debugId: type('string').describe('Debug ID of the file'),
        codeId: type('string | null').describe(
          'Code ID of the file, such as the GNU build ID. Null when the file has none',
        ),
        cpuName: type('string').describe('CPU architecture of the file, such as x86_64 or arm64'),
        objectName: type('string').describe('Name of the object file'),
        symbolType: type('string').describe(
          'Format of the file, such as macho, elf, pe, pdb, breakpad or proguard',
        ),
        headers: type({ '[string]': 'string' }).describe(
          'HTTP headers to download the file with, such as Content-Type',
        ),
        size: type('number.integer').describe('Size of the file in bytes'),
        sha1: type('string').describe('SHA-1 checksum of the file'),
        dateCreated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the file was uploaded (ISO 8601)'),
        data: type({
          'type?': type('string').describe(
            'Kind of the object, such as executable, debug companion or library. Left out for mapping files',
          ),
          'features?': type('string[]').describe(
            'Debug features the file provides, such as symtab, debug, unwind, sources or mapping',
          ),
        }).describe('Extra data about the file, such as its features. Empty when not known'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsOrganizationIdOrSlugProjectIdOrSlugFilesPreprodartifactsAssemble = os
  .route({
    method: 'POST',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/files/preprodartifacts/assemble/',
    tags: ['Mobile Builds'],
    summary: 'Assemble a Mobile Build',
    description:
      "Assemble previously uploaded chunks into a mobile build, such as an APK, AAB or\nXCArchive, and queue it for size analysis.\n\nUpload the build file's chunks with the chunk upload endpoint first. If chunks are\nmissing, the response has the state `not_found` and lists them in\n`missingChunks`: upload them and send the request again. Once all chunks are there,\nthe build is created, the response has the state `created`, and `artifactUrl` links\nto the build in Sentry.\n\nDon't resend a request that succeeded: each successful request creates a build.\nEmpty strings in optional fields count as not set. The VCS fields `head_sha`,\n`head_repo_name` and `provider` must be set together. `provider` must be one of\n`github`, `github_enterprise`, `gitlab`, `bitbucket` or `bitbucket_server`.",
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      checksum: type('string')
        .and(/^[0-9a-f]{40}$/)
        .describe('SHA-1 checksum of the whole build file.'),
      chunks: type(type('string').and(/^[0-9a-f]{40}$/))
        .array()
        .describe(
          "SHA-1 checksums of the file's chunks, in order. Upload missing chunks with the chunk upload endpoint first.",
        ),
      'build_configuration?': type('string').describe(
        'Name of the build configuration, such as `Release` or `Debug`.',
      ),
      'release_notes?': type('string').describe('Release notes to show with the build.'),
      'install_groups?': type(
        type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        ).array(),
      )
        .and(type('1 <= unknown[] <= 16'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Install groups that can install the build.'),
      'head_sha?': type('string')
        .and(/^(|[0-9a-f]{40})$/)
        .describe('SHA of the commit the build was made from.'),
      'base_sha?': type('string')
        .and(/^(|[0-9a-f]{40})$/)
        .describe(
          'SHA of the commit to compare against, such as the merge base of a pull request. Requires `head_sha`.',
        ),
      'provider?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('VCS provider of the repository, such as `github`.'),
      'head_repo_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Name of the repository the build was made from, such as `owner/repo`.'),
      'base_repo_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Name of the repository of the base commit, such as `owner/repo`.'),
      'head_ref?': type('string')
        .and(
          /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
        )
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Branch or ref the build was made from, such as `feature/xyz`.'),
      'base_ref?': type('string')
        .and(
          /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
        )
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Branch or ref of the base commit, such as `main`.'),
      'pr_number?': type('number.integer >= 1').describe(
        'Number of the pull request the build belongs to.',
      ),
    }),
  )
  .output(
    type({
      state: type('string').describe(
        'State of the build file: not_found if chunks are missing or none were sent, created once the build is queued for assembly',
      ),
      missingChunks: type('string[]').describe(
        "Checksums of the chunks the server doesn't have yet",
      ),
      'artifactUrl?': type('string.url').describe(
        'URL of the build in Sentry. Only set when the state is created',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugFilters = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/filters/',
    tags: ['Projects'],
    summary: "List a Project's Data Filters",
    description:
      'Retrieve a list of filters for a given project.\n`active` will be either a boolean or a list for the legacy browser filters.',
  })
  .input(type({ organization_id_or_slug: type('string'), project_id_or_slug: type('string') }))
  .output(
    type(
      type({
        id: type('string').describe(
          'ID of the inbound filter, such as browser-extensions or legacy-browsers',
        ),
        active: type('boolean | string[]').describe(
          'Whether the filter is on. For legacy-browsers, the list of browsers it filters',
        ),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsOrganizationIdOrSlugProjectIdOrSlugFiltersFilterId = os
  .route({
    method: 'PUT',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/filters/{filter_id}/',
    tags: ['Projects'],
    summary: 'Update an Inbound Data Filter',
    description: 'Update various inbound data filters for a project.',
    successStatus: 204,
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      filter_id: type('string'),
      'active?': type('boolean').describe(
        'Toggle the browser-extensions, localhost, filtered-transaction, or web-crawlers filter on or off.',
      ),
      'subfilters?': type(
        type
          .enumerated(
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
          )
          .describe(
            '* `ie`\n* `edge`\n* `safari`\n* `firefox`\n* `chrome`\n* `opera`\n* `android`\n* `opera_mini`\n* `ie_pre_9`\n* `ie9`\n* `ie10`\n* `ie11`\n* `opera_pre_15`\n* `android_pre_4`\n* `safari_pre_6`\n* `opera_mini_pre_8`\n* `edge_pre_79`',
          ),
      )
        .array()
        .describe(
          '\nSpecifies which legacy browser filters should be active. Anything excluded from the list will be\ndisabled. The options are:\n- `ie` - Internet Explorer Version 11 and lower\n- `edge` - Edge Version 110 and lower\n- `safari` - Safari Version 15 and lower\n- `firefox` - Firefox Version 110 and lower\n- `chrome` - Chrome Version 110 and lower\n- `opera` - Opera Version 99 and lower\n- `android` - Android Version 3 and lower\n- `opera_mini` - Opera Mini Version 34 and lower\n\nDeprecated options:\n- `ie_pre_9` - Internet Explorer Version 8 and lower\n- `ie9` - Internet Explorer Version 9\n- `ie10` - Internet Explorer Version 10\n- `ie11` - Internet Explorer Version 11\n- `safari_pre_6` - Safari Version 5 and lower\n- `opera_pre_15` - Opera Version 14 and lower\n- `opera_mini_pre_8` - Opera Mini Version 8 and lower\n- `android_pre_4` - Android Version 3 and lower\n- `edge_pre_79` - Edge Version 18 and lower (non Chromium based)\n',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugKeys = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/keys/',
    tags: ['Projects'],
    summary: "List a Project's Client Keys",
    description: 'Return a list of client keys bound to a project.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'status?': type('string'),
    }),
  )
  .output(
    type(
      type({
        id: type('string').describe('ID of the client key, same as its public key'),
        name: type('string').describe('Name of the client key'),
        label: type('string').describe('Name of the client key, same as name'),
        public: type('string | null').describe('Public key'),
        secret: type('string | null').describe('Secret key'),
        projectId: type('number.integer').describe('ID of the project the key belongs to'),
        isActive: type('boolean').describe('Whether the client key accepts events'),
        rateLimit: type(
          type({
            window: type('number.integer').describe('Rate limit window in seconds'),
            count: type('number.integer').describe('Number of events accepted per window'),
          }),
        )
          .or('null')
          .describe("Rate limit for events sent with the key. Null when there's none"),
        dsn: type({
          secret: type('string.url').describe('DSN that includes the secret key'),
          public: type('string.url').describe('Public DSN to configure SDKs with'),
          csp: type('string.url').describe('Endpoint for Content Security Policy reports'),
          security: type('string.url').describe('Endpoint for security reports'),
          minidump: type('string.url').describe('Endpoint for minidump crash reports'),
          nel: type('string.url').describe('Endpoint for Network Error Logging reports'),
          unreal: type('string.url').describe('Endpoint for Unreal Engine crash reports'),
          crons: type('string.url').describe('Endpoint for cron monitor check-ins'),
          cdn: type('string.url').describe('URL of the JavaScript SDK Loader script'),
          playstation: type('string.url').describe('Endpoint for PlayStation crash reports'),
          integration: type('string.url').describe(
            'Base URL for integration endpoints, such as the OpenTelemetry endpoints',
          ),
          otlp_traces: type('string.url').describe('OpenTelemetry (OTLP) endpoint for traces'),
          otlp_logs: type('string.url').describe('OpenTelemetry (OTLP) endpoint for logs'),
        }).describe('DSN and ingestion endpoints for the key'),
        browserSdkVersion: type('string').describe('JavaScript SDK version the Loader serves'),
        browserSdk: type({
          choices: type('string[][]').describe(
            'JavaScript SDK versions the Loader can serve, as [value, label] pairs',
          ),
        }).describe('JavaScript SDK versions the Loader can serve'),
        dateCreated: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('When the client key was created (ISO 8601)'),
        dynamicSdkLoaderOptions: type({
          hasReplay: type('boolean').describe('Whether the Loader enables Session Replay'),
          hasPerformance: type('boolean').describe('Whether the Loader enables tracing'),
          hasDebug: type('boolean').describe('Whether the Loader loads the debug bundle'),
          hasFeedback: type('boolean').describe('Whether the Loader enables User Feedback'),
          hasLogsAndMetrics: type('boolean').describe(
            'Whether the Loader enables logs and metrics',
          ),
        }).describe('Features the JavaScript SDK Loader enables'),
        'useCase?': type('string').describe(
          'What the key is used for, such as user or profiling. Only included for superusers',
        ),
      }).describe('This represents a Sentry Project Client Key.'),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsOrganizationIdOrSlugProjectIdOrSlugKeys = os
  .route({
    method: 'POST',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/keys/',
    tags: ['Projects'],
    summary: 'Create a New Client Key',
    description:
      "Create a new client key bound to a project.  The key's secret and public key\nare generated by the server.",
    successStatus: 201,
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      )
        .or('null')
        .describe(
          'The optional name of the key. If not provided it will be automatically generated.',
        ),
      'rateLimit?': type({
        'count?': 'number.integer >= 0 | null',
        'window?': 'number.integer >= 0 & number.integer <= 86400 | null',
      }).describe(
        'Applies a rate limit to cap the number of errors accepted during a given time window. To\ndisable entirely set `rateLimit` to null.\n```json\n{\n    "rateLimit": {\n        "window": 7200, // time in seconds\n        "count": 1000 // error cap\n    }\n}\n```',
      ),
      'useCase?': type("'user' | 'profiling' | 'tempest' | 'demo'").describe(
        '* `user`\n* `profiling`\n* `tempest`\n* `demo`',
      ),
    }),
  )
  .output(
    type({
      id: type('string').describe('ID of the client key, same as its public key'),
      name: type('string').describe('Name of the client key'),
      label: type('string').describe('Name of the client key, same as name'),
      public: type('string | null').describe('Public key'),
      secret: type('string | null').describe('Secret key'),
      projectId: type('number.integer').describe('ID of the project the key belongs to'),
      isActive: type('boolean').describe('Whether the client key accepts events'),
      rateLimit: type(
        type({
          window: type('number.integer').describe('Rate limit window in seconds'),
          count: type('number.integer').describe('Number of events accepted per window'),
        }),
      )
        .or('null')
        .describe("Rate limit for events sent with the key. Null when there's none"),
      dsn: type({
        secret: type('string.url').describe('DSN that includes the secret key'),
        public: type('string.url').describe('Public DSN to configure SDKs with'),
        csp: type('string.url').describe('Endpoint for Content Security Policy reports'),
        security: type('string.url').describe('Endpoint for security reports'),
        minidump: type('string.url').describe('Endpoint for minidump crash reports'),
        nel: type('string.url').describe('Endpoint for Network Error Logging reports'),
        unreal: type('string.url').describe('Endpoint for Unreal Engine crash reports'),
        crons: type('string.url').describe('Endpoint for cron monitor check-ins'),
        cdn: type('string.url').describe('URL of the JavaScript SDK Loader script'),
        playstation: type('string.url').describe('Endpoint for PlayStation crash reports'),
        integration: type('string.url').describe(
          'Base URL for integration endpoints, such as the OpenTelemetry endpoints',
        ),
        otlp_traces: type('string.url').describe('OpenTelemetry (OTLP) endpoint for traces'),
        otlp_logs: type('string.url').describe('OpenTelemetry (OTLP) endpoint for logs'),
      }).describe('DSN and ingestion endpoints for the key'),
      browserSdkVersion: type('string').describe('JavaScript SDK version the Loader serves'),
      browserSdk: type({
        choices: type('string[][]').describe(
          'JavaScript SDK versions the Loader can serve, as [value, label] pairs',
        ),
      }).describe('JavaScript SDK versions the Loader can serve'),
      dateCreated: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the client key was created (ISO 8601)'),
      dynamicSdkLoaderOptions: type({
        hasReplay: type('boolean').describe('Whether the Loader enables Session Replay'),
        hasPerformance: type('boolean').describe('Whether the Loader enables tracing'),
        hasDebug: type('boolean').describe('Whether the Loader loads the debug bundle'),
        hasFeedback: type('boolean').describe('Whether the Loader enables User Feedback'),
        hasLogsAndMetrics: type('boolean').describe('Whether the Loader enables logs and metrics'),
      }).describe('Features the JavaScript SDK Loader enables'),
      'useCase?': type('string').describe(
        'What the key is used for, such as user or profiling. Only included for superusers',
      ),
    }).describe('This represents a Sentry Project Client Key.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyId = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/keys/{key_id}/',
    tags: ['Projects'],
    summary: 'Retrieve a Client Key',
    description: 'Return a client key bound to a project.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      key_id: type('string'),
    }),
  )
  .output(
    type({
      id: type('string').describe('ID of the client key, same as its public key'),
      name: type('string').describe('Name of the client key'),
      label: type('string').describe('Name of the client key, same as name'),
      public: type('string | null').describe('Public key'),
      secret: type('string | null').describe('Secret key'),
      projectId: type('number.integer').describe('ID of the project the key belongs to'),
      isActive: type('boolean').describe('Whether the client key accepts events'),
      rateLimit: type(
        type({
          window: type('number.integer').describe('Rate limit window in seconds'),
          count: type('number.integer').describe('Number of events accepted per window'),
        }),
      )
        .or('null')
        .describe("Rate limit for events sent with the key. Null when there's none"),
      dsn: type({
        secret: type('string.url').describe('DSN that includes the secret key'),
        public: type('string.url').describe('Public DSN to configure SDKs with'),
        csp: type('string.url').describe('Endpoint for Content Security Policy reports'),
        security: type('string.url').describe('Endpoint for security reports'),
        minidump: type('string.url').describe('Endpoint for minidump crash reports'),
        nel: type('string.url').describe('Endpoint for Network Error Logging reports'),
        unreal: type('string.url').describe('Endpoint for Unreal Engine crash reports'),
        crons: type('string.url').describe('Endpoint for cron monitor check-ins'),
        cdn: type('string.url').describe('URL of the JavaScript SDK Loader script'),
        playstation: type('string.url').describe('Endpoint for PlayStation crash reports'),
        integration: type('string.url').describe(
          'Base URL for integration endpoints, such as the OpenTelemetry endpoints',
        ),
        otlp_traces: type('string.url').describe('OpenTelemetry (OTLP) endpoint for traces'),
        otlp_logs: type('string.url').describe('OpenTelemetry (OTLP) endpoint for logs'),
      }).describe('DSN and ingestion endpoints for the key'),
      browserSdkVersion: type('string').describe('JavaScript SDK version the Loader serves'),
      browserSdk: type({
        choices: type('string[][]').describe(
          'JavaScript SDK versions the Loader can serve, as [value, label] pairs',
        ),
      }).describe('JavaScript SDK versions the Loader can serve'),
      dateCreated: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the client key was created (ISO 8601)'),
      dynamicSdkLoaderOptions: type({
        hasReplay: type('boolean').describe('Whether the Loader enables Session Replay'),
        hasPerformance: type('boolean').describe('Whether the Loader enables tracing'),
        hasDebug: type('boolean').describe('Whether the Loader loads the debug bundle'),
        hasFeedback: type('boolean').describe('Whether the Loader enables User Feedback'),
        hasLogsAndMetrics: type('boolean').describe('Whether the Loader enables logs and metrics'),
      }).describe('Features the JavaScript SDK Loader enables'),
      'useCase?': type('string').describe(
        'What the key is used for, such as user or profiling. Only included for superusers',
      ),
    }).describe('This represents a Sentry Project Client Key.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyId = os
  .route({
    method: 'PUT',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/keys/{key_id}/',
    tags: ['Projects'],
    summary: 'Update a Client Key',
    description: 'Update various settings for a client key.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      key_id: type('string'),
      'name?': type('string').describe('The name for the client key'),
      'isActive?': type('boolean').describe('Activate or deactivate the client key.'),
      'rateLimit?': type({
        'count?': 'number.integer >= 0 | null',
        'window?': 'number.integer >= 0 & number.integer <= 86400 | null',
      }).describe(
        'Applies a rate limit to cap the number of errors accepted during a given time window. To\ndisable entirely set `rateLimit` to null.\n```json\n{\n    "rateLimit": {\n        "window": 7200, // time in seconds\n        "count": 1000 // error cap\n    }\n}\n```',
      ),
      'browserSdkVersion?': type("'latest' | '7.x'").describe(
        'The Sentry Javascript SDK version to use. The currently supported options are:\n\n* `latest` - Most recent version\n* `7.x` - Version 7 releases',
      ),
      'dynamicSdkLoaderOptions?': type({
        'hasReplay?': 'boolean',
        'hasPerformance?': 'boolean',
        'hasDebug?': 'boolean',
        'hasFeedback?': 'boolean',
        'hasLogsAndMetrics?': 'boolean',
      }).describe(
        'Configures multiple options for the Javascript Loader Script.\n- `Performance Monitoring`\n- `Debug Bundles & Logging`\n- `Session Replay` - Note that the loader will load the ES6 bundle instead of the ES5 bundle.\n- `User Feedback` - Note that the loader will load the ES6 bundle instead of the ES5 bundle.\n- `Logs and Metrics` - Note that the loader will load the ES6 bundle instead of the ES5 bundle. Requires SDK >= 10.0.0.\n```json\n{\n    "dynamicSdkLoaderOptions": {\n        "hasReplay": true,\n        "hasPerformance": true,\n        "hasDebug": true,\n        "hasFeedback": true,\n        "hasLogsAndMetrics": true\n    }\n}\n```',
      ),
    }),
  )
  .output(
    type({
      id: type('string').describe('ID of the client key, same as its public key'),
      name: type('string').describe('Name of the client key'),
      label: type('string').describe('Name of the client key, same as name'),
      public: type('string | null').describe('Public key'),
      secret: type('string | null').describe('Secret key'),
      projectId: type('number.integer').describe('ID of the project the key belongs to'),
      isActive: type('boolean').describe('Whether the client key accepts events'),
      rateLimit: type(
        type({
          window: type('number.integer').describe('Rate limit window in seconds'),
          count: type('number.integer').describe('Number of events accepted per window'),
        }),
      )
        .or('null')
        .describe("Rate limit for events sent with the key. Null when there's none"),
      dsn: type({
        secret: type('string.url').describe('DSN that includes the secret key'),
        public: type('string.url').describe('Public DSN to configure SDKs with'),
        csp: type('string.url').describe('Endpoint for Content Security Policy reports'),
        security: type('string.url').describe('Endpoint for security reports'),
        minidump: type('string.url').describe('Endpoint for minidump crash reports'),
        nel: type('string.url').describe('Endpoint for Network Error Logging reports'),
        unreal: type('string.url').describe('Endpoint for Unreal Engine crash reports'),
        crons: type('string.url').describe('Endpoint for cron monitor check-ins'),
        cdn: type('string.url').describe('URL of the JavaScript SDK Loader script'),
        playstation: type('string.url').describe('Endpoint for PlayStation crash reports'),
        integration: type('string.url').describe(
          'Base URL for integration endpoints, such as the OpenTelemetry endpoints',
        ),
        otlp_traces: type('string.url').describe('OpenTelemetry (OTLP) endpoint for traces'),
        otlp_logs: type('string.url').describe('OpenTelemetry (OTLP) endpoint for logs'),
      }).describe('DSN and ingestion endpoints for the key'),
      browserSdkVersion: type('string').describe('JavaScript SDK version the Loader serves'),
      browserSdk: type({
        choices: type('string[][]').describe(
          'JavaScript SDK versions the Loader can serve, as [value, label] pairs',
        ),
      }).describe('JavaScript SDK versions the Loader can serve'),
      dateCreated: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the client key was created (ISO 8601)'),
      dynamicSdkLoaderOptions: type({
        hasReplay: type('boolean').describe('Whether the Loader enables Session Replay'),
        hasPerformance: type('boolean').describe('Whether the Loader enables tracing'),
        hasDebug: type('boolean').describe('Whether the Loader loads the debug bundle'),
        hasFeedback: type('boolean').describe('Whether the Loader enables User Feedback'),
        hasLogsAndMetrics: type('boolean').describe('Whether the Loader enables logs and metrics'),
      }).describe('Features the JavaScript SDK Loader enables'),
      'useCase?': type('string').describe(
        'What the key is used for, such as user or profiling. Only included for superusers',
      ),
    }).describe('This represents a Sentry Project Client Key.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsOrganizationIdOrSlugProjectIdOrSlugKeysKeyId = os
  .route({
    method: 'DELETE',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/keys/{key_id}/',
    tags: ['Projects'],
    summary: 'Delete a Client Key',
    description: 'Delete a client key for a given project.',
    successStatus: 204,
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      key_id: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugMembers = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/members/',
    tags: ['Projects'],
    summary: "List a Project's Organization Members",
    description:
      'Returns a list of active organization members that belong to any team assigned to the project.',
  })
  .input(type({ organization_id_or_slug: type('string'), project_id_or_slug: type('string') }))
  .output(
    type(
      type({
        'externalUsers?': type(
          type({
            'externalId?': type('string').describe('ID of the user or team in the provider'),
            'userId?': type('string').describe('ID of the Sentry user. Only set for user mappings'),
            'teamId?': type('string').describe('ID of the Sentry team. Only set for team mappings'),
            id: type('string').describe('ID of the external actor mapping'),
            provider: type('string').describe(
              'Provider of the external actor, such as github or slack',
            ),
            externalName: type('string').describe(
              'Name of the user or team in the provider, such as @octocat',
            ),
            integrationId: type('string').describe('ID of the integration the mapping belongs to'),
          }),
        )
          .array()
          .describe(
            "Users in external providers, such as Slack or GitHub, linked to the member's user. Included only when requested",
          ),
        id: type('string').describe('Organization member ID'),
        email: type('string').describe(
          "Email address of the member's user, or the invited email address if they have no account yet",
        ),
        name: type('string').describe(
          "Display name of the member's user, or their email address if they have no account yet",
        ),
        user: type(
          type({
            'identities?': type(
              type({
                id: type('string').describe('SSO identity ID'),
                name: type('string').describe("User's identifier at the auth provider"),
                organization: type({
                  slug: type('string').describe('Organization slug'),
                  name: type('string').describe('Organization name'),
                }).describe('Organization the auth provider belongs to'),
                provider: type({
                  id: type('string').describe('Auth provider key, such as google or saml2'),
                  name: type('string').describe('Display name of the auth provider'),
                }).describe('Auth provider of the identity'),
                dateVerified: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'When the identity was last verified by signing in through the auth provider',
                ),
                dateSynced: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('When the identity was last synced from the auth provider'),
              }),
            )
              .array()
              .describe(
                'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
              ),
            'avatar?': type({
              'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe(
                'Avatar type',
              ),
              'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
                .or('null')
                .describe('ID of the uploaded avatar image, or null'),
              'avatarUrl?': type('string | null').describe(
                'URL of the avatar image, or null if none is set',
              ),
            }).describe('User avatar'),
            'authenticators?': type(
              type({
                id: type('string').describe('Authenticator ID'),
                type: type('string').describe(
                  'Authenticator type, such as totp, sms, u2f or recovery',
                ),
                name: type('string').describe('Display name of the authenticator type'),
                dateCreated: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('When the authenticator was added'),
                dateUsed: type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                )
                  .or('null')
                  .describe('When the authenticator was last used, or null'),
              }),
            )
              .array()
              .describe(
                'Two-factor authenticators of the user, without backup methods such as recovery codes',
              ),
            'canReset2fa?': type('boolean').describe(
              "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
            ),
            id: type('string')
              .and(/^[0-9]+$/)
              .describe('User ID'),
            name: type('string').describe(
              "Display name: the user's name, or their email or username if no name is set",
            ),
            username: type('string').describe('Username'),
            email: type('string').describe('Primary email address'),
            avatarUrl: type('string').describe('Gravatar URL for the primary email address'),
            isActive: type('boolean').describe('Whether the account is active'),
            isSuspended: type('boolean').describe(
              "Whether the account is suspended. Suspended users can't sign in",
            ),
            hasPasswordAuth: type('boolean').describe('Whether the user has a password set'),
            isManaged: type('boolean').describe(
              'Whether the account is managed, which stops the user from changing their username, password and similar details',
            ),
            dateJoined: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('When the account was created'),
            lastLogin: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('When the user last signed in, or null'),
            has2fa: type('boolean').describe(
              'Whether the user has two-factor authentication enabled',
            ),
            lastActive: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('When the user was last active, or null'),
            isSuperuser: type('boolean').describe('Whether the user is a superuser'),
            isStaff: type('boolean').describe('Whether the user has staff status'),
            experiments: type({ '[string]': 'string' }).describe(
              'Deprecated. Always an empty object',
            ),
            emails: type(
              type({
                id: type('string').describe('Email ID'),
                email: type('string').describe('Email address'),
                is_verified: type('boolean').describe('Whether the email address is verified'),
              }),
            )
              .array()
              .describe(
                'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
              ),
          }),
        )
          .or('null')
          .describe(
            "The member's user. Null for invited members without an account, or if the user can't be found",
          ),
        orgRole: type('string').describe("ID of the member's organization role"),
        pending: type('boolean').describe(
          "Whether the member has no user account linked yet, as with an invite that hasn't been accepted",
        ),
        expired: type('boolean').describe("Whether the member's invite has expired"),
        flags: type({
          'idp:provisioned': type('boolean').describe(
            "Whether the member is provisioned and managed through the organization's identity provider (SCIM)",
          ),
          'idp:role-restricted': type('boolean').describe(
            "Whether the member's organization role is set by the identity provider through SCIM",
          ),
          'sso:linked': type('boolean').describe(
            "Whether the member has linked their account to the organization's SSO provider",
          ),
          'sso:invalid': type('boolean').describe("Whether the member's SSO link is invalid"),
          'member-limit:restricted': type('boolean').describe(
            "Whether the member is restricted by the plan's member limit",
          ),
          'partnership:restricted': type('boolean').describe(
            "Whether the member is managed by an active partnership and can't be changed until it ends",
          ),
        }).describe('Member flags'),
        dateCreated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the member was added or invited'),
        inviteStatus: type(
          "'approved' | 'requested_to_be_invited' | 'requested_to_join' | null",
        ).describe('Invite status'),
        inviterName: type('string | null').describe(
          'Name of the user who invited the member, or null',
        ),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlug = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/monitors/{monitor_id_or_slug}/',
    tags: ['Crons'],
    summary: 'Retrieve a Monitor for a Project',
    description: 'Retrieves details for a monitor.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      monitor_id_or_slug: type('string'),
    }),
  )
  .output(
    type({
      id: type('string').describe('ID of the monitor'),
      name: type('string').describe('Name of the monitor'),
      slug: type('string').describe('Slug that identifies the monitor in the organization'),
      status: type("'active' | 'disabled' | 'pending_deletion' | 'deletion_in_progress'").describe(
        "Status of the monitor. Disabled monitors don't accept check-ins",
      ),
      isMuted: type('boolean').describe(
        "Whether incidents are muted in all of the monitor's environments",
      ),
      isUpserting: type('boolean').describe(
        'Whether the most recent check-in was an upsert check-in',
      ),
      config: type({
        schedule_type: type("'crontab' | 'interval'").describe(
          'Type of schedule: crontab or interval',
        ),
        schedule: type('string')
          .or(
            type("number.integer | 'year' | 'month' | 'week' | 'day' | 'hour' | 'minute'").array(),
          )
          .describe(
            'Schedule of the monitor: a crontab string, or a [value, unit] pair for intervals, such as [1, "day"]',
          ),
        checkin_margin: type('number.integer | null').describe(
          'How long in minutes after the expected check-in time to wait before the check-in counts as missed',
        ),
        max_runtime: type('number.integer | null').describe(
          'How long in minutes a check-in can stay in progress before it counts as failed',
        ),
        timezone: type('string | null').describe(
          'Timezone the schedule is evaluated in, as a tz database name',
        ),
        failure_issue_threshold: type('number.integer | null').describe(
          'Number of consecutive missed or failed check-ins before an issue is created',
        ),
        recovery_threshold: type('number.integer | null').describe(
          'Number of consecutive successful check-ins before the issue is resolved',
        ),
        alert_rule_id: type('number.integer | null').describe(
          'ID of the alert rule linked to the monitor',
        ),
      }).describe('Configuration of the monitor'),
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the monitor was created (ISO 8601)'),
      project: type({
        'stats?': type('number.integer[][]')
          .or(type({ '[string]': 'number.integer' }))
          .describe(
            'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
          ),
        'transactionStats?': type('number.integer[][]').describe(
          'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
        ),
        'sessionStats?': type({
          currentCrashFreeRate: type('number | null').describe(
            "Crash-free rate in the current period, as a percentage. Null when there's no session data",
          ),
          previousCrashFreeRate: type('number | null').describe(
            "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
          ),
          hasHealthData: type('boolean').describe(
            'Whether the project has release health (session) data',
          ),
        }).describe(
          'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
        ),
        id: type('string')
          .and(/^[0-9]+$/)
          .describe('ID of the project'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .describe('Slug of the project'),
        name: type('string').describe('Name of the project'),
        platform: type('string | null').describe('Platform of the project'),
        dateCreated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the project was created (ISO 8601)'),
        isBookmarked: type('boolean').describe(
          'Whether the requesting user bookmarked the project',
        ),
        isMember: type('boolean').describe(
          'Whether the requesting user is a member of a team with access to the project',
        ),
        features: type('string[]').describe('Features enabled for the project'),
        firstEvent: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('When the project received its first event (ISO 8601)'),
        firstTransactionEvent: type('boolean').describe(
          'Whether the project has sent transactions',
        ),
        access: type('string[]').describe(
          'Scopes the requesting user has on the project through team membership and organization role',
        ),
        hasAccess: type('boolean').describe(
          'Whether the requesting user has access to the project',
        ),
        hasFeedbacks: type('boolean').describe('Whether the project has sent user feedback'),
        hasFlags: type('boolean').describe('Whether the project has sent feature flags'),
        hasMinifiedStackTrace: type('boolean').describe(
          'Whether the project has sent an event with a minified stack trace',
        ),
        hasMonitors: type('boolean').describe('Whether the project has cron monitors'),
        hasNewFeedbacks: type('boolean').describe(
          'Whether the project has sent user feedback from the user feedback widget',
        ),
        hasProfiles: type('boolean').describe('Whether the project has sent profiles'),
        hasReplays: type('boolean').describe('Whether the project has sent replays'),
        hasSessions: type('boolean').describe('Whether the project has sent sessions'),
        hasInsightsHttp: type('boolean').describe(
          'Whether the project has sent HTTP request spans used by Insights',
        ),
        hasInsightsDb: type('boolean').describe(
          'Whether the project has sent database spans used by Insights',
        ),
        hasInsightsAssets: type('boolean').describe(
          'Whether the project has sent asset spans used by Insights',
        ),
        hasInsightsAppStart: type('boolean').describe(
          'Whether the project has sent app start spans used by Insights',
        ),
        hasInsightsScreenLoad: type('boolean').describe(
          'Whether the project has sent screen load spans used by Insights',
        ),
        hasInsightsVitals: type('boolean').describe(
          'Whether the project has sent web vitals spans used by Insights',
        ),
        hasInsightsCaches: type('boolean').describe(
          'Whether the project has sent cache spans used by Insights',
        ),
        hasInsightsQueues: type('boolean').describe(
          'Whether the project has sent queue spans used by Insights',
        ),
        hasInsightsAgentMonitoring: type('boolean').describe(
          'Whether the project has sent AI agent spans used by Insights',
        ),
        hasInsightsMCP: type('boolean').describe(
          'Whether the project has sent MCP spans used by Insights',
        ),
        hasLogs: type('boolean').describe(
          'Whether the project has sent logs. Always true outside sentry.io',
        ),
        hasTraceMetrics: type('boolean').describe(
          'Whether the project has sent trace metrics. Always true outside sentry.io',
        ),
        isInternal: type('boolean').describe(
          "Whether this is the Sentry install's own internal project",
        ),
        isPublic: type('boolean').describe('Whether the project is public'),
        avatar: type({
          'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe('Avatar type'),
          'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
            .or('null')
            .describe('ID of the uploaded avatar image, or null'),
          'avatarUrl?': type('string | null').describe(
            'URL of the avatar image, or null if none is set',
          ),
        }).describe('Avatar of the project. Always a letter avatar'),
        color: type('string').describe(
          'Hex color code for the project, derived from its slug unless set explicitly',
        ),
        status: type('string').describe('Status of the project: active, deleted, or unknown'),
      }).describe('Project the monitor belongs to'),
      environments: type(
        type({
          name: type('string').describe('Name of the environment'),
          status: type(
            "'active' | 'disabled' | 'pending_deletion' | 'deletion_in_progress' | 'ok' | 'error'",
          ).describe('Status of the monitor in the environment'),
          isMuted: type('boolean').describe(
            'Whether incidents are muted for the monitor in the environment',
          ),
          dateCreated: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When the monitor was created (ISO 8601)'),
          lastCheckIn: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe(
              'When the most recent check-in was received, not counting missed check-ins (ISO 8601)',
            ),
          nextCheckIn: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('When the next check-in is expected (ISO 8601)'),
          nextCheckInLatest: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe(
              'Latest time the next check-in can arrive before it counts as missed (ISO 8601)',
            ),
          activeIncident: type(
            type({
              startingTimestamp: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe('When the incident started (ISO 8601)'),
              resolvingTimestamp: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe('When the incident was resolved (ISO 8601)'),
              brokenNotice: type(
                type({
                  userNotifiedTimestamp: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  )
                    .or('null')
                    .describe(
                      'When users were notified that the monitor environment looks broken (ISO 8601)',
                    ),
                  environmentMutedTimestamp: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  )
                    .or('null')
                    .describe('When the broken monitor environment was muted (ISO 8601)'),
                }),
              )
                .or('null')
                .describe(
                  "Details of the broken monitor notice for the incident. Null when there's none",
                ),
            }),
          )
            .or('null')
            .describe(
              "Unresolved incident for the monitor in the environment. Null when there's none",
            ),
        }),
      )
        .array()
        .describe('Environments the monitor has received check-ins for'),
      owner: type(
        type({
          type: type("'user' | 'team'").describe('Whether the actor is a user or a team'),
          id: type('string').describe('ID of the user or team'),
          name: type('string').describe('Display name of the user, or slug of the team'),
          'email?': type('string').describe('Email address of the user. Only set for users'),
        }),
      )
        .or('null')
        .describe("Team or user that owns the monitor. Null when there's no owner"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlug = os
  .route({
    method: 'PUT',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/monitors/{monitor_id_or_slug}/',
    tags: ['Crons'],
    summary: 'Update a Monitor for a Project',
    description: 'Update a monitor.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      monitor_id_or_slug: type('string'),
      project: type('string').describe('The project ID or slug to associate the monitor to.'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          'Name of the monitor. Used for notifications. If not set the slug will be derived from your monitor name.',
        ),
      config: type({
        'schedule_type?': type("'crontab' | 'interval'").describe(
          'Currently supports "crontab" or "interval"\n\n* `crontab`\n* `interval`',
        ),
        schedule: type('unknown').describe(
          "Varies depending on the schedule_type. Is either a crontab string, or a 2 element tuple for intervals (e.g. [1, 'day'])",
        ),
        'checkin_margin?': type('number.integer >= 1 & number.integer <= 40320 | null').describe(
          'How long (in minutes) after the expected checkin time will we wait until we consider the checkin to have been missed.',
        ),
        'max_runtime?': type('number.integer >= 1 & number.integer <= 10080 | null').describe(
          'How long (in minutes) is the checkin allowed to run for in CheckInStatus.IN_PROGRESS before it is considered failed. Maximum 10080 (7 days).',
        ),
        'timezone?': type
          .enumerated(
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
          )
          .describe(
            'tz database style timezone string\n\n* `Africa/Abidjan`\n* `Africa/Accra`\n* `Africa/Addis_Ababa`\n* `Africa/Algiers`\n* `Africa/Asmara`\n* `Africa/Asmera`\n* `Africa/Bamako`\n* `Africa/Bangui`\n* `Africa/Banjul`\n* `Africa/Bissau`\n* `Africa/Blantyre`\n* `Africa/Brazzaville`\n* `Africa/Bujumbura`\n* `Africa/Cairo`\n* `Africa/Casablanca`\n* `Africa/Ceuta`\n* `Africa/Conakry`\n* `Africa/Dakar`\n* `Africa/Dar_es_Salaam`\n* `Africa/Djibouti`\n* `Africa/Douala`\n* `Africa/El_Aaiun`\n* `Africa/Freetown`\n* `Africa/Gaborone`\n* `Africa/Harare`\n* `Africa/Johannesburg`\n* `Africa/Juba`\n* `Africa/Kampala`\n* `Africa/Khartoum`\n* `Africa/Kigali`\n* `Africa/Kinshasa`\n* `Africa/Lagos`\n* `Africa/Libreville`\n* `Africa/Lome`\n* `Africa/Luanda`\n* `Africa/Lubumbashi`\n* `Africa/Lusaka`\n* `Africa/Malabo`\n* `Africa/Maputo`\n* `Africa/Maseru`\n* `Africa/Mbabane`\n* `Africa/Mogadishu`\n* `Africa/Monrovia`\n* `Africa/Nairobi`\n* `Africa/Ndjamena`\n* `Africa/Niamey`\n* `Africa/Nouakchott`\n* `Africa/Ouagadougou`\n* `Africa/Porto-Novo`\n* `Africa/Sao_Tome`\n* `Africa/Timbuktu`\n* `Africa/Tripoli`\n* `Africa/Tunis`\n* `Africa/Windhoek`\n* `America/Adak`\n* `America/Anchorage`\n* `America/Anguilla`\n* `America/Antigua`\n* `America/Araguaina`\n* `America/Argentina/Buenos_Aires`\n* `America/Argentina/Catamarca`\n* `America/Argentina/ComodRivadavia`\n* `America/Argentina/Cordoba`\n* `America/Argentina/Jujuy`\n* `America/Argentina/La_Rioja`\n* `America/Argentina/Mendoza`\n* `America/Argentina/Rio_Gallegos`\n* `America/Argentina/Salta`\n* `America/Argentina/San_Juan`\n* `America/Argentina/San_Luis`\n* `America/Argentina/Tucuman`\n* `America/Argentina/Ushuaia`\n* `America/Aruba`\n* `America/Asuncion`\n* `America/Atikokan`\n* `America/Atka`\n* `America/Bahia`\n* `America/Bahia_Banderas`\n* `America/Barbados`\n* `America/Belem`\n* `America/Belize`\n* `America/Blanc-Sablon`\n* `America/Boa_Vista`\n* `America/Bogota`\n* `America/Boise`\n* `America/Buenos_Aires`\n* `America/Cambridge_Bay`\n* `America/Campo_Grande`\n* `America/Cancun`\n* `America/Caracas`\n* `America/Catamarca`\n* `America/Cayenne`\n* `America/Cayman`\n* `America/Chicago`\n* `America/Chihuahua`\n* `America/Ciudad_Juarez`\n* `America/Coral_Harbour`\n* `America/Cordoba`\n* `America/Costa_Rica`\n* `America/Coyhaique`\n* `America/Creston`\n* `America/Cuiaba`\n* `America/Curacao`\n* `America/Danmarkshavn`\n* `America/Dawson`\n* `America/Dawson_Creek`\n* `America/Denver`\n* `America/Detroit`\n* `America/Dominica`\n* `America/Edmonton`\n* `America/Eirunepe`\n* `America/El_Salvador`\n* `America/Ensenada`\n* `America/Fort_Nelson`\n* `America/Fort_Wayne`\n* `America/Fortaleza`\n* `America/Glace_Bay`\n* `America/Godthab`\n* `America/Goose_Bay`\n* `America/Grand_Turk`\n* `America/Grenada`\n* `America/Guadeloupe`\n* `America/Guatemala`\n* `America/Guayaquil`\n* `America/Guyana`\n* `America/Halifax`\n* `America/Havana`\n* `America/Hermosillo`\n* `America/Indiana/Indianapolis`\n* `America/Indiana/Knox`\n* `America/Indiana/Marengo`\n* `America/Indiana/Petersburg`\n* `America/Indiana/Tell_City`\n* `America/Indiana/Vevay`\n* `America/Indiana/Vincennes`\n* `America/Indiana/Winamac`\n* `America/Indianapolis`\n* `America/Inuvik`\n* `America/Iqaluit`\n* `America/Jamaica`\n* `America/Jujuy`\n* `America/Juneau`\n* `America/Kentucky/Louisville`\n* `America/Kentucky/Monticello`\n* `America/Knox_IN`\n* `America/Kralendijk`\n* `America/La_Paz`\n* `America/Lima`\n* `America/Los_Angeles`\n* `America/Louisville`\n* `America/Lower_Princes`\n* `America/Maceio`\n* `America/Managua`\n* `America/Manaus`\n* `America/Marigot`\n* `America/Martinique`\n* `America/Matamoros`\n* `America/Mazatlan`\n* `America/Mendoza`\n* `America/Menominee`\n* `America/Merida`\n* `America/Metlakatla`\n* `America/Mexico_City`\n* `America/Miquelon`\n* `America/Moncton`\n* `America/Monterrey`\n* `America/Montevideo`\n* `America/Montreal`\n* `America/Montserrat`\n* `America/Nassau`\n* `America/New_York`\n* `America/Nipigon`\n* `America/Nome`\n* `America/Noronha`\n* `America/North_Dakota/Beulah`\n* `America/North_Dakota/Center`\n* `America/North_Dakota/New_Salem`\n* `America/Nuuk`\n* `America/Ojinaga`\n* `America/Panama`\n* `America/Pangnirtung`\n* `America/Paramaribo`\n* `America/Phoenix`\n* `America/Port-au-Prince`\n* `America/Port_of_Spain`\n* `America/Porto_Acre`\n* `America/Porto_Velho`\n* `America/Puerto_Rico`\n* `America/Punta_Arenas`\n* `America/Rainy_River`\n* `America/Rankin_Inlet`\n* `America/Recife`\n* `America/Regina`\n* `America/Resolute`\n* `America/Rio_Branco`\n* `America/Rosario`\n* `America/Santa_Isabel`\n* `America/Santarem`\n* `America/Santiago`\n* `America/Santo_Domingo`\n* `America/Sao_Paulo`\n* `America/Scoresbysund`\n* `America/Shiprock`\n* `America/Sitka`\n* `America/St_Barthelemy`\n* `America/St_Johns`\n* `America/St_Kitts`\n* `America/St_Lucia`\n* `America/St_Thomas`\n* `America/St_Vincent`\n* `America/Swift_Current`\n* `America/Tegucigalpa`\n* `America/Thule`\n* `America/Thunder_Bay`\n* `America/Tijuana`\n* `America/Toronto`\n* `America/Tortola`\n* `America/Vancouver`\n* `America/Virgin`\n* `America/Whitehorse`\n* `America/Winnipeg`\n* `America/Yakutat`\n* `America/Yellowknife`\n* `Antarctica/Casey`\n* `Antarctica/Davis`\n* `Antarctica/DumontDUrville`\n* `Antarctica/Macquarie`\n* `Antarctica/Mawson`\n* `Antarctica/McMurdo`\n* `Antarctica/Palmer`\n* `Antarctica/Rothera`\n* `Antarctica/South_Pole`\n* `Antarctica/Syowa`\n* `Antarctica/Troll`\n* `Antarctica/Vostok`\n* `Arctic/Longyearbyen`\n* `Asia/Aden`\n* `Asia/Almaty`\n* `Asia/Amman`\n* `Asia/Anadyr`\n* `Asia/Aqtau`\n* `Asia/Aqtobe`\n* `Asia/Ashgabat`\n* `Asia/Ashkhabad`\n* `Asia/Atyrau`\n* `Asia/Baghdad`\n* `Asia/Bahrain`\n* `Asia/Baku`\n* `Asia/Bangkok`\n* `Asia/Barnaul`\n* `Asia/Beirut`\n* `Asia/Bishkek`\n* `Asia/Brunei`\n* `Asia/Calcutta`\n* `Asia/Chita`\n* `Asia/Choibalsan`\n* `Asia/Chongqing`\n* `Asia/Chungking`\n* `Asia/Colombo`\n* `Asia/Dacca`\n* `Asia/Damascus`\n* `Asia/Dhaka`\n* `Asia/Dili`\n* `Asia/Dubai`\n* `Asia/Dushanbe`\n* `Asia/Famagusta`\n* `Asia/Gaza`\n* `Asia/Harbin`\n* `Asia/Hebron`\n* `Asia/Ho_Chi_Minh`\n* `Asia/Hong_Kong`\n* `Asia/Hovd`\n* `Asia/Irkutsk`\n* `Asia/Istanbul`\n* `Asia/Jakarta`\n* `Asia/Jayapura`\n* `Asia/Jerusalem`\n* `Asia/Kabul`\n* `Asia/Kamchatka`\n* `Asia/Karachi`\n* `Asia/Kashgar`\n* `Asia/Kathmandu`\n* `Asia/Katmandu`\n* `Asia/Khandyga`\n* `Asia/Kolkata`\n* `Asia/Krasnoyarsk`\n* `Asia/Kuala_Lumpur`\n* `Asia/Kuching`\n* `Asia/Kuwait`\n* `Asia/Macao`\n* `Asia/Macau`\n* `Asia/Magadan`\n* `Asia/Makassar`\n* `Asia/Manila`\n* `Asia/Muscat`\n* `Asia/Nicosia`\n* `Asia/Novokuznetsk`\n* `Asia/Novosibirsk`\n* `Asia/Omsk`\n* `Asia/Oral`\n* `Asia/Phnom_Penh`\n* `Asia/Pontianak`\n* `Asia/Pyongyang`\n* `Asia/Qatar`\n* `Asia/Qostanay`\n* `Asia/Qyzylorda`\n* `Asia/Rangoon`\n* `Asia/Riyadh`\n* `Asia/Saigon`\n* `Asia/Sakhalin`\n* `Asia/Samarkand`\n* `Asia/Seoul`\n* `Asia/Shanghai`\n* `Asia/Singapore`\n* `Asia/Srednekolymsk`\n* `Asia/Taipei`\n* `Asia/Tashkent`\n* `Asia/Tbilisi`\n* `Asia/Tehran`\n* `Asia/Tel_Aviv`\n* `Asia/Thimbu`\n* `Asia/Thimphu`\n* `Asia/Tokyo`\n* `Asia/Tomsk`\n* `Asia/Ujung_Pandang`\n* `Asia/Ulaanbaatar`\n* `Asia/Ulan_Bator`\n* `Asia/Urumqi`\n* `Asia/Ust-Nera`\n* `Asia/Vientiane`\n* `Asia/Vladivostok`\n* `Asia/Yakutsk`\n* `Asia/Yangon`\n* `Asia/Yekaterinburg`\n* `Asia/Yerevan`\n* `Atlantic/Azores`\n* `Atlantic/Bermuda`\n* `Atlantic/Canary`\n* `Atlantic/Cape_Verde`\n* `Atlantic/Faeroe`\n* `Atlantic/Faroe`\n* `Atlantic/Jan_Mayen`\n* `Atlantic/Madeira`\n* `Atlantic/Reykjavik`\n* `Atlantic/South_Georgia`\n* `Atlantic/St_Helena`\n* `Atlantic/Stanley`\n* `Australia/ACT`\n* `Australia/Adelaide`\n* `Australia/Brisbane`\n* `Australia/Broken_Hill`\n* `Australia/Canberra`\n* `Australia/Currie`\n* `Australia/Darwin`\n* `Australia/Eucla`\n* `Australia/Hobart`\n* `Australia/LHI`\n* `Australia/Lindeman`\n* `Australia/Lord_Howe`\n* `Australia/Melbourne`\n* `Australia/NSW`\n* `Australia/North`\n* `Australia/Perth`\n* `Australia/Queensland`\n* `Australia/South`\n* `Australia/Sydney`\n* `Australia/Tasmania`\n* `Australia/Victoria`\n* `Australia/West`\n* `Australia/Yancowinna`\n* `Brazil/Acre`\n* `Brazil/DeNoronha`\n* `Brazil/East`\n* `Brazil/West`\n* `CET`\n* `CST6CDT`\n* `Canada/Atlantic`\n* `Canada/Central`\n* `Canada/Eastern`\n* `Canada/Mountain`\n* `Canada/Newfoundland`\n* `Canada/Pacific`\n* `Canada/Saskatchewan`\n* `Canada/Yukon`\n* `Chile/Continental`\n* `Chile/EasterIsland`\n* `Cuba`\n* `EET`\n* `EST`\n* `EST5EDT`\n* `Egypt`\n* `Eire`\n* `Etc/GMT`\n* `Etc/GMT+0`\n* `Etc/GMT+1`\n* `Etc/GMT+10`\n* `Etc/GMT+11`\n* `Etc/GMT+12`\n* `Etc/GMT+2`\n* `Etc/GMT+3`\n* `Etc/GMT+4`\n* `Etc/GMT+5`\n* `Etc/GMT+6`\n* `Etc/GMT+7`\n* `Etc/GMT+8`\n* `Etc/GMT+9`\n* `Etc/GMT-0`\n* `Etc/GMT-1`\n* `Etc/GMT-10`\n* `Etc/GMT-11`\n* `Etc/GMT-12`\n* `Etc/GMT-13`\n* `Etc/GMT-14`\n* `Etc/GMT-2`\n* `Etc/GMT-3`\n* `Etc/GMT-4`\n* `Etc/GMT-5`\n* `Etc/GMT-6`\n* `Etc/GMT-7`\n* `Etc/GMT-8`\n* `Etc/GMT-9`\n* `Etc/GMT0`\n* `Etc/Greenwich`\n* `Etc/UCT`\n* `Etc/UTC`\n* `Etc/Universal`\n* `Etc/Zulu`\n* `Europe/Amsterdam`\n* `Europe/Andorra`\n* `Europe/Astrakhan`\n* `Europe/Athens`\n* `Europe/Belfast`\n* `Europe/Belgrade`\n* `Europe/Berlin`\n* `Europe/Bratislava`\n* `Europe/Brussels`\n* `Europe/Bucharest`\n* `Europe/Budapest`\n* `Europe/Busingen`\n* `Europe/Chisinau`\n* `Europe/Copenhagen`\n* `Europe/Dublin`\n* `Europe/Gibraltar`\n* `Europe/Guernsey`\n* `Europe/Helsinki`\n* `Europe/Isle_of_Man`\n* `Europe/Istanbul`\n* `Europe/Jersey`\n* `Europe/Kaliningrad`\n* `Europe/Kiev`\n* `Europe/Kirov`\n* `Europe/Kyiv`\n* `Europe/Lisbon`\n* `Europe/Ljubljana`\n* `Europe/London`\n* `Europe/Luxembourg`\n* `Europe/Madrid`\n* `Europe/Malta`\n* `Europe/Mariehamn`\n* `Europe/Minsk`\n* `Europe/Monaco`\n* `Europe/Moscow`\n* `Europe/Nicosia`\n* `Europe/Oslo`\n* `Europe/Paris`\n* `Europe/Podgorica`\n* `Europe/Prague`\n* `Europe/Riga`\n* `Europe/Rome`\n* `Europe/Samara`\n* `Europe/San_Marino`\n* `Europe/Sarajevo`\n* `Europe/Saratov`\n* `Europe/Simferopol`\n* `Europe/Skopje`\n* `Europe/Sofia`\n* `Europe/Stockholm`\n* `Europe/Tallinn`\n* `Europe/Tirane`\n* `Europe/Tiraspol`\n* `Europe/Ulyanovsk`\n* `Europe/Uzhgorod`\n* `Europe/Vaduz`\n* `Europe/Vatican`\n* `Europe/Vienna`\n* `Europe/Vilnius`\n* `Europe/Volgograd`\n* `Europe/Warsaw`\n* `Europe/Zagreb`\n* `Europe/Zaporozhye`\n* `Europe/Zurich`\n* `GB`\n* `GB-Eire`\n* `GMT`\n* `GMT+0`\n* `GMT-0`\n* `GMT0`\n* `Greenwich`\n* `HST`\n* `Hongkong`\n* `Iceland`\n* `Indian/Antananarivo`\n* `Indian/Chagos`\n* `Indian/Christmas`\n* `Indian/Cocos`\n* `Indian/Comoro`\n* `Indian/Kerguelen`\n* `Indian/Mahe`\n* `Indian/Maldives`\n* `Indian/Mauritius`\n* `Indian/Mayotte`\n* `Indian/Reunion`\n* `Iran`\n* `Israel`\n* `Jamaica`\n* `Japan`\n* `Kwajalein`\n* `Libya`\n* `MET`\n* `MST`\n* `MST7MDT`\n* `Mexico/BajaNorte`\n* `Mexico/BajaSur`\n* `Mexico/General`\n* `NZ`\n* `NZ-CHAT`\n* `Navajo`\n* `PRC`\n* `PST8PDT`\n* `Pacific/Apia`\n* `Pacific/Auckland`\n* `Pacific/Bougainville`\n* `Pacific/Chatham`\n* `Pacific/Chuuk`\n* `Pacific/Easter`\n* `Pacific/Efate`\n* `Pacific/Enderbury`\n* `Pacific/Fakaofo`\n* `Pacific/Fiji`\n* `Pacific/Funafuti`\n* `Pacific/Galapagos`\n* `Pacific/Gambier`\n* `Pacific/Guadalcanal`\n* `Pacific/Guam`\n* `Pacific/Honolulu`\n* `Pacific/Johnston`\n* `Pacific/Kanton`\n* `Pacific/Kiritimati`\n* `Pacific/Kosrae`\n* `Pacific/Kwajalein`\n* `Pacific/Majuro`\n* `Pacific/Marquesas`\n* `Pacific/Midway`\n* `Pacific/Nauru`\n* `Pacific/Niue`\n* `Pacific/Norfolk`\n* `Pacific/Noumea`\n* `Pacific/Pago_Pago`\n* `Pacific/Palau`\n* `Pacific/Pitcairn`\n* `Pacific/Pohnpei`\n* `Pacific/Ponape`\n* `Pacific/Port_Moresby`\n* `Pacific/Rarotonga`\n* `Pacific/Saipan`\n* `Pacific/Samoa`\n* `Pacific/Tahiti`\n* `Pacific/Tarawa`\n* `Pacific/Tongatapu`\n* `Pacific/Truk`\n* `Pacific/Wake`\n* `Pacific/Wallis`\n* `Pacific/Yap`\n* `Poland`\n* `Portugal`\n* `ROC`\n* `ROK`\n* `Singapore`\n* `Turkey`\n* `UCT`\n* `US/Alaska`\n* `US/Aleutian`\n* `US/Arizona`\n* `US/Central`\n* `US/East-Indiana`\n* `US/Eastern`\n* `US/Hawaii`\n* `US/Indiana-Starke`\n* `US/Michigan`\n* `US/Mountain`\n* `US/Pacific`\n* `US/Samoa`\n* `UTC`\n* `Universal`\n* `W-SU`\n* `WET`\n* `Zulu`\n* `localtime`',
          ),
        'failure_issue_threshold?': type(
          'number.integer >= 1 & number.integer <= 720 | null',
        ).describe(
          'How many consecutive missed or failed check-ins in a row before creating a new issue.',
        ),
        'recovery_threshold?': type('number.integer >= 1 & number.integer <= 720 | null').describe(
          'How many successful check-ins in a row before resolving an issue.',
        ),
      }).describe('The configuration for the monitor.'),
      'slug?': type('string')
        .and(/^(?![0-9]+$)[a-z0-9_\-]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Uniquely identifies your monitor within your organization. Changing this slug will require updates to any instrumented check-in calls.',
        ),
      'status?': type("'active' | 'disabled'").describe(
        'Status of the monitor. Disabled monitors will not accept events and will not count towards the monitor quota.\n\n* `active`\n* `disabled`',
      ),
      'owner?': type('string | null').describe(
        'The ID of the team or user that owns the monitor. (eg. user:51 or team:6)',
      ),
      'is_muted?': type('boolean').describe('Disable creation of monitor incidents'),
    }),
  )
  .output(
    type({
      id: type('string').describe('ID of the monitor'),
      name: type('string').describe('Name of the monitor'),
      slug: type('string').describe('Slug that identifies the monitor in the organization'),
      status: type("'active' | 'disabled' | 'pending_deletion' | 'deletion_in_progress'").describe(
        "Status of the monitor. Disabled monitors don't accept check-ins",
      ),
      isMuted: type('boolean').describe(
        "Whether incidents are muted in all of the monitor's environments",
      ),
      isUpserting: type('boolean').describe(
        'Whether the most recent check-in was an upsert check-in',
      ),
      config: type({
        schedule_type: type("'crontab' | 'interval'").describe(
          'Type of schedule: crontab or interval',
        ),
        schedule: type('string')
          .or(
            type("number.integer | 'year' | 'month' | 'week' | 'day' | 'hour' | 'minute'").array(),
          )
          .describe(
            'Schedule of the monitor: a crontab string, or a [value, unit] pair for intervals, such as [1, "day"]',
          ),
        checkin_margin: type('number.integer | null').describe(
          'How long in minutes after the expected check-in time to wait before the check-in counts as missed',
        ),
        max_runtime: type('number.integer | null').describe(
          'How long in minutes a check-in can stay in progress before it counts as failed',
        ),
        timezone: type('string | null').describe(
          'Timezone the schedule is evaluated in, as a tz database name',
        ),
        failure_issue_threshold: type('number.integer | null').describe(
          'Number of consecutive missed or failed check-ins before an issue is created',
        ),
        recovery_threshold: type('number.integer | null').describe(
          'Number of consecutive successful check-ins before the issue is resolved',
        ),
        alert_rule_id: type('number.integer | null').describe(
          'ID of the alert rule linked to the monitor',
        ),
      }).describe('Configuration of the monitor'),
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the monitor was created (ISO 8601)'),
      project: type({
        'stats?': type('number.integer[][]')
          .or(type({ '[string]': 'number.integer' }))
          .describe(
            'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
          ),
        'transactionStats?': type('number.integer[][]').describe(
          'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
        ),
        'sessionStats?': type({
          currentCrashFreeRate: type('number | null').describe(
            "Crash-free rate in the current period, as a percentage. Null when there's no session data",
          ),
          previousCrashFreeRate: type('number | null').describe(
            "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
          ),
          hasHealthData: type('boolean').describe(
            'Whether the project has release health (session) data',
          ),
        }).describe(
          'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
        ),
        id: type('string')
          .and(/^[0-9]+$/)
          .describe('ID of the project'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .describe('Slug of the project'),
        name: type('string').describe('Name of the project'),
        platform: type('string | null').describe('Platform of the project'),
        dateCreated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the project was created (ISO 8601)'),
        isBookmarked: type('boolean').describe(
          'Whether the requesting user bookmarked the project',
        ),
        isMember: type('boolean').describe(
          'Whether the requesting user is a member of a team with access to the project',
        ),
        features: type('string[]').describe('Features enabled for the project'),
        firstEvent: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('When the project received its first event (ISO 8601)'),
        firstTransactionEvent: type('boolean').describe(
          'Whether the project has sent transactions',
        ),
        access: type('string[]').describe(
          'Scopes the requesting user has on the project through team membership and organization role',
        ),
        hasAccess: type('boolean').describe(
          'Whether the requesting user has access to the project',
        ),
        hasFeedbacks: type('boolean').describe('Whether the project has sent user feedback'),
        hasFlags: type('boolean').describe('Whether the project has sent feature flags'),
        hasMinifiedStackTrace: type('boolean').describe(
          'Whether the project has sent an event with a minified stack trace',
        ),
        hasMonitors: type('boolean').describe('Whether the project has cron monitors'),
        hasNewFeedbacks: type('boolean').describe(
          'Whether the project has sent user feedback from the user feedback widget',
        ),
        hasProfiles: type('boolean').describe('Whether the project has sent profiles'),
        hasReplays: type('boolean').describe('Whether the project has sent replays'),
        hasSessions: type('boolean').describe('Whether the project has sent sessions'),
        hasInsightsHttp: type('boolean').describe(
          'Whether the project has sent HTTP request spans used by Insights',
        ),
        hasInsightsDb: type('boolean').describe(
          'Whether the project has sent database spans used by Insights',
        ),
        hasInsightsAssets: type('boolean').describe(
          'Whether the project has sent asset spans used by Insights',
        ),
        hasInsightsAppStart: type('boolean').describe(
          'Whether the project has sent app start spans used by Insights',
        ),
        hasInsightsScreenLoad: type('boolean').describe(
          'Whether the project has sent screen load spans used by Insights',
        ),
        hasInsightsVitals: type('boolean').describe(
          'Whether the project has sent web vitals spans used by Insights',
        ),
        hasInsightsCaches: type('boolean').describe(
          'Whether the project has sent cache spans used by Insights',
        ),
        hasInsightsQueues: type('boolean').describe(
          'Whether the project has sent queue spans used by Insights',
        ),
        hasInsightsAgentMonitoring: type('boolean').describe(
          'Whether the project has sent AI agent spans used by Insights',
        ),
        hasInsightsMCP: type('boolean').describe(
          'Whether the project has sent MCP spans used by Insights',
        ),
        hasLogs: type('boolean').describe(
          'Whether the project has sent logs. Always true outside sentry.io',
        ),
        hasTraceMetrics: type('boolean').describe(
          'Whether the project has sent trace metrics. Always true outside sentry.io',
        ),
        isInternal: type('boolean').describe(
          "Whether this is the Sentry install's own internal project",
        ),
        isPublic: type('boolean').describe('Whether the project is public'),
        avatar: type({
          'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe('Avatar type'),
          'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
            .or('null')
            .describe('ID of the uploaded avatar image, or null'),
          'avatarUrl?': type('string | null').describe(
            'URL of the avatar image, or null if none is set',
          ),
        }).describe('Avatar of the project. Always a letter avatar'),
        color: type('string').describe(
          'Hex color code for the project, derived from its slug unless set explicitly',
        ),
        status: type('string').describe('Status of the project: active, deleted, or unknown'),
      }).describe('Project the monitor belongs to'),
      environments: type(
        type({
          name: type('string').describe('Name of the environment'),
          status: type(
            "'active' | 'disabled' | 'pending_deletion' | 'deletion_in_progress' | 'ok' | 'error'",
          ).describe('Status of the monitor in the environment'),
          isMuted: type('boolean').describe(
            'Whether incidents are muted for the monitor in the environment',
          ),
          dateCreated: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When the monitor was created (ISO 8601)'),
          lastCheckIn: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe(
              'When the most recent check-in was received, not counting missed check-ins (ISO 8601)',
            ),
          nextCheckIn: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('When the next check-in is expected (ISO 8601)'),
          nextCheckInLatest: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe(
              'Latest time the next check-in can arrive before it counts as missed (ISO 8601)',
            ),
          activeIncident: type(
            type({
              startingTimestamp: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe('When the incident started (ISO 8601)'),
              resolvingTimestamp: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe('When the incident was resolved (ISO 8601)'),
              brokenNotice: type(
                type({
                  userNotifiedTimestamp: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  )
                    .or('null')
                    .describe(
                      'When users were notified that the monitor environment looks broken (ISO 8601)',
                    ),
                  environmentMutedTimestamp: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  )
                    .or('null')
                    .describe('When the broken monitor environment was muted (ISO 8601)'),
                }),
              )
                .or('null')
                .describe(
                  "Details of the broken monitor notice for the incident. Null when there's none",
                ),
            }),
          )
            .or('null')
            .describe(
              "Unresolved incident for the monitor in the environment. Null when there's none",
            ),
        }),
      )
        .array()
        .describe('Environments the monitor has received check-ins for'),
      owner: type(
        type({
          type: type("'user' | 'team'").describe('Whether the actor is a user or a team'),
          id: type('string').describe('ID of the user or team'),
          name: type('string').describe('Display name of the user, or slug of the team'),
          'email?': type('string').describe('Email address of the user. Only set for users'),
        }),
      )
        .or('null')
        .describe("Team or user that owns the monitor. Null when there's no owner"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlug = os
  .route({
    method: 'DELETE',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/monitors/{monitor_id_or_slug}/',
    tags: ['Crons'],
    summary: 'Delete a Monitor or Monitor Environments for a Project',
    description: 'Delete a monitor or monitor environments.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      monitor_id_or_slug: type('string'),
      'environment?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugMonitorsMonitorIdOrSlugCheckins = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/monitors/{monitor_id_or_slug}/checkins/',
    tags: ['Crons'],
    summary: 'Retrieve Check-Ins for a Monitor by Project',
    description: 'Retrieve a list of check-ins for a monitor',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      monitor_id_or_slug: type('string'),
    }),
  )
  .output(
    type(
      type({
        'groups?': type('string[]').describe(
          "Issues linked to the check-in's trace. Only included when requested with expand=groups",
        ),
        id: type('string').describe('ID of the check-in'),
        environment: type('string').describe('Name of the environment the check-in belongs to'),
        status: type("'unknown' | 'ok' | 'error' | 'in_progress' | 'missed' | 'timeout'").describe(
          'Status of the check-in',
        ),
        duration: type('number.integer | null').describe('Duration of the job run in milliseconds'),
        dateCreated: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('When the check-in was stored (ISO 8601)'),
        dateAdded: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the check-in was received (ISO 8601)'),
        dateUpdated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the check-in was last updated (ISO 8601)'),
        dateInProgress: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'When the first in_progress check-in was received (ISO 8601). Null when none was sent',
          ),
        dateClock: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'Clock time the check-in was processed at, relative to other check-in tasks (ISO 8601)',
          ),
        expectedTime: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('When the check-in was expected (ISO 8601)'),
        monitorConfig: type({
          schedule_type: type("'crontab' | 'interval'").describe(
            'Type of schedule: crontab or interval',
          ),
          schedule: type('string')
            .or(
              type(
                "number.integer | 'year' | 'month' | 'week' | 'day' | 'hour' | 'minute'",
              ).array(),
            )
            .describe(
              'Schedule of the monitor: a crontab string, or a [value, unit] pair for intervals, such as [1, "day"]',
            ),
          checkin_margin: type('number.integer | null').describe(
            'How long in minutes after the expected check-in time to wait before the check-in counts as missed',
          ),
          max_runtime: type('number.integer | null').describe(
            'How long in minutes a check-in can stay in progress before it counts as failed',
          ),
          timezone: type('string | null').describe(
            'Timezone the schedule is evaluated in, as a tz database name',
          ),
          failure_issue_threshold: type('number.integer | null').describe(
            'Number of consecutive missed or failed check-ins before an issue is created',
          ),
          recovery_threshold: type('number.integer | null').describe(
            'Number of consecutive successful check-ins before the issue is resolved',
          ),
          alert_rule_id: type('number.integer | null').describe(
            'ID of the alert rule linked to the monitor',
          ),
        }).describe('Monitor configuration when the check-in was received'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugOwnership = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/ownership/',
    tags: ['Projects'],
    summary: 'Retrieve Ownership Configuration for a Project',
    description: "Returns details on a project's ownership configuration.",
  })
  .input(type({ organization_id_or_slug: type('string'), project_id_or_slug: type('string') }))
  .output(
    type({
      'schema?': type(
        type({
          $version: type('number.integer').describe('Version of the ownership rules schema'),
          rules: type(
            type({
              matcher: type({
                type: type('string').describe(
                  'What the rule matches on, path, module, url, codeowners or tags.<key>',
                ),
                pattern: type('string').describe('Pattern the value is matched against'),
              }).describe('What the rule matches'),
              owners: type(
                type({
                  type: type('string').describe('Whether the owner is a user or a team'),
                  name: type('string').describe('Email of the user, or slug of the team'),
                  'id?': type('string').describe(
                    'ID of the user or team. Only set when the owner was resolved',
                  ),
                }).describe(
                  'Owner as it appears in the API response (after identifier->name rename).',
                ),
              )
                .array()
                .describe('Owners the rule assigns'),
            }),
          )
            .array()
            .describe('Ownership rules, in order'),
        }),
      )
        .or('null')
        .describe('Parsed ownership rules. Null when there are no rules'),
      raw: type('string | null').describe('Ownership rules as text'),
      fallthrough: type('boolean').describe(
        'Whether issues that match no rule are assigned to all project members',
      ),
      dateCreated: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the ownership rules were created (ISO 8601)'),
      lastUpdated: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the ownership rules were last updated (ISO 8601)'),
      isActive: type('boolean').describe('Whether the ownership rules are active'),
      autoAssignment: type('string').describe(
        'Auto-assignment setting: Auto Assign to Suspect Commits, Auto Assign to Issue Owner or Turn off Auto-Assignment',
      ),
      codeownersAutoSync: type('boolean | null').describe(
        'Whether CODEOWNERS files sync automatically when they change',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsOrganizationIdOrSlugProjectIdOrSlugOwnership = os
  .route({
    method: 'PUT',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/ownership/',
    tags: ['Projects'],
    summary: 'Update Ownership Configuration for a Project',
    description:
      'Updates ownership configurations for a project. Note that only the\nattributes submitted are modified.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      'raw?': type('string').describe(
        'Raw input for ownership configuration. See the [Ownership Rules Documentation](/product/issues/ownership-rules/) to learn more.',
      ),
      'fallthrough?': type('boolean').describe(
        'A boolean determining who to assign ownership to when an ownership rule has no match. If set to `True`, all project members are made owners. Otherwise, no owners are set.',
      ),
      'autoAssignment?': type('string').describe(
        'Auto-assignment settings. The available options are:\n- Auto Assign to Issue Owner\n- Auto Assign to Suspect Commits\n- Turn off Auto-Assignment',
      ),
      'codeownersAutoSync?': type('boolean').describe(
        'Set to `True` to sync issue owners with CODEOWNERS updates in a release.',
      ),
    }),
  )
  .output(
    type({
      'schema?': type(
        type({
          $version: type('number.integer').describe('Version of the ownership rules schema'),
          rules: type(
            type({
              matcher: type({
                type: type('string').describe(
                  'What the rule matches on, path, module, url, codeowners or tags.<key>',
                ),
                pattern: type('string').describe('Pattern the value is matched against'),
              }).describe('What the rule matches'),
              owners: type(
                type({
                  type: type('string').describe('Whether the owner is a user or a team'),
                  name: type('string').describe('Email of the user, or slug of the team'),
                  'id?': type('string').describe(
                    'ID of the user or team. Only set when the owner was resolved',
                  ),
                }).describe(
                  'Owner as it appears in the API response (after identifier->name rename).',
                ),
              )
                .array()
                .describe('Owners the rule assigns'),
            }),
          )
            .array()
            .describe('Ownership rules, in order'),
        }),
      )
        .or('null')
        .describe('Parsed ownership rules. Null when there are no rules'),
      raw: type('string | null').describe('Ownership rules as text'),
      fallthrough: type('boolean').describe(
        'Whether issues that match no rule are assigned to all project members',
      ),
      dateCreated: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the ownership rules were created (ISO 8601)'),
      lastUpdated: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the ownership rules were last updated (ISO 8601)'),
      isActive: type('boolean').describe('Whether the ownership rules are active'),
      autoAssignment: type('string').describe(
        'Auto-assignment setting: Auto Assign to Suspect Commits, Auto Assign to Issue Owner or Turn off Auto-Assignment',
      ),
      codeownersAutoSync: type('boolean | null').describe(
        'Whether CODEOWNERS files sync automatically when they change',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusCheckRules = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/preprod/size-analysis/status-check-rules/',
    tags: ['Mobile Builds'],
    summary: 'Retrieve Size Analysis status check rules for a project',
    description:
      'Retrieve the current Size Analysis status check rules configured for a project.\n\nUse this endpoint after receiving a `size_analysis.completed` webhook when you\nwant external CI to evaluate the same Size Analysis status check thresholds that\nSentry uses. The endpoint returns the current project configuration, not a\nhistorical snapshot from when the webhook was emitted.\n\nThe response includes whether status check enforcement is enabled and the\nnormalized rule list Sentry uses when evaluating Size Analysis thresholds.\n\nThis endpoint requires a bearer token with `project:read` access. Project\ndistribution tokens are not supported.\n\nResponse notes:\n\n- `enabled: false` means status-check enforcement is disabled for the project.\n- `rules: []` means there are no configured thresholds to evaluate.\n- `value` is returned as a string. For `absolute` and `absolute_diff`\n  measurements it is a byte value; for `relative_diff` it is a percentage.\n- `filterQuery` is the original configured filter string.\n- `filters` is the machine-readable version of `filterQuery`.\n- `filters: []` means the rule has no filters and applies to all builds.\n- `filters: null` means the saved filter query could not be parsed; Sentry\'s\n  status check trigger treats that rule as non-matching.\n\nRule evaluation semantics:\n\n- Threshold comparisons are strict: a rule triggers only when the computed value\n  is greater than the configured threshold, not greater than or equal to it.\n- `absolute_diff` and `relative_diff` require a matching base metric/build.\n- `relative_diff` does not trigger when the base size is zero.\n- `artifactType` identifies the artifact scope the rule evaluates.\n  `main_artifact`, `watch_artifact`, `android_dynamic_feature_artifact`,\n  and `app_clip_artifact` target their matching artifact metric.\n  `all_artifacts` evaluates all available artifact metrics.\n- Rule filters support the keys `app_id`, `git_head_ref`,\n  `build_configuration_name`, and `platform_name`.\n- Filter objects are combined with AND. Multiple `conditions` inside one\n  filter object are combined with OR.\n- Each condition uses `values`; single-value operators still return a\n  one-item array.\n- Values in `filters` are decoded literal values for exact/simple operators,\n  not query syntax. For example, `app_id:\\*com` in `filterQuery` becomes\n  `values: ["*com"]` with `operator: "equals"`.\n- The same key can appear in more than one filter object when positive and\n  negative conditions both exist; those filter objects are still combined with\n  AND.\n- Supported filter operators are `equals`, `notEquals`, `in`, `notIn`,\n  `contains`, `notContains`, `startsWith`, `notStartsWith`, `endsWith`,\n  `notEndsWith`, `matches`, and `notMatches`.\n- `matches` and `notMatches` values use Sentry wildcard pattern syntax, not\n  regular expressions. `*` matches zero or more characters, escaped `\\*`\n  matches a literal asterisk, and a pattern without `*` is an exact match.\n- `in` and `notIn` are evaluated as one condition against all values, matching\n  Sentry\'s status check trigger behavior.\n- A rule applies only when the build metadata matches all filters. If a\n  referenced metadata key is missing, the filter does not match, even for\n  negated operators.',
  })
  .input(type({ organization_id_or_slug: type('string'), project_id_or_slug: type('string') }))
  .output(
    type({
      enabled: type('boolean').describe('Whether size status checks are enabled for the project'),
      rules: type(
        type({
          id: type('string').describe('ID of the rule'),
          metric: type("'install_size' | 'download_size'").describe(
            'Size metric the rule checks: install_size or download_size',
          ),
          measurement: type("'absolute' | 'absolute_diff' | 'relative_diff'").describe(
            'How the rule measures size: absolute (size in bytes), absolute_diff (increase in bytes) or relative_diff (increase in percent)',
          ),
          value: type('string').describe(
            'Threshold that makes the status check fail, in bytes or percent depending on measurement',
          ),
          filterQuery: type('string').describe(
            'Search query that selects the builds the rule applies to',
          ),
          filters: type(
            type(
              type({
                key: type(
                  "'app_id' | 'build_configuration_name' | 'git_head_ref' | 'platform_name'",
                ).describe(
                  'Build field the filter checks: app_id, build_configuration_name, git_head_ref or platform_name',
                ),
                conditions: type(
                  type({
                    operator: type(
                      "'contains' | 'endsWith' | 'equals' | 'in' | 'matches' | 'notContains' | 'notEndsWith' | 'notEquals' | 'notIn' | 'notMatches' | 'notStartsWith' | 'startsWith'",
                    ).describe(
                      "How the condition compares the build's value, such as equals or startsWith",
                    ),
                    values: type('string[]').describe('Values the condition compares against'),
                  }),
                )
                  .array()
                  .describe('Conditions on the field'),
              }),
            ).array(),
          )
            .or('null')
            .describe("filterQuery parsed into filters. Null when the query can't be parsed"),
          artifactType: type(
            "'main_artifact' | 'watch_artifact' | 'android_dynamic_feature_artifact' | 'app_clip_artifact' | 'all_artifacts'",
          ).describe('Components the rule applies to, such as main_artifact or all_artifacts'),
        }),
      )
        .array()
        .describe('Rules that make the size status check fail'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSizeAnalysisStatusChecksSkip = os
  .route({
    method: 'POST',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/preprod/size-analysis/status-checks/skip/',
    tags: ['Mobile Builds'],
    summary: 'Create a skipped Size Analysis status check',
    description:
      "Create a neutral status check for a commit that intentionally skips an artifact upload.\n\nThe repository must be connected to the project's organization through an active repository\nintegration.\nThe same Sentry auth token configured for build uploads can also be used for this endpoint.",
    successDescription: 'Success',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      sha: type('string')
        .and(/^[0-9a-f]{40}$/)
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe('The full 40-character lowercase commit SHA.'),
      repository: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The repository name in `owner/name` format.'),
      provider: type("'github' | 'github_enterprise'").describe(
        'The repository integration provider.\n\n* `github`\n* `github_enterprise`',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusCheckRules = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/preprod/snapshots/status-check-rules/',
    tags: ['Snapshots'],
    summary: 'Retrieve Snapshot status check rules for a project',
    description:
      'Retrieve the current Snapshot status check rules configured for a project.\n\nUse this endpoint when external CI needs to evaluate the same Snapshot\nchange-type rules that Sentry uses. The endpoint returns the current\nproject configuration, not a historical snapshot from when a build was\nprocessed.\n\nThe response includes whether status check enforcement is enabled and the\nSnapshot change types that fail the status check.\n\nThis endpoint requires a bearer token with `project:read` access. Project\ndistribution tokens are not supported.\n\nResponse notes:\n\n- `enabled: false` means status-check enforcement is disabled for the project.\n- `rules` contains one boolean per Snapshot change type.\n- `failOnAdded`, `failOnRemoved`, `failOnChanged`, and `failOnRenamed`\n  indicate which unapproved change types fail the status check.',
  })
  .input(type({ organization_id_or_slug: type('string'), project_id_or_slug: type('string') }))
  .output(
    type({
      enabled: type('boolean').describe(
        'Whether snapshot status checks are enabled for the project',
      ),
      rules: type({
        failOnAdded: type('boolean').describe(
          'Whether the snapshot status check fails when snapshots are added',
        ),
        failOnRemoved: type('boolean').describe(
          'Whether the snapshot status check fails when snapshots are removed',
        ),
        failOnChanged: type('boolean').describe(
          'Whether the snapshot status check fails when snapshots change',
        ),
        failOnRenamed: type('boolean').describe(
          'Whether the snapshot status check fails when snapshots are renamed',
        ),
      }).describe('Which snapshot changes make the status check fail'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodSnapshotsStatusChecksSkip = os
  .route({
    method: 'POST',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/preprod/snapshots/status-checks/skip/',
    tags: ['Snapshots'],
    summary: 'Create a skipped Snapshot status check',
    description:
      "Create a neutral status check for a commit that intentionally skips an artifact upload.\n\nThe repository must be connected to the project's organization through an active repository\nintegration.\nThe same Sentry auth token configured for build uploads can also be used for this endpoint.",
    successDescription: 'Success',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      sha: type('string')
        .and(/^[0-9a-f]{40}$/)
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe('The full 40-character lowercase commit SHA.'),
      repository: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The repository name in `owner/name` format.'),
      provider: type("'github' | 'github_enterprise'").describe(
        'The repository integration provider.\n\n* `github`\n* `github_enterprise`',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsBuildDistributionLatest =
  os
    .route({
      method: 'GET',
      path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/preprodartifacts/build-distribution/latest/',
      tags: ['Mobile Builds'],
      summary: 'Get the latest installable build for a project',
      description:
        'Get the latest installable build for a project.\n\nReturns the latest installable build matching filter criteria.\nWhen buildVersion is provided, also returns the current build and\nwhether an update is available.',
    })
    .input(
      type({
        organization_id_or_slug: type('string'),
        project_id_or_slug: type('string'),
        appId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        platform: type("'apple' | 'android'"),
        'buildVersion?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'buildNumber?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'mainBinaryIdentifier?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'buildConfiguration?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'codesigningType?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'installGroups?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(
      type({
        latestArtifact: type(
          type({
            buildId: type('string').describe('ID of the build'),
            state: type("'UPLOADING' | 'UPLOADED' | 'PROCESSED' | 'FAILED'").describe(
              'State of the build',
            ),
            appInfo: type({
              appId: type('string | null').describe('App identifier of the build'),
              name: type('string | null').describe('App name'),
              version: type('string | null').describe('Version of the build'),
              buildNumber: type('number.integer | null').describe('Build number'),
              artifactType: type("'XCARCHIVE' | 'AAB' | 'APK' | null").describe(
                'Type of the build file',
              ),
              dateAdded: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe('When the build was uploaded (ISO 8601)'),
              dateBuilt: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe('When the build was built (ISO 8601)'),
            }).describe('App details of the build'),
            gitInfo: type(
              type({
                headSha: type('string | null').describe('Commit SHA of the build'),
                baseSha: type('string | null').describe(
                  'Commit SHA of the base the build is compared against',
                ),
                provider: type('string | null').describe(
                  'Version control provider, such as github',
                ),
                headRepoName: type('string | null').describe('Repository name of the head commit'),
                baseRepoName: type('string | null').describe('Repository name of the base commit'),
                headRef: type(
                  type('string')
                    .and(
                      /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    ),
                )
                  .or('null')
                  .describe('Branch or ref of the head commit'),
                baseRef: type(
                  type('string')
                    .and(
                      /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    ),
                )
                  .or('null')
                  .describe('Branch or ref of the base commit'),
                prNumber: type('number.integer | null').describe('Pull request number'),
              }),
            )
              .or('null')
              .describe('Version control details of the build. Null when the build has none'),
            platform: type('string | null').describe('Platform of the build, in uppercase'),
            projectId: type('string').describe('ID of the project the build belongs to'),
            projectSlug: type('string').describe('Slug of the project the build belongs to'),
            buildConfiguration: type('string | null').describe(
              'Name of the build configuration, such as Release',
            ),
            isInstallable: type('boolean').describe('Whether the build can be installed'),
            installUrl: type('string.url | null').describe(
              "URL to install the build. Null when the build isn't installable",
            ),
            installUrlExpiresAt: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('When installUrl expires (ISO 8601)'),
            downloadCount: type('number.integer').describe(
              'Number of times the build was downloaded',
            ),
            releaseNotes: type('string | null').describe('Release notes uploaded with the build'),
            installGroups: type('string[] | null').describe('Install groups the build belongs to'),
            isCodeSignatureValid: type('boolean | null').describe(
              "Whether the build's code signature is valid. Only set for Apple builds",
            ),
            profileName: type('string | null').describe(
              'Name of the provisioning profile. Only set for Apple builds',
            ),
            codesigningType: type('string | null').describe(
              'Code signing type, such as development or app-store. Only set for Apple builds',
            ),
          }),
        )
          .or('null')
          .describe("Latest installable build that matches the filters. Null when there's none"),
        currentArtifact: type(
          type({
            buildId: type('string').describe('ID of the build'),
            state: type("'UPLOADING' | 'UPLOADED' | 'PROCESSED' | 'FAILED'").describe(
              'State of the build',
            ),
            appInfo: type({
              appId: type('string | null').describe('App identifier of the build'),
              name: type('string | null').describe('App name'),
              version: type('string | null').describe('Version of the build'),
              buildNumber: type('number.integer | null').describe('Build number'),
              artifactType: type("'XCARCHIVE' | 'AAB' | 'APK' | null").describe(
                'Type of the build file',
              ),
              dateAdded: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe('When the build was uploaded (ISO 8601)'),
              dateBuilt: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe('When the build was built (ISO 8601)'),
            }).describe('App details of the build'),
            gitInfo: type(
              type({
                headSha: type('string | null').describe('Commit SHA of the build'),
                baseSha: type('string | null').describe(
                  'Commit SHA of the base the build is compared against',
                ),
                provider: type('string | null').describe(
                  'Version control provider, such as github',
                ),
                headRepoName: type('string | null').describe('Repository name of the head commit'),
                baseRepoName: type('string | null').describe('Repository name of the base commit'),
                headRef: type(
                  type('string')
                    .and(
                      /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    ),
                )
                  .or('null')
                  .describe('Branch or ref of the head commit'),
                baseRef: type(
                  type('string')
                    .and(
                      /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                    ),
                )
                  .or('null')
                  .describe('Branch or ref of the base commit'),
                prNumber: type('number.integer | null').describe('Pull request number'),
              }),
            )
              .or('null')
              .describe('Version control details of the build. Null when the build has none'),
            platform: type('string | null').describe('Platform of the build, in uppercase'),
            projectId: type('string').describe('ID of the project the build belongs to'),
            projectSlug: type('string').describe('Slug of the project the build belongs to'),
            buildConfiguration: type('string | null').describe(
              'Name of the build configuration, such as Release',
            ),
            isInstallable: type('boolean').describe('Whether the build can be installed'),
            installUrl: type('string.url | null').describe(
              "URL to install the build. Null when the build isn't installable",
            ),
            installUrlExpiresAt: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('When installUrl expires (ISO 8601)'),
            downloadCount: type('number.integer').describe(
              'Number of times the build was downloaded',
            ),
            releaseNotes: type('string | null').describe('Release notes uploaded with the build'),
            installGroups: type('string[] | null').describe('Install groups the build belongs to'),
            isCodeSignatureValid: type('boolean | null').describe(
              "Whether the build's code signature is valid. Only set for Apple builds",
            ),
            profileName: type('string | null').describe(
              'Name of the provisioning profile. Only set for Apple builds',
            ),
            codesigningType: type('string | null').describe(
              'Code signing type, such as development or app-store. Only set for Apple builds',
            ),
          }),
        )
          .or('null')
          .describe(
            "Build that matches the given buildVersion. Null when buildVersion isn't given or no build matches",
          ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsOrganizationIdOrSlugProjectIdOrSlugPreprodartifactsSnapshots = os
  .route({
    method: 'POST',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/preprodartifacts/snapshots/',
    tags: ['Snapshots'],
    summary: 'Upload a Snapshot',
    description:
      'Upload a new snapshot with image metadata.\n\nThe request body is a JSON object containing `app_id` (required),\n`images` (required, a mapping of filenames to image metadata objects),\nand optional VCS fields (`head_sha`, `base_sha`, `provider`,\n`head_repo_name`, `head_ref`, `base_repo_name`, `base_ref`, `pr_number`).\n\nThe body can be compressed with zstd: send it with the header\n`Content-Encoding: zstd`. It can be up to 256 MiB after decompression.\n\nWhen VCS info with a `base_sha` is provided and a matching base snapshot\nexists, a comparison is automatically triggered.\n\nThis endpoint requires a bearer token with `project:write` access.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      app_id: type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('ID of the app the snapshot belongs to, such as `com.example.app`.'),
      images: type({
        '[string]': type({
          content_hash: type('string').describe(
            'Hash of the uploaded image file, which identifies the image.',
          ),
          'display_name?': type('string | null').describe('Name to show for the image.'),
          'group?': type('string | null').describe(
            'Group to show the image in, such as a device name.',
          ),
          width: type('number.integer >= 0').describe('Width in pixels.'),
          height: type('number.integer >= 0').describe('Height in pixels.'),
          'diff_threshold?': type('number >= 0 & number < 1 | null').describe(
            "Overrides the snapshot's `diff_threshold` for this image.",
          ),
          'description?': type('string | null').describe('Description of the image.'),
          'tags?': type(type(type({ '[string]': 'string' })).or('string[]'))
            .or('null')
            .describe('Tags of the image, as an object of names to values or a list of names.'),
          'canvas_theme?': type("'light' | 'dark' | null").describe(
            'Theme the image was rendered in. Other values count as not set.',
          ),
          '+': 'delete',
        }),
      }).describe("Metadata of the snapshot's images, keyed by image file name."),
      'diff_threshold?': type('number >= 0 & number < 1').describe(
        'Fraction of changed pixels, from 0 up to but not including 1, above which an image counts as changed. Images can override it.',
      ),
      'selective?': type('boolean').describe(
        "Whether the snapshot holds only some of the app's images. Requires `base_sha`.",
      ),
      'all_image_file_names?': type('string[]')
        .and(type('unknown[] <= 100000'))
        .describe(
          "File names of all the app's images, including the ones a selective snapshot leaves out. Requires `selective`, and must include every key of `images`.",
        ),
      'head_sha?': type('string')
        .and(/^(|[0-9a-f]{40})$/)
        .describe('SHA of the commit the build was made from.'),
      'base_sha?': type('string')
        .and(/^(|[0-9a-f]{40})$/)
        .describe(
          'SHA of the commit to compare against, such as the merge base of a pull request. Requires `head_sha`.',
        ),
      'provider?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('VCS provider of the repository, such as `github`.'),
      'head_repo_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Name of the repository the build was made from, such as `owner/repo`.'),
      'base_repo_name?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Name of the repository of the base commit, such as `owner/repo`.'),
      'head_ref?': type('string')
        .and(
          /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
        )
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Branch or ref the build was made from, such as `feature/xyz`.'),
      'base_ref?': type('string')
        .and(
          /^(?:(?!\/)(?!.*\/$)(?!.*\.$)(?!.*\/\/)(?!.*\.\.)(?!(?:.*\/)?\.)(?!.*\.lock(?:\/|$))(?!.*@\{)(?!@$)[^\x00-\x20\x7f~^:?*\[\\]+)?$/,
        )
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Branch or ref of the base commit, such as `main`.'),
      'pr_number?': type('number.integer >= 1').describe(
        'Number of the pull request the build belongs to.',
      ),
    }),
  )
  .output(
    type({
      artifactId: type('string').describe('ID of the build created for the snapshot'),
      snapshotMetricsId: type('string').describe('ID of the snapshot'),
      imageCount: type('number.integer').describe('Number of images in the snapshot'),
      snapshotUrl: type('string.url').describe('URL of the snapshot in Sentry'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugProfilingProfilesProfileId = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/profiling/profiles/{profile_id}/',
    tags: ['Profiling'],
    summary: 'Retrieve a Profile',
    description:
      "Retrieve a single profile by its ID.\n\nThe response includes the profile's metadata, its sampled stack data, and the\nassociated release, when one is found.\n\nRequires profiling to be enabled for the organization.",
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      profile_id: type('string'),
    }),
  )
  .output(type({ '[string]': 'unknown' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugReleases = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/',
    tags: ['Releases'],
    summary: "List a Project's Releases",
    description: 'Retrieve a list of releases for a given project.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      'environment?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'query?': type('string'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(
    type(
      type({
        'ref?': type('string | null').describe(
          'Version control reference, such as a commit SHA or tag',
        ),
        'url?': type('string | null').describe('Release URL'),
        'dateReleased?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('When the release went live (ISO 8601)'),
        'dateCreated?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('When the release was created (ISO 8601)'),
        'dateStarted?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('When the release started (ISO 8601)'),
        'owner?': type(
          type({
            'identities?': type(
              type({
                id: type('string').describe('SSO identity ID'),
                name: type('string').describe("User's identifier at the auth provider"),
                organization: type({
                  slug: type('string').describe('Organization slug'),
                  name: type('string').describe('Organization name'),
                }).describe('Organization the auth provider belongs to'),
                provider: type({
                  id: type('string').describe('Auth provider key, such as google or saml2'),
                  name: type('string').describe('Display name of the auth provider'),
                }).describe('Auth provider of the identity'),
                dateVerified: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'When the identity was last verified by signing in through the auth provider',
                ),
                dateSynced: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('When the identity was last synced from the auth provider'),
              }),
            )
              .array()
              .describe(
                'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
              ),
            'avatar?': type({
              'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe(
                'Avatar type',
              ),
              'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
                .or('null')
                .describe('ID of the uploaded avatar image, or null'),
              'avatarUrl?': type('string | null').describe(
                'URL of the avatar image, or null if none is set',
              ),
            }).describe('User avatar'),
            'authenticators?': type(
              type({
                id: type('string').describe('Authenticator ID'),
                type: type('string').describe(
                  'Authenticator type, such as totp, sms, u2f or recovery',
                ),
                name: type('string').describe('Display name of the authenticator type'),
                dateCreated: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('When the authenticator was added'),
                dateUsed: type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                )
                  .or('null')
                  .describe('When the authenticator was last used, or null'),
              }),
            )
              .array()
              .describe(
                'Two-factor authenticators of the user, without backup methods such as recovery codes',
              ),
            'canReset2fa?': type('boolean').describe(
              "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
            ),
            id: type('string')
              .and(/^[0-9]+$/)
              .describe('User ID'),
            name: type('string').describe(
              "Display name: the user's name, or their email or username if no name is set",
            ),
            username: type('string').describe('Username'),
            email: type('string').describe('Primary email address'),
            avatarUrl: type('string').describe('Gravatar URL for the primary email address'),
            isActive: type('boolean').describe('Whether the account is active'),
            isSuspended: type('boolean').describe(
              "Whether the account is suspended. Suspended users can't sign in",
            ),
            hasPasswordAuth: type('boolean').describe('Whether the user has a password set'),
            isManaged: type('boolean').describe(
              'Whether the account is managed, which stops the user from changing their username, password and similar details',
            ),
            dateJoined: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('When the account was created'),
            lastLogin: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('When the user last signed in, or null'),
            has2fa: type('boolean').describe(
              'Whether the user has two-factor authentication enabled',
            ),
            lastActive: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('When the user was last active, or null'),
            isSuperuser: type('boolean').describe('Whether the user is a superuser'),
            isStaff: type('boolean').describe('Whether the user has staff status'),
            experiments: type({ '[string]': 'string' }).describe(
              'Deprecated. Always an empty object',
            ),
            emails: type(
              type({
                id: type('string').describe('Email ID'),
                email: type('string').describe('Email address'),
                is_verified: type('boolean').describe('Whether the email address is verified'),
              }),
            )
              .array()
              .describe(
                'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
              ),
          }),
        )
          .or('null')
          .describe('Release owner'),
        'lastCommit?': type(
          type({
            id: type('string').describe('Commit SHA'),
            message: type('string | null').describe('Commit message'),
            dateCreated: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('When the commit was made (ISO 8601)'),
            pullRequest: type(
              type({
                id: type('string').describe('Number or key of the pull request in the provider'),
                title: type('string | null').describe('Title of the pull request'),
                message: type('string | null').describe('Description of the pull request'),
                dateCreated: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('When Sentry recorded the pull request (ISO 8601)'),
                mergedAt: type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                )
                  .or('null')
                  .describe(
                    "When the pull request was merged (ISO 8601). Null when it isn't merged",
                  ),
                status: type("'merged' | 'open' | 'closed' | 'draft' | 'unknown' | null").describe(
                  'State of the pull request: merged, open, closed, draft or unknown. Null when not known',
                ),
                repository: type({
                  'url?': type('string | null').describe('URL of the repository'),
                  'provider?': type({ '[string]': 'string' }).describe(
                    'Provider of the repository, with its id and name',
                  ),
                  'status?': type(
                    "'active' | 'disabled' | 'pending_deletion' | 'deletion_in_progress'",
                  ).describe('Status of the repository'),
                  'integrationId?': type('string | null').describe(
                    "ID of the repository's integration. Null for repositories added without an integration",
                  ),
                  'externalSlug?': type('string | null').describe(
                    'Identifier of the repository in the provider, such as owner/name',
                  ),
                  'externalId?': type('string | null').describe(
                    'ID of the repository in the provider',
                  ),
                  'settings?': type(
                    type({
                      enabledCodeReview: type('boolean').describe(
                        'Whether AI code review is on for the repository',
                      ),
                      codeReviewTriggers: type('string[]').describe(
                        'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                      ),
                    }),
                  )
                    .or('null')
                    .describe(
                      'Settings of the repository. Only set when expand includes settings. Null when it has none',
                    ),
                  id: type('string').describe('ID of the repository'),
                  name: type('string').describe('Name of the repository, such as owner/name'),
                  dateCreated: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('When the repository was added to Sentry (ISO 8601)'),
                }).describe('Repository of the pull request'),
                author: type(
                  type(
                    type({
                      'identities?': type(
                        type({
                          id: type('string').describe('SSO identity ID'),
                          name: type('string').describe("User's identifier at the auth provider"),
                          organization: type({
                            slug: type('string').describe('Organization slug'),
                            name: type('string').describe('Organization name'),
                          }).describe('Organization the auth provider belongs to'),
                          provider: type({
                            id: type('string').describe(
                              'Auth provider key, such as google or saml2',
                            ),
                            name: type('string').describe('Display name of the auth provider'),
                          }).describe('Auth provider of the identity'),
                          dateVerified: type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe(
                            'When the identity was last verified by signing in through the auth provider',
                          ),
                          dateSynced: type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('When the identity was last synced from the auth provider'),
                        }),
                      )
                        .array()
                        .describe(
                          'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                        ),
                      'avatar?': type({
                        'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe(
                          'Avatar type',
                        ),
                        'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
                          .or('null')
                          .describe('ID of the uploaded avatar image, or null'),
                        'avatarUrl?': type('string | null').describe(
                          'URL of the avatar image, or null if none is set',
                        ),
                      }).describe('User avatar'),
                      'authenticators?': type(
                        type({
                          id: type('string').describe('Authenticator ID'),
                          type: type('string').describe(
                            'Authenticator type, such as totp, sms, u2f or recovery',
                          ),
                          name: type('string').describe('Display name of the authenticator type'),
                          dateCreated: type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('When the authenticator was added'),
                          dateUsed: type(
                            type(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          )
                            .or('null')
                            .describe('When the authenticator was last used, or null'),
                        }),
                      )
                        .array()
                        .describe(
                          'Two-factor authenticators of the user, without backup methods such as recovery codes',
                        ),
                      'canReset2fa?': type('boolean').describe(
                        "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                      ),
                      id: type('string')
                        .and(/^[0-9]+$/)
                        .describe('User ID'),
                      name: type('string').describe(
                        "Display name: the user's name, or their email or username if no name is set",
                      ),
                      username: type('string').describe('Username'),
                      email: type('string').describe('Primary email address'),
                      avatarUrl: type('string').describe(
                        'Gravatar URL for the primary email address',
                      ),
                      isActive: type('boolean').describe('Whether the account is active'),
                      isSuspended: type('boolean').describe(
                        "Whether the account is suspended. Suspended users can't sign in",
                      ),
                      hasPasswordAuth: type('boolean').describe(
                        'Whether the user has a password set',
                      ),
                      isManaged: type('boolean').describe(
                        'Whether the account is managed, which stops the user from changing their username, password and similar details',
                      ),
                      dateJoined: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('When the account was created'),
                      lastLogin: type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      )
                        .or('null')
                        .describe('When the user last signed in, or null'),
                      has2fa: type('boolean').describe(
                        'Whether the user has two-factor authentication enabled',
                      ),
                      lastActive: type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      )
                        .or('null')
                        .describe('When the user was last active, or null'),
                      isSuperuser: type('boolean').describe('Whether the user is a superuser'),
                      isStaff: type('boolean').describe('Whether the user has staff status'),
                      experiments: type({ '[string]': 'string' }).describe(
                        'Deprecated. Always an empty object',
                      ),
                      emails: type(
                        type({
                          id: type('string').describe('Email ID'),
                          email: type('string').describe('Email address'),
                          is_verified: type('boolean').describe(
                            'Whether the email address is verified',
                          ),
                        }),
                      )
                        .array()
                        .describe(
                          'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                        ),
                    }),
                  ).or(
                    type({
                      name: type('string | null').describe('Commit author name'),
                      email: type('string').describe('Commit author email'),
                    }),
                  ),
                )
                  .or(
                    type({}).describe(
                      "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                    ),
                  )
                  .describe('Author of the pull request, or an empty object when it has none'),
                externalUrl: type('string | null').describe(
                  "URL of the pull request in the provider, or null when the provider can't build one",
                ),
              }),
            )
              .or('null')
              .describe('Pull request the commit belongs to'),
            suspectCommitType: type('string').describe(
              'How the commit was found as a suspect commit: via commit in release or via SCM integration. Empty for other commits',
            ),
            'repository?': type({
              'url?': type('string | null').describe('URL of the repository'),
              'provider?': type({ '[string]': 'string' }).describe(
                'Provider of the repository, with its id and name',
              ),
              'status?': type(
                "'active' | 'disabled' | 'pending_deletion' | 'deletion_in_progress'",
              ).describe('Status of the repository'),
              'integrationId?': type('string | null').describe(
                "ID of the repository's integration. Null for repositories added without an integration",
              ),
              'externalSlug?': type('string | null').describe(
                'Identifier of the repository in the provider, such as owner/name',
              ),
              'externalId?': type('string | null').describe('ID of the repository in the provider'),
              'settings?': type(
                type({
                  enabledCodeReview: type('boolean').describe(
                    'Whether AI code review is on for the repository',
                  ),
                  codeReviewTriggers: type('string[]').describe(
                    'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                  ),
                }),
              )
                .or('null')
                .describe(
                  'Settings of the repository. Only set when expand includes settings. Null when it has none',
                ),
              id: type('string').describe('ID of the repository'),
              name: type('string').describe('Name of the repository, such as owner/name'),
              dateCreated: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('When the repository was added to Sentry (ISO 8601)'),
            }).describe('Repository the commit belongs to'),
            'author?': type(
              type(
                type({
                  'identities?': type(
                    type({
                      id: type('string').describe('SSO identity ID'),
                      name: type('string').describe("User's identifier at the auth provider"),
                      organization: type({
                        slug: type('string').describe('Organization slug'),
                        name: type('string').describe('Organization name'),
                      }).describe('Organization the auth provider belongs to'),
                      provider: type({
                        id: type('string').describe('Auth provider key, such as google or saml2'),
                        name: type('string').describe('Display name of the auth provider'),
                      }).describe('Auth provider of the identity'),
                      dateVerified: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'When the identity was last verified by signing in through the auth provider',
                      ),
                      dateSynced: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('When the identity was last synced from the auth provider'),
                    }),
                  )
                    .array()
                    .describe(
                      'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                    ),
                  'avatar?': type({
                    'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe(
                      'Avatar type',
                    ),
                    'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
                      .or('null')
                      .describe('ID of the uploaded avatar image, or null'),
                    'avatarUrl?': type('string | null').describe(
                      'URL of the avatar image, or null if none is set',
                    ),
                  }).describe('User avatar'),
                  'authenticators?': type(
                    type({
                      id: type('string').describe('Authenticator ID'),
                      type: type('string').describe(
                        'Authenticator type, such as totp, sms, u2f or recovery',
                      ),
                      name: type('string').describe('Display name of the authenticator type'),
                      dateCreated: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('When the authenticator was added'),
                      dateUsed: type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      )
                        .or('null')
                        .describe('When the authenticator was last used, or null'),
                    }),
                  )
                    .array()
                    .describe(
                      'Two-factor authenticators of the user, without backup methods such as recovery codes',
                    ),
                  'canReset2fa?': type('boolean').describe(
                    "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                  ),
                  id: type('string')
                    .and(/^[0-9]+$/)
                    .describe('User ID'),
                  name: type('string').describe(
                    "Display name: the user's name, or their email or username if no name is set",
                  ),
                  username: type('string').describe('Username'),
                  email: type('string').describe('Primary email address'),
                  avatarUrl: type('string').describe('Gravatar URL for the primary email address'),
                  isActive: type('boolean').describe('Whether the account is active'),
                  isSuspended: type('boolean').describe(
                    "Whether the account is suspended. Suspended users can't sign in",
                  ),
                  hasPasswordAuth: type('boolean').describe('Whether the user has a password set'),
                  isManaged: type('boolean').describe(
                    'Whether the account is managed, which stops the user from changing their username, password and similar details',
                  ),
                  dateJoined: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('When the account was created'),
                  lastLogin: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  )
                    .or('null')
                    .describe('When the user last signed in, or null'),
                  has2fa: type('boolean').describe(
                    'Whether the user has two-factor authentication enabled',
                  ),
                  lastActive: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  )
                    .or('null')
                    .describe('When the user was last active, or null'),
                  isSuperuser: type('boolean').describe('Whether the user is a superuser'),
                  isStaff: type('boolean').describe('Whether the user has staff status'),
                  experiments: type({ '[string]': 'string' }).describe(
                    'Deprecated. Always an empty object',
                  ),
                  emails: type(
                    type({
                      id: type('string').describe('Email ID'),
                      email: type('string').describe('Email address'),
                      is_verified: type('boolean').describe(
                        'Whether the email address is verified',
                      ),
                    }),
                  )
                    .array()
                    .describe(
                      'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                    ),
                }),
              ).or(
                type({
                  name: type('string | null').describe('Commit author name'),
                  email: type('string').describe('Commit author email'),
                }),
              ),
            )
              .or(
                type({}).describe(
                  "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                ),
              )
              .describe(
                'Author of the commit: a Sentry user when the email matches one, otherwise the name and email from the commit',
              ),
          }),
        )
          .or('null')
          .describe('Most recent commit in the release'),
        'lastDeploy?': type(
          type({
            'dateStarted?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('When the deploy started (ISO 8601)'),
            'url?': type('string | null').describe('URL of the deploy'),
            id: type('string').describe('ID of the deploy'),
            environment: type('string').describe('Environment the release was deployed to'),
            dateFinished: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('When the deploy finished (ISO 8601)'),
            name: type('string | null').describe('Name of the deploy'),
          }),
        )
          .or('null')
          .describe('Most recent deploy of the release'),
        'firstEvent?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('When the release received its first event (ISO 8601)'),
        'lastEvent?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('When the release received its most recent event (ISO 8601)'),
        'currentProjectMeta?': type(
          type({
            'sessionsLowerBound?': type('string | null').describe(
              "Start of the release's sessions in the project (ISO 8601)",
            ),
            'sessionsUpperBound?': type('string | null').describe(
              "End of the release's sessions in the project (ISO 8601)",
            ),
            'nextReleaseVersion?': type('string | null').describe(
              'Version of the next release in the project',
            ),
            'prevReleaseVersion?': type('string | null').describe(
              'Version of the previous release in the project',
            ),
            'firstReleaseVersion?': type('string | null').describe(
              'Version of the first release in the project',
            ),
            'lastReleaseVersion?': type('string | null').describe(
              'Version of the latest release in the project',
            ),
          }),
        )
          .or('null')
          .describe(
            'Session bounds and neighboring release versions in the current project, when a project is requested',
          ),
        'userAgent?': type('string | null').describe(
          'User agent of the client that created the release',
        ),
        'adoptionStages?': type(
          type({
            '[string]': type({
              stage: type("'adopted' | 'low_adoption' | 'replaced'").describe(
                'Adoption stage of the release',
              ),
              adopted: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe('When the release was adopted (ISO 8601)'),
              unadopted: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe('When the release stopped being adopted (ISO 8601)'),
            }),
          }),
        )
          .or('null')
          .describe('Adoption stage of the release in each project, keyed by project slug'),
        id: type('number.integer').describe('Release ID'),
        version: type('string').describe('Version of the release'),
        newGroups: type('number.integer').describe(
          'Number of new issues first seen in the release',
        ),
        status: type("'open' | 'archived'").describe('Release status'),
        shortVersion: type('string').describe('Shortened release version'),
        versionInfo: type(
          type({
            'description?': type('string').describe('Human-readable version, such as 1.0.0 (123)'),
            package: type('string | null').describe(
              'Package name parsed from the release version, such as com.example.app',
            ),
            version: type({
              'major?': type('number.integer').describe('Major version'),
              'minor?': type('number.integer').describe('Minor version'),
              'patch?': type('number.integer').describe('Patch version'),
              'pre?': type('string | null').describe('Pre-release identifier, such as rc1'),
              'buildCode?': type('string | null').describe('Build code, such as 123'),
              'components?': type('number.integer').describe('Number of version components given'),
              raw: type('string').describe('Version string the release was created with'),
            }).describe(
              "Parsed version: the raw string, plus major, minor, patch, pre, buildCode and components when it's a semantic version",
            ),
            buildHash: type('string | null').describe('Build hash parsed from the release version'),
          }),
        )
          .or('null')
          .describe('Parsed version information'),
        data: type({ '[string]': 'unknown' }).describe('Extra data stored on the release'),
        commitCount: type('number.integer').describe('Number of commits in the release'),
        deployCount: type('number.integer').describe('Number of deploys of the release'),
        authors: type(
          type(
            type({
              'identities?': type(
                type({
                  id: type('string').describe('SSO identity ID'),
                  name: type('string').describe("User's identifier at the auth provider"),
                  organization: type({
                    slug: type('string').describe('Organization slug'),
                    name: type('string').describe('Organization name'),
                  }).describe('Organization the auth provider belongs to'),
                  provider: type({
                    id: type('string').describe('Auth provider key, such as google or saml2'),
                    name: type('string').describe('Display name of the auth provider'),
                  }).describe('Auth provider of the identity'),
                  dateVerified: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'When the identity was last verified by signing in through the auth provider',
                  ),
                  dateSynced: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('When the identity was last synced from the auth provider'),
                }),
              )
                .array()
                .describe(
                  'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                ),
              'avatar?': type({
                'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe(
                  'Avatar type',
                ),
                'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
                  .or('null')
                  .describe('ID of the uploaded avatar image, or null'),
                'avatarUrl?': type('string | null').describe(
                  'URL of the avatar image, or null if none is set',
                ),
              }).describe('User avatar'),
              'authenticators?': type(
                type({
                  id: type('string').describe('Authenticator ID'),
                  type: type('string').describe(
                    'Authenticator type, such as totp, sms, u2f or recovery',
                  ),
                  name: type('string').describe('Display name of the authenticator type'),
                  dateCreated: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('When the authenticator was added'),
                  dateUsed: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  )
                    .or('null')
                    .describe('When the authenticator was last used, or null'),
                }),
              )
                .array()
                .describe(
                  'Two-factor authenticators of the user, without backup methods such as recovery codes',
                ),
              'canReset2fa?': type('boolean').describe(
                "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
              ),
              id: type('string')
                .and(/^[0-9]+$/)
                .describe('User ID'),
              name: type('string').describe(
                "Display name: the user's name, or their email or username if no name is set",
              ),
              username: type('string').describe('Username'),
              email: type('string').describe('Primary email address'),
              avatarUrl: type('string').describe('Gravatar URL for the primary email address'),
              isActive: type('boolean').describe('Whether the account is active'),
              isSuspended: type('boolean').describe(
                "Whether the account is suspended. Suspended users can't sign in",
              ),
              hasPasswordAuth: type('boolean').describe('Whether the user has a password set'),
              isManaged: type('boolean').describe(
                'Whether the account is managed, which stops the user from changing their username, password and similar details',
              ),
              dateJoined: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('When the account was created'),
              lastLogin: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe('When the user last signed in, or null'),
              has2fa: type('boolean').describe(
                'Whether the user has two-factor authentication enabled',
              ),
              lastActive: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe('When the user was last active, or null'),
              isSuperuser: type('boolean').describe('Whether the user is a superuser'),
              isStaff: type('boolean').describe('Whether the user has staff status'),
              experiments: type({ '[string]': 'string' }).describe(
                'Deprecated. Always an empty object',
              ),
              emails: type(
                type({
                  id: type('string').describe('Email ID'),
                  email: type('string').describe('Email address'),
                  is_verified: type('boolean').describe('Whether the email address is verified'),
                }),
              )
                .array()
                .describe(
                  'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                ),
            }),
          ).or(
            type({
              name: type('string | null').describe('Commit author name'),
              email: type('string').describe('Commit author email'),
            }),
          ),
        )
          .array()
          .describe("Authors of the release's commits"),
        projects: type(
          type({
            'healthData?': type(
              type({
                'durationP50?': type('number | null').describe(
                  'Median session duration in seconds',
                ),
                'durationP90?': type('number | null').describe(
                  '90th percentile session duration in seconds',
                ),
                'crashFreeUsers?': type('number | null').describe(
                  "Percentage of users who didn't experience a crash",
                ),
                'crashFreeSessions?': type('number | null').describe(
                  "Percentage of sessions that didn't crash",
                ),
                'totalUsers?': type('number.integer | null').describe(
                  'Total number of users in the release',
                ),
                'totalUsers24h?': type('number.integer | null').describe(
                  'Number of users in the release over the last 24 hours',
                ),
                'totalProjectUsers24h?': type('number.integer | null').describe(
                  'Number of users in the project over the last 24 hours',
                ),
                'totalSessions?': type('number.integer | null').describe(
                  'Total number of sessions in the release',
                ),
                'totalSessions24h?': type('number.integer | null').describe(
                  'Number of sessions in the release over the last 24 hours',
                ),
                'totalProjectSessions24h?': type('number.integer | null').describe(
                  'Number of sessions in the project over the last 24 hours',
                ),
                'adoption?': type('number | null').describe(
                  "Percentage of the project's users over the last 24 hours that were on the release",
                ),
                'sessionsAdoption?': type('number | null').describe(
                  "Percentage of the project's sessions over the last 24 hours that were on the release",
                ),
                sessionsCrashed: type('number.integer').describe('Number of crashed sessions'),
                sessionsErrored: type('number.integer').describe('Number of sessions with errors'),
                hasHealthData: type('boolean').describe('Whether the release has session data'),
                stats: type({ '[string]': 'number.integer[][]' }).describe(
                  'Session or user counts over time, keyed by stats period',
                ),
              }),
            )
              .or('null')
              .describe(
                'Release health data for the project. Only included when health data is requested',
              ),
            'dateReleased?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('When the release was released in the project (ISO 8601)'),
            'dateCreated?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('When the release was created (ISO 8601)'),
            'dateStarted?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('When work on the release started (ISO 8601)'),
            id: type('number.integer').describe('ID of the project'),
            slug: type('string').describe('Slug of the project'),
            name: type('string').describe('Name of the project'),
            platform: type('string | null').describe('Platform of the project'),
            platforms: type('string[] | null').describe('Platforms of the project'),
            hasHealthData: type('boolean').describe(
              'Whether the release has session data in the project',
            ),
            newGroups: type('number.integer').describe(
              'Number of new issues first seen in the release in the project',
            ),
          }),
        )
          .array()
          .describe('Projects in the release'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionCommits = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/commits/',
    tags: ['Releases'],
    summary: "List a Project Release's Commits",
    description: 'Retrieve a list of commits for a given release.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      version: type('string'),
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(
    type(
      type({
        id: type('string').describe('Commit SHA'),
        message: type('string | null').describe('Commit message'),
        dateCreated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the commit was made (ISO 8601)'),
        pullRequest: type(
          type({
            id: type('string').describe('Number or key of the pull request in the provider'),
            title: type('string | null').describe('Title of the pull request'),
            message: type('string | null').describe('Description of the pull request'),
            dateCreated: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('When Sentry recorded the pull request (ISO 8601)'),
            mergedAt: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe("When the pull request was merged (ISO 8601). Null when it isn't merged"),
            status: type("'merged' | 'open' | 'closed' | 'draft' | 'unknown' | null").describe(
              'State of the pull request: merged, open, closed, draft or unknown. Null when not known',
            ),
            repository: type({
              'url?': type('string | null').describe('URL of the repository'),
              'provider?': type({ '[string]': 'string' }).describe(
                'Provider of the repository, with its id and name',
              ),
              'status?': type(
                "'active' | 'disabled' | 'pending_deletion' | 'deletion_in_progress'",
              ).describe('Status of the repository'),
              'integrationId?': type('string | null').describe(
                "ID of the repository's integration. Null for repositories added without an integration",
              ),
              'externalSlug?': type('string | null').describe(
                'Identifier of the repository in the provider, such as owner/name',
              ),
              'externalId?': type('string | null').describe('ID of the repository in the provider'),
              'settings?': type(
                type({
                  enabledCodeReview: type('boolean').describe(
                    'Whether AI code review is on for the repository',
                  ),
                  codeReviewTriggers: type('string[]').describe(
                    'Pull request events that start a code review: on_new_commit or on_ready_for_review',
                  ),
                }),
              )
                .or('null')
                .describe(
                  'Settings of the repository. Only set when expand includes settings. Null when it has none',
                ),
              id: type('string').describe('ID of the repository'),
              name: type('string').describe('Name of the repository, such as owner/name'),
              dateCreated: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('When the repository was added to Sentry (ISO 8601)'),
            }).describe('Repository of the pull request'),
            author: type(
              type(
                type({
                  'identities?': type(
                    type({
                      id: type('string').describe('SSO identity ID'),
                      name: type('string').describe("User's identifier at the auth provider"),
                      organization: type({
                        slug: type('string').describe('Organization slug'),
                        name: type('string').describe('Organization name'),
                      }).describe('Organization the auth provider belongs to'),
                      provider: type({
                        id: type('string').describe('Auth provider key, such as google or saml2'),
                        name: type('string').describe('Display name of the auth provider'),
                      }).describe('Auth provider of the identity'),
                      dateVerified: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'When the identity was last verified by signing in through the auth provider',
                      ),
                      dateSynced: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('When the identity was last synced from the auth provider'),
                    }),
                  )
                    .array()
                    .describe(
                      'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                    ),
                  'avatar?': type({
                    'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe(
                      'Avatar type',
                    ),
                    'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
                      .or('null')
                      .describe('ID of the uploaded avatar image, or null'),
                    'avatarUrl?': type('string | null').describe(
                      'URL of the avatar image, or null if none is set',
                    ),
                  }).describe('User avatar'),
                  'authenticators?': type(
                    type({
                      id: type('string').describe('Authenticator ID'),
                      type: type('string').describe(
                        'Authenticator type, such as totp, sms, u2f or recovery',
                      ),
                      name: type('string').describe('Display name of the authenticator type'),
                      dateCreated: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('When the authenticator was added'),
                      dateUsed: type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      )
                        .or('null')
                        .describe('When the authenticator was last used, or null'),
                    }),
                  )
                    .array()
                    .describe(
                      'Two-factor authenticators of the user, without backup methods such as recovery codes',
                    ),
                  'canReset2fa?': type('boolean').describe(
                    "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                  ),
                  id: type('string')
                    .and(/^[0-9]+$/)
                    .describe('User ID'),
                  name: type('string').describe(
                    "Display name: the user's name, or their email or username if no name is set",
                  ),
                  username: type('string').describe('Username'),
                  email: type('string').describe('Primary email address'),
                  avatarUrl: type('string').describe('Gravatar URL for the primary email address'),
                  isActive: type('boolean').describe('Whether the account is active'),
                  isSuspended: type('boolean').describe(
                    "Whether the account is suspended. Suspended users can't sign in",
                  ),
                  hasPasswordAuth: type('boolean').describe('Whether the user has a password set'),
                  isManaged: type('boolean').describe(
                    'Whether the account is managed, which stops the user from changing their username, password and similar details',
                  ),
                  dateJoined: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('When the account was created'),
                  lastLogin: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  )
                    .or('null')
                    .describe('When the user last signed in, or null'),
                  has2fa: type('boolean').describe(
                    'Whether the user has two-factor authentication enabled',
                  ),
                  lastActive: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  )
                    .or('null')
                    .describe('When the user was last active, or null'),
                  isSuperuser: type('boolean').describe('Whether the user is a superuser'),
                  isStaff: type('boolean').describe('Whether the user has staff status'),
                  experiments: type({ '[string]': 'string' }).describe(
                    'Deprecated. Always an empty object',
                  ),
                  emails: type(
                    type({
                      id: type('string').describe('Email ID'),
                      email: type('string').describe('Email address'),
                      is_verified: type('boolean').describe(
                        'Whether the email address is verified',
                      ),
                    }),
                  )
                    .array()
                    .describe(
                      'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                    ),
                }),
              ).or(
                type({
                  name: type('string | null').describe('Commit author name'),
                  email: type('string').describe('Commit author email'),
                }),
              ),
            )
              .or(
                type({}).describe(
                  "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
                ),
              )
              .describe('Author of the pull request, or an empty object when it has none'),
            externalUrl: type('string | null').describe(
              "URL of the pull request in the provider, or null when the provider can't build one",
            ),
          }),
        )
          .or('null')
          .describe('Pull request the commit belongs to'),
        suspectCommitType: type('string').describe(
          'How the commit was found as a suspect commit: via commit in release or via SCM integration. Empty for other commits',
        ),
        'repository?': type({
          'url?': type('string | null').describe('URL of the repository'),
          'provider?': type({ '[string]': 'string' }).describe(
            'Provider of the repository, with its id and name',
          ),
          'status?': type(
            "'active' | 'disabled' | 'pending_deletion' | 'deletion_in_progress'",
          ).describe('Status of the repository'),
          'integrationId?': type('string | null').describe(
            "ID of the repository's integration. Null for repositories added without an integration",
          ),
          'externalSlug?': type('string | null').describe(
            'Identifier of the repository in the provider, such as owner/name',
          ),
          'externalId?': type('string | null').describe('ID of the repository in the provider'),
          'settings?': type(
            type({
              enabledCodeReview: type('boolean').describe(
                'Whether AI code review is on for the repository',
              ),
              codeReviewTriggers: type('string[]').describe(
                'Pull request events that start a code review: on_new_commit or on_ready_for_review',
              ),
            }),
          )
            .or('null')
            .describe(
              'Settings of the repository. Only set when expand includes settings. Null when it has none',
            ),
          id: type('string').describe('ID of the repository'),
          name: type('string').describe('Name of the repository, such as owner/name'),
          dateCreated: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When the repository was added to Sentry (ISO 8601)'),
        }).describe('Repository the commit belongs to'),
        'author?': type(
          type(
            type({
              'identities?': type(
                type({
                  id: type('string').describe('SSO identity ID'),
                  name: type('string').describe("User's identifier at the auth provider"),
                  organization: type({
                    slug: type('string').describe('Organization slug'),
                    name: type('string').describe('Organization name'),
                  }).describe('Organization the auth provider belongs to'),
                  provider: type({
                    id: type('string').describe('Auth provider key, such as google or saml2'),
                    name: type('string').describe('Display name of the auth provider'),
                  }).describe('Auth provider of the identity'),
                  dateVerified: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'When the identity was last verified by signing in through the auth provider',
                  ),
                  dateSynced: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('When the identity was last synced from the auth provider'),
                }),
              )
                .array()
                .describe(
                  'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                ),
              'avatar?': type({
                'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe(
                  'Avatar type',
                ),
                'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
                  .or('null')
                  .describe('ID of the uploaded avatar image, or null'),
                'avatarUrl?': type('string | null').describe(
                  'URL of the avatar image, or null if none is set',
                ),
              }).describe('User avatar'),
              'authenticators?': type(
                type({
                  id: type('string').describe('Authenticator ID'),
                  type: type('string').describe(
                    'Authenticator type, such as totp, sms, u2f or recovery',
                  ),
                  name: type('string').describe('Display name of the authenticator type'),
                  dateCreated: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('When the authenticator was added'),
                  dateUsed: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  )
                    .or('null')
                    .describe('When the authenticator was last used, or null'),
                }),
              )
                .array()
                .describe(
                  'Two-factor authenticators of the user, without backup methods such as recovery codes',
                ),
              'canReset2fa?': type('boolean').describe(
                "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
              ),
              id: type('string')
                .and(/^[0-9]+$/)
                .describe('User ID'),
              name: type('string').describe(
                "Display name: the user's name, or their email or username if no name is set",
              ),
              username: type('string').describe('Username'),
              email: type('string').describe('Primary email address'),
              avatarUrl: type('string').describe('Gravatar URL for the primary email address'),
              isActive: type('boolean').describe('Whether the account is active'),
              isSuspended: type('boolean').describe(
                "Whether the account is suspended. Suspended users can't sign in",
              ),
              hasPasswordAuth: type('boolean').describe('Whether the user has a password set'),
              isManaged: type('boolean').describe(
                'Whether the account is managed, which stops the user from changing their username, password and similar details',
              ),
              dateJoined: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe('When the account was created'),
              lastLogin: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe('When the user last signed in, or null'),
              has2fa: type('boolean').describe(
                'Whether the user has two-factor authentication enabled',
              ),
              lastActive: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe('When the user was last active, or null'),
              isSuperuser: type('boolean').describe('Whether the user is a superuser'),
              isStaff: type('boolean').describe('Whether the user has staff status'),
              experiments: type({ '[string]': 'string' }).describe(
                'Deprecated. Always an empty object',
              ),
              emails: type(
                type({
                  id: type('string').describe('Email ID'),
                  email: type('string').describe('Email address'),
                  is_verified: type('boolean').describe('Whether the email address is verified'),
                }),
              )
                .array()
                .describe(
                  'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                ),
            }),
          ).or(
            type({
              name: type('string | null').describe('Commit author name'),
              email: type('string').describe('Commit author email'),
            }),
          ),
        )
          .or(
            type({}).describe(
              "The commit and pull request serializers emit ``{}`` for ``author`` when there's\nno mapped author, so the published schema must allow an empty object alongside a\npopulated ``Author``.",
            ),
          )
          .describe(
            'Author of the commit: a Sentry user when the email matches one, otherwise the name and email from the commit',
          ),
        releases: type(
          type({
            version: type('string').describe('Version of the release'),
            shortVersion: type('string').describe('Short version of the release'),
            ref: type('string | null').describe('Commit ref of the release'),
            url: type('string | null').describe('URL of the release'),
            dateReleased: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('When the release was released (ISO 8601)'),
            dateCreated: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('When the release was created (ISO 8601)'),
          }),
        )
          .array()
          .describe('Releases that contain the commit'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFiles = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/files/',
    tags: ['Releases'],
    summary: "List a Project's Release Files",
    description: 'Retrieve a list of files for a given release.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      version: type('string'),
      'query?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'checksum?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(
    type(
      type({
        id: type('string | File | null | null').describe(
          'ID of the release file. Files that only exist in an artifact bundle get a base64-encoded ID built from the dist and file name',
        ),
        name: type('string').describe('Name of the file, usually its URL'),
        dist: type('string | null').describe('Name of the distribution the file belongs to'),
        headers: type({ '[string]': 'string' }).describe(
          'HTTP headers stored with the file, such as Content-Type and Sourcemap',
        ),
        size: type('number.integer | null').describe('Size of the file in bytes'),
        sha1: type('string | null').describe('SHA-1 checksum of the file'),
        dateCreated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the file was uploaded (ISO 8601)'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFiles = os
  .route({
    method: 'POST',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/files/',
    tags: ['Releases'],
    summary: 'Upload a New Project Release File',
    description:
      'Upload a new file for the given release.\n\nFiles must be uploaded using the `multipart/form-data` content type, against the\nregion-specific domain (e.g. `us.sentry.io` or `de.sentry.io`).',
    successStatus: 201,
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      version: type('string'),
    }),
  )
  .output(
    type({
      id: type('string | File | null | null').describe(
        'ID of the release file. Files that only exist in an artifact bundle get a base64-encoded ID built from the dist and file name',
      ),
      name: type('string').describe('Name of the file, usually its URL'),
      dist: type('string | null').describe('Name of the distribution the file belongs to'),
      headers: type({ '[string]': 'string' }).describe(
        'HTTP headers stored with the file, such as Content-Type and Sourcemap',
      ),
      size: type('number.integer | null').describe('Size of the file in bytes'),
      sha1: type('string | null').describe('SHA-1 checksum of the file'),
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the file was uploaded (ISO 8601)'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileId = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/files/{file_id}/',
    tags: ['Releases'],
    summary: "Retrieve a Project Release's File",
    description:
      'Return metadata for an individual file within a release. Does not return the file\ncontents unless `download` is set.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      version: type('string'),
      file_id: type('string'),
      'download?': type('string'),
    }),
  )
  .output(
    type({
      id: type('string | File | null | null').describe(
        'ID of the release file. Files that only exist in an artifact bundle get a base64-encoded ID built from the dist and file name',
      ),
      name: type('string').describe('Name of the file, usually its URL'),
      dist: type('string | null').describe('Name of the distribution the file belongs to'),
      headers: type({ '[string]': 'string' }).describe(
        'HTTP headers stored with the file, such as Content-Type and Sourcemap',
      ),
      size: type('number.integer | null').describe('Size of the file in bytes'),
      sha1: type('string | null').describe('SHA-1 checksum of the file'),
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the file was uploaded (ISO 8601)'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileId = os
  .route({
    method: 'PUT',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/files/{file_id}/',
    tags: ['Releases'],
    summary: 'Update a Project Release File',
    description:
      'Update metadata of an existing release file. Currently only the name of the file\ncan be changed.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      version: type('string'),
      file_id: type('string'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The new name (full path) of the file.'),
    }),
  )
  .output(
    type({
      id: type('string | File | null | null').describe(
        'ID of the release file. Files that only exist in an artifact bundle get a base64-encoded ID built from the dist and file name',
      ),
      name: type('string').describe('Name of the file, usually its URL'),
      dist: type('string | null').describe('Name of the distribution the file belongs to'),
      headers: type({ '[string]': 'string' }).describe(
        'HTTP headers stored with the file, such as Content-Type and Sourcemap',
      ),
      size: type('number.integer | null').describe('Size of the file in bytes'),
      sha1: type('string | null').describe('SHA-1 checksum of the file'),
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the file was uploaded (ISO 8601)'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesVersionFilesFileId = os
  .route({
    method: 'DELETE',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/{version}/files/{file_id}/',
    tags: ['Releases'],
    summary: "Delete a Project Release's File",
    description:
      'Permanently remove a file from a release. Also removes the physical file from\nstorage, unless it is stored as part of an artifact bundle.',
    successStatus: 204,
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      version: type('string'),
      file_id: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugReleasesCompletion = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/releases/completion/',
    tags: ['Releases'],
    summary: "Retrieve a Project's Release Setup Progress",
    description:
      "Return the project's release-setup progress for these steps:\n\n- `tag`: The project has an issue with a recorded first release.\n- `repo`: The organization has at least one repository.\n- `commit`: At least one of the project's 1,000 most recent releases (by release ID) has an associated commit.\n- `deploy`: At least one of the project's releases has a deploy.\n\nResults are cached for one hour when a step is complete and one minute otherwise.",
  })
  .input(type({ organization_id_or_slug: type('string'), project_id_or_slug: type('string') }))
  .output(
    type(
      type({
        step: type("'tag' | 'repo' | 'commit' | 'deploy'").describe(
          'Setup step: tag, repo, commit or deploy',
        ),
        complete: type('boolean').describe('Whether the project completed the step'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayId = os
  .route({
    method: 'DELETE',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/{replay_id}/',
    tags: ['Replays'],
    summary: 'Delete a Replay Instance',
    description: 'Delete a replay.',
    successStatus: 204,
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      replay_id: type('string').and(/^[0-9a-f]{32}$/),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdClicks = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/{replay_id}/clicks/',
    tags: ['Replays'],
    summary: 'List Clicked Nodes',
    description: 'Retrieve a collection of RRWeb DOM node-ids and the timestamp they were clicked.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      replay_id: type('string').and(/^[0-9a-f]{32}$/),
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'environment?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'query?': type('string'),
    }),
  )
  .output(
    type({
      data: type(
        type({
          node_id: type('number.integer').describe('RRWeb DOM node ID of the clicked element'),
          timestamp: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When the element was clicked'),
        }),
      )
        .array()
        .describe('Clicks that match the query, in time order'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegments = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/{replay_id}/recording-segments/',
    tags: ['Replays'],
    summary: 'List Recording Segments',
    description: 'Return a collection of replay recording segments.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      replay_id: type('string').and(/^[0-9a-f]{32}$/),
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(type(type({ '[string]': 'unknown' })).array()).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdRecordingSegmentsSegmentId =
  os
    .route({
      method: 'GET',
      path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/{replay_id}/recording-segments/{segment_id}/',
      tags: ['Replays'],
      summary: 'Retrieve a Recording Segment',
      description: 'Return a replay recording segment.',
    })
    .input(
      type({
        organization_id_or_slug: type('string'),
        project_id_or_slug: type('string'),
        replay_id: type('string').and(/^[0-9a-f]{32}$/),
        segment_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        data: type({
          replayId: type('string').describe('ID of the replay the segment belongs to'),
          segmentId: type('number.integer').describe('ID of the segment within the replay'),
          projectId: type('string').describe('ID of the project the replay belongs to'),
          dateAdded: type('string | null').describe(
            'When the segment was stored (ISO 8601), or null if unknown',
          ),
        }).describe('Metadata of the recording segment'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysReplayIdViewedBy = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/{replay_id}/viewed-by/',
    tags: ['Replays'],
    summary: 'List Users Who Have Viewed a Replay',
    description: 'Return a list of users who have viewed a replay.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      replay_id: type('string').and(/^[0-9a-f]{32}$/),
    }),
  )
  .output(
    type({
      data: type({
        viewed_by: type(
          type({
            id: type('string')
              .and(/^[0-9]+$/)
              .describe('User ID'),
            name: type('string').describe('Display name of the user'),
            username: type('string').describe('Username'),
            email: type('string').describe('Primary email address'),
            avatarUrl: type('string').describe('Gravatar URL for the primary email address'),
            avatar: type({
              'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe(
                'Avatar type',
              ),
              'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
                .or('null')
                .describe('ID of the uploaded avatar image, or null'),
              'avatarUrl?': type('string | null').describe(
                'URL of the avatar image, or null if none is set',
              ),
            }).describe('User avatar'),
            isActive: type('boolean').describe('Whether the account is active'),
            hasPasswordAuth: type('boolean').describe('Whether the user has a password set'),
            isManaged: type('boolean').describe(
              'Whether the account is managed, which stops the user from changing their username, password and similar details',
            ),
            dateJoined: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('When the account was created (ISO 8601)'),
            lastLogin: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('When the user last signed in (ISO 8601), or null'),
            has2fa: type('boolean').describe('Whether the user has two-factor authentication on'),
            lastActive: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('When the user was last active (ISO 8601), or null'),
            isSuperuser: type('boolean').describe('Whether the user is a superuser'),
            isStaff: type('boolean').describe('Whether the user has staff status'),
            experiments: type({ '[string]': 'string' }).describe(
              'Deprecated. Always an empty object',
            ),
            emails: type(
              type({
                id: type('string').describe('Email ID'),
                email: type('string').describe('Email address'),
                is_verified: type('boolean').describe('Whether the email address is verified'),
              }),
            )
              .array()
              .describe(
                'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
              ),
            type: type("'user'").describe('Kind of viewer. Always user'),
          }),
        )
          .array()
          .describe('Users who have viewed the replay'),
      }).describe('Viewers of the replay'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDelete = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/jobs/delete/',
    tags: ['Replays'],
    summary: 'List Replay Batch-Deletion Jobs',
    description: 'Retrieve a collection of replay delete jobs.',
  })
  .input(type({ organization_id_or_slug: type('string'), project_id_or_slug: type('string') }))
  .output(
    type({
      data: type(
        type({
          id: type('number.integer').describe('ID of the deletion job'),
          dateCreated: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When the job was created'),
          dateUpdated: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When the job was last updated'),
          rangeStart: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Earliest UTC timestamp in the deletion range'),
          rangeEnd: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Latest UTC timestamp in the deletion range'),
          environments: type('string[]').describe(
            'Environments of the replays to delete. Empty means all environments',
          ),
          status: type('string').describe(
            'Status of the job: `pending`, `in-progress`, `completed` or `failed`',
          ),
          query: type('string').describe('Search query that matches the replays to delete'),
          countDeleted: type('number.integer').describe('Number of replays the job has deleted'),
        }),
      )
        .array()
        .describe('Deletion jobs of the project'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDelete = os
  .route({
    method: 'POST',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/jobs/delete/',
    tags: ['Replays'],
    summary: 'Create Replay Batch Deletion Job',
    description: 'Create a new replay deletion job.',
    successStatus: 201,
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      data: type({
        rangeStart: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        rangeEnd: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        environments: 'string[]',
        query: 'string | null',
      }),
    }),
  )
  .output(
    type({
      data: type({
        id: type('number.integer').describe('ID of the deletion job'),
        dateCreated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the job was created'),
        dateUpdated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the job was last updated'),
        rangeStart: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Earliest UTC timestamp in the deletion range'),
        rangeEnd: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Latest UTC timestamp in the deletion range'),
        environments: type('string[]').describe(
          'Environments of the replays to delete. Empty means all environments',
        ),
        status: type('string').describe(
          'Status of the job: `pending`, `in-progress`, `completed` or `failed`',
        ),
        query: type('string').describe('Search query that matches the replays to delete'),
        countDeleted: type('number.integer').describe('Number of replays the job has deleted'),
      }).describe('The deletion job'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugReplaysJobsDeleteJobId = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/replays/jobs/delete/{job_id}/',
    tags: ['Replays'],
    summary: 'Retrieve a Replay Batch-Deletion Job',
    description: 'Fetch a replay delete job instance.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      job_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      data: type({
        id: type('number.integer').describe('ID of the deletion job'),
        dateCreated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the job was created'),
        dateUpdated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the job was last updated'),
        rangeStart: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Earliest UTC timestamp in the deletion range'),
        rangeEnd: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Latest UTC timestamp in the deletion range'),
        environments: type('string[]').describe(
          'Environments of the replays to delete. Empty means all environments',
        ),
        status: type('string').describe(
          'Status of the job: `pending`, `in-progress`, `completed` or `failed`',
        ),
        query: type('string').describe('Search query that matches the replays to delete'),
        countDeleted: type('number.integer').describe('Number of replays the job has deleted'),
      }).describe('The deletion job'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugRepo = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/repo/',
    tags: ['Projects'],
    summary: 'List Repositories Linked to a Project',
    description:
      'List all repositories linked to a project.\n\nPass `?includeMappingCount=1` to include the number of code path mappings\nper repository. Omitting it keeps the query cheaper for callers that\nonly need the list of connections.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      'includeMappingCount?': type('string'),
    }),
  )
  .output(
    type(
      type({
        id: type('string').describe('ID of the link between the project and the repository'),
        integrationId: type('string | null').describe("ID of the repository's integration"),
        externalId: type('string | null').describe('ID of the repository in the provider'),
        projectId: type('string').describe('ID of the project'),
        repositoryId: type('string').describe('ID of the repository'),
        repoName: type('string').describe('Name of the repository'),
        source: type('string').describe(
          'How the link was made: manual, scm_onboarding, auto_event, auto_name_match or seer_preference',
        ),
        providerKey: type('string | null').describe(
          "Key of the repository's provider, such as github",
        ),
        'mappingCount?': type('number.integer').describe(
          'Number of code mappings between the project and the repository',
        ),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsOrganizationIdOrSlugProjectIdOrSlugRepo = os
  .route({
    method: 'POST',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/repo/',
    tags: ['Projects'],
    summary: 'Link a Repository to a Project',
    description:
      'Link a repository to a project. The repository must already exist\nin the organization (connected via a VCS integration). Idempotent:\nreturns 200 if the link already exists, 201 if created.',
    successStatus: 201,
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      repositoryId: type('number.integer').describe('The ID of the repository to link.'),
    }),
  )
  .output(
    type({
      id: type('string').describe('ID of the link between the project and the repository.'),
      projectId: type('string').describe('ID of the project.'),
      repositoryId: type('string').describe('ID of the repository.'),
      source: type('string').describe(
        'How the link was made: manual, scm_onboarding, auto_event, auto_name_match or seer_preference.',
      ),
      created: type('boolean').describe(
        'Whether the request created the link. False when it already existed.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugSeerRepos = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/seer/repos/',
    tags: ['Projects'],
    summary: 'List Repositories Configured for Seer',
    description:
      '**Experimental:** This API is under active development and may change.\n\nList repositories connected to Seer for the project.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      'query?': type('string'),
      'sortBy?': type("'-name' | '-provider' | 'name' | 'provider'"),
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type(
      type({
        id: type('string').describe('ID of the link between the project and the repository'),
        repositoryId: type('string').describe('ID of the repository'),
        organizationId: type('string').describe('ID of the organization'),
        provider: type('string').describe(
          'Provider of the repository, such as integrations:github',
        ),
        owner: type('string').describe('Owner of the repository'),
        name: type('string').describe('Name of the repository, without the owner'),
        externalId: type('string').describe('ID of the repository in the provider'),
        integrationId: type('string | null').describe("ID of the repository's integration"),
        branchName: type('string | null').describe(
          'Branch Seer uses instead of the default branch. Null when not set',
        ),
        branchOverrides: type(
          type({
            id: type('string').describe('ID of the branch override'),
            tagName: type('string').describe('Event tag key to match'),
            tagValue: type('string').describe('Event tag value to match'),
            branchName: type('string').describe(
              'Branch Seer uses for issues whose events have this tag value',
            ),
          }),
        )
          .array()
          .describe('Deprecated. Branches Seer uses for issues with matching event tags'),
        instructions: type('string | null').describe(
          'Instructions Seer follows when working with the repository',
        ),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsOrganizationIdOrSlugProjectIdOrSlugSeerRepos = os
  .route({
    method: 'POST',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/seer/repos/',
    tags: ['Projects'],
    summary: 'Add Repositories to Seer for a Project',
    description:
      '**Experimental:** This API is under active development and may change.\n\nAdd the specified repositories to Seer without removing other repositories. At least one repository is required. Re-submitting a repository replaces its branchName, instructions, and branchOverrides; omitted values are cleared.',
    successStatus: 204,
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      repos: type(
        type({
          repository_id: type('number.integer').describe(
            'The ID of an active, supported repository in the organization.',
          ),
          'branch_name?': type('string | null').describe(
            "The branch Seer works from in this repository. Leave empty to use the repository's default branch.",
          ),
          'instructions?': type('string | null').describe(
            'Extra context Seer should use when working with this repository.',
          ),
          'branch_overrides?': type(
            type({
              tag_name: type('string').describe('Event tag key to match.'),
              tag_value: type('string').describe('Event tag value to match.'),
              branch_name: type('string').describe(
                'The repository branch Seer uses for issues whose events have this tag value.',
              ),
            }).describe(
              'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            ),
          )
            .array()
            .describe('Deprecated. Branch overrides selected by matching tags.'),
        }).describe(
          'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        ),
      )
        .array()
        .describe('Repositories to link and configure for Seer in this project.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsOrganizationIdOrSlugProjectIdOrSlugSeerRepos = os
  .route({
    method: 'PUT',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/seer/repos/',
    tags: ['Projects'],
    summary: 'Replace Repositories Configured for Seer',
    description:
      "**Experimental:** This API is under active development and may change.\n\nReplace the project's active Seer repository configurations with the submitted repositories. An empty `repos` list removes all active Seer repository configurations. Inactive repository configurations are retained and become available again if the repositories are reactivated.",
    successStatus: 204,
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      repos: type(
        type({
          repository_id: type('number.integer').describe(
            'The ID of an active, supported repository in the organization.',
          ),
          'branch_name?': type('string | null').describe(
            "The branch Seer works from in this repository. Leave empty to use the repository's default branch.",
          ),
          'instructions?': type('string | null').describe(
            'Extra context Seer should use when working with this repository.',
          ),
          'branch_overrides?': type(
            type({
              tag_name: type('string').describe('Event tag key to match.'),
              tag_value: type('string').describe('Event tag value to match.'),
              branch_name: type('string').describe(
                'The repository branch Seer uses for issues whose events have this tag value.',
              ),
            }).describe(
              'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
            ),
          )
            .array()
            .describe('Deprecated. Branch overrides selected by matching tags.'),
        }).describe(
          'Allows parameters to be defined in snake case, but passed as camel case.\n\nErrors are output in camel case.',
        ),
      )
        .array()
        .describe('Repositories to link and configure for Seer in this project.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugStacktraceLink = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/stacktrace-link/',
    tags: ['Integrations'],
    summary: 'Get a Source Code Link for a Stack Trace Frame',
    description:
      "Resolve a stack trace filename to its linked source file using the project's code mappings and connected source code integrations.",
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      file: type('string'),
      'platform?': type('string'),
      'absPath?': type('string'),
      'commitId?': type('string'),
      'sdkName?': type('string'),
      'module?': type('string'),
      'package?': type('string'),
      'lineNo?': type('string'),
      'groupId?': type('string'),
    }),
  )
  .output(
    type({
      'sourcePath?': type('string | null').describe(
        'Path of the file in the repository after the code mapping is applied',
      ),
      'attemptedUrl?': type('string | null').describe(
        "URL Sentry tried when it couldn't find the file",
      ),
      error: type('string | null').describe(
        'Why no link was found, such as no_code_mappings_for_project, stack_root_mismatch or file_not_found. Null when a link was found',
      ),
      config: type(
        type({
          id: type('string').describe('ID of the code mapping'),
          projectId: type('string').describe('ID of the project'),
          projectSlug: type('string').describe('Slug of the project'),
          repoId: type('string').describe('ID of the repository'),
          repoName: type('string').describe('Name of the repository'),
          integrationId: type('string | null').describe("ID of the repository's integration"),
          provider: type(
            type({
              key: type('string').describe('Key of the integration provider, such as github'),
              slug: type('string').describe('Slug of the integration provider, same as key'),
              name: type('string').describe('Display name of the integration provider'),
              canAdd: type('boolean').describe(
                'Whether the integration can be installed from Sentry',
              ),
              canDisable: type('boolean').describe(
                'Whether the integration must be uninstalled from the provider instead of in Sentry',
              ),
              features: type('string[]').describe(
                'Features the integration provider supports, such as issue-basic or commits',
              ),
              aspects: type({
                'alerts?': type(
                  type({
                    type: type('string').describe('Style of the alert, such as warning'),
                    icon: type('string').describe(
                      'Icon shown with the alert, such as icon-warning-sm',
                    ),
                    text: type('string').describe('Text of the alert, in Markdown'),
                  }),
                )
                  .array()
                  .describe('Alerts shown during setup'),
                'configure_integration?': type({
                  title: type('string').describe('Title of the configuration step'),
                }).describe('Configuration step after install'),
                'directEnable?': type('boolean').describe(
                  'Whether the integration is enabled without an install flow',
                ),
                'disable_dialog?': type({
                  actionText: type('string').describe("Label of the dialog's confirm button"),
                  body: type('string').describe('Text of the dialog'),
                }).describe('Dialog shown before the integration is disabled'),
                'externalInstall?': type({
                  url: type('string').describe(
                    'URL to install the integration from, such as a marketplace',
                  ),
                  buttonText: type('string').describe('Label of the install button'),
                  noticeText: type('string').describe('Notice shown before the user leaves Sentry'),
                }).describe("Where to install the integration when it's installed outside Sentry"),
                'removal_dialog?': type({
                  actionText: type('string').describe("Label of the dialog's confirm button"),
                  body: type('string').describe('Text of the dialog'),
                }).describe('Dialog shown before the integration is removed'),
              }).describe(
                'Extra provider details shown during setup, such as alerts and configuration instructions',
              ),
            }),
          )
            .or('null')
            .describe("Provider of the repository's integration"),
          stackRoot: type('string').describe('Stack trace path prefix that the mapping replaces'),
          sourceRoot: type('string').describe(
            'Repository path prefix that replaces the stack root',
          ),
          defaultBranch: type('string | null').describe('Branch to link source files on'),
          automaticallyGenerated: type('boolean').describe(
            'Whether Sentry created the mapping automatically',
          ),
          hasCodeOwner: type('boolean').describe(
            'Whether the mapping has a CODEOWNERS file linked',
          ),
        }),
      )
        .or('null')
        .describe('Code mapping used for the link. Null when no code mapping matches'),
      sourceUrl: type('string | null').describe(
        'URL of the file in the repository. Null when no link was found',
      ),
      integrations: type(
        type({
          id: type('string').describe('ID of the integration'),
          name: type('string').describe(
            'Name of the integration, usually the connected account or workspace',
          ),
          icon: type('string | null').describe("URL of the connected account's icon"),
          domainName: type('string | null').describe(
            'Domain of the connected account, such as github.com/example-org',
          ),
          accountType: type('string | null').describe(
            'Type of the connected account, such as Organization or User',
          ),
          scopes: type('string[] | null').describe('Permission scopes granted to the integration'),
          outOfDate: type('boolean | null').describe(
            'Whether the installation lacks permissions the latest version of the integration needs. Null for providers without a permissions model',
          ),
          missingFeatures: type(
            type(
              type({
                key: type('string').describe('Key of the missing feature'),
                description: type('string').describe('Description of the missing feature'),
              }).describe(
                'A feature the installation can no longer support, named by the permission\ntier it falls short of, so the update-permissions modal can list them.',
              ),
            ).array(),
          )
            .or('null')
            .describe(
              "Features the installation can't support because of missing permissions. Null for providers without a permissions model",
            ),
          status: type(
            "'active' | 'disabled' | 'pending_deletion' | 'deletion_in_progress'",
          ).describe('Status of the integration'),
          provider: type({
            key: type('string').describe('Key of the integration provider, such as github'),
            slug: type('string').describe('Slug of the integration provider, same as key'),
            name: type('string').describe('Display name of the integration provider'),
            canAdd: type('boolean').describe(
              'Whether the integration can be installed from Sentry',
            ),
            canDisable: type('boolean').describe(
              'Whether the integration must be uninstalled from the provider instead of in Sentry',
            ),
            features: type('string[]').describe(
              'Features the integration provider supports, such as issue-basic or commits',
            ),
            aspects: type({
              'alerts?': type(
                type({
                  type: type('string').describe('Style of the alert, such as warning'),
                  icon: type('string').describe(
                    'Icon shown with the alert, such as icon-warning-sm',
                  ),
                  text: type('string').describe('Text of the alert, in Markdown'),
                }),
              )
                .array()
                .describe('Alerts shown during setup'),
              'configure_integration?': type({
                title: type('string').describe('Title of the configuration step'),
              }).describe('Configuration step after install'),
              'directEnable?': type('boolean').describe(
                'Whether the integration is enabled without an install flow',
              ),
              'disable_dialog?': type({
                actionText: type('string').describe("Label of the dialog's confirm button"),
                body: type('string').describe('Text of the dialog'),
              }).describe('Dialog shown before the integration is disabled'),
              'externalInstall?': type({
                url: type('string').describe(
                  'URL to install the integration from, such as a marketplace',
                ),
                buttonText: type('string').describe('Label of the install button'),
                noticeText: type('string').describe('Notice shown before the user leaves Sentry'),
              }).describe("Where to install the integration when it's installed outside Sentry"),
              'removal_dialog?': type({
                actionText: type('string').describe("Label of the dialog's confirm button"),
                body: type('string').describe('Text of the dialog'),
              }).describe('Dialog shown before the integration is removed'),
            }).describe(
              'Extra provider details shown during setup, such as alerts and configuration instructions',
            ),
          }).describe('Integration provider details'),
        }),
      )
        .array()
        .describe('Source code integrations of the organization'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugStats = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/stats/',
    tags: ['Projects'],
    summary: 'Retrieve Event Counts for a Project',
    description:
      "Return a set of points representing a normalized timestamp and the number of\nevents seen in the period.\n\nQuery ranges are limited to Sentry's configured time-series resolutions.\nThis endpoint may change in the future without notice.",
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      'stat?': type("'blacklisted' | 'generated' | 'received' | 'rejected'"),
      'since?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'until?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'resolution?': type("'10s' | '1d' | '1h'"),
    }),
  )
  .output(type('number.integer[][]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSources = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/symbol-sources/',
    tags: ['Projects'],
    summary: "Retrieve a Project's Symbol Sources",
    description: 'List custom symbol sources configured for a project.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      'id?': type('string'),
    }),
  )
  .output(
    type(
      type(
        type(
          type(
            type(
              type({
                type: type("'http'").describe('The source type, always `http`.'),
                url: type('string').describe('The base URL of the symbol server.'),
                'username?': type('string').describe(
                  'The user name for HTTP basic authentication with the symbol server.',
                ),
                'password?': type({
                  'hidden-secret?': type('true').describe(
                    'Always `true`. Marks a stored secret whose value is hidden.',
                  ),
                }).describe('A secret that is set. Its value is never returned.'),
                id: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .describe('The ID of the source.'),
                'name?': type('string').describe('The human-readable name of the source.'),
                layout: type({
                  type: type(
                    "'native' | 'symstore' | 'symstore_index2' | 'ssqp' | 'unified' | 'debuginfod' | 'slashsymbols' | 'nnsymstore'",
                  ).describe('The directory layout, for example `native` or `symstore`.'),
                  'casing?': type("'lowercase' | 'uppercase' | 'default'").describe(
                    'The casing applied to file paths on the source.',
                  ),
                  '+': 'reject',
                }).describe('The directory layout the source uses to store debug files.'),
                'filters?': type({
                  'filetypes?': type(
                    "'pe' | 'pdb' | 'portablepdb' | 'mach_debug' | 'mach_code' | 'elf_debug' | 'elf_code' | 'wasm_debug' | 'wasm_code' | 'breakpad' | 'sourcebundle' | 'uuidmap' | 'bcsymbolmap' | 'il2cpp' | 'proguard' | 'dartsymbolmap'",
                  )
                    .array()
                    .describe(
                      'The file types requested from the source. Empty means all file types.',
                    ),
                  'path_patterns?': type('string[]').describe(
                    'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                  ),
                  'requires_checksum?': type('boolean').describe(
                    'Whether requests to the source must include a debug checksum.',
                  ),
                  '+': 'reject',
                }).describe('Restrictions on which debug files are requested from the source.'),
                'is_public?': type('boolean').describe(
                  'Whether the source is a public symbol server.',
                ),
                'has_index?': type('boolean').describe(
                  'Whether the source provides an index of its debug files to Symbolicator.',
                ),
                'platforms?': type('string[]').describe(
                  'The platforms an organization needs access to before the source is used.',
                ),
                '+': 'reject',
              }),
            ).or(
              type({
                type: type("'s3'").describe('The source type, always `s3`.'),
                bucket: type('string').describe('The name of the S3 bucket.'),
                region: type('string').describe('The AWS region of the S3 bucket.'),
                access_key: type('string').describe('The AWS access key ID.'),
                secret_key: type({
                  'hidden-secret?': type('true').describe(
                    'Always `true`. Marks a stored secret whose value is hidden.',
                  ),
                }).describe('A secret that is set. Its value is never returned.'),
                'prefix?': type('string').describe(
                  'The path prefix under which debug files are stored in the bucket or container.',
                ),
                id: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .describe('The ID of the source.'),
                'name?': type('string').describe('The human-readable name of the source.'),
                layout: type({
                  type: type(
                    "'native' | 'symstore' | 'symstore_index2' | 'ssqp' | 'unified' | 'debuginfod' | 'slashsymbols' | 'nnsymstore'",
                  ).describe('The directory layout, for example `native` or `symstore`.'),
                  'casing?': type("'lowercase' | 'uppercase' | 'default'").describe(
                    'The casing applied to file paths on the source.',
                  ),
                  '+': 'reject',
                }).describe('The directory layout the source uses to store debug files.'),
                'filters?': type({
                  'filetypes?': type(
                    "'pe' | 'pdb' | 'portablepdb' | 'mach_debug' | 'mach_code' | 'elf_debug' | 'elf_code' | 'wasm_debug' | 'wasm_code' | 'breakpad' | 'sourcebundle' | 'uuidmap' | 'bcsymbolmap' | 'il2cpp' | 'proguard' | 'dartsymbolmap'",
                  )
                    .array()
                    .describe(
                      'The file types requested from the source. Empty means all file types.',
                    ),
                  'path_patterns?': type('string[]').describe(
                    'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                  ),
                  'requires_checksum?': type('boolean').describe(
                    'Whether requests to the source must include a debug checksum.',
                  ),
                  '+': 'reject',
                }).describe('Restrictions on which debug files are requested from the source.'),
                'is_public?': type('boolean').describe(
                  'Whether the source is a public symbol server.',
                ),
                'has_index?': type('boolean').describe(
                  'Whether the source provides an index of its debug files to Symbolicator.',
                ),
                'platforms?': type('string[]').describe(
                  'The platforms an organization needs access to before the source is used.',
                ),
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              type: type("'gcs'").describe('The source type, always `gcs`.'),
              bucket: type('string').describe('The name of the Google Cloud Storage bucket.'),
              client_email: type('string').describe(
                'The email address of the service account used for authentication.',
              ),
              private_key: type({
                'hidden-secret?': type('true').describe(
                  'Always `true`. Marks a stored secret whose value is hidden.',
                ),
              }).describe('A secret that is set. Its value is never returned.'),
              'prefix?': type('string').describe(
                'The path prefix under which debug files are stored in the bucket or container.',
              ),
              id: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .describe('The ID of the source.'),
              'name?': type('string').describe('The human-readable name of the source.'),
              layout: type({
                type: type(
                  "'native' | 'symstore' | 'symstore_index2' | 'ssqp' | 'unified' | 'debuginfod' | 'slashsymbols' | 'nnsymstore'",
                ).describe('The directory layout, for example `native` or `symstore`.'),
                'casing?': type("'lowercase' | 'uppercase' | 'default'").describe(
                  'The casing applied to file paths on the source.',
                ),
                '+': 'reject',
              }).describe('The directory layout the source uses to store debug files.'),
              'filters?': type({
                'filetypes?': type(
                  "'pe' | 'pdb' | 'portablepdb' | 'mach_debug' | 'mach_code' | 'elf_debug' | 'elf_code' | 'wasm_debug' | 'wasm_code' | 'breakpad' | 'sourcebundle' | 'uuidmap' | 'bcsymbolmap' | 'il2cpp' | 'proguard' | 'dartsymbolmap'",
                )
                  .array()
                  .describe(
                    'The file types requested from the source. Empty means all file types.',
                  ),
                'path_patterns?': type('string[]').describe(
                  'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                ),
                'requires_checksum?': type('boolean').describe(
                  'Whether requests to the source must include a debug checksum.',
                ),
                '+': 'reject',
              }).describe('Restrictions on which debug files are requested from the source.'),
              'is_public?': type('boolean').describe(
                'Whether the source is a public symbol server.',
              ),
              'has_index?': type('boolean').describe(
                'Whether the source provides an index of its debug files to Symbolicator.',
              ),
              'platforms?': type('string[]').describe(
                'The platforms an organization needs access to before the source is used.',
              ),
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            type: type("'azure'").describe('The source type, always `azure`.'),
            account: type('string')
              .and(/^[a-z0-9]{3,24}$/)
              .describe('The name of the Azure storage account.'),
            container: type('string').describe('The name of the Azure blob container.'),
            tenant_id: type('string').describe('The Microsoft Entra tenant ID.'),
            client_id: type('string').describe('The Microsoft Entra application (client) ID.'),
            client_secret: type({
              'hidden-secret?': type('true').describe(
                'Always `true`. Marks a stored secret whose value is hidden.',
              ),
            }).describe('A secret that is set. Its value is never returned.'),
            'prefix?': type('string').describe(
              'The path prefix under which debug files are stored in the bucket or container.',
            ),
            id: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe('The ID of the source.'),
            'name?': type('string').describe('The human-readable name of the source.'),
            layout: type({
              type: type(
                "'native' | 'symstore' | 'symstore_index2' | 'ssqp' | 'unified' | 'debuginfod' | 'slashsymbols' | 'nnsymstore'",
              ).describe('The directory layout, for example `native` or `symstore`.'),
              'casing?': type("'lowercase' | 'uppercase' | 'default'").describe(
                'The casing applied to file paths on the source.',
              ),
              '+': 'reject',
            }).describe('The directory layout the source uses to store debug files.'),
            'filters?': type({
              'filetypes?': type(
                "'pe' | 'pdb' | 'portablepdb' | 'mach_debug' | 'mach_code' | 'elf_debug' | 'elf_code' | 'wasm_debug' | 'wasm_code' | 'breakpad' | 'sourcebundle' | 'uuidmap' | 'bcsymbolmap' | 'il2cpp' | 'proguard' | 'dartsymbolmap'",
              )
                .array()
                .describe('The file types requested from the source. Empty means all file types.'),
              'path_patterns?': type('string[]').describe(
                'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
              ),
              'requires_checksum?': type('boolean').describe(
                'Whether requests to the source must include a debug checksum.',
              ),
              '+': 'reject',
            }).describe('Restrictions on which debug files are requested from the source.'),
            'is_public?': type('boolean').describe('Whether the source is a public symbol server.'),
            'has_index?': type('boolean').describe(
              'Whether the source provides an index of its debug files to Symbolicator.',
            ),
            'platforms?': type('string[]').describe(
              'The platforms an organization needs access to before the source is used.',
            ),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          type: type("'appStoreConnect'").describe('The source type, always `appStoreConnect`.'),
          id: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe('The ID of the source.'),
          name: type('string').describe('The human-readable name of the source.'),
          appconnectIssuer: type('string')
            .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
            .describe('The issuer ID of the App Store Connect API key.'),
          appconnectKey: type('string')
            .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
            .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
            .describe('The key ID of the App Store Connect API key.'),
          appconnectPrivateKey: type('string').describe(
            'The private key of the App Store Connect API key.',
          ),
          appName: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
            .describe('The name of the app in App Store Connect.'),
          appId: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe('The ID of the app in App Store Connect.'),
          bundleId: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe('The bundle ID of the app.'),
          '+': 'reject',
        }),
      ),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSources = os
  .route({
    method: 'POST',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/symbol-sources/',
    tags: ['Projects'],
    summary: 'Add a Symbol Source to a Project',
    description: 'Add a custom symbol source to a project.',
    successStatus: 201,
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      type: type("'http' | 'gcs' | 's3' | 'azure'").describe(
        'The type of the source.\n\n* `http` - SymbolServer (HTTP)\n* `gcs` - Google Cloud Storage\n* `s3` - Amazon S3\n* `azure` - Azure Blob Storage',
      ),
      name: type('string').describe('The human-readable name of the source.'),
      'id?': type('string').describe(
        "The internal ID of the source. Must be distinct from all other source IDs and cannot start with '`sentry:`'. If this is not provided, a new UUID will be generated.",
      ),
      'layout?': type({
        type: type(
          "'native' | 'symstore' | 'symstore_index2' | 'ssqp' | 'unified' | 'debuginfod' | 'slashsymbols' | 'nnsymstore'",
        ).describe(
          "The source's layout type.\n\n* `native`\n* `symstore`\n* `symstore_index2`\n* `ssqp`\n* `unified`\n* `debuginfod`\n* `slashsymbols`\n* `nnsymstore`",
        ),
        casing: type("'lowercase' | 'uppercase' | 'default'").describe(
          "The source's casing rules.\n\n* `lowercase`\n* `uppercase`\n* `default`",
        ),
      }).describe(
        'Layout settings for the source. This is required for HTTP, GCS, and S3 sources.\n\n**`type`** ***(string)*** - The layout of the folder structure. The options are:\n- `native` - Platform-Specific (SymStore / GDB / LLVM)\n- `symstore` - Microsoft SymStore\n- `symstore_index2` - Microsoft SymStore (with index2.txt)\n- `ssqp` - Microsoft SSQP\n- `unified` - Unified Symbol Server Layout\n- `debuginfod` - debuginfod\n- `nnsymstore` - Nintendo Symbol Store\n\n**`casing`** ***(string)*** - The layout of the folder structure. The options are:\n- `default` - Default (mixed case)\n- `uppercase` - Uppercase\n- `lowercase` - Lowercase\n\n```json\n{\n    "layout": {\n        "type": "native"\n        "casing": "default"\n    }\n}\n```',
      ),
      'filters?': type({
        'filetypes?': type(
          type(
            "'pe' | 'pdb' | 'portablepdb' | 'mach_debug' | 'mach_code' | 'elf_debug' | 'elf_code' | 'wasm_debug' | 'wasm_code' | 'breakpad' | 'sourcebundle' | 'uuidmap' | 'bcsymbolmap' | 'il2cpp' | 'proguard' | 'dartsymbolmap'",
          ).describe(
            '* `pe`\n* `pdb`\n* `portablepdb`\n* `mach_debug`\n* `mach_code`\n* `elf_debug`\n* `elf_code`\n* `wasm_debug`\n* `wasm_code`\n* `breakpad`\n* `sourcebundle`\n* `uuidmap`\n* `bcsymbolmap`\n* `il2cpp`\n* `proguard`\n* `dartsymbolmap`',
          ),
        )
          .array()
          .describe('The file types enabled for the source.'),
        'path_patterns?': type('string[]').describe(
          'The debug and code file paths enabled for the source.',
        ),
        'requires_checksum?': type('boolean').describe(
          'Whether the source requires debug checksums.',
        ),
      }).describe(
        'Filter settings for the source. This is optional for all sources.\n\n**`filetypes`** ***(list)*** - A list of file types that can be found on this source. If this is left empty, all file types will be enabled. The options are:\n- `pe` - Windows executable files\n- `pdb` - Windows debug files\n- `portablepdb` - .NET portable debug files\n- `mach_code` - MacOS executable files\n- `mach_debug` - MacOS debug files\n- `elf_code` - ELF executable files\n- `elf_debug` - ELF debug files\n- `wasm_code` - WASM executable files\n- `wasm_debug` - WASM debug files\n- `breakpad` - Breakpad symbol files\n- `sourcebundle` - Source code bundles\n- `uuidmap` - Apple UUID mapping files\n- `bcsymbolmap` - Apple bitcode symbol maps\n- `il2cpp` - Unity IL2CPP mapping files\n- `proguard` - ProGuard mapping files\n\n**`path_patterns`** ***(list)*** - A list of glob patterns to check against the debug and code file paths of debug files. Only files that match one of these patterns will be requested from the source. If this is left empty, no path-based filtering takes place.\n\n**`requires_checksum`** ***(boolean)*** - Whether this source requires a debug checksum to be sent with each request. Defaults to `false`.\n\n```json\n{\n    "filters": {\n        "filetypes": ["pe", "pdb", "portablepdb"],\n        "path_patterns": ["*ffmpeg*"]\n    }\n}\n```',
      ),
      'url?': type('string').describe(
        "The source's URL. Optional for HTTP sources, invalid for all others.",
      ),
      'username?': type('string').describe(
        'The user name for accessing the source. Optional for HTTP sources, invalid for all others.',
      ),
      'password?': type('string').describe(
        'The password for accessing the source. Optional for HTTP sources, invalid for all others.',
      ),
      'bucket?': type('string').describe(
        'The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources.',
      ),
      'region?': type
        .enumerated(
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
        )
        .describe(
          "The source's [S3 region](https://docs.aws.amazon.com/general/latest/gr/s3.html). Required for S3 sources, invalid for all others.\n\n* `us-east-2` - US East (Ohio)\n* `us-east-1` - US East (N. Virginia)\n* `us-west-1` - US West (N. California)\n* `us-west-2` - US West (Oregon)\n* `ap-east-1` - Asia Pacific (Hong Kong)\n* `ap-south-1` - Asia Pacific (Mumbai)\n* `ap-northeast-2` - Asia Pacific (Seoul)\n* `ap-southeast-1` - Asia Pacific (Singapore)\n* `ap-southeast-2` - Asia Pacific (Sydney)\n* `ap-northeast-1` - Asia Pacific (Tokyo)\n* `ca-central-1` - Canada (Central)\n* `cn-north-1` - China (Beijing)\n* `cn-northwest-1` - China (Ningxia)\n* `eu-central-1` - EU (Frankfurt)\n* `eu-west-1` - EU (Ireland)\n* `eu-west-2` - EU (London)\n* `eu-west-3` - EU (Paris)\n* `eu-north-1` - EU (Stockholm)\n* `sa-east-1` - South America (São Paulo)\n* `us-gov-east-1` - AWS GovCloud (US-East)\n* `us-gov-west-1` - AWS GovCloud (US)",
        ),
      'access_key?': type('string').describe(
        'The [AWS Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
      ),
      'secret_key?': type('string').describe(
        'The [AWS Secret Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
      ),
      'prefix?': type('string').describe(
        'The GCS, Azure or [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS, Azure and S3 sources, invalid for HTTP.',
      ),
      'client_email?': type('string').describe(
        'The GCS email address for authentication. Required for GCS sources, invalid for all others.',
      ),
      'private_key?': type('string').describe(
        'The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others.',
      ),
      'account?': type('string').describe(
        'The Azure storage account name. Required for Azure sources, invalid for all others.',
      ),
      'container?': type('string').describe(
        'The Azure blob container name. Required for Azure sources, invalid for all others.',
      ),
      'tenant_id?': type('string').describe(
        'The Microsoft Entra tenant ID. Required for Azure sources, invalid for all others.',
      ),
      'client_id?': type('string').describe(
        'The Microsoft Entra application (client) ID. Required for Azure sources, invalid for all others.',
      ),
      'client_secret?': type('string').describe(
        'The Microsoft Entra client secret. Required for Azure sources, invalid for all others.',
      ),
    }),
  )
  .output(
    type(
      type(
        type(
          type(
            type({
              type: type("'http'").describe('The source type, always `http`.'),
              url: type('string').describe('The base URL of the symbol server.'),
              'username?': type('string').describe(
                'The user name for HTTP basic authentication with the symbol server.',
              ),
              'password?': type({
                'hidden-secret?': type('true').describe(
                  'Always `true`. Marks a stored secret whose value is hidden.',
                ),
              }).describe('A secret that is set. Its value is never returned.'),
              id: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .describe('The ID of the source.'),
              'name?': type('string').describe('The human-readable name of the source.'),
              layout: type({
                type: type(
                  "'native' | 'symstore' | 'symstore_index2' | 'ssqp' | 'unified' | 'debuginfod' | 'slashsymbols' | 'nnsymstore'",
                ).describe('The directory layout, for example `native` or `symstore`.'),
                'casing?': type("'lowercase' | 'uppercase' | 'default'").describe(
                  'The casing applied to file paths on the source.',
                ),
                '+': 'reject',
              }).describe('The directory layout the source uses to store debug files.'),
              'filters?': type({
                'filetypes?': type(
                  "'pe' | 'pdb' | 'portablepdb' | 'mach_debug' | 'mach_code' | 'elf_debug' | 'elf_code' | 'wasm_debug' | 'wasm_code' | 'breakpad' | 'sourcebundle' | 'uuidmap' | 'bcsymbolmap' | 'il2cpp' | 'proguard' | 'dartsymbolmap'",
                )
                  .array()
                  .describe(
                    'The file types requested from the source. Empty means all file types.',
                  ),
                'path_patterns?': type('string[]').describe(
                  'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                ),
                'requires_checksum?': type('boolean').describe(
                  'Whether requests to the source must include a debug checksum.',
                ),
                '+': 'reject',
              }).describe('Restrictions on which debug files are requested from the source.'),
              'is_public?': type('boolean').describe(
                'Whether the source is a public symbol server.',
              ),
              'has_index?': type('boolean').describe(
                'Whether the source provides an index of its debug files to Symbolicator.',
              ),
              'platforms?': type('string[]').describe(
                'The platforms an organization needs access to before the source is used.',
              ),
              '+': 'reject',
            }),
          ).or(
            type({
              type: type("'s3'").describe('The source type, always `s3`.'),
              bucket: type('string').describe('The name of the S3 bucket.'),
              region: type('string').describe('The AWS region of the S3 bucket.'),
              access_key: type('string').describe('The AWS access key ID.'),
              secret_key: type({
                'hidden-secret?': type('true').describe(
                  'Always `true`. Marks a stored secret whose value is hidden.',
                ),
              }).describe('A secret that is set. Its value is never returned.'),
              'prefix?': type('string').describe(
                'The path prefix under which debug files are stored in the bucket or container.',
              ),
              id: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .describe('The ID of the source.'),
              'name?': type('string').describe('The human-readable name of the source.'),
              layout: type({
                type: type(
                  "'native' | 'symstore' | 'symstore_index2' | 'ssqp' | 'unified' | 'debuginfod' | 'slashsymbols' | 'nnsymstore'",
                ).describe('The directory layout, for example `native` or `symstore`.'),
                'casing?': type("'lowercase' | 'uppercase' | 'default'").describe(
                  'The casing applied to file paths on the source.',
                ),
                '+': 'reject',
              }).describe('The directory layout the source uses to store debug files.'),
              'filters?': type({
                'filetypes?': type(
                  "'pe' | 'pdb' | 'portablepdb' | 'mach_debug' | 'mach_code' | 'elf_debug' | 'elf_code' | 'wasm_debug' | 'wasm_code' | 'breakpad' | 'sourcebundle' | 'uuidmap' | 'bcsymbolmap' | 'il2cpp' | 'proguard' | 'dartsymbolmap'",
                )
                  .array()
                  .describe(
                    'The file types requested from the source. Empty means all file types.',
                  ),
                'path_patterns?': type('string[]').describe(
                  'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                ),
                'requires_checksum?': type('boolean').describe(
                  'Whether requests to the source must include a debug checksum.',
                ),
                '+': 'reject',
              }).describe('Restrictions on which debug files are requested from the source.'),
              'is_public?': type('boolean').describe(
                'Whether the source is a public symbol server.',
              ),
              'has_index?': type('boolean').describe(
                'Whether the source provides an index of its debug files to Symbolicator.',
              ),
              'platforms?': type('string[]').describe(
                'The platforms an organization needs access to before the source is used.',
              ),
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            type: type("'gcs'").describe('The source type, always `gcs`.'),
            bucket: type('string').describe('The name of the Google Cloud Storage bucket.'),
            client_email: type('string').describe(
              'The email address of the service account used for authentication.',
            ),
            private_key: type({
              'hidden-secret?': type('true').describe(
                'Always `true`. Marks a stored secret whose value is hidden.',
              ),
            }).describe('A secret that is set. Its value is never returned.'),
            'prefix?': type('string').describe(
              'The path prefix under which debug files are stored in the bucket or container.',
            ),
            id: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe('The ID of the source.'),
            'name?': type('string').describe('The human-readable name of the source.'),
            layout: type({
              type: type(
                "'native' | 'symstore' | 'symstore_index2' | 'ssqp' | 'unified' | 'debuginfod' | 'slashsymbols' | 'nnsymstore'",
              ).describe('The directory layout, for example `native` or `symstore`.'),
              'casing?': type("'lowercase' | 'uppercase' | 'default'").describe(
                'The casing applied to file paths on the source.',
              ),
              '+': 'reject',
            }).describe('The directory layout the source uses to store debug files.'),
            'filters?': type({
              'filetypes?': type(
                "'pe' | 'pdb' | 'portablepdb' | 'mach_debug' | 'mach_code' | 'elf_debug' | 'elf_code' | 'wasm_debug' | 'wasm_code' | 'breakpad' | 'sourcebundle' | 'uuidmap' | 'bcsymbolmap' | 'il2cpp' | 'proguard' | 'dartsymbolmap'",
              )
                .array()
                .describe('The file types requested from the source. Empty means all file types.'),
              'path_patterns?': type('string[]').describe(
                'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
              ),
              'requires_checksum?': type('boolean').describe(
                'Whether requests to the source must include a debug checksum.',
              ),
              '+': 'reject',
            }).describe('Restrictions on which debug files are requested from the source.'),
            'is_public?': type('boolean').describe('Whether the source is a public symbol server.'),
            'has_index?': type('boolean').describe(
              'Whether the source provides an index of its debug files to Symbolicator.',
            ),
            'platforms?': type('string[]').describe(
              'The platforms an organization needs access to before the source is used.',
            ),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          type: type("'azure'").describe('The source type, always `azure`.'),
          account: type('string')
            .and(/^[a-z0-9]{3,24}$/)
            .describe('The name of the Azure storage account.'),
          container: type('string').describe('The name of the Azure blob container.'),
          tenant_id: type('string').describe('The Microsoft Entra tenant ID.'),
          client_id: type('string').describe('The Microsoft Entra application (client) ID.'),
          client_secret: type({
            'hidden-secret?': type('true').describe(
              'Always `true`. Marks a stored secret whose value is hidden.',
            ),
          }).describe('A secret that is set. Its value is never returned.'),
          'prefix?': type('string').describe(
            'The path prefix under which debug files are stored in the bucket or container.',
          ),
          id: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe('The ID of the source.'),
          'name?': type('string').describe('The human-readable name of the source.'),
          layout: type({
            type: type(
              "'native' | 'symstore' | 'symstore_index2' | 'ssqp' | 'unified' | 'debuginfod' | 'slashsymbols' | 'nnsymstore'",
            ).describe('The directory layout, for example `native` or `symstore`.'),
            'casing?': type("'lowercase' | 'uppercase' | 'default'").describe(
              'The casing applied to file paths on the source.',
            ),
            '+': 'reject',
          }).describe('The directory layout the source uses to store debug files.'),
          'filters?': type({
            'filetypes?': type(
              "'pe' | 'pdb' | 'portablepdb' | 'mach_debug' | 'mach_code' | 'elf_debug' | 'elf_code' | 'wasm_debug' | 'wasm_code' | 'breakpad' | 'sourcebundle' | 'uuidmap' | 'bcsymbolmap' | 'il2cpp' | 'proguard' | 'dartsymbolmap'",
            )
              .array()
              .describe('The file types requested from the source. Empty means all file types.'),
            'path_patterns?': type('string[]').describe(
              'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
            ),
            'requires_checksum?': type('boolean').describe(
              'Whether requests to the source must include a debug checksum.',
            ),
            '+': 'reject',
          }).describe('Restrictions on which debug files are requested from the source.'),
          'is_public?': type('boolean').describe('Whether the source is a public symbol server.'),
          'has_index?': type('boolean').describe(
            'Whether the source provides an index of its debug files to Symbolicator.',
          ),
          'platforms?': type('string[]').describe(
            'The platforms an organization needs access to before the source is used.',
          ),
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        type: type("'appStoreConnect'").describe('The source type, always `appStoreConnect`.'),
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The ID of the source.'),
        name: type('string').describe('The human-readable name of the source.'),
        appconnectIssuer: type('string')
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe('The issuer ID of the App Store Connect API key.'),
        appconnectKey: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe('The key ID of the App Store Connect API key.'),
        appconnectPrivateKey: type('string').describe(
          'The private key of the App Store Connect API key.',
        ),
        appName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe('The name of the app in App Store Connect.'),
        appId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The ID of the app in App Store Connect.'),
        bundleId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The bundle ID of the app.'),
        '+': 'reject',
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSources = os
  .route({
    method: 'PUT',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/symbol-sources/',
    tags: ['Projects'],
    summary: "Update a Project's Symbol Source",
    description: 'Update a custom symbol source in a project.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      id: type('string'),
      type: type("'http' | 'gcs' | 's3' | 'azure'").describe(
        'The type of the source.\n\n* `http` - SymbolServer (HTTP)\n* `gcs` - Google Cloud Storage\n* `s3` - Amazon S3\n* `azure` - Azure Blob Storage',
      ),
      name: type('string').describe('The human-readable name of the source.'),
      'layout?': type({
        type: type(
          "'native' | 'symstore' | 'symstore_index2' | 'ssqp' | 'unified' | 'debuginfod' | 'slashsymbols' | 'nnsymstore'",
        ).describe(
          "The source's layout type.\n\n* `native`\n* `symstore`\n* `symstore_index2`\n* `ssqp`\n* `unified`\n* `debuginfod`\n* `slashsymbols`\n* `nnsymstore`",
        ),
        casing: type("'lowercase' | 'uppercase' | 'default'").describe(
          "The source's casing rules.\n\n* `lowercase`\n* `uppercase`\n* `default`",
        ),
      }).describe(
        'Layout settings for the source. This is required for HTTP, GCS, and S3 sources.\n\n**`type`** ***(string)*** - The layout of the folder structure. The options are:\n- `native` - Platform-Specific (SymStore / GDB / LLVM)\n- `symstore` - Microsoft SymStore\n- `symstore_index2` - Microsoft SymStore (with index2.txt)\n- `ssqp` - Microsoft SSQP\n- `unified` - Unified Symbol Server Layout\n- `debuginfod` - debuginfod\n- `nnsymstore` - Nintendo Symbol Store\n\n**`casing`** ***(string)*** - The layout of the folder structure. The options are:\n- `default` - Default (mixed case)\n- `uppercase` - Uppercase\n- `lowercase` - Lowercase\n\n```json\n{\n    "layout": {\n        "type": "native"\n        "casing": "default"\n    }\n}\n```',
      ),
      'filters?': type({
        'filetypes?': type(
          type(
            "'pe' | 'pdb' | 'portablepdb' | 'mach_debug' | 'mach_code' | 'elf_debug' | 'elf_code' | 'wasm_debug' | 'wasm_code' | 'breakpad' | 'sourcebundle' | 'uuidmap' | 'bcsymbolmap' | 'il2cpp' | 'proguard' | 'dartsymbolmap'",
          ).describe(
            '* `pe`\n* `pdb`\n* `portablepdb`\n* `mach_debug`\n* `mach_code`\n* `elf_debug`\n* `elf_code`\n* `wasm_debug`\n* `wasm_code`\n* `breakpad`\n* `sourcebundle`\n* `uuidmap`\n* `bcsymbolmap`\n* `il2cpp`\n* `proguard`\n* `dartsymbolmap`',
          ),
        )
          .array()
          .describe('The file types enabled for the source.'),
        'path_patterns?': type('string[]').describe(
          'The debug and code file paths enabled for the source.',
        ),
        'requires_checksum?': type('boolean').describe(
          'Whether the source requires debug checksums.',
        ),
      }).describe(
        'Filter settings for the source. This is optional for all sources.\n\n**`filetypes`** ***(list)*** - A list of file types that can be found on this source. If this is left empty, all file types will be enabled. The options are:\n- `pe` - Windows executable files\n- `pdb` - Windows debug files\n- `portablepdb` - .NET portable debug files\n- `mach_code` - MacOS executable files\n- `mach_debug` - MacOS debug files\n- `elf_code` - ELF executable files\n- `elf_debug` - ELF debug files\n- `wasm_code` - WASM executable files\n- `wasm_debug` - WASM debug files\n- `breakpad` - Breakpad symbol files\n- `sourcebundle` - Source code bundles\n- `uuidmap` - Apple UUID mapping files\n- `bcsymbolmap` - Apple bitcode symbol maps\n- `il2cpp` - Unity IL2CPP mapping files\n- `proguard` - ProGuard mapping files\n\n**`path_patterns`** ***(list)*** - A list of glob patterns to check against the debug and code file paths of debug files. Only files that match one of these patterns will be requested from the source. If this is left empty, no path-based filtering takes place.\n\n**`requires_checksum`** ***(boolean)*** - Whether this source requires a debug checksum to be sent with each request. Defaults to `false`.\n\n```json\n{\n    "filters": {\n        "filetypes": ["pe", "pdb", "portablepdb"],\n        "path_patterns": ["*ffmpeg*"]\n    }\n}\n```',
      ),
      'url?': type('string').describe(
        "The source's URL. Optional for HTTP sources, invalid for all others.",
      ),
      'username?': type('string').describe(
        'The user name for accessing the source. Optional for HTTP sources, invalid for all others.',
      ),
      'password?': type('string').describe(
        'The password for accessing the source. Optional for HTTP sources, invalid for all others.',
      ),
      'bucket?': type('string').describe(
        'The GCS or S3 bucket where the source resides. Required for GCS and S3 source, invalid for HTTP sources.',
      ),
      'region?': type
        .enumerated(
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
        )
        .describe(
          "The source's [S3 region](https://docs.aws.amazon.com/general/latest/gr/s3.html). Required for S3 sources, invalid for all others.\n\n* `us-east-2` - US East (Ohio)\n* `us-east-1` - US East (N. Virginia)\n* `us-west-1` - US West (N. California)\n* `us-west-2` - US West (Oregon)\n* `ap-east-1` - Asia Pacific (Hong Kong)\n* `ap-south-1` - Asia Pacific (Mumbai)\n* `ap-northeast-2` - Asia Pacific (Seoul)\n* `ap-southeast-1` - Asia Pacific (Singapore)\n* `ap-southeast-2` - Asia Pacific (Sydney)\n* `ap-northeast-1` - Asia Pacific (Tokyo)\n* `ca-central-1` - Canada (Central)\n* `cn-north-1` - China (Beijing)\n* `cn-northwest-1` - China (Ningxia)\n* `eu-central-1` - EU (Frankfurt)\n* `eu-west-1` - EU (Ireland)\n* `eu-west-2` - EU (London)\n* `eu-west-3` - EU (Paris)\n* `eu-north-1` - EU (Stockholm)\n* `sa-east-1` - South America (São Paulo)\n* `us-gov-east-1` - AWS GovCloud (US-East)\n* `us-gov-west-1` - AWS GovCloud (US)",
        ),
      'access_key?': type('string').describe(
        'The [AWS Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
      ),
      'secret_key?': type('string').describe(
        'The [AWS Secret Access Key](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html#access-keys-and-secret-access-keys).Required for S3 sources, invalid for all others.',
      ),
      'prefix?': type('string').describe(
        'The GCS, Azure or [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-prefixes.html) prefix. Optional for GCS, Azure and S3 sources, invalid for HTTP.',
      ),
      'client_email?': type('string').describe(
        'The GCS email address for authentication. Required for GCS sources, invalid for all others.',
      ),
      'private_key?': type('string').describe(
        'The GCS private key. Required for GCS sources if not using impersonated tokens. Invalid for all others.',
      ),
      'account?': type('string').describe(
        'The Azure storage account name. Required for Azure sources, invalid for all others.',
      ),
      'container?': type('string').describe(
        'The Azure blob container name. Required for Azure sources, invalid for all others.',
      ),
      'tenant_id?': type('string').describe(
        'The Microsoft Entra tenant ID. Required for Azure sources, invalid for all others.',
      ),
      'client_id?': type('string').describe(
        'The Microsoft Entra application (client) ID. Required for Azure sources, invalid for all others.',
      ),
      'client_secret?': type('string').describe(
        'The Microsoft Entra client secret. Required for Azure sources, invalid for all others.',
      ),
    }),
  )
  .output(
    type(
      type(
        type(
          type(
            type({
              type: type("'http'").describe('The source type, always `http`.'),
              url: type('string').describe('The base URL of the symbol server.'),
              'username?': type('string').describe(
                'The user name for HTTP basic authentication with the symbol server.',
              ),
              'password?': type({
                'hidden-secret?': type('true').describe(
                  'Always `true`. Marks a stored secret whose value is hidden.',
                ),
              }).describe('A secret that is set. Its value is never returned.'),
              id: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .describe('The ID of the source.'),
              'name?': type('string').describe('The human-readable name of the source.'),
              layout: type({
                type: type(
                  "'native' | 'symstore' | 'symstore_index2' | 'ssqp' | 'unified' | 'debuginfod' | 'slashsymbols' | 'nnsymstore'",
                ).describe('The directory layout, for example `native` or `symstore`.'),
                'casing?': type("'lowercase' | 'uppercase' | 'default'").describe(
                  'The casing applied to file paths on the source.',
                ),
                '+': 'reject',
              }).describe('The directory layout the source uses to store debug files.'),
              'filters?': type({
                'filetypes?': type(
                  "'pe' | 'pdb' | 'portablepdb' | 'mach_debug' | 'mach_code' | 'elf_debug' | 'elf_code' | 'wasm_debug' | 'wasm_code' | 'breakpad' | 'sourcebundle' | 'uuidmap' | 'bcsymbolmap' | 'il2cpp' | 'proguard' | 'dartsymbolmap'",
                )
                  .array()
                  .describe(
                    'The file types requested from the source. Empty means all file types.',
                  ),
                'path_patterns?': type('string[]').describe(
                  'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                ),
                'requires_checksum?': type('boolean').describe(
                  'Whether requests to the source must include a debug checksum.',
                ),
                '+': 'reject',
              }).describe('Restrictions on which debug files are requested from the source.'),
              'is_public?': type('boolean').describe(
                'Whether the source is a public symbol server.',
              ),
              'has_index?': type('boolean').describe(
                'Whether the source provides an index of its debug files to Symbolicator.',
              ),
              'platforms?': type('string[]').describe(
                'The platforms an organization needs access to before the source is used.',
              ),
              '+': 'reject',
            }),
          ).or(
            type({
              type: type("'s3'").describe('The source type, always `s3`.'),
              bucket: type('string').describe('The name of the S3 bucket.'),
              region: type('string').describe('The AWS region of the S3 bucket.'),
              access_key: type('string').describe('The AWS access key ID.'),
              secret_key: type({
                'hidden-secret?': type('true').describe(
                  'Always `true`. Marks a stored secret whose value is hidden.',
                ),
              }).describe('A secret that is set. Its value is never returned.'),
              'prefix?': type('string').describe(
                'The path prefix under which debug files are stored in the bucket or container.',
              ),
              id: type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .describe('The ID of the source.'),
              'name?': type('string').describe('The human-readable name of the source.'),
              layout: type({
                type: type(
                  "'native' | 'symstore' | 'symstore_index2' | 'ssqp' | 'unified' | 'debuginfod' | 'slashsymbols' | 'nnsymstore'",
                ).describe('The directory layout, for example `native` or `symstore`.'),
                'casing?': type("'lowercase' | 'uppercase' | 'default'").describe(
                  'The casing applied to file paths on the source.',
                ),
                '+': 'reject',
              }).describe('The directory layout the source uses to store debug files.'),
              'filters?': type({
                'filetypes?': type(
                  "'pe' | 'pdb' | 'portablepdb' | 'mach_debug' | 'mach_code' | 'elf_debug' | 'elf_code' | 'wasm_debug' | 'wasm_code' | 'breakpad' | 'sourcebundle' | 'uuidmap' | 'bcsymbolmap' | 'il2cpp' | 'proguard' | 'dartsymbolmap'",
                )
                  .array()
                  .describe(
                    'The file types requested from the source. Empty means all file types.',
                  ),
                'path_patterns?': type('string[]').describe(
                  'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
                ),
                'requires_checksum?': type('boolean').describe(
                  'Whether requests to the source must include a debug checksum.',
                ),
                '+': 'reject',
              }).describe('Restrictions on which debug files are requested from the source.'),
              'is_public?': type('boolean').describe(
                'Whether the source is a public symbol server.',
              ),
              'has_index?': type('boolean').describe(
                'Whether the source provides an index of its debug files to Symbolicator.',
              ),
              'platforms?': type('string[]').describe(
                'The platforms an organization needs access to before the source is used.',
              ),
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            type: type("'gcs'").describe('The source type, always `gcs`.'),
            bucket: type('string').describe('The name of the Google Cloud Storage bucket.'),
            client_email: type('string').describe(
              'The email address of the service account used for authentication.',
            ),
            private_key: type({
              'hidden-secret?': type('true').describe(
                'Always `true`. Marks a stored secret whose value is hidden.',
              ),
            }).describe('A secret that is set. Its value is never returned.'),
            'prefix?': type('string').describe(
              'The path prefix under which debug files are stored in the bucket or container.',
            ),
            id: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .describe('The ID of the source.'),
            'name?': type('string').describe('The human-readable name of the source.'),
            layout: type({
              type: type(
                "'native' | 'symstore' | 'symstore_index2' | 'ssqp' | 'unified' | 'debuginfod' | 'slashsymbols' | 'nnsymstore'",
              ).describe('The directory layout, for example `native` or `symstore`.'),
              'casing?': type("'lowercase' | 'uppercase' | 'default'").describe(
                'The casing applied to file paths on the source.',
              ),
              '+': 'reject',
            }).describe('The directory layout the source uses to store debug files.'),
            'filters?': type({
              'filetypes?': type(
                "'pe' | 'pdb' | 'portablepdb' | 'mach_debug' | 'mach_code' | 'elf_debug' | 'elf_code' | 'wasm_debug' | 'wasm_code' | 'breakpad' | 'sourcebundle' | 'uuidmap' | 'bcsymbolmap' | 'il2cpp' | 'proguard' | 'dartsymbolmap'",
              )
                .array()
                .describe('The file types requested from the source. Empty means all file types.'),
              'path_patterns?': type('string[]').describe(
                'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
              ),
              'requires_checksum?': type('boolean').describe(
                'Whether requests to the source must include a debug checksum.',
              ),
              '+': 'reject',
            }).describe('Restrictions on which debug files are requested from the source.'),
            'is_public?': type('boolean').describe('Whether the source is a public symbol server.'),
            'has_index?': type('boolean').describe(
              'Whether the source provides an index of its debug files to Symbolicator.',
            ),
            'platforms?': type('string[]').describe(
              'The platforms an organization needs access to before the source is used.',
            ),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          type: type("'azure'").describe('The source type, always `azure`.'),
          account: type('string')
            .and(/^[a-z0-9]{3,24}$/)
            .describe('The name of the Azure storage account.'),
          container: type('string').describe('The name of the Azure blob container.'),
          tenant_id: type('string').describe('The Microsoft Entra tenant ID.'),
          client_id: type('string').describe('The Microsoft Entra application (client) ID.'),
          client_secret: type({
            'hidden-secret?': type('true').describe(
              'Always `true`. Marks a stored secret whose value is hidden.',
            ),
          }).describe('A secret that is set. Its value is never returned.'),
          'prefix?': type('string').describe(
            'The path prefix under which debug files are stored in the bucket or container.',
          ),
          id: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .describe('The ID of the source.'),
          'name?': type('string').describe('The human-readable name of the source.'),
          layout: type({
            type: type(
              "'native' | 'symstore' | 'symstore_index2' | 'ssqp' | 'unified' | 'debuginfod' | 'slashsymbols' | 'nnsymstore'",
            ).describe('The directory layout, for example `native` or `symstore`.'),
            'casing?': type("'lowercase' | 'uppercase' | 'default'").describe(
              'The casing applied to file paths on the source.',
            ),
            '+': 'reject',
          }).describe('The directory layout the source uses to store debug files.'),
          'filters?': type({
            'filetypes?': type(
              "'pe' | 'pdb' | 'portablepdb' | 'mach_debug' | 'mach_code' | 'elf_debug' | 'elf_code' | 'wasm_debug' | 'wasm_code' | 'breakpad' | 'sourcebundle' | 'uuidmap' | 'bcsymbolmap' | 'il2cpp' | 'proguard' | 'dartsymbolmap'",
            )
              .array()
              .describe('The file types requested from the source. Empty means all file types.'),
            'path_patterns?': type('string[]').describe(
              'Glob patterns matched against debug and code file paths. Only matching files are requested. Empty means no path filtering.',
            ),
            'requires_checksum?': type('boolean').describe(
              'Whether requests to the source must include a debug checksum.',
            ),
            '+': 'reject',
          }).describe('Restrictions on which debug files are requested from the source.'),
          'is_public?': type('boolean').describe('Whether the source is a public symbol server.'),
          'has_index?': type('boolean').describe(
            'Whether the source provides an index of its debug files to Symbolicator.',
          ),
          'platforms?': type('string[]').describe(
            'The platforms an organization needs access to before the source is used.',
          ),
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        type: type("'appStoreConnect'").describe('The source type, always `appStoreConnect`.'),
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The ID of the source.'),
        name: type('string').describe('The human-readable name of the source.'),
        appconnectIssuer: type('string')
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe('The issuer ID of the App Store Connect API key.'),
        appconnectKey: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
          .describe('The key ID of the App Store Connect API key.'),
        appconnectPrivateKey: type('string').describe(
          'The private key of the App Store Connect API key.',
        ),
        appName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe('The name of the app in App Store Connect.'),
        appId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The ID of the app in App Store Connect.'),
        bundleId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The bundle ID of the app.'),
        '+': 'reject',
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsOrganizationIdOrSlugProjectIdOrSlugSymbolSources = os
  .route({
    method: 'DELETE',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/symbol-sources/',
    tags: ['Projects'],
    summary: 'Delete a Symbol Source from a Project',
    description: 'Delete a custom symbol source from a project.',
    successStatus: 204,
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      id: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugTeams = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/teams/',
    tags: ['Teams'],
    summary: "List a Project's Teams",
    description: 'Return a list of teams that have access to this project.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(
    type(
      type({
        id: type('string')
          .and(/^[0-9]+$/)
          .describe('Team ID'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .describe('Team slug, unique within the organization'),
        name: type('string').describe('Display name of the team'),
        dateCreated: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('When the team was created (ISO 8601)'),
        isMember: type('boolean').describe('Whether the requesting user is a member of the team'),
        teamRole: type('string | null').describe("The requesting user's role in the team"),
        flags: type({ '[string]': 'boolean' }).describe(
          'Team flags. idp:provisioned is true when the team is managed by an identity provider through SCIM',
        ),
        access: type('string[]').describe(
          'Scopes the requesting user has on the team through their team role. Empty if the user has no access',
        ),
        hasAccess: type('boolean').describe(
          'Whether the requesting user can access the team, as a member, through open membership or through an organization role with access to all teams',
        ),
        isPending: type('boolean').describe(
          'Whether the requesting user has a pending request to join the team',
        ),
        memberCount: type('number.integer').describe('Number of members in the team'),
        avatar: type({
          'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe('Avatar type'),
          'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
            .or('null')
            .describe('ID of the uploaded avatar image, or null'),
          'avatarUrl?': type('string | null').describe(
            'URL of the avatar image, or null if none is set',
          ),
        }).describe('Team avatar'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlug = os
  .route({
    method: 'POST',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/teams/{team_id_or_slug}/',
    tags: ['Projects'],
    summary: 'Add a Team to a Project',
    description: 'Give a team access to a project.',
    successStatus: 201,
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      team_id_or_slug: type('string'),
    }),
  )
  .output(
    type({
      'stats?': type('number.integer[][]')
        .or(type({ '[string]': 'number.integer' }))
        .describe(
          'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
        ),
      'transactionStats?': type('number.integer[][]').describe(
        'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
      ),
      'sessionStats?': type({
        currentCrashFreeRate: type('number | null').describe(
          "Crash-free rate in the current period, as a percentage. Null when there's no session data",
        ),
        previousCrashFreeRate: type('number | null').describe(
          "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
        ),
        hasHealthData: type('boolean').describe(
          'Whether the project has release health (session) data',
        ),
      }).describe(
        'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
      ),
      id: type('string')
        .and(/^[0-9]+$/)
        .describe('ID of the project'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .describe('Slug of the project'),
      name: type('string').describe('Name of the project'),
      platform: type('string | null').describe('Platform of the project'),
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the project was created (ISO 8601)'),
      isBookmarked: type('boolean').describe('Whether the requesting user bookmarked the project'),
      isMember: type('boolean').describe(
        'Whether the requesting user is a member of a team with access to the project',
      ),
      features: type('string[]').describe('Features enabled for the project'),
      firstEvent: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the project received its first event (ISO 8601)'),
      firstTransactionEvent: type('boolean').describe('Whether the project has sent transactions'),
      access: type('string[]').describe(
        'Scopes the requesting user has on the project through team membership and organization role',
      ),
      hasAccess: type('boolean').describe('Whether the requesting user has access to the project'),
      hasFeedbacks: type('boolean').describe('Whether the project has sent user feedback'),
      hasFlags: type('boolean').describe('Whether the project has sent feature flags'),
      hasMinifiedStackTrace: type('boolean').describe(
        'Whether the project has sent an event with a minified stack trace',
      ),
      hasMonitors: type('boolean').describe('Whether the project has cron monitors'),
      hasNewFeedbacks: type('boolean').describe(
        'Whether the project has sent user feedback from the user feedback widget',
      ),
      hasProfiles: type('boolean').describe('Whether the project has sent profiles'),
      hasReplays: type('boolean').describe('Whether the project has sent replays'),
      hasSessions: type('boolean').describe('Whether the project has sent sessions'),
      hasInsightsHttp: type('boolean').describe(
        'Whether the project has sent HTTP request spans used by Insights',
      ),
      hasInsightsDb: type('boolean').describe(
        'Whether the project has sent database spans used by Insights',
      ),
      hasInsightsAssets: type('boolean').describe(
        'Whether the project has sent asset spans used by Insights',
      ),
      hasInsightsAppStart: type('boolean').describe(
        'Whether the project has sent app start spans used by Insights',
      ),
      hasInsightsScreenLoad: type('boolean').describe(
        'Whether the project has sent screen load spans used by Insights',
      ),
      hasInsightsVitals: type('boolean').describe(
        'Whether the project has sent web vitals spans used by Insights',
      ),
      hasInsightsCaches: type('boolean').describe(
        'Whether the project has sent cache spans used by Insights',
      ),
      hasInsightsQueues: type('boolean').describe(
        'Whether the project has sent queue spans used by Insights',
      ),
      hasInsightsAgentMonitoring: type('boolean').describe(
        'Whether the project has sent AI agent spans used by Insights',
      ),
      hasInsightsMCP: type('boolean').describe(
        'Whether the project has sent MCP spans used by Insights',
      ),
      hasLogs: type('boolean').describe(
        'Whether the project has sent logs. Always true outside sentry.io',
      ),
      hasTraceMetrics: type('boolean').describe(
        'Whether the project has sent trace metrics. Always true outside sentry.io',
      ),
      isInternal: type('boolean').describe(
        "Whether this is the Sentry install's own internal project",
      ),
      isPublic: type('boolean').describe('Whether the project is public'),
      avatar: type({
        'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe('Avatar type'),
        'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
          .or('null')
          .describe('ID of the uploaded avatar image, or null'),
        'avatarUrl?': type('string | null').describe(
          'URL of the avatar image, or null if none is set',
        ),
      }).describe('Avatar of the project. Always a letter avatar'),
      color: type('string').describe(
        'Hex color code for the project, derived from its slug unless set explicitly',
      ),
      status: type('string').describe('Status of the project: active, deleted, or unknown'),
      'team?': type({
        id: type('string')
          .and(/^[0-9]+$/)
          .describe('ID of the team'),
        name: type('string').describe('Name of the team'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .describe('Slug of the team'),
      }).describe('First team with access to the project; use teams instead'),
      teams: type(
        type({
          id: type('string')
            .and(/^[0-9]+$/)
            .describe('ID of the team'),
          name: type('string').describe('Name of the team'),
          slug: type('string')
            .and(/^[-a-zA-Z0-9_]+$/)
            .describe('Slug of the team'),
        }),
      )
        .array()
        .describe('Teams with access to the project'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsOrganizationIdOrSlugProjectIdOrSlugTeamsTeamIdOrSlug = os
  .route({
    method: 'DELETE',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/teams/{team_id_or_slug}/',
    tags: ['Projects'],
    summary: 'Delete a Team from a Project',
    description:
      "Revoke a team's access to a project.\n\nNote that Team Admins can only revoke access to teams they are admins of.",
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      team_id_or_slug: type('string'),
    }),
  )
  .output(
    type({
      'stats?': type('number.integer[][]')
        .or(type({ '[string]': 'number.integer' }))
        .describe(
          'Counts of non-transaction events per interval over the requested stats period, as [timestamp, count] pairs. Only included when a stats period is requested',
        ),
      'transactionStats?': type('number.integer[][]').describe(
        'Counts of transactions per interval over the requested stats period, as [timestamp, count] pairs. Only included when transaction stats are requested',
      ),
      'sessionStats?': type({
        currentCrashFreeRate: type('number | null').describe(
          "Crash-free rate in the current period, as a percentage. Null when there's no session data",
        ),
        previousCrashFreeRate: type('number | null').describe(
          "Crash-free rate in the previous period, as a percentage. Null when there's no session data",
        ),
        hasHealthData: type('boolean').describe(
          'Whether the project has release health (session) data',
        ),
      }).describe(
        'Crash-free session rates for the current and previous stats period. Only included when session stats are requested',
      ),
      id: type('string')
        .and(/^[0-9]+$/)
        .describe('ID of the project'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .describe('Slug of the project'),
      name: type('string').describe('Name of the project'),
      platform: type('string | null').describe('Platform of the project'),
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the project was created (ISO 8601)'),
      isBookmarked: type('boolean').describe('Whether the requesting user bookmarked the project'),
      isMember: type('boolean').describe(
        'Whether the requesting user is a member of a team with access to the project',
      ),
      features: type('string[]').describe('Features enabled for the project'),
      firstEvent: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('When the project received its first event (ISO 8601)'),
      firstTransactionEvent: type('boolean').describe('Whether the project has sent transactions'),
      access: type('string[]').describe(
        'Scopes the requesting user has on the project through team membership and organization role',
      ),
      hasAccess: type('boolean').describe('Whether the requesting user has access to the project'),
      hasFeedbacks: type('boolean').describe('Whether the project has sent user feedback'),
      hasFlags: type('boolean').describe('Whether the project has sent feature flags'),
      hasMinifiedStackTrace: type('boolean').describe(
        'Whether the project has sent an event with a minified stack trace',
      ),
      hasMonitors: type('boolean').describe('Whether the project has cron monitors'),
      hasNewFeedbacks: type('boolean').describe(
        'Whether the project has sent user feedback from the user feedback widget',
      ),
      hasProfiles: type('boolean').describe('Whether the project has sent profiles'),
      hasReplays: type('boolean').describe('Whether the project has sent replays'),
      hasSessions: type('boolean').describe('Whether the project has sent sessions'),
      hasInsightsHttp: type('boolean').describe(
        'Whether the project has sent HTTP request spans used by Insights',
      ),
      hasInsightsDb: type('boolean').describe(
        'Whether the project has sent database spans used by Insights',
      ),
      hasInsightsAssets: type('boolean').describe(
        'Whether the project has sent asset spans used by Insights',
      ),
      hasInsightsAppStart: type('boolean').describe(
        'Whether the project has sent app start spans used by Insights',
      ),
      hasInsightsScreenLoad: type('boolean').describe(
        'Whether the project has sent screen load spans used by Insights',
      ),
      hasInsightsVitals: type('boolean').describe(
        'Whether the project has sent web vitals spans used by Insights',
      ),
      hasInsightsCaches: type('boolean').describe(
        'Whether the project has sent cache spans used by Insights',
      ),
      hasInsightsQueues: type('boolean').describe(
        'Whether the project has sent queue spans used by Insights',
      ),
      hasInsightsAgentMonitoring: type('boolean').describe(
        'Whether the project has sent AI agent spans used by Insights',
      ),
      hasInsightsMCP: type('boolean').describe(
        'Whether the project has sent MCP spans used by Insights',
      ),
      hasLogs: type('boolean').describe(
        'Whether the project has sent logs. Always true outside sentry.io',
      ),
      hasTraceMetrics: type('boolean').describe(
        'Whether the project has sent trace metrics. Always true outside sentry.io',
      ),
      isInternal: type('boolean').describe(
        "Whether this is the Sentry install's own internal project",
      ),
      isPublic: type('boolean').describe('Whether the project is public'),
      avatar: type({
        'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe('Avatar type'),
        'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
          .or('null')
          .describe('ID of the uploaded avatar image, or null'),
        'avatarUrl?': type('string | null').describe(
          'URL of the avatar image, or null if none is set',
        ),
      }).describe('Avatar of the project. Always a letter avatar'),
      color: type('string').describe(
        'Hex color code for the project, derived from its slug unless set explicitly',
      ),
      status: type('string').describe('Status of the project: active, deleted, or unknown'),
      'team?': type({
        id: type('string')
          .and(/^[0-9]+$/)
          .describe('ID of the team'),
        name: type('string').describe('Name of the team'),
        slug: type('string')
          .and(/^[-a-zA-Z0-9_]+$/)
          .describe('Slug of the team'),
      }).describe('First team with access to the project; use teams instead'),
      teams: type(
        type({
          id: type('string')
            .and(/^[0-9]+$/)
            .describe('ID of the team'),
          name: type('string').describe('Name of the team'),
          slug: type('string')
            .and(/^[-a-zA-Z0-9_]+$/)
            .describe('Slug of the team'),
        }),
      )
        .array()
        .describe('Teams with access to the project'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugTraceItemsItemId = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/trace-items/{item_id}/',
    tags: ['Explore'],
    summary: 'Retrieve a Trace Item',
    description:
      '**Experimental:** This API is under active development and may change.\n\nRetrieve a span, log or other trace item of a project, with all of its attributes.\n\nPass the `meta.routingHint` of the events response that listed the item as\n`routing_hint`, unchanged. An invalid hint returns 400.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      item_id: type('string'),
      trace_id: type('string'),
      item_type: type(
        "'attachments' | 'logs' | 'occurrences' | 'preprod' | 'processing_errors' | 'profile_functions' | 'spans' | 'tracemetrics' | 'uptime_results'",
      ),
      'routing_hint?': type('string'),
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'statsPeriod?': type('string'),
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(
    type({
      itemId: type('string').describe(
        'The ID of the item. For a span, this is the 16-character span ID',
      ),
      timestamp: type('string').describe(
        'When the item happened, as an RFC 3339 UTC timestamp ending in `Z`',
      ),
      attributes: type(
        type({
          name: type('string').describe(
            'The public name of the attribute, such as `severity`. A custom number or boolean attribute is named `tags[<name>,number]` or `tags[<name>,boolean]`',
          ),
          'rawName?': type('string').describe('The name the attribute is stored under'),
          type: type("'str' | 'int' | 'float' | 'bool' | 'array'").describe(
            'The type of the attribute value: `str`, `int`, `float`, `bool` or `array`',
          ),
          value: type(type(type('number').or('boolean')).or('string'))
            .or(type('number | boolean | string').array())
            .describe(
              'The attribute value. An `int` value is a string, so 64-bit integers keep their precision. An `array` value is a list of values of one type',
            ),
        }),
      )
        .array()
        .describe('The attributes of the item, sorted by type and then by name'),
      meta: type({
        '[string]': type('unknown | null | unknown[] | string | number | boolean').describe(
          'Any JSON value',
        ),
      }).describe(
        'Processing metadata, keyed by attribute name, for attributes that were changed during ingestion, such as a value that was trimmed for length',
      ),
      links: type(
        type(
          type({
            itemId: type('string').describe('The ID of the linked span'),
            traceId: type('string').describe('The ID of the trace the linked span belongs to'),
            'sampled?': type('boolean').describe('Whether the linked span was sampled'),
            'attributes?': type(
              type({
                name: type('string').describe(
                  'The name of the link attribute, such as `sentry.link.type`',
                ),
                value: type('string | number.integer | number | boolean').describe(
                  'The link attribute value',
                ),
                type: type("'str' | 'int' | 'float' | 'bool'").describe(
                  'The type of the link attribute value',
                ),
              }),
            )
              .array()
              .describe(
                "The attributes of the link. Attributes with values that aren't a string, number or boolean are left out",
              ),
          }),
        ).array(),
      )
        .or('null')
        .describe('The span links of the item, or null if it has none'),
      'event?': type({
        'contexts?': type('unknown | null | unknown[] | string | number | boolean').describe(
          'The contexts of the event the item came from',
        ),
        'extra?': type('unknown | null | unknown[] | string | number | boolean').describe(
          'The extra data of the event the item came from',
        ),
        'breadcrumbs?': type('unknown | null | unknown[] | string | number | boolean').describe(
          'The breadcrumbs of the event the item came from. Breadcrumb timestamps are ISO 8601 strings',
        ),
      }).describe(
        'Fields of the event the item came from that are stored with it. Only present when at least one of them is',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedback = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/user-feedback/',
    tags: ['Projects'],
    description:
      'Return a list of user feedback items within this project.\n\n*This list does not include submissions from the [User Feedback Widget](https://docs.sentry.io/product/user-feedback/#user-feedback-widget). This is because it is based on an older format called User Reports - read more [here](https://develop.sentry.dev/application/feedback-architecture/#user-reports). To return a list of user feedback items from the widget, please use the [issue API](https://docs.sentry.io/api/events/list-a-projects-issues/) with the filter `issue.category:feedback`.*',
    successDescription: 'Success',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(
    type(
      type({
        id: type('string').describe('ID of the feedback'),
        eventID: type('string').describe('ID of the event the feedback is attached to'),
        name: type('string | null').describe(
          "Name of the user who submitted the feedback. Falls back to the feedback's email address, then to the event user's name",
        ),
        email: type('string | null').describe(
          "Email address of the user who submitted the feedback. Falls back to the event user's email address",
        ),
        comments: type('string').describe('Comments the user submitted'),
        dateCreated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('When the feedback was submitted (ISO 8601)'),
        user: type(
          type({
            id: type('string').describe('ID of the user, as sent with the event'),
            username: type('string | null').describe('Username sent with the event'),
            email: type('string | null').describe('Email address sent with the event'),
            name: type('string | null').describe(
              'Display name of the user: the name, email address or username sent with the event, whichever is set first',
            ),
            ipAddress: type('string | null').describe('IP address sent with the event'),
            avatarUrl: type('string | null').describe("Gravatar URL for the user's email address"),
          }),
        )
          .or('null')
          .describe(
            "User recorded on the feedback's event. Null when the event isn't found or has no user",
          ),
        event: type({
          id: type('string').describe('ID of the event the feedback is attached to'),
          eventID: type('string').describe('ID of the event the feedback is attached to'),
        }).describe('Event the feedback is attached to'),
        issue: type(
          type({
            'isUnhandled?': type('boolean').describe('Whether the issue includes unhandled events'),
            'count?': type('string').describe('Total number of events in the issue'),
            'userCount?': type('number.integer').describe('Number of users affected by the issue'),
            'firstSeen?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('When the issue was first seen (ISO 8601)'),
            'lastSeen?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('When the issue was last seen (ISO 8601)'),
            'derivedData?': type({
              blocker: type('string').describe(
                'Action that blocks progress on the issue: none, approve_root_cause, approve_plan, approve_code_changes or merge_pr',
              ),
              progress: type('string').describe(
                'How far the issue is toward resolution: identified, assigned, diagnosed, fix_proposed or fix_applied',
              ),
              status: type('string').describe(
                'Status of the issue from its action log: open or closed',
              ),
              viewCount: type('number.integer').describe('Number of times the issue was viewed'),
              hasOpenFixPr: type('boolean').describe(
                'Whether an open pull request is linked to the issue',
              ),
              isAssigned: type('boolean').describe('Whether the issue has an assignee'),
              hasRootCause: type('boolean').describe(
                'Whether a root cause was found for the issue',
              ),
              lastCompletedAutofixStep: type('string').describe(
                'Furthest Autofix step completed: none, root_cause, solution, code_changes, pr_created or pr_iteration',
              ),
              lastProgressedAt: type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe("When the issue's progress last advanced (ISO 8601)"),
              'impact?': type(
                type({
                  score: type('number | null').describe(
                    "Estimated per-occurrence impact on the end user's capability from 0 to 100",
                  ),
                  level: type(
                    "'super_low' | 'low' | 'moderate' | 'high' | 'super_high' | null",
                  ).describe('Impact level derived from the assessment score'),
                  description: type('string').describe(
                    'Human-readable description of the capability affected by the issue',
                  ),
                  citations: type(
                    type({
                      reference: type('string').describe(
                        'Stable identifier for the evidence supporting this claim',
                      ),
                      claim: type('string').describe(
                        'Concise explanation of what the cited evidence establishes',
                      ),
                      source: type('string').describe(
                        'The category of evidence cited, such as an event, trace, replay, or log',
                      ),
                    }),
                  )
                    .array()
                    .describe('Evidence-backed claims supporting the impact assessment'),
                  sourceEventId: type('string').describe(
                    'ID of the issue event used to generate the impact assessment',
                  ),
                }),
              )
                .or('null')
                .describe("The issue's impact assessment, or null when no assessment is available"),
            }).describe(
              'Additional data derived for the issue. Only included when requested with expand',
            ),
            id: type('string')
              .and(/^[0-9]+$/)
              .describe('ID of the issue'),
            shareId: type('string | null').describe(
              "ID used in the issue's public share URL. Null when the issue isn't shared",
            ),
            shortId: type('string | null').describe('Short ID of the issue, such as PROJECT-1A'),
            title: type('string').describe('Title of the issue'),
            culprit: type('string | null').describe('Function or module where the issue occurs'),
            permalink: type('string.url').describe('URL of the issue in Sentry'),
            logger: type('string | null').describe("Logger of the issue's events"),
            level: type(
              "'sample' | 'debug' | 'info' | 'warning' | 'error' | 'fatal' | 'unknown'",
            ).describe('Severity level of the issue'),
            status: type(
              "'resolved' | 'ignored' | 'pending_deletion' | 'pending_merge' | 'reprocessing' | 'unresolved'",
            ).describe('Issue status'),
            statusDetails: type({
              'ignoreCount?': type('number.integer | null').describe(
                'Number of additional events after which the issue stops being ignored',
              ),
              'ignoreUntil?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              )
                .or('null')
                .describe('When the issue stops being ignored (ISO 8601)'),
              'ignoreUserCount?': type('number.integer | null').describe(
                'Number of additional affected users after which the issue stops being ignored',
              ),
              'ignoreUserWindow?': type('number.integer | null').describe(
                'Time window in minutes for ignoreUserCount',
              ),
              'ignoreWindow?': type('number.integer | null').describe(
                'Time window in minutes for ignoreCount',
              ),
              'actor?': type(
                type({
                  'identities?': type(
                    type({
                      id: type('string').describe('SSO identity ID'),
                      name: type('string').describe("User's identifier at the auth provider"),
                      organization: type({
                        slug: type('string').describe('Organization slug'),
                        name: type('string').describe('Organization name'),
                      }).describe('Organization the auth provider belongs to'),
                      provider: type({
                        id: type('string').describe('Auth provider key, such as google or saml2'),
                        name: type('string').describe('Display name of the auth provider'),
                      }).describe('Auth provider of the identity'),
                      dateVerified: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'When the identity was last verified by signing in through the auth provider',
                      ),
                      dateSynced: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('When the identity was last synced from the auth provider'),
                    }),
                  )
                    .array()
                    .describe(
                      'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                    ),
                  'avatar?': type({
                    'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe(
                      'Avatar type',
                    ),
                    'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
                      .or('null')
                      .describe('ID of the uploaded avatar image, or null'),
                    'avatarUrl?': type('string | null').describe(
                      'URL of the avatar image, or null if none is set',
                    ),
                  }).describe('User avatar'),
                  'authenticators?': type(
                    type({
                      id: type('string').describe('Authenticator ID'),
                      type: type('string').describe(
                        'Authenticator type, such as totp, sms, u2f or recovery',
                      ),
                      name: type('string').describe('Display name of the authenticator type'),
                      dateCreated: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('When the authenticator was added'),
                      dateUsed: type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      )
                        .or('null')
                        .describe('When the authenticator was last used, or null'),
                    }),
                  )
                    .array()
                    .describe(
                      'Two-factor authenticators of the user, without backup methods such as recovery codes',
                    ),
                  'canReset2fa?': type('boolean').describe(
                    "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                  ),
                  id: type('string')
                    .and(/^[0-9]+$/)
                    .describe('User ID'),
                  name: type('string').describe(
                    "Display name: the user's name, or their email or username if no name is set",
                  ),
                  username: type('string').describe('Username'),
                  email: type('string').describe('Primary email address'),
                  avatarUrl: type('string').describe('Gravatar URL for the primary email address'),
                  isActive: type('boolean').describe('Whether the account is active'),
                  isSuspended: type('boolean').describe(
                    "Whether the account is suspended. Suspended users can't sign in",
                  ),
                  hasPasswordAuth: type('boolean').describe('Whether the user has a password set'),
                  isManaged: type('boolean').describe(
                    'Whether the account is managed, which stops the user from changing their username, password and similar details',
                  ),
                  dateJoined: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('When the account was created'),
                  lastLogin: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  )
                    .or('null')
                    .describe('When the user last signed in, or null'),
                  has2fa: type('boolean').describe(
                    'Whether the user has two-factor authentication enabled',
                  ),
                  lastActive: type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  )
                    .or('null')
                    .describe('When the user was last active, or null'),
                  isSuperuser: type('boolean').describe('Whether the user is a superuser'),
                  isStaff: type('boolean').describe('Whether the user has staff status'),
                  experiments: type({ '[string]': 'string' }).describe(
                    'Deprecated. Always an empty object',
                  ),
                  emails: type(
                    type({
                      id: type('string').describe('Email ID'),
                      email: type('string').describe('Email address'),
                      is_verified: type('boolean').describe(
                        'Whether the email address is verified',
                      ),
                    }),
                  )
                    .array()
                    .describe(
                      'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                    ),
                }),
              )
                .or('null')
                .describe('User who ignored or resolved the issue'),
              'inNextRelease?': type('boolean').describe(
                'Whether the issue is resolved in the next release',
              ),
              'inRelease?': type('string').describe(
                'Version of the release the issue is resolved in',
              ),
              'inCommit?': type('string').describe('Commit the issue is resolved in'),
              'pendingEvents?': type('number.integer').describe(
                'Number of events still waiting to be reprocessed',
              ),
              'info?': type(
                type({
                  dateCreated: type('string').describe('When reprocessing started (ISO 8601)'),
                  syncCount: type('number.integer').describe(
                    'Number of events in the issue when reprocessing started',
                  ),
                  totalEvents: type('number.integer').describe(
                    'Number of events to reprocess, at most the requested maximum',
                  ),
                }),
              )
                .or('null')
                .describe('Reprocessing progress details'),
            }).describe(
              "Details of the issue's status, such as when an ignore expires or which release resolves it",
            ),
            substatus: type(
              "'archived_until_escalating' | 'archived_until_condition_met' | 'archived_forever' | 'escalating' | 'ongoing' | 'regressed' | 'new' | null",
            ).describe('Substatus of the issue, such as ongoing, regressed or escalating'),
            isPublic: type('boolean').describe('Whether the issue is shared publicly'),
            platform: type('string | null').describe("Platform of the issue's events"),
            priority: type("'low' | 'medium' | 'high' | null").describe(
              'Priority of the issue: high, medium or low',
            ),
            priorityLockedAt: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe(
                'When the priority was last set manually, which stops automatic priority updates (ISO 8601)',
              ),
            seerFixabilityScore: type('number | null').describe(
              "Seer's score for how likely the issue is to be fixable",
            ),
            seerAutofixLastTriggered: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('When Seer Autofix was last triggered for the issue (ISO 8601)'),
            seerExplorerAutofixLastTriggered: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe(
                'When the Seer explorer agent last completed an Autofix step for the issue (ISO 8601)',
              ),
            project: type({
              id: type('string')
                .and(/^[0-9]+$/)
                .describe('ID of the project'),
              name: type('string').describe('Name of the project'),
              slug: type('string')
                .and(/^[-a-zA-Z0-9_]+$/)
                .describe('Slug of the project'),
              platform: type('string | null').describe('Platform of the project'),
            }).describe('Project the issue belongs to'),
            type: type(
              "'default' | 'error' | 'csp' | 'nel' | 'hpkp' | 'expectct' | 'expectstaple' | 'transaction' | 'generic' | 'feedback'",
            ).describe('Event type of the issue, such as error or default'),
            issueType: type('string').describe(
              'Issue type, such as error or performance_n_plus_one_db_queries',
            ),
            issueCategory: type('string').describe('Issue category, such as error or performance'),
            metadata: type({
              'title?': type('string').describe('Title of default and issue platform events'),
              'value?': type('string').describe('Exception value, or the subtitle of an issue'),
              'type?': type('string').describe('Exception type of error events'),
              'synthetic?': type('boolean').describe(
                'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
              ),
              'filename?': type('string').describe('File of the frame where the error happened'),
              'function?': type('string').describe(
                'Function of the frame where the error happened',
              ),
              'message?': type('string').describe(
                'Message of default, security and feedback events',
              ),
              'uri?': type('string').describe('URI that a CSP report blocked'),
              'directive?': type('string').describe('CSP directive that was violated'),
              'origin?': type('string').describe(
                'Host name of HPKP, Expect-CT and Expect-Staple reports',
              ),
              'name?': type('string').describe('Name of the person who sent user feedback'),
              'contact_email?': type('string').describe(
                'Email of the person who sent user feedback',
              ),
              'source?': type('string').describe('Where user feedback came from, such as a widget'),
              'in_app_frame_mix?': type('string').describe(
                'Whether the stacktrace has in-app frames, system frames or both',
              ),
              'stripped_crash?': type('boolean').describe(
                'Whether a crash report was dropped because the issue already stores the most allowed',
              ),
              'sdk?': type({
                name: type('string').describe('Name of the SDK, or unknown'),
                name_normalized: type('string').describe(
                  'Name of the SDK, normalized for grouping',
                ),
              }).describe("SDK of the issue's first event"),
              'severity?': type('number').describe("Severity score of the issue's first event"),
              'severity_reason?': type('string').describe('Why the severity score is what it is'),
              'initial_priority?': type('number.integer').describe(
                'Priority the issue was created with',
              ),
            }).describe('Issue metadata'),
            numComments: type('number.integer').describe('Number of comments on the issue'),
            assignedTo: type(
              type({
                type: type("'user' | 'team'").describe('Whether the actor is a user or a team'),
                id: type('string').describe('ID of the user or team'),
                name: type('string').describe('Display name of the user, or slug of the team'),
                'email?': type('string').describe('Email address of the user. Only set for users'),
              }),
            )
              .or('null')
              .describe('User or team the issue is assigned to'),
            isBookmarked: type('boolean').describe(
              'Whether the requesting user bookmarked the issue',
            ),
            isSubscribed: type('boolean').describe(
              'Whether the requesting user is subscribed to the issue',
            ),
            subscriptionDetails: type(
              type({
                'disabled?': type('boolean').describe(
                  'Whether the requesting user turned off notifications for the issue',
                ),
                'reason?': type('string').describe(
                  'Why the requesting user is subscribed: commented, assigned, bookmarked, changed_status, mentioned or unknown',
                ),
              }),
            )
              .or('null')
              .describe('Why the requesting user is subscribed to the issue'),
            hasSeen: type('boolean').describe(
              'Whether the requesting user has seen the issue since it last occurred',
            ),
            annotations: type(
              type({
                displayName: type('string').describe('Display name of the linked external issue'),
                url: type('string').describe('URL of the linked external issue'),
              }),
            )
              .array()
              .describe('External issues linked to the issue'),
          }),
        )
          .or('null')
          .describe(
            "Issue the feedback's event belongs to. Null when the feedback isn't linked to an issue",
          ),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsOrganizationIdOrSlugProjectIdOrSlugUserFeedback = os
  .route({
    method: 'POST',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/user-feedback/',
    tags: ['Projects'],
    description:
      "*This endpoint is DEPRECATED. We document it here for older SDKs and users who are still migrating to the [User Feedback Widget](https://docs.sentry.io/product/user-feedback/#user-feedback-widget) or [API](https://docs.sentry.io/platforms/javascript/user-feedback/#user-feedback-api)(multi-platform). If you are a new user, do not use this endpoint - unless you don't have a JS frontend, and your platform's SDK does not offer a feedback API.*\n\nFeedback must be received by the server no more than 30 minutes after the event was saved.\n\nAdditionally, within 5 minutes of submitting feedback it may also be overwritten. This is useful in situations where you may need to retry sending a request due to network failures.\n\nIf feedback is rejected due to a mutability threshold, a 409 status code will be returned.\n\nNote: Feedback may be submitted with DSN authentication (see auth documentation).",
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe("User's name."),
      email: type('string.email')
        .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))
        .describe("User's email address."),
      comments: type('string')
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('Comments supplied by user.'),
      event_id: type('string')
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
        .describe(
          'The event ID. This can be retrieved from the [beforeSend callback](https://docs.sentry.io/platforms/javascript/configuration/filtering/#using-beforesend).',
        ),
    }),
  )
  .output(
    type({
      id: type('string').describe('ID of the feedback'),
      eventID: type('string').describe('ID of the event the feedback is attached to'),
      name: type('string | null').describe(
        "Name of the user who submitted the feedback. Falls back to the feedback's email address, then to the event user's name",
      ),
      email: type('string | null').describe(
        "Email address of the user who submitted the feedback. Falls back to the event user's email address",
      ),
      comments: type('string').describe('Comments the user submitted'),
      dateCreated: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the feedback was submitted (ISO 8601)'),
      user: type(
        type({
          id: type('string').describe('ID of the user, as sent with the event'),
          username: type('string | null').describe('Username sent with the event'),
          email: type('string | null').describe('Email address sent with the event'),
          name: type('string | null').describe(
            'Display name of the user: the name, email address or username sent with the event, whichever is set first',
          ),
          ipAddress: type('string | null').describe('IP address sent with the event'),
          avatarUrl: type('string | null').describe("Gravatar URL for the user's email address"),
        }),
      )
        .or('null')
        .describe(
          "User recorded on the feedback's event. Null when the event isn't found or has no user",
        ),
      event: type({
        id: type('string').describe('ID of the event the feedback is attached to'),
        eventID: type('string').describe('ID of the event the feedback is attached to'),
      }).describe('Event the feedback is attached to'),
      issue: type(
        type({
          'isUnhandled?': type('boolean').describe('Whether the issue includes unhandled events'),
          'count?': type('string').describe('Total number of events in the issue'),
          'userCount?': type('number.integer').describe('Number of users affected by the issue'),
          'firstSeen?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('When the issue was first seen (ISO 8601)'),
          'lastSeen?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('When the issue was last seen (ISO 8601)'),
          'derivedData?': type({
            blocker: type('string').describe(
              'Action that blocks progress on the issue: none, approve_root_cause, approve_plan, approve_code_changes or merge_pr',
            ),
            progress: type('string').describe(
              'How far the issue is toward resolution: identified, assigned, diagnosed, fix_proposed or fix_applied',
            ),
            status: type('string').describe(
              'Status of the issue from its action log: open or closed',
            ),
            viewCount: type('number.integer').describe('Number of times the issue was viewed'),
            hasOpenFixPr: type('boolean').describe(
              'Whether an open pull request is linked to the issue',
            ),
            isAssigned: type('boolean').describe('Whether the issue has an assignee'),
            hasRootCause: type('boolean').describe('Whether a root cause was found for the issue'),
            lastCompletedAutofixStep: type('string').describe(
              'Furthest Autofix step completed: none, root_cause, solution, code_changes, pr_created or pr_iteration',
            ),
            lastProgressedAt: type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe("When the issue's progress last advanced (ISO 8601)"),
            'impact?': type(
              type({
                score: type('number | null').describe(
                  "Estimated per-occurrence impact on the end user's capability from 0 to 100",
                ),
                level: type(
                  "'super_low' | 'low' | 'moderate' | 'high' | 'super_high' | null",
                ).describe('Impact level derived from the assessment score'),
                description: type('string').describe(
                  'Human-readable description of the capability affected by the issue',
                ),
                citations: type(
                  type({
                    reference: type('string').describe(
                      'Stable identifier for the evidence supporting this claim',
                    ),
                    claim: type('string').describe(
                      'Concise explanation of what the cited evidence establishes',
                    ),
                    source: type('string').describe(
                      'The category of evidence cited, such as an event, trace, replay, or log',
                    ),
                  }),
                )
                  .array()
                  .describe('Evidence-backed claims supporting the impact assessment'),
                sourceEventId: type('string').describe(
                  'ID of the issue event used to generate the impact assessment',
                ),
              }),
            )
              .or('null')
              .describe("The issue's impact assessment, or null when no assessment is available"),
          }).describe(
            'Additional data derived for the issue. Only included when requested with expand',
          ),
          id: type('string')
            .and(/^[0-9]+$/)
            .describe('ID of the issue'),
          shareId: type('string | null').describe(
            "ID used in the issue's public share URL. Null when the issue isn't shared",
          ),
          shortId: type('string | null').describe('Short ID of the issue, such as PROJECT-1A'),
          title: type('string').describe('Title of the issue'),
          culprit: type('string | null').describe('Function or module where the issue occurs'),
          permalink: type('string.url').describe('URL of the issue in Sentry'),
          logger: type('string | null').describe("Logger of the issue's events"),
          level: type(
            "'sample' | 'debug' | 'info' | 'warning' | 'error' | 'fatal' | 'unknown'",
          ).describe('Severity level of the issue'),
          status: type(
            "'resolved' | 'ignored' | 'pending_deletion' | 'pending_merge' | 'reprocessing' | 'unresolved'",
          ).describe('Issue status'),
          statusDetails: type({
            'ignoreCount?': type('number.integer | null').describe(
              'Number of additional events after which the issue stops being ignored',
            ),
            'ignoreUntil?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            )
              .or('null')
              .describe('When the issue stops being ignored (ISO 8601)'),
            'ignoreUserCount?': type('number.integer | null').describe(
              'Number of additional affected users after which the issue stops being ignored',
            ),
            'ignoreUserWindow?': type('number.integer | null').describe(
              'Time window in minutes for ignoreUserCount',
            ),
            'ignoreWindow?': type('number.integer | null').describe(
              'Time window in minutes for ignoreCount',
            ),
            'actor?': type(
              type({
                'identities?': type(
                  type({
                    id: type('string').describe('SSO identity ID'),
                    name: type('string').describe("User's identifier at the auth provider"),
                    organization: type({
                      slug: type('string').describe('Organization slug'),
                      name: type('string').describe('Organization name'),
                    }).describe('Organization the auth provider belongs to'),
                    provider: type({
                      id: type('string').describe('Auth provider key, such as google or saml2'),
                      name: type('string').describe('Display name of the auth provider'),
                    }).describe('Auth provider of the identity'),
                    dateVerified: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe(
                      'When the identity was last verified by signing in through the auth provider',
                    ),
                    dateSynced: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('When the identity was last synced from the auth provider'),
                  }),
                )
                  .array()
                  .describe(
                    'SSO identities of the user. Only included for the requesting user, unless the request has active superuser or staff access',
                  ),
                'avatar?': type({
                  'avatarType?': type("'letter_avatar' | 'upload' | 'gravatar'").describe(
                    'Avatar type',
                  ),
                  'avatarUuid?': type(type('string').and(/^[0-9a-f]{32}$/))
                    .or('null')
                    .describe('ID of the uploaded avatar image, or null'),
                  'avatarUrl?': type('string | null').describe(
                    'URL of the avatar image, or null if none is set',
                  ),
                }).describe('User avatar'),
                'authenticators?': type(
                  type({
                    id: type('string').describe('Authenticator ID'),
                    type: type('string').describe(
                      'Authenticator type, such as totp, sms, u2f or recovery',
                    ),
                    name: type('string').describe('Display name of the authenticator type'),
                    dateCreated: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ).describe('When the authenticator was added'),
                    dateUsed: type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    )
                      .or('null')
                      .describe('When the authenticator was last used, or null'),
                  }),
                )
                  .array()
                  .describe(
                    'Two-factor authenticators of the user, without backup methods such as recovery codes',
                  ),
                'canReset2fa?': type('boolean').describe(
                  "Whether the organization can reset the user's two-factor authentication. True only if the user is a member of exactly one active organization",
                ),
                id: type('string')
                  .and(/^[0-9]+$/)
                  .describe('User ID'),
                name: type('string').describe(
                  "Display name: the user's name, or their email or username if no name is set",
                ),
                username: type('string').describe('Username'),
                email: type('string').describe('Primary email address'),
                avatarUrl: type('string').describe('Gravatar URL for the primary email address'),
                isActive: type('boolean').describe('Whether the account is active'),
                isSuspended: type('boolean').describe(
                  "Whether the account is suspended. Suspended users can't sign in",
                ),
                hasPasswordAuth: type('boolean').describe('Whether the user has a password set'),
                isManaged: type('boolean').describe(
                  'Whether the account is managed, which stops the user from changing their username, password and similar details',
                ),
                dateJoined: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('When the account was created'),
                lastLogin: type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                )
                  .or('null')
                  .describe('When the user last signed in, or null'),
                has2fa: type('boolean').describe(
                  'Whether the user has two-factor authentication enabled',
                ),
                lastActive: type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                )
                  .or('null')
                  .describe('When the user was last active, or null'),
                isSuperuser: type('boolean').describe('Whether the user is a superuser'),
                isStaff: type('boolean').describe('Whether the user has staff status'),
                experiments: type({ '[string]': 'string' }).describe(
                  'Deprecated. Always an empty object',
                ),
                emails: type(
                  type({
                    id: type('string').describe('Email ID'),
                    email: type('string').describe('Email address'),
                    is_verified: type('boolean').describe('Whether the email address is verified'),
                  }),
                )
                  .array()
                  .describe(
                    'Email addresses of the user. Only included for the requesting user or superusers; empty otherwise',
                  ),
              }),
            )
              .or('null')
              .describe('User who ignored or resolved the issue'),
            'inNextRelease?': type('boolean').describe(
              'Whether the issue is resolved in the next release',
            ),
            'inRelease?': type('string').describe(
              'Version of the release the issue is resolved in',
            ),
            'inCommit?': type('string').describe('Commit the issue is resolved in'),
            'pendingEvents?': type('number.integer').describe(
              'Number of events still waiting to be reprocessed',
            ),
            'info?': type(
              type({
                dateCreated: type('string').describe('When reprocessing started (ISO 8601)'),
                syncCount: type('number.integer').describe(
                  'Number of events in the issue when reprocessing started',
                ),
                totalEvents: type('number.integer').describe(
                  'Number of events to reprocess, at most the requested maximum',
                ),
              }),
            )
              .or('null')
              .describe('Reprocessing progress details'),
          }).describe(
            "Details of the issue's status, such as when an ignore expires or which release resolves it",
          ),
          substatus: type(
            "'archived_until_escalating' | 'archived_until_condition_met' | 'archived_forever' | 'escalating' | 'ongoing' | 'regressed' | 'new' | null",
          ).describe('Substatus of the issue, such as ongoing, regressed or escalating'),
          isPublic: type('boolean').describe('Whether the issue is shared publicly'),
          platform: type('string | null').describe("Platform of the issue's events"),
          priority: type("'low' | 'medium' | 'high' | null").describe(
            'Priority of the issue: high, medium or low',
          ),
          priorityLockedAt: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe(
              'When the priority was last set manually, which stops automatic priority updates (ISO 8601)',
            ),
          seerFixabilityScore: type('number | null').describe(
            "Seer's score for how likely the issue is to be fixable",
          ),
          seerAutofixLastTriggered: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('When Seer Autofix was last triggered for the issue (ISO 8601)'),
          seerExplorerAutofixLastTriggered: type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe(
              'When the Seer explorer agent last completed an Autofix step for the issue (ISO 8601)',
            ),
          project: type({
            id: type('string')
              .and(/^[0-9]+$/)
              .describe('ID of the project'),
            name: type('string').describe('Name of the project'),
            slug: type('string')
              .and(/^[-a-zA-Z0-9_]+$/)
              .describe('Slug of the project'),
            platform: type('string | null').describe('Platform of the project'),
          }).describe('Project the issue belongs to'),
          type: type(
            "'default' | 'error' | 'csp' | 'nel' | 'hpkp' | 'expectct' | 'expectstaple' | 'transaction' | 'generic' | 'feedback'",
          ).describe('Event type of the issue, such as error or default'),
          issueType: type('string').describe(
            'Issue type, such as error or performance_n_plus_one_db_queries',
          ),
          issueCategory: type('string').describe('Issue category, such as error or performance'),
          metadata: type({
            'title?': type('string').describe('Title of default and issue platform events'),
            'value?': type('string').describe('Exception value, or the subtitle of an issue'),
            'type?': type('string').describe('Exception type of error events'),
            'synthetic?': type('boolean').describe(
              'Whether the SDK fabricated the exception to carry a stacktrace, so its type is a platform label rather than what went wrong',
            ),
            'filename?': type('string').describe('File of the frame where the error happened'),
            'function?': type('string').describe('Function of the frame where the error happened'),
            'message?': type('string').describe('Message of default, security and feedback events'),
            'uri?': type('string').describe('URI that a CSP report blocked'),
            'directive?': type('string').describe('CSP directive that was violated'),
            'origin?': type('string').describe(
              'Host name of HPKP, Expect-CT and Expect-Staple reports',
            ),
            'name?': type('string').describe('Name of the person who sent user feedback'),
            'contact_email?': type('string').describe('Email of the person who sent user feedback'),
            'source?': type('string').describe('Where user feedback came from, such as a widget'),
            'in_app_frame_mix?': type('string').describe(
              'Whether the stacktrace has in-app frames, system frames or both',
            ),
            'stripped_crash?': type('boolean').describe(
              'Whether a crash report was dropped because the issue already stores the most allowed',
            ),
            'sdk?': type({
              name: type('string').describe('Name of the SDK, or unknown'),
              name_normalized: type('string').describe('Name of the SDK, normalized for grouping'),
            }).describe("SDK of the issue's first event"),
            'severity?': type('number').describe("Severity score of the issue's first event"),
            'severity_reason?': type('string').describe('Why the severity score is what it is'),
            'initial_priority?': type('number.integer').describe(
              'Priority the issue was created with',
            ),
          }).describe('Issue metadata'),
          numComments: type('number.integer').describe('Number of comments on the issue'),
          assignedTo: type(
            type({
              type: type("'user' | 'team'").describe('Whether the actor is a user or a team'),
              id: type('string').describe('ID of the user or team'),
              name: type('string').describe('Display name of the user, or slug of the team'),
              'email?': type('string').describe('Email address of the user. Only set for users'),
            }),
          )
            .or('null')
            .describe('User or team the issue is assigned to'),
          isBookmarked: type('boolean').describe(
            'Whether the requesting user bookmarked the issue',
          ),
          isSubscribed: type('boolean').describe(
            'Whether the requesting user is subscribed to the issue',
          ),
          subscriptionDetails: type(
            type({
              'disabled?': type('boolean').describe(
                'Whether the requesting user turned off notifications for the issue',
              ),
              'reason?': type('string').describe(
                'Why the requesting user is subscribed: commented, assigned, bookmarked, changed_status, mentioned or unknown',
              ),
            }),
          )
            .or('null')
            .describe('Why the requesting user is subscribed to the issue'),
          hasSeen: type('boolean').describe(
            'Whether the requesting user has seen the issue since it last occurred',
          ),
          annotations: type(
            type({
              displayName: type('string').describe('Display name of the linked external issue'),
              url: type('string').describe('URL of the linked external issue'),
            }),
          )
            .array()
            .describe('External issues linked to the issue'),
        }),
      )
        .or('null')
        .describe(
          "Issue the feedback's event belongs to. Null when the feedback isn't linked to an issue",
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugUsers = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/users/',
    tags: ['Projects'],
    summary: "List a Project's Users",
    description: 'Return a list of users seen within this project.',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      'query?': type('string'),
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    }),
  )
  .output(
    type(
      type({
        id: type('string | null').describe(
          'ID of the legacy EventUser record. Null for users built from events',
        ),
        tagValue: type('string | null').describe(
          'Value of the user tag that matches the user, such as id:123 or email:jane@example.com',
        ),
        identifier: type('number.integer | string | null | null').describe(
          'ID the SDK sent for the user',
        ),
        username: type('string | null').describe('Username the SDK sent for the user'),
        email: type('string | null').describe('Email address the SDK sent for the user'),
        name: type('string | null').describe('Display name of the user'),
        ipAddress: type('string | null').describe('IP address of the user'),
        avatarUrl: type('string').describe("Gravatar URL of the user's email address"),
        hash: type('string | null').describe(
          'MD5 hash of the first set user attribute: id, username, email or IP address',
        ),
        dateCreated: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Legacy field, always null'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugTagsKeyValues = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/tags/{key}/values/',
    tags: ['Projects'],
    description:
      'Return a list of values associated with this key.  The `query`\nparameter can be used to to perform a "contains" match on\nvalues. \n\nWhen [paginated](/api/pagination) can return at most 1000 values.',
    successDescription: 'Success',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      key: type('string'),
      'cursor?': type('string'),
    }),
  )
  .output(
    type(
      type({
        name: type('string').describe(
          'The display label of the tag value. For the `sentry:user` tag, the `id:`, `email:`, `username:` or `ip:` prefix is removed.',
        ),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugHooks = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/hooks/',
    tags: ['Projects'],
    description: 'Return a list of service hooks bound to a project.',
    successDescription: 'Success',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      'cursor?': type('string'),
    }),
  )
  .output(
    type(
      type({
        dateCreated: type('string').describe('When the service hook was created (ISO 8601).'),
        events: type('string[]').describe(
          'The events the service hook is subscribed to, such as `event.alert` and `event.created`.',
        ),
        id: type('string').describe('The ID of the service hook.'),
        secret: type('string').describe(
          'The secret used to sign the requests that Sentry sends to the hook URL.',
        ),
        status: type('string').describe(
          'The status of the service hook, such as `active` or `disabled`.',
        ),
        url: type('string').describe('The URL that receives the service hook requests.'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectsOrganizationIdOrSlugProjectIdOrSlugHooks = os
  .route({
    method: 'POST',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/hooks/',
    tags: ['Projects'],
    description:
      "Register a new service hook on a project.\n\nEvents include:\n\n- event.alert: An alert is generated for an event (via rules).\n- event.created: A new event has been processed.\n\nThis endpoint requires the 'servicehooks' feature to be enabled for your project.",
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      url: type('string').describe('The URL for the webhook.'),
      events: type('string[]').describe('The events to subscribe to.'),
    }),
  )
  .output(
    type({
      dateCreated: type('string').describe('When the service hook was created (ISO 8601).'),
      events: type('string[]').describe(
        'The events the service hook is subscribed to, such as `event.alert` and `event.created`.',
      ),
      id: type('string').describe('The ID of the service hook.'),
      secret: type('string').describe(
        'The secret used to sign the requests that Sentry sends to the hook URL.',
      ),
      status: type('string').describe(
        'The status of the service hook, such as `active` or `disabled`.',
      ),
      url: type('string').describe('The URL that receives the service hook requests.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookId = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/hooks/{hook_id}/',
    tags: ['Projects'],
    description: 'Return a service hook bound to a project.',
    successDescription: 'Success',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      hook_id: type('string'),
    }),
  )
  .output(
    type({
      dateCreated: type('string').describe('When the service hook was created (ISO 8601).'),
      events: type('string[]').describe(
        'The events the service hook is subscribed to, such as `event.alert` and `event.created`.',
      ),
      id: type('string').describe('The ID of the service hook.'),
      secret: type('string').describe(
        'The secret used to sign the requests that Sentry sends to the hook URL.',
      ),
      status: type('string').describe(
        'The status of the service hook, such as `active` or `disabled`.',
      ),
      url: type('string').describe('The URL that receives the service hook requests.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookId = os
  .route({
    method: 'PUT',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/hooks/{hook_id}/',
    tags: ['Projects'],
    description: 'Update a service hook.',
    successDescription: 'Success',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      hook_id: type('string'),
      url: type('string').describe('The URL for the webhook.'),
      events: type('string[]').describe('The events to subscribe to.'),
    }),
  )
  .output(
    type({
      dateCreated: type('string').describe('When the service hook was created (ISO 8601).'),
      events: type('string[]').describe(
        'The events the service hook is subscribed to, such as `event.alert` and `event.created`.',
      ),
      id: type('string').describe('The ID of the service hook.'),
      secret: type('string').describe(
        'The secret used to sign the requests that Sentry sends to the hook URL.',
      ),
      status: type('string').describe(
        'The status of the service hook, such as `active` or `disabled`.',
      ),
      url: type('string').describe('The URL that receives the service hook requests.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsOrganizationIdOrSlugProjectIdOrSlugHooksHookId = os
  .route({
    method: 'DELETE',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/hooks/{hook_id}/',
    tags: ['Projects'],
    description: 'Remove a service hook.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      hook_id: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProjectsOrganizationIdOrSlugProjectIdOrSlugIssues = os
  .route({
    method: 'GET',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/issues/',
    tags: ['Events'],
    description:
      '**Deprecated**: This endpoint has been replaced with the [Organization Issues endpoint](/api/events/list-an-organizations-issues/) which\nsupports filtering on project and additional functionality.\n\nReturn a list of issues (groups) bound to a project.  All parameters are supplied as query string parameters. \n\n A default query of ``is:unresolved`` is applied. To return results with other statuses send an new query value (i.e. ``?query=`` for all results).\n\nThe ``statsPeriod`` parameter can be used to select the timeline stats which should be present. Possible values are: ``""`` (disable),``"24h"`` (default), ``"14d"``\n\nUser feedback items from the [User Feedback Widget](https://docs.sentry.io/product/user-feedback/#user-feedback-widget) are built off the issue platform, so to return a list of user feedback items for a specific project, filter for `issue.category:feedback`.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      'statsPeriod?': type('string'),
      'shortIdLookup?': type("'1' | '0'"),
      'query?': type('string'),
      'hashes?': type('string'),
      'sort?': type("'date' | 'new' | 'trends' | 'freq' | 'user' | 'recommended'"),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
    }),
  )
  .output(
    type(
      type({
        annotations: type('string[]').describe(
          'Annotations on the issue, such as links to external issues.',
        ),
        assignedTo: type(
          type({
            type: type("'user' | 'team'").describe('Whether the assignee is a user or a team.'),
            id: type('string').describe('The ID of the user or team.'),
            name: type('string').describe('The display name of the user, or the slug of the team.'),
            'email?': type('string').describe('The email address of the user. Only set for users.'),
          }),
        )
          .or('null')
          .describe(
            'The user or team the issue is assigned to. Null when the issue is unassigned.',
          ),
        count: type('string').describe('The total number of events in the issue.'),
        culprit: type('string').describe('The function or module where the issue occurs.'),
        firstSeen: type('string').describe('When the issue was first seen (ISO 8601).'),
        hasSeen: type('boolean').describe(
          'Whether the requesting user has seen the issue since it last occurred.',
        ),
        id: type('string').describe('The ID of the issue.'),
        isBookmarked: type('boolean').describe('Whether the requesting user bookmarked the issue.'),
        isPublic: type('boolean').describe('Whether the issue is shared publicly.'),
        isSubscribed: type('boolean').describe(
          'Whether the requesting user is subscribed to the issue.',
        ),
        lastSeen: type('string').describe('When the issue was last seen (ISO 8601).'),
        level: type('string').describe(
          'The severity level of the issue, such as `error` or `warning`.',
        ),
        logger: type('string | null').describe("The logger of the issue's events."),
        metadata: type(
          type({
            filename: type('string').describe('The file where the error was raised.'),
            type: type('string').describe('The type of the error.'),
            value: type('string').describe('The error message.'),
          }),
        )
          .or(type({ title: type('string').describe('The title of the issue.') }))
          .describe('Metadata of the issue. Its keys depend on the issue type.'),
        numComments: type('number.integer').describe('The number of comments on the issue.'),
        permalink: type('string').describe('The URL of the issue in Sentry.'),
        project: type({
          'id?': type('string').describe('The ID of the project.'),
          'name?': type('string').describe('The name of the project.'),
          'slug?': type('string').describe('The slug of the project.'),
        }).describe('The project the issue belongs to.'),
        shareId: type('string | null').describe(
          "The ID used in the issue's public share URL. Null when the issue isn't shared.",
        ),
        shortId: type('string').describe('The short ID of the issue, such as `PROJECT-1A`.'),
        stats: type({
          '24h?': type('number[][]').describe(
            'Hourly event counts for the last 24 hours, as [timestamp, count] pairs.',
          ),
        }).describe('Event counts for the issue over time.'),
        status: type("'resolved' | 'unresolved' | 'ignored'").describe('The status of the issue.'),
        statusDetails: type({
          'ignoreCount?': type('number.integer | null').describe(
            'Number of additional events after which the issue stops being ignored.',
          ),
          'ignoreUntil?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('When the issue stops being ignored.'),
          'ignoreUserCount?': type('number.integer | null').describe(
            'Number of additional affected users after which the issue stops being ignored.',
          ),
          'ignoreUserWindow?': type('number.integer | null').describe(
            'Time window in minutes for ignoreUserCount.',
          ),
          'ignoreWindow?': type('number.integer | null').describe(
            'Time window in minutes for ignoreCount.',
          ),
          'actor?': type(
            type({
              'id?': type('string').describe('ID of the user.'),
              'name?': type('string').describe('Name of the user.'),
              'username?': type('string').describe('Username of the user.'),
              'email?': type('string').describe('Email address of the user.'),
            }),
          )
            .or('null')
            .describe('User who ignored or resolved the issue.'),
          'inNextRelease?': type('boolean').describe(
            'Whether the issue is resolved in the next release.',
          ),
          'inRelease?': type('string').describe('Version of the release the issue is resolved in.'),
          'inCommit?': type('string').describe('Commit the issue is resolved in.'),
          'pendingEvents?': type('number.integer').describe(
            'Number of events still waiting to be reprocessed.',
          ),
          'info?': type(
            type({
              dateCreated: type('string').describe('When reprocessing started (ISO 8601).'),
              syncCount: type('number.integer').describe(
                'Number of events in the issue when reprocessing started.',
              ),
              totalEvents: type('number.integer').describe(
                'Number of events to reprocess, at most the requested maximum.',
              ),
            }),
          )
            .or('null')
            .describe('Reprocessing progress details.'),
        }).describe(
          "Details of the issue's status, such as when an ignore expires or which release resolves it. Empty when the status has no details.",
        ),
        subscriptionDetails: type(
          type({
            'disabled?': type('boolean').describe(
              'Whether the requesting user turned off notifications for the issue.',
            ),
            'reason?': type('string').describe(
              'Why the requesting user is subscribed, such as `commented`, `assigned`, `bookmarked`, `changed_status`, `mentioned` or `unknown`.',
            ),
          }),
        )
          .or('null')
          .describe(
            "Why the requesting user is subscribed to the issue. Null when there's no subscription.",
          ),
        title: type('string').describe('The title of the issue.'),
        type: type('string').describe('The event type of the issue, such as `error` or `default`.'),
        userCount: type('number.integer').describe('The number of users affected by the issue.'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProjectsOrganizationIdOrSlugProjectIdOrSlugIssues = os
  .route({
    method: 'PUT',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/issues/',
    tags: ['Events'],
    description:
      'Bulk mutate various attributes on issues.  The list of issues to modify is given through the `id` query parameter.  It is repeated for each issue that should be modified.\n\n- For non-status updates, the `id` query parameter is required.\n- For status updates, the `id` query parameter may be omitted\nfor a batch "update all" query.\n- To restrict a batch "update all" to issues with a given status,\nuse the `query` parameter, e.g. `query=is:resolved`.\n\nThe following attributes can be modified and are supplied as JSON object in the body:\n\nIf any IDs are out of scope this operation will succeed without any data mutation.',
    successDescription: 'Success',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'query?': type('string'),
      'status?': type('string').describe(
        'The new status for the issues. Valid values are `"resolved"`, `"resolvedInNextRelease"`, `"unresolved"`, and `"ignored"`.',
      ),
      'statusDetails?': type({
        'inRelease?': 'string',
        'inNextRelease?': 'boolean',
        'inCommit?': 'string',
        'ignoreDuration?': 'number.integer',
        'ignoreCount?': 'number.integer',
        'ignoreWindow?': 'number.integer',
        'ignoreUserCount?': 'number.integer',
        'ignoreUserWindow?': 'number.integer',
      }).describe(
        'Additional details about the resolution. Valid values are `"inRelease"`, `"inNextRelease"`, `"inCommit"`, `"ignoreDuration"`, `"ignoreCount"`, `"ignoreWindow"`, `"ignoreUserCount"`, and `"ignoreUserWindow"`.',
      ),
      'ignoreDuration?': type('number.integer').describe(
        'The number of minutes to ignore this issue.',
      ),
      'isPublic?': type('boolean').describe('Sets the issue to public or private.'),
      'merge?': type('boolean').describe('Allows to merge or unmerge different issues.'),
      'assignedTo?': type('string').describe(
        'The actor ID (or username) of the user or team that should be assigned to this issue.',
      ),
      'hasSeen?': type('boolean').describe(
        'In case this API call is invoked with a user context this allows changing of the flag that indicates if the user has seen the event.',
      ),
      'isBookmarked?': type('boolean').describe(
        'In case this API call is invoked with a user context this allows changing of the bookmark flag.',
      ),
    }),
  )
  .output(
    type({
      isPublic: type('boolean').describe('Whether the issues are shared publicly.'),
      status: type("'resolved' | 'unresolved' | 'ignored'").describe(
        'The new status of the issues.',
      ),
      statusDetails: type({
        'ignoreCount?': type('number.integer | null').describe(
          'Number of additional events after which the issues stop being ignored.',
        ),
        'ignoreUntil?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('When the issues stop being ignored.'),
        'ignoreUserCount?': type('number.integer | null').describe(
          'Number of additional affected users after which the issues stop being ignored.',
        ),
        'ignoreUserWindow?': type('number.integer | null').describe(
          'Time window in minutes for ignoreUserCount.',
        ),
        'ignoreWindow?': type('number.integer | null').describe(
          'Time window in minutes for ignoreCount.',
        ),
        'ignoreUntilEscalating?': type('boolean').describe(
          'Whether the issues stay ignored until they escalate.',
        ),
        'actor?': type(
          type({
            'id?': type('string').describe('ID of the user.'),
            'name?': type('string').describe('Name of the user.'),
            'username?': type('string').describe('Username of the user.'),
            'email?': type('string').describe('Email address of the user.'),
          }),
        )
          .or('null')
          .describe('User who ignored or resolved the issues.'),
        'inNextRelease?': type('boolean').describe(
          'Whether the issues are resolved in the next release.',
        ),
        'inRelease?': type('string').describe('Version of the release the issues are resolved in.'),
        'inCommit?': type({
          'id?': type('string').describe('Commit SHA.'),
          'message?': type('string | null').describe('Commit message.'),
          'dateCreated?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When the commit was made.'),
        }).describe('Commit the issues are resolved in.'),
      }).describe(
        'Details of the new status, such as the release that resolves the issues or when an ignore expires. Empty when the new status has no details.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProjectsOrganizationIdOrSlugProjectIdOrSlugIssues = os
  .route({
    method: 'DELETE',
    path: '/projects/{organization_id_or_slug}/{project_id_or_slug}/issues/',
    tags: ['Events'],
    description:
      'Permanently remove the given issues. The list of issues to modify is given through the `id` query parameter.  It is repeated for each issue that should be removed.\n\nIf any IDs are out of scope this operation will succeed without any data mutation.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      organization_id_or_slug: type('string'),
      project_id_or_slug: type('string'),
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'query?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
