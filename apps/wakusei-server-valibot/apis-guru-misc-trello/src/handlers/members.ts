import { os } from '@orpc/server'
import * as v from 'valibot'

export const getMembersIdMember = os
  .route({
    method: 'GET',
    path: '/members/{idMember}',
    tags: ['member'],
    summary: 'getMembersByIdMember()',
    description:
      "If you specify 'me' as the username, this call will respond as if you had supplied the username associated with the supplied token",
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      actions: v.optional(v.string()),
      actions_entities: v.optional(v.string()),
      actions_display: v.optional(v.string()),
      actions_limit: v.optional(v.optional(v.string(), '50')),
      action_fields: v.optional(v.optional(v.string(), 'all')),
      action_since: v.optional(v.string()),
      action_before: v.optional(v.string()),
      cards: v.optional(v.optional(v.string(), 'none')),
      card_fields: v.optional(v.optional(v.string(), 'all')),
      card_members: v.optional(v.string()),
      card_member_fields: v.optional(
        v.optional(v.string(), 'avatarHash, fullName, initials and username'),
      ),
      card_attachments: v.optional(v.string()),
      card_attachment_fields: v.optional(v.optional(v.string(), 'url and previews')),
      card_stickers: v.optional(v.string()),
      boards: v.optional(v.string()),
      board_fields: v.optional(v.optional(v.string(), 'name, closed, idOrganization and pinned')),
      board_actions: v.optional(v.string()),
      board_actions_entities: v.optional(v.string()),
      board_actions_display: v.optional(v.string()),
      board_actions_format: v.optional(v.optional(v.string(), 'list')),
      board_actions_since: v.optional(v.string()),
      board_actions_limit: v.optional(v.optional(v.string(), '50')),
      board_action_fields: v.optional(v.optional(v.string(), 'all')),
      board_lists: v.optional(v.optional(v.string(), 'none')),
      board_memberships: v.optional(v.optional(v.string(), 'none')),
      board_organization: v.optional(v.string()),
      board_organization_fields: v.optional(v.optional(v.string(), 'name and displayName')),
      boardsInvited: v.optional(v.string()),
      boardsInvited_fields: v.optional(
        v.optional(v.string(), 'name, closed, idOrganization and pinned'),
      ),
      boardStars: v.optional(v.string()),
      savedSearches: v.optional(v.string()),
      organizations: v.optional(v.optional(v.string(), 'none')),
      organization_fields: v.optional(v.optional(v.string(), 'all')),
      organization_paid_account: v.optional(v.string()),
      organizationsInvited: v.optional(v.optional(v.string(), 'none')),
      organizationsInvited_fields: v.optional(v.optional(v.string(), 'all')),
      notifications: v.optional(v.string()),
      notifications_entities: v.optional(v.string()),
      notifications_display: v.optional(v.string()),
      notifications_limit: v.optional(v.optional(v.string(), '50')),
      notification_fields: v.optional(v.optional(v.string(), 'all')),
      notification_memberCreator: v.optional(v.string()),
      notification_memberCreator_fields: v.optional(
        v.optional(v.string(), 'avatarHash, fullName, initials and username'),
      ),
      notification_before: v.optional(v.string()),
      notification_since: v.optional(v.string()),
      tokens: v.optional(v.optional(v.string(), 'none')),
      paid_account: v.optional(v.string()),
      boardBackgrounds: v.optional(v.optional(v.string(), 'none')),
      customBoardBackgrounds: v.optional(v.optional(v.string(), 'none')),
      customStickers: v.optional(v.optional(v.string(), 'none')),
      customEmoji: v.optional(v.optional(v.string(), 'none')),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdMember = os
  .route({
    method: 'PUT',
    path: '/members/{idMember}',
    tags: ['member'],
    summary: 'updateMembersByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      key: v.string(),
      token: v.string(),
      avatarSource: v.optional(
        v.pipe(v.string(), v.description('One of: gravatar, none or upload')),
      ),
      bio: v.optional(v.pipe(v.string(), v.description('a string with a length from 0 to 16384'))),
      fullName: v.optional(
        v.pipe(
          v.string(),
          v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
        ),
      ),
      initials: v.optional(
        v.pipe(
          v.string(),
          v.description('A string with a length from 1 to 4.  Cannot begin or end with a space'),
        ),
      ),
      'prefs/colorBlind': v.optional(v.pipe(v.string(), v.description(' true or false'))),
      'prefs/locale': v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 255')),
      ),
      'prefs/minutesBetweenSummaries': v.optional(
        v.pipe(v.string(), v.description('-1 (disabled), 1 or 60')),
      ),
      username: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberActions = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/actions',
    tags: ['member'],
    summary: 'getMembersActionsByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      entities: v.optional(v.string()),
      display: v.optional(v.string()),
      filter: v.optional(v.optional(v.string(), 'all')),
      fields: v.optional(v.optional(v.string(), 'all')),
      limit: v.optional(v.optional(v.string(), '50')),
      format: v.optional(v.optional(v.string(), 'list')),
      since: v.optional(v.string()),
      before: v.optional(v.string()),
      page: v.optional(v.optional(v.string(), '0')),
      idModels: v.optional(v.string()),
      member: v.optional(v.string()),
      member_fields: v.optional(
        v.optional(v.string(), 'avatarHash, fullName, initials and username'),
      ),
      memberCreator: v.optional(v.string()),
      memberCreator_fields: v.optional(
        v.optional(v.string(), 'avatarHash, fullName, initials and username'),
      ),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdMemberAvatar = os
  .route({
    method: 'POST',
    path: '/members/{idMember}/avatar',
    tags: ['member'],
    summary: 'addMembersAvatarByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      key: v.string(),
      token: v.string(),
      file: v.optional(v.pipe(v.string(), v.description('A file'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdMemberAvatarSource = os
  .route({
    method: 'PUT',
    path: '/members/{idMember}/avatarSource',
    tags: ['member'],
    summary: 'updateMembersAvatarSourceByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description('One of: gravatar, none or upload'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdMemberBio = os
  .route({
    method: 'PUT',
    path: '/members/{idMember}/bio',
    tags: ['member'],
    summary: 'updateMembersBioByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberBoardBackgrounds = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/boardBackgrounds',
    tags: ['member'],
    summary: 'getMembersBoardBackgroundsByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      filter: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdMemberBoardBackgrounds = os
  .route({
    method: 'POST',
    path: '/members/{idMember}/boardBackgrounds',
    tags: ['member'],
    summary: 'addMembersBoardBackgroundsByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      key: v.string(),
      token: v.string(),
      brightness: v.optional(v.pipe(v.string(), v.description('One of: dark, light or unknown'))),
      file: v.optional(v.pipe(v.string(), v.description('A file'))),
      tile: v.optional(v.pipe(v.string(), v.description(' true or false'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberBoardBackgroundsIdBoardBackground = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/boardBackgrounds/{idBoardBackground}',
    tags: ['member'],
    summary: 'getMembersBoardBackgroundsByIdMemberByIdBoardBackground()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      idBoardBackground: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdMemberBoardBackgroundsIdBoardBackground = os
  .route({
    method: 'PUT',
    path: '/members/{idMember}/boardBackgrounds/{idBoardBackground}',
    tags: ['member'],
    summary: 'updateMembersBoardBackgroundsByIdMemberByIdBoardBackground()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      idBoardBackground: v.string(),
      key: v.string(),
      token: v.string(),
      brightness: v.optional(v.pipe(v.string(), v.description('One of: dark, light or unknown'))),
      file: v.optional(v.pipe(v.string(), v.description('A file'))),
      tile: v.optional(v.pipe(v.string(), v.description(' true or false'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMembersIdMemberBoardBackgroundsIdBoardBackground = os
  .route({
    method: 'DELETE',
    path: '/members/{idMember}/boardBackgrounds/{idBoardBackground}',
    tags: ['member'],
    summary: 'deleteMembersBoardBackgroundsByIdMemberByIdBoardBackground()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      idBoardBackground: v.string(),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberBoardStars = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/boardStars',
    tags: ['member'],
    summary: 'getMembersBoardStarsByIdMember()',
    successDescription: 'Success',
  })
  .input(v.object({ idMember: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdMemberBoardStars = os
  .route({
    method: 'POST',
    path: '/members/{idMember}/boardStars',
    tags: ['member'],
    summary: 'addMembersBoardStarsByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      key: v.string(),
      token: v.string(),
      idBoard: v.optional(v.pipe(v.string(), v.description('The id of the board to star'))),
      pos: v.optional(
        v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberBoardStarsIdBoardStar = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/boardStars/{idBoardStar}',
    tags: ['member'],
    summary: 'getMembersBoardStarsByIdMemberByIdBoardStar()',
    successDescription: 'Success',
  })
  .input(
    v.object({ idMember: v.string(), idBoardStar: v.string(), key: v.string(), token: v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdMemberBoardStarsIdBoardStar = os
  .route({
    method: 'PUT',
    path: '/members/{idMember}/boardStars/{idBoardStar}',
    tags: ['member'],
    summary: 'updateMembersBoardStarsByIdMemberByIdBoardStar()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      idBoardStar: v.string(),
      key: v.string(),
      token: v.string(),
      idBoard: v.optional(v.pipe(v.string(), v.description('The id of the board to star'))),
      pos: v.optional(
        v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMembersIdMemberBoardStarsIdBoardStar = os
  .route({
    method: 'DELETE',
    path: '/members/{idMember}/boardStars/{idBoardStar}',
    tags: ['member'],
    summary: 'deleteMembersBoardStarsByIdMemberByIdBoardStar()',
    successDescription: 'Success',
  })
  .input(
    v.object({ idMember: v.string(), idBoardStar: v.string(), key: v.string(), token: v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdMemberBoardStarsIdBoardStarIdBoard = os
  .route({
    method: 'PUT',
    path: '/members/{idMember}/boardStars/{idBoardStar}/idBoard',
    tags: ['member'],
    summary: 'updateMembersBoardStarsIdBoardByIdMemberByIdBoardStar()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      idBoardStar: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description('An id'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdMemberBoardStarsIdBoardStarPos = os
  .route({
    method: 'PUT',
    path: '/members/{idMember}/boardStars/{idBoardStar}/pos',
    tags: ['member'],
    summary: 'updateMembersBoardStarsPosByIdMemberByIdBoardStar()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      idBoardStar: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberBoards = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/boards',
    tags: ['member'],
    summary: 'getMembersBoardsByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      filter: v.optional(v.optional(v.string(), 'all')),
      fields: v.optional(v.optional(v.string(), 'all')),
      actions: v.optional(v.string()),
      actions_entities: v.optional(v.string()),
      actions_limit: v.optional(v.optional(v.string(), '50')),
      actions_format: v.optional(v.optional(v.string(), 'list')),
      actions_since: v.optional(v.string()),
      action_fields: v.optional(v.optional(v.string(), 'all')),
      memberships: v.optional(v.optional(v.string(), 'none')),
      organization: v.optional(v.string()),
      organization_fields: v.optional(v.optional(v.string(), 'name and displayName')),
      lists: v.optional(v.optional(v.string(), 'none')),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberBoardsFilter = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/boards/{filter}',
    tags: ['member'],
    summary: 'getMembersBoardsByIdMemberByFilter()',
    successDescription: 'Success',
  })
  .input(v.object({ idMember: v.string(), filter: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberBoardsInvited = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/boardsInvited',
    tags: ['member'],
    summary: 'getMembersBoardsInvitedByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberBoardsInvitedField = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/boardsInvited/{field}',
    tags: ['member'],
    summary: 'getMembersBoardsInvitedByIdMemberByField()',
    successDescription: 'Success',
  })
  .input(v.object({ idMember: v.string(), field: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberCards = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/cards',
    tags: ['member'],
    summary: 'getMembersCardsByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      actions: v.optional(v.string()),
      attachments: v.optional(v.string()),
      attachment_fields: v.optional(v.optional(v.string(), 'all')),
      stickers: v.optional(v.string()),
      members: v.optional(v.string()),
      member_fields: v.optional(
        v.optional(v.string(), 'avatarHash, fullName, initials and username'),
      ),
      checkItemStates: v.optional(v.string()),
      checklists: v.optional(v.optional(v.string(), 'none')),
      limit: v.optional(v.string()),
      since: v.optional(v.string()),
      before: v.optional(v.string()),
      filter: v.optional(v.optional(v.string(), 'visible')),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberCardsFilter = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/cards/{filter}',
    tags: ['member'],
    summary: 'getMembersCardsByIdMemberByFilter()',
    successDescription: 'Success',
  })
  .input(v.object({ idMember: v.string(), filter: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberCustomBoardBackgrounds = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/customBoardBackgrounds',
    tags: ['member'],
    summary: 'getMembersCustomBoardBackgroundsByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      filter: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdMemberCustomBoardBackgrounds = os
  .route({
    method: 'POST',
    path: '/members/{idMember}/customBoardBackgrounds',
    tags: ['member'],
    summary: 'addMembersCustomBoardBackgroundsByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      key: v.string(),
      token: v.string(),
      brightness: v.optional(v.pipe(v.string(), v.description('One of: dark, light or unknown'))),
      file: v.optional(v.pipe(v.string(), v.description('A file'))),
      tile: v.optional(v.pipe(v.string(), v.description(' true or false'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberCustomBoardBackgroundsIdBoardBackground = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/customBoardBackgrounds/{idBoardBackground}',
    tags: ['member'],
    summary: 'getMembersCustomBoardBackgroundsByIdMemberByIdBoardBackground()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      idBoardBackground: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdMemberCustomBoardBackgroundsIdBoardBackground = os
  .route({
    method: 'PUT',
    path: '/members/{idMember}/customBoardBackgrounds/{idBoardBackground}',
    tags: ['member'],
    summary: 'updateMembersCustomBoardBackgroundsByIdMemberByIdBoardBackground()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      idBoardBackground: v.string(),
      key: v.string(),
      token: v.string(),
      brightness: v.optional(v.pipe(v.string(), v.description('One of: dark, light or unknown'))),
      file: v.optional(v.pipe(v.string(), v.description('A file'))),
      tile: v.optional(v.pipe(v.string(), v.description(' true or false'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMembersIdMemberCustomBoardBackgroundsIdBoardBackground = os
  .route({
    method: 'DELETE',
    path: '/members/{idMember}/customBoardBackgrounds/{idBoardBackground}',
    tags: ['member'],
    summary: 'deleteMembersCustomBoardBackgroundsByIdMemberByIdBoardBackground()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      idBoardBackground: v.string(),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberCustomEmoji = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/customEmoji',
    tags: ['member'],
    summary: 'getMembersCustomEmojiByIdMember()',
    description: 'This gets the list of all of the user’s uploaded emoji',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      filter: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdMemberCustomEmoji = os
  .route({
    method: 'POST',
    path: '/members/{idMember}/customEmoji',
    tags: ['member'],
    summary: 'addMembersCustomEmojiByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      key: v.string(),
      token: v.string(),
      file: v.optional(v.pipe(v.string(), v.description('A file'))),
      name: v.optional(v.pipe(v.string(), v.description('a string with a length from 2 to 64'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberCustomEmojiIdCustomEmoji = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/customEmoji/{idCustomEmoji}',
    tags: ['member'],
    summary: 'getMembersCustomEmojiByIdMemberByIdCustomEmoji()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      idCustomEmoji: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberCustomStickers = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/customStickers',
    tags: ['member'],
    summary: 'getMembersCustomStickersByIdMember()',
    description: 'This gets a list of all of the user’s uploaded stickers',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      filter: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdMemberCustomStickers = os
  .route({
    method: 'POST',
    path: '/members/{idMember}/customStickers',
    tags: ['member'],
    summary: 'addMembersCustomStickersByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      key: v.string(),
      token: v.string(),
      file: v.optional(v.pipe(v.string(), v.description('A file'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberCustomStickersIdCustomSticker = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/customStickers/{idCustomSticker}',
    tags: ['member'],
    summary: 'getMembersCustomStickersByIdMemberByIdCustomSticker()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      idCustomSticker: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMembersIdMemberCustomStickersIdCustomSticker = os
  .route({
    method: 'DELETE',
    path: '/members/{idMember}/customStickers/{idCustomSticker}',
    tags: ['member'],
    summary: 'deleteMembersCustomStickersByIdMemberByIdCustomSticker()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      idCustomSticker: v.string(),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberDeltas = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/deltas',
    tags: ['member'],
    summary: 'getMembersDeltasByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      tags: v.string(),
      ixLastUpdate: v.string(),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdMemberFullName = os
  .route({
    method: 'PUT',
    path: '/members/{idMember}/fullName',
    tags: ['member'],
    summary: 'updateMembersFullNameByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(
          v.string(),
          v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdMemberInitials = os
  .route({
    method: 'PUT',
    path: '/members/{idMember}/initials',
    tags: ['member'],
    summary: 'updateMembersInitialsByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(
          v.string(),
          v.description('A string with a length from 1 to 4.  Cannot begin or end with a space'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberNotifications = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/notifications',
    tags: ['member'],
    summary: 'getMembersNotificationsByIdMember()',
    description:
      'You can only read the notifications for the member associated with the supplied token',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      entities: v.optional(v.string()),
      display: v.optional(v.string()),
      filter: v.optional(v.optional(v.string(), 'all')),
      read_filter: v.optional(v.optional(v.string(), 'all')),
      fields: v.optional(v.optional(v.string(), 'all')),
      limit: v.optional(v.optional(v.string(), '50')),
      page: v.optional(v.optional(v.string(), '0')),
      before: v.optional(v.string()),
      since: v.optional(v.string()),
      memberCreator: v.optional(v.string()),
      memberCreator_fields: v.optional(
        v.optional(v.string(), 'avatarHash, fullName, initials and username'),
      ),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberNotificationsFilter = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/notifications/{filter}',
    tags: ['member'],
    summary: 'getMembersNotificationsByIdMemberByFilter()',
    successDescription: 'Success',
  })
  .input(v.object({ idMember: v.string(), filter: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdMemberOneTimeMessagesDismissed = os
  .route({
    method: 'POST',
    path: '/members/{idMember}/oneTimeMessagesDismissed',
    tags: ['member'],
    summary: 'addMembersOneTimeMessagesDismissedByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description('Type of message dismissed'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberOrganizations = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/organizations',
    tags: ['member'],
    summary: 'getMembersOrganizationsByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      filter: v.optional(v.optional(v.string(), 'all')),
      fields: v.optional(v.optional(v.string(), 'all')),
      paid_account: v.optional(v.string()),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberOrganizationsFilter = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/organizations/{filter}',
    tags: ['member'],
    summary: 'getMembersOrganizationsByIdMemberByFilter()',
    successDescription: 'Success',
  })
  .input(v.object({ idMember: v.string(), filter: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberOrganizationsInvited = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/organizationsInvited',
    tags: ['member'],
    summary: 'getMembersOrganizationsInvitedByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberOrganizationsInvitedField = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/organizationsInvited/{field}',
    tags: ['member'],
    summary: 'getMembersOrganizationsInvitedByIdMemberByField()',
    successDescription: 'Success',
  })
  .input(v.object({ idMember: v.string(), field: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdMemberPrefsColorBlind = os
  .route({
    method: 'PUT',
    path: '/members/{idMember}/prefs/colorBlind',
    tags: ['member'],
    summary: 'updateMembersPrefsColorBlindByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdMemberPrefsLocale = os
  .route({
    method: 'PUT',
    path: '/members/{idMember}/prefs/locale',
    tags: ['member'],
    summary: 'updateMembersPrefsLocaleByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description('a string with a length from 0 to 255'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdMemberPrefsMinutesBetweenSummaries = os
  .route({
    method: 'PUT',
    path: '/members/{idMember}/prefs/minutesBetweenSummaries',
    tags: ['member'],
    summary: 'updateMembersPrefsMinutesBetweenSummariesByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description('-1 (disabled), 1 or 60'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberSavedSearches = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/savedSearches',
    tags: ['member'],
    summary: 'getMembersSavedSearchesByIdMember()',
    successDescription: 'Success',
  })
  .input(v.object({ idMember: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMembersIdMemberSavedSearches = os
  .route({
    method: 'POST',
    path: '/members/{idMember}/savedSearches',
    tags: ['member'],
    summary: 'addMembersSavedSearchesByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      key: v.string(),
      token: v.string(),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('A non-empty string with at least one non-space character'),
        ),
      ),
      pos: v.optional(
        v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
      ),
      query: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberSavedSearchesIdSavedSearch = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/savedSearches/{idSavedSearch}',
    tags: ['member'],
    summary: 'getMembersSavedSearchesByIdMemberByIdSavedSearch()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      idSavedSearch: v.string(),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdMemberSavedSearchesIdSavedSearch = os
  .route({
    method: 'PUT',
    path: '/members/{idMember}/savedSearches/{idSavedSearch}',
    tags: ['member'],
    summary: 'updateMembersSavedSearchesByIdMemberByIdSavedSearch()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      idSavedSearch: v.string(),
      key: v.string(),
      token: v.string(),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('A non-empty string with at least one non-space character'),
        ),
      ),
      pos: v.optional(
        v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
      ),
      query: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMembersIdMemberSavedSearchesIdSavedSearch = os
  .route({
    method: 'DELETE',
    path: '/members/{idMember}/savedSearches/{idSavedSearch}',
    tags: ['member'],
    summary: 'deleteMembersSavedSearchesByIdMemberByIdSavedSearch()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      idSavedSearch: v.string(),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdMemberSavedSearchesIdSavedSearchName = os
  .route({
    method: 'PUT',
    path: '/members/{idMember}/savedSearches/{idSavedSearch}/name',
    tags: ['member'],
    summary: 'updateMembersSavedSearchesNameByIdMemberByIdSavedSearch()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      idSavedSearch: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(
          v.string(),
          v.description('A non-empty string with at least one non-space character'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdMemberSavedSearchesIdSavedSearchPos = os
  .route({
    method: 'PUT',
    path: '/members/{idMember}/savedSearches/{idSavedSearch}/pos',
    tags: ['member'],
    summary: 'updateMembersSavedSearchesPosByIdMemberByIdSavedSearch()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      idSavedSearch: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdMemberSavedSearchesIdSavedSearchQuery = os
  .route({
    method: 'PUT',
    path: '/members/{idMember}/savedSearches/{idSavedSearch}/query',
    tags: ['member'],
    summary: 'updateMembersSavedSearchesQueryByIdMemberByIdSavedSearch()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      idSavedSearch: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberTokens = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/tokens',
    tags: ['member'],
    summary: 'getMembersTokensByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      filter: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMembersIdMemberUsername = os
  .route({
    method: 'PUT',
    path: '/members/{idMember}/username',
    tags: ['member'],
    summary: 'updateMembersUsernameByIdMember()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idMember: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMembersIdMemberField = os
  .route({
    method: 'GET',
    path: '/members/{idMember}/{field}',
    tags: ['member'],
    summary: 'getMembersByIdMemberByField()',
    successDescription: 'Success',
  })
  .input(v.object({ idMember: v.string(), field: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
