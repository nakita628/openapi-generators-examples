import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeamsOrganizationIdOrSlugTeamIdOrSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          team_id_or_slug: Schema.String,
          expand: Schema.optionalKey(Schema.String),
          collapse: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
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
          externalTeams: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                externalId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'ID of the user or team in the provider' }),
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
                'Teams in external providers, such as Slack or GitHub, that are linked to this team',
            }),
          ),
          organization: Schema.optionalKey(
            Schema.Struct({
              features: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Features enabled for the organization',
                }),
              ),
              extraOptions: Schema.optionalKey(
                Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.Unknown)).annotate(
                  { description: 'Server-wide options that the Sentry UI reads' },
                ),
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
            }).annotate({ description: 'Organization the team belongs to' }),
          ),
          projects: Schema.optionalKey(
            Schema.Array(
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
                    Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/))).annotate(
                      { description: 'ID of the uploaded avatar image, or null' },
                    ),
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
              }),
            ).annotate({ description: 'Projects the team has access to' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsOrganizationIdOrSlugTeamIdOrSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          team_id_or_slug: Schema.String,
          slug: Schema.String.check(
            Schema.isPattern(/^(?![0-9]+$)[a-z0-9_\-]+$/),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'Uniquely identifies a team. This is must be available.' }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'The name of the team.' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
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
          externalTeams: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                externalId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'ID of the user or team in the provider' }),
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
                'Teams in external providers, such as Slack or GitHub, that are linked to this team',
            }),
          ),
          organization: Schema.optionalKey(
            Schema.Struct({
              features: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Features enabled for the organization',
                }),
              ),
              extraOptions: Schema.optionalKey(
                Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.Unknown)).annotate(
                  { description: 'Server-wide options that the Sentry UI reads' },
                ),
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
            }).annotate({ description: 'Organization the team belongs to' }),
          ),
          projects: Schema.optionalKey(
            Schema.Array(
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
                    Schema.NullOr(Schema.String.check(Schema.isPattern(/^[0-9a-f]{32}$/))).annotate(
                      { description: 'ID of the uploaded avatar image, or null' },
                    ),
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
              }),
            ).annotate({ description: 'Projects the team has access to' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsOrganizationIdOrSlugTeamIdOrSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organization_id_or_slug: Schema.String, team_id_or_slug: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          team_id_or_slug: Schema.String,
          team_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the Sentry team to link to the external team.',
          }),
          external_name: Schema.String.annotate({
            description: 'The associated name for the provider.',
          }),
          provider: Schema.Literals([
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
          ]).annotate({
            description:
              'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
          }),
          integration_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The Integration ID.',
          }),
          external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The associated user ID for provider.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of the user or team in the provider' }),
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsExternalTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          team_id_or_slug: Schema.String,
          external_team_id: Schema.Number.check(Schema.isInt()),
          team_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the Sentry team to link to the external team.',
          }),
          external_name: Schema.String.annotate({
            description: 'The associated name for the provider.',
          }),
          provider: Schema.Literals([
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
          ]).annotate({
            description:
              'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
          }),
          integration_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The Integration ID.',
          }),
          external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The associated user ID for provider.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of the user or team in the provider' }),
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsExternalTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          team_id_or_slug: Schema.String,
          external_team_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsOrganizationIdOrSlugTeamIdOrSlugMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          team_id_or_slug: Schema.String,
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
            role: Schema.optionalKey(
              Schema.String.annotate({ description: 'Deprecated. Use orgRole' }),
            ),
            roleName: Schema.optionalKey(
              Schema.String.annotate({
                description: "Deprecated. Name of the member's organization role",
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
            user: Schema.Struct({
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
            }).annotate({ description: "The member's user" }),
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
            teamRole: Schema.NullOr(Schema.String).annotate({
              description:
                "ID of the member's team role, or null if the member has the minimum team role from their organization role",
            }),
            teamSlug: Schema.String.annotate({ description: 'Slug of the team' }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsOrganizationIdOrSlugTeamIdOrSlugProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          team_id_or_slug: Schema.String,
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
            latestDeploys: Schema.optionalKey(
              Schema.NullOr(
                Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.String)),
              ).annotate({
                description:
                  'Latest deploy for each environment, keyed by environment name, with its release version and finish time. Omitted when collapsed',
              }),
            ),
            options: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.Unknown).annotate({
                description:
                  'Requested project options, keyed by option name. Only included when options are requested',
              }),
            ),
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
            team: Schema.NullOr(
              Schema.Struct({
                id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                  description: 'ID of the team',
                }),
                name: Schema.String.annotate({ description: 'Name of the team' }),
                slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
                  description: 'Slug of the team',
                }),
              }),
            ).annotate({ description: 'First team with access to the project; use teams instead' }),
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
            platforms: Schema.Array(Schema.String).annotate({
              description: "Platforms seen in the project's events",
            }),
            hasUserReports: Schema.Boolean.annotate({
              description: 'Whether the project has received user reports',
            }),
            environments: Schema.Array(Schema.String).annotate({
              description: "Environments seen in the project's events",
            }),
            latestRelease: Schema.NullOr(
              Schema.Struct({
                version: Schema.String.annotate({ description: 'Version of the release' }),
              }),
            ).annotate({ description: 'Latest release of the project' }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsOrganizationIdOrSlugTeamIdOrSlugProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id_or_slug: Schema.String,
          team_id_or_slug: Schema.String,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ description: 'The name for the project.' }),
          slug: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?![0-9]+$)[a-z0-9_\-]+$/),
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ).annotate({
              description:
                'Uniquely identifies a project and is used for the interface.\n        If not provided, it is automatically generated from the name.',
            }),
          ),
          platform: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The platform for the project.' }),
          ),
          default_rules: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '\nDefaults to true where the behavior is to alert the user on every new\nissue. Setting this to false will turn this off and the user must create\ntheir own alerts to be notified of new issues.\n        ',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latestDeploys: Schema.optionalKey(
            Schema.NullOr(
              Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.String)),
            ).annotate({
              description:
                'Latest deploy for each environment, keyed by environment name, with its release version and finish time. Omitted when collapsed',
            }),
          ),
          options: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                'Requested project options, keyed by option name. Only included when options are requested',
            }),
          ),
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
          team: Schema.NullOr(
            Schema.Struct({
              id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
                description: 'ID of the team',
              }),
              name: Schema.String.annotate({ description: 'Name of the team' }),
              slug: Schema.String.check(Schema.isPattern(/^[-a-zA-Z0-9_]+$/)).annotate({
                description: 'Slug of the team',
              }),
            }),
          ).annotate({ description: 'First team with access to the project; use teams instead' }),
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
          platforms: Schema.Array(Schema.String).annotate({
            description: "Platforms seen in the project's events",
          }),
          hasUserReports: Schema.Boolean.annotate({
            description: 'Whether the project has received user reports',
          }),
          environments: Schema.Array(Schema.String).annotate({
            description: "Environments seen in the project's events",
          }),
          latestRelease: Schema.NullOr(
            Schema.Struct({
              version: Schema.String.annotate({ description: 'Version of the release' }),
            }),
          ).annotate({ description: 'Latest release of the project' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
