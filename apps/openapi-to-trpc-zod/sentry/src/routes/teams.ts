import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeamsOrganizationIdOrSlugTeamIdOrSlug: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        team_id_or_slug: z.string(),
        expand: z.string().exactOptional(),
        collapse: z.string().exactOptional(),
      }),
    )
    .output(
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
        externalTeams: z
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
              'Teams in external providers, such as Slack or GitHub, that are linked to this team',
          })
          .exactOptional(),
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
          .meta({ description: 'Organization the team belongs to' })
          .exactOptional(),
        projects: z
          .array(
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
              features: z
                .array(z.string())
                .meta({ description: 'Features enabled for the project' }),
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
              hasMonitors: z
                .boolean()
                .meta({ description: 'Whether the project has cron monitors' }),
              hasNewFeedbacks: z
                .boolean()
                .meta({
                  description:
                    'Whether the project has sent user feedback from the user feedback widget',
                }),
              hasProfiles: z
                .boolean()
                .meta({ description: 'Whether the project has sent profiles' }),
              hasReplays: z.boolean().meta({ description: 'Whether the project has sent replays' }),
              hasSessions: z
                .boolean()
                .meta({ description: 'Whether the project has sent sessions' }),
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
            }),
          )
          .meta({ description: 'Projects the team has access to' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsOrganizationIdOrSlugTeamIdOrSlug: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        team_id_or_slug: z.string(),
        slug: z
          .string()
          .regex(/^(?![0-9]+$)[a-z0-9_\-]+$/)
          .max(50)
          .meta({ description: 'Uniquely identifies a team. This is must be available.' }),
        name: z.string().max(64).meta({ description: 'The name of the team.' }).exactOptional(),
      }),
    )
    .output(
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
        externalTeams: z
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
              'Teams in external providers, such as Slack or GitHub, that are linked to this team',
          })
          .exactOptional(),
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
          .meta({ description: 'Organization the team belongs to' })
          .exactOptional(),
        projects: z
          .array(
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
              features: z
                .array(z.string())
                .meta({ description: 'Features enabled for the project' }),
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
              hasMonitors: z
                .boolean()
                .meta({ description: 'Whether the project has cron monitors' }),
              hasNewFeedbacks: z
                .boolean()
                .meta({
                  description:
                    'Whether the project has sent user feedback from the user feedback widget',
                }),
              hasProfiles: z
                .boolean()
                .meta({ description: 'Whether the project has sent profiles' }),
              hasReplays: z.boolean().meta({ description: 'Whether the project has sent replays' }),
              hasSessions: z
                .boolean()
                .meta({ description: 'Whether the project has sent sessions' }),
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
            }),
          )
          .meta({ description: 'Projects the team has access to' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsOrganizationIdOrSlugTeamIdOrSlug: t.procedure
    .input(z.object({ organization_id_or_slug: z.string(), team_id_or_slug: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeams: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        team_id_or_slug: z.string(),
        team_id: z
          .int()
          .meta({ description: 'ID of the Sentry team to link to the external team.' }),
        external_name: z.string().meta({ description: 'The associated name for the provider.' }),
        provider: z
          .enum([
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
          ])
          .meta({
            description:
              'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
          }),
        integration_id: z.int().meta({ description: 'The Integration ID.' }),
        external_id: z
          .string()
          .nullable()
          .meta({ description: 'The associated user ID for provider.' })
          .exactOptional(),
      }),
    )
    .output(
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
          .meta({ description: 'Name of the user or team in the provider, such as @octocat' }),
        integrationId: z
          .string()
          .meta({ description: 'ID of the integration the mapping belongs to' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsExternalTeamId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        team_id_or_slug: z.string(),
        external_team_id: z.int(),
        team_id: z
          .int()
          .meta({ description: 'ID of the Sentry team to link to the external team.' }),
        external_name: z.string().meta({ description: 'The associated name for the provider.' }),
        provider: z
          .enum([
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
          ])
          .meta({
            description:
              'The provider of the external actor.\n\n* `github`\n* `github_enterprise`\n* `jira_server`\n* `slack`\n* `slack_staging`\n* `perforce`\n* `gitlab`\n* `cursor_origin`\n* `msteams`\n* `custom_scm`',
          }),
        integration_id: z.int().meta({ description: 'The Integration ID.' }),
        external_id: z
          .string()
          .nullable()
          .meta({ description: 'The associated user ID for provider.' })
          .exactOptional(),
      }),
    )
    .output(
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
          .meta({ description: 'Name of the user or team in the provider, such as @octocat' }),
        integrationId: z
          .string()
          .meta({ description: 'ID of the integration the mapping belongs to' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsOrganizationIdOrSlugTeamIdOrSlugExternalTeamsExternalTeamId: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        team_id_or_slug: z.string(),
        external_team_id: z.int(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsOrganizationIdOrSlugTeamIdOrSlugMembers: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        team_id_or_slug: z.string(),
        cursor: z.string().min(1).exactOptional(),
      }),
    )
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
          role: z.string().meta({ description: 'Deprecated. Use orgRole' }).exactOptional(),
          roleName: z
            .string()
            .meta({ description: "Deprecated. Name of the member's organization role" })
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
            .meta({ description: "The member's user" }),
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
          teamRole: z
            .string()
            .nullable()
            .meta({
              description:
                "ID of the member's team role, or null if the member has the minimum team role from their organization role",
            }),
          teamSlug: z.string().meta({ description: 'Slug of the team' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsOrganizationIdOrSlugTeamIdOrSlugProjects: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        team_id_or_slug: z.string(),
        cursor: z.string().min(1).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          latestDeploys: z
            .record(z.string(), z.record(z.string(), z.string()))
            .nullable()
            .meta({
              description:
                'Latest deploy for each environment, keyed by environment name, with its release version and finish time. Omitted when collapsed',
            })
            .exactOptional(),
          options: z
            .record(z.string(), z.any())
            .meta({
              description:
                'Requested project options, keyed by option name. Only included when options are requested',
            })
            .exactOptional(),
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
            .meta({ description: 'Whether the project has sent database spans used by Insights' }),
          hasInsightsAssets: z
            .boolean()
            .meta({ description: 'Whether the project has sent asset spans used by Insights' }),
          hasInsightsAppStart: z
            .boolean()
            .meta({ description: 'Whether the project has sent app start spans used by Insights' }),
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
            .nullable()
            .meta({ description: 'First team with access to the project; use teams instead' }),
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
          platforms: z
            .array(z.string())
            .meta({ description: "Platforms seen in the project's events" }),
          hasUserReports: z
            .boolean()
            .meta({ description: 'Whether the project has received user reports' }),
          environments: z
            .array(z.string())
            .meta({ description: "Environments seen in the project's events" }),
          latestRelease: z
            .object({ version: z.string().meta({ description: 'Version of the release' }) })
            .nullable()
            .meta({ description: 'Latest release of the project' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamsOrganizationIdOrSlugTeamIdOrSlugProjects: t.procedure
    .input(
      z.object({
        organization_id_or_slug: z.string(),
        team_id_or_slug: z.string(),
        name: z.string().max(50).meta({ description: 'The name for the project.' }),
        slug: z
          .string()
          .regex(/^(?![0-9]+$)[a-z0-9_\-]+$/)
          .max(100)
          .nullable()
          .meta({
            description:
              'Uniquely identifies a project and is used for the interface.\n        If not provided, it is automatically generated from the name.',
          })
          .exactOptional(),
        platform: z
          .string()
          .nullable()
          .meta({ description: 'The platform for the project.' })
          .exactOptional(),
        default_rules: z
          .boolean()
          .meta({
            description:
              '\nDefaults to true where the behavior is to alert the user on every new\nissue. Setting this to false will turn this off and the user must create\ntheir own alerts to be notified of new issues.\n        ',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        latestDeploys: z
          .record(z.string(), z.record(z.string(), z.string()))
          .nullable()
          .meta({
            description:
              'Latest deploy for each environment, keyed by environment name, with its release version and finish time. Omitted when collapsed',
          })
          .exactOptional(),
        options: z
          .record(z.string(), z.any())
          .meta({
            description:
              'Requested project options, keyed by option name. Only included when options are requested',
          })
          .exactOptional(),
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
          .nullable()
          .meta({ description: 'First team with access to the project; use teams instead' }),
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
        platforms: z
          .array(z.string())
          .meta({ description: "Platforms seen in the project's events" }),
        hasUserReports: z
          .boolean()
          .meta({ description: 'Whether the project has received user reports' }),
        environments: z
          .array(z.string())
          .meta({ description: "Environments seen in the project's events" }),
        latestRelease: z
          .object({ version: z.string().meta({ description: 'Version of the release' }) })
          .nullable()
          .meta({ description: 'Latest release of the project' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
