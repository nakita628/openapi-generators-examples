import { os } from '@orpc/server'
import * as v from 'valibot'

export const postBoards = os
  .route({
    method: 'POST',
    path: '/boards',
    tags: ['board'],
    summary: 'addBoards()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      key: v.string(),
      token: v.string(),
      closed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      desc: v.optional(v.pipe(v.string(), v.description('a string with a length from 0 to 16384'))),
      idBoardSource: v.optional(
        v.pipe(v.string(), v.description('The id of the board to copy into the new board')),
      ),
      idOrganization: v.optional(
        v.pipe(
          v.string(),
          v.description('The id or name of the organization to add the board to.'),
        ),
      ),
      keepFromSource: v.optional(
        v.pipe(v.string(), v.description('Components of the source board to copy.')),
      ),
      'labelNames/blue': v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
      'labelNames/green': v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
      'labelNames/orange': v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
      'labelNames/purple': v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
      'labelNames/red': v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
      'labelNames/yellow': v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
      name: v.optional(v.pipe(v.string(), v.description('a string with a length from 1 to 16384'))),
      powerUps: v.optional(
        v.pipe(
          v.string(),
          v.description('all or a comma-separated list of: calendar, cardAging, recap or voting'),
        ),
      ),
      'prefs/background': v.optional(
        v.pipe(
          v.string(),
          v.description('A standard background name, or the id of a custom background'),
        ),
      ),
      'prefs/calendarFeedEnabled': v.optional(v.pipe(v.string(), v.description(' true or false'))),
      'prefs/cardAging': v.optional(v.pipe(v.string(), v.description('One of: pirate or regular'))),
      'prefs/cardCovers': v.optional(v.pipe(v.string(), v.description(' true or false'))),
      'prefs/comments': v.optional(
        v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
      ),
      'prefs/invitations': v.optional(
        v.pipe(v.string(), v.description('One of: admins or members')),
      ),
      'prefs/permissionLevel': v.optional(
        v.pipe(v.string(), v.description('One of: org, private or public')),
      ),
      'prefs/selfJoin': v.optional(v.pipe(v.string(), v.description(' true or false'))),
      'prefs/voting': v.optional(
        v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
      ),
      prefs_background: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
      prefs_cardAging: v.optional(v.pipe(v.string(), v.description('One of: pirate or regular'))),
      prefs_cardCovers: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      prefs_comments: v.optional(
        v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
      ),
      prefs_invitations: v.optional(v.pipe(v.string(), v.description('One of: admins or members'))),
      prefs_permissionLevel: v.optional(
        v.pipe(v.string(), v.description('One of: org, private or public')),
      ),
      prefs_selfJoin: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      prefs_voting: v.optional(
        v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
      ),
      subscribed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
    v.object({
      idBoard: v.string(),
      actions: v.optional(v.string()),
      actions_entities: v.optional(v.string()),
      actions_display: v.optional(v.string()),
      actions_format: v.optional(v.optional(v.string(), 'list')),
      actions_since: v.optional(v.string()),
      actions_limit: v.optional(v.optional(v.string(), '50')),
      action_fields: v.optional(v.optional(v.string(), 'all')),
      action_member: v.optional(v.string()),
      action_member_fields: v.optional(
        v.optional(v.string(), 'avatarHash, fullName, initials and username'),
      ),
      action_memberCreator: v.optional(v.string()),
      action_memberCreator_fields: v.optional(
        v.optional(v.string(), 'avatarHash, fullName, initials and username'),
      ),
      cards: v.optional(v.optional(v.string(), 'none')),
      card_fields: v.optional(v.optional(v.string(), 'all')),
      card_attachments: v.optional(v.string()),
      card_attachment_fields: v.optional(v.optional(v.string(), 'all')),
      card_checklists: v.optional(v.optional(v.string(), 'none')),
      card_stickers: v.optional(v.string()),
      boardStars: v.optional(v.optional(v.string(), 'none')),
      labels: v.optional(v.optional(v.string(), 'none')),
      label_fields: v.optional(v.optional(v.string(), 'all')),
      labels_limit: v.optional(v.optional(v.string(), '50')),
      lists: v.optional(v.optional(v.string(), 'none')),
      list_fields: v.optional(v.optional(v.string(), 'all')),
      memberships: v.optional(v.optional(v.string(), 'none')),
      memberships_member: v.optional(v.string()),
      memberships_member_fields: v.optional(v.optional(v.string(), 'fullName and username')),
      members: v.optional(v.optional(v.string(), 'none')),
      member_fields: v.optional(
        v.optional(v.string(), 'avatarHash, initials, fullName, username and confirmed'),
      ),
      membersInvited: v.optional(v.optional(v.string(), 'none')),
      membersInvited_fields: v.optional(
        v.optional(v.string(), 'avatarHash, initials, fullName and username'),
      ),
      checklists: v.optional(v.optional(v.string(), 'none')),
      checklist_fields: v.optional(v.optional(v.string(), 'all')),
      organization: v.optional(v.string()),
      organization_fields: v.optional(v.optional(v.string(), 'name and displayName')),
      organization_memberships: v.optional(v.optional(v.string(), 'none')),
      myPrefs: v.optional(v.string()),
      fields: v.optional(
        v.optional(
          v.string(),
          'name, desc, descData, closed, idOrganization, pinned, url, shortUrl, prefs and labelNames',
        ),
      ),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      closed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      desc: v.optional(v.pipe(v.string(), v.description('a string with a length from 0 to 16384'))),
      idBoardSource: v.optional(
        v.pipe(v.string(), v.description('The id of the board to copy into the new board')),
      ),
      idOrganization: v.optional(
        v.pipe(
          v.string(),
          v.description('The id or name of the organization to add the board to.'),
        ),
      ),
      keepFromSource: v.optional(
        v.pipe(v.string(), v.description('Components of the source board to copy.')),
      ),
      'labelNames/blue': v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
      'labelNames/green': v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
      'labelNames/orange': v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
      'labelNames/purple': v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
      'labelNames/red': v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
      'labelNames/yellow': v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
      name: v.optional(v.pipe(v.string(), v.description('a string with a length from 1 to 16384'))),
      powerUps: v.optional(
        v.pipe(
          v.string(),
          v.description('all or a comma-separated list of: calendar, cardAging, recap or voting'),
        ),
      ),
      'prefs/background': v.optional(
        v.pipe(
          v.string(),
          v.description('A standard background name, or the id of a custom background'),
        ),
      ),
      'prefs/calendarFeedEnabled': v.optional(v.pipe(v.string(), v.description(' true or false'))),
      'prefs/cardAging': v.optional(v.pipe(v.string(), v.description('One of: pirate or regular'))),
      'prefs/cardCovers': v.optional(v.pipe(v.string(), v.description(' true or false'))),
      'prefs/comments': v.optional(
        v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
      ),
      'prefs/invitations': v.optional(
        v.pipe(v.string(), v.description('One of: admins or members')),
      ),
      'prefs/permissionLevel': v.optional(
        v.pipe(v.string(), v.description('One of: org, private or public')),
      ),
      'prefs/selfJoin': v.optional(v.pipe(v.string(), v.description(' true or false'))),
      'prefs/voting': v.optional(
        v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
      ),
      prefs_background: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
      prefs_cardAging: v.optional(v.pipe(v.string(), v.description('One of: pirate or regular'))),
      prefs_cardCovers: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      prefs_comments: v.optional(
        v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
      ),
      prefs_invitations: v.optional(v.pipe(v.string(), v.description('One of: admins or members'))),
      prefs_permissionLevel: v.optional(
        v.pipe(v.string(), v.description('One of: org, private or public')),
      ),
      prefs_selfJoin: v.optional(v.pipe(v.string(), v.description(' true or false'))),
      prefs_voting: v.optional(
        v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
      ),
      subscribed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
    v.object({
      idBoard: v.string(),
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

export const getBoardsIdBoardBoardStars = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/boardStars',
    tags: ['board'],
    summary: 'getBoardsBoardStarsByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idBoard: v.string(),
      filter: v.optional(v.optional(v.string(), 'mine')),
      key: v.string(),
      token: v.string(),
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
  .input(v.object({ idBoard: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idBoard: v.string(),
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

export const getBoardsIdBoardCardsFilter = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/cards/{filter}',
    tags: ['board'],
    summary: 'getBoardsCardsByIdBoardByFilter()',
    successDescription: 'Success',
  })
  .input(v.object({ idBoard: v.string(), filter: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idBoard: v.string(),
      idCard: v.string(),
      attachments: v.optional(v.string()),
      attachment_fields: v.optional(v.optional(v.string(), 'all')),
      actions: v.optional(v.string()),
      actions_entities: v.optional(v.string()),
      actions_display: v.optional(v.string()),
      actions_limit: v.optional(v.optional(v.string(), '50')),
      action_fields: v.optional(v.optional(v.string(), 'all')),
      action_memberCreator_fields: v.optional(
        v.optional(v.string(), 'avatarHash, fullName, initials and username'),
      ),
      members: v.optional(v.string()),
      member_fields: v.optional(
        v.optional(v.string(), 'avatarHash, initials, fullName and username'),
      ),
      checkItemStates: v.optional(v.string()),
      checkItemState_fields: v.optional(v.optional(v.string(), 'all')),
      labels: v.optional(v.string()),
      checklists: v.optional(v.optional(v.string(), 'none')),
      checklist_fields: v.optional(v.optional(v.string(), 'all')),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idBoard: v.string(),
      cards: v.optional(v.optional(v.string(), 'none')),
      card_fields: v.optional(v.optional(v.string(), 'all')),
      checkItems: v.optional(v.optional(v.string(), 'all')),
      checkItem_fields: v.optional(v.optional(v.string(), 'name, nameData, pos and state')),
      filter: v.optional(v.optional(v.string(), 'all')),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('a string with a length from 1 to 16384'))),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
    v.object({
      idBoard: v.string(),
      tags: v.string(),
      ixLastUpdate: v.string(),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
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
  .input(v.object({ idBoard: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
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
    v.object({
      idBoard: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      limit: v.optional(v.optional(v.string(), '50')),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      color: v.optional(v.pipe(v.string(), v.description('A valid label color or null'))),
      name: v.optional(v.pipe(v.string(), v.description('a string with a length from 0 to 16384'))),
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
    v.object({
      idBoard: v.string(),
      idLabel: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idBoard: v.string(),
      cards: v.optional(v.optional(v.string(), 'none')),
      card_fields: v.optional(v.optional(v.string(), 'all')),
      filter: v.optional(v.optional(v.string(), 'open')),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('a string with a length from 1 to 16384'))),
      pos: v.optional(
        v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
      ),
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
  .input(v.object({ idBoard: v.string(), filter: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdBoardMarkAsViewed = os
  .route({
    method: 'POST',
    path: '/boards/{idBoard}/markAsViewed',
    tags: ['board'],
    summary: 'addBoardsMarkAsViewedByIdBoard()',
    successDescription: 'Success',
  })
  .input(v.object({ idBoard: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idBoard: v.string(),
      filter: v.optional(v.optional(v.string(), 'all')),
      fields: v.optional(v.optional(v.string(), 'fullName and username')),
      activity: v.optional(v.string()),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      email: v.optional(v.pipe(v.string(), v.description('An email address'))),
      fullName: v.optional(
        v.pipe(
          v.string(),
          v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
        ),
      ),
      type: v.optional(v.pipe(v.string(), v.description('One of: admin, normal or observer'))),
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
  .input(v.object({ idBoard: v.string(), filter: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idBoard: v.string(),
      idMember: v.string(),
      key: v.string(),
      token: v.string(),
      email: v.optional(v.pipe(v.string(), v.description('An email address'))),
      fullName: v.optional(
        v.pipe(
          v.string(),
          v.description('A string with a length of at least 1.  Cannot begin or end with a space.'),
        ),
      ),
      type: v.optional(v.pipe(v.string(), v.description('One of: admin, normal or observer'))),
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
    v.object({ idBoard: v.string(), idMember: v.string(), key: v.string(), token: v.string() }),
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
    v.object({
      idBoard: v.string(),
      idMember: v.string(),
      actions: v.optional(v.string()),
      attachments: v.optional(v.string()),
      attachment_fields: v.optional(v.optional(v.string(), 'all')),
      members: v.optional(v.string()),
      member_fields: v.optional(
        v.optional(v.string(), 'avatarHash, fullName, initials and username'),
      ),
      checkItemStates: v.optional(v.string()),
      checklists: v.optional(v.optional(v.string(), 'none')),
      board: v.optional(v.string()),
      board_fields: v.optional(
        v.optional(v.string(), 'name, desc, closed, idOrganization, pinned, url and prefs'),
      ),
      list: v.optional(v.string()),
      list_fields: v.optional(v.optional(v.string(), 'all')),
      filter: v.optional(v.optional(v.string(), 'visible')),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idBoard: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
  .input(v.object({ idBoard: v.string(), field: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idBoard: v.string(),
      filter: v.optional(v.optional(v.string(), 'all')),
      member: v.optional(v.string()),
      member_fields: v.optional(v.optional(v.string(), 'fullName and username')),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idBoard: v.string(),
      idMembership: v.string(),
      member: v.optional(v.string()),
      member_fields: v.optional(v.optional(v.string(), 'fullName and username')),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idBoard: v.string(),
      idMembership: v.string(),
      key: v.string(),
      token: v.string(),
      member_fields: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
          ),
        ),
      ),
      type: v.optional(v.pipe(v.string(), v.description('One of: admin, normal or observer'))),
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
  .input(v.object({ idBoard: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description('One of: bottom or top'))),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description('An id'))),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
      ),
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
    v.object({
      idBoard: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
  .input(v.object({ idBoard: v.string(), field: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('One of: calendar, cardAging, recap or voting')),
      ),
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
  .input(v.object({ idBoard: v.string(), powerUp: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(
          v.string(),
          v.description('A standard background name, or the id of a custom background'),
        ),
      ),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description('One of: pirate or regular'))),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
      ),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description('One of: admins or members'))),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description('One of: private or public'))),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
      ),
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
    v.object({
      idBoard: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
  .input(v.object({ idBoard: v.string(), field: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
