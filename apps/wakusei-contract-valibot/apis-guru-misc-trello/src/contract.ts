import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        idAction: v.string(),
        display: v.optional(v.string()),
        entities: v.optional(v.string()),
        fields: v.optional(v.optional(v.string(), 'all')),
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
      v.object({
        idAction: v.string(),
        key: v.string(),
        token: v.string(),
        text: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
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
    .input(v.object({ idAction: v.string(), key: v.string(), token: v.string() })),
  getActionsIdActionBoard: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/board',
      tags: ['action'],
      summary: 'getActionsBoardByIdAction()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idAction: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({ idAction: v.string(), field: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idAction: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({ idAction: v.string(), field: v.string(), key: v.string(), token: v.string() }),
    ),
  getActionsIdActionDisplay: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/display',
      tags: ['action'],
      summary: 'getActionsDisplayByIdAction()',
      successDescription: 'Success',
    })
    .input(v.object({ idAction: v.string(), key: v.string(), token: v.string() })),
  getActionsIdActionEntities: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/entities',
      tags: ['action'],
      summary: 'getActionsEntitiesByIdAction()',
      successDescription: 'Success',
    })
    .input(v.object({ idAction: v.string(), key: v.string(), token: v.string() })),
  getActionsIdActionList: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/list',
      tags: ['action'],
      summary: 'getActionsListByIdAction()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idAction: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({ idAction: v.string(), field: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idAction: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({ idAction: v.string(), field: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idAction: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({ idAction: v.string(), field: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idAction: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({ idAction: v.string(), field: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idAction: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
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
      v.object({ idAction: v.string(), field: v.string(), key: v.string(), token: v.string() }),
    ),
  getBatch: oc
    .route({
      method: 'GET',
      path: '/batch',
      tags: ['batch'],
      summary: 'getBatch()',
      successDescription: 'Success',
    })
    .input(v.object({ urls: v.string(), key: v.string(), token: v.string() })),
  postBoards: oc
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
        desc: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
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
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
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
        'prefs/calendarFeedEnabled': v.optional(
          v.pipe(v.string(), v.description(' true or false')),
        ),
        'prefs/cardAging': v.optional(
          v.pipe(v.string(), v.description('One of: pirate or regular')),
        ),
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
        prefs_invitations: v.optional(
          v.pipe(v.string(), v.description('One of: admins or members')),
        ),
        prefs_permissionLevel: v.optional(
          v.pipe(v.string(), v.description('One of: org, private or public')),
        ),
        prefs_selfJoin: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        prefs_voting: v.optional(
          v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
        ),
        subscribed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        closed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        desc: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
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
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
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
        'prefs/calendarFeedEnabled': v.optional(
          v.pipe(v.string(), v.description(' true or false')),
        ),
        'prefs/cardAging': v.optional(
          v.pipe(v.string(), v.description('One of: pirate or regular')),
        ),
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
        prefs_invitations: v.optional(
          v.pipe(v.string(), v.description('One of: admins or members')),
        ),
        prefs_permissionLevel: v.optional(
          v.pipe(v.string(), v.description('One of: org, private or public')),
        ),
        prefs_selfJoin: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        prefs_voting: v.optional(
          v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
        ),
        subscribed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idBoard: v.string(),
        filter: v.optional(v.optional(v.string(), 'mine')),
        key: v.string(),
        token: v.string(),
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
    .input(v.object({ idBoard: v.string(), key: v.string(), token: v.string() })),
  getBoardsIdBoardCards: oc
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
      v.object({ idBoard: v.string(), filter: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idBoard: v.string(),
        tags: v.string(),
        ixLastUpdate: v.string(),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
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
    .input(v.object({ idBoard: v.string(), key: v.string(), token: v.string() })),
  putBoardsIdBoardIdOrganization: oc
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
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
      v.object({
        idBoard: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        limit: v.optional(v.optional(v.string(), '50')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        color: v.optional(v.pipe(v.string(), v.description('A valid label color or null'))),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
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
      v.object({
        idBoard: v.string(),
        idLabel: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idBoard: v.string(),
        cards: v.optional(v.optional(v.string(), 'none')),
        card_fields: v.optional(v.optional(v.string(), 'all')),
        filter: v.optional(v.optional(v.string(), 'open')),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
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
      v.object({ idBoard: v.string(), filter: v.string(), key: v.string(), token: v.string() }),
    ),
  postBoardsIdBoardMarkAsViewed: oc
    .route({
      method: 'POST',
      path: '/boards/{idBoard}/markAsViewed',
      tags: ['board'],
      summary: 'addBoardsMarkAsViewedByIdBoard()',
      successDescription: 'Success',
    })
    .input(v.object({ idBoard: v.string(), key: v.string(), token: v.string() })),
  getBoardsIdBoardMembers: oc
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        email: v.optional(v.pipe(v.string(), v.description('An email address'))),
        fullName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string with a length of at least 1.  Cannot begin or end with a space.',
            ),
          ),
        ),
        type: v.optional(v.pipe(v.string(), v.description('One of: admin, normal or observer'))),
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
      v.object({ idBoard: v.string(), filter: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idBoard: v.string(),
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        email: v.optional(v.pipe(v.string(), v.description('An email address'))),
        fullName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string with a length of at least 1.  Cannot begin or end with a space.',
            ),
          ),
        ),
        type: v.optional(v.pipe(v.string(), v.description('One of: admin, normal or observer'))),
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
      v.object({ idBoard: v.string(), idMember: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idBoard: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({ idBoard: v.string(), field: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idBoard: v.string(),
        filter: v.optional(v.optional(v.string(), 'all')),
        member: v.optional(v.string()),
        member_fields: v.optional(v.optional(v.string(), 'fullName and username')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idBoard: v.string(),
        idMembership: v.string(),
        member: v.optional(v.string()),
        member_fields: v.optional(v.optional(v.string(), 'fullName and username')),
        key: v.string(),
        token: v.string(),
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
    ),
  getBoardsIdBoardMyPrefs: oc
    .route({
      method: 'GET',
      path: '/boards/{idBoard}/myPrefs',
      tags: ['board'],
      summary: 'getBoardsMyPrefsByIdBoard()',
      successDescription: 'Success',
    })
    .input(v.object({ idBoard: v.string(), key: v.string(), token: v.string() })),
  putBoardsIdBoardMyPrefsEmailPosition: oc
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('An id'))),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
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
      v.object({
        idBoard: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({ idBoard: v.string(), field: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('One of: calendar, cardAging, recap or voting')),
        ),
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
      v.object({ idBoard: v.string(), powerUp: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('One of: pirate or regular'))),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
        ),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('One of: admins or members'))),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('One of: private or public'))),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('One of: disabled, members, observers, org or public')),
        ),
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
      v.object({
        idBoard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({ idBoard: v.string(), field: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        key: v.string(),
        token: v.string(),
        closed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        desc: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        due: v.optional(v.pipe(v.string(), v.description('A date, or null'))),
        fileSource: v.optional(v.pipe(v.string(), v.description('A file'))),
        idAttachmentCover: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Id of the image attachment of this card to use as its cover, or null for no cover',
            ),
          ),
        ),
        idBoard: v.optional(
          v.pipe(v.string(), v.description('id of the board the card should be moved to')),
        ),
        idCardSource: v.optional(
          v.pipe(v.string(), v.description('The id of the card to copy into a new card.')),
        ),
        idLabels: v.optional(
          v.pipe(
            v.string(),
            v.description('A comma-separated list of objectIds, 24-character hex strings'),
          ),
        ),
        idList: v.optional(
          v.pipe(v.string(), v.description('id of the list that the card should be added to')),
        ),
        idMembers: v.optional(
          v.pipe(
            v.string(),
            v.description('A comma-separated list of objectIds, 24-character hex strings'),
          ),
        ),
        keepFromSource: v.optional(
          v.pipe(v.string(), v.description('Properties of the card to copy over from the source.')),
        ),
        labels: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
            ),
          ),
        ),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
        subscribed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        urlSource: v.optional(
          v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
        ),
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
      v.object({
        idCard: v.string(),
        actions: v.optional(v.string()),
        actions_entities: v.optional(v.string()),
        actions_display: v.optional(v.string()),
        actions_limit: v.optional(v.optional(v.string(), '50')),
        action_fields: v.optional(v.optional(v.string(), 'all')),
        action_memberCreator_fields: v.optional(
          v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        ),
        attachments: v.optional(v.string()),
        attachment_fields: v.optional(v.optional(v.string(), 'all')),
        members: v.optional(v.string()),
        member_fields: v.optional(
          v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        ),
        membersVoted: v.optional(v.string()),
        memberVoted_fields: v.optional(
          v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        ),
        checkItemStates: v.optional(v.string()),
        checkItemState_fields: v.optional(v.optional(v.string(), 'all')),
        checklists: v.optional(v.optional(v.string(), 'none')),
        checklist_fields: v.optional(v.optional(v.string(), 'all')),
        board: v.optional(v.string()),
        board_fields: v.optional(
          v.optional(
            v.string(),
            'name, desc, descData, closed, idOrganization, pinned, url and prefs',
          ),
        ),
        list: v.optional(v.string()),
        list_fields: v.optional(v.optional(v.string(), 'all')),
        stickers: v.optional(v.string()),
        sticker_fields: v.optional(v.optional(v.string(), 'all')),
        fields: v.optional(
          v.optional(
            v.string(),
            'badges, checkItemStates, closed, dateLastActivity, desc, descData, due, email, idBoard, idChecklists, idLabels, idList, idMembers, idShort, idAttachmentCover, manualCoverAttachment, labels, name, pos, shortUrl and url',
          ),
        ),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        closed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        desc: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        due: v.optional(v.pipe(v.string(), v.description('A date, or null'))),
        fileSource: v.optional(v.pipe(v.string(), v.description('A file'))),
        idAttachmentCover: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Id of the image attachment of this card to use as its cover, or null for no cover',
            ),
          ),
        ),
        idBoard: v.optional(
          v.pipe(v.string(), v.description('id of the board the card should be moved to')),
        ),
        idCardSource: v.optional(
          v.pipe(v.string(), v.description('The id of the card to copy into a new card.')),
        ),
        idLabels: v.optional(
          v.pipe(
            v.string(),
            v.description('A comma-separated list of objectIds, 24-character hex strings'),
          ),
        ),
        idList: v.optional(
          v.pipe(v.string(), v.description('id of the list that the card should be added to')),
        ),
        idMembers: v.optional(
          v.pipe(
            v.string(),
            v.description('A comma-separated list of objectIds, 24-character hex strings'),
          ),
        ),
        keepFromSource: v.optional(
          v.pipe(v.string(), v.description('Properties of the card to copy over from the source.')),
        ),
        labels: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
            ),
          ),
        ),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
        subscribed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        urlSource: v.optional(
          v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
        ),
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
    .input(v.object({ idCard: v.string(), key: v.string(), token: v.string() })),
  getCardsIdCardActions: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/actions',
      tags: ['card'],
      summary: 'getCardsActionsByIdCard()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idCard: v.string(),
        entities: v.optional(v.string()),
        display: v.optional(v.string()),
        filter: v.optional(v.optional(v.string(), 'commentCard and updateCard:idList')),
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
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        text: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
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
      v.object({
        idCard: v.string(),
        idAction: v.string(),
        key: v.string(),
        token: v.string(),
        text: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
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
      v.object({ idCard: v.string(), idAction: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idCard: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        filter: v.optional(v.string()),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        file: v.optional(v.pipe(v.string(), v.description('A file'))),
        mimeType: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 256')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('a string with a length from 0 to 256'))),
        url: v.optional(
          v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
        ),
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
      v.object({
        idCard: v.string(),
        idAttachment: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idCard: v.string(),
        idAttachment: v.string(),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idCard: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
    .input(v.object({ idCard: v.string(), field: v.string(), key: v.string(), token: v.string() })),
  getCardsIdCardCheckItemStates: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/checkItemStates',
      tags: ['card'],
      summary: 'getCardsCheckItemStatesByIdCard()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idCard: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idCard: v.string(),
        idChecklistCurrent: v.string(),
        idCheckItem: v.string(),
        key: v.string(),
        token: v.string(),
        idChecklist: v.optional(v.pipe(v.string(), v.description('An id, or null'))),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
        state: v.optional(
          v.pipe(v.string(), v.description('One of: complete, false, incomplete or true')),
        ),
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
      v.object({
        idCard: v.string(),
        idChecklist: v.string(),
        key: v.string(),
        token: v.string(),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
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
      v.object({
        idCard: v.string(),
        idChecklist: v.string(),
        idCheckItem: v.string(),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idCard: v.string(),
        idChecklist: v.string(),
        idCheckItem: v.string(),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idCard: v.string(),
        idChecklist: v.string(),
        idCheckItem: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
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
      v.object({
        idCard: v.string(),
        idChecklist: v.string(),
        idCheckItem: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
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
      v.object({
        idCard: v.string(),
        idChecklist: v.string(),
        idCheckItem: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('One of: complete, false, incomplete or true')),
        ),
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
      v.object({
        idCard: v.string(),
        cards: v.optional(v.optional(v.string(), 'none')),
        card_fields: v.optional(v.optional(v.string(), 'all')),
        checkItems: v.optional(v.optional(v.string(), 'all')),
        checkItem_fields: v.optional(v.optional(v.string(), 'name, nameData, pos and state')),
        filter: v.optional(v.optional(v.string(), 'all')),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        idChecklistSource: v.optional(
          v.pipe(
            v.string(),
            v.description('The id of the source checklist to copy into a new checklist.'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id of the checklist to add to the card, or null to create a new one.',
            ),
          ),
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
      v.object({ idCard: v.string(), idChecklist: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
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
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('A date, or null'))),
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
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Id of the image attachment of this card to use as its cover, or null for no cover',
            ),
          ),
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
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        idList: v.optional(
          v.pipe(
            v.string(),
            v.description('id of the list that the card should be moved to on the new board'),
          ),
        ),
        value: v.optional(
          v.pipe(v.string(), v.description('id of the board the card should be moved to')),
        ),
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
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('The id of the label to add'))),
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
      v.object({ idCard: v.string(), idLabel: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('id of the list the card should be moved to')),
        ),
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
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('The id of the member to add to the card')),
        ),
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
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('The id of the member to add to the card')),
        ),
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
      v.object({ idCard: v.string(), idMember: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        color: v.optional(v.pipe(v.string(), v.description('A valid label color or null'))),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
            ),
          ),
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
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        color: v.optional(v.pipe(v.string(), v.description('A valid label color or null'))),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
            ),
          ),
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
    .input(v.object({ idCard: v.string(), color: v.string(), key: v.string(), token: v.string() })),
  getCardsIdCardList: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/list',
      tags: ['card'],
      summary: 'getCardsListByIdCard()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idCard: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
    .input(v.object({ idCard: v.string(), field: v.string(), key: v.string(), token: v.string() })),
  postCardsIdCardMarkAssociatedNotificationsRead: oc
    .route({
      method: 'POST',
      path: '/cards/{idCard}/markAssociatedNotificationsRead',
      tags: ['card'],
      summary: 'addCardsMarkAssociatedNotificationsReadByIdCard()',
      successDescription: 'Success',
    })
    .input(v.object({ idCard: v.string(), key: v.string(), token: v.string() })),
  getCardsIdCardMembers: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/members',
      tags: ['card'],
      summary: 'getCardsMembersByIdCard()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idCard: v.string(),
        fields: v.optional(v.optional(v.string(), 'avatarHash, fullName, initials and username')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idCard: v.string(),
        fields: v.optional(v.optional(v.string(), 'avatarHash, fullName, initials and username')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description('The id of the member to vote &#39;yes&#39; on the card'),
          ),
        ),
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
      v.object({ idCard: v.string(), idMember: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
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
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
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
      v.object({
        idCard: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        image: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        left: v.optional(v.pipe(v.string(), v.description('undefined'))),
        rotate: v.optional(v.pipe(v.string(), v.description('undefined'))),
        top: v.optional(v.pipe(v.string(), v.description('undefined'))),
        zIndex: v.optional(
          v.pipe(v.string(), v.description('Valid Z values for stickers, must be an integer')),
        ),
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
      v.object({
        idCard: v.string(),
        idSticker: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idCard: v.string(),
        idSticker: v.string(),
        key: v.string(),
        token: v.string(),
        image: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        left: v.optional(v.pipe(v.string(), v.description('undefined'))),
        rotate: v.optional(v.pipe(v.string(), v.description('undefined'))),
        top: v.optional(v.pipe(v.string(), v.description('undefined'))),
        zIndex: v.optional(
          v.pipe(v.string(), v.description('Valid Z values for stickers, must be an integer')),
        ),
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
      v.object({ idCard: v.string(), idSticker: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idCard: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
    .input(v.object({ idCard: v.string(), field: v.string(), key: v.string(), token: v.string() })),
  postChecklists: oc
    .route({
      method: 'POST',
      path: '/checklists',
      tags: ['checklist'],
      summary: 'addChecklists()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        key: v.string(),
        token: v.string(),
        idBoard: v.optional(
          v.pipe(
            v.string(),
            v.description('id of the board that the checklist should be added to'),
          ),
        ),
        idCard: v.optional(
          v.pipe(v.string(), v.description('id of the card that the checklist should be added to')),
        ),
        idChecklistSource: v.optional(
          v.pipe(
            v.string(),
            v.description('The id of the source checklist to copy into a new checklist.'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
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
      v.object({
        idChecklist: v.string(),
        cards: v.optional(v.optional(v.string(), 'none')),
        card_fields: v.optional(v.optional(v.string(), 'all')),
        checkItems: v.optional(v.optional(v.string(), 'all')),
        checkItem_fields: v.optional(v.optional(v.string(), 'name, nameData, pos and state')),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idChecklist: v.string(),
        key: v.string(),
        token: v.string(),
        idBoard: v.optional(
          v.pipe(
            v.string(),
            v.description('id of the board that the checklist should be added to'),
          ),
        ),
        idCard: v.optional(
          v.pipe(v.string(), v.description('id of the card that the checklist should be added to')),
        ),
        idChecklistSource: v.optional(
          v.pipe(
            v.string(),
            v.description('The id of the source checklist to copy into a new checklist.'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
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
    .input(v.object({ idChecklist: v.string(), key: v.string(), token: v.string() })),
  getChecklistsIdChecklistBoard: oc
    .route({
      method: 'GET',
      path: '/checklists/{idChecklist}/board',
      tags: ['checklist'],
      summary: 'getChecklistsBoardByIdChecklist()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idChecklist: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({ idChecklist: v.string(), field: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idChecklist: v.string(),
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
        filter: v.optional(v.optional(v.string(), 'open')),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({ idChecklist: v.string(), filter: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idChecklist: v.string(),
        filter: v.optional(v.optional(v.string(), 'all')),
        fields: v.optional(v.optional(v.string(), 'name, nameData, pos and state')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idChecklist: v.string(),
        key: v.string(),
        token: v.string(),
        checked: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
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
      v.object({
        idChecklist: v.string(),
        idCheckItem: v.string(),
        fields: v.optional(v.optional(v.string(), 'name, nameData, pos and state')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idChecklist: v.string(),
        idCheckItem: v.string(),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idChecklist: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('The id of the card that the checklist is on')),
        ),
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
      v.object({
        idChecklist: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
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
      v.object({
        idChecklist: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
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
      v.object({ idChecklist: v.string(), field: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        key: v.string(),
        token: v.string(),
        color: v.optional(v.pipe(v.string(), v.description('A valid label color or null'))),
        idBoard: v.optional(v.pipe(v.string(), v.description('An id'))),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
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
      v.object({
        idLabel: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idLabel: v.string(),
        key: v.string(),
        token: v.string(),
        color: v.optional(v.pipe(v.string(), v.description('A valid label color or null'))),
        idBoard: v.optional(v.pipe(v.string(), v.description('An id'))),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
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
    .input(v.object({ idLabel: v.string(), key: v.string(), token: v.string() })),
  getLabelsIdLabelBoard: oc
    .route({
      method: 'GET',
      path: '/labels/{idLabel}/board',
      tags: ['label'],
      summary: 'getLabelsBoardByIdLabel()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idLabel: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({ idLabel: v.string(), field: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idLabel: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('A valid label color or null'))),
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
      v.object({
        idLabel: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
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
      v.object({
        key: v.string(),
        token: v.string(),
        closed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        idBoard: v.optional(
          v.pipe(v.string(), v.description('id of the board that the list should be added to')),
        ),
        idListSource: v.optional(
          v.pipe(v.string(), v.description('The id of the list to copy into a new list.')),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
        subscribed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idList: v.string(),
        cards: v.optional(v.optional(v.string(), 'none')),
        card_fields: v.optional(v.optional(v.string(), 'all')),
        board: v.optional(v.string()),
        board_fields: v.optional(
          v.optional(
            v.string(),
            'name, desc, descData, closed, idOrganization, pinned, url and prefs',
          ),
        ),
        fields: v.optional(v.optional(v.string(), 'name, closed, idBoard and pos')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idList: v.string(),
        key: v.string(),
        token: v.string(),
        closed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        idBoard: v.optional(
          v.pipe(v.string(), v.description('id of the board that the list should be added to')),
        ),
        idListSource: v.optional(
          v.pipe(v.string(), v.description('The id of the list to copy into a new list.')),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
        pos: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
        subscribed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idList: v.string(),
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
    ),
  postListsIdListArchiveAllCards: oc
    .route({
      method: 'POST',
      path: '/lists/{idList}/archiveAllCards',
      tags: ['list'],
      summary: 'addListsArchiveAllCardsByIdList()',
      successDescription: 'Success',
    })
    .input(v.object({ idList: v.string(), key: v.string(), token: v.string() })),
  getListsIdListBoard: oc
    .route({
      method: 'GET',
      path: '/lists/{idList}/board',
      tags: ['list'],
      summary: 'getListsBoardByIdList()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idList: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
    .input(v.object({ idList: v.string(), field: v.string(), key: v.string(), token: v.string() })),
  getListsIdListCards: oc
    .route({
      method: 'GET',
      path: '/lists/{idList}/cards',
      tags: ['list'],
      summary: 'getListsCardsByIdList()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idList: v.string(),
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
        filter: v.optional(v.optional(v.string(), 'open')),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idList: v.string(),
        key: v.string(),
        token: v.string(),
        desc: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        due: v.optional(v.pipe(v.string(), v.description('A date, or null'))),
        idMembers: v.optional(
          v.pipe(
            v.string(),
            v.description('A comma-separated list of objectIds, 24-character hex strings'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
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
      v.object({ idList: v.string(), filter: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idList: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idList: v.string(),
        key: v.string(),
        token: v.string(),
        pos: v.optional(v.pipe(v.string(), v.description('position of the list on the new board'))),
        value: v.optional(
          v.pipe(v.string(), v.description('id of the board the list should be moved to')),
        ),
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
      v.object({
        idList: v.string(),
        key: v.string(),
        token: v.string(),
        idBoard: v.optional(
          v.pipe(v.string(), v.description('id of the board that the cards should be moved to')),
        ),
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
      v.object({
        idList: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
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
      v.object({
        idList: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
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
      v.object({
        idList: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
    .input(v.object({ idList: v.string(), field: v.string(), key: v.string(), token: v.string() })),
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
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        avatarSource: v.optional(
          v.pipe(v.string(), v.description('One of: gravatar, none or upload')),
        ),
        bio: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        fullName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string with a length of at least 1.  Cannot begin or end with a space.',
            ),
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
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        file: v.optional(v.pipe(v.string(), v.description('A file'))),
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
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('One of: gravatar, none or upload'))),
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
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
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
      v.object({
        idMember: v.string(),
        filter: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        brightness: v.optional(v.pipe(v.string(), v.description('One of: dark, light or unknown'))),
        file: v.optional(v.pipe(v.string(), v.description('A file'))),
        tile: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idMember: v.string(),
        idBoardBackground: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idMember: v.string(),
        idBoardBackground: v.string(),
        key: v.string(),
        token: v.string(),
        brightness: v.optional(v.pipe(v.string(), v.description('One of: dark, light or unknown'))),
        file: v.optional(v.pipe(v.string(), v.description('A file'))),
        tile: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idMember: v.string(),
        idBoardBackground: v.string(),
        key: v.string(),
        token: v.string(),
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
    .input(v.object({ idMember: v.string(), key: v.string(), token: v.string() })),
  postMembersIdMemberBoardStars: oc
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
      v.object({
        idMember: v.string(),
        idBoardStar: v.string(),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idMember: v.string(),
        idBoardStar: v.string(),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idMember: v.string(),
        idBoardStar: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('An id'))),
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
      v.object({
        idMember: v.string(),
        idBoardStar: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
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
      v.object({ idMember: v.string(), filter: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idMember: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({ idMember: v.string(), field: v.string(), key: v.string(), token: v.string() }),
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
      v.object({ idMember: v.string(), filter: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idMember: v.string(),
        filter: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        brightness: v.optional(v.pipe(v.string(), v.description('One of: dark, light or unknown'))),
        file: v.optional(v.pipe(v.string(), v.description('A file'))),
        tile: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idMember: v.string(),
        idBoardBackground: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idMember: v.string(),
        idBoardBackground: v.string(),
        key: v.string(),
        token: v.string(),
        brightness: v.optional(v.pipe(v.string(), v.description('One of: dark, light or unknown'))),
        file: v.optional(v.pipe(v.string(), v.description('A file'))),
        tile: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idMember: v.string(),
        idBoardBackground: v.string(),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idMember: v.string(),
        filter: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        file: v.optional(v.pipe(v.string(), v.description('A file'))),
        name: v.optional(v.pipe(v.string(), v.description('a string with a length from 2 to 64'))),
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
      v.object({
        idMember: v.string(),
        idCustomEmoji: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idMember: v.string(),
        filter: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        file: v.optional(v.pipe(v.string(), v.description('A file'))),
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
      v.object({
        idMember: v.string(),
        idCustomSticker: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idMember: v.string(),
        idCustomSticker: v.string(),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idMember: v.string(),
        tags: v.string(),
        ixLastUpdate: v.string(),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string with a length of at least 1.  Cannot begin or end with a space.',
            ),
          ),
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
      v.object({ idMember: v.string(), filter: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('Type of message dismissed'))),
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
      v.object({
        idMember: v.string(),
        filter: v.optional(v.optional(v.string(), 'all')),
        fields: v.optional(v.optional(v.string(), 'all')),
        paid_account: v.optional(v.string()),
        key: v.string(),
        token: v.string(),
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
      v.object({ idMember: v.string(), filter: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idMember: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({ idMember: v.string(), field: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 255')),
        ),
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
      v.object({
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('-1 (disabled), 1 or 60'))),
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
    .input(v.object({ idMember: v.string(), key: v.string(), token: v.string() })),
  postMembersIdMemberSavedSearches: oc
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
      v.object({
        idMember: v.string(),
        idSavedSearch: v.string(),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idMember: v.string(),
        idSavedSearch: v.string(),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idMember: v.string(),
        idSavedSearch: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
        ),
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
      v.object({
        idMember: v.string(),
        idSavedSearch: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
        ),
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
      v.object({
        idMember: v.string(),
        filter: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({ idMember: v.string(), field: v.string(), key: v.string(), token: v.string() }),
    ),
  postNotificationsAllRead: oc
    .route({
      method: 'POST',
      path: '/notifications/all/read',
      tags: ['notification'],
      summary: 'addNotificationsAllRead()',
      successDescription: 'Success',
    })
    .input(v.object({ key: v.string(), token: v.string() })),
  getNotificationsIdNotification: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}',
      tags: ['notification'],
      summary: 'getNotificationsByIdNotification()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idNotification: v.string(),
        display: v.optional(v.string()),
        entities: v.optional(v.string()),
        fields: v.optional(v.optional(v.string(), 'all')),
        memberCreator: v.optional(v.string()),
        memberCreator_fields: v.optional(
          v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        ),
        board: v.optional(v.string()),
        board_fields: v.optional(v.optional(v.string(), 'name')),
        list: v.optional(v.string()),
        card: v.optional(v.string()),
        card_fields: v.optional(v.optional(v.string(), 'name')),
        organization: v.optional(v.string()),
        organization_fields: v.optional(v.optional(v.string(), 'displayName')),
        member: v.optional(v.string()),
        member_fields: v.optional(
          v.optional(v.string(), 'avatarHash, fullName, initials and username'),
        ),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idNotification: v.string(),
        key: v.string(),
        token: v.string(),
        unread: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idNotification: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idNotification: v.string(),
        field: v.string(),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idNotification: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idNotification: v.string(),
        field: v.string(),
        key: v.string(),
        token: v.string(),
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
    .input(v.object({ idNotification: v.string(), key: v.string(), token: v.string() })),
  getNotificationsIdNotificationEntities: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}/entities',
      tags: ['notification'],
      summary: 'getNotificationsEntitiesByIdNotification()',
      successDescription: 'Success',
    })
    .input(v.object({ idNotification: v.string(), key: v.string(), token: v.string() })),
  getNotificationsIdNotificationList: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}/list',
      tags: ['notification'],
      summary: 'getNotificationsListByIdNotification()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idNotification: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idNotification: v.string(),
        field: v.string(),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idNotification: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idNotification: v.string(),
        field: v.string(),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idNotification: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idNotification: v.string(),
        field: v.string(),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idNotification: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idNotification: v.string(),
        field: v.string(),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idNotification: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idNotification: v.string(),
        field: v.string(),
        key: v.string(),
        token: v.string(),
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
      v.object({
        key: v.string(),
        token: v.string(),
        desc: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string with a length of at least 1.  Cannot begin or end with a space.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        'prefs/associatedDomain': v.optional(
          v.pipe(v.string(), v.description('The google apps domain to link this org to.')),
        ),
        'prefs/boardVisibilityRestrict/org': v.optional(
          v.pipe(v.string(), v.description('One of: admin, none or org')),
        ),
        'prefs/boardVisibilityRestrict/private': v.optional(
          v.pipe(v.string(), v.description('One of: admin, none or org')),
        ),
        'prefs/boardVisibilityRestrict/public': v.optional(
          v.pipe(v.string(), v.description('One of: admin, none or org')),
        ),
        'prefs/externalMembersDisabled': v.optional(
          v.pipe(v.string(), v.description(' true or false')),
        ),
        'prefs/googleAppsVersion': v.optional(
          v.pipe(v.string(), v.description('a number from 1 to 2')),
        ),
        'prefs/orgInviteRestrict': v.optional(
          v.pipe(v.string(), v.description('An email address with optional expansion tokens')),
        ),
        'prefs/permissionLevel': v.optional(
          v.pipe(v.string(), v.description('One of: private or public')),
        ),
        website: v.optional(
          v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
        ),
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
      v.object({
        idOrg: v.string(),
        actions: v.optional(v.string()),
        actions_entities: v.optional(v.string()),
        actions_display: v.optional(v.string()),
        actions_limit: v.optional(v.optional(v.string(), '50')),
        action_fields: v.optional(v.optional(v.string(), 'all')),
        memberships: v.optional(v.optional(v.string(), 'none')),
        memberships_member: v.optional(v.string()),
        memberships_member_fields: v.optional(v.optional(v.string(), 'fullName and username')),
        members: v.optional(v.optional(v.string(), 'none')),
        member_fields: v.optional(
          v.optional(v.string(), 'avatarHash, fullName, initials, username and confirmed'),
        ),
        member_activity: v.optional(v.string()),
        membersInvited: v.optional(v.optional(v.string(), 'none')),
        membersInvited_fields: v.optional(
          v.optional(v.string(), 'avatarHash, initials, fullName and username'),
        ),
        boards: v.optional(v.optional(v.string(), 'none')),
        board_fields: v.optional(v.optional(v.string(), 'all')),
        board_actions: v.optional(v.string()),
        board_actions_entities: v.optional(v.string()),
        board_actions_display: v.optional(v.string()),
        board_actions_format: v.optional(v.optional(v.string(), 'list')),
        board_actions_since: v.optional(v.string()),
        board_actions_limit: v.optional(v.optional(v.string(), '50')),
        board_action_fields: v.optional(v.optional(v.string(), 'all')),
        board_lists: v.optional(v.optional(v.string(), 'none')),
        paid_account: v.optional(v.string()),
        fields: v.optional(
          v.optional(
            v.string(),
            'name, displayName, desc, descData, url, website, logoHash, products and powerUps',
          ),
        ),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        desc: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        displayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string with a length of at least 1.  Cannot begin or end with a space.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        'prefs/associatedDomain': v.optional(
          v.pipe(v.string(), v.description('The google apps domain to link this org to.')),
        ),
        'prefs/boardVisibilityRestrict/org': v.optional(
          v.pipe(v.string(), v.description('One of: admin, none or org')),
        ),
        'prefs/boardVisibilityRestrict/private': v.optional(
          v.pipe(v.string(), v.description('One of: admin, none or org')),
        ),
        'prefs/boardVisibilityRestrict/public': v.optional(
          v.pipe(v.string(), v.description('One of: admin, none or org')),
        ),
        'prefs/externalMembersDisabled': v.optional(
          v.pipe(v.string(), v.description(' true or false')),
        ),
        'prefs/googleAppsVersion': v.optional(
          v.pipe(v.string(), v.description('a number from 1 to 2')),
        ),
        'prefs/orgInviteRestrict': v.optional(
          v.pipe(v.string(), v.description('An email address with optional expansion tokens')),
        ),
        'prefs/permissionLevel': v.optional(
          v.pipe(v.string(), v.description('One of: private or public')),
        ),
        website: v.optional(
          v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
        ),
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
    .input(v.object({ idOrg: v.string(), key: v.string(), token: v.string() })),
  getOrganizationsIdOrgActions: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/actions',
      tags: ['organization'],
      summary: 'getOrganizationsActionsByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idOrg: v.string(),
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
      v.object({
        idOrg: v.string(),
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
    ),
  getOrganizationsIdOrgBoardsFilter: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/boards/{filter}',
      tags: ['organization'],
      summary: 'getOrganizationsBoardsByIdOrgByFilter()',
      successDescription: 'Success',
    })
    .input(v.object({ idOrg: v.string(), filter: v.string(), key: v.string(), token: v.string() })),
  getOrganizationsIdOrgDeltas: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/deltas',
      tags: ['organization'],
      summary: 'getOrganizationsDeltasByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idOrg: v.string(),
        tags: v.string(),
        ixLastUpdate: v.string(),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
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
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string with a length of at least 1.  Cannot begin or end with a space.',
            ),
          ),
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
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        file: v.optional(v.pipe(v.string(), v.description('A file'))),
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
    .input(v.object({ idOrg: v.string(), key: v.string(), token: v.string() })),
  getOrganizationsIdOrgMembers: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/members',
      tags: ['organization'],
      summary: 'getOrganizationsMembersByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idOrg: v.string(),
        filter: v.optional(v.optional(v.string(), 'all')),
        fields: v.optional(v.optional(v.string(), 'fullName and username')),
        activity: v.optional(v.string()),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        email: v.optional(v.pipe(v.string(), v.description('An email address'))),
        fullName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string with a length of at least 1.  Cannot begin or end with a space.',
            ),
          ),
        ),
        type: v.optional(v.pipe(v.string(), v.description('One of: admin, normal or observer'))),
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
    .input(v.object({ idOrg: v.string(), filter: v.string(), key: v.string(), token: v.string() })),
  putOrganizationsIdOrgMembersIdMember: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/members/{idMember}',
      tags: ['organization'],
      summary: 'updateOrganizationsMembersByIdOrgByIdMember()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idOrg: v.string(),
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        email: v.optional(v.pipe(v.string(), v.description('An email address'))),
        fullName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A string with a length of at least 1.  Cannot begin or end with a space.',
            ),
          ),
        ),
        type: v.optional(v.pipe(v.string(), v.description('One of: admin, normal or observer'))),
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
      v.object({ idOrg: v.string(), idMember: v.string(), key: v.string(), token: v.string() }),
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
      v.object({ idOrg: v.string(), idMember: v.string(), key: v.string(), token: v.string() }),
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
      v.object({
        idOrg: v.string(),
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
      v.object({
        idOrg: v.string(),
        idMember: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idOrg: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
        token: v.string(),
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
    .input(v.object({ idOrg: v.string(), field: v.string(), key: v.string(), token: v.string() })),
  getOrganizationsIdOrgMemberships: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/memberships',
      tags: ['organization'],
      summary: 'getOrganizationsMembershipsByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idOrg: v.string(),
        filter: v.optional(v.optional(v.string(), 'all')),
        member: v.optional(v.string()),
        member_fields: v.optional(v.optional(v.string(), 'fullName and username')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idOrg: v.string(),
        idMembership: v.string(),
        member: v.optional(v.string()),
        member_fields: v.optional(v.optional(v.string(), 'fullName and username')),
        key: v.string(),
        token: v.string(),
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
      v.object({
        idOrg: v.string(),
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
      v.object({
        idOrg: v.string(),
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
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('The google apps domain to link this org to.')),
        ),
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
    .input(v.object({ idOrg: v.string(), key: v.string(), token: v.string() })),
  putOrganizationsIdOrgPrefsBoardVisibilityRestrictOrg: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/prefs/boardVisibilityRestrict/org',
      tags: ['organization'],
      summary: 'updateOrganizationsPrefsBoardVisibilityRestrictOrgByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('One of: admin, none or org'))),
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
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('One of: admin, none or org'))),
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
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('One of: admin, none or org'))),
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
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('a number from 1 to 2'))),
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
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('An email address with optional expansion tokens')),
        ),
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
    .input(v.object({ idOrg: v.string(), value: v.string(), key: v.string(), token: v.string() })),
  putOrganizationsIdOrgPrefsPermissionLevel: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/prefs/permissionLevel',
      tags: ['organization'],
      summary: 'updateOrganizationsPrefsPermissionLevelByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('One of: private or public'))),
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
      v.object({
        idOrg: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('A URL starting with http:// or https:// or null')),
        ),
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
    .input(v.object({ idOrg: v.string(), field: v.string(), key: v.string(), token: v.string() })),
  getSearch: oc
    .route({
      method: 'GET',
      path: '/search',
      tags: ['search'],
      summary: 'getSearch()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        query: v.string(),
        idBoards: v.optional(v.optional(v.string(), 'mine')),
        idOrganizations: v.string(),
        idCards: v.optional(v.string()),
        modelTypes: v.optional(v.optional(v.string(), 'all')),
        board_fields: v.optional(v.optional(v.string(), 'name and idOrganization')),
        boards_limit: v.optional(v.optional(v.string(), '10')),
        card_fields: v.optional(v.optional(v.string(), 'all')),
        cards_limit: v.optional(v.optional(v.string(), '10')),
        cards_page: v.optional(v.optional(v.string(), '0')),
        card_board: v.optional(v.string()),
        card_list: v.optional(v.string()),
        card_members: v.optional(v.string()),
        card_stickers: v.optional(v.string()),
        card_attachments: v.optional(v.string()),
        organization_fields: v.optional(v.optional(v.string(), 'name and displayName')),
        organizations_limit: v.optional(v.optional(v.string(), '10')),
        member_fields: v.optional(
          v.optional(v.string(), 'avatarHash, fullName, initials, username and confirmed'),
        ),
        members_limit: v.optional(v.optional(v.string(), '10')),
        partial: v.optional(v.string()),
        key: v.string(),
        token: v.string(),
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
      v.object({
        query: v.string(),
        limit: v.optional(v.optional(v.string(), '8')),
        idBoard: v.optional(v.string()),
        idOrganization: v.optional(v.string()),
        onlyOrgMembers: v.optional(v.string()),
        key: v.string(),
        token: v.string(),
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
      v.object({
        key: v.string(),
        token: v.string(),
        idBoard: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(v.string(), v.description('One of: active, disconnected or idle')),
        ),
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
    .input(v.object({ key: v.string(), token: v.string() })),
  putSessionsIdSession: oc
    .route({
      method: 'PUT',
      path: '/sessions/{idSession}',
      tags: ['session'],
      summary: 'updateSessionsByIdSession()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idSession: v.string(),
        key: v.string(),
        token: v.string(),
        idBoard: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(v.string(), v.description('One of: active, disconnected or idle')),
        ),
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
      v.object({
        idSession: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('One of: active, disconnected or idle')),
        ),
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
      v.object({
        token: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        webhooks: v.optional(v.string()),
        key: v.string(),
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
    .input(v.object({ token: v.string(), key: v.string() })),
  getTokensTokenMember: oc
    .route({
      method: 'GET',
      path: '/tokens/{token}/member',
      tags: ['token'],
      summary: 'getTokensMemberByToken()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        token: v.string(),
        fields: v.optional(v.optional(v.string(), 'all')),
        key: v.string(),
      }),
    ),
  getTokensTokenMemberField: oc
    .route({
      method: 'GET',
      path: '/tokens/{token}/member/{field}',
      tags: ['token'],
      summary: 'getTokensMemberByTokenByField()',
      successDescription: 'Success',
    })
    .input(v.object({ token: v.string(), field: v.string(), key: v.string() })),
  getTokensTokenWebhooks: oc
    .route({
      method: 'GET',
      path: '/tokens/{token}/webhooks',
      tags: ['token'],
      summary: 'getTokensWebhooksByToken()',
      successDescription: 'Success',
    })
    .input(v.object({ token: v.string(), key: v.string() })),
  postTokensTokenWebhooks: oc
    .route({
      method: 'POST',
      path: '/tokens/{token}/webhooks',
      tags: ['token'],
      summary: 'addTokensWebhooksByToken()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        token: v.string(),
        key: v.string(),
        callbackURL: v.optional(
          v.pipe(v.string(), v.description('A valid URL that is reachable with a HEAD request')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        idModel: v.optional(v.pipe(v.string(), v.description('id of the model to be monitored'))),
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
      v.object({
        token: v.string(),
        key: v.string(),
        callbackURL: v.optional(
          v.pipe(v.string(), v.description('A valid URL that is reachable with a HEAD request')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        idModel: v.optional(v.pipe(v.string(), v.description('id of the model to be monitored'))),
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
    .input(v.object({ token: v.string(), idWebhook: v.string(), key: v.string() })),
  deleteTokensTokenWebhooksIdWebhook: oc
    .route({
      method: 'DELETE',
      path: '/tokens/{token}/webhooks/{idWebhook}',
      tags: ['token'],
      summary: 'deleteTokensWebhooksByTokenByIdWebhook()',
      successDescription: 'Success',
    })
    .input(v.object({ token: v.string(), idWebhook: v.string(), key: v.string() })),
  getTokensTokenField: oc
    .route({
      method: 'GET',
      path: '/tokens/{token}/{field}',
      tags: ['token'],
      summary: 'getTokensByTokenByField()',
      successDescription: 'Success',
    })
    .input(v.object({ token: v.string(), field: v.string(), key: v.string() })),
  getTypesId: oc
    .route({
      method: 'GET',
      path: '/types/{id}',
      tags: ['type'],
      summary: 'getTypesById()',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string(), key: v.string(), token: v.string() })),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks',
      tags: ['webhook'],
      summary: 'addWebhooks()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        key: v.string(),
        token: v.string(),
        active: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        callbackURL: v.optional(
          v.pipe(v.string(), v.description('A valid URL that is reachable with a HEAD request')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        idModel: v.optional(
          v.pipe(v.string(), v.description('id of the model that should be hooked')),
        ),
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
      v.object({
        key: v.string(),
        token: v.string(),
        active: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        callbackURL: v.optional(
          v.pipe(v.string(), v.description('A valid URL that is reachable with a HEAD request')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        idModel: v.optional(
          v.pipe(v.string(), v.description('id of the model that should be hooked')),
        ),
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
    .input(v.object({ idWebhook: v.string(), key: v.string(), token: v.string() })),
  putWebhooksIdWebhook: oc
    .route({
      method: 'PUT',
      path: '/webhooks/{idWebhook}',
      tags: ['webhook'],
      summary: 'updateWebhooksByIdWebhook()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idWebhook: v.string(),
        key: v.string(),
        token: v.string(),
        active: v.optional(v.pipe(v.string(), v.description(' true or false'))),
        callbackURL: v.optional(
          v.pipe(v.string(), v.description('A valid URL that is reachable with a HEAD request')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        idModel: v.optional(
          v.pipe(v.string(), v.description('id of the model that should be hooked')),
        ),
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
    .input(v.object({ idWebhook: v.string(), key: v.string(), token: v.string() })),
  putWebhooksIdWebhookActive: oc
    .route({
      method: 'PUT',
      path: '/webhooks/{idWebhook}/active',
      tags: ['webhook'],
      summary: 'updateWebhooksActiveByIdWebhook()',
      successDescription: 'Success',
    })
    .input(
      v.object({
        idWebhook: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      v.object({
        idWebhook: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('A valid URL that is reachable with a HEAD request')),
        ),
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
      v.object({
        idWebhook: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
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
      v.object({
        idWebhook: v.string(),
        key: v.string(),
        token: v.string(),
        value: v.optional(v.pipe(v.string(), v.description('id of the model to be monitored'))),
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
      v.object({ idWebhook: v.string(), field: v.string(), key: v.string(), token: v.string() }),
    ),
}
