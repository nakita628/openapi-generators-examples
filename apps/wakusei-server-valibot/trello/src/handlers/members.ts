import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.union([TrelloIDSchema, v.string()]),
      actions: v.optional(v.string()),
      boards: v.optional(v.string()),
      boardBackgrounds: v.optional(
        v.optional(v.picklist(['all', 'custom', 'default', 'none', 'premium']), 'none'),
      ),
      boardsInvited: v.optional(
        v.picklist([
          'closed',
          'members',
          'open',
          'organization',
          'pinned',
          'public',
          'starred',
          'unpinned',
        ]),
      ),
      boardsInvited_fields: v.optional(
        v.optional(BoardFieldsSchema, 'name,closed,idOrganization,pinned'),
      ),
      boardStars: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      cards: v.optional(v.optional(v.string(), 'none')),
      customBoardBackgrounds: v.optional(v.optional(v.picklist(['all', 'none']), 'none')),
      customEmoji: v.optional(v.optional(v.picklist(['all', 'none']), 'none')),
      customStickers: v.optional(v.optional(v.picklist(['all', 'none']), 'none')),
      fields: v.optional(v.optional(MemberFieldsSchema, 'all')),
      notifications: v.optional(v.string()),
      organizations: v.optional(
        v.optional(v.picklist(['all', 'members', 'none', 'public']), 'none'),
      ),
      organization_fields: v.optional(v.optional(OrganizationFieldsSchema, 'all')),
      organization_paid_account: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      organizationsInvited: v.optional(
        v.optional(v.picklist(['all', 'members', 'none', 'public']), 'none'),
      ),
      organizationsInvited_fields: v.optional(v.optional(OrganizationFieldsSchema, 'all')),
      paid_account: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      savedSearches: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      tokens: v.optional(v.optional(v.picklist(['all', 'none']), 'none')),
    }),
  )
  .output(v.union([MemberSchema]))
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
    v.object({
      id: TrelloIDSchema,
      fullName: v.optional(v.string()),
      initials: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4))),
      username: v.optional(v.string()),
      bio: v.optional(v.string()),
      avatarSource: v.optional(v.picklist(['gravatar', 'none', 'upload'])),
      'prefs/colorBlind': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'prefs/locale': v.optional(v.string()),
      'prefs/minutesBetweenSummaries': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .output(v.union([MemberSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdField = os
  .route({
    method: 'GET',
    path: '/members/{id}/{field}',
    summary: 'Get a field on a Member',
    description: 'Get a particular property of a member',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, field: MemberFieldsSchema }))
  .output(v.union([MemberSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdActions = os
  .route({
    method: 'GET',
    path: '/members/{id}/actions',
    summary: "Get a Member's Actions",
    description: 'List the actions for a member',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, filter: v.optional(v.string()) }))
  .output(v.array(v.union([MemberSchema])))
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
    v.object({
      id: TrelloIDSchema,
      filter: v.optional(
        v.optional(v.picklist(['all', 'custom', 'default', 'none', 'premium']), 'all'),
      ),
    }),
  )
  .output(v.array(v.union([BoardBackgroundSchema])))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdBoardBackgrounds = os
  .route({
    method: 'POST',
    path: '/members/{id}/boardBackgrounds',
    summary: 'Upload new boardBackground for Member',
    description: 'Upload a new boardBackground',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, file: v.file() }))
  .output(v.array(v.union([BoardBackgroundSchema])))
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
    v.object({
      id: TrelloIDSchema,
      idBackground: TrelloIDSchema,
      fields: v.optional(
        v.optional(v.picklist(['all', 'brightness', 'fullSizeUrl', 'scaled', 'tile']), 'all'),
      ),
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
    v.object({
      id: TrelloIDSchema,
      idBackground: TrelloIDSchema,
      brightness: v.optional(v.picklist(['dark', 'light', 'unknown'])),
      tile: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
  .input(v.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdBoardStars = os
  .route({
    method: 'GET',
    path: '/members/{id}/boardStars',
    summary: "Get a Member's boardStars",
    description: "List a member's board stars",
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema }))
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
    v.object({
      id: v.union([TrelloIDSchema, v.string()]),
      idBoard: TrelloIDSchema,
      pos: PosStringOrNumberSchema,
    }),
  )
  .output(v.array(BoardStarsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdBoardStarsIdStar = os
  .route({
    method: 'GET',
    path: '/members/{id}/boardStars/{idStar}',
    summary: 'Get a boardStar of Member',
    description: 'Get a specific boardStar',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, idStar: TrelloIDSchema }))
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
    v.object({
      id: TrelloIDSchema,
      idStar: TrelloIDSchema,
      pos: v.optional(PosStringOrNumberSchema),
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
  .input(v.object({ id: TrelloIDSchema, idStar: TrelloIDSchema }))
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
    v.object({
      id: TrelloIDSchema,
      filter: v.optional(
        v.optional(
          v.picklist(['all', 'closed', 'members', 'open', 'organization', 'public', 'starred']),
          'all',
        ),
      ),
      fields: v.optional(v.optional(BoardFieldsSchema, 'all')),
      lists: v.optional(v.optional(v.picklist(['all', 'closed', 'none', 'open']), 'none')),
      organization: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      organization_fields: v.optional(v.optional(OrganizationFieldsSchema, 'name,displayName')),
    }),
  )
  .output(v.array(BoardSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdBoardsInvited = os
  .route({
    method: 'GET',
    path: '/members/{id}/boardsInvited',
    summary: 'Get Boards the Member has been invited to',
    description: 'Get the boards the member has been invited to',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(BoardFieldsSchema, 'all')) }))
  .output(v.array(BoardSchema))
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
    v.object({
      id: TrelloIDSchema,
      filter: v.optional(
        v.optional(
          v.picklist(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible']),
          'visible',
        ),
      ),
    }),
  )
  .output(v.array(CardSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdCustomBoardBackgrounds = os
  .route({
    method: 'GET',
    path: '/members/{id}/customBoardBackgrounds',
    summary: "Get a Member's custom Board Backgrounds",
    description: "Get a member's custom board backgrounds",
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema }))
  .output(v.array(BoardBackgroundSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdCustomBoardBackgrounds = os
  .route({
    method: 'POST',
    path: '/members/{id}/customBoardBackgrounds',
    summary: 'Create a new custom Board Background',
    description: 'Upload a new custom board background',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, file: v.file() }))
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
  .input(v.object({ id: v.union([TrelloIDSchema, v.string()]), idBackground: TrelloIDSchema }))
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
    v.object({
      id: v.union([TrelloIDSchema, v.string()]),
      idBackground: TrelloIDSchema,
      brightness: v.optional(v.picklist(['dark', 'light', 'unknown'])),
      tile: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
  .input(v.object({ id: v.union([TrelloIDSchema, v.string()]), idBackground: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdCustomEmoji = os
  .route({
    method: 'GET',
    path: '/members/{id}/customEmoji',
    summary: "Get a Member's customEmojis",
    description: "Get a Member's uploaded custom Emojis",
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema }))
  .output(v.array(CustomEmojiSchema))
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
    v.object({
      id: TrelloIDSchema,
      file: v.file(),
      name: v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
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
    v.object({
      id: TrelloIDSchema,
      idEmoji: TrelloIDSchema,
      fields: v.optional(v.optional(v.picklist(['name', 'url', 'all']), 'all')),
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
  .input(v.object({ id: TrelloIDSchema }))
  .output(v.array(CustomStickerSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdCustomStickers = os
  .route({
    method: 'POST',
    path: '/members/{id}/customStickers',
    summary: 'Create custom Sticker for Member',
    description: 'Upload a new custom sticker',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, file: v.file() }))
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
    v.object({
      id: TrelloIDSchema,
      idSticker: TrelloIDSchema,
      fields: v.optional(v.optional(v.picklist(['scaled', 'url', 'all']), 'all')),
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
  .input(v.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema }))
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
    v.object({
      id: TrelloIDSchema,
      entities: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      display: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      filter: v.optional(v.optional(v.string(), 'all')),
      read_filter: v.optional(v.optional(v.string(), 'all')),
      fields: v.optional(v.optional(v.string(), 'all')),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      before: v.optional(v.string()),
      since: v.optional(v.string()),
      memberCreator: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      memberCreator_fields: v.optional(
        v.optional(v.string(), 'avatarHash,fullName,initials,username'),
      ),
    }),
  )
  .output(v.array(NotificationSchema))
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
    v.object({
      id: TrelloIDSchema,
      filter: v.optional(v.optional(v.picklist(['all', 'members', 'none', 'public']), 'all')),
      fields: v.optional(v.optional(OrganizationFieldsSchema, 'all')),
      paid_account: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.array(OrganizationSchema))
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
    v.object({
      id: TrelloIDSchema,
      fields: v.optional(v.optional(OrganizationFieldsSchema, 'all')),
    }),
  )
  .output(v.array(OrganizationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdSavedSearches = os
  .route({
    method: 'GET',
    path: '/members/{id}/savedSearches',
    summary: "Get Member's saved searched",
    description: 'List the saved searches of a Member',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema }))
  .output(v.array(SavedSearchSchema))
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
    v.object({
      id: TrelloIDSchema,
      name: v.string(),
      query: v.string(),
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
  .input(v.object({ id: v.string(), idSearch: v.string() }))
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
    v.object({
      id: v.string(),
      idSearch: v.string(),
      name: v.optional(v.string()),
      query: v.optional(v.string()),
      pos: v.optional(v.string()),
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
  .input(v.object({ id: v.string(), idSearch: v.string() }))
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
    v.object({
      id: TrelloIDSchema,
      webhooks: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.array(TokenSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdAvatar = os
  .route({
    method: 'POST',
    path: '/members/{id}/avatar',
    summary: 'Create Avatar for Member',
    description: 'Create a new avatar for a member',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string(), file: v.file() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdOneTimeMessagesDismissed = os
  .route({
    method: 'POST',
    path: '/members/{id}/oneTimeMessagesDismissed',
    summary: 'Dismiss a message for Member',
    description: 'Dismiss a message',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, value: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdNotificationChannelSettings = os
  .route({
    method: 'GET',
    path: '/members/{id}/notificationChannelSettings',
    summary: "Get a Member's notification channel settings",
    description: "Get a member's notification channel settings",
    successDescription: 'Success',
  })
  .input(v.object({ id: v.union([TrelloIDSchema, v.string()]) }))
  .output(v.array(NotificationChannelSettingsSchema))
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
    v.object({
      id: v.union([TrelloIDSchema, v.string()]),
      channel: ChannelSchema,
      blockedKeys: v.pipe(
        v.union([BlockedKeySchema, v.array(BlockedKeySchema)]),
        v.description('Blocked key or array of blocked keys.'),
      ),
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
  .input(v.object({ id: v.union([TrelloIDSchema, v.string()]), channel: ChannelSchema }))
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
    v.object({
      id: v.union([TrelloIDSchema, v.string()]),
      channel: ChannelSchema,
      blockedKeys: v.pipe(
        v.union([BlockedKeySchema, v.array(BlockedKeySchema)]),
        v.description('Singular key or array of notification keys'),
      ),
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
    v.object({
      id: v.union([TrelloIDSchema, v.string()]),
      channel: ChannelSchema,
      blockedKeys: BlockedKeySchema,
    }),
  )
  .output(NotificationChannelSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
