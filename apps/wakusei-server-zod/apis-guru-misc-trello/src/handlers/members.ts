import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      idMember: z.string(),
      actions: z.string().exactOptional(),
      actions_entities: z.string().exactOptional(),
      actions_display: z.string().exactOptional(),
      actions_limit: z.string().default('50').exactOptional(),
      action_fields: z.string().default('all').exactOptional(),
      action_since: z.string().exactOptional(),
      action_before: z.string().exactOptional(),
      cards: z.string().default('none').exactOptional(),
      card_fields: z.string().default('all').exactOptional(),
      card_members: z.string().exactOptional(),
      card_member_fields: z
        .string()
        .default('avatarHash, fullName, initials and username')
        .exactOptional(),
      card_attachments: z.string().exactOptional(),
      card_attachment_fields: z.string().default('url and previews').exactOptional(),
      card_stickers: z.string().exactOptional(),
      boards: z.string().exactOptional(),
      board_fields: z.string().default('name, closed, idOrganization and pinned').exactOptional(),
      board_actions: z.string().exactOptional(),
      board_actions_entities: z.string().exactOptional(),
      board_actions_display: z.string().exactOptional(),
      board_actions_format: z.string().default('list').exactOptional(),
      board_actions_since: z.string().exactOptional(),
      board_actions_limit: z.string().default('50').exactOptional(),
      board_action_fields: z.string().default('all').exactOptional(),
      board_lists: z.string().default('none').exactOptional(),
      board_memberships: z.string().default('none').exactOptional(),
      board_organization: z.string().exactOptional(),
      board_organization_fields: z.string().default('name and displayName').exactOptional(),
      boardsInvited: z.string().exactOptional(),
      boardsInvited_fields: z
        .string()
        .default('name, closed, idOrganization and pinned')
        .exactOptional(),
      boardStars: z.string().exactOptional(),
      savedSearches: z.string().exactOptional(),
      organizations: z.string().default('none').exactOptional(),
      organization_fields: z.string().default('all').exactOptional(),
      organization_paid_account: z.string().exactOptional(),
      organizationsInvited: z.string().default('none').exactOptional(),
      organizationsInvited_fields: z.string().default('all').exactOptional(),
      notifications: z.string().exactOptional(),
      notifications_entities: z.string().exactOptional(),
      notifications_display: z.string().exactOptional(),
      notifications_limit: z.string().default('50').exactOptional(),
      notification_fields: z.string().default('all').exactOptional(),
      notification_memberCreator: z.string().exactOptional(),
      notification_memberCreator_fields: z
        .string()
        .default('avatarHash, fullName, initials and username')
        .exactOptional(),
      notification_before: z.string().exactOptional(),
      notification_since: z.string().exactOptional(),
      tokens: z.string().default('none').exactOptional(),
      paid_account: z.string().exactOptional(),
      boardBackgrounds: z.string().default('none').exactOptional(),
      customBoardBackgrounds: z.string().default('none').exactOptional(),
      customStickers: z.string().default('none').exactOptional(),
      customEmoji: z.string().default('none').exactOptional(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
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
    z.object({
      idMember: z.string(),
      key: z.string(),
      token: z.string(),
      avatarSource: z
        .string()
        .meta({ description: 'One of: gravatar, none or upload' })
        .exactOptional(),
      bio: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      fullName: z
        .string()
        .meta({
          description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
        })
        .exactOptional(),
      initials: z
        .string()
        .meta({
          description: 'A string with a length from 1 to 4.  Cannot begin or end with a space',
        })
        .exactOptional(),
      'prefs/colorBlind': z.string().meta({ description: ' true or false' }).exactOptional(),
      'prefs/locale': z
        .string()
        .meta({ description: 'a string with a length from 0 to 255' })
        .exactOptional(),
      'prefs/minutesBetweenSummaries': z
        .string()
        .meta({ description: '-1 (disabled), 1 or 60' })
        .exactOptional(),
      username: z
        .string()
        .meta({
          description:
            'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
        })
        .exactOptional(),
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
    z.object({
      idMember: z.string(),
      entities: z.string().exactOptional(),
      display: z.string().exactOptional(),
      filter: z.string().default('all').exactOptional(),
      fields: z.string().default('all').exactOptional(),
      limit: z.string().default('50').exactOptional(),
      format: z.string().default('list').exactOptional(),
      since: z.string().exactOptional(),
      before: z.string().exactOptional(),
      page: z.string().default('0').exactOptional(),
      idModels: z.string().exactOptional(),
      member: z.string().exactOptional(),
      member_fields: z
        .string()
        .default('avatarHash, fullName, initials and username')
        .exactOptional(),
      memberCreator: z.string().exactOptional(),
      memberCreator_fields: z
        .string()
        .default('avatarHash, fullName, initials and username')
        .exactOptional(),
      key: z.string(),
      token: z.string(),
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
    z.object({
      idMember: z.string(),
      key: z.string(),
      token: z.string(),
      file: z.string().meta({ description: 'A file' }).exactOptional(),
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
    z.object({
      idMember: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: 'One of: gravatar, none or upload' }).exactOptional(),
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
    z.object({
      idMember: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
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
    z.object({
      idMember: z.string(),
      filter: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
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
    z.object({
      idMember: z.string(),
      key: z.string(),
      token: z.string(),
      brightness: z
        .string()
        .meta({ description: 'One of: dark, light or unknown' })
        .exactOptional(),
      file: z.string().meta({ description: 'A file' }).exactOptional(),
      tile: z.string().meta({ description: ' true or false' }).exactOptional(),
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
    z.object({
      idMember: z.string(),
      idBoardBackground: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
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
    z.object({
      idMember: z.string(),
      idBoardBackground: z.string(),
      key: z.string(),
      token: z.string(),
      brightness: z
        .string()
        .meta({ description: 'One of: dark, light or unknown' })
        .exactOptional(),
      file: z.string().meta({ description: 'A file' }).exactOptional(),
      tile: z.string().meta({ description: ' true or false' }).exactOptional(),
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
    z.object({
      idMember: z.string(),
      idBoardBackground: z.string(),
      key: z.string(),
      token: z.string(),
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
  .input(z.object({ idMember: z.string(), key: z.string(), token: z.string() }))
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
    z.object({
      idMember: z.string(),
      key: z.string(),
      token: z.string(),
      idBoard: z.string().meta({ description: 'The id of the board to star' }).exactOptional(),
      pos: z
        .string()
        .meta({ description: 'A position. top , bottom , or a positive number.' })
        .exactOptional(),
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
    z.object({ idMember: z.string(), idBoardStar: z.string(), key: z.string(), token: z.string() }),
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
    z.object({
      idMember: z.string(),
      idBoardStar: z.string(),
      key: z.string(),
      token: z.string(),
      idBoard: z.string().meta({ description: 'The id of the board to star' }).exactOptional(),
      pos: z
        .string()
        .meta({ description: 'A position. top , bottom , or a positive number.' })
        .exactOptional(),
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
    z.object({ idMember: z.string(), idBoardStar: z.string(), key: z.string(), token: z.string() }),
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
    z.object({
      idMember: z.string(),
      idBoardStar: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: 'An id' }).exactOptional(),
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
    z.object({
      idMember: z.string(),
      idBoardStar: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'A position. top , bottom , or a positive number.' })
        .exactOptional(),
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
    z.object({
      idMember: z.string(),
      filter: z.string().default('all').exactOptional(),
      fields: z.string().default('all').exactOptional(),
      actions: z.string().exactOptional(),
      actions_entities: z.string().exactOptional(),
      actions_limit: z.string().default('50').exactOptional(),
      actions_format: z.string().default('list').exactOptional(),
      actions_since: z.string().exactOptional(),
      action_fields: z.string().default('all').exactOptional(),
      memberships: z.string().default('none').exactOptional(),
      organization: z.string().exactOptional(),
      organization_fields: z.string().default('name and displayName').exactOptional(),
      lists: z.string().default('none').exactOptional(),
      key: z.string(),
      token: z.string(),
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
  .input(z.object({ idMember: z.string(), filter: z.string(), key: z.string(), token: z.string() }))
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
    z.object({
      idMember: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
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
  .input(z.object({ idMember: z.string(), field: z.string(), key: z.string(), token: z.string() }))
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
    z.object({
      idMember: z.string(),
      actions: z.string().exactOptional(),
      attachments: z.string().exactOptional(),
      attachment_fields: z.string().default('all').exactOptional(),
      stickers: z.string().exactOptional(),
      members: z.string().exactOptional(),
      member_fields: z
        .string()
        .default('avatarHash, fullName, initials and username')
        .exactOptional(),
      checkItemStates: z.string().exactOptional(),
      checklists: z.string().default('none').exactOptional(),
      limit: z.string().exactOptional(),
      since: z.string().exactOptional(),
      before: z.string().exactOptional(),
      filter: z.string().default('visible').exactOptional(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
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
  .input(z.object({ idMember: z.string(), filter: z.string(), key: z.string(), token: z.string() }))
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
    z.object({
      idMember: z.string(),
      filter: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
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
    z.object({
      idMember: z.string(),
      key: z.string(),
      token: z.string(),
      brightness: z
        .string()
        .meta({ description: 'One of: dark, light or unknown' })
        .exactOptional(),
      file: z.string().meta({ description: 'A file' }).exactOptional(),
      tile: z.string().meta({ description: ' true or false' }).exactOptional(),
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
    z.object({
      idMember: z.string(),
      idBoardBackground: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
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
    z.object({
      idMember: z.string(),
      idBoardBackground: z.string(),
      key: z.string(),
      token: z.string(),
      brightness: z
        .string()
        .meta({ description: 'One of: dark, light or unknown' })
        .exactOptional(),
      file: z.string().meta({ description: 'A file' }).exactOptional(),
      tile: z.string().meta({ description: ' true or false' }).exactOptional(),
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
    z.object({
      idMember: z.string(),
      idBoardBackground: z.string(),
      key: z.string(),
      token: z.string(),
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
    z.object({
      idMember: z.string(),
      filter: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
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
    z.object({
      idMember: z.string(),
      key: z.string(),
      token: z.string(),
      file: z.string().meta({ description: 'A file' }).exactOptional(),
      name: z.string().meta({ description: 'a string with a length from 2 to 64' }).exactOptional(),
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
    z.object({
      idMember: z.string(),
      idCustomEmoji: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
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
    z.object({
      idMember: z.string(),
      filter: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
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
    z.object({
      idMember: z.string(),
      key: z.string(),
      token: z.string(),
      file: z.string().meta({ description: 'A file' }).exactOptional(),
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
    z.object({
      idMember: z.string(),
      idCustomSticker: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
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
    z.object({
      idMember: z.string(),
      idCustomSticker: z.string(),
      key: z.string(),
      token: z.string(),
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
    z.object({
      idMember: z.string(),
      tags: z.string(),
      ixLastUpdate: z.string(),
      key: z.string(),
      token: z.string(),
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
    z.object({
      idMember: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({
          description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
        })
        .exactOptional(),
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
    z.object({
      idMember: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({
          description: 'A string with a length from 1 to 4.  Cannot begin or end with a space',
        })
        .exactOptional(),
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
    z.object({
      idMember: z.string(),
      entities: z.string().exactOptional(),
      display: z.string().exactOptional(),
      filter: z.string().default('all').exactOptional(),
      read_filter: z.string().default('all').exactOptional(),
      fields: z.string().default('all').exactOptional(),
      limit: z.string().default('50').exactOptional(),
      page: z.string().default('0').exactOptional(),
      before: z.string().exactOptional(),
      since: z.string().exactOptional(),
      memberCreator: z.string().exactOptional(),
      memberCreator_fields: z
        .string()
        .default('avatarHash, fullName, initials and username')
        .exactOptional(),
      key: z.string(),
      token: z.string(),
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
  .input(z.object({ idMember: z.string(), filter: z.string(), key: z.string(), token: z.string() }))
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
    z.object({
      idMember: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: 'Type of message dismissed' }).exactOptional(),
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
    z.object({
      idMember: z.string(),
      filter: z.string().default('all').exactOptional(),
      fields: z.string().default('all').exactOptional(),
      paid_account: z.string().exactOptional(),
      key: z.string(),
      token: z.string(),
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
  .input(z.object({ idMember: z.string(), filter: z.string(), key: z.string(), token: z.string() }))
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
    z.object({
      idMember: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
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
  .input(z.object({ idMember: z.string(), field: z.string(), key: z.string(), token: z.string() }))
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
    z.object({
      idMember: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: ' true or false' }).exactOptional(),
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
    z.object({
      idMember: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'a string with a length from 0 to 255' })
        .exactOptional(),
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
    z.object({
      idMember: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: '-1 (disabled), 1 or 60' }).exactOptional(),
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
  .input(z.object({ idMember: z.string(), key: z.string(), token: z.string() }))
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
    z.object({
      idMember: z.string(),
      key: z.string(),
      token: z.string(),
      name: z
        .string()
        .meta({ description: 'A non-empty string with at least one non-space character' })
        .exactOptional(),
      pos: z
        .string()
        .meta({ description: 'A position. top , bottom , or a positive number.' })
        .exactOptional(),
      query: z
        .string()
        .meta({ description: 'a string with a length from 1 to 16384' })
        .exactOptional(),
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
    z.object({
      idMember: z.string(),
      idSavedSearch: z.string(),
      key: z.string(),
      token: z.string(),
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
    z.object({
      idMember: z.string(),
      idSavedSearch: z.string(),
      key: z.string(),
      token: z.string(),
      name: z
        .string()
        .meta({ description: 'A non-empty string with at least one non-space character' })
        .exactOptional(),
      pos: z
        .string()
        .meta({ description: 'A position. top , bottom , or a positive number.' })
        .exactOptional(),
      query: z
        .string()
        .meta({ description: 'a string with a length from 1 to 16384' })
        .exactOptional(),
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
    z.object({
      idMember: z.string(),
      idSavedSearch: z.string(),
      key: z.string(),
      token: z.string(),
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
    z.object({
      idMember: z.string(),
      idSavedSearch: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'A non-empty string with at least one non-space character' })
        .exactOptional(),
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
    z.object({
      idMember: z.string(),
      idSavedSearch: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'A position. top , bottom , or a positive number.' })
        .exactOptional(),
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
    z.object({
      idMember: z.string(),
      idSavedSearch: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'a string with a length from 1 to 16384' })
        .exactOptional(),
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
    z.object({
      idMember: z.string(),
      filter: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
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
    z.object({
      idMember: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({
          description:
            'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
        })
        .exactOptional(),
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
  .input(z.object({ idMember: z.string(), field: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
