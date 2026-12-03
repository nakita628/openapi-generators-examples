import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BlockedKeySchema,
  BoardBackgroundSchema,
  BoardFieldsSchema,
  BoardSchema,
  BoardStarsSchema,
  CardSchema,
  ChannelSchema,
  CustomEmojiSchema,
  CustomStickerSchema,
  MemberFieldsSchema,
  MemberSchema,
  NotificationChannelSettingsSchema,
  NotificationSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  PosStringOrNumberSchema,
  SavedSearchSchema,
  TokenSchema,
  TrelloIDSchema,
} from '../components'

export const getMembersId = os
  .route({
    method: 'GET',
    path: '/members/{id}',
    summary: 'Get a Member',
    description: 'Get a member',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.union([TrelloIDSchema, z.string()]),
      actions: z.string().exactOptional(),
      boards: z.string().exactOptional(),
      boardBackgrounds: z
        .enum(['all', 'custom', 'default', 'none', 'premium'])
        .default('none')
        .exactOptional(),
      boardsInvited: z
        .enum([
          'closed',
          'members',
          'open',
          'organization',
          'pinned',
          'public',
          'starred',
          'unpinned',
        ])
        .exactOptional(),
      boardsInvited_fields: BoardFieldsSchema.default(
        'name,closed,idOrganization,pinned',
      ).exactOptional(),
      boardStars: z.stringbool().default(false).exactOptional(),
      cards: z.string().default('none').exactOptional(),
      customBoardBackgrounds: z.enum(['all', 'none']).default('none').exactOptional(),
      customEmoji: z.enum(['all', 'none']).default('none').exactOptional(),
      customStickers: z.enum(['all', 'none']).default('none').exactOptional(),
      fields: MemberFieldsSchema.default('all').exactOptional(),
      notifications: z.string().exactOptional(),
      organizations: z.enum(['all', 'members', 'none', 'public']).default('none').exactOptional(),
      organization_fields: OrganizationFieldsSchema.default('all').exactOptional(),
      organization_paid_account: z.stringbool().default(false).exactOptional(),
      organizationsInvited: z
        .enum(['all', 'members', 'none', 'public'])
        .default('none')
        .exactOptional(),
      organizationsInvited_fields: OrganizationFieldsSchema.default('all').exactOptional(),
      paid_account: z.stringbool().default(false).exactOptional(),
      savedSearches: z.stringbool().default(false).exactOptional(),
      tokens: z.enum(['all', 'none']).default('none').exactOptional(),
    }),
  )
  .output(z.xor([MemberSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersId = os
  .route({
    method: 'PUT',
    path: '/members/{id}',
    summary: 'Update a Member',
    description: 'Update a Member',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      fullName: z.string().exactOptional(),
      initials: z.string().min(1).max(4).exactOptional(),
      username: z.string().exactOptional(),
      bio: z.string().exactOptional(),
      avatarSource: z.enum(['gravatar', 'none', 'upload']).exactOptional(),
      'prefs/colorBlind': z.stringbool().exactOptional(),
      'prefs/locale': z.string().exactOptional(),
      'prefs/minutesBetweenSummaries': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.xor([MemberSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdField = os
  .route({
    method: 'GET',
    path: '/members/{id}/{field}',
    summary: 'Get a field on a Member',
    description: 'Get a particular property of a member',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, field: MemberFieldsSchema }))
  .output(z.xor([MemberSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdActions = os
  .route({
    method: 'GET',
    path: '/members/{id}/actions',
    summary: "Get a Member's Actions",
    description: 'List the actions for a member',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, filter: z.string().exactOptional() }))
  .output(z.array(z.xor([MemberSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdBoardBackgrounds = os
  .route({
    method: 'GET',
    path: '/members/{id}/boardBackgrounds',
    summary: "Get Member's custom Board backgrounds",
    description: "Get a member's custom board backgrounds",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      filter: z
        .enum(['all', 'custom', 'default', 'none', 'premium'])
        .default('all')
        .exactOptional(),
    }),
  )
  .output(z.array(z.xor([BoardBackgroundSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdBoardBackgrounds = os
  .route({
    method: 'POST',
    path: '/members/{id}/boardBackgrounds',
    summary: 'Upload new boardBackground for Member',
    description: 'Upload a new boardBackground',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, file: z.file() }))
  .output(z.array(z.xor([BoardBackgroundSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdBoardBackgroundsIdBackground = os
  .route({
    method: 'GET',
    path: '/members/{id}/boardBackgrounds/{idBackground}',
    summary: 'Get a boardBackground of a Member',
    description: "Get a member's board background",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      idBackground: TrelloIDSchema,
      fields: z
        .enum(['all', 'brightness', 'fullSizeUrl', 'scaled', 'tile'])
        .default('all')
        .exactOptional(),
    }),
  )
  .output(BoardBackgroundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdBoardBackgroundsIdBackground = os
  .route({
    method: 'PUT',
    path: '/members/{id}/boardBackgrounds/{idBackground}',
    summary: "Update a Member's custom Board background",
    description: 'Update a board background',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      idBackground: TrelloIDSchema,
      brightness: z.enum(['dark', 'light', 'unknown']).exactOptional(),
      tile: z.stringbool().exactOptional(),
    }),
  )
  .output(BoardBackgroundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMembersIdBoardBackgroundsIdBackground = os
  .route({
    method: 'DELETE',
    path: '/members/{id}/boardBackgrounds/{idBackground}',
    summary: "Delete a Member's custom Board background",
    description: 'Delete a board background',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdBoardStars = os
  .route({
    method: 'GET',
    path: '/members/{id}/boardStars',
    summary: "Get a Member's boardStars",
    description: "List a member's board stars",
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdBoardStars = os
  .route({
    method: 'POST',
    path: '/members/{id}/boardStars',
    summary: 'Create Star for Board',
    description: 'Star a new board on behalf of a Member',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.union([TrelloIDSchema, z.string()]),
      idBoard: TrelloIDSchema,
      pos: PosStringOrNumberSchema,
    }),
  )
  .output(z.array(BoardStarsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdBoardStarsIdStar = os
  .route({
    method: 'GET',
    path: '/members/{id}/boardStars/{idStar}',
    summary: 'Get a boardStar of Member',
    description: 'Get a specific boardStar',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idStar: TrelloIDSchema }))
  .output(BoardStarsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdBoardStarsIdStar = os
  .route({
    method: 'PUT',
    path: '/members/{id}/boardStars/{idStar}',
    summary: 'Update the position of a boardStar of Member',
    description: 'Update the position of a starred board',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      idStar: TrelloIDSchema,
      pos: PosStringOrNumberSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMembersIdBoardStarsIdStar = os
  .route({
    method: 'DELETE',
    path: '/members/{id}/boardStars/{idStar}',
    summary: 'Delete Star for Board',
    description: 'Unstar a board',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idStar: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdBoards = os
  .route({
    method: 'GET',
    path: '/members/{id}/boards',
    summary: 'Get Boards that Member belongs to',
    description: 'Lists the boards that the user is a member of.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      filter: z
        .enum(['all', 'closed', 'members', 'open', 'organization', 'public', 'starred'])
        .default('all')
        .exactOptional(),
      fields: BoardFieldsSchema.default('all').exactOptional(),
      lists: z.enum(['all', 'closed', 'none', 'open']).default('none').exactOptional(),
      organization: z.stringbool().default(false).exactOptional(),
      organization_fields: OrganizationFieldsSchema.default('name,displayName').exactOptional(),
    }),
  )
  .output(z.array(BoardSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdBoardsInvited = os
  .route({
    method: 'GET',
    path: '/members/{id}/boardsInvited',
    summary: 'Get Boards the Member has been invited to',
    description: 'Get the boards the member has been invited to',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, fields: BoardFieldsSchema.default('all').exactOptional() }))
  .output(z.array(BoardSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdCards = os
  .route({
    method: 'GET',
    path: '/members/{id}/cards',
    summary: 'Get Cards the Member is on',
    description: 'Gets the cards a member is on',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      filter: z
        .enum(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible'])
        .default('visible')
        .exactOptional(),
    }),
  )
  .output(z.array(CardSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdCustomBoardBackgrounds = os
  .route({
    method: 'GET',
    path: '/members/{id}/customBoardBackgrounds',
    summary: "Get a Member's custom Board Backgrounds",
    description: "Get a member's custom board backgrounds",
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .output(z.array(BoardBackgroundSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdCustomBoardBackgrounds = os
  .route({
    method: 'POST',
    path: '/members/{id}/customBoardBackgrounds',
    summary: 'Create a new custom Board Background',
    description: 'Upload a new custom board background',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, file: z.file() }))
  .output(BoardBackgroundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdCustomBoardBackgroundsIdBackground = os
  .route({
    method: 'GET',
    path: '/members/{id}/customBoardBackgrounds/{idBackground}',
    summary: 'Get custom Board Background of Member',
    description: 'Get a specific custom board background',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.union([TrelloIDSchema, z.string()]), idBackground: TrelloIDSchema }))
  .output(BoardBackgroundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdCustomBoardBackgroundsIdBackground = os
  .route({
    method: 'PUT',
    path: '/members/{id}/customBoardBackgrounds/{idBackground}',
    summary: 'Update custom Board Background of Member',
    description: 'Update a specific custom board background',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.union([TrelloIDSchema, z.string()]),
      idBackground: TrelloIDSchema,
      brightness: z.enum(['dark', 'light', 'unknown']).exactOptional(),
      tile: z.stringbool().exactOptional(),
    }),
  )
  .output(BoardBackgroundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMembersIdCustomBoardBackgroundsIdBackground = os
  .route({
    method: 'DELETE',
    path: '/members/{id}/customBoardBackgrounds/{idBackground}',
    summary: 'Delete custom Board Background of Member',
    description: 'Delete a specific custom board background',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.union([TrelloIDSchema, z.string()]), idBackground: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdCustomEmoji = os
  .route({
    method: 'GET',
    path: '/members/{id}/customEmoji',
    summary: "Get a Member's customEmojis",
    description: "Get a Member's uploaded custom Emojis",
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .output(z.array(CustomEmojiSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdCustomEmoji = os
  .route({
    method: 'POST',
    path: '/members/{id}/customEmoji',
    summary: 'Create custom Emoji for Member',
    description: 'Create a new custom Emoji',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, file: z.file(), name: z.string().min(2).max(64) }))
  .output(CustomEmojiSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdCustomEmojiIdEmoji = os
  .route({
    method: 'GET',
    path: '/members/{id}/customEmoji/{idEmoji}',
    summary: "Get a Member's custom Emoji",
    description: "Get a Member's custom Emoji",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      idEmoji: TrelloIDSchema,
      fields: z.enum(['name', 'url', 'all']).default('all').exactOptional(),
    }),
  )
  .output(CustomEmojiSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdCustomStickers = os
  .route({
    method: 'GET',
    path: '/members/{id}/customStickers',
    summary: "Get Member's custom Stickers",
    description: "Get a Member's uploaded stickers",
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .output(z.array(CustomStickerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdCustomStickers = os
  .route({
    method: 'POST',
    path: '/members/{id}/customStickers',
    summary: 'Create custom Sticker for Member',
    description: 'Upload a new custom sticker',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, file: z.file() }))
  .output(CustomStickerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdCustomStickersIdSticker = os
  .route({
    method: 'GET',
    path: '/members/{id}/customStickers/{idSticker}',
    summary: "Get a Member's custom Sticker",
    description: "Get a Member's custom Sticker",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      idSticker: TrelloIDSchema,
      fields: z.enum(['scaled', 'url', 'all']).default('all').exactOptional(),
    }),
  )
  .output(CustomStickerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMembersIdCustomStickersIdSticker = os
  .route({
    method: 'DELETE',
    path: '/members/{id}/customStickers/{idSticker}',
    summary: "Delete a Member's custom Sticker",
    description: "Delete a Member's custom Sticker",
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdNotifications = os
  .route({
    method: 'GET',
    path: '/members/{id}/notifications',
    summary: "Get Member's Notifications",
    description: "Get a member's notifications",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      entities: z.stringbool().default(false).exactOptional(),
      display: z.stringbool().default(false).exactOptional(),
      filter: z.string().default('all').exactOptional(),
      read_filter: z.string().default('all').exactOptional(),
      fields: z.string().default('all').exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(50)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      before: z.string().exactOptional(),
      since: z.string().exactOptional(),
      memberCreator: z.stringbool().default(true).exactOptional(),
      memberCreator_fields: z
        .string()
        .default('avatarHash,fullName,initials,username')
        .exactOptional(),
    }),
  )
  .output(z.array(NotificationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdOrganizations = os
  .route({
    method: 'GET',
    path: '/members/{id}/organizations',
    summary: "Get Member's Organizations",
    description: "Get a member's Workspaces",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      filter: z.enum(['all', 'members', 'none', 'public']).default('all').exactOptional(),
      fields: OrganizationFieldsSchema.default('all').exactOptional(),
      paid_account: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.array(OrganizationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdOrganizationsInvited = os
  .route({
    method: 'GET',
    path: '/members/{id}/organizationsInvited',
    summary: 'Get Organizations a Member has been invited to',
    description: "Get a member's Workspaces they have been invited to",
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      fields: OrganizationFieldsSchema.default('all').exactOptional(),
    }),
  )
  .output(z.array(OrganizationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdSavedSearches = os
  .route({
    method: 'GET',
    path: '/members/{id}/savedSearches',
    summary: "Get Member's saved searched",
    description: 'List the saved searches of a Member',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .output(z.array(SavedSearchSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdSavedSearches = os
  .route({
    method: 'POST',
    path: '/members/{id}/savedSearches',
    summary: 'Create saved Search for Member',
    description: 'Create a saved search',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      name: z.string(),
      query: z.string(),
      pos: PosStringOrNumberSchema,
    }),
  )
  .output(SavedSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdSavedSearchesIdSearch = os
  .route({
    method: 'GET',
    path: '/members/{id}/savedSearches/{idSearch}',
    summary: 'Get a saved search',
    description: 'Get a saved search',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string(), idSearch: z.string() }))
  .output(SavedSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdSavedSearchesIdSearch = os
  .route({
    method: 'PUT',
    path: '/members/{id}/savedSearches/{idSearch}',
    summary: 'Update a saved search',
    description: 'Update a saved search',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.string(),
      idSearch: z.string(),
      name: z.string().exactOptional(),
      query: z.string().exactOptional(),
      pos: z.string().exactOptional(),
    }),
  )
  .output(SavedSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMembersIdSavedSearchesIdSearch = os
  .route({
    method: 'DELETE',
    path: '/members/{id}/savedSearches/{idSearch}',
    summary: 'Delete a saved search',
    description: 'Delete a saved search',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string(), idSearch: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdTokens = os
  .route({
    method: 'GET',
    path: '/members/{id}/tokens',
    summary: "Get Member's Tokens",
    description: 'List a members app tokens',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, webhooks: z.stringbool().default(false).exactOptional() }))
  .output(z.array(TokenSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdAvatar = os
  .route({
    method: 'POST',
    path: '/members/{id}/avatar',
    summary: 'Create Avatar for Member',
    description: 'Create a new avatar for a member',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string(), file: z.file() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdOneTimeMessagesDismissed = os
  .route({
    method: 'POST',
    path: '/members/{id}/oneTimeMessagesDismissed',
    summary: 'Dismiss a message for Member',
    description: 'Dismiss a message',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, value: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdNotificationChannelSettings = os
  .route({
    method: 'GET',
    path: '/members/{id}/notificationChannelSettings',
    summary: "Get a Member's notification channel settings",
    description: "Get a member's notification channel settings",
    successDescription: 'Success',
  })
  .input(z.object({ id: z.union([TrelloIDSchema, z.string()]) }))
  .output(z.array(NotificationChannelSettingsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdNotificationChannelSettings = os
  .route({
    method: 'PUT',
    path: '/members/{id}/notificationChannelSettings',
    summary: 'Update blocked notification keys of Member on a channel',
    description: 'Update blocked notification keys of Member on a specific channel',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.union([TrelloIDSchema, z.string()]),
      channel: ChannelSchema,
      blockedKeys: z
        .xor([BlockedKeySchema, z.array(BlockedKeySchema)])
        .meta({ description: 'Blocked key or array of blocked keys.' }),
    }),
  )
  .output(NotificationChannelSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdNotificationChannelSettingsChannel = os
  .route({
    method: 'GET',
    path: '/members/{id}/notificationChannelSettings/{channel}',
    summary: 'Get blocked notification keys of Member on this channel',
    description: 'Get blocked notification keys of Member on a specific channel',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.union([TrelloIDSchema, z.string()]), channel: ChannelSchema }))
  .output(NotificationChannelSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdNotificationChannelSettingsChannel = os
  .route({
    method: 'PUT',
    path: '/members/{id}/notificationChannelSettings/{channel}',
    summary: 'Update blocked notification keys of Member on a channel',
    description: 'Update blocked notification keys of Member on a specific channel',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.union([TrelloIDSchema, z.string()]),
      channel: ChannelSchema,
      blockedKeys: z
        .xor([BlockedKeySchema, z.array(BlockedKeySchema)])
        .meta({ description: 'Singular key or array of notification keys' }),
    }),
  )
  .output(NotificationChannelSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdNotificationChannelSettingsChannelBlockedKeys = os
  .route({
    method: 'PUT',
    path: '/members/{id}/notificationChannelSettings/{channel}/{blockedKeys}',
    summary: 'Update blocked notification keys of Member on a channel',
    description: 'Update blocked notification keys of Member on a specific channel',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.union([TrelloIDSchema, z.string()]),
      channel: ChannelSchema,
      blockedKeys: BlockedKeySchema,
    }),
  )
  .output(NotificationChannelSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
