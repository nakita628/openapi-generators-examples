import { os } from '@orpc/server'
import * as z from 'zod'

export const postBoards = os
  .route({
    method: 'POST',
    path: '/boards',
    tags: ['board'],
    summary: 'addBoards()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      key: z.string(),
      token: z.string(),
      closed: z.string().meta({ description: ' true or false' }).exactOptional(),
      desc: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      idBoardSource: z
        .string()
        .meta({ description: 'The id of the board to copy into the new board' })
        .exactOptional(),
      idOrganization: z
        .string()
        .meta({ description: 'The id or name of the organization to add the board to.' })
        .exactOptional(),
      keepFromSource: z
        .string()
        .meta({ description: 'Components of the source board to copy.' })
        .exactOptional(),
      'labelNames/blue': z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      'labelNames/green': z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      'labelNames/orange': z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      'labelNames/purple': z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      'labelNames/red': z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      'labelNames/yellow': z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'a string with a length from 1 to 16384' })
        .exactOptional(),
      powerUps: z
        .string()
        .meta({
          description: 'all or a comma-separated list of: calendar, cardAging, recap or voting',
        })
        .exactOptional(),
      'prefs/background': z
        .string()
        .meta({ description: 'A standard background name, or the id of a custom background' })
        .exactOptional(),
      'prefs/calendarFeedEnabled': z
        .string()
        .meta({ description: ' true or false' })
        .exactOptional(),
      'prefs/cardAging': z
        .string()
        .meta({ description: 'One of: pirate or regular' })
        .exactOptional(),
      'prefs/cardCovers': z.string().meta({ description: ' true or false' }).exactOptional(),
      'prefs/comments': z
        .string()
        .meta({ description: 'One of: disabled, members, observers, org or public' })
        .exactOptional(),
      'prefs/invitations': z
        .string()
        .meta({ description: 'One of: admins or members' })
        .exactOptional(),
      'prefs/permissionLevel': z
        .string()
        .meta({ description: 'One of: org, private or public' })
        .exactOptional(),
      'prefs/selfJoin': z.string().meta({ description: ' true or false' }).exactOptional(),
      'prefs/voting': z
        .string()
        .meta({ description: 'One of: disabled, members, observers, org or public' })
        .exactOptional(),
      prefs_background: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      prefs_cardAging: z
        .string()
        .meta({ description: 'One of: pirate or regular' })
        .exactOptional(),
      prefs_cardCovers: z.string().meta({ description: ' true or false' }).exactOptional(),
      prefs_comments: z
        .string()
        .meta({ description: 'One of: disabled, members, observers, org or public' })
        .exactOptional(),
      prefs_invitations: z
        .string()
        .meta({ description: 'One of: admins or members' })
        .exactOptional(),
      prefs_permissionLevel: z
        .string()
        .meta({ description: 'One of: org, private or public' })
        .exactOptional(),
      prefs_selfJoin: z.string().meta({ description: ' true or false' }).exactOptional(),
      prefs_voting: z
        .string()
        .meta({ description: 'One of: disabled, members, observers, org or public' })
        .exactOptional(),
      subscribed: z.string().meta({ description: ' true or false' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoard = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}',
    tags: ['board'],
    summary: 'getBoardsByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      actions: z.string().exactOptional(),
      actions_entities: z.string().exactOptional(),
      actions_display: z.string().exactOptional(),
      actions_format: z.string().default('list').exactOptional(),
      actions_since: z.string().exactOptional(),
      actions_limit: z.string().default('50').exactOptional(),
      action_fields: z.string().default('all').exactOptional(),
      action_member: z.string().exactOptional(),
      action_member_fields: z
        .string()
        .default('avatarHash, fullName, initials and username')
        .exactOptional(),
      action_memberCreator: z.string().exactOptional(),
      action_memberCreator_fields: z
        .string()
        .default('avatarHash, fullName, initials and username')
        .exactOptional(),
      cards: z.string().default('none').exactOptional(),
      card_fields: z.string().default('all').exactOptional(),
      card_attachments: z.string().exactOptional(),
      card_attachment_fields: z.string().default('all').exactOptional(),
      card_checklists: z.string().default('none').exactOptional(),
      card_stickers: z.string().exactOptional(),
      boardStars: z.string().default('none').exactOptional(),
      labels: z.string().default('none').exactOptional(),
      label_fields: z.string().default('all').exactOptional(),
      labels_limit: z.string().default('50').exactOptional(),
      lists: z.string().default('none').exactOptional(),
      list_fields: z.string().default('all').exactOptional(),
      memberships: z.string().default('none').exactOptional(),
      memberships_member: z.string().exactOptional(),
      memberships_member_fields: z.string().default('fullName and username').exactOptional(),
      members: z.string().default('none').exactOptional(),
      member_fields: z
        .string()
        .default('avatarHash, initials, fullName, username and confirmed')
        .exactOptional(),
      membersInvited: z.string().default('none').exactOptional(),
      membersInvited_fields: z
        .string()
        .default('avatarHash, initials, fullName and username')
        .exactOptional(),
      checklists: z.string().default('none').exactOptional(),
      checklist_fields: z.string().default('all').exactOptional(),
      organization: z.string().exactOptional(),
      organization_fields: z.string().default('name and displayName').exactOptional(),
      organization_memberships: z.string().default('none').exactOptional(),
      myPrefs: z.string().exactOptional(),
      fields: z
        .string()
        .default(
          'name, desc, descData, closed, idOrganization, pinned, url, shortUrl, prefs and labelNames',
        )
        .exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoard = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}',
    tags: ['board'],
    summary: 'updateBoardsByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      closed: z.string().meta({ description: ' true or false' }).exactOptional(),
      desc: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      idBoardSource: z
        .string()
        .meta({ description: 'The id of the board to copy into the new board' })
        .exactOptional(),
      idOrganization: z
        .string()
        .meta({ description: 'The id or name of the organization to add the board to.' })
        .exactOptional(),
      keepFromSource: z
        .string()
        .meta({ description: 'Components of the source board to copy.' })
        .exactOptional(),
      'labelNames/blue': z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      'labelNames/green': z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      'labelNames/orange': z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      'labelNames/purple': z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      'labelNames/red': z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      'labelNames/yellow': z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'a string with a length from 1 to 16384' })
        .exactOptional(),
      powerUps: z
        .string()
        .meta({
          description: 'all or a comma-separated list of: calendar, cardAging, recap or voting',
        })
        .exactOptional(),
      'prefs/background': z
        .string()
        .meta({ description: 'A standard background name, or the id of a custom background' })
        .exactOptional(),
      'prefs/calendarFeedEnabled': z
        .string()
        .meta({ description: ' true or false' })
        .exactOptional(),
      'prefs/cardAging': z
        .string()
        .meta({ description: 'One of: pirate or regular' })
        .exactOptional(),
      'prefs/cardCovers': z.string().meta({ description: ' true or false' }).exactOptional(),
      'prefs/comments': z
        .string()
        .meta({ description: 'One of: disabled, members, observers, org or public' })
        .exactOptional(),
      'prefs/invitations': z
        .string()
        .meta({ description: 'One of: admins or members' })
        .exactOptional(),
      'prefs/permissionLevel': z
        .string()
        .meta({ description: 'One of: org, private or public' })
        .exactOptional(),
      'prefs/selfJoin': z.string().meta({ description: ' true or false' }).exactOptional(),
      'prefs/voting': z
        .string()
        .meta({ description: 'One of: disabled, members, observers, org or public' })
        .exactOptional(),
      prefs_background: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
      prefs_cardAging: z
        .string()
        .meta({ description: 'One of: pirate or regular' })
        .exactOptional(),
      prefs_cardCovers: z.string().meta({ description: ' true or false' }).exactOptional(),
      prefs_comments: z
        .string()
        .meta({ description: 'One of: disabled, members, observers, org or public' })
        .exactOptional(),
      prefs_invitations: z
        .string()
        .meta({ description: 'One of: admins or members' })
        .exactOptional(),
      prefs_permissionLevel: z
        .string()
        .meta({ description: 'One of: org, private or public' })
        .exactOptional(),
      prefs_selfJoin: z.string().meta({ description: ' true or false' }).exactOptional(),
      prefs_voting: z
        .string()
        .meta({ description: 'One of: disabled, members, observers, org or public' })
        .exactOptional(),
      subscribed: z.string().meta({ description: ' true or false' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardActions = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/actions',
    tags: ['board'],
    summary: 'getBoardsActionsByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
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

export const getBoardsIdBoardBoardStars = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/boardStars',
    tags: ['board'],
    summary: 'getBoardsBoardStarsByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      filter: z.string().default('mine').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdBoardCalendarKeyGenerate = os
  .route({
    method: 'POST',
    path: '/boards/{idBoard}/calendarKey/generate',
    tags: ['board'],
    summary: 'addBoardsCalendarKeyGenerateByIdBoard()',
    successDescription: 'Success',
  })
  .input(z.object({ idBoard: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardCards = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/cards',
    tags: ['board'],
    summary: 'getBoardsCardsByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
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

export const getBoardsIdBoardCardsFilter = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/cards/{filter}',
    tags: ['board'],
    summary: 'getBoardsCardsByIdBoardByFilter()',
    successDescription: 'Success',
  })
  .input(z.object({ idBoard: z.string(), filter: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardCardsIdCard = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/cards/{idCard}',
    tags: ['board'],
    summary: 'getBoardsCardsByIdBoardByIdCard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      idCard: z.string(),
      attachments: z.string().exactOptional(),
      attachment_fields: z.string().default('all').exactOptional(),
      actions: z.string().exactOptional(),
      actions_entities: z.string().exactOptional(),
      actions_display: z.string().exactOptional(),
      actions_limit: z.string().default('50').exactOptional(),
      action_fields: z.string().default('all').exactOptional(),
      action_memberCreator_fields: z
        .string()
        .default('avatarHash, fullName, initials and username')
        .exactOptional(),
      members: z.string().exactOptional(),
      member_fields: z
        .string()
        .default('avatarHash, initials, fullName and username')
        .exactOptional(),
      checkItemStates: z.string().exactOptional(),
      checkItemState_fields: z.string().default('all').exactOptional(),
      labels: z.string().exactOptional(),
      checklists: z.string().default('none').exactOptional(),
      checklist_fields: z.string().default('all').exactOptional(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardChecklists = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/checklists',
    tags: ['board'],
    summary: 'getBoardsChecklistsByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      cards: z.string().default('none').exactOptional(),
      card_fields: z.string().default('all').exactOptional(),
      checkItems: z.string().default('all').exactOptional(),
      checkItem_fields: z.string().default('name, nameData, pos and state').exactOptional(),
      filter: z.string().default('all').exactOptional(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdBoardChecklists = os
  .route({
    method: 'POST',
    path: '/boards/{idBoard}/checklists',
    tags: ['board'],
    summary: 'addBoardsChecklistsByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      name: z
        .string()
        .meta({ description: 'a string with a length from 1 to 16384' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardClosed = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/closed',
    tags: ['board'],
    summary: 'updateBoardsClosedByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: ' true or false' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardDeltas = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/deltas',
    tags: ['board'],
    summary: 'getBoardsDeltasByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      tags: z.string(),
      ixLastUpdate: z.string(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardDesc = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/desc',
    tags: ['board'],
    summary: 'updateBoardsDescByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdBoardEmailKeyGenerate = os
  .route({
    method: 'POST',
    path: '/boards/{idBoard}/emailKey/generate',
    tags: ['board'],
    summary: 'addBoardsEmailKeyGenerateByIdBoard()',
    successDescription: 'Success',
  })
  .input(z.object({ idBoard: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardIdOrganization = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/idOrganization',
    tags: ['board'],
    summary: 'updateBoardsIdOrganizationByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardLabelNamesBlue = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/labelNames/blue',
    tags: ['board'],
    summary: 'updateBoardsLabelNamesBlueByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardLabelNamesGreen = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/labelNames/green',
    tags: ['board'],
    summary: 'updateBoardsLabelNamesGreenByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardLabelNamesOrange = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/labelNames/orange',
    tags: ['board'],
    summary: 'updateBoardsLabelNamesOrangeByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardLabelNamesPurple = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/labelNames/purple',
    tags: ['board'],
    summary: 'updateBoardsLabelNamesPurpleByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardLabelNamesRed = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/labelNames/red',
    tags: ['board'],
    summary: 'updateBoardsLabelNamesRedByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardLabelNamesYellow = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/labelNames/yellow',
    tags: ['board'],
    summary: 'updateBoardsLabelNamesYellowByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardLabels = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/labels',
    tags: ['board'],
    summary: 'getBoardsLabelsByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      fields: z.string().default('all').exactOptional(),
      limit: z.string().default('50').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdBoardLabels = os
  .route({
    method: 'POST',
    path: '/boards/{idBoard}/labels',
    tags: ['board'],
    summary: 'addBoardsLabelsByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      color: z.string().meta({ description: 'A valid label color or null' }).exactOptional(),
      name: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardLabelsIdLabel = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/labels/{idLabel}',
    tags: ['board'],
    summary: 'getBoardsLabelsByIdBoardByIdLabel()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      idLabel: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardLists = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/lists',
    tags: ['board'],
    summary: 'getBoardsListsByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      cards: z.string().default('none').exactOptional(),
      card_fields: z.string().default('all').exactOptional(),
      filter: z.string().default('open').exactOptional(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdBoardLists = os
  .route({
    method: 'POST',
    path: '/boards/{idBoard}/lists',
    tags: ['board'],
    summary: 'addBoardsListsByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      name: z
        .string()
        .meta({ description: 'a string with a length from 1 to 16384' })
        .exactOptional(),
      pos: z
        .string()
        .meta({ description: 'A position. top , bottom , or a positive number.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardListsFilter = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/lists/{filter}',
    tags: ['board'],
    summary: 'getBoardsListsByIdBoardByFilter()',
    successDescription: 'Success',
  })
  .input(z.object({ idBoard: z.string(), filter: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdBoardMarkAsViewed = os
  .route({
    method: 'POST',
    path: '/boards/{idBoard}/markAsViewed',
    tags: ['board'],
    summary: 'addBoardsMarkAsViewedByIdBoard()',
    successDescription: 'Success',
  })
  .input(z.object({ idBoard: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardMembers = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/members',
    tags: ['board'],
    summary: 'getBoardsMembersByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      filter: z.string().default('all').exactOptional(),
      fields: z.string().default('fullName and username').exactOptional(),
      activity: z.string().exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardMembers = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/members',
    tags: ['board'],
    summary: 'updateBoardsMembersByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      email: z.string().meta({ description: 'An email address' }).exactOptional(),
      fullName: z
        .string()
        .meta({
          description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
        })
        .exactOptional(),
      type: z.string().meta({ description: 'One of: admin, normal or observer' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardMembersFilter = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/members/{filter}',
    tags: ['board'],
    summary: 'getBoardsMembersByIdBoardByFilter()',
    successDescription: 'Success',
  })
  .input(z.object({ idBoard: z.string(), filter: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardMembersIdMember = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/members/{idMember}',
    tags: ['board'],
    summary: 'updateBoardsMembersByIdBoardByIdMember()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      idMember: z.string(),
      key: z.string(),
      token: z.string(),
      email: z.string().meta({ description: 'An email address' }).exactOptional(),
      fullName: z
        .string()
        .meta({
          description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
        })
        .exactOptional(),
      type: z.string().meta({ description: 'One of: admin, normal or observer' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBoardsIdBoardMembersIdMember = os
  .route({
    method: 'DELETE',
    path: '/boards/{idBoard}/members/{idMember}',
    tags: ['board'],
    summary: 'deleteBoardsMembersByIdBoardByIdMember()',
    successDescription: 'Success',
  })
  .input(
    z.object({ idBoard: z.string(), idMember: z.string(), key: z.string(), token: z.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardMembersIdMemberCards = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/members/{idMember}/cards',
    tags: ['board'],
    summary: 'getBoardsMembersCardsByIdBoardByIdMember()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      idMember: z.string(),
      actions: z.string().exactOptional(),
      attachments: z.string().exactOptional(),
      attachment_fields: z.string().default('all').exactOptional(),
      members: z.string().exactOptional(),
      member_fields: z
        .string()
        .default('avatarHash, fullName, initials and username')
        .exactOptional(),
      checkItemStates: z.string().exactOptional(),
      checklists: z.string().default('none').exactOptional(),
      board: z.string().exactOptional(),
      board_fields: z
        .string()
        .default('name, desc, closed, idOrganization, pinned, url and prefs')
        .exactOptional(),
      list: z.string().exactOptional(),
      list_fields: z.string().default('all').exactOptional(),
      filter: z.string().default('visible').exactOptional(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardMembersInvited = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/membersInvited',
    tags: ['board'],
    summary: 'getBoardsMembersInvitedByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardMembersInvitedField = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/membersInvited/{field}',
    tags: ['board'],
    summary: 'getBoardsMembersInvitedByIdBoardByField()',
    successDescription: 'Success',
  })
  .input(z.object({ idBoard: z.string(), field: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardMemberships = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/memberships',
    tags: ['board'],
    summary: 'getBoardsMembershipsByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      filter: z.string().default('all').exactOptional(),
      member: z.string().exactOptional(),
      member_fields: z.string().default('fullName and username').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardMembershipsIdMembership = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/memberships/{idMembership}',
    tags: ['board'],
    summary: 'getBoardsMembershipsByIdBoardByIdMembership()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      idMembership: z.string(),
      member: z.string().exactOptional(),
      member_fields: z.string().default('fullName and username').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardMembershipsIdMembership = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/memberships/{idMembership}',
    tags: ['board'],
    summary: 'updateBoardsMembershipsByIdBoardByIdMembership()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      idMembership: z.string(),
      key: z.string(),
      token: z.string(),
      member_fields: z
        .string()
        .meta({
          description:
            'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
        })
        .exactOptional(),
      type: z.string().meta({ description: 'One of: admin, normal or observer' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardMyPrefs = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/myPrefs',
    tags: ['board'],
    summary: 'getBoardsMyPrefsByIdBoard()',
    successDescription: 'Success',
  })
  .input(z.object({ idBoard: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardMyPrefsEmailPosition = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/myPrefs/emailPosition',
    tags: ['board'],
    summary: 'updateBoardsMyPrefsEmailPositionByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: 'One of: bottom or top' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardMyPrefsIdEmailList = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/myPrefs/idEmailList',
    tags: ['board'],
    summary: 'updateBoardsMyPrefsIdEmailListByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: 'An id' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardMyPrefsShowListGuide = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/myPrefs/showListGuide',
    tags: ['board'],
    summary: 'updateBoardsMyPrefsShowListGuideByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: ' true or false' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardMyPrefsShowSidebar = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/myPrefs/showSidebar',
    tags: ['board'],
    summary: 'updateBoardsMyPrefsShowSidebarByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: ' true or false' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardMyPrefsShowSidebarActivity = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/myPrefs/showSidebarActivity',
    tags: ['board'],
    summary: 'updateBoardsMyPrefsShowSidebarActivityByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: ' true or false' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardMyPrefsShowSidebarBoardActions = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/myPrefs/showSidebarBoardActions',
    tags: ['board'],
    summary: 'updateBoardsMyPrefsShowSidebarBoardActionsByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: ' true or false' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardMyPrefsShowSidebarMembers = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/myPrefs/showSidebarMembers',
    tags: ['board'],
    summary: 'updateBoardsMyPrefsShowSidebarMembersByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: ' true or false' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardName = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/name',
    tags: ['board'],
    summary: 'updateBoardsNameByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'a string with a length from 1 to 16384' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardOrganization = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/organization',
    tags: ['board'],
    summary: 'getBoardsOrganizationByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardOrganizationField = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/organization/{field}',
    tags: ['board'],
    summary: 'getBoardsOrganizationByIdBoardByField()',
    successDescription: 'Success',
  })
  .input(z.object({ idBoard: z.string(), field: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdBoardPowerUps = os
  .route({
    method: 'POST',
    path: '/boards/{idBoard}/powerUps',
    tags: ['board'],
    summary: 'addBoardsPowerUpsByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'One of: calendar, cardAging, recap or voting' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBoardsIdBoardPowerUpsPowerUp = os
  .route({
    method: 'DELETE',
    path: '/boards/{idBoard}/powerUps/{powerUp}',
    tags: ['board'],
    summary: 'deleteBoardsPowerUpsByIdBoardByPowerUp()',
    successDescription: 'Success',
  })
  .input(z.object({ idBoard: z.string(), powerUp: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardPrefsBackground = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/prefs/background',
    tags: ['board'],
    summary: 'updateBoardsPrefsBackgroundByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'A standard background name, or the id of a custom background' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardPrefsCalendarFeedEnabled = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/prefs/calendarFeedEnabled',
    tags: ['board'],
    summary: 'updateBoardsPrefsCalendarFeedEnabledByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: ' true or false' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardPrefsCardAging = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/prefs/cardAging',
    tags: ['board'],
    summary: 'updateBoardsPrefsCardAgingByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: 'One of: pirate or regular' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardPrefsCardCovers = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/prefs/cardCovers',
    tags: ['board'],
    summary: 'updateBoardsPrefsCardCoversByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: ' true or false' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardPrefsComments = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/prefs/comments',
    tags: ['board'],
    summary: 'updateBoardsPrefsCommentsByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'One of: disabled, members, observers, org or public' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardPrefsInvitations = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/prefs/invitations',
    tags: ['board'],
    summary: 'updateBoardsPrefsInvitationsByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: 'One of: admins or members' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardPrefsPermissionLevel = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/prefs/permissionLevel',
    tags: ['board'],
    summary: 'updateBoardsPrefsPermissionLevelByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: 'One of: private or public' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardPrefsSelfJoin = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/prefs/selfJoin',
    tags: ['board'],
    summary: 'updateBoardsPrefsSelfJoinByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: ' true or false' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardPrefsVoting = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/prefs/voting',
    tags: ['board'],
    summary: 'updateBoardsPrefsVotingByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'One of: disabled, members, observers, org or public' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBoardsIdBoardSubscribed = os
  .route({
    method: 'PUT',
    path: '/boards/{idBoard}/subscribed',
    tags: ['board'],
    summary: 'updateBoardsSubscribedByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idBoard: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: ' true or false' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBoardsIdBoardField = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/{field}',
    tags: ['board'],
    summary: 'getBoardsByIdBoardByField()',
    successDescription: 'Success',
  })
  .input(z.object({ idBoard: z.string(), field: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
