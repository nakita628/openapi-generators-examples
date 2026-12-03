import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        url: z.string().exactOptional(),
        maxwidth: z.int().default(400).exactOptional(),
        maxheight: z.int().exactOptional(),
      }),
    )
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProofs: t.procedure
    .input(z.object({ provider: z.string().exactOptional(), username: z.string().exactOptional() }))
    .output(IdentityProofSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Accounts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AccountsRelationships: t.procedure
    .input(z.object({ id: z.array(z.string()) }))
    .output(z.array(RelationshipSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsSearch: t.procedure
    .input(
      z.object({
        q: z.string(),
        limit: z.int().default(40).exactOptional(),
        resolve: z.string().exactOptional(),
        following: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(AccountSchema))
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
    .input(z.object({ id: z.string() }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdBlock: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsIdFeaturedTags: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(FeaturedTagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdFollow: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsIdFollowers: t.procedure
    .input(
      z.object({
        id: z.string(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
        limit: z.int().default(40).exactOptional(),
      }),
    )
    .output(z.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsIdFollowing: t.procedure
    .input(
      z.object({
        id: z.string(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
        limit: z.int().default(40).exactOptional(),
      }),
    )
    .output(z.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsIdIdentityProofs: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(IdentityProofSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsIdLists: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(ListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdMute: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdNote: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdPin: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsIdStatuses: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.array(StatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdUnblock: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdUnfollow: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdUnmute: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsIdUnpin: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AdminAccounts: t.procedure
    .input(
      z.object({
        local: z.boolean().exactOptional(),
        remote: z.boolean().exactOptional(),
        by_domain: z.string().exactOptional(),
        active: z.boolean().exactOptional(),
        pending: z.boolean().exactOptional(),
        disabled: z.boolean().exactOptional(),
        silenced: z.boolean().exactOptional(),
        suspended: z.boolean().exactOptional(),
        staff: z.boolean().exactOptional(),
        username: z.string().exactOptional(),
        display_name: z.string().exactOptional(),
        email: z.string().exactOptional(),
        ip: z.string().exactOptional(),
      }),
    )
    .output(z.array(AdminAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AdminAccountsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AdminAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AdminAccountsIdAction: t.procedure
    .input(
      z.object({
        id: z.string(),
        report_id: z
          .string()
          .meta({ description: 'ID of an associated report that caused this action to be taken' })
          .exactOptional(),
        send_email_notification: z
          .boolean()
          .meta({
            description: 'Whether an email should be sent to the user with the above information.',
          })
          .exactOptional(),
        text: z
          .string()
          .meta({ description: 'Additional text for clarification of why this action was taken' })
          .exactOptional(),
        type: z
          .enum(['none', 'disable', 'silence', 'suspend'])
          .meta({
            description:
              'Type of action to be taken. Enumerable oneOf: none disable silence suspend',
          })
          .exactOptional(),
        warning_preset_id: z
          .string()
          .meta({ description: 'ID of a preset warning' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AdminAccountsIdApprove: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AdminAccountsIdEnable: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AdminAccountsIdReject: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1AdminAccountsIdUnsilence: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AdminAccountsIdUnsuspend: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AdminReports: t.procedure
    .input(
      z.object({
        resolved: z.boolean().exactOptional(),
        account_id: z.string().exactOptional(),
        target_account_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(AdminReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AdminReportsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AdminReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AdminReportsIdAssignToSelf: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AdminReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AdminReportsIdReopen: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AdminReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AdminReportsIdResolve: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AdminReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AdminReportsIdUnassign: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AdminReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Announcements: t.procedure
    .input(z.object({ with_dismissed: z.boolean().exactOptional() }))
    .output(z.array(AnnouncementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AnnouncementsIdDismiss: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AnnouncementsIdReactionsName: t.procedure
    .input(z.object({ id: z.string(), name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AnnouncementsIdReactionsName: t.procedure
    .input(z.object({ id: z.string(), name: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Apps: t.procedure
    .output(
      z.object({
        client_id: z.string().exactOptional(),
        client_secret: z.string().exactOptional(),
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        redirect_uri: z.string().exactOptional(),
        vapid_key: z.string().exactOptional(),
        website: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppsVerifyCredentials: t.procedure.output(ApplicationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Blocks: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Bookmarks: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
        min_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(StatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Conversations: t.procedure
    .input(
      z.object({
        limit: z.int().default(20).exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
        min_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(ConversationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ConversationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ConversationsIdRead: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomEmojis: t.procedure.output(z.array(EmojiSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Directory: t.procedure
    .input(
      z.object({
        limit: z.int().default(40).exactOptional(),
        offset: z.int().default(0).exactOptional(),
        order: z.enum(['active', 'new']).default('active').exactOptional(),
        local: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DomainBlocks: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DomainBlocks: t.procedure.output(z.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1DomainBlocks: t.procedure
    .input(z.object({ domain: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Endorsements: t.procedure
    .input(
      z.object({
        limit: z.int().default(40).exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Favourites: t.procedure
    .input(
      z.object({
        limit: z.string().exactOptional(),
        max_id: z.string().exactOptional(),
        min_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(StatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FeaturedTags: t.procedure.output(z.array(FeaturedTagSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1FeaturedTags: t.procedure
    .input(z.object({ name: z.string().exactOptional() }))
    .output(FeaturedTagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FeaturedTagsSuggestions: t.procedure.output(z.array(FeaturedTagSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1FeaturedTagsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Filters: t.procedure.output(z.array(FilterSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Filters: t.procedure.output(FilterSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1FiltersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(FilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1FiltersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(FilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1FiltersId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1FollowRequests: t.procedure
    .input(z.object({ limit: z.int().default(40).exactOptional() }))
    .output(z.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1FollowRequestsIdAuthorize: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1FollowRequestsIdReject: t.procedure
    .input(z.object({ id: z.string() }))
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Instance: t.procedure.output(InstanceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1InstanceActivity: t.procedure.output(z.array(ActivitySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1InstancePeers: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Lists: t.procedure.output(z.array(ListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1Lists: t.procedure
    .input(
      z.object({
        replies_policy: z
          .enum(['followed', 'list', 'none'])
          .default('list')
          .meta({ description: 'Enumerable oneOf followed list none. Defaults to list.' })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'The title of the list to be created.' })
          .exactOptional(),
      }),
    )
    .output(ListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Lists: t.procedure
    .input(
      z.object({
        replies_policy: z
          .enum(['followed', 'list', 'none'])
          .default('list')
          .meta({ description: 'Enumerable oneOf followed list none. Defaults to list.' })
          .exactOptional(),
        title: z.string().meta({ description: 'The title of the list to be created.' }),
      }),
    )
    .output(ListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1Lists: t.procedure.output(z.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ListsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ListsIdAccounts: t.procedure
    .input(
      z.object({
        id: z.string(),
        limit: z.int().default(40).exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ListsIdAccounts: t.procedure
    .input(
      z.object({
        id: z.string(),
        account_ids: z
          .array(z.string())
          .meta({ description: 'Array of account IDs to add to the list.' }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ListsIdAccounts: t.procedure
    .input(z.object({ id: z.string(), account_ids: z.array(z.string()) }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Markers: t.procedure
    .input(z.object({ timeline: z.array(z.object({})) }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Markers: t.procedure
    .input(z.object({}))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Media: t.procedure.output(AttachmentSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1MediaId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MediaId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Mutes: t.procedure
    .input(
      z.object({
        limit: z.string().exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(AccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Notifications: t.procedure
    .input(
      z.object({
        limit: z.int().default(20).exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
        min_id: z.string().exactOptional(),
        exclude_types: z.array(z.string()).exactOptional(),
        account_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(NotificationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationsClear: t.procedure.output(z.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1NotificationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(NotificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationsIdDismiss: t.procedure
    .input(z.object({ id: z.string() }))
    .output(NotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PollsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(PollSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PollsId: t.procedure
    .input(z.object({ id: z.string(), choices: z.array(z.string()) }))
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
    .input(z.object({ data: z.string() }))
    .output(PushSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PushSubscription: t.procedure
    .input(z.object({ data: z.string(), subscription: z.string() }))
    .output(PushSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1PushSubscription: t.procedure.output(z.object({})).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Reports: t.procedure
    .input(
      z.object({
        account_id: z.string().meta({ description: 'ID of the account to report' }),
        comment: z
          .string()
          .meta({ description: 'Reason for the report (default max 1000 characters)' })
          .exactOptional(),
        forward: z
          .boolean()
          .meta({
            description:
              'If the account is remote, should the report be forwarded to the remote admin?',
          })
          .exactOptional(),
        status_ids: z
          .array(z.string())
          .meta({ description: 'Array of Statuses to attach to the report, for context' })
          .exactOptional(),
      }),
    )
    .output(ReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ScheduledStatuses: t.procedure
    .input(
      z.object({
        limit: z.int().default(20).exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
        min_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(ScheduledStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ScheduledStatusesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ScheduledStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ScheduledStatusesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        scheduled_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'ISO 8601 Datetime at which the status will be published. Must be at least 5 minutes into the future.',
          })
          .exactOptional(),
      }),
    )
    .output(ScheduledStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ScheduledStatusesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Statuses: t.procedure
    .input(
      z.array(
        z.object({
          in_reply_to_id: z
            .string()
            .meta({ description: 'ID of the status being replied to, if status is a reply' })
            .exactOptional(),
          language: z
            .string()
            .meta({ description: 'ISO 639 language code for this status.' })
            .exactOptional(),
          media_ids: z
            .array(z.string())
            .meta({
              description:
                'Array of Attachment ids to be attached as media. If provided, `status` becomes optional, and `poll` cannot be used.',
            })
            .exactOptional(),
          poll: z.array(z.object({})).exactOptional(),
          scheduled_at: z
            .string()
            .meta({
              description:
                'ISO 8601 Datetime at which to schedule a status. Providing this paramter will cause ScheduledStatus to be returned instead of Status. Must be at least 5 minutes in the future.',
            })
            .exactOptional(),
          sensitive: z
            .boolean()
            .meta({ description: 'Mark status and attached media as sensitive?' })
            .exactOptional(),
          spoiler_text: z
            .string()
            .meta({
              description:
                'Text to be shown as a warning or subject before the actual content. Statuses are generally collapsed behind this field.',
            })
            .exactOptional(),
          status: z
            .string()
            .meta({
              description:
                'Text content of the status. If `media_ids` is provided, this becomes optional. Attaching a `poll` is optional while `status` is provided.',
            })
            .exactOptional(),
          visibility: z
            .enum(['public', 'unlisted', 'private', 'direct'])
            .meta({
              description:
                'Visibility of the posted status. Enumerable oneOf public, unlisted, private, direct.',
            })
            .exactOptional(),
        }),
      ),
    )
    .output(z.xor([StatusSchema, ScheduledStatusSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatusesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(StatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1StatusesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdBookmark: t.procedure
    .input(z.object({ id: z.string() }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatusesIdContext: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdFavourite: t.procedure
    .input(z.object({ id: z.string() }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatusesIdFavouritedBy: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdMute: t.procedure
    .input(z.object({ id: z.string() }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdPin: t.procedure
    .input(z.object({ id: z.string() }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdReblog: t.procedure
    .input(
      z.object({
        id: z.string(),
        visibility: z
          .string()
          .meta({
            description:
              'any visibility except limited or direct (i.e. public, unlisted, private). Defaults to public. Currently unused in UI.',
          })
          .exactOptional(),
      }),
    )
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1StatusesIdRebloggedBy: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdUnbookmark: t.procedure
    .input(z.object({ id: z.string() }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdUnfavourite: t.procedure
    .input(z.object({ id: z.string() }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdUnmute: t.procedure
    .input(z.object({ id: z.string() }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdUnpin: t.procedure
    .input(z.object({ id: z.string() }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1StatusesIdUnreblog: t.procedure
    .input(z.object({ id: z.string() }))
    .output(StatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Suggestions: t.procedure
    .input(z.object({ limit: z.int().default(40).exactOptional() }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1SuggestionsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TimelinesHome: t.procedure
    .input(
      z.object({
        local: z.boolean().default(false).exactOptional(),
        limit: z.int().default(20).exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
        min_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(StatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TimelinesListListId: t.procedure
    .input(
      z.object({
        list_id: z.string(),
        limit: z.int().default(20).exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
        min_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(StatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TimelinesPublic: t.procedure
    .input(
      z.object({
        local: z.boolean().default(false).exactOptional(),
        remote: z.boolean().default(false).exactOptional(),
        only_media: z.boolean().default(false).exactOptional(),
        limit: z.int().default(20).exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
        min_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(StatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TimelinesTagHashtag: t.procedure
    .input(
      z.object({
        hashtag: z.string(),
        local: z.boolean().default(false).exactOptional(),
        remote: z.boolean().default(false).exactOptional(),
        only_media: z.boolean().default(false).exactOptional(),
        limit: z.int().default(20).exactOptional(),
        max_id: z.string().exactOptional(),
        since_id: z.string().exactOptional(),
        min_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(StatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Trends: t.procedure
    .input(z.object({ limit: z.int().default(10).exactOptional() }))
    .output(z.array(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2Search: t.procedure
    .input(
      z.object({
        q: z.string(),
        limit: z.int().default(20).exactOptional(),
        resolve: z.string().exactOptional(),
        following: z.boolean().exactOptional(),
        account_id: z.string().exactOptional(),
        max_id: z.string().exactOptional(),
        min_id: z.string().exactOptional(),
        type: z.enum(['accounts', 'hashtags', 'statuses']).exactOptional(),
        exclude_unreviewed: z.boolean().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        accounts: z.array(AccountSchema).exactOptional(),
        hashtags: z.array(StatusSchema).exactOptional(),
        statuses: z.array(TagSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
