import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeamsOrganizationIdOrSlugTeamIdOrSlug: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        team_id_or_slug: v.string(),
        expand: v.optional(v.string()),
        collapse: v.optional(v.string()),
      }),
    )
    .output(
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
        externalTeams: v.optional(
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
              'Teams in external providers, such as Slack or GitHub, that are linked to this team',
            ),
          ),
        ),
        organization: v.optional(
          v.pipe(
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
                              v.description(
                                'Platform of the first event, for the first_event task',
                              ),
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
                  organizationUrl: v.pipe(
                    v.string(),
                    v.description('Base URL of the organization'),
                  ),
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
            v.description('Organization the team belongs to'),
          ),
        ),
        projects: v.optional(
          v.pipe(
            v.array(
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
                id: v.pipe(
                  v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                  v.description('ID of the project'),
                ),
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
                  v.description(
                    'Whether the project has sent an event with a minified stack trace',
                  ),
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
                hasReplays: v.pipe(
                  v.boolean(),
                  v.description('Whether the project has sent replays'),
                ),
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
            ),
            v.description('Projects the team has access to'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsOrganizationIdOrSlugTeamIdOrSlug: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        team_id_or_slug: v.string(),
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^(?![0-9]+$)[a-z0-9_\-]+$/), v.maxCodePoints(50)),
          v.description('Uniquely identifies a team. This is must be available.'),
        ),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(64)), v.description('The name of the team.')),
        ),
      }),
    )
    .output(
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
        externalTeams: v.optional(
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
              'Teams in external providers, such as Slack or GitHub, that are linked to this team',
            ),
          ),
        ),
        organization: v.optional(
          v.pipe(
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
                              v.description(
                                'Platform of the first event, for the first_event task',
                              ),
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
                  organizationUrl: v.pipe(
                    v.string(),
                    v.description('Base URL of the organization'),
                  ),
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
            v.description('Organization the team belongs to'),
          ),
        ),
        projects: v.optional(
          v.pipe(
            v.array(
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
                id: v.pipe(
                  v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                  v.description('ID of the project'),
                ),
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
                  v.description(
                    'Whether the project has sent an event with a minified stack trace',
                  ),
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
                hasReplays: v.pipe(
                  v.boolean(),
                  v.description('Whether the project has sent replays'),
                ),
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
            ),
            v.description('Projects the team has access to'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsOrganizationIdOrSlugTeamIdOrSlug: t.procedure
    .input(v.object({ organization_id_or_slug: v.string(), team_id_or_slug: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeams: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        team_id_or_slug: v.string(),
        team_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the Sentry team to link to the external team.'),
        ),
        external_name: v.pipe(v.string(), v.description('The associated name for the provider.')),
        provider: v.pipe(
          v.picklist([
            'github',
            'github_enterprise',
            'jira_server',
            'slack',
            'slack_staging',
            'perforce',
            'gitlab',
            'cursor_origin',
            'msteams',
            'custom_scm',
          ]),
          v.description(
            'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
          ),
        ),
        integration_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The Integration ID.'),
        ),
        external_id: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The associated user ID for provider.')),
        ),
      }),
    )
    .output(
      v.object({
        externalId: v.optional(
          v.pipe(v.string(), v.description('ID of the user or team in the provider')),
        ),
        userId: v.optional(
          v.pipe(v.string(), v.description('ID of the Sentry user. Only set for user mappings')),
        ),
        teamId: v.optional(
          v.pipe(v.string(), v.description('ID of the Sentry team. Only set for team mappings')),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsExternalTeamId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        team_id_or_slug: v.string(),
        external_team_id: v.pipe(v.number(), v.integer()),
        team_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the Sentry team to link to the external team.'),
        ),
        external_name: v.pipe(v.string(), v.description('The associated name for the provider.')),
        provider: v.pipe(
          v.picklist([
            'github',
            'github_enterprise',
            'jira_server',
            'slack',
            'slack_staging',
            'perforce',
            'gitlab',
            'cursor_origin',
            'msteams',
            'custom_scm',
          ]),
          v.description(
            'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
          ),
        ),
        integration_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The Integration ID.'),
        ),
        external_id: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The associated user ID for provider.')),
        ),
      }),
    )
    .output(
      v.object({
        externalId: v.optional(
          v.pipe(v.string(), v.description('ID of the user or team in the provider')),
        ),
        userId: v.optional(
          v.pipe(v.string(), v.description('ID of the Sentry user. Only set for user mappings')),
        ),
        teamId: v.optional(
          v.pipe(v.string(), v.description('ID of the Sentry team. Only set for team mappings')),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsExternalTeamId: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        team_id_or_slug: v.string(),
        external_team_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsOrganizationIdOrSlugTeamIdOrSlugMembers: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        team_id_or_slug: v.string(),
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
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
          role: v.optional(v.pipe(v.string(), v.description('Deprecated. Use orgRole'))),
          roleName: v.optional(
            v.pipe(v.string(), v.description("Deprecated. Name of the member's organization role")),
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
            v.description("The member's user"),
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
          teamRole: v.pipe(
            v.nullable(v.string()),
            v.description(
              "ID of the member's team role, or null if the member has the minimum team role from their organization role",
            ),
          ),
          teamSlug: v.pipe(v.string(), v.description('Slug of the team')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsOrganizationIdOrSlugTeamIdOrSlugProjects: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        team_id_or_slug: v.string(),
        cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(
      v.array(
        v.object({
          latestDeploys: v.optional(
            v.pipe(
              v.nullable(v.record(v.string(), v.record(v.string(), v.string()))),
              v.description(
                'Latest deploy for each environment, keyed by environment name, with its release version and finish time. Omitted when collapsed',
              ),
            ),
          ),
          options: v.optional(
            v.pipe(
              v.record(v.string(), v.any()),
              v.description(
                'Requested project options, keyed by option name. Only included when options are requested',
              ),
            ),
          ),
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
          hasFlags: v.pipe(
            v.boolean(),
            v.description('Whether the project has sent feature flags'),
          ),
          hasMinifiedStackTrace: v.pipe(
            v.boolean(),
            v.description('Whether the project has sent an event with a minified stack trace'),
          ),
          hasMonitors: v.pipe(v.boolean(), v.description('Whether the project has cron monitors')),
          hasNewFeedbacks: v.pipe(
            v.boolean(),
            v.description(
              'Whether the project has sent user feedback from the user feedback widget',
            ),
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
          team: v.pipe(
            v.nullable(
              v.object({
                id: v.pipe(
                  v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                  v.description('ID of the team'),
                ),
                name: v.pipe(v.string(), v.description('Name of the team')),
                slug: v.pipe(
                  v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                  v.description('Slug of the team'),
                ),
              }),
            ),
            v.description('First team with access to the project; use teams instead'),
          ),
          teams: v.pipe(
            v.array(
              v.object({
                id: v.pipe(
                  v.pipe(v.string(), v.regex(/^[0-9]+$/)),
                  v.description('ID of the team'),
                ),
                name: v.pipe(v.string(), v.description('Name of the team')),
                slug: v.pipe(
                  v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                  v.description('Slug of the team'),
                ),
              }),
            ),
            v.description('Teams with access to the project'),
          ),
          platforms: v.pipe(
            v.array(v.string()),
            v.description("Platforms seen in the project's events"),
          ),
          hasUserReports: v.pipe(
            v.boolean(),
            v.description('Whether the project has received user reports'),
          ),
          environments: v.pipe(
            v.array(v.string()),
            v.description("Environments seen in the project's events"),
          ),
          latestRelease: v.pipe(
            v.nullable(
              v.object({ version: v.pipe(v.string(), v.description('Version of the release')) }),
            ),
            v.description('Latest release of the project'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsOrganizationIdOrSlugTeamIdOrSlugProjects: t.procedure
    .input(
      v.object({
        organization_id_or_slug: v.string(),
        team_id_or_slug: v.string(),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(50)),
          v.description('The name for the project.'),
        ),
        slug: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.string(), v.regex(/^(?![0-9]+$)[a-z0-9_\-]+$/), v.maxCodePoints(100)),
            ),
            v.description(
              'Uniquely identifies a project and is used for the interface.\n        If not provided, it is automatically generated from the name.',
            ),
          ),
        ),
        platform: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The platform for the project.')),
        ),
        default_rules: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '\nDefaults to true where the behavior is to alert the user on every new\nissue. Setting this to false will turn this off and the user must create\ntheir own alerts to be notified of new issues.\n        ',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        latestDeploys: v.optional(
          v.pipe(
            v.nullable(v.record(v.string(), v.record(v.string(), v.string()))),
            v.description(
              'Latest deploy for each environment, keyed by environment name, with its release version and finish time. Omitted when collapsed',
            ),
          ),
        ),
        options: v.optional(
          v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              'Requested project options, keyed by option name. Only included when options are requested',
            ),
          ),
        ),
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
        team: v.pipe(
          v.nullable(
            v.object({
              id: v.pipe(v.pipe(v.string(), v.regex(/^[0-9]+$/)), v.description('ID of the team')),
              name: v.pipe(v.string(), v.description('Name of the team')),
              slug: v.pipe(
                v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
                v.description('Slug of the team'),
              ),
            }),
          ),
          v.description('First team with access to the project; use teams instead'),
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
        platforms: v.pipe(
          v.array(v.string()),
          v.description("Platforms seen in the project's events"),
        ),
        hasUserReports: v.pipe(
          v.boolean(),
          v.description('Whether the project has received user reports'),
        ),
        environments: v.pipe(
          v.array(v.string()),
          v.description("Environments seen in the project's events"),
        ),
        latestRelease: v.pipe(
          v.nullable(
            v.object({ version: v.pipe(v.string(), v.description('Version of the release')) }),
          ),
          v.description('Latest release of the project'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
