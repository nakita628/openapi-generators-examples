import { os } from '@orpc/server'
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

export const getApiOembed = os
  .route({
    method: 'GET',
    path: '/api/oembed',
    description: 'OEmbed as JSON',
    successDescription: 'Success',
  })
  .input(
    z.object({
      url: z.string().exactOptional(),
      maxwidth: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(400)
        .exactOptional(),
      maxheight: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(CardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProofs = os
  .route({
    method: 'GET',
    path: '/api/proofs',
    description: 'View identity proof',
    successDescription: 'Success',
  })
  .input(z.object({ provider: z.string().exactOptional(), username: z.string().exactOptional() }))
  .output(IdentityProofSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Accounts = os
  .route({
    method: 'POST',
    path: '/api/v1/accounts',
    tags: ['TODOSecurity', 'accounts'],
    description:
      'Creates a user and account records. Returns an account access token for the app that initiated the request. The app should save this token for later, and should wait for the user to confirm their account by clicking a link in their email inbox.',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AccountsRelationships = os
  .route({
    method: 'GET',
    path: '/api/v1/accounts/relationships',
    tags: ['accounts'],
    description: 'Sets a private note on a user.',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .output(z.array(RelationshipSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AccountsSearch = os
  .route({
    method: 'GET',
    path: '/api/v1/accounts/search',
    tags: ['accounts'],
    description: 'Search for matching accounts by username or display name.',
    successDescription: 'Accounts matching `q` in username or display name',
  })
  .input(
    z.object({
      q: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(40)
        .exactOptional(),
      resolve: z.string().exactOptional(),
      following: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(AccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiV1AccountsUpdateCredentials = os
  .route({
    method: 'PATCH',
    path: '/api/v1/accounts/update_credentials',
    tags: ['accounts'],
    description: "Update the user's display and preferences.",
    successDescription:
      'You should use `accounts/verify_credentials` to first obtain plaintext representations from within the `source` parameter, then allow the user to edit these plaintext representations before submitting them through this API. The server will generate the corresponding HTML.',
  })
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AccountsVerifyCredentials = os
  .route({
    method: 'GET',
    path: '/api/v1/accounts/verify_credentials',
    tags: ['accounts'],
    description: 'Test to make sure that the user token works.',
    successDescription:
      'Note the extra `source` property, which is not visible on accounts other than your own. Also note that plain-text is used within `source` and HTML is used for their corresponding properties such as `note` and `fields`.',
  })
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AccountsId = os
  .route({
    method: 'GET',
    path: '/api/v1/accounts/{id}',
    tags: ['accounts'],
    successDescription:
      'Account record will be returned. Note that `acct` of local users does not include the domain name.',
  })
  .input(z.object({ id: z.string() }))
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AccountsIdBlock = os
  .route({
    method: 'POST',
    path: '/api/v1/accounts/{id}/block',
    tags: ['accounts'],
    description:
      'Block the given account. Clients should filter statuses from this account if received (e.g. due to a boost in the Home timeline).',
    successDescription: 'Successfully blocked, or account was already blocked',
  })
  .input(z.object({ id: z.string() }))
  .output(RelationshipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AccountsIdFeaturedTags = os
  .route({
    method: 'GET',
    path: '/api/v1/accounts/{id}/featured_tags',
    tags: ['accounts'],
    description: 'Tags featured by this account.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(z.array(FeaturedTagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AccountsIdFollow = os
  .route({
    method: 'POST',
    path: '/api/v1/accounts/{id}/follow',
    tags: ['accounts'],
    description:
      'Follow the given account. Can also be used to update whether to show reblogs or enable notifications.',
    successDescription: 'Successfully followed, or account was already followed',
  })
  .input(z.object({ id: z.string() }))
  .output(RelationshipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AccountsIdFollowers = os
  .route({
    method: 'GET',
    path: '/api/v1/accounts/{id}/followers',
    tags: ['accounts'],
    description:
      'Accounts which follow the given account, if network is not hidden by the account owner.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.string(),
      max_id: z.string().exactOptional(),
      since_id: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(40)
        .exactOptional(),
    }),
  )
  .output(z.array(AccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AccountsIdFollowing = os
  .route({
    method: 'GET',
    path: '/api/v1/accounts/{id}/following',
    tags: ['accounts'],
    description:
      'Accounts which the given account is following, if network is not hidden by the account owner.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.string(),
      max_id: z.string().exactOptional(),
      since_id: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(40)
        .exactOptional(),
    }),
  )
  .output(z.array(AccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AccountsIdIdentityProofs = os
  .route({
    method: 'GET',
    path: '/api/v1/accounts/{id}/identity_proofs',
    tags: ['accounts'],
    description: 'Array of IdentityProof',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(z.array(IdentityProofSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AccountsIdLists = os
  .route({
    method: 'GET',
    path: '/api/v1/accounts/{id}/lists',
    tags: ['accounts'],
    description: 'User lists that you have added this account to.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(z.array(ListSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AccountsIdMute = os
  .route({
    method: 'POST',
    path: '/api/v1/accounts/{id}/mute',
    tags: ['accounts'],
    description:
      'Mute the given account. Clients should filter statuses and notifications from this account, if received (e.g. due to a boost in the Home timeline).',
    successDescription:
      'Successfully muted, or account was already muted. Note that you can call this API method again with notifications=false to update the relationship so that only statuses are muted.',
  })
  .input(z.object({ id: z.string() }))
  .output(RelationshipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AccountsIdNote = os
  .route({
    method: 'POST',
    path: '/api/v1/accounts/{id}/note',
    tags: ['accounts'],
    description: 'Sets a private note on a user.',
    successDescription: 'Successfully unmuted, or account was already unmuted.',
  })
  .input(z.object({ id: z.string() }))
  .output(RelationshipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AccountsIdPin = os
  .route({
    method: 'POST',
    path: '/api/v1/accounts/{id}/pin',
    tags: ['accounts'],
    description:
      "Add the given account to the user's featured profiles. (Featured profiles are currently shown on the user's own public profile.)",
    successDescription: 'Successfully unmuted, or account was already unmuted.',
  })
  .input(z.object({ id: z.string() }))
  .output(RelationshipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AccountsIdStatuses = os
  .route({
    method: 'GET',
    path: '/api/v1/accounts/{id}/statuses',
    tags: ['accounts'],
    description: 'Statuses posted to the given account.',
    successDescription:
      'Statuses posted to the given account. Public (for public statuses only), or user token + read:statuses (for private statuses the user is authorized to see)',
  })
  .input(z.object({ id: z.string() }))
  .output(z.array(StatusSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AccountsIdUnblock = os
  .route({
    method: 'POST',
    path: '/api/v1/accounts/{id}/unblock',
    tags: ['accounts'],
    description:
      'Block the given account. Clients should filter statuses from this account if received (e.g. due to a boost in the Home timeline).',
    successDescription: 'Successfully unblocked, or account was already not blocked',
  })
  .input(z.object({ id: z.string() }))
  .output(RelationshipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AccountsIdUnfollow = os
  .route({
    method: 'POST',
    path: '/api/v1/accounts/{id}/unfollow',
    tags: ['accounts'],
    description: 'Unfollow the given account.',
    successDescription: 'Successfully unfollowed, or account was already not followed',
  })
  .input(z.object({ id: z.string() }))
  .output(RelationshipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AccountsIdUnmute = os
  .route({
    method: 'POST',
    path: '/api/v1/accounts/{id}/unmute',
    tags: ['accounts'],
    description: 'Unmute the given account.',
    successDescription: 'Successfully unmuted, or account was already unmuted.',
  })
  .input(z.object({ id: z.string() }))
  .output(RelationshipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AccountsIdUnpin = os
  .route({
    method: 'POST',
    path: '/api/v1/accounts/{id}/unpin',
    tags: ['accounts'],
    description: "Remove the given account from the user's featured profiles.",
    successDescription: 'Successfully unmuted, or account was already unmuted.',
  })
  .input(z.object({ id: z.string() }))
  .output(RelationshipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AdminAccounts = os
  .route({
    method: 'GET',
    path: '/api/v1/admin/accounts',
    description:
      'View accounts matching certain criteria for filtering, up to 100 at a time. Pagination may be done with the HTTP Link header in the response.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      local: z.stringbool().exactOptional(),
      remote: z.stringbool().exactOptional(),
      by_domain: z.string().exactOptional(),
      active: z.stringbool().exactOptional(),
      pending: z.stringbool().exactOptional(),
      disabled: z.stringbool().exactOptional(),
      silenced: z.stringbool().exactOptional(),
      suspended: z.stringbool().exactOptional(),
      staff: z.stringbool().exactOptional(),
      username: z.string().exactOptional(),
      display_name: z.string().exactOptional(),
      email: z.string().exactOptional(),
      ip: z.string().exactOptional(),
    }),
  )
  .output(z.array(AdminAccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AdminAccountsId = os
  .route({
    method: 'GET',
    path: '/api/v1/admin/accounts/{id}',
    description: 'View admin-level information about the given account.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(AdminAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AdminAccountsIdAction = os
  .route({
    method: 'POST',
    path: '/api/v1/admin/accounts/{id}/action',
    description:
      'Perform an action against an account and log this action in the moderation history.',
    successDescription: 'Success',
  })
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
          description: 'Type of action to be taken. Enumerable oneOf: none disable silence suspend',
        })
        .exactOptional(),
      warning_preset_id: z.string().meta({ description: 'ID of a preset warning' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AdminAccountsIdApprove = os
  .route({
    method: 'POST',
    path: '/api/v1/admin/accounts/{id}/approve',
    description: 'Approve the given local account if it is currently pending approval.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AdminAccountsIdEnable = os
  .route({
    method: 'POST',
    path: '/api/v1/admin/accounts/{id}/enable',
    description: 'Re-enable a local account whose login is currently disabled.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AdminAccountsIdReject = os
  .route({
    method: 'POST',
    path: '/api/v1/admin/accounts/{id}/reject',
    description: 'Reject the given local account if it is currently pending approval.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AdminAccountsIdUnsilence = os
  .route({
    method: 'POST',
    path: '/api/v1/admin/accounts/{id}/unsilence',
    description: 'Unsilence a currently silenced account.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AdminAccountsIdUnsuspend = os
  .route({
    method: 'POST',
    path: '/api/v1/admin/accounts/{id}/unsuspend',
    description: 'Unsuspend a currently suspended account.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AdminReports = os
  .route({
    method: 'GET',
    path: '/api/v1/admin/reports',
    description: 'View all reports. Pagination may be done with HTTP Link header in the response.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      resolved: z.stringbool().exactOptional(),
      account_id: z.string().exactOptional(),
      target_account_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(AdminReportSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AdminReportsId = os
  .route({
    method: 'GET',
    path: '/api/v1/admin/reports/{id}',
    description: 'View information about the report with the given ID.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(AdminReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AdminReportsIdAssignToSelf = os
  .route({
    method: 'POST',
    path: '/api/v1/admin/reports/{id}/assign_to_self',
    description: 'Claim the handling of this report to yourself.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(AdminReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AdminReportsIdReopen = os
  .route({
    method: 'POST',
    path: '/api/v1/admin/reports/{id}/reopen',
    description: 'Mark a report as resolved with no further action taken.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(AdminReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AdminReportsIdResolve = os
  .route({
    method: 'POST',
    path: '/api/v1/admin/reports/{id}/resolve',
    description: 'Mark a report as resolved with no further action taken.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(AdminReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AdminReportsIdUnassign = os
  .route({
    method: 'POST',
    path: '/api/v1/admin/reports/{id}/unassign',
    description: 'Unassign a report so that someone else can claim it.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(AdminReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Announcements = os
  .route({
    method: 'GET',
    path: '/api/v1/announcements',
    description: 'See all currently active announcements set by admins.',
    successDescription: 'Success',
  })
  .input(z.object({ with_dismissed: z.stringbool().exactOptional() }))
  .output(z.array(AnnouncementSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1AnnouncementsIdDismiss = os
  .route({
    method: 'POST',
    path: '/api/v1/announcements/{id}/dismiss',
    description: 'Allows a user to mark the announcement as read.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1AnnouncementsIdReactionsName = os
  .route({
    method: 'PUT',
    path: '/api/v1/announcements/{id}/reactions/{name}',
    description: 'Allows a user to mark the announcement as read.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string(), name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1AnnouncementsIdReactionsName = os
  .route({
    method: 'DELETE',
    path: '/api/v1/announcements/{id}/reactions/{name}',
    description: 'Undo a react emoji to an announcement.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string(), name: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Apps = os
  .route({
    method: 'POST',
    path: '/api/v1/apps',
    tags: ['apps'],
    description: 'Create a new application to obtain OAuth2 credentials.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1AppsVerifyCredentials = os
  .route({
    method: 'GET',
    path: '/api/v1/apps/verify_credentials',
    tags: ['apps'],
    description: "Confirm that the app's OAuth2 credentials work.",
    successDescription:
      'If the Authorization header was provided with a valid token, you should see your app returned as an Application entity.',
  })
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Blocks = os
  .route({
    method: 'GET',
    path: '/api/v1/blocks',
    description: 'Get blocked users.',
    successDescription: 'success',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      max_id: z.string().exactOptional(),
      since_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(AccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Bookmarks = os
  .route({
    method: 'GET',
    path: '/api/v1/bookmarks',
    description: 'Statuses the user has bookmarked.',
    successDescription: 'success',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      max_id: z.string().exactOptional(),
      since_id: z.string().exactOptional(),
      min_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(StatusSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Conversations = os
  .route({
    method: 'GET',
    path: '/api/v1/conversations',
    description: 'Show conversation.',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      max_id: z.string().exactOptional(),
      since_id: z.string().exactOptional(),
      min_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(ConversationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ConversationsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/conversations/{id}',
    description: 'Remove converstation',
    successDescription: 'Success.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ConversationsIdRead = os
  .route({
    method: 'POST',
    path: '/api/v1/conversations/{id}/read',
    description: 'Remove converstation',
    successDescription: 'The value of unread has been changed to false..',
  })
  .input(z.object({ id: z.string() }))
  .output(ConversationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1CustomEmojis = os
  .route({
    method: 'GET',
    path: '/api/v1/custom_emojis',
    description: 'Returns custom emojis that are available on the server.',
    successDescription: 'List of Emojis',
  })
  .output(z.array(EmojiSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Directory = os
  .route({
    method: 'GET',
    path: '/api/v1/directory',
    description: 'List accounts visible in the directory.',
    successDescription: 'List of accounts',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(40)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      order: z.enum(['active', 'new']).default('active').exactOptional(),
      local: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(AccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1DomainBlocks = os
  .route({
    method: 'GET',
    path: '/api/v1/domain_blocks',
    description: 'View domains the user has blocked.',
    successDescription: 'success',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      max_id: z.string().exactOptional(),
      since_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1DomainBlocks = os
  .route({
    method: 'POST',
    path: '/api/v1/domain_blocks',
    description:
      '"Block a domain to:\n- hide all public posts from it\n- hide all notifications from it\n- remove all followers from it\n- prevent following new users from it (but does not remove existing follows)"\n',
    successDescription: 'success',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1DomainBlocks = os
  .route({
    method: 'DELETE',
    path: '/api/v1/domain_blocks',
    description: "Remove a domain block, if it exists in the user's array of blocked domains.",
    successDescription: 'success',
  })
  .input(z.object({ domain: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Endorsements = os
  .route({
    method: 'GET',
    path: '/api/v1/endorsements',
    description: 'Accounts that the user is currently featuring on their profile.',
    successDescription:
      'Success. Because endorsement ids are private, you must parse the HTTP Link header to find next and previous pages.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(40)
        .exactOptional(),
      max_id: z.string().exactOptional(),
      since_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(AccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Favourites = os
  .route({
    method: 'GET',
    path: '/api/v1/favourites',
    description: 'Statuses the user has favourited.',
    successDescription: 'success',
  })
  .input(
    z.object({
      limit: z.string().exactOptional(),
      max_id: z.string().exactOptional(),
      min_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(StatusSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1FeaturedTags = os
  .route({
    method: 'GET',
    path: '/api/v1/featured_tags',
    description: 'View your featured tags.',
    successDescription: 'Success.',
  })
  .output(z.array(FeaturedTagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1FeaturedTags = os
  .route({
    method: 'POST',
    path: '/api/v1/featured_tags',
    description: 'Create a feature a tag.',
    successDescription: 'Success.',
  })
  .input(z.object({ name: z.string().exactOptional() }))
  .output(FeaturedTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1FeaturedTagsSuggestions = os
  .route({
    method: 'GET',
    path: '/api/v1/featured_tags/suggestions',
    description: 'Shows your 10 most-used tags, with usage history for the past week.',
    successDescription: 'Success.',
  })
  .output(z.array(FeaturedTagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1FeaturedTagsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/featured_tags/{id}',
    description: 'Unfeature a tag',
    successDescription:
      'An empty object will be returned if the featured tag was successfully deleted.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Filters = os
  .route({
    method: 'GET',
    path: '/api/v1/filters',
    successDescription: 'Excerpts of various filters in different contexts.',
  })
  .output(z.array(FilterSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Filters = os
  .route({
    method: 'POST',
    path: '/api/v1/filters',
    successDescription: 'The newly-created filter will be returned.',
  })
  .output(FilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1FiltersId = os
  .route({
    method: 'GET',
    path: '/api/v1/filters/{id}',
    description: 'Get one filter.',
    successDescription: 'Filter returned successfully.',
  })
  .input(z.object({ id: z.string() }))
  .output(FilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1FiltersId = os
  .route({
    method: 'PUT',
    path: '/api/v1/filters/{id}',
    description: 'Update a filter.',
    successDescription: 'Filter updated successfully.',
  })
  .input(z.object({ id: z.string() }))
  .output(FilterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1FiltersId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/filters/{id}',
    description: 'Delete a filter.',
    successDescription:
      'The filter has been deleted successfully, so an empty object will be returned.',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1FollowRequests = os
  .route({
    method: 'GET',
    path: '/api/v1/follow_requests',
    description: 'Pending Follows',
    successDescription: 'Accounts that are requesting a follow.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(40)
        .exactOptional(),
    }),
  )
  .output(z.array(AccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1FollowRequestsIdAuthorize = os
  .route({
    method: 'POST',
    path: '/api/v1/follow_requests/{id}/authorize',
    description: 'Accept Follow',
    successDescription:
      'Your Relationship with this account should be updated so that you are followed_by this account.',
  })
  .input(z.object({ id: z.string() }))
  .output(RelationshipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1FollowRequestsIdReject = os
  .route({
    method: 'POST',
    path: '/api/v1/follow_requests/{id}/reject',
    description: 'Accept Follow',
    successDescription: 'Your Relationship with this Account should be unchanged.',
  })
  .input(z.object({ id: z.string() }))
  .output(RelationshipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Instance = os
  .route({
    method: 'GET',
    path: '/api/v1/instance',
    description: 'Information about the server.',
    successDescription: 'Result',
  })
  .output(InstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1InstanceActivity = os
  .route({
    method: 'GET',
    path: '/api/v1/instance/activity',
    description: 'Instance activity over the last 3 months, binned weekly.',
    successDescription: 'Domains that this instance is aware of.',
  })
  .output(z.array(ActivitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1InstancePeers = os
  .route({
    method: 'GET',
    path: '/api/v1/instance/peers',
    description: 'Information about the server.',
    successDescription: 'Domains that this instance is aware of.',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Lists = os
  .route({
    method: 'GET',
    path: '/api/v1/lists',
    description: 'Fetch all lists that the user owns.',
    successDescription: 'Use id as a parameter for related API calls.',
  })
  .output(z.array(ListSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Lists = os
  .route({
    method: 'POST',
    path: '/api/v1/lists',
    description: 'Create a new list.',
    successDescription: 'A list was created successfully',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1Lists = os
  .route({
    method: 'PUT',
    path: '/api/v1/lists',
    description: 'Change the title of a list, or which replies to show.',
    successDescription: 'A list was updated successfully',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1Lists = os
  .route({
    method: 'DELETE',
    path: '/api/v1/lists',
    description: 'Delete a list',
    successDescription: 'A list was deleted successfully',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ListsId = os
  .route({
    method: 'GET',
    path: '/api/v1/lists/{id}',
    description: 'Remove converstation',
    successDescription: 'The value of unread has been changed to false..',
  })
  .input(z.object({ id: z.string() }))
  .output(ListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ListsIdAccounts = os
  .route({
    method: 'GET',
    path: '/api/v1/lists/{id}/accounts',
    description: 'View accounts in List',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(40)
        .exactOptional(),
      max_id: z.string().exactOptional(),
      since_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(AccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1ListsIdAccounts = os
  .route({
    method: 'POST',
    path: '/api/v1/lists/{id}/accounts',
    description:
      'Add accounts to the given list. Note that the user must be following these accounts.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.string(),
      account_ids: z
        .array(z.string())
        .meta({ description: 'Array of account IDs to add to the list.' }),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ListsIdAccounts = os
  .route({
    method: 'DELETE',
    path: '/api/v1/lists/{id}/accounts',
    description: 'Remove accounts from the given list.',
    successDescription:
      'Account was successfully removed from the list, or it was already not in the list.',
  })
  .input(
    z.object({
      id: z.string(),
      account_ids: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      ),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Markers = os
  .route({
    method: 'GET',
    path: '/api/v1/markers',
    description: 'Get saved timeline position',
    successDescription:
      'Account was successfully removed from the list, or it was already not in the list.',
  })
  .input(
    z.object({
      timeline: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.object({})),
      ),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Markers = os
  .route({
    method: 'POST',
    path: '/api/v1/markers',
    description: 'Get saved timeline position',
    successDescription:
      'Account was successfully removed from the list, or it was already not in the list.',
  })
  .input(z.object({}))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Media = os
  .route({
    method: 'POST',
    path: '/api/v1/media',
    description: 'Creates an attachment to be used with a new status.',
    successDescription:
      'Attachment created successfully. Note that the Attachment will be created even if the file is not understood correctly.',
  })
  .output(AttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1MediaId = os
  .route({
    method: 'GET',
    path: '/api/v1/media/{id}',
    description: 'Get an attachement.',
    successDescription:
      'Attachment created successfully. Note that the Attachment will be created even if the file is not understood correctly.',
  })
  .input(z.object({ id: z.string() }))
  .output(AttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1MediaId = os
  .route({
    method: 'POST',
    path: '/api/v1/media/{id}',
    description: 'Update an Attachment, before it is attached to a status and posted.',
    successDescription: 'Attachment updated successfully.',
  })
  .input(z.object({ id: z.string() }))
  .output(AttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Mutes = os
  .route({
    method: 'GET',
    path: '/api/v1/mutes',
    description: 'Accounts the user has muted.',
    successDescription: 'success',
  })
  .input(
    z.object({
      limit: z.string().exactOptional(),
      max_id: z.string().exactOptional(),
      since_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(AccountSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Notifications = os
  .route({
    method: 'GET',
    path: '/api/v1/notifications',
    description:
      'Notifications concerning the user. This API returns Link headers containing links to the next/previous page. However, the links can also be constructed dynamically using query params and id values.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      max_id: z.string().exactOptional(),
      since_id: z.string().exactOptional(),
      min_id: z.string().exactOptional(),
      exclude_types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      account_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(NotificationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1NotificationsClear = os
  .route({
    method: 'POST',
    path: '/api/v1/notifications/clear',
    description: 'Clear all notifications from the server.',
    successDescription: 'Success',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1NotificationsId = os
  .route({
    method: 'GET',
    path: '/api/v1/notifications/{id}',
    description: 'View information about a notification with a given ID.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(NotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1NotificationsIdDismiss = os
  .route({
    method: 'POST',
    path: '/api/v1/notifications/{id}/dismiss',
    description: 'Clear a single notification from the server.',
    successDescription: 'Notification with given ID successfully dismissed',
  })
  .input(z.object({ id: z.string() }))
  .output(NotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PollsId = os
  .route({
    method: 'GET',
    path: '/api/v1/polls/{id}',
    description: 'View a poll.',
    successDescription: 'Get one poll.',
  })
  .input(z.object({ id: z.string() }))
  .output(PollSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PollsId = os
  .route({
    method: 'POST',
    path: '/api/v1/polls/{id}',
    description: 'Vote on a poll.',
    successDescription: 'Get one poll.',
  })
  .input(z.object({ id: z.string(), choices: z.array(z.string()) }))
  .output(PollSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Preferences = os
  .route({
    method: 'GET',
    path: '/api/v1/preferences',
    description: 'Shows your 10 most-used tags, with usage history for the past week.',
    successDescription: 'Success.',
  })
  .output(PreferencesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1PushSubscription = os
  .route({
    method: 'GET',
    path: '/api/v1/push/subscription',
    description: 'View the PushSubscription currently associated with this access token.',
    successDescription: 'Get one PushSubscription',
  })
  .output(PushSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1PushSubscription = os
  .route({
    method: 'POST',
    path: '/api/v1/push/subscription',
    description:
      'Add a Web Push API subscription to receive notifications. Each access token can have one push subscription. If you create a new subscription, the old subscription is deleted.',
    successDescription: 'PushSubscription created',
  })
  .input(z.object({ data: z.string(), subscription: z.string() }))
  .output(PushSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1PushSubscription = os
  .route({
    method: 'PUT',
    path: '/api/v1/push/subscription',
    description:
      'Updates the current push subscription. Only the data part can be updated. To change fundamentals, a new subscription must be created instead.',
    successDescription: 'Updating a PushSubscription to only receive mention alerts',
  })
  .input(z.object({ data: z.string() }))
  .output(PushSubscriptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1PushSubscription = os
  .route({
    method: 'DELETE',
    path: '/api/v1/push/subscription',
    description:
      'Updates the current push subscription. Only the data part can be updated. To change fundamentals, a new subscription must be created instead.',
    successDescription: 'Updating a PushSubscription to only receive mention alerts',
  })
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Reports = os
  .route({
    method: 'POST',
    path: '/api/v1/reports',
    description: 'File a report.',
    successDescription: 'Successfully reported.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ScheduledStatuses = os
  .route({
    method: 'GET',
    path: '/api/v1/scheduled_statuses',
    description: 'View scheduled statuses',
    successDescription: 'Get scheduled statuses.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      max_id: z.string().exactOptional(),
      since_id: z.string().exactOptional(),
      min_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(ScheduledStatusSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ScheduledStatusesId = os
  .route({
    method: 'GET',
    path: '/api/v1/scheduled_statuses/{id}',
    description: 'View a single scheduled status',
    successDescription: 'Success.',
  })
  .input(z.object({ id: z.string() }))
  .output(ScheduledStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1ScheduledStatusesId = os
  .route({
    method: 'PUT',
    path: '/api/v1/scheduled_statuses/{id}',
    description: 'View a single scheduled status',
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1ScheduledStatusesId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/scheduled_statuses/{id}',
    description: 'Cancel a scheduled status',
    successDescription: 'Success.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Statuses = os
  .route({
    method: 'POST',
    path: '/api/v1/statuses',
    successDescription:
      'Status will be posted with chosen parameters. If scheduled_at is provided, then a ScheduledStatus will be returned instead.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1StatusesId = os
  .route({
    method: 'GET',
    path: '/api/v1/statuses/{id}',
    successDescription:
      'Status will be posted with chosen parameters. If scheduled_at is provided, then a ScheduledStatus will be returned instead.',
  })
  .input(z.object({ id: z.string() }))
  .output(StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1StatusesId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/statuses/{id}',
    successDescription:
      'Status will be posted with chosen parameters. If scheduled_at is provided, then a ScheduledStatus will be returned instead.',
  })
  .input(z.object({ id: z.string() }))
  .output(StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1StatusesIdBookmark = os
  .route({
    method: 'POST',
    path: '/api/v1/statuses/{id}/bookmark',
    description: 'Privately bookmark a status.',
    successDescription: 'Status bookmarked',
  })
  .input(z.object({ id: z.string() }))
  .output(StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1StatusesIdContext = os
  .route({ method: 'GET', path: '/api/v1/statuses/{id}/context', successDescription: 'Success' })
  .input(z.object({ id: z.string() }))
  .output(ContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1StatusesIdFavourite = os
  .route({
    method: 'POST',
    path: '/api/v1/statuses/{id}/favourite',
    description: 'Add a status to your favourites list.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1StatusesIdFavouritedBy = os
  .route({
    method: 'GET',
    path: '/api/v1/statuses/{id}/favourited_by',
    description: 'View who favourited a given status.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1StatusesIdMute = os
  .route({
    method: 'POST',
    path: '/api/v1/statuses/{id}/mute',
    description:
      'Do not receive notifications for the thread that this status is part of. Must be a thread in which you are a participant.',
    successDescription: "Status's conversation muted, or was already muted",
  })
  .input(z.object({ id: z.string() }))
  .output(StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1StatusesIdPin = os
  .route({
    method: 'POST',
    path: '/api/v1/statuses/{id}/pin',
    description: 'Feature one of your own public statuses at the top of your profile.',
    successDescription:
      'Status pinned. Note the status is not a reblog and its authoring account is your own.',
  })
  .input(z.object({ id: z.string() }))
  .output(StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1StatusesIdReblog = os
  .route({
    method: 'POST',
    path: '/api/v1/statuses/{id}/reblog',
    description: 'Reshare a status.',
    successDescription:
      'Status has been reblogged. Note that the top-level id has changed. The id of the boosted status is now inside the reblog property. The top-level id is the id of the reblog itself. Also note that reblogs cannot be pinned.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1StatusesIdRebloggedBy = os
  .route({
    method: 'GET',
    path: '/api/v1/statuses/{id}/reblogged_by',
    description: 'View who boosted a given status.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1StatusesIdUnbookmark = os
  .route({
    method: 'POST',
    path: '/api/v1/statuses/{id}/unbookmark',
    description: 'Remove a status from your private bookmarks.',
    successDescription: 'Status unbookmarked',
  })
  .input(z.object({ id: z.string() }))
  .output(StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1StatusesIdUnfavourite = os
  .route({
    method: 'POST',
    path: '/api/v1/statuses/{id}/unfavourite',
    description: 'Remove a status from your favourites list.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1StatusesIdUnmute = os
  .route({
    method: 'POST',
    path: '/api/v1/statuses/{id}/unmute',
    description: "Status's conversation unmuted, or was already unmuted",
    successDescription: "Status's conversation muted, or was already muted",
  })
  .input(z.object({ id: z.string() }))
  .output(StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1StatusesIdUnpin = os
  .route({
    method: 'POST',
    path: '/api/v1/statuses/{id}/unpin',
    description: 'Unfeature a status from the top of your profile.',
    successDescription: 'Status unpinned, or was already not pinned',
  })
  .input(z.object({ id: z.string() }))
  .output(StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1StatusesIdUnreblog = os
  .route({
    method: 'POST',
    path: '/api/v1/statuses/{id}/unreblog',
    description: 'Undo a reshare of a status.',
    successDescription: 'Status no longer reblogged',
  })
  .input(z.object({ id: z.string() }))
  .output(StatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Suggestions = os
  .route({
    method: 'GET',
    path: '/api/v1/suggestions',
    description:
      'Accounts the user has had past positive interactions with, but is not yet following.',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(40)
        .exactOptional(),
    }),
  )
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1SuggestionsId = os
  .route({
    method: 'DELETE',
    path: '/api/v1/suggestions/{id}',
    description: 'Delete user suggestion',
    successDescription: 'Successfully removed',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TimelinesHome = os
  .route({
    method: 'GET',
    path: '/api/v1/timelines/home',
    description: 'View statuses from followed users.',
    successDescription: 'Get statuses for home.',
  })
  .input(
    z.object({
      local: z.stringbool().default(false).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      max_id: z.string().exactOptional(),
      since_id: z.string().exactOptional(),
      min_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(StatusSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TimelinesListListId = os
  .route({
    method: 'GET',
    path: '/api/v1/timelines/list/{list_id}',
    description: 'View statuses in the given list timeline.',
    successDescription: 'Statuses in this list will be returned..',
  })
  .input(
    z.object({
      list_id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      max_id: z.string().exactOptional(),
      since_id: z.string().exactOptional(),
      min_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(StatusSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TimelinesPublic = os
  .route({
    method: 'GET',
    path: '/api/v1/timelines/public',
    description: 'Public timeline',
    successDescription: 'get statuses.',
  })
  .input(
    z.object({
      local: z.stringbool().default(false).exactOptional(),
      remote: z.stringbool().default(false).exactOptional(),
      only_media: z.stringbool().default(false).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      max_id: z.string().exactOptional(),
      since_id: z.string().exactOptional(),
      min_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(StatusSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1TimelinesTagHashtag = os
  .route({
    method: 'GET',
    path: '/api/v1/timelines/tag/{hashtag}',
    description: 'View public statuses containing the given hashtag.',
    successDescription: 'Get statuses.',
  })
  .input(
    z.object({
      hashtag: z.string(),
      local: z.stringbool().default(false).exactOptional(),
      remote: z.stringbool().default(false).exactOptional(),
      only_media: z.stringbool().default(false).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      max_id: z.string().exactOptional(),
      since_id: z.string().exactOptional(),
      min_id: z.string().exactOptional(),
    }),
  )
  .output(z.array(StatusSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Trends = os
  .route({
    method: 'GET',
    path: '/api/v1/trends',
    description: 'Tags that are being used more frequently within the past week.',
    successDescription: 'Domains that this instance is aware of.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
    }),
  )
  .output(z.array(TagSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV2Search = os
  .route({
    method: 'GET',
    path: '/api/v2/search',
    description: 'Search results',
    successDescription: 'Result',
  })
  .input(
    z.object({
      q: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .exactOptional(),
      resolve: z.string().exactOptional(),
      following: z.stringbool().exactOptional(),
      account_id: z.string().exactOptional(),
      max_id: z.string().exactOptional(),
      min_id: z.string().exactOptional(),
      type: z.enum(['accounts', 'hashtags', 'statuses']).exactOptional(),
      exclude_unreviewed: z.stringbool().exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      accounts: z.array(AccountSchema).exactOptional(),
      hashtags: z.array(StatusSchema).exactOptional(),
      statuses: z.array(TagSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
