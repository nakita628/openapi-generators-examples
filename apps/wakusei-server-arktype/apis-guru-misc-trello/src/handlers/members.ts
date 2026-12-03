import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      idMember: type('string'),
      'actions?': type('string'),
      'actions_entities?': type('string'),
      'actions_display?': type('string'),
      'actions_limit?': type('string'),
      'action_fields?': type('string'),
      'action_since?': type('string'),
      'action_before?': type('string'),
      'cards?': type('string'),
      'card_fields?': type('string'),
      'card_members?': type('string'),
      'card_member_fields?': type('string'),
      'card_attachments?': type('string'),
      'card_attachment_fields?': type('string'),
      'card_stickers?': type('string'),
      'boards?': type('string'),
      'board_fields?': type('string'),
      'board_actions?': type('string'),
      'board_actions_entities?': type('string'),
      'board_actions_display?': type('string'),
      'board_actions_format?': type('string'),
      'board_actions_since?': type('string'),
      'board_actions_limit?': type('string'),
      'board_action_fields?': type('string'),
      'board_lists?': type('string'),
      'board_memberships?': type('string'),
      'board_organization?': type('string'),
      'board_organization_fields?': type('string'),
      'boardsInvited?': type('string'),
      'boardsInvited_fields?': type('string'),
      'boardStars?': type('string'),
      'savedSearches?': type('string'),
      'organizations?': type('string'),
      'organization_fields?': type('string'),
      'organization_paid_account?': type('string'),
      'organizationsInvited?': type('string'),
      'organizationsInvited_fields?': type('string'),
      'notifications?': type('string'),
      'notifications_entities?': type('string'),
      'notifications_display?': type('string'),
      'notifications_limit?': type('string'),
      'notification_fields?': type('string'),
      'notification_memberCreator?': type('string'),
      'notification_memberCreator_fields?': type('string'),
      'notification_before?': type('string'),
      'notification_since?': type('string'),
      'tokens?': type('string'),
      'paid_account?': type('string'),
      'boardBackgrounds?': type('string'),
      'customBoardBackgrounds?': type('string'),
      'customStickers?': type('string'),
      'customEmoji?': type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
      'avatarSource?': type('string').describe('One of: gravatar, none or upload'),
      'bio?': type('string').describe('a string with a length from 0 to 16384'),
      'fullName?': type('string').describe(
        'A string with a length of at least 1.  Cannot begin or end with a space.',
      ),
      'initials?': type('string').describe(
        'A string with a length from 1 to 4.  Cannot begin or end with a space',
      ),
      'prefs/colorBlind?': type('string').describe(' true or false'),
      'prefs/locale?': type('string').describe('a string with a length from 0 to 255'),
      'prefs/minutesBetweenSummaries?': type('string').describe('-1 (disabled), 1 or 60'),
      'username?': type('string').describe(
        'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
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
    type({
      idMember: type('string'),
      'entities?': type('string'),
      'display?': type('string'),
      'filter?': type('string'),
      'fields?': type('string'),
      'limit?': type('string'),
      'format?': type('string'),
      'since?': type('string'),
      'before?': type('string'),
      'page?': type('string'),
      'idModels?': type('string'),
      'member?': type('string'),
      'member_fields?': type('string'),
      'memberCreator?': type('string'),
      'memberCreator_fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
      'file?': type('string').describe('A file'),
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
    type({
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('One of: gravatar, none or upload'),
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
    type({
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('a string with a length from 0 to 16384'),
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
    type({
      idMember: type('string'),
      'filter?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
      'brightness?': type('string').describe('One of: dark, light or unknown'),
      'file?': type('string').describe('A file'),
      'tile?': type('string').describe(' true or false'),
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
    type({
      idMember: type('string'),
      idBoardBackground: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idMember: type('string'),
      idBoardBackground: type('string'),
      key: type('string'),
      token: type('string'),
      'brightness?': type('string').describe('One of: dark, light or unknown'),
      'file?': type('string').describe('A file'),
      'tile?': type('string').describe(' true or false'),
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
    type({
      idMember: type('string'),
      idBoardBackground: type('string'),
      key: type('string'),
      token: type('string'),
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
  .input(type({ idMember: type('string'), key: type('string'), token: type('string') }))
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
    type({
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
      'idBoard?': type('string').describe('The id of the board to star'),
      'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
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
    type({
      idMember: type('string'),
      idBoardStar: type('string'),
      key: type('string'),
      token: type('string'),
    }),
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
    type({
      idMember: type('string'),
      idBoardStar: type('string'),
      key: type('string'),
      token: type('string'),
      'idBoard?': type('string').describe('The id of the board to star'),
      'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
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
    type({
      idMember: type('string'),
      idBoardStar: type('string'),
      key: type('string'),
      token: type('string'),
    }),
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
    type({
      idMember: type('string'),
      idBoardStar: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('An id'),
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
    type({
      idMember: type('string'),
      idBoardStar: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('A position. top , bottom , or a positive number.'),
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
    type({
      idMember: type('string'),
      'filter?': type('string'),
      'fields?': type('string'),
      'actions?': type('string'),
      'actions_entities?': type('string'),
      'actions_limit?': type('string'),
      'actions_format?': type('string'),
      'actions_since?': type('string'),
      'action_fields?': type('string'),
      'memberships?': type('string'),
      'organization?': type('string'),
      'organization_fields?': type('string'),
      'lists?': type('string'),
      key: type('string'),
      token: type('string'),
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
  .input(
    type({
      idMember: type('string'),
      filter: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idMember: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
  .input(
    type({
      idMember: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idMember: type('string'),
      'actions?': type('string'),
      'attachments?': type('string'),
      'attachment_fields?': type('string'),
      'stickers?': type('string'),
      'members?': type('string'),
      'member_fields?': type('string'),
      'checkItemStates?': type('string'),
      'checklists?': type('string'),
      'limit?': type('string'),
      'since?': type('string'),
      'before?': type('string'),
      'filter?': type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
  .input(
    type({
      idMember: type('string'),
      filter: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idMember: type('string'),
      'filter?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
      'brightness?': type('string').describe('One of: dark, light or unknown'),
      'file?': type('string').describe('A file'),
      'tile?': type('string').describe(' true or false'),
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
    type({
      idMember: type('string'),
      idBoardBackground: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idMember: type('string'),
      idBoardBackground: type('string'),
      key: type('string'),
      token: type('string'),
      'brightness?': type('string').describe('One of: dark, light or unknown'),
      'file?': type('string').describe('A file'),
      'tile?': type('string').describe(' true or false'),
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
    type({
      idMember: type('string'),
      idBoardBackground: type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idMember: type('string'),
      'filter?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
      'file?': type('string').describe('A file'),
      'name?': type('string').describe('a string with a length from 2 to 64'),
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
    type({
      idMember: type('string'),
      idCustomEmoji: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idMember: type('string'),
      'filter?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
      'file?': type('string').describe('A file'),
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
    type({
      idMember: type('string'),
      idCustomSticker: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idMember: type('string'),
      idCustomSticker: type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idMember: type('string'),
      tags: type('string'),
      ixLastUpdate: type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(
        'A string with a length of at least 1.  Cannot begin or end with a space.',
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
    type({
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(
        'A string with a length from 1 to 4.  Cannot begin or end with a space',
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
    type({
      idMember: type('string'),
      'entities?': type('string'),
      'display?': type('string'),
      'filter?': type('string'),
      'read_filter?': type('string'),
      'fields?': type('string'),
      'limit?': type('string'),
      'page?': type('string'),
      'before?': type('string'),
      'since?': type('string'),
      'memberCreator?': type('string'),
      'memberCreator_fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
  .input(
    type({
      idMember: type('string'),
      filter: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('Type of message dismissed'),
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
    type({
      idMember: type('string'),
      'filter?': type('string'),
      'fields?': type('string'),
      'paid_account?': type('string'),
      key: type('string'),
      token: type('string'),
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
  .input(
    type({
      idMember: type('string'),
      filter: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idMember: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
  .input(
    type({
      idMember: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(' true or false'),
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
    type({
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('a string with a length from 0 to 255'),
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
    type({
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('-1 (disabled), 1 or 60'),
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
  .input(type({ idMember: type('string'), key: type('string'), token: type('string') }))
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
    type({
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
      'name?': type('string').describe('A non-empty string with at least one non-space character'),
      'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
      'query?': type('string').describe('a string with a length from 1 to 16384'),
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
    type({
      idMember: type('string'),
      idSavedSearch: type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idMember: type('string'),
      idSavedSearch: type('string'),
      key: type('string'),
      token: type('string'),
      'name?': type('string').describe('A non-empty string with at least one non-space character'),
      'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
      'query?': type('string').describe('a string with a length from 1 to 16384'),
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
    type({
      idMember: type('string'),
      idSavedSearch: type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idMember: type('string'),
      idSavedSearch: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('A non-empty string with at least one non-space character'),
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
    type({
      idMember: type('string'),
      idSavedSearch: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('A position. top , bottom , or a positive number.'),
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
    type({
      idMember: type('string'),
      idSavedSearch: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('a string with a length from 1 to 16384'),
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
    type({
      idMember: type('string'),
      'filter?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(
        'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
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
  .input(
    type({
      idMember: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
