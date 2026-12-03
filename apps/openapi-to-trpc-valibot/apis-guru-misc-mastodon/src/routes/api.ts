import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AccountSchema,
  ActivitySchema,
  AdminAccountSchema,
  AdminReportSchema,
  AnnouncementSchema,
  ApplicationSchema,
  AttachmentSchema,
  CardSchema,
  ContextSchema,
  ConversationSchema,
  EmojiSchema,
  FeaturedTagSchema,
  FilterSchema,
  IdentityProofSchema,
  InstanceSchema,
  ListSchema,
  NotificationSchema,
  PollSchema,
  PreferencesSchema,
  PushSubscriptionSchema,
  RelationshipSchema,
  ReportSchema,
  ScheduledStatusSchema,
  StatusSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiOembed: t.procedure
    .input(
      v.object({
        url: v.optional(v.string()),
        maxwidth: v.optional(v.pipe(v.number(), v.integer()), 400),
        maxheight: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProofs: t.procedure
    .input(v.partial(v.object({ provider: v.string(), username: v.string() })))
    .output(IdentityProofSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Accounts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AccountsRelationships: t.procedure
    .input(v.object({ id: v.array(v.string()) }))
    .output(v.array(RelationshipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsSearch: t.procedure
    .input(
      v.object({
        q: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer()), 40),
        resolve: v.optional(v.string()),
        following: v.optional(v.boolean()),
      }),
    )
    .output(v.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsUpdateCredentials: t.procedure.output(AccountSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AccountsVerifyCredentials: t.procedure.output(AccountSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AccountsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdBlock: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsIdFeaturedTags: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(FeaturedTagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdFollow: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsIdFollowers: t.procedure
    .input(
      v.object({
        id: v.string(),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer()), 40),
      }),
    )
    .output(v.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsIdFollowing: t.procedure
    .input(
      v.object({
        id: v.string(),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer()), 40),
      }),
    )
    .output(v.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsIdIdentityProofs: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(IdentityProofSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsIdLists: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(ListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdMute: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdNote: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdPin: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsIdStatuses: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(StatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdUnblock: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdUnfollow: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdUnmute: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdUnpin: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AdminAccounts: t.procedure
    .input(
      v.partial(
        v.object({
          local: v.boolean(),
          remote: v.boolean(),
          by_domain: v.string(),
          active: v.boolean(),
          pending: v.boolean(),
          disabled: v.boolean(),
          silenced: v.boolean(),
          suspended: v.boolean(),
          staff: v.boolean(),
          username: v.string(),
          display_name: v.string(),
          email: v.string(),
          ip: v.string(),
        }),
      ),
    )
    .output(v.array(AdminAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AdminAccountsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AdminAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AdminAccountsIdAction: t.procedure
    .input(
      v.object({
        id: v.string(),
        report_id: v.optional(
          v.pipe(
            v.string(),
            v.description('ID of an associated report that caused this action to be taken'),
          ),
        ),
        send_email_notification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether an email should be sent to the user with the above information.',
            ),
          ),
        ),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description('Additional text for clarification of why this action was taken'),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['none', 'disable', 'silence', 'suspend']),
            v.description(
              'Type of action to be taken. Enumerable oneOf: none disable silence suspend',
            ),
          ),
        ),
        warning_preset_id: v.optional(v.pipe(v.string(), v.description('ID of a preset warning'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AdminAccountsIdApprove: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AdminAccountsIdEnable: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AdminAccountsIdReject: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AdminAccountsIdUnsilence: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AdminAccountsIdUnsuspend: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AdminReports: t.procedure
    .input(
      v.partial(
        v.object({ resolved: v.boolean(), account_id: v.string(), target_account_id: v.string() }),
      ),
    )
    .output(v.array(AdminReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AdminReportsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AdminReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AdminReportsIdAssignToSelf: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AdminReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AdminReportsIdReopen: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AdminReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AdminReportsIdResolve: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AdminReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AdminReportsIdUnassign: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AdminReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Announcements: t.procedure
    .input(v.partial(v.object({ with_dismissed: v.boolean() })))
    .output(v.array(AnnouncementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AnnouncementsIdDismiss: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AnnouncementsIdReactionsName: t.procedure
    .input(v.object({ id: v.string(), name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AnnouncementsIdReactionsName: t.procedure
    .input(v.object({ id: v.string(), name: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Apps: t.procedure
    .output(
      v.partial(
        v.object({
          client_id: v.string(),
          client_secret: v.string(),
          id: v.string(),
          name: v.string(),
          redirect_uri: v.string(),
          vapid_key: v.string(),
          website: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppsVerifyCredentials: t.procedure.output(ApplicationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Blocks: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          max_id: v.string(),
          since_id: v.string(),
        }),
      ),
    )
    .output(v.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Bookmarks: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          max_id: v.string(),
          since_id: v.string(),
          min_id: v.string(),
        }),
      ),
    )
    .output(v.array(StatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Conversations: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer()), 20),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
      }),
    )
    .output(v.array(ConversationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ConversationsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ConversationsIdRead: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomEmojis: t.procedure.output(v.array(EmojiSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Directory: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer()), 40),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        order: v.optional(v.picklist(['active', 'new']), 'active'),
        local: v.optional(v.boolean()),
      }),
    )
    .output(v.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DomainBlocks: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer()),
          max_id: v.string(),
          since_id: v.string(),
        }),
      ),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DomainBlocks: t.procedure.output(v.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1DomainBlocks: t.procedure
    .input(v.object({ domain: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Endorsements: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer()), 40),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
      }),
    )
    .output(v.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Favourites: t.procedure
    .input(v.partial(v.object({ limit: v.string(), max_id: v.string(), min_id: v.string() })))
    .output(v.array(StatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FeaturedTags: t.procedure.output(v.array(FeaturedTagSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1FeaturedTags: t.procedure
    .input(v.partial(v.object({ name: v.string() })))
    .output(FeaturedTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FeaturedTagsSuggestions: t.procedure.output(v.array(FeaturedTagSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1FeaturedTagsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Filters: t.procedure.output(v.array(FilterSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Filters: t.procedure.output(FilterSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1FiltersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(FilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1FiltersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1FiltersId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1FollowRequests: t.procedure
    .input(v.object({ limit: v.optional(v.pipe(v.number(), v.integer()), 40) }))
    .output(v.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1FollowRequestsIdAuthorize: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1FollowRequestsIdReject: t.procedure
    .input(v.object({ id: v.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Instance: t.procedure.output(InstanceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1InstanceActivity: t.procedure.output(v.array(ActivitySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1InstancePeers: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Lists: t.procedure.output(v.array(ListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1Lists: t.procedure
    .input(
      v.object({
        replies_policy: v.pipe(
          v.optional(v.picklist(['followed', 'list', 'none']), 'list'),
          v.description('Enumerable oneOf followed list none. Defaults to list.'),
        ),
        title: v.optional(
          v.pipe(v.string(), v.description('The title of the list to be created.')),
        ),
      }),
    )
    .output(ListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Lists: t.procedure
    .input(
      v.object({
        replies_policy: v.pipe(
          v.optional(v.picklist(['followed', 'list', 'none']), 'list'),
          v.description('Enumerable oneOf followed list none. Defaults to list.'),
        ),
        title: v.pipe(v.string(), v.description('The title of the list to be created.')),
      }),
    )
    .output(ListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Lists: t.procedure.output(v.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ListsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ListsIdAccounts: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer()), 40),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
      }),
    )
    .output(v.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ListsIdAccounts: t.procedure
    .input(
      v.object({
        id: v.string(),
        account_ids: v.pipe(
          v.array(v.string()),
          v.description('Array of account IDs to add to the list.'),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ListsIdAccounts: t.procedure
    .input(v.object({ id: v.string(), account_ids: v.array(v.string()) }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Markers: t.procedure
    .input(v.object({ timeline: v.array(v.object({})) }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Markers: t.procedure
    .input(v.object({}))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Media: t.procedure.output(AttachmentSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1MediaId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MediaId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Mutes: t.procedure
    .input(v.partial(v.object({ limit: v.string(), max_id: v.string(), since_id: v.string() })))
    .output(v.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Notifications: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer()), 20),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
        exclude_types: v.optional(v.array(v.string())),
        account_id: v.optional(v.string()),
      }),
    )
    .output(v.array(NotificationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationsClear: t.procedure.output(v.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1NotificationsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(NotificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationsIdDismiss: t.procedure
    .input(v.object({ id: v.string() }))
    .output(NotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PollsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(PollSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PollsId: t.procedure
    .input(v.object({ id: v.string(), choices: v.array(v.string()) }))
    .output(PollSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Preferences: t.procedure.output(PreferencesSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1PushSubscription: t.procedure.output(PushSubscriptionSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1PushSubscription: t.procedure
    .input(v.object({ data: v.string() }))
    .output(PushSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PushSubscription: t.procedure
    .input(v.object({ data: v.string(), subscription: v.string() }))
    .output(PushSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PushSubscription: t.procedure.output(v.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Reports: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.string(), v.description('ID of the account to report')),
        comment: v.optional(
          v.pipe(v.string(), v.description('Reason for the report (default max 1000 characters)')),
        ),
        forward: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If the account is remote, should the report be forwarded to the remote admin?',
            ),
          ),
        ),
        status_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Array of Statuses to attach to the report, for context'),
          ),
        ),
      }),
    )
    .output(ReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ScheduledStatuses: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer()), 20),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
      }),
    )
    .output(v.array(ScheduledStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ScheduledStatusesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ScheduledStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ScheduledStatusesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        scheduled_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'ISO 8601 Datetime at which the status will be published. Must be at least 5 minutes into the future.',
            ),
          ),
        ),
      }),
    )
    .output(ScheduledStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ScheduledStatusesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Statuses: t.procedure
    .input(
      v.array(
        v.partial(
          v.object({
            in_reply_to_id: v.pipe(
              v.string(),
              v.description('ID of the status being replied to, if status is a reply'),
            ),
            language: v.pipe(v.string(), v.description('ISO 639 language code for this status.')),
            media_ids: v.pipe(
              v.array(v.string()),
              v.description(
                'Array of Attachment ids to be attached as media. If provided, `status` becomes optional, and `poll` cannot be used.',
              ),
            ),
            poll: v.array(v.object({})),
            scheduled_at: v.pipe(
              v.string(),
              v.description(
                'ISO 8601 Datetime at which to schedule a status. Providing this paramter will cause ScheduledStatus to be returned instead of Status. Must be at least 5 minutes in the future.',
              ),
            ),
            sensitive: v.pipe(
              v.boolean(),
              v.description('Mark status and attached media as sensitive?'),
            ),
            spoiler_text: v.pipe(
              v.string(),
              v.description(
                'Text to be shown as a warning or subject before the actual content. Statuses are generally collapsed behind this field.',
              ),
            ),
            status: v.pipe(
              v.string(),
              v.description(
                'Text content of the status. If `media_ids` is provided, this becomes optional. Attaching a `poll` is optional while `status` is provided.',
              ),
            ),
            visibility: v.pipe(
              v.picklist(['public', 'unlisted', 'private', 'direct']),
              v.description(
                'Visibility of the posted status. Enumerable oneOf public, unlisted, private, direct.',
              ),
            ),
          }),
        ),
      ),
    )
    .output(v.union([StatusSchema, ScheduledStatusSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatusesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(StatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1StatusesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdBookmark: t.procedure
    .input(v.object({ id: v.string() }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatusesIdContext: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdFavourite: t.procedure
    .input(v.object({ id: v.string() }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatusesIdFavouritedBy: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdMute: t.procedure
    .input(v.object({ id: v.string() }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdPin: t.procedure
    .input(v.object({ id: v.string() }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdReblog: t.procedure
    .input(
      v.object({
        id: v.string(),
        visibility: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'any visibility except limited or direct (i.e. public, unlisted, private). Defaults to public. Currently unused in UI.',
            ),
          ),
        ),
      }),
    )
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatusesIdRebloggedBy: t.procedure
    .input(v.object({ id: v.string() }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdUnbookmark: t.procedure
    .input(v.object({ id: v.string() }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdUnfavourite: t.procedure
    .input(v.object({ id: v.string() }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdUnmute: t.procedure
    .input(v.object({ id: v.string() }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdUnpin: t.procedure
    .input(v.object({ id: v.string() }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdUnreblog: t.procedure
    .input(v.object({ id: v.string() }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Suggestions: t.procedure
    .input(v.object({ limit: v.optional(v.pipe(v.number(), v.integer()), 40) }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SuggestionsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TimelinesHome: t.procedure
    .input(
      v.object({
        local: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer()), 20),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
      }),
    )
    .output(v.array(StatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TimelinesListListId: t.procedure
    .input(
      v.object({
        list_id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer()), 20),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
      }),
    )
    .output(v.array(StatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TimelinesPublic: t.procedure
    .input(
      v.object({
        local: v.optional(v.boolean(), false),
        remote: v.optional(v.boolean(), false),
        only_media: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer()), 20),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
      }),
    )
    .output(v.array(StatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TimelinesTagHashtag: t.procedure
    .input(
      v.object({
        hashtag: v.string(),
        local: v.optional(v.boolean(), false),
        remote: v.optional(v.boolean(), false),
        only_media: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer()), 20),
        max_id: v.optional(v.string()),
        since_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
      }),
    )
    .output(v.array(StatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Trends: t.procedure
    .input(v.object({ limit: v.optional(v.pipe(v.number(), v.integer()), 10) }))
    .output(v.array(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Search: t.procedure
    .input(
      v.object({
        q: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer()), 20),
        resolve: v.optional(v.string()),
        following: v.optional(v.boolean()),
        account_id: v.optional(v.string()),
        max_id: v.optional(v.string()),
        min_id: v.optional(v.string()),
        type: v.optional(v.picklist(['accounts', 'hashtags', 'statuses'])),
        exclude_unreviewed: v.optional(v.boolean()),
        offset: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.partial(
        v.object({
          accounts: v.array(AccountSchema),
          hashtags: v.array(StatusSchema),
          statuses: v.array(TagSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
