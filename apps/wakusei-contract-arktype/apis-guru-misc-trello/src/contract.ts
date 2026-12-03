import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getActionsIdAction: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}',
      tags: ['action'],
      summary: 'getActionsByIdAction()',
      successDescription: 'Success',
    })
    .input(
      type({
        idAction: type('string'),
        'display?': type('string'),
        'entities?': type('string'),
        'fields?': type('string'),
        'member?': type('string'),
        'member_fields?': type('string'),
        'memberCreator?': type('string'),
        'memberCreator_fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putActionsIdAction: oc
    .route({
      method: 'PUT',
      path: '/actions/{idAction}',
      tags: ['action'],
      summary: 'updateActionsByIdAction()',
      successDescription: 'Success',
    })
    .input(
      type({
        idAction: type('string'),
        key: type('string'),
        token: type('string'),
        'text?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    ),
  deleteActionsIdAction: oc
    .route({
      method: 'DELETE',
      path: '/actions/{idAction}',
      tags: ['action'],
      summary: 'deleteActionsByIdAction()',
      successDescription: 'Success',
    })
    .input(type({ idAction: type('string'), key: type('string'), token: type('string') })),
  getActionsIdActionBoard: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/board',
      tags: ['action'],
      summary: 'getActionsBoardByIdAction()',
      successDescription: 'Success',
    })
    .input(
      type({
        idAction: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getActionsIdActionBoardField: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/board/{field}',
      tags: ['action'],
      summary: 'getActionsBoardByIdActionByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idAction: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getActionsIdActionCard: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/card',
      tags: ['action'],
      summary: 'getActionsCardByIdAction()',
      successDescription: 'Success',
    })
    .input(
      type({
        idAction: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getActionsIdActionCardField: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/card/{field}',
      tags: ['action'],
      summary: 'getActionsCardByIdActionByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idAction: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getActionsIdActionDisplay: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/display',
      tags: ['action'],
      summary: 'getActionsDisplayByIdAction()',
      successDescription: 'Success',
    })
    .input(type({ idAction: type('string'), key: type('string'), token: type('string') })),
  getActionsIdActionEntities: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/entities',
      tags: ['action'],
      summary: 'getActionsEntitiesByIdAction()',
      successDescription: 'Success',
    })
    .input(type({ idAction: type('string'), key: type('string'), token: type('string') })),
  getActionsIdActionList: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/list',
      tags: ['action'],
      summary: 'getActionsListByIdAction()',
      successDescription: 'Success',
    })
    .input(
      type({
        idAction: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getActionsIdActionListField: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/list/{field}',
      tags: ['action'],
      summary: 'getActionsListByIdActionByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idAction: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getActionsIdActionMember: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/member',
      tags: ['action'],
      summary: 'getActionsMemberByIdAction()',
      successDescription: 'Success',
    })
    .input(
      type({
        idAction: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getActionsIdActionMemberField: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/member/{field}',
      tags: ['action'],
      summary: 'getActionsMemberByIdActionByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idAction: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getActionsIdActionMemberCreator: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/memberCreator',
      tags: ['action'],
      summary: 'getActionsMemberCreatorByIdAction()',
      successDescription: 'Success',
    })
    .input(
      type({
        idAction: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getActionsIdActionMemberCreatorField: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/memberCreator/{field}',
      tags: ['action'],
      summary: 'getActionsMemberCreatorByIdActionByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idAction: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getActionsIdActionOrganization: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/organization',
      tags: ['action'],
      summary: 'getActionsOrganizationByIdAction()',
      successDescription: 'Success',
    })
    .input(
      type({
        idAction: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getActionsIdActionOrganizationField: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/organization/{field}',
      tags: ['action'],
      summary: 'getActionsOrganizationByIdActionByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idAction: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putActionsIdActionText: oc
    .route({
      method: 'PUT',
      path: '/actions/{idAction}/text',
      tags: ['action'],
      summary: 'updateActionsTextByIdAction()',
      successDescription: 'Success',
    })
    .input(
      type({
        idAction: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    ),
  getActionsIdActionField: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/{field}',
      tags: ['action'],
      summary: 'getActionsByIdActionByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idAction: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getBatch: oc
    .route({
      method: 'GET',
      path: '/batch',
      tags: ['batch'],
      summary: 'getBatch()',
      successDescription: 'Success',
    })
    .input(type({ urls: type('string'), key: type('string'), token: type('string') })),
  postBoards: oc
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
    ),
  getBoardsIdBoard: oc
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
    ),
  putBoardsIdBoard: oc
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
    ),
  getBoardsIdBoardActions: oc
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
    ),
  getBoardsIdBoardBoardStars: oc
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
    ),
  postBoardsIdBoardCalendarKeyGenerate: oc
    .route({
      method: 'POST',
      path: '/boards/{idBoard}/calendarKey/generate',
      tags: ['board'],
      summary: 'addBoardsCalendarKeyGenerateByIdBoard()',
      successDescription: 'Success',
    })
    .input(type({ idBoard: type('string'), key: type('string'), token: type('string') })),
  getBoardsIdBoardCards: oc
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
    ),
  getBoardsIdBoardCardsFilter: oc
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
    ),
  getBoardsIdBoardCardsIdCard: oc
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
    ),
  getBoardsIdBoardChecklists: oc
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
    ),
  postBoardsIdBoardChecklists: oc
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
    ),
  putBoardsIdBoardClosed: oc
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
    ),
  getBoardsIdBoardDeltas: oc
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
    ),
  putBoardsIdBoardDesc: oc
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
    ),
  postBoardsIdBoardEmailKeyGenerate: oc
    .route({
      method: 'POST',
      path: '/boards/{idBoard}/emailKey/generate',
      tags: ['board'],
      summary: 'addBoardsEmailKeyGenerateByIdBoard()',
      successDescription: 'Success',
    })
    .input(type({ idBoard: type('string'), key: type('string'), token: type('string') })),
  putBoardsIdBoardIdOrganization: oc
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
    ),
  putBoardsIdBoardLabelNamesBlue: oc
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
    ),
  putBoardsIdBoardLabelNamesGreen: oc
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
    ),
  putBoardsIdBoardLabelNamesOrange: oc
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
    ),
  putBoardsIdBoardLabelNamesPurple: oc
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
    ),
  putBoardsIdBoardLabelNamesRed: oc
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
    ),
  putBoardsIdBoardLabelNamesYellow: oc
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
    ),
  getBoardsIdBoardLabels: oc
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
    ),
  postBoardsIdBoardLabels: oc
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
    ),
  getBoardsIdBoardLabelsIdLabel: oc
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
    ),
  getBoardsIdBoardLists: oc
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
    ),
  postBoardsIdBoardLists: oc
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
    ),
  getBoardsIdBoardListsFilter: oc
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
    ),
  postBoardsIdBoardMarkAsViewed: oc
    .route({
      method: 'POST',
      path: '/boards/{idBoard}/markAsViewed',
      tags: ['board'],
      summary: 'addBoardsMarkAsViewedByIdBoard()',
      successDescription: 'Success',
    })
    .input(type({ idBoard: type('string'), key: type('string'), token: type('string') })),
  getBoardsIdBoardMembers: oc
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
    ),
  putBoardsIdBoardMembers: oc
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
    ),
  getBoardsIdBoardMembersFilter: oc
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
    ),
  putBoardsIdBoardMembersIdMember: oc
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
    ),
  deleteBoardsIdBoardMembersIdMember: oc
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
    ),
  getBoardsIdBoardMembersIdMemberCards: oc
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
    ),
  getBoardsIdBoardMembersInvited: oc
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
    ),
  getBoardsIdBoardMembersInvitedField: oc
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
    ),
  getBoardsIdBoardMemberships: oc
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
    ),
  getBoardsIdBoardMembershipsIdMembership: oc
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
    ),
  putBoardsIdBoardMembershipsIdMembership: oc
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
    ),
  getBoardsIdBoardMyPrefs: oc
    .route({
      method: 'GET',
      path: '/boards/{idBoard}/myPrefs',
      tags: ['board'],
      summary: 'getBoardsMyPrefsByIdBoard()',
      successDescription: 'Success',
    })
    .input(type({ idBoard: type('string'), key: type('string'), token: type('string') })),
  putBoardsIdBoardMyPrefsEmailPosition: oc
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
    ),
  putBoardsIdBoardMyPrefsIdEmailList: oc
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
    ),
  putBoardsIdBoardMyPrefsShowListGuide: oc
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
    ),
  putBoardsIdBoardMyPrefsShowSidebar: oc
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
    ),
  putBoardsIdBoardMyPrefsShowSidebarActivity: oc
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
    ),
  putBoardsIdBoardMyPrefsShowSidebarBoardActions: oc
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
    ),
  putBoardsIdBoardMyPrefsShowSidebarMembers: oc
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
    ),
  putBoardsIdBoardName: oc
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
    ),
  getBoardsIdBoardOrganization: oc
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
    ),
  getBoardsIdBoardOrganizationField: oc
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
    ),
  postBoardsIdBoardPowerUps: oc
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
    ),
  deleteBoardsIdBoardPowerUpsPowerUp: oc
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
    ),
  putBoardsIdBoardPrefsBackground: oc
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
    ),
  putBoardsIdBoardPrefsCalendarFeedEnabled: oc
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
    ),
  putBoardsIdBoardPrefsCardAging: oc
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
    ),
  putBoardsIdBoardPrefsCardCovers: oc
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
    ),
  putBoardsIdBoardPrefsComments: oc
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
    ),
  putBoardsIdBoardPrefsInvitations: oc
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
    ),
  putBoardsIdBoardPrefsPermissionLevel: oc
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
    ),
  putBoardsIdBoardPrefsSelfJoin: oc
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
    ),
  putBoardsIdBoardPrefsVoting: oc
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
    ),
  putBoardsIdBoardSubscribed: oc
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
    ),
  getBoardsIdBoardField: oc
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
    ),
  postCards: oc
    .route({
      method: 'POST',
      path: '/cards',
      tags: ['card'],
      summary: 'addCards()',
      successDescription: 'Success',
    })
    .input(
      type({
        key: type('string'),
        token: type('string'),
        'closed?': type('string').describe(' true or false'),
        'desc?': type('string').describe('a string with a length from 0 to 16384'),
        'due?': type('string').describe('A date, or null'),
        'fileSource?': type('string').describe('A file'),
        'idAttachmentCover?': type('string').describe(
          'Id of the image attachment of this card to use as its cover, or null for no cover',
        ),
        'idBoard?': type('string').describe('id of the board the card should be moved to'),
        'idCardSource?': type('string').describe('The id of the card to copy into a new card.'),
        'idLabels?': type('string').describe(
          'A comma-separated list of objectIds, 24-character hex strings',
        ),
        'idList?': type('string').describe('id of the list that the card should be added to'),
        'idMembers?': type('string').describe(
          'A comma-separated list of objectIds, 24-character hex strings',
        ),
        'keepFromSource?': type('string').describe(
          'Properties of the card to copy over from the source.',
        ),
        'labels?': type('string').describe(
          'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
        ),
        'name?': type('string').describe(
          'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
        ),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
        'subscribed?': type('string').describe(' true or false'),
        'urlSource?': type('string').describe('A URL starting with http:// or https:// or null'),
      }),
    ),
  getCardsIdCard: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}',
      tags: ['card'],
      summary: 'getCardsByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        'actions?': type('string'),
        'actions_entities?': type('string'),
        'actions_display?': type('string'),
        'actions_limit?': type('string'),
        'action_fields?': type('string'),
        'action_memberCreator_fields?': type('string'),
        'attachments?': type('string'),
        'attachment_fields?': type('string'),
        'members?': type('string'),
        'member_fields?': type('string'),
        'membersVoted?': type('string'),
        'memberVoted_fields?': type('string'),
        'checkItemStates?': type('string'),
        'checkItemState_fields?': type('string'),
        'checklists?': type('string'),
        'checklist_fields?': type('string'),
        'board?': type('string'),
        'board_fields?': type('string'),
        'list?': type('string'),
        'list_fields?': type('string'),
        'stickers?': type('string'),
        'sticker_fields?': type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putCardsIdCard: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}',
      tags: ['card'],
      summary: 'updateCardsByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        key: type('string'),
        token: type('string'),
        'closed?': type('string').describe(' true or false'),
        'desc?': type('string').describe('a string with a length from 0 to 16384'),
        'due?': type('string').describe('A date, or null'),
        'fileSource?': type('string').describe('A file'),
        'idAttachmentCover?': type('string').describe(
          'Id of the image attachment of this card to use as its cover, or null for no cover',
        ),
        'idBoard?': type('string').describe('id of the board the card should be moved to'),
        'idCardSource?': type('string').describe('The id of the card to copy into a new card.'),
        'idLabels?': type('string').describe(
          'A comma-separated list of objectIds, 24-character hex strings',
        ),
        'idList?': type('string').describe('id of the list that the card should be added to'),
        'idMembers?': type('string').describe(
          'A comma-separated list of objectIds, 24-character hex strings',
        ),
        'keepFromSource?': type('string').describe(
          'Properties of the card to copy over from the source.',
        ),
        'labels?': type('string').describe(
          'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
        ),
        'name?': type('string').describe(
          'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
        ),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
        'subscribed?': type('string').describe(' true or false'),
        'urlSource?': type('string').describe('A URL starting with http:// or https:// or null'),
      }),
    ),
  deleteCardsIdCard: oc
    .route({
      method: 'DELETE',
      path: '/cards/{idCard}',
      tags: ['card'],
      summary: 'deleteCardsByIdCard()',
      successDescription: 'Success',
    })
    .input(type({ idCard: type('string'), key: type('string'), token: type('string') })),
  getCardsIdCardActions: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/actions',
      tags: ['card'],
      summary: 'getCardsActionsByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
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
    ),
  postCardsIdCardActionsComments: oc
    .route({
      method: 'POST',
      path: '/cards/{idCard}/actions/comments',
      tags: ['card'],
      summary: 'addCardsActionsCommentsByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        key: type('string'),
        token: type('string'),
        'text?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    ),
  putCardsIdCardActionsIdActionComments: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/actions/{idAction}/comments',
      tags: ['card'],
      summary: 'updateCardsActionsCommentsByIdCardByIdAction()',
      description: 'This can only be done by the original author of the comment.',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        idAction: type('string'),
        key: type('string'),
        token: type('string'),
        'text?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    ),
  deleteCardsIdCardActionsIdActionComments: oc
    .route({
      method: 'DELETE',
      path: '/cards/{idCard}/actions/{idAction}/comments',
      tags: ['card'],
      summary: 'deleteCardsActionsCommentsByIdCardByIdAction()',
      description:
        'This can only be done by the original author of the comment, or someone with higher permissions than the original author.',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        idAction: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getCardsIdCardAttachments: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/attachments',
      tags: ['card'],
      summary: 'getCardsAttachmentsByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        'fields?': type('string'),
        'filter?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  postCardsIdCardAttachments: oc
    .route({
      method: 'POST',
      path: '/cards/{idCard}/attachments',
      tags: ['card'],
      summary: 'addCardsAttachmentsByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        key: type('string'),
        token: type('string'),
        'file?': type('string').describe('A file'),
        'mimeType?': type('string').describe('a string with a length from 0 to 256'),
        'name?': type('string').describe('a string with a length from 0 to 256'),
        'url?': type('string').describe('A URL starting with http:// or https:// or null'),
      }),
    ),
  getCardsIdCardAttachmentsIdAttachment: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/attachments/{idAttachment}',
      tags: ['card'],
      summary: 'getCardsAttachmentsByIdCardByIdAttachment()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        idAttachment: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  deleteCardsIdCardAttachmentsIdAttachment: oc
    .route({
      method: 'DELETE',
      path: '/cards/{idCard}/attachments/{idAttachment}',
      tags: ['card'],
      summary: 'deleteCardsAttachmentsByIdCardByIdAttachment()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        idAttachment: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getCardsIdCardBoard: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/board',
      tags: ['card'],
      summary: 'getCardsBoardByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getCardsIdCardBoardField: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/board/{field}',
      tags: ['card'],
      summary: 'getCardsBoardByIdCardByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getCardsIdCardCheckItemStates: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/checkItemStates',
      tags: ['card'],
      summary: 'getCardsCheckItemStatesByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putCardsIdCardChecklistIdChecklistCurrentCheckItemIdCheckItem: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/checklist/{idChecklistCurrent}/checkItem/{idCheckItem}',
      tags: ['card'],
      summary: 'updateCardsChecklistCheckItemByIdCardByIdChecklistCurrentByIdCheckItem()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        idChecklistCurrent: type('string'),
        idCheckItem: type('string'),
        key: type('string'),
        token: type('string'),
        'idChecklist?': type('string').describe('An id, or null'),
        'name?': type('string').describe('a string with a length from 1 to 16384'),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
        'state?': type('string').describe('One of: complete, false, incomplete or true'),
      }),
    ),
  postCardsIdCardChecklistIdChecklistCheckItem: oc
    .route({
      method: 'POST',
      path: '/cards/{idCard}/checklist/{idChecklist}/checkItem',
      tags: ['card'],
      summary: 'addCardsChecklistCheckItemByIdCardByIdChecklist()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        idChecklist: type('string'),
        key: type('string'),
        token: type('string'),
        'name?': type('string').describe('a string with a length from 1 to 16384'),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
      }),
    ),
  deleteCardsIdCardChecklistIdChecklistCheckItemIdCheckItem: oc
    .route({
      method: 'DELETE',
      path: '/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}',
      tags: ['card'],
      summary: 'deleteCardsChecklistCheckItemByIdCardByIdChecklistByIdCheckItem()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        idChecklist: type('string'),
        idCheckItem: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  postCardsIdCardChecklistIdChecklistCheckItemIdCheckItemConvertToCard: oc
    .route({
      method: 'POST',
      path: '/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}/convertToCard',
      tags: ['card'],
      summary: 'addCardsChecklistCheckItemConvertToCardByIdCardByIdChecklistByIdCheckItem()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        idChecklist: type('string'),
        idCheckItem: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemName: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}/name',
      tags: ['card'],
      summary: 'updateCardsChecklistCheckItemNameByIdCardByIdChecklistByIdCheckItem()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        idChecklist: type('string'),
        idCheckItem: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    ),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemPos: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}/pos',
      tags: ['card'],
      summary: 'updateCardsChecklistCheckItemPosByIdCardByIdChecklistByIdCheckItem()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        idChecklist: type('string'),
        idCheckItem: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('A position. top , bottom , or a positive number.'),
      }),
    ),
  putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemState: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/checklist/{idChecklist}/checkItem/{idCheckItem}/state',
      tags: ['card'],
      summary: 'updateCardsChecklistCheckItemStateByIdCardByIdChecklistByIdCheckItem()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        idChecklist: type('string'),
        idCheckItem: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('One of: complete, false, incomplete or true'),
      }),
    ),
  getCardsIdCardChecklists: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/checklists',
      tags: ['card'],
      summary: 'getCardsChecklistsByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        'cards?': type('string'),
        'card_fields?': type('string'),
        'checkItems?': type('string'),
        'checkItem_fields?': type('string'),
        'filter?': type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  postCardsIdCardChecklists: oc
    .route({
      method: 'POST',
      path: '/cards/{idCard}/checklists',
      tags: ['card'],
      summary: 'addCardsChecklistsByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        key: type('string'),
        token: type('string'),
        'idChecklistSource?': type('string').describe(
          'The id of the source checklist to copy into a new checklist.',
        ),
        'name?': type('string').describe('a string with a length from 0 to 16384'),
        'value?': type('string').describe(
          'The id of the checklist to add to the card, or null to create a new one.',
        ),
      }),
    ),
  deleteCardsIdCardChecklistsIdChecklist: oc
    .route({
      method: 'DELETE',
      path: '/cards/{idCard}/checklists/{idChecklist}',
      tags: ['card'],
      summary: 'deleteCardsChecklistsByIdCardByIdChecklist()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        idChecklist: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putCardsIdCardClosed: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/closed',
      tags: ['card'],
      summary: 'updateCardsClosedByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe(' true or false'),
      }),
    ),
  putCardsIdCardDesc: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/desc',
      tags: ['card'],
      summary: 'updateCardsDescByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    ),
  putCardsIdCardDue: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/due',
      tags: ['card'],
      summary: 'updateCardsDueByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('A date, or null'),
      }),
    ),
  putCardsIdCardIdAttachmentCover: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/idAttachmentCover',
      tags: ['card'],
      summary: 'updateCardsIdAttachmentCoverByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe(
          'Id of the image attachment of this card to use as its cover, or null for no cover',
        ),
      }),
    ),
  putCardsIdCardIdBoard: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/idBoard',
      tags: ['card'],
      summary: 'updateCardsIdBoardByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        key: type('string'),
        token: type('string'),
        'idList?': type('string').describe(
          'id of the list that the card should be moved to on the new board',
        ),
        'value?': type('string').describe('id of the board the card should be moved to'),
      }),
    ),
  postCardsIdCardIdLabels: oc
    .route({
      method: 'POST',
      path: '/cards/{idCard}/idLabels',
      tags: ['card'],
      summary: 'addCardsIdLabelsByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('The id of the label to add'),
      }),
    ),
  deleteCardsIdCardIdLabelsIdLabel: oc
    .route({
      method: 'DELETE',
      path: '/cards/{idCard}/idLabels/{idLabel}',
      tags: ['card'],
      summary: 'deleteCardsIdLabelsByIdCardByIdLabel()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        idLabel: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putCardsIdCardIdList: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/idList',
      tags: ['card'],
      summary: 'updateCardsIdListByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('id of the list the card should be moved to'),
      }),
    ),
  postCardsIdCardIdMembers: oc
    .route({
      method: 'POST',
      path: '/cards/{idCard}/idMembers',
      tags: ['card'],
      summary: 'addCardsIdMembersByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('The id of the member to add to the card'),
      }),
    ),
  putCardsIdCardIdMembers: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/idMembers',
      tags: ['card'],
      summary: 'updateCardsIdMembersByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('The id of the member to add to the card'),
      }),
    ),
  deleteCardsIdCardIdMembersIdMember: oc
    .route({
      method: 'DELETE',
      path: '/cards/{idCard}/idMembers/{idMember}',
      tags: ['card'],
      summary: 'deleteCardsIdMembersByIdCardByIdMember()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        idMember: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  postCardsIdCardLabels: oc
    .route({
      method: 'POST',
      path: '/cards/{idCard}/labels',
      tags: ['card'],
      summary: 'addCardsLabelsByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        key: type('string'),
        token: type('string'),
        'color?': type('string').describe('A valid label color or null'),
        'name?': type('string').describe('a string with a length from 0 to 16384'),
        'value?': type('string').describe(
          'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
        ),
      }),
    ),
  putCardsIdCardLabels: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/labels',
      tags: ['card'],
      summary: 'updateCardsLabelsByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        key: type('string'),
        token: type('string'),
        'color?': type('string').describe('A valid label color or null'),
        'name?': type('string').describe('a string with a length from 0 to 16384'),
        'value?': type('string').describe(
          'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
        ),
      }),
    ),
  deleteCardsIdCardLabelsColor: oc
    .route({
      method: 'DELETE',
      path: '/cards/{idCard}/labels/{color}',
      tags: ['card'],
      summary: 'deleteCardsLabelsByIdCardByColor()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        color: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getCardsIdCardList: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/list',
      tags: ['card'],
      summary: 'getCardsListByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getCardsIdCardListField: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/list/{field}',
      tags: ['card'],
      summary: 'getCardsListByIdCardByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  postCardsIdCardMarkAssociatedNotificationsRead: oc
    .route({
      method: 'POST',
      path: '/cards/{idCard}/markAssociatedNotificationsRead',
      tags: ['card'],
      summary: 'addCardsMarkAssociatedNotificationsReadByIdCard()',
      successDescription: 'Success',
    })
    .input(type({ idCard: type('string'), key: type('string'), token: type('string') })),
  getCardsIdCardMembers: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/members',
      tags: ['card'],
      summary: 'getCardsMembersByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getCardsIdCardMembersVoted: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/membersVoted',
      tags: ['card'],
      summary: 'getCardsMembersVotedByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  postCardsIdCardMembersVoted: oc
    .route({
      method: 'POST',
      path: '/cards/{idCard}/membersVoted',
      tags: ['card'],
      summary: 'addCardsMembersVotedByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('The id of the member to vote &#39;yes&#39; on the card'),
      }),
    ),
  deleteCardsIdCardMembersVotedIdMember: oc
    .route({
      method: 'DELETE',
      path: '/cards/{idCard}/membersVoted/{idMember}',
      tags: ['card'],
      summary: 'deleteCardsMembersVotedByIdCardByIdMember()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        idMember: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putCardsIdCardName: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/name',
      tags: ['card'],
      summary: 'updateCardsNameByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    ),
  putCardsIdCardPos: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/pos',
      tags: ['card'],
      summary: 'updateCardsPosByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('A position. top , bottom , or a positive number.'),
      }),
    ),
  getCardsIdCardStickers: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/stickers',
      tags: ['card'],
      summary: 'getCardsStickersByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  postCardsIdCardStickers: oc
    .route({
      method: 'POST',
      path: '/cards/{idCard}/stickers',
      tags: ['card'],
      summary: 'addCardsStickersByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        key: type('string'),
        token: type('string'),
        'image?': type('string').describe('a string with a length from 0 to 16384'),
        'left?': type('string').describe('undefined'),
        'rotate?': type('string').describe('undefined'),
        'top?': type('string').describe('undefined'),
        'zIndex?': type('string').describe('Valid Z values for stickers, must be an integer'),
      }),
    ),
  getCardsIdCardStickersIdSticker: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/stickers/{idSticker}',
      tags: ['card'],
      summary: 'getCardsStickersByIdCardByIdSticker()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        idSticker: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putCardsIdCardStickersIdSticker: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/stickers/{idSticker}',
      tags: ['card'],
      summary: 'updateCardsStickersByIdCardByIdSticker()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        idSticker: type('string'),
        key: type('string'),
        token: type('string'),
        'image?': type('string').describe('a string with a length from 0 to 16384'),
        'left?': type('string').describe('undefined'),
        'rotate?': type('string').describe('undefined'),
        'top?': type('string').describe('undefined'),
        'zIndex?': type('string').describe('Valid Z values for stickers, must be an integer'),
      }),
    ),
  deleteCardsIdCardStickersIdSticker: oc
    .route({
      method: 'DELETE',
      path: '/cards/{idCard}/stickers/{idSticker}',
      tags: ['card'],
      summary: 'deleteCardsStickersByIdCardByIdSticker()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        idSticker: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putCardsIdCardSubscribed: oc
    .route({
      method: 'PUT',
      path: '/cards/{idCard}/subscribed',
      tags: ['card'],
      summary: 'updateCardsSubscribedByIdCard()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe(' true or false'),
      }),
    ),
  getCardsIdCardField: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/{field}',
      tags: ['card'],
      summary: 'getCardsByIdCardByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idCard: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  postChecklists: oc
    .route({
      method: 'POST',
      path: '/checklists',
      tags: ['checklist'],
      summary: 'addChecklists()',
      successDescription: 'Success',
    })
    .input(
      type({
        key: type('string'),
        token: type('string'),
        'idBoard?': type('string').describe(
          'id of the board that the checklist should be added to',
        ),
        'idCard?': type('string').describe('id of the card that the checklist should be added to'),
        'idChecklistSource?': type('string').describe(
          'The id of the source checklist to copy into a new checklist.',
        ),
        'name?': type('string').describe('a string with a length from 0 to 16384'),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
      }),
    ),
  getChecklistsIdChecklist: oc
    .route({
      method: 'GET',
      path: '/checklists/{idChecklist}',
      tags: ['checklist'],
      summary: 'getChecklistsByIdChecklist()',
      successDescription: 'Success',
    })
    .input(
      type({
        idChecklist: type('string'),
        'cards?': type('string'),
        'card_fields?': type('string'),
        'checkItems?': type('string'),
        'checkItem_fields?': type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putChecklistsIdChecklist: oc
    .route({
      method: 'PUT',
      path: '/checklists/{idChecklist}',
      tags: ['checklist'],
      summary: 'updateChecklistsByIdChecklist()',
      successDescription: 'Success',
    })
    .input(
      type({
        idChecklist: type('string'),
        key: type('string'),
        token: type('string'),
        'idBoard?': type('string').describe(
          'id of the board that the checklist should be added to',
        ),
        'idCard?': type('string').describe('id of the card that the checklist should be added to'),
        'idChecklistSource?': type('string').describe(
          'The id of the source checklist to copy into a new checklist.',
        ),
        'name?': type('string').describe('a string with a length from 0 to 16384'),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
      }),
    ),
  deleteChecklistsIdChecklist: oc
    .route({
      method: 'DELETE',
      path: '/checklists/{idChecklist}',
      tags: ['checklist'],
      summary: 'deleteChecklistsByIdChecklist()',
      successDescription: 'Success',
    })
    .input(type({ idChecklist: type('string'), key: type('string'), token: type('string') })),
  getChecklistsIdChecklistBoard: oc
    .route({
      method: 'GET',
      path: '/checklists/{idChecklist}/board',
      tags: ['checklist'],
      summary: 'getChecklistsBoardByIdChecklist()',
      successDescription: 'Success',
    })
    .input(
      type({
        idChecklist: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getChecklistsIdChecklistBoardField: oc
    .route({
      method: 'GET',
      path: '/checklists/{idChecklist}/board/{field}',
      tags: ['checklist'],
      summary: 'getChecklistsBoardByIdChecklistByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idChecklist: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getChecklistsIdChecklistCards: oc
    .route({
      method: 'GET',
      path: '/checklists/{idChecklist}/cards',
      tags: ['checklist'],
      summary: 'getChecklistsCardsByIdChecklist()',
      successDescription: 'Success',
    })
    .input(
      type({
        idChecklist: type('string'),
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
    ),
  getChecklistsIdChecklistCardsFilter: oc
    .route({
      method: 'GET',
      path: '/checklists/{idChecklist}/cards/{filter}',
      tags: ['checklist'],
      summary: 'getChecklistsCardsByIdChecklistByFilter()',
      successDescription: 'Success',
    })
    .input(
      type({
        idChecklist: type('string'),
        filter: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getChecklistsIdChecklistCheckItems: oc
    .route({
      method: 'GET',
      path: '/checklists/{idChecklist}/checkItems',
      tags: ['checklist'],
      summary: 'getChecklistsCheckItemsByIdChecklist()',
      successDescription: 'Success',
    })
    .input(
      type({
        idChecklist: type('string'),
        'filter?': type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  postChecklistsIdChecklistCheckItems: oc
    .route({
      method: 'POST',
      path: '/checklists/{idChecklist}/checkItems',
      tags: ['checklist'],
      summary: 'addChecklistsCheckItemsByIdChecklist()',
      successDescription: 'Success',
    })
    .input(
      type({
        idChecklist: type('string'),
        key: type('string'),
        token: type('string'),
        'checked?': type('string').describe(' true or false'),
        'name?': type('string').describe('a string with a length from 1 to 16384'),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
      }),
    ),
  getChecklistsIdChecklistCheckItemsIdCheckItem: oc
    .route({
      method: 'GET',
      path: '/checklists/{idChecklist}/checkItems/{idCheckItem}',
      tags: ['checklist'],
      summary: 'getChecklistsCheckItemsByIdChecklistByIdCheckItem()',
      successDescription: 'Success',
    })
    .input(
      type({
        idChecklist: type('string'),
        idCheckItem: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  deleteChecklistsIdChecklistCheckItemsIdCheckItem: oc
    .route({
      method: 'DELETE',
      path: '/checklists/{idChecklist}/checkItems/{idCheckItem}',
      tags: ['checklist'],
      summary: 'deleteChecklistsCheckItemsByIdChecklistByIdCheckItem()',
      successDescription: 'Success',
    })
    .input(
      type({
        idChecklist: type('string'),
        idCheckItem: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putChecklistsIdChecklistIdCard: oc
    .route({
      method: 'PUT',
      path: '/checklists/{idChecklist}/idCard',
      tags: ['checklist'],
      summary: 'updateChecklistsIdCardByIdChecklist()',
      successDescription: 'Success',
    })
    .input(
      type({
        idChecklist: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('The id of the card that the checklist is on'),
      }),
    ),
  putChecklistsIdChecklistName: oc
    .route({
      method: 'PUT',
      path: '/checklists/{idChecklist}/name',
      tags: ['checklist'],
      summary: 'updateChecklistsNameByIdChecklist()',
      successDescription: 'Success',
    })
    .input(
      type({
        idChecklist: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    ),
  putChecklistsIdChecklistPos: oc
    .route({
      method: 'PUT',
      path: '/checklists/{idChecklist}/pos',
      tags: ['checklist'],
      summary: 'updateChecklistsPosByIdChecklist()',
      successDescription: 'Success',
    })
    .input(
      type({
        idChecklist: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('A position. top , bottom , or a positive number.'),
      }),
    ),
  getChecklistsIdChecklistField: oc
    .route({
      method: 'GET',
      path: '/checklists/{idChecklist}/{field}',
      tags: ['checklist'],
      summary: 'getChecklistsByIdChecklistByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idChecklist: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  postLabels: oc
    .route({
      method: 'POST',
      path: '/labels',
      tags: ['label'],
      summary: 'addLabels()',
      successDescription: 'Success',
    })
    .input(
      type({
        key: type('string'),
        token: type('string'),
        'color?': type('string').describe('A valid label color or null'),
        'idBoard?': type('string').describe('An id'),
        'name?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    ),
  getLabelsIdLabel: oc
    .route({
      method: 'GET',
      path: '/labels/{idLabel}',
      tags: ['label'],
      summary: 'getLabelsByIdLabel()',
      successDescription: 'Success',
    })
    .input(
      type({
        idLabel: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putLabelsIdLabel: oc
    .route({
      method: 'PUT',
      path: '/labels/{idLabel}',
      tags: ['label'],
      summary: 'updateLabelsByIdLabel()',
      successDescription: 'Success',
    })
    .input(
      type({
        idLabel: type('string'),
        key: type('string'),
        token: type('string'),
        'color?': type('string').describe('A valid label color or null'),
        'idBoard?': type('string').describe('An id'),
        'name?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    ),
  deleteLabelsIdLabel: oc
    .route({
      method: 'DELETE',
      path: '/labels/{idLabel}',
      tags: ['label'],
      summary: 'deleteLabelsByIdLabel()',
      successDescription: 'Success',
    })
    .input(type({ idLabel: type('string'), key: type('string'), token: type('string') })),
  getLabelsIdLabelBoard: oc
    .route({
      method: 'GET',
      path: '/labels/{idLabel}/board',
      tags: ['label'],
      summary: 'getLabelsBoardByIdLabel()',
      successDescription: 'Success',
    })
    .input(
      type({
        idLabel: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getLabelsIdLabelBoardField: oc
    .route({
      method: 'GET',
      path: '/labels/{idLabel}/board/{field}',
      tags: ['label'],
      summary: 'getLabelsBoardByIdLabelByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idLabel: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putLabelsIdLabelColor: oc
    .route({
      method: 'PUT',
      path: '/labels/{idLabel}/color',
      tags: ['label'],
      summary: 'updateLabelsColorByIdLabel()',
      successDescription: 'Success',
    })
    .input(
      type({
        idLabel: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('A valid label color or null'),
      }),
    ),
  putLabelsIdLabelName: oc
    .route({
      method: 'PUT',
      path: '/labels/{idLabel}/name',
      tags: ['label'],
      summary: 'updateLabelsNameByIdLabel()',
      successDescription: 'Success',
    })
    .input(
      type({
        idLabel: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    ),
  postLists: oc
    .route({
      method: 'POST',
      path: '/lists',
      tags: ['list'],
      summary: 'addLists()',
      successDescription: 'Success',
    })
    .input(
      type({
        key: type('string'),
        token: type('string'),
        'closed?': type('string').describe(' true or false'),
        'idBoard?': type('string').describe('id of the board that the list should be added to'),
        'idListSource?': type('string').describe('The id of the list to copy into a new list.'),
        'name?': type('string').describe('a string with a length from 1 to 16384'),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
        'subscribed?': type('string').describe(' true or false'),
      }),
    ),
  getListsIdList: oc
    .route({
      method: 'GET',
      path: '/lists/{idList}',
      tags: ['list'],
      summary: 'getListsByIdList()',
      successDescription: 'Success',
    })
    .input(
      type({
        idList: type('string'),
        'cards?': type('string'),
        'card_fields?': type('string'),
        'board?': type('string'),
        'board_fields?': type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putListsIdList: oc
    .route({
      method: 'PUT',
      path: '/lists/{idList}',
      tags: ['list'],
      summary: 'updateListsByIdList()',
      successDescription: 'Success',
    })
    .input(
      type({
        idList: type('string'),
        key: type('string'),
        token: type('string'),
        'closed?': type('string').describe(' true or false'),
        'idBoard?': type('string').describe('id of the board that the list should be added to'),
        'idListSource?': type('string').describe('The id of the list to copy into a new list.'),
        'name?': type('string').describe('a string with a length from 1 to 16384'),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
        'subscribed?': type('string').describe(' true or false'),
      }),
    ),
  getListsIdListActions: oc
    .route({
      method: 'GET',
      path: '/lists/{idList}/actions',
      tags: ['list'],
      summary: 'getListsActionsByIdList()',
      successDescription: 'Success',
    })
    .input(
      type({
        idList: type('string'),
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
    ),
  postListsIdListArchiveAllCards: oc
    .route({
      method: 'POST',
      path: '/lists/{idList}/archiveAllCards',
      tags: ['list'],
      summary: 'addListsArchiveAllCardsByIdList()',
      successDescription: 'Success',
    })
    .input(type({ idList: type('string'), key: type('string'), token: type('string') })),
  getListsIdListBoard: oc
    .route({
      method: 'GET',
      path: '/lists/{idList}/board',
      tags: ['list'],
      summary: 'getListsBoardByIdList()',
      successDescription: 'Success',
    })
    .input(
      type({
        idList: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getListsIdListBoardField: oc
    .route({
      method: 'GET',
      path: '/lists/{idList}/board/{field}',
      tags: ['list'],
      summary: 'getListsBoardByIdListByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idList: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getListsIdListCards: oc
    .route({
      method: 'GET',
      path: '/lists/{idList}/cards',
      tags: ['list'],
      summary: 'getListsCardsByIdList()',
      successDescription: 'Success',
    })
    .input(
      type({
        idList: type('string'),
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
    ),
  postListsIdListCards: oc
    .route({
      method: 'POST',
      path: '/lists/{idList}/cards',
      tags: ['list'],
      summary: 'addListsCardsByIdList()',
      successDescription: 'Success',
    })
    .input(
      type({
        idList: type('string'),
        key: type('string'),
        token: type('string'),
        'desc?': type('string').describe('a string with a length from 0 to 16384'),
        'due?': type('string').describe('A date, or null'),
        'idMembers?': type('string').describe(
          'A comma-separated list of objectIds, 24-character hex strings',
        ),
        'labels?': type('string').describe(
          'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
        ),
        'name?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    ),
  getListsIdListCardsFilter: oc
    .route({
      method: 'GET',
      path: '/lists/{idList}/cards/{filter}',
      tags: ['list'],
      summary: 'getListsCardsByIdListByFilter()',
      successDescription: 'Success',
    })
    .input(
      type({
        idList: type('string'),
        filter: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putListsIdListClosed: oc
    .route({
      method: 'PUT',
      path: '/lists/{idList}/closed',
      tags: ['list'],
      summary: 'updateListsClosedByIdList()',
      successDescription: 'Success',
    })
    .input(
      type({
        idList: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe(' true or false'),
      }),
    ),
  putListsIdListIdBoard: oc
    .route({
      method: 'PUT',
      path: '/lists/{idList}/idBoard',
      tags: ['list'],
      summary: 'updateListsIdBoardByIdList()',
      successDescription: 'Success',
    })
    .input(
      type({
        idList: type('string'),
        key: type('string'),
        token: type('string'),
        'pos?': type('string').describe('position of the list on the new board'),
        'value?': type('string').describe('id of the board the list should be moved to'),
      }),
    ),
  postListsIdListMoveAllCards: oc
    .route({
      method: 'POST',
      path: '/lists/{idList}/moveAllCards',
      tags: ['list'],
      summary: 'addListsMoveAllCardsByIdList()',
      successDescription: 'Success',
    })
    .input(
      type({
        idList: type('string'),
        key: type('string'),
        token: type('string'),
        'idBoard?': type('string').describe('id of the board that the cards should be moved to'),
      }),
    ),
  putListsIdListName: oc
    .route({
      method: 'PUT',
      path: '/lists/{idList}/name',
      tags: ['list'],
      summary: 'updateListsNameByIdList()',
      successDescription: 'Success',
    })
    .input(
      type({
        idList: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    ),
  putListsIdListPos: oc
    .route({
      method: 'PUT',
      path: '/lists/{idList}/pos',
      tags: ['list'],
      summary: 'updateListsPosByIdList()',
      successDescription: 'Success',
    })
    .input(
      type({
        idList: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('A position. top , bottom , or a positive number.'),
      }),
    ),
  putListsIdListSubscribed: oc
    .route({
      method: 'PUT',
      path: '/lists/{idList}/subscribed',
      tags: ['list'],
      summary: 'updateListsSubscribedByIdList()',
      successDescription: 'Success',
    })
    .input(
      type({
        idList: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe(' true or false'),
      }),
    ),
  getListsIdListField: oc
    .route({
      method: 'GET',
      path: '/lists/{idList}/{field}',
      tags: ['list'],
      summary: 'getListsByIdListByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idList: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getMembersIdMember: oc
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
    ),
  putMembersIdMember: oc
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
    ),
  getMembersIdMemberActions: oc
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
    ),
  postMembersIdMemberAvatar: oc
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
    ),
  putMembersIdMemberAvatarSource: oc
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
    ),
  putMembersIdMemberBio: oc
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
    ),
  getMembersIdMemberBoardBackgrounds: oc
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
    ),
  postMembersIdMemberBoardBackgrounds: oc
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
    ),
  getMembersIdMemberBoardBackgroundsIdBoardBackground: oc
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
    ),
  putMembersIdMemberBoardBackgroundsIdBoardBackground: oc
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
    ),
  deleteMembersIdMemberBoardBackgroundsIdBoardBackground: oc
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
    ),
  getMembersIdMemberBoardStars: oc
    .route({
      method: 'GET',
      path: '/members/{idMember}/boardStars',
      tags: ['member'],
      summary: 'getMembersBoardStarsByIdMember()',
      successDescription: 'Success',
    })
    .input(type({ idMember: type('string'), key: type('string'), token: type('string') })),
  postMembersIdMemberBoardStars: oc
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
    ),
  getMembersIdMemberBoardStarsIdBoardStar: oc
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
    ),
  putMembersIdMemberBoardStarsIdBoardStar: oc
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
    ),
  deleteMembersIdMemberBoardStarsIdBoardStar: oc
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
    ),
  putMembersIdMemberBoardStarsIdBoardStarIdBoard: oc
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
    ),
  putMembersIdMemberBoardStarsIdBoardStarPos: oc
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
    ),
  getMembersIdMemberBoards: oc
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
    ),
  getMembersIdMemberBoardsFilter: oc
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
    ),
  getMembersIdMemberBoardsInvited: oc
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
    ),
  getMembersIdMemberBoardsInvitedField: oc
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
    ),
  getMembersIdMemberCards: oc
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
    ),
  getMembersIdMemberCardsFilter: oc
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
    ),
  getMembersIdMemberCustomBoardBackgrounds: oc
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
    ),
  postMembersIdMemberCustomBoardBackgrounds: oc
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
    ),
  getMembersIdMemberCustomBoardBackgroundsIdBoardBackground: oc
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
    ),
  putMembersIdMemberCustomBoardBackgroundsIdBoardBackground: oc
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
    ),
  deleteMembersIdMemberCustomBoardBackgroundsIdBoardBackground: oc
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
    ),
  getMembersIdMemberCustomEmoji: oc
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
    ),
  postMembersIdMemberCustomEmoji: oc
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
    ),
  getMembersIdMemberCustomEmojiIdCustomEmoji: oc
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
    ),
  getMembersIdMemberCustomStickers: oc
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
    ),
  postMembersIdMemberCustomStickers: oc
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
    ),
  getMembersIdMemberCustomStickersIdCustomSticker: oc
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
    ),
  deleteMembersIdMemberCustomStickersIdCustomSticker: oc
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
    ),
  getMembersIdMemberDeltas: oc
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
    ),
  putMembersIdMemberFullName: oc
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
    ),
  putMembersIdMemberInitials: oc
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
    ),
  getMembersIdMemberNotifications: oc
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
    ),
  getMembersIdMemberNotificationsFilter: oc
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
    ),
  postMembersIdMemberOneTimeMessagesDismissed: oc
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
    ),
  getMembersIdMemberOrganizations: oc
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
    ),
  getMembersIdMemberOrganizationsFilter: oc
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
    ),
  getMembersIdMemberOrganizationsInvited: oc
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
    ),
  getMembersIdMemberOrganizationsInvitedField: oc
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
    ),
  putMembersIdMemberPrefsColorBlind: oc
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
    ),
  putMembersIdMemberPrefsLocale: oc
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
    ),
  putMembersIdMemberPrefsMinutesBetweenSummaries: oc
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
    ),
  getMembersIdMemberSavedSearches: oc
    .route({
      method: 'GET',
      path: '/members/{idMember}/savedSearches',
      tags: ['member'],
      summary: 'getMembersSavedSearchesByIdMember()',
      successDescription: 'Success',
    })
    .input(type({ idMember: type('string'), key: type('string'), token: type('string') })),
  postMembersIdMemberSavedSearches: oc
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
        'name?': type('string').describe(
          'A non-empty string with at least one non-space character',
        ),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
        'query?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    ),
  getMembersIdMemberSavedSearchesIdSavedSearch: oc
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
    ),
  putMembersIdMemberSavedSearchesIdSavedSearch: oc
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
        'name?': type('string').describe(
          'A non-empty string with at least one non-space character',
        ),
        'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
        'query?': type('string').describe('a string with a length from 1 to 16384'),
      }),
    ),
  deleteMembersIdMemberSavedSearchesIdSavedSearch: oc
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
    ),
  putMembersIdMemberSavedSearchesIdSavedSearchName: oc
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
        'value?': type('string').describe(
          'A non-empty string with at least one non-space character',
        ),
      }),
    ),
  putMembersIdMemberSavedSearchesIdSavedSearchPos: oc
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
    ),
  putMembersIdMemberSavedSearchesIdSavedSearchQuery: oc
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
    ),
  getMembersIdMemberTokens: oc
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
    ),
  putMembersIdMemberUsername: oc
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
    ),
  getMembersIdMemberField: oc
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
    ),
  postNotificationsAllRead: oc
    .route({
      method: 'POST',
      path: '/notifications/all/read',
      tags: ['notification'],
      summary: 'addNotificationsAllRead()',
      successDescription: 'Success',
    })
    .input(type({ key: type('string'), token: type('string') })),
  getNotificationsIdNotification: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}',
      tags: ['notification'],
      summary: 'getNotificationsByIdNotification()',
      successDescription: 'Success',
    })
    .input(
      type({
        idNotification: type('string'),
        'display?': type('string'),
        'entities?': type('string'),
        'fields?': type('string'),
        'memberCreator?': type('string'),
        'memberCreator_fields?': type('string'),
        'board?': type('string'),
        'board_fields?': type('string'),
        'list?': type('string'),
        'card?': type('string'),
        'card_fields?': type('string'),
        'organization?': type('string'),
        'organization_fields?': type('string'),
        'member?': type('string'),
        'member_fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putNotificationsIdNotification: oc
    .route({
      method: 'PUT',
      path: '/notifications/{idNotification}',
      tags: ['notification'],
      summary: 'updateNotificationsByIdNotification()',
      successDescription: 'Success',
    })
    .input(
      type({
        idNotification: type('string'),
        key: type('string'),
        token: type('string'),
        'unread?': type('string').describe(' true or false'),
      }),
    ),
  getNotificationsIdNotificationBoard: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}/board',
      tags: ['notification'],
      summary: 'getNotificationsBoardByIdNotification()',
      successDescription: 'Success',
    })
    .input(
      type({
        idNotification: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getNotificationsIdNotificationBoardField: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}/board/{field}',
      tags: ['notification'],
      summary: 'getNotificationsBoardByIdNotificationByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idNotification: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getNotificationsIdNotificationCard: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}/card',
      tags: ['notification'],
      summary: 'getNotificationsCardByIdNotification()',
      successDescription: 'Success',
    })
    .input(
      type({
        idNotification: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getNotificationsIdNotificationCardField: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}/card/{field}',
      tags: ['notification'],
      summary: 'getNotificationsCardByIdNotificationByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idNotification: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getNotificationsIdNotificationDisplay: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}/display',
      tags: ['notification'],
      summary: 'getNotificationsDisplayByIdNotification()',
      successDescription: 'Success',
    })
    .input(type({ idNotification: type('string'), key: type('string'), token: type('string') })),
  getNotificationsIdNotificationEntities: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}/entities',
      tags: ['notification'],
      summary: 'getNotificationsEntitiesByIdNotification()',
      successDescription: 'Success',
    })
    .input(type({ idNotification: type('string'), key: type('string'), token: type('string') })),
  getNotificationsIdNotificationList: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}/list',
      tags: ['notification'],
      summary: 'getNotificationsListByIdNotification()',
      successDescription: 'Success',
    })
    .input(
      type({
        idNotification: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getNotificationsIdNotificationListField: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}/list/{field}',
      tags: ['notification'],
      summary: 'getNotificationsListByIdNotificationByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idNotification: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getNotificationsIdNotificationMember: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}/member',
      tags: ['notification'],
      summary: 'getNotificationsMemberByIdNotification()',
      successDescription: 'Success',
    })
    .input(
      type({
        idNotification: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getNotificationsIdNotificationMemberField: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}/member/{field}',
      tags: ['notification'],
      summary: 'getNotificationsMemberByIdNotificationByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idNotification: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getNotificationsIdNotificationMemberCreator: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}/memberCreator',
      tags: ['notification'],
      summary: 'getNotificationsMemberCreatorByIdNotification()',
      successDescription: 'Success',
    })
    .input(
      type({
        idNotification: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getNotificationsIdNotificationMemberCreatorField: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}/memberCreator/{field}',
      tags: ['notification'],
      summary: 'getNotificationsMemberCreatorByIdNotificationByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idNotification: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getNotificationsIdNotificationOrganization: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}/organization',
      tags: ['notification'],
      summary: 'getNotificationsOrganizationByIdNotification()',
      successDescription: 'Success',
    })
    .input(
      type({
        idNotification: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getNotificationsIdNotificationOrganizationField: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}/organization/{field}',
      tags: ['notification'],
      summary: 'getNotificationsOrganizationByIdNotificationByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idNotification: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putNotificationsIdNotificationUnread: oc
    .route({
      method: 'PUT',
      path: '/notifications/{idNotification}/unread',
      tags: ['notification'],
      summary: 'updateNotificationsUnreadByIdNotification()',
      successDescription: 'Success',
    })
    .input(
      type({
        idNotification: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe(' true or false'),
      }),
    ),
  getNotificationsIdNotificationField: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}/{field}',
      tags: ['notification'],
      summary: 'getNotificationsByIdNotificationByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idNotification: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  postOrganizations: oc
    .route({
      method: 'POST',
      path: '/organizations',
      tags: ['organization'],
      summary: 'addOrganizations()',
      successDescription: 'Success',
    })
    .input(
      type({
        key: type('string'),
        token: type('string'),
        'desc?': type('string').describe('a string with a length from 0 to 16384'),
        'displayName?': type('string').describe(
          'A string with a length of at least 1.  Cannot begin or end with a space.',
        ),
        'name?': type('string').describe('a string with a length from 0 to 16384'),
        'prefs/associatedDomain?': type('string').describe(
          'The google apps domain to link this org to.',
        ),
        'prefs/boardVisibilityRestrict/org?': type('string').describe('One of: admin, none or org'),
        'prefs/boardVisibilityRestrict/private?': type('string').describe(
          'One of: admin, none or org',
        ),
        'prefs/boardVisibilityRestrict/public?': type('string').describe(
          'One of: admin, none or org',
        ),
        'prefs/externalMembersDisabled?': type('string').describe(' true or false'),
        'prefs/googleAppsVersion?': type('string').describe('a number from 1 to 2'),
        'prefs/orgInviteRestrict?': type('string').describe(
          'An email address with optional expansion tokens',
        ),
        'prefs/permissionLevel?': type('string').describe('One of: private or public'),
        'website?': type('string').describe('A URL starting with http:// or https:// or null'),
      }),
    ),
  getOrganizationsIdOrg: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}',
      tags: ['organization'],
      summary: 'getOrganizationsByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        'actions?': type('string'),
        'actions_entities?': type('string'),
        'actions_display?': type('string'),
        'actions_limit?': type('string'),
        'action_fields?': type('string'),
        'memberships?': type('string'),
        'memberships_member?': type('string'),
        'memberships_member_fields?': type('string'),
        'members?': type('string'),
        'member_fields?': type('string'),
        'member_activity?': type('string'),
        'membersInvited?': type('string'),
        'membersInvited_fields?': type('string'),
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
        'paid_account?': type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putOrganizationsIdOrg: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}',
      tags: ['organization'],
      summary: 'updateOrganizationsByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        key: type('string'),
        token: type('string'),
        'desc?': type('string').describe('a string with a length from 0 to 16384'),
        'displayName?': type('string').describe(
          'A string with a length of at least 1.  Cannot begin or end with a space.',
        ),
        'name?': type('string').describe('a string with a length from 0 to 16384'),
        'prefs/associatedDomain?': type('string').describe(
          'The google apps domain to link this org to.',
        ),
        'prefs/boardVisibilityRestrict/org?': type('string').describe('One of: admin, none or org'),
        'prefs/boardVisibilityRestrict/private?': type('string').describe(
          'One of: admin, none or org',
        ),
        'prefs/boardVisibilityRestrict/public?': type('string').describe(
          'One of: admin, none or org',
        ),
        'prefs/externalMembersDisabled?': type('string').describe(' true or false'),
        'prefs/googleAppsVersion?': type('string').describe('a number from 1 to 2'),
        'prefs/orgInviteRestrict?': type('string').describe(
          'An email address with optional expansion tokens',
        ),
        'prefs/permissionLevel?': type('string').describe('One of: private or public'),
        'website?': type('string').describe('A URL starting with http:// or https:// or null'),
      }),
    ),
  deleteOrganizationsIdOrg: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{idOrg}',
      tags: ['organization'],
      summary: 'deleteOrganizationsByIdOrg()',
      successDescription: 'Success',
    })
    .input(type({ idOrg: type('string'), key: type('string'), token: type('string') })),
  getOrganizationsIdOrgActions: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/actions',
      tags: ['organization'],
      summary: 'getOrganizationsActionsByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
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
    ),
  getOrganizationsIdOrgBoards: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/boards',
      tags: ['organization'],
      summary: 'getOrganizationsBoardsByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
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
    ),
  getOrganizationsIdOrgBoardsFilter: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/boards/{filter}',
      tags: ['organization'],
      summary: 'getOrganizationsBoardsByIdOrgByFilter()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        filter: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getOrganizationsIdOrgDeltas: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/deltas',
      tags: ['organization'],
      summary: 'getOrganizationsDeltasByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        tags: type('string'),
        ixLastUpdate: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putOrganizationsIdOrgDesc: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/desc',
      tags: ['organization'],
      summary: 'updateOrganizationsDescByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    ),
  putOrganizationsIdOrgDisplayName: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/displayName',
      tags: ['organization'],
      summary: 'updateOrganizationsDisplayNameByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe(
          'A string with a length of at least 1.  Cannot begin or end with a space.',
        ),
      }),
    ),
  postOrganizationsIdOrgLogo: oc
    .route({
      method: 'POST',
      path: '/organizations/{idOrg}/logo',
      tags: ['organization'],
      summary: 'addOrganizationsLogoByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        key: type('string'),
        token: type('string'),
        'file?': type('string').describe('A file'),
      }),
    ),
  deleteOrganizationsIdOrgLogo: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{idOrg}/logo',
      tags: ['organization'],
      summary: 'deleteOrganizationsLogoByIdOrg()',
      successDescription: 'Success',
    })
    .input(type({ idOrg: type('string'), key: type('string'), token: type('string') })),
  getOrganizationsIdOrgMembers: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/members',
      tags: ['organization'],
      summary: 'getOrganizationsMembersByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        'filter?': type('string'),
        'fields?': type('string'),
        'activity?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putOrganizationsIdOrgMembers: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/members',
      tags: ['organization'],
      summary: 'updateOrganizationsMembersByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        key: type('string'),
        token: type('string'),
        'email?': type('string').describe('An email address'),
        'fullName?': type('string').describe(
          'A string with a length of at least 1.  Cannot begin or end with a space.',
        ),
        'type?': type('string').describe('One of: admin, normal or observer'),
      }),
    ),
  getOrganizationsIdOrgMembersFilter: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/members/{filter}',
      tags: ['organization'],
      summary: 'getOrganizationsMembersByIdOrgByFilter()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        filter: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putOrganizationsIdOrgMembersIdMember: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/members/{idMember}',
      tags: ['organization'],
      summary: 'updateOrganizationsMembersByIdOrgByIdMember()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        idMember: type('string'),
        key: type('string'),
        token: type('string'),
        'email?': type('string').describe('An email address'),
        'fullName?': type('string').describe(
          'A string with a length of at least 1.  Cannot begin or end with a space.',
        ),
        'type?': type('string').describe('One of: admin, normal or observer'),
      }),
    ),
  deleteOrganizationsIdOrgMembersIdMember: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{idOrg}/members/{idMember}',
      tags: ['organization'],
      summary: 'deleteOrganizationsMembersByIdOrgByIdMember()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        idMember: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  deleteOrganizationsIdOrgMembersIdMemberAll: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{idOrg}/members/{idMember}/all',
      tags: ['organization'],
      summary: 'deleteOrganizationsMembersAllByIdOrgByIdMember()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        idMember: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getOrganizationsIdOrgMembersIdMemberCards: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/members/{idMember}/cards',
      tags: ['organization'],
      summary: 'getOrganizationsMembersCardsByIdOrgByIdMember()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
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
    ),
  putOrganizationsIdOrgMembersIdMemberDeactivated: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/members/{idMember}/deactivated',
      tags: ['organization'],
      summary: 'updateOrganizationsMembersDeactivatedByIdOrgByIdMember()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        idMember: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe(' true or false'),
      }),
    ),
  getOrganizationsIdOrgMembersInvited: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/membersInvited',
      tags: ['organization'],
      summary: 'getOrganizationsMembersInvitedByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        'fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getOrganizationsIdOrgMembersInvitedField: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/membersInvited/{field}',
      tags: ['organization'],
      summary: 'getOrganizationsMembersInvitedByIdOrgByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getOrganizationsIdOrgMemberships: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/memberships',
      tags: ['organization'],
      summary: 'getOrganizationsMembershipsByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        'filter?': type('string'),
        'member?': type('string'),
        'member_fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getOrganizationsIdOrgMembershipsIdMembership: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/memberships/{idMembership}',
      tags: ['organization'],
      summary: 'getOrganizationsMembershipsByIdOrgByIdMembership()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        idMembership: type('string'),
        'member?': type('string'),
        'member_fields?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putOrganizationsIdOrgMembershipsIdMembership: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/memberships/{idMembership}',
      tags: ['organization'],
      summary: 'updateOrganizationsMembershipsByIdOrgByIdMembership()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        idMembership: type('string'),
        key: type('string'),
        token: type('string'),
        'member_fields?': type('string').describe(
          'all or a comma-separated list of: avatarHash, bio, bioData, confirmed, fullName, idPremOrgsAdmin, initials, memberType, products, status, url or username',
        ),
        'type?': type('string').describe('One of: admin, normal or observer'),
      }),
    ),
  putOrganizationsIdOrgName: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/name',
      tags: ['organization'],
      summary: 'updateOrganizationsNameByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe(
          'A string with a length of at least 3.  Only lowercase letters, underscores, and numbers are allowed.  Must be unique.',
        ),
      }),
    ),
  putOrganizationsIdOrgPrefsAssociatedDomain: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/prefs/associatedDomain',
      tags: ['organization'],
      summary: 'updateOrganizationsPrefsAssociatedDomainByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('The google apps domain to link this org to.'),
      }),
    ),
  deleteOrganizationsIdOrgPrefsAssociatedDomain: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{idOrg}/prefs/associatedDomain',
      tags: ['organization'],
      summary: 'deleteOrganizationsPrefsAssociatedDomainByIdOrg()',
      successDescription: 'Success',
    })
    .input(type({ idOrg: type('string'), key: type('string'), token: type('string') })),
  putOrganizationsIdOrgPrefsBoardVisibilityRestrictOrg: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/prefs/boardVisibilityRestrict/org',
      tags: ['organization'],
      summary: 'updateOrganizationsPrefsBoardVisibilityRestrictOrgByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('One of: admin, none or org'),
      }),
    ),
  putOrganizationsIdOrgPrefsBoardVisibilityRestrictPrivate: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/prefs/boardVisibilityRestrict/private',
      tags: ['organization'],
      summary: 'updateOrganizationsPrefsBoardVisibilityRestrictPrivateByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('One of: admin, none or org'),
      }),
    ),
  putOrganizationsIdOrgPrefsBoardVisibilityRestrictPublic: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/prefs/boardVisibilityRestrict/public',
      tags: ['organization'],
      summary: 'updateOrganizationsPrefsBoardVisibilityRestrictPublicByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('One of: admin, none or org'),
      }),
    ),
  putOrganizationsIdOrgPrefsExternalMembersDisabled: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/prefs/externalMembersDisabled',
      tags: ['organization'],
      summary: 'updateOrganizationsPrefsExternalMembersDisabledByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe(' true or false'),
      }),
    ),
  putOrganizationsIdOrgPrefsGoogleAppsVersion: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/prefs/googleAppsVersion',
      tags: ['organization'],
      summary: 'updateOrganizationsPrefsGoogleAppsVersionByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('a number from 1 to 2'),
      }),
    ),
  putOrganizationsIdOrgPrefsOrgInviteRestrict: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/prefs/orgInviteRestrict',
      tags: ['organization'],
      summary: 'updateOrganizationsPrefsOrgInviteRestrictByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('An email address with optional expansion tokens'),
      }),
    ),
  deleteOrganizationsIdOrgPrefsOrgInviteRestrict: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{idOrg}/prefs/orgInviteRestrict',
      tags: ['organization'],
      summary: 'deleteOrganizationsPrefsOrgInviteRestrictByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        value: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  putOrganizationsIdOrgPrefsPermissionLevel: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/prefs/permissionLevel',
      tags: ['organization'],
      summary: 'updateOrganizationsPrefsPermissionLevelByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('One of: private or public'),
      }),
    ),
  putOrganizationsIdOrgWebsite: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/website',
      tags: ['organization'],
      summary: 'updateOrganizationsWebsiteByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('A URL starting with http:// or https:// or null'),
      }),
    ),
  getOrganizationsIdOrgField: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/{field}',
      tags: ['organization'],
      summary: 'getOrganizationsByIdOrgByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idOrg: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getSearch: oc
    .route({
      method: 'GET',
      path: '/search',
      tags: ['search'],
      summary: 'getSearch()',
      successDescription: 'Success',
    })
    .input(
      type({
        query: type('string'),
        'idBoards?': type('string'),
        idOrganizations: type('string'),
        'idCards?': type('string'),
        'modelTypes?': type('string'),
        'board_fields?': type('string'),
        'boards_limit?': type('string'),
        'card_fields?': type('string'),
        'cards_limit?': type('string'),
        'cards_page?': type('string'),
        'card_board?': type('string'),
        'card_list?': type('string'),
        'card_members?': type('string'),
        'card_stickers?': type('string'),
        'card_attachments?': type('string'),
        'organization_fields?': type('string'),
        'organizations_limit?': type('string'),
        'member_fields?': type('string'),
        'members_limit?': type('string'),
        'partial?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  getSearchMembers: oc
    .route({
      method: 'GET',
      path: '/search/members',
      tags: ['search'],
      summary: 'getSearchMembers()',
      successDescription: 'Success',
    })
    .input(
      type({
        query: type('string'),
        'limit?': type('string'),
        'idBoard?': type('string'),
        'idOrganization?': type('string'),
        'onlyOrgMembers?': type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
  postSessions: oc
    .route({
      method: 'POST',
      path: '/sessions',
      tags: ['session'],
      summary: 'addSessions()',
      successDescription: 'Success',
    })
    .input(
      type({
        key: type('string'),
        token: type('string'),
        'idBoard?': type('string').describe(
          'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
        ),
        'status?': type('string').describe('One of: active, disconnected or idle'),
      }),
    ),
  getSessionsSocket: oc
    .route({
      method: 'GET',
      path: '/sessions/socket',
      tags: ['session'],
      summary: 'getSessionsSocket()',
      description:
        'This is the route for WebSocket requests.  See the socket API reference for a description of WebSocket usage.',
      successDescription: 'Success',
    })
    .input(type({ key: type('string'), token: type('string') })),
  putSessionsIdSession: oc
    .route({
      method: 'PUT',
      path: '/sessions/{idSession}',
      tags: ['session'],
      summary: 'updateSessionsByIdSession()',
      successDescription: 'Success',
    })
    .input(
      type({
        idSession: type('string'),
        key: type('string'),
        token: type('string'),
        'idBoard?': type('string').describe(
          'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
        ),
        'status?': type('string').describe('One of: active, disconnected or idle'),
      }),
    ),
  putSessionsIdSessionStatus: oc
    .route({
      method: 'PUT',
      path: '/sessions/{idSession}/status',
      tags: ['session'],
      summary: 'updateSessionsStatusByIdSession()',
      successDescription: 'Success',
    })
    .input(
      type({
        idSession: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('One of: active, disconnected or idle'),
      }),
    ),
  getTokensToken: oc
    .route({
      method: 'GET',
      path: '/tokens/{token}',
      tags: ['token'],
      summary: 'getTokensByToken()',
      successDescription: 'Success',
    })
    .input(
      type({
        token: type('string'),
        'fields?': type('string'),
        'webhooks?': type('string'),
        key: type('string'),
      }),
    ),
  deleteTokensToken: oc
    .route({
      method: 'DELETE',
      path: '/tokens/{token}',
      tags: ['token'],
      summary: 'deleteTokensByToken()',
      successDescription: 'Success',
    })
    .input(type({ token: type('string'), key: type('string') })),
  getTokensTokenMember: oc
    .route({
      method: 'GET',
      path: '/tokens/{token}/member',
      tags: ['token'],
      summary: 'getTokensMemberByToken()',
      successDescription: 'Success',
    })
    .input(type({ token: type('string'), 'fields?': type('string'), key: type('string') })),
  getTokensTokenMemberField: oc
    .route({
      method: 'GET',
      path: '/tokens/{token}/member/{field}',
      tags: ['token'],
      summary: 'getTokensMemberByTokenByField()',
      successDescription: 'Success',
    })
    .input(type({ token: type('string'), field: type('string'), key: type('string') })),
  getTokensTokenWebhooks: oc
    .route({
      method: 'GET',
      path: '/tokens/{token}/webhooks',
      tags: ['token'],
      summary: 'getTokensWebhooksByToken()',
      successDescription: 'Success',
    })
    .input(type({ token: type('string'), key: type('string') })),
  postTokensTokenWebhooks: oc
    .route({
      method: 'POST',
      path: '/tokens/{token}/webhooks',
      tags: ['token'],
      summary: 'addTokensWebhooksByToken()',
      successDescription: 'Success',
    })
    .input(
      type({
        token: type('string'),
        key: type('string'),
        'callbackURL?': type('string').describe(
          'A valid URL that is reachable with a HEAD request',
        ),
        'description?': type('string').describe('a string with a length from 0 to 16384'),
        'idModel?': type('string').describe('id of the model to be monitored'),
      }),
    ),
  putTokensTokenWebhooks: oc
    .route({
      method: 'PUT',
      path: '/tokens/{token}/webhooks',
      tags: ['token'],
      summary: 'updateTokensWebhooksByToken()',
      successDescription: 'Success',
    })
    .input(
      type({
        token: type('string'),
        key: type('string'),
        'callbackURL?': type('string').describe(
          'A valid URL that is reachable with a HEAD request',
        ),
        'description?': type('string').describe('a string with a length from 0 to 16384'),
        'idModel?': type('string').describe('id of the model to be monitored'),
      }),
    ),
  getTokensTokenWebhooksIdWebhook: oc
    .route({
      method: 'GET',
      path: '/tokens/{token}/webhooks/{idWebhook}',
      tags: ['token'],
      summary: 'getTokensWebhooksByTokenByIdWebhook()',
      successDescription: 'Success',
    })
    .input(type({ token: type('string'), idWebhook: type('string'), key: type('string') })),
  deleteTokensTokenWebhooksIdWebhook: oc
    .route({
      method: 'DELETE',
      path: '/tokens/{token}/webhooks/{idWebhook}',
      tags: ['token'],
      summary: 'deleteTokensWebhooksByTokenByIdWebhook()',
      successDescription: 'Success',
    })
    .input(type({ token: type('string'), idWebhook: type('string'), key: type('string') })),
  getTokensTokenField: oc
    .route({
      method: 'GET',
      path: '/tokens/{token}/{field}',
      tags: ['token'],
      summary: 'getTokensByTokenByField()',
      successDescription: 'Success',
    })
    .input(type({ token: type('string'), field: type('string'), key: type('string') })),
  getTypesId: oc
    .route({
      method: 'GET',
      path: '/types/{id}',
      tags: ['type'],
      summary: 'getTypesById()',
      successDescription: 'Success',
    })
    .input(type({ id: type('string'), key: type('string'), token: type('string') })),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks',
      tags: ['webhook'],
      summary: 'addWebhooks()',
      successDescription: 'Success',
    })
    .input(
      type({
        key: type('string'),
        token: type('string'),
        'active?': type('string').describe(' true or false'),
        'callbackURL?': type('string').describe(
          'A valid URL that is reachable with a HEAD request',
        ),
        'description?': type('string').describe('a string with a length from 0 to 16384'),
        'idModel?': type('string').describe('id of the model that should be hooked'),
      }),
    ),
  putWebhooks: oc
    .route({
      method: 'PUT',
      path: '/webhooks/',
      tags: ['webhook'],
      summary: 'updateWebhooks()',
      successDescription: 'Success',
    })
    .input(
      type({
        key: type('string'),
        token: type('string'),
        'active?': type('string').describe(' true or false'),
        'callbackURL?': type('string').describe(
          'A valid URL that is reachable with a HEAD request',
        ),
        'description?': type('string').describe('a string with a length from 0 to 16384'),
        'idModel?': type('string').describe('id of the model that should be hooked'),
      }),
    ),
  getWebhooksIdWebhook: oc
    .route({
      method: 'GET',
      path: '/webhooks/{idWebhook}',
      tags: ['webhook'],
      summary: 'getWebhooksByIdWebhook()',
      successDescription: 'Success',
    })
    .input(type({ idWebhook: type('string'), key: type('string'), token: type('string') })),
  putWebhooksIdWebhook: oc
    .route({
      method: 'PUT',
      path: '/webhooks/{idWebhook}',
      tags: ['webhook'],
      summary: 'updateWebhooksByIdWebhook()',
      successDescription: 'Success',
    })
    .input(
      type({
        idWebhook: type('string'),
        key: type('string'),
        token: type('string'),
        'active?': type('string').describe(' true or false'),
        'callbackURL?': type('string').describe(
          'A valid URL that is reachable with a HEAD request',
        ),
        'description?': type('string').describe('a string with a length from 0 to 16384'),
        'idModel?': type('string').describe('id of the model that should be hooked'),
      }),
    ),
  deleteWebhooksIdWebhook: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{idWebhook}',
      tags: ['webhook'],
      summary: 'deleteWebhooksByIdWebhook()',
      successDescription: 'Success',
    })
    .input(type({ idWebhook: type('string'), key: type('string'), token: type('string') })),
  putWebhooksIdWebhookActive: oc
    .route({
      method: 'PUT',
      path: '/webhooks/{idWebhook}/active',
      tags: ['webhook'],
      summary: 'updateWebhooksActiveByIdWebhook()',
      successDescription: 'Success',
    })
    .input(
      type({
        idWebhook: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe(' true or false'),
      }),
    ),
  putWebhooksIdWebhookCallbackURL: oc
    .route({
      method: 'PUT',
      path: '/webhooks/{idWebhook}/callbackURL',
      tags: ['webhook'],
      summary: 'updateWebhooksCallbackURLByIdWebhook()',
      successDescription: 'Success',
    })
    .input(
      type({
        idWebhook: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('A valid URL that is reachable with a HEAD request'),
      }),
    ),
  putWebhooksIdWebhookDescription: oc
    .route({
      method: 'PUT',
      path: '/webhooks/{idWebhook}/description',
      tags: ['webhook'],
      summary: 'updateWebhooksDescriptionByIdWebhook()',
      successDescription: 'Success',
    })
    .input(
      type({
        idWebhook: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('a string with a length from 0 to 16384'),
      }),
    ),
  putWebhooksIdWebhookIdModel: oc
    .route({
      method: 'PUT',
      path: '/webhooks/{idWebhook}/idModel',
      tags: ['webhook'],
      summary: 'updateWebhooksIdModelByIdWebhook()',
      successDescription: 'Success',
    })
    .input(
      type({
        idWebhook: type('string'),
        key: type('string'),
        token: type('string'),
        'value?': type('string').describe('id of the model to be monitored'),
      }),
    ),
  getWebhooksIdWebhookField: oc
    .route({
      method: 'GET',
      path: '/webhooks/{idWebhook}/{field}',
      tags: ['webhook'],
      summary: 'getWebhooksByIdWebhookByField()',
      successDescription: 'Success',
    })
    .input(
      type({
        idWebhook: type('string'),
        field: type('string'),
        key: type('string'),
        token: type('string'),
      }),
    ),
}
