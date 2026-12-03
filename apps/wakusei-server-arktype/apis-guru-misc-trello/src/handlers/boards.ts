import { os } from '@orpc/server'
import { type } from 'arktype'

export const postBoards = os
  .route({
    method: 'POST',
    path: '/boards',
    tags: ['board'],
    summary: 'addBoards()',
    successDescription: 'Success',
  })
  .input(
    type({
      key: type('string'),
      token: type('string'),
      'closed?': type('string').describe(' true or false'),
      'desc?': type('string').describe('a string with a length from 0 to 16384'),
      'idBoardSource?': type('string').describe('The id of the board to copy into the new board'),
      'idOrganization?': type('string').describe(
        'The id or name of the organization to add the board to.',
      ),
      'keepFromSource?': type('string').describe('Components of the source board to copy.'),
      'labelNames/blue?': type('string').describe('a string with a length from 0 to 16384'),
      'labelNames/green?': type('string').describe('a string with a length from 0 to 16384'),
      'labelNames/orange?': type('string').describe('a string with a length from 0 to 16384'),
      'labelNames/purple?': type('string').describe('a string with a length from 0 to 16384'),
      'labelNames/red?': type('string').describe('a string with a length from 0 to 16384'),
      'labelNames/yellow?': type('string').describe('a string with a length from 0 to 16384'),
      'name?': type('string').describe('a string with a length from 1 to 16384'),
      'powerUps?': type('string').describe(
        'all or a comma-separated list of: calendar, cardAging, recap or voting',
      ),
      'prefs/background?': type('string').describe(
        'A standard background name, or the id of a custom background',
      ),
      'prefs/calendarFeedEnabled?': type('string').describe(' true or false'),
      'prefs/cardAging?': type('string').describe('One of: pirate or regular'),
      'prefs/cardCovers?': type('string').describe(' true or false'),
      'prefs/comments?': type('string').describe(
        'One of: disabled, members, observers, org or public',
      ),
      'prefs/invitations?': type('string').describe('One of: admins or members'),
      'prefs/permissionLevel?': type('string').describe('One of: org, private or public'),
      'prefs/selfJoin?': type('string').describe(' true or false'),
      'prefs/voting?': type('string').describe(
        'One of: disabled, members, observers, org or public',
      ),
      'prefs_background?': type('string').describe('a string with a length from 0 to 16384'),
      'prefs_cardAging?': type('string').describe('One of: pirate or regular'),
      'prefs_cardCovers?': type('string').describe(' true or false'),
      'prefs_comments?': type('string').describe(
        'One of: disabled, members, observers, org or public',
      ),
      'prefs_invitations?': type('string').describe('One of: admins or members'),
      'prefs_permissionLevel?': type('string').describe('One of: org, private or public'),
      'prefs_selfJoin?': type('string').describe(' true or false'),
      'prefs_voting?': type('string').describe(
        'One of: disabled, members, observers, org or public',
      ),
      'subscribed?': type('string').describe(' true or false'),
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
    type({
      idBoard: type('string'),
      'actions?': type('string'),
      'actions_entities?': type('string'),
      'actions_display?': type('string'),
      'actions_format?': type('string'),
      'actions_since?': type('string'),
      'actions_limit?': type('string'),
      'action_fields?': type('string'),
      'action_member?': type('string'),
      'action_member_fields?': type('string'),
      'action_memberCreator?': type('string'),
      'action_memberCreator_fields?': type('string'),
      'cards?': type('string'),
      'card_fields?': type('string'),
      'card_attachments?': type('string'),
      'card_attachment_fields?': type('string'),
      'card_checklists?': type('string'),
      'card_stickers?': type('string'),
      'boardStars?': type('string'),
      'labels?': type('string'),
      'label_fields?': type('string'),
      'labels_limit?': type('string'),
      'lists?': type('string'),
      'list_fields?': type('string'),
      'memberships?': type('string'),
      'memberships_member?': type('string'),
      'memberships_member_fields?': type('string'),
      'members?': type('string'),
      'member_fields?': type('string'),
      'membersInvited?': type('string'),
      'membersInvited_fields?': type('string'),
      'checklists?': type('string'),
      'checklist_fields?': type('string'),
      'organization?': type('string'),
      'organization_fields?': type('string'),
      'organization_memberships?': type('string'),
      'myPrefs?': type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'closed?': type('string').describe(' true or false'),
      'desc?': type('string').describe('a string with a length from 0 to 16384'),
      'idBoardSource?': type('string').describe('The id of the board to copy into the new board'),
      'idOrganization?': type('string').describe(
        'The id or name of the organization to add the board to.',
      ),
      'keepFromSource?': type('string').describe('Components of the source board to copy.'),
      'labelNames/blue?': type('string').describe('a string with a length from 0 to 16384'),
      'labelNames/green?': type('string').describe('a string with a length from 0 to 16384'),
      'labelNames/orange?': type('string').describe('a string with a length from 0 to 16384'),
      'labelNames/purple?': type('string').describe('a string with a length from 0 to 16384'),
      'labelNames/red?': type('string').describe('a string with a length from 0 to 16384'),
      'labelNames/yellow?': type('string').describe('a string with a length from 0 to 16384'),
      'name?': type('string').describe('a string with a length from 1 to 16384'),
      'powerUps?': type('string').describe(
        'all or a comma-separated list of: calendar, cardAging, recap or voting',
      ),
      'prefs/background?': type('string').describe(
        'A standard background name, or the id of a custom background',
      ),
      'prefs/calendarFeedEnabled?': type('string').describe(' true or false'),
      'prefs/cardAging?': type('string').describe('One of: pirate or regular'),
      'prefs/cardCovers?': type('string').describe(' true or false'),
      'prefs/comments?': type('string').describe(
        'One of: disabled, members, observers, org or public',
      ),
      'prefs/invitations?': type('string').describe('One of: admins or members'),
      'prefs/permissionLevel?': type('string').describe('One of: org, private or public'),
      'prefs/selfJoin?': type('string').describe(' true or false'),
      'prefs/voting?': type('string').describe(
        'One of: disabled, members, observers, org or public',
      ),
      'prefs_background?': type('string').describe('a string with a length from 0 to 16384'),
      'prefs_cardAging?': type('string').describe('One of: pirate or regular'),
      'prefs_cardCovers?': type('string').describe(' true or false'),
      'prefs_comments?': type('string').describe(
        'One of: disabled, members, observers, org or public',
      ),
      'prefs_invitations?': type('string').describe('One of: admins or members'),
      'prefs_permissionLevel?': type('string').describe('One of: org, private or public'),
      'prefs_selfJoin?': type('string').describe(' true or false'),
      'prefs_voting?': type('string').describe(
        'One of: disabled, members, observers, org or public',
      ),
      'subscribed?': type('string').describe(' true or false'),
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
    type({
      idBoard: type('string'),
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

export const getBoardsIdBoardBoardStars = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/boardStars',
    tags: ['board'],
    summary: 'getBoardsBoardStarsByIdBoard()',
    successDescription: 'Success',
  })
  .input(
    type({
      idBoard: type('string'),
      'filter?': type('string'),
      key: type('string'),
      token: type('string'),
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
  .input(type({ idBoard: type('string'), key: type('string'), token: type('string') }))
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
    type({
      idBoard: type('string'),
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

export const getBoardsIdBoardCardsFilter = os
  .route({
    method: 'GET',
    path: '/boards/{idBoard}/cards/{filter}',
    tags: ['board'],
    summary: 'getBoardsCardsByIdBoardByFilter()',
    successDescription: 'Success',
  })
  .input(
    type({
      idBoard: type('string'),
      filter: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idBoard: type('string'),
      idCard: type('string'),
      'attachments?': type('string'),
      'attachment_fields?': type('string'),
      'actions?': type('string'),
      'actions_entities?': type('string'),
      'actions_display?': type('string'),
      'actions_limit?': type('string'),
      'action_fields?': type('string'),
      'action_memberCreator_fields?': type('string'),
      'members?': type('string'),
      'member_fields?': type('string'),
      'checkItemStates?': type('string'),
      'checkItemState_fields?': type('string'),
      'labels?': type('string'),
      'checklists?': type('string'),
      'checklist_fields?': type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idBoard: type('string'),
      'cards?': type('string'),
      'card_fields?': type('string'),
      'checkItems?': type('string'),
      'checkItem_fields?': type('string'),
      'filter?': type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'name?': type('string').describe('a string with a length from 1 to 16384'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(' true or false'),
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
    type({
      idBoard: type('string'),
      tags: type('string'),
      ixLastUpdate: type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('a string with a length from 0 to 16384'),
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
  .input(type({ idBoard: type('string'), key: type('string'), token: type('string') }))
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('a string with a length from 0 to 16384'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('a string with a length from 0 to 16384'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('a string with a length from 0 to 16384'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('a string with a length from 0 to 16384'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('a string with a length from 0 to 16384'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('a string with a length from 0 to 16384'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('a string with a length from 0 to 16384'),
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
    type({
      idBoard: type('string'),
      'fields?': type('string'),
      'limit?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'color?': type('string').describe('A valid label color or null'),
      'name?': type('string').describe('a string with a length from 0 to 16384'),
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
    type({
      idBoard: type('string'),
      idLabel: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idBoard: type('string'),
      'cards?': type('string'),
      'card_fields?': type('string'),
      'filter?': type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'name?': type('string').describe('a string with a length from 1 to 16384'),
      'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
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
  .input(
    type({
      idBoard: type('string'),
      filter: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBoardsIdBoardMarkAsViewed = os
  .route({
    method: 'POST',
    path: '/boards/{idBoard}/markAsViewed',
    tags: ['board'],
    summary: 'addBoardsMarkAsViewedByIdBoard()',
    successDescription: 'Success',
  })
  .input(type({ idBoard: type('string'), key: type('string'), token: type('string') }))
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
    type({
      idBoard: type('string'),
      'filter?': type('string'),
      'fields?': type('string'),
      'activity?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'email?': type('string').describe('An email address'),
      'fullName?': type('string').describe(
        'A string with a length of at least 1.  Cannot begin or end with a space.',
      ),
      'type?': type('string').describe('One of: admin, normal or observer'),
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
  .input(
    type({
      idBoard: type('string'),
      filter: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idBoard: type('string'),
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
      'email?': type('string').describe('An email address'),
      'fullName?': type('string').describe(
        'A string with a length of at least 1.  Cannot begin or end with a space.',
      ),
      'type?': type('string').describe('One of: admin, normal or observer'),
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
    type({
      idBoard: type('string'),
      idMember: type('string'),
      key: type('string'),
      token: type('string'),
    }),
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
    type({
      idBoard: type('string'),
      idMember: type('string'),
      'actions?': type('string'),
      'attachments?': type('string'),
      'attachment_fields?': type('string'),
      'members?': type('string'),
      'member_fields?': type('string'),
      'checkItemStates?': type('string'),
      'checklists?': type('string'),
      'board?': type('string'),
      'board_fields?': type('string'),
      'list?': type('string'),
      'list_fields?': type('string'),
      'filter?': type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idBoard: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
  .input(
    type({
      idBoard: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idBoard: type('string'),
      'filter?': type('string'),
      'member?': type('string'),
      'member_fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idBoard: type('string'),
      idMembership: type('string'),
      'member?': type('string'),
      'member_fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idBoard: type('string'),
      idMembership: type('string'),
      key: type('string'),
      token: type('string'),
      'member_fields?': type('string').describe(
        'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
      ),
      'type?': type('string').describe('One of: admin, normal or observer'),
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
  .input(type({ idBoard: type('string'), key: type('string'), token: type('string') }))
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('One of: bottom or top'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('An id'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(' true or false'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(' true or false'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(' true or false'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(' true or false'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(' true or false'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('a string with a length from 1 to 16384'),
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
    type({
      idBoard: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
  .input(
    type({
      idBoard: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('One of: calendar, cardAging, recap or voting'),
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
  .input(
    type({
      idBoard: type('string'),
      powerUp: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(
        'A standard background name, or the id of a custom background',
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(' true or false'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('One of: pirate or regular'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(' true or false'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('One of: disabled, members, observers, org or public'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('One of: admins or members'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('One of: private or public'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(' true or false'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('One of: disabled, members, observers, org or public'),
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
    type({
      idBoard: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(' true or false'),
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
  .input(
    type({
      idBoard: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
