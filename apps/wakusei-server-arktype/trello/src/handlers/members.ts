import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type(TrelloIDSchema).or('string'),
      'actions?': type('string'),
      'boards?': type('string'),
      'boardBackgrounds?': type("'all' | 'custom' | 'default' | 'none' | 'premium'"),
      'boardsInvited?': type(
        "'closed' | 'members' | 'open' | 'organization' | 'pinned' | 'public' | 'starred' | 'unpinned'",
      ),
      'boardsInvited_fields?': BoardFieldsSchema,
      'boardStars?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cards?': type('string'),
      'customBoardBackgrounds?': type("'all' | 'none'"),
      'customEmoji?': type("'all' | 'none'"),
      'customStickers?': type("'all' | 'none'"),
      'fields?': MemberFieldsSchema,
      'notifications?': type('string'),
      'organizations?': type("'all' | 'members' | 'none' | 'public'"),
      'organization_fields?': OrganizationFieldsSchema,
      'organization_paid_account?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'organizationsInvited?': type("'all' | 'members' | 'none' | 'public'"),
      'organizationsInvited_fields?': OrganizationFieldsSchema,
      'paid_account?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'savedSearches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tokens?': type("'all' | 'none'"),
    }),
  )
  .output(MemberSchema)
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
    type({
      id: TrelloIDSchema,
      'fullName?': type('string'),
      'initials?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters')),
      'username?': type('string'),
      'bio?': type('string'),
      'avatarSource?': type("'gravatar' | 'none' | 'upload'"),
      'prefs/colorBlind?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'prefs/locale?': type('string'),
      'prefs/minutesBetweenSummaries?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdField = os
  .route({
    method: 'GET',
    path: '/members/{id}/{field}',
    summary: 'Get a field on a Member',
    description: 'Get a particular property of a member',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, field: MemberFieldsSchema }))
  .output(MemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdActions = os
  .route({
    method: 'GET',
    path: '/members/{id}/actions',
    summary: "Get a Member's Actions",
    description: 'List the actions for a member',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'filter?': type('string') }))
  .output(type(MemberSchema).array())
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
    type({
      id: TrelloIDSchema,
      'filter?': type("'all' | 'custom' | 'default' | 'none' | 'premium'"),
    }),
  )
  .output(type(BoardBackgroundSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdBoardBackgrounds = os
  .route({
    method: 'POST',
    path: '/members/{id}/boardBackgrounds',
    summary: 'Upload new boardBackground for Member',
    description: 'Upload a new boardBackground',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, file: type('File') }))
  .output(type(BoardBackgroundSchema).array())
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
    type({
      id: TrelloIDSchema,
      idBackground: TrelloIDSchema,
      'fields?': type("'all' | 'brightness' | 'fullSizeUrl' | 'scaled' | 'tile'"),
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
    type({
      id: TrelloIDSchema,
      idBackground: TrelloIDSchema,
      'brightness?': type("'dark' | 'light' | 'unknown'"),
      'tile?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  .input(type({ id: TrelloIDSchema, idBackground: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdBoardStars = os
  .route({
    method: 'GET',
    path: '/members/{id}/boardStars',
    summary: "Get a Member's boardStars",
    description: "List a member's board stars",
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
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
    type({
      id: type(TrelloIDSchema).or('string'),
      idBoard: TrelloIDSchema,
      pos: PosStringOrNumberSchema,
    }),
  )
  .output(type(BoardStarsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdBoardStarsIdStar = os
  .route({
    method: 'GET',
    path: '/members/{id}/boardStars/{idStar}',
    summary: 'Get a boardStar of Member',
    description: 'Get a specific boardStar',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, idStar: TrelloIDSchema }))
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
  .input(type({ id: TrelloIDSchema, idStar: TrelloIDSchema, 'pos?': PosStringOrNumberSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMembersIdBoardStarsIdStar = os
  .route({
    method: 'DELETE',
    path: '/members/{id}/boardStars/{idStar}',
    summary: 'Delete Star for Board',
    description: 'Unstar a board',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, idStar: TrelloIDSchema }))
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
    type({
      id: TrelloIDSchema,
      'filter?': type(
        "'all' | 'closed' | 'members' | 'open' | 'organization' | 'public' | 'starred'",
      ),
      'fields?': BoardFieldsSchema,
      'lists?': type("'all' | 'closed' | 'none' | 'open'"),
      'organization?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'organization_fields?': OrganizationFieldsSchema,
    }),
  )
  .output(type(BoardSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdBoardsInvited = os
  .route({
    method: 'GET',
    path: '/members/{id}/boardsInvited',
    summary: 'Get Boards the Member has been invited to',
    description: 'Get the boards the member has been invited to',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'fields?': BoardFieldsSchema }))
  .output(type(BoardSchema).array())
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
    type({
      id: TrelloIDSchema,
      'filter?': type("'all' | 'closed' | 'complete' | 'incomplete' | 'none' | 'open' | 'visible'"),
    }),
  )
  .output(type(CardSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdCustomBoardBackgrounds = os
  .route({
    method: 'GET',
    path: '/members/{id}/customBoardBackgrounds',
    summary: "Get a Member's custom Board Backgrounds",
    description: "Get a member's custom board backgrounds",
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .output(type(BoardBackgroundSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdCustomBoardBackgrounds = os
  .route({
    method: 'POST',
    path: '/members/{id}/customBoardBackgrounds',
    summary: 'Create a new custom Board Background',
    description: 'Upload a new custom board background',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, file: type('File') }))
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
  .input(type({ id: type(TrelloIDSchema).or('string'), idBackground: TrelloIDSchema }))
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
    type({
      id: type(TrelloIDSchema).or('string'),
      idBackground: TrelloIDSchema,
      'brightness?': type("'dark' | 'light' | 'unknown'"),
      'tile?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  .input(type({ id: type(TrelloIDSchema).or('string'), idBackground: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdCustomEmoji = os
  .route({
    method: 'GET',
    path: '/members/{id}/customEmoji',
    summary: "Get a Member's customEmojis",
    description: "Get a Member's uploaded custom Emojis",
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .output(type(CustomEmojiSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdCustomEmoji = os
  .route({
    method: 'POST',
    path: '/members/{id}/customEmoji',
    summary: 'Create custom Emoji for Member',
    description: 'Create a new custom Emoji',
    successDescription: 'Success',
  })
  .input(
    type({
      id: TrelloIDSchema,
      file: type('File'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    }),
  )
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
    type({
      id: TrelloIDSchema,
      idEmoji: TrelloIDSchema,
      'fields?': type("'name' | 'url' | 'all'"),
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
  .input(type({ id: TrelloIDSchema }))
  .output(type(CustomStickerSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdCustomStickers = os
  .route({
    method: 'POST',
    path: '/members/{id}/customStickers',
    summary: 'Create custom Sticker for Member',
    description: 'Upload a new custom sticker',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, file: type('File') }))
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
    type({
      id: TrelloIDSchema,
      idSticker: TrelloIDSchema,
      'fields?': type("'scaled' | 'url' | 'all'"),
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
  .input(type({ id: TrelloIDSchema, idSticker: TrelloIDSchema }))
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
    type({
      id: TrelloIDSchema,
      'entities?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'display?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter?': type('string'),
      'read_filter?': type('string'),
      'fields?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'before?': type('string'),
      'since?': type('string'),
      'memberCreator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'memberCreator_fields?': type('string'),
    }),
  )
  .output(type(NotificationSchema).array())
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
    type({
      id: TrelloIDSchema,
      'filter?': type("'all' | 'members' | 'none' | 'public'"),
      'fields?': OrganizationFieldsSchema,
      'paid_account?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(OrganizationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdOrganizationsInvited = os
  .route({
    method: 'GET',
    path: '/members/{id}/organizationsInvited',
    summary: 'Get Organizations a Member has been invited to',
    description: "Get a member's Workspaces they have been invited to",
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'fields?': OrganizationFieldsSchema }))
  .output(type(OrganizationSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdSavedSearches = os
  .route({
    method: 'GET',
    path: '/members/{id}/savedSearches',
    summary: "Get Member's saved searched",
    description: 'List the saved searches of a Member',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .output(type(SavedSearchSchema).array())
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
    type({
      id: TrelloIDSchema,
      name: type('string'),
      query: type('string'),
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
  .input(type({ id: type('string'), idSearch: type('string') }))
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
    type({
      id: type('string'),
      idSearch: type('string'),
      'name?': type('string'),
      'query?': type('string'),
      'pos?': type('string'),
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
  .input(type({ id: type('string'), idSearch: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdTokens = os
  .route({
    method: 'GET',
    path: '/members/{id}/tokens',
    summary: "Get Member's Tokens",
    description: 'List a members app tokens',
    successDescription: 'Success',
  })
  .input(
    type({
      id: TrelloIDSchema,
      'webhooks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(TokenSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdAvatar = os
  .route({
    method: 'POST',
    path: '/members/{id}/avatar',
    summary: 'Create Avatar for Member',
    description: 'Create a new avatar for a member',
    successDescription: 'Success',
  })
  .input(type({ id: type('string'), file: type('File') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdOneTimeMessagesDismissed = os
  .route({
    method: 'POST',
    path: '/members/{id}/oneTimeMessagesDismissed',
    summary: 'Dismiss a message for Member',
    description: 'Dismiss a message',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, value: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdNotificationChannelSettings = os
  .route({
    method: 'GET',
    path: '/members/{id}/notificationChannelSettings',
    summary: "Get a Member's notification channel settings",
    description: "Get a member's notification channel settings",
    successDescription: 'Success',
  })
  .input(type({ id: type(TrelloIDSchema).or('string') }))
  .output(type(NotificationChannelSettingsSchema).array())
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
    type({
      id: type(TrelloIDSchema).or('string'),
      channel: ChannelSchema,
      blockedKeys: type(BlockedKeySchema)
        .or(type(BlockedKeySchema).array())
        .describe('Blocked key or array of blocked keys.'),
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
  .input(type({ id: type(TrelloIDSchema).or('string'), channel: ChannelSchema }))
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
    type({
      id: type(TrelloIDSchema).or('string'),
      channel: ChannelSchema,
      blockedKeys: type(BlockedKeySchema)
        .or(type(BlockedKeySchema).array())
        .describe('Singular key or array of notification keys'),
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
    type({
      id: type(TrelloIDSchema).or('string'),
      channel: ChannelSchema,
      blockedKeys: BlockedKeySchema,
    }),
  )
  .output(NotificationChannelSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
