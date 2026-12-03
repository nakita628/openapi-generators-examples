import { oc } from '@orpc/contract'
import * as z from 'zod'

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
      z.object({
        idAction: z.string(),
        display: z.string().exactOptional(),
        entities: z.string().exactOptional(),
        fields: z.string().default('all').exactOptional(),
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
      z.object({
        idAction: z.string(),
        key: z.string(),
        token: z.string(),
        text: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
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
    .input(z.object({ idAction: z.string(), key: z.string(), token: z.string() })),
  getActionsIdActionBoard: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/board',
      tags: ['action'],
      summary: 'getActionsBoardByIdAction()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idAction: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({ idAction: z.string(), field: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idAction: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({ idAction: z.string(), field: z.string(), key: z.string(), token: z.string() }),
    ),
  getActionsIdActionDisplay: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/display',
      tags: ['action'],
      summary: 'getActionsDisplayByIdAction()',
      successDescription: 'Success',
    })
    .input(z.object({ idAction: z.string(), key: z.string(), token: z.string() })),
  getActionsIdActionEntities: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/entities',
      tags: ['action'],
      summary: 'getActionsEntitiesByIdAction()',
      successDescription: 'Success',
    })
    .input(z.object({ idAction: z.string(), key: z.string(), token: z.string() })),
  getActionsIdActionList: oc
    .route({
      method: 'GET',
      path: '/actions/{idAction}/list',
      tags: ['action'],
      summary: 'getActionsListByIdAction()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idAction: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({ idAction: z.string(), field: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idAction: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({ idAction: z.string(), field: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idAction: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({ idAction: z.string(), field: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idAction: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({ idAction: z.string(), field: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idAction: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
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
      z.object({ idAction: z.string(), field: z.string(), key: z.string(), token: z.string() }),
    ),
  getBatch: oc
    .route({
      method: 'GET',
      path: '/batch',
      tags: ['batch'],
      summary: 'getBatch()',
      successDescription: 'Success',
    })
    .input(z.object({ urls: z.string(), key: z.string(), token: z.string() })),
  postBoards: oc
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
      z.object({
        idBoard: z.string(),
        filter: z.string().default('mine').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    .input(z.object({ idBoard: z.string(), key: z.string(), token: z.string() })),
  getBoardsIdBoardCards: oc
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
      z.object({ idBoard: z.string(), filter: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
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
      z.object({
        idBoard: z.string(),
        tags: z.string(),
        ixLastUpdate: z.string(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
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
    .input(z.object({ idBoard: z.string(), key: z.string(), token: z.string() })),
  putBoardsIdBoardIdOrganization: oc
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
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
      z.object({
        idBoard: z.string(),
        fields: z.string().default('all').exactOptional(),
        limit: z.string().default('50').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idBoard: z.string(),
        idLabel: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idBoard: z.string(),
        cards: z.string().default('none').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        filter: z.string().default('open').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({ idBoard: z.string(), filter: z.string(), key: z.string(), token: z.string() }),
    ),
  postBoardsIdBoardMarkAsViewed: oc
    .route({
      method: 'POST',
      path: '/boards/{idBoard}/markAsViewed',
      tags: ['board'],
      summary: 'addBoardsMarkAsViewedByIdBoard()',
      successDescription: 'Success',
    })
    .input(z.object({ idBoard: z.string(), key: z.string(), token: z.string() })),
  getBoardsIdBoardMembers: oc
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
      z.object({ idBoard: z.string(), filter: z.string(), key: z.string(), token: z.string() }),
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
      z.object({ idBoard: z.string(), idMember: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idBoard: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({ idBoard: z.string(), field: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idBoard: z.string(),
        filter: z.string().default('all').exactOptional(),
        member: z.string().exactOptional(),
        member_fields: z.string().default('fullName and username').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idBoard: z.string(),
        idMembership: z.string(),
        member: z.string().exactOptional(),
        member_fields: z.string().default('fullName and username').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    ),
  getBoardsIdBoardMyPrefs: oc
    .route({
      method: 'GET',
      path: '/boards/{idBoard}/myPrefs',
      tags: ['board'],
      summary: 'getBoardsMyPrefsByIdBoard()',
      successDescription: 'Success',
    })
    .input(z.object({ idBoard: z.string(), key: z.string(), token: z.string() })),
  putBoardsIdBoardMyPrefsEmailPosition: oc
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'An id' }).exactOptional(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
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
      z.object({
        idBoard: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({ idBoard: z.string(), field: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'One of: calendar, cardAging, recap or voting' })
          .exactOptional(),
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
      z.object({ idBoard: z.string(), powerUp: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'A standard background name, or the id of a custom background' })
          .exactOptional(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'One of: pirate or regular' }).exactOptional(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'One of: disabled, members, observers, org or public' })
          .exactOptional(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'One of: admins or members' }).exactOptional(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'One of: private or public' }).exactOptional(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'One of: disabled, members, observers, org or public' })
          .exactOptional(),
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
      z.object({
        idBoard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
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
      z.object({ idBoard: z.string(), field: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        key: z.string(),
        token: z.string(),
        closed: z.string().meta({ description: ' true or false' }).exactOptional(),
        desc: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        due: z.string().meta({ description: 'A date, or null' }).exactOptional(),
        fileSource: z.string().meta({ description: 'A file' }).exactOptional(),
        idAttachmentCover: z
          .string()
          .meta({
            description:
              'Id of the image attachment of this card to use as its cover, or null for no cover',
          })
          .exactOptional(),
        idBoard: z
          .string()
          .meta({ description: 'id of the board the card should be moved to' })
          .exactOptional(),
        idCardSource: z
          .string()
          .meta({ description: 'The id of the card to copy into a new card.' })
          .exactOptional(),
        idLabels: z
          .string()
          .meta({ description: 'A comma-separated list of objectIds, 24-character hex strings' })
          .exactOptional(),
        idList: z
          .string()
          .meta({ description: 'id of the list that the card should be added to' })
          .exactOptional(),
        idMembers: z
          .string()
          .meta({ description: 'A comma-separated list of objectIds, 24-character hex strings' })
          .exactOptional(),
        keepFromSource: z
          .string()
          .meta({ description: 'Properties of the card to copy over from the source.' })
          .exactOptional(),
        labels: z
          .string()
          .meta({
            description:
              'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
          })
          .exactOptional(),
        pos: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
        subscribed: z.string().meta({ description: ' true or false' }).exactOptional(),
        urlSource: z
          .string()
          .meta({ description: 'A URL starting with http:// or https:// or null' })
          .exactOptional(),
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
      z.object({
        idCard: z.string(),
        actions: z.string().exactOptional(),
        actions_entities: z.string().exactOptional(),
        actions_display: z.string().exactOptional(),
        actions_limit: z.string().default('50').exactOptional(),
        action_fields: z.string().default('all').exactOptional(),
        action_memberCreator_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        attachments: z.string().exactOptional(),
        attachment_fields: z.string().default('all').exactOptional(),
        members: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        membersVoted: z.string().exactOptional(),
        memberVoted_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        checkItemStates: z.string().exactOptional(),
        checkItemState_fields: z.string().default('all').exactOptional(),
        checklists: z.string().default('none').exactOptional(),
        checklist_fields: z.string().default('all').exactOptional(),
        board: z.string().exactOptional(),
        board_fields: z
          .string()
          .default('name, desc, descData, closed, idOrganization, pinned, url and prefs')
          .exactOptional(),
        list: z.string().exactOptional(),
        list_fields: z.string().default('all').exactOptional(),
        stickers: z.string().exactOptional(),
        sticker_fields: z.string().default('all').exactOptional(),
        fields: z
          .string()
          .default(
            'badges, checkItemStates, closed, dateLastActivity, desc, descData, due, email, idBoard, idChecklists, idLabels, idList, idMembers, idShort, idAttachmentCover, manualCoverAttachment, labels, name, pos, shortUrl and url',
          )
          .exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        closed: z.string().meta({ description: ' true or false' }).exactOptional(),
        desc: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        due: z.string().meta({ description: 'A date, or null' }).exactOptional(),
        fileSource: z.string().meta({ description: 'A file' }).exactOptional(),
        idAttachmentCover: z
          .string()
          .meta({
            description:
              'Id of the image attachment of this card to use as its cover, or null for no cover',
          })
          .exactOptional(),
        idBoard: z
          .string()
          .meta({ description: 'id of the board the card should be moved to' })
          .exactOptional(),
        idCardSource: z
          .string()
          .meta({ description: 'The id of the card to copy into a new card.' })
          .exactOptional(),
        idLabels: z
          .string()
          .meta({ description: 'A comma-separated list of objectIds, 24-character hex strings' })
          .exactOptional(),
        idList: z
          .string()
          .meta({ description: 'id of the list that the card should be added to' })
          .exactOptional(),
        idMembers: z
          .string()
          .meta({ description: 'A comma-separated list of objectIds, 24-character hex strings' })
          .exactOptional(),
        keepFromSource: z
          .string()
          .meta({ description: 'Properties of the card to copy over from the source.' })
          .exactOptional(),
        labels: z
          .string()
          .meta({
            description:
              'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the new card.  It isn&#39;t required if the name is being copied from provided by a URL, file or card that is being copied.',
          })
          .exactOptional(),
        pos: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
        subscribed: z.string().meta({ description: ' true or false' }).exactOptional(),
        urlSource: z
          .string()
          .meta({ description: 'A URL starting with http:// or https:// or null' })
          .exactOptional(),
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
    .input(z.object({ idCard: z.string(), key: z.string(), token: z.string() })),
  getCardsIdCardActions: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/actions',
      tags: ['card'],
      summary: 'getCardsActionsByIdCard()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idCard: z.string(),
        entities: z.string().exactOptional(),
        display: z.string().exactOptional(),
        filter: z.string().default('commentCard and updateCard:idList').exactOptional(),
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
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        text: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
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
      z.object({
        idCard: z.string(),
        idAction: z.string(),
        key: z.string(),
        token: z.string(),
        text: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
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
      z.object({ idCard: z.string(), idAction: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idCard: z.string(),
        fields: z.string().default('all').exactOptional(),
        filter: z.string().exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        file: z.string().meta({ description: 'A file' }).exactOptional(),
        mimeType: z
          .string()
          .meta({ description: 'a string with a length from 0 to 256' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 0 to 256' })
          .exactOptional(),
        url: z
          .string()
          .meta({ description: 'A URL starting with http:// or https:// or null' })
          .exactOptional(),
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
      z.object({
        idCard: z.string(),
        idAttachment: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idCard: z.string(),
        idAttachment: z.string(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idCard: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    .input(z.object({ idCard: z.string(), field: z.string(), key: z.string(), token: z.string() })),
  getCardsIdCardCheckItemStates: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/checkItemStates',
      tags: ['card'],
      summary: 'getCardsCheckItemStatesByIdCard()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idCard: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idCard: z.string(),
        idChecklistCurrent: z.string(),
        idCheckItem: z.string(),
        key: z.string(),
        token: z.string(),
        idChecklist: z.string().meta({ description: 'An id, or null' }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
        pos: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
        state: z
          .string()
          .meta({ description: 'One of: complete, false, incomplete or true' })
          .exactOptional(),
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
      z.object({
        idCard: z.string(),
        idChecklist: z.string(),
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
      z.object({
        idCard: z.string(),
        idChecklist: z.string(),
        idCheckItem: z.string(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idCard: z.string(),
        idChecklist: z.string(),
        idCheckItem: z.string(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idCard: z.string(),
        idChecklist: z.string(),
        idCheckItem: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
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
      z.object({
        idCard: z.string(),
        idChecklist: z.string(),
        idCheckItem: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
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
      z.object({
        idCard: z.string(),
        idChecklist: z.string(),
        idCheckItem: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'One of: complete, false, incomplete or true' })
          .exactOptional(),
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
      z.object({
        idCard: z.string(),
        cards: z.string().default('none').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        checkItems: z.string().default('all').exactOptional(),
        checkItem_fields: z.string().default('name, nameData, pos and state').exactOptional(),
        filter: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        idChecklistSource: z
          .string()
          .meta({ description: 'The id of the source checklist to copy into a new checklist.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description: 'The id of the checklist to add to the card, or null to create a new one.',
          })
          .exactOptional(),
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
      z.object({ idCard: z.string(), idChecklist: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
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
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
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
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'A date, or null' }).exactOptional(),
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
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({
            description:
              'Id of the image attachment of this card to use as its cover, or null for no cover',
          })
          .exactOptional(),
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
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        idList: z
          .string()
          .meta({ description: 'id of the list that the card should be moved to on the new board' })
          .exactOptional(),
        value: z
          .string()
          .meta({ description: 'id of the board the card should be moved to' })
          .exactOptional(),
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
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'The id of the label to add' }).exactOptional(),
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
      z.object({ idCard: z.string(), idLabel: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'id of the list the card should be moved to' })
          .exactOptional(),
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
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'The id of the member to add to the card' })
          .exactOptional(),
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
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'The id of the member to add to the card' })
          .exactOptional(),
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
      z.object({ idCard: z.string(), idMember: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        color: z.string().meta({ description: 'A valid label color or null' }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description:
              'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
          })
          .exactOptional(),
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
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        color: z.string().meta({ description: 'A valid label color or null' }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description:
              'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
          })
          .exactOptional(),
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
    .input(z.object({ idCard: z.string(), color: z.string(), key: z.string(), token: z.string() })),
  getCardsIdCardList: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/list',
      tags: ['card'],
      summary: 'getCardsListByIdCard()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idCard: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    .input(z.object({ idCard: z.string(), field: z.string(), key: z.string(), token: z.string() })),
  postCardsIdCardMarkAssociatedNotificationsRead: oc
    .route({
      method: 'POST',
      path: '/cards/{idCard}/markAssociatedNotificationsRead',
      tags: ['card'],
      summary: 'addCardsMarkAssociatedNotificationsReadByIdCard()',
      successDescription: 'Success',
    })
    .input(z.object({ idCard: z.string(), key: z.string(), token: z.string() })),
  getCardsIdCardMembers: oc
    .route({
      method: 'GET',
      path: '/cards/{idCard}/members',
      tags: ['card'],
      summary: 'getCardsMembersByIdCard()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idCard: z.string(),
        fields: z.string().default('avatarHash, fullName, initials and username').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idCard: z.string(),
        fields: z.string().default('avatarHash, fullName, initials and username').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'The id of the member to vote &#39;yes&#39; on the card' })
          .exactOptional(),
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
      z.object({ idCard: z.string(), idMember: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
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
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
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
      z.object({
        idCard: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        image: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        left: z.string().meta({ description: 'undefined' }).exactOptional(),
        rotate: z.string().meta({ description: 'undefined' }).exactOptional(),
        top: z.string().meta({ description: 'undefined' }).exactOptional(),
        zIndex: z
          .string()
          .meta({ description: 'Valid Z values for stickers, must be an integer' })
          .exactOptional(),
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
      z.object({
        idCard: z.string(),
        idSticker: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idCard: z.string(),
        idSticker: z.string(),
        key: z.string(),
        token: z.string(),
        image: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        left: z.string().meta({ description: 'undefined' }).exactOptional(),
        rotate: z.string().meta({ description: 'undefined' }).exactOptional(),
        top: z.string().meta({ description: 'undefined' }).exactOptional(),
        zIndex: z
          .string()
          .meta({ description: 'Valid Z values for stickers, must be an integer' })
          .exactOptional(),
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
      z.object({ idCard: z.string(), idSticker: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idCard: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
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
    .input(z.object({ idCard: z.string(), field: z.string(), key: z.string(), token: z.string() })),
  postChecklists: oc
    .route({
      method: 'POST',
      path: '/checklists',
      tags: ['checklist'],
      summary: 'addChecklists()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        key: z.string(),
        token: z.string(),
        idBoard: z
          .string()
          .meta({ description: 'id of the board that the checklist should be added to' })
          .exactOptional(),
        idCard: z
          .string()
          .meta({ description: 'id of the card that the checklist should be added to' })
          .exactOptional(),
        idChecklistSource: z
          .string()
          .meta({ description: 'The id of the source checklist to copy into a new checklist.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        pos: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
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
      z.object({
        idChecklist: z.string(),
        cards: z.string().default('none').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        checkItems: z.string().default('all').exactOptional(),
        checkItem_fields: z.string().default('name, nameData, pos and state').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idChecklist: z.string(),
        key: z.string(),
        token: z.string(),
        idBoard: z
          .string()
          .meta({ description: 'id of the board that the checklist should be added to' })
          .exactOptional(),
        idCard: z
          .string()
          .meta({ description: 'id of the card that the checklist should be added to' })
          .exactOptional(),
        idChecklistSource: z
          .string()
          .meta({ description: 'The id of the source checklist to copy into a new checklist.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        pos: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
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
    .input(z.object({ idChecklist: z.string(), key: z.string(), token: z.string() })),
  getChecklistsIdChecklistBoard: oc
    .route({
      method: 'GET',
      path: '/checklists/{idChecklist}/board',
      tags: ['checklist'],
      summary: 'getChecklistsBoardByIdChecklist()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idChecklist: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({ idChecklist: z.string(), field: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idChecklist: z.string(),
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
        filter: z.string().default('open').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({ idChecklist: z.string(), filter: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idChecklist: z.string(),
        filter: z.string().default('all').exactOptional(),
        fields: z.string().default('name, nameData, pos and state').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idChecklist: z.string(),
        key: z.string(),
        token: z.string(),
        checked: z.string().meta({ description: ' true or false' }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
        pos: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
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
      z.object({
        idChecklist: z.string(),
        idCheckItem: z.string(),
        fields: z.string().default('name, nameData, pos and state').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idChecklist: z.string(),
        idCheckItem: z.string(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idChecklist: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'The id of the card that the checklist is on' })
          .exactOptional(),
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
      z.object({
        idChecklist: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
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
      z.object({
        idChecklist: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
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
      z.object({ idChecklist: z.string(), field: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        key: z.string(),
        token: z.string(),
        color: z.string().meta({ description: 'A valid label color or null' }).exactOptional(),
        idBoard: z.string().meta({ description: 'An id' }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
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
      z.object({
        idLabel: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idLabel: z.string(),
        key: z.string(),
        token: z.string(),
        color: z.string().meta({ description: 'A valid label color or null' }).exactOptional(),
        idBoard: z.string().meta({ description: 'An id' }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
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
    .input(z.object({ idLabel: z.string(), key: z.string(), token: z.string() })),
  getLabelsIdLabelBoard: oc
    .route({
      method: 'GET',
      path: '/labels/{idLabel}/board',
      tags: ['label'],
      summary: 'getLabelsBoardByIdLabel()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idLabel: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({ idLabel: z.string(), field: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idLabel: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'A valid label color or null' }).exactOptional(),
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
      z.object({
        idLabel: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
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
      z.object({
        key: z.string(),
        token: z.string(),
        closed: z.string().meta({ description: ' true or false' }).exactOptional(),
        idBoard: z
          .string()
          .meta({ description: 'id of the board that the list should be added to' })
          .exactOptional(),
        idListSource: z
          .string()
          .meta({ description: 'The id of the list to copy into a new list.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
        pos: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
        subscribed: z.string().meta({ description: ' true or false' }).exactOptional(),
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
      z.object({
        idList: z.string(),
        cards: z.string().default('none').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        board: z.string().exactOptional(),
        board_fields: z
          .string()
          .default('name, desc, descData, closed, idOrganization, pinned, url and prefs')
          .exactOptional(),
        fields: z.string().default('name, closed, idBoard and pos').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idList: z.string(),
        key: z.string(),
        token: z.string(),
        closed: z.string().meta({ description: ' true or false' }).exactOptional(),
        idBoard: z
          .string()
          .meta({ description: 'id of the board that the list should be added to' })
          .exactOptional(),
        idListSource: z
          .string()
          .meta({ description: 'The id of the list to copy into a new list.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
        pos: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
        subscribed: z.string().meta({ description: ' true or false' }).exactOptional(),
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
      z.object({
        idList: z.string(),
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
    ),
  postListsIdListArchiveAllCards: oc
    .route({
      method: 'POST',
      path: '/lists/{idList}/archiveAllCards',
      tags: ['list'],
      summary: 'addListsArchiveAllCardsByIdList()',
      successDescription: 'Success',
    })
    .input(z.object({ idList: z.string(), key: z.string(), token: z.string() })),
  getListsIdListBoard: oc
    .route({
      method: 'GET',
      path: '/lists/{idList}/board',
      tags: ['list'],
      summary: 'getListsBoardByIdList()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idList: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    .input(z.object({ idList: z.string(), field: z.string(), key: z.string(), token: z.string() })),
  getListsIdListCards: oc
    .route({
      method: 'GET',
      path: '/lists/{idList}/cards',
      tags: ['list'],
      summary: 'getListsCardsByIdList()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idList: z.string(),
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
        filter: z.string().default('open').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idList: z.string(),
        key: z.string(),
        token: z.string(),
        desc: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        due: z.string().meta({ description: 'A date, or null' }).exactOptional(),
        idMembers: z
          .string()
          .meta({ description: 'A comma-separated list of objectIds, 24-character hex strings' })
          .exactOptional(),
        labels: z
          .string()
          .meta({
            description:
              'all or a comma-separated list of: blue, green, orange, purple, red or yellow',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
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
      z.object({ idList: z.string(), filter: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idList: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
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
      z.object({
        idList: z.string(),
        key: z.string(),
        token: z.string(),
        pos: z
          .string()
          .meta({ description: 'position of the list on the new board' })
          .exactOptional(),
        value: z
          .string()
          .meta({ description: 'id of the board the list should be moved to' })
          .exactOptional(),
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
      z.object({
        idList: z.string(),
        key: z.string(),
        token: z.string(),
        idBoard: z
          .string()
          .meta({ description: 'id of the board that the cards should be moved to' })
          .exactOptional(),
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
      z.object({
        idList: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 1 to 16384' })
          .exactOptional(),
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
      z.object({
        idList: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'A position. top , bottom , or a positive number.' })
          .exactOptional(),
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
      z.object({
        idList: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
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
    .input(z.object({ idList: z.string(), field: z.string(), key: z.string(), token: z.string() })),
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
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        file: z.string().meta({ description: 'A file' }).exactOptional(),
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
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'One of: gravatar, none or upload' }).exactOptional(),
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
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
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
      z.object({
        idMember: z.string(),
        filter: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idMember: z.string(),
        idBoardBackground: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idMember: z.string(),
        idBoardBackground: z.string(),
        key: z.string(),
        token: z.string(),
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
    .input(z.object({ idMember: z.string(), key: z.string(), token: z.string() })),
  postMembersIdMemberBoardStars: oc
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
      z.object({
        idMember: z.string(),
        idBoardStar: z.string(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idMember: z.string(),
        idBoardStar: z.string(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idMember: z.string(),
        idBoardStar: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'An id' }).exactOptional(),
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
      z.object({ idMember: z.string(), filter: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idMember: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({ idMember: z.string(), field: z.string(), key: z.string(), token: z.string() }),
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
      z.object({ idMember: z.string(), filter: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idMember: z.string(),
        filter: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idMember: z.string(),
        idBoardBackground: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idMember: z.string(),
        idBoardBackground: z.string(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idMember: z.string(),
        filter: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        file: z.string().meta({ description: 'A file' }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 2 to 64' })
          .exactOptional(),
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
      z.object({
        idMember: z.string(),
        idCustomEmoji: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idMember: z.string(),
        filter: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        file: z.string().meta({ description: 'A file' }).exactOptional(),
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
      z.object({
        idMember: z.string(),
        idCustomSticker: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idMember: z.string(),
        idCustomSticker: z.string(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idMember: z.string(),
        tags: z.string(),
        ixLastUpdate: z.string(),
        key: z.string(),
        token: z.string(),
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
      z.object({ idMember: z.string(), filter: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'Type of message dismissed' }).exactOptional(),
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
      z.object({
        idMember: z.string(),
        filter: z.string().default('all').exactOptional(),
        fields: z.string().default('all').exactOptional(),
        paid_account: z.string().exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({ idMember: z.string(), filter: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idMember: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({ idMember: z.string(), field: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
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
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 0 to 255' })
          .exactOptional(),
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
      z.object({
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: '-1 (disabled), 1 or 60' }).exactOptional(),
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
    .input(z.object({ idMember: z.string(), key: z.string(), token: z.string() })),
  postMembersIdMemberSavedSearches: oc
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
      z.object({
        idMember: z.string(),
        idSavedSearch: z.string(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idMember: z.string(),
        idSavedSearch: z.string(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idMember: z.string(),
        filter: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({ idMember: z.string(), field: z.string(), key: z.string(), token: z.string() }),
    ),
  postNotificationsAllRead: oc
    .route({
      method: 'POST',
      path: '/notifications/all/read',
      tags: ['notification'],
      summary: 'addNotificationsAllRead()',
      successDescription: 'Success',
    })
    .input(z.object({ key: z.string(), token: z.string() })),
  getNotificationsIdNotification: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}',
      tags: ['notification'],
      summary: 'getNotificationsByIdNotification()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idNotification: z.string(),
        display: z.string().exactOptional(),
        entities: z.string().exactOptional(),
        fields: z.string().default('all').exactOptional(),
        memberCreator: z.string().exactOptional(),
        memberCreator_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        board: z.string().exactOptional(),
        board_fields: z.string().default('name').exactOptional(),
        list: z.string().exactOptional(),
        card: z.string().exactOptional(),
        card_fields: z.string().default('name').exactOptional(),
        organization: z.string().exactOptional(),
        organization_fields: z.string().default('displayName').exactOptional(),
        member: z.string().exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials and username')
          .exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idNotification: z.string(),
        key: z.string(),
        token: z.string(),
        unread: z.string().meta({ description: ' true or false' }).exactOptional(),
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
      z.object({
        idNotification: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idNotification: z.string(),
        field: z.string(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idNotification: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idNotification: z.string(),
        field: z.string(),
        key: z.string(),
        token: z.string(),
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
    .input(z.object({ idNotification: z.string(), key: z.string(), token: z.string() })),
  getNotificationsIdNotificationEntities: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}/entities',
      tags: ['notification'],
      summary: 'getNotificationsEntitiesByIdNotification()',
      successDescription: 'Success',
    })
    .input(z.object({ idNotification: z.string(), key: z.string(), token: z.string() })),
  getNotificationsIdNotificationList: oc
    .route({
      method: 'GET',
      path: '/notifications/{idNotification}/list',
      tags: ['notification'],
      summary: 'getNotificationsListByIdNotification()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idNotification: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idNotification: z.string(),
        field: z.string(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idNotification: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idNotification: z.string(),
        field: z.string(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idNotification: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idNotification: z.string(),
        field: z.string(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idNotification: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idNotification: z.string(),
        field: z.string(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idNotification: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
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
      z.object({
        idNotification: z.string(),
        field: z.string(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        key: z.string(),
        token: z.string(),
        desc: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        'prefs/associatedDomain': z
          .string()
          .meta({ description: 'The google apps domain to link this org to.' })
          .exactOptional(),
        'prefs/boardVisibilityRestrict/org': z
          .string()
          .meta({ description: 'One of: admin, none or org' })
          .exactOptional(),
        'prefs/boardVisibilityRestrict/private': z
          .string()
          .meta({ description: 'One of: admin, none or org' })
          .exactOptional(),
        'prefs/boardVisibilityRestrict/public': z
          .string()
          .meta({ description: 'One of: admin, none or org' })
          .exactOptional(),
        'prefs/externalMembersDisabled': z
          .string()
          .meta({ description: ' true or false' })
          .exactOptional(),
        'prefs/googleAppsVersion': z
          .string()
          .meta({ description: 'a number from 1 to 2' })
          .exactOptional(),
        'prefs/orgInviteRestrict': z
          .string()
          .meta({ description: 'An email address with optional expansion tokens' })
          .exactOptional(),
        'prefs/permissionLevel': z
          .string()
          .meta({ description: 'One of: private or public' })
          .exactOptional(),
        website: z
          .string()
          .meta({ description: 'A URL starting with http:// or https:// or null' })
          .exactOptional(),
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
      z.object({
        idOrg: z.string(),
        actions: z.string().exactOptional(),
        actions_entities: z.string().exactOptional(),
        actions_display: z.string().exactOptional(),
        actions_limit: z.string().default('50').exactOptional(),
        action_fields: z.string().default('all').exactOptional(),
        memberships: z.string().default('none').exactOptional(),
        memberships_member: z.string().exactOptional(),
        memberships_member_fields: z.string().default('fullName and username').exactOptional(),
        members: z.string().default('none').exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials, username and confirmed')
          .exactOptional(),
        member_activity: z.string().exactOptional(),
        membersInvited: z.string().default('none').exactOptional(),
        membersInvited_fields: z
          .string()
          .default('avatarHash, initials, fullName and username')
          .exactOptional(),
        boards: z.string().default('none').exactOptional(),
        board_fields: z.string().default('all').exactOptional(),
        board_actions: z.string().exactOptional(),
        board_actions_entities: z.string().exactOptional(),
        board_actions_display: z.string().exactOptional(),
        board_actions_format: z.string().default('list').exactOptional(),
        board_actions_since: z.string().exactOptional(),
        board_actions_limit: z.string().default('50').exactOptional(),
        board_action_fields: z.string().default('all').exactOptional(),
        board_lists: z.string().default('none').exactOptional(),
        paid_account: z.string().exactOptional(),
        fields: z
          .string()
          .default(
            'name, displayName, desc, descData, url, website, logoHash, products and powerUps',
          )
          .exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idOrg: z.string(),
        key: z.string(),
        token: z.string(),
        desc: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        'prefs/associatedDomain': z
          .string()
          .meta({ description: 'The google apps domain to link this org to.' })
          .exactOptional(),
        'prefs/boardVisibilityRestrict/org': z
          .string()
          .meta({ description: 'One of: admin, none or org' })
          .exactOptional(),
        'prefs/boardVisibilityRestrict/private': z
          .string()
          .meta({ description: 'One of: admin, none or org' })
          .exactOptional(),
        'prefs/boardVisibilityRestrict/public': z
          .string()
          .meta({ description: 'One of: admin, none or org' })
          .exactOptional(),
        'prefs/externalMembersDisabled': z
          .string()
          .meta({ description: ' true or false' })
          .exactOptional(),
        'prefs/googleAppsVersion': z
          .string()
          .meta({ description: 'a number from 1 to 2' })
          .exactOptional(),
        'prefs/orgInviteRestrict': z
          .string()
          .meta({ description: 'An email address with optional expansion tokens' })
          .exactOptional(),
        'prefs/permissionLevel': z
          .string()
          .meta({ description: 'One of: private or public' })
          .exactOptional(),
        website: z
          .string()
          .meta({ description: 'A URL starting with http:// or https:// or null' })
          .exactOptional(),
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
    .input(z.object({ idOrg: z.string(), key: z.string(), token: z.string() })),
  getOrganizationsIdOrgActions: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/actions',
      tags: ['organization'],
      summary: 'getOrganizationsActionsByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idOrg: z.string(),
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
      z.object({
        idOrg: z.string(),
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
    ),
  getOrganizationsIdOrgBoardsFilter: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/boards/{filter}',
      tags: ['organization'],
      summary: 'getOrganizationsBoardsByIdOrgByFilter()',
      successDescription: 'Success',
    })
    .input(z.object({ idOrg: z.string(), filter: z.string(), key: z.string(), token: z.string() })),
  getOrganizationsIdOrgDeltas: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/deltas',
      tags: ['organization'],
      summary: 'getOrganizationsDeltasByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idOrg: z.string(),
        tags: z.string(),
        ixLastUpdate: z.string(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idOrg: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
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
      z.object({
        idOrg: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({
            description: 'A string with a length of at least 1.  Cannot begin or end with a space.',
          })
          .exactOptional(),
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
      z.object({
        idOrg: z.string(),
        key: z.string(),
        token: z.string(),
        file: z.string().meta({ description: 'A file' }).exactOptional(),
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
    .input(z.object({ idOrg: z.string(), key: z.string(), token: z.string() })),
  getOrganizationsIdOrgMembers: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/members',
      tags: ['organization'],
      summary: 'getOrganizationsMembersByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idOrg: z.string(),
        filter: z.string().default('all').exactOptional(),
        fields: z.string().default('fullName and username').exactOptional(),
        activity: z.string().exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idOrg: z.string(),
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
    ),
  getOrganizationsIdOrgMembersFilter: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/members/{filter}',
      tags: ['organization'],
      summary: 'getOrganizationsMembersByIdOrgByFilter()',
      successDescription: 'Success',
    })
    .input(z.object({ idOrg: z.string(), filter: z.string(), key: z.string(), token: z.string() })),
  putOrganizationsIdOrgMembersIdMember: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/members/{idMember}',
      tags: ['organization'],
      summary: 'updateOrganizationsMembersByIdOrgByIdMember()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idOrg: z.string(),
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
      z.object({ idOrg: z.string(), idMember: z.string(), key: z.string(), token: z.string() }),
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
      z.object({ idOrg: z.string(), idMember: z.string(), key: z.string(), token: z.string() }),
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
      z.object({
        idOrg: z.string(),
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
      z.object({
        idOrg: z.string(),
        idMember: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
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
      z.object({
        idOrg: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
        token: z.string(),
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
    .input(z.object({ idOrg: z.string(), field: z.string(), key: z.string(), token: z.string() })),
  getOrganizationsIdOrgMemberships: oc
    .route({
      method: 'GET',
      path: '/organizations/{idOrg}/memberships',
      tags: ['organization'],
      summary: 'getOrganizationsMembershipsByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idOrg: z.string(),
        filter: z.string().default('all').exactOptional(),
        member: z.string().exactOptional(),
        member_fields: z.string().default('fullName and username').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idOrg: z.string(),
        idMembership: z.string(),
        member: z.string().exactOptional(),
        member_fields: z.string().default('fullName and username').exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        idOrg: z.string(),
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
      z.object({
        idOrg: z.string(),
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
      z.object({
        idOrg: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'The google apps domain to link this org to.' })
          .exactOptional(),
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
    .input(z.object({ idOrg: z.string(), key: z.string(), token: z.string() })),
  putOrganizationsIdOrgPrefsBoardVisibilityRestrictOrg: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/prefs/boardVisibilityRestrict/org',
      tags: ['organization'],
      summary: 'updateOrganizationsPrefsBoardVisibilityRestrictOrgByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idOrg: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'One of: admin, none or org' }).exactOptional(),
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
      z.object({
        idOrg: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'One of: admin, none or org' }).exactOptional(),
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
      z.object({
        idOrg: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'One of: admin, none or org' }).exactOptional(),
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
      z.object({
        idOrg: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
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
      z.object({
        idOrg: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'a number from 1 to 2' }).exactOptional(),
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
      z.object({
        idOrg: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'An email address with optional expansion tokens' })
          .exactOptional(),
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
    .input(z.object({ idOrg: z.string(), value: z.string(), key: z.string(), token: z.string() })),
  putOrganizationsIdOrgPrefsPermissionLevel: oc
    .route({
      method: 'PUT',
      path: '/organizations/{idOrg}/prefs/permissionLevel',
      tags: ['organization'],
      summary: 'updateOrganizationsPrefsPermissionLevelByIdOrg()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idOrg: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'One of: private or public' }).exactOptional(),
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
      z.object({
        idOrg: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'A URL starting with http:// or https:// or null' })
          .exactOptional(),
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
    .input(z.object({ idOrg: z.string(), field: z.string(), key: z.string(), token: z.string() })),
  getSearch: oc
    .route({
      method: 'GET',
      path: '/search',
      tags: ['search'],
      summary: 'getSearch()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        query: z.string(),
        idBoards: z.string().default('mine').exactOptional(),
        idOrganizations: z.string(),
        idCards: z.string().exactOptional(),
        modelTypes: z.string().default('all').exactOptional(),
        board_fields: z.string().default('name and idOrganization').exactOptional(),
        boards_limit: z.string().default('10').exactOptional(),
        card_fields: z.string().default('all').exactOptional(),
        cards_limit: z.string().default('10').exactOptional(),
        cards_page: z.string().default('0').exactOptional(),
        card_board: z.string().exactOptional(),
        card_list: z.string().exactOptional(),
        card_members: z.string().exactOptional(),
        card_stickers: z.string().exactOptional(),
        card_attachments: z.string().exactOptional(),
        organization_fields: z.string().default('name and displayName').exactOptional(),
        organizations_limit: z.string().default('10').exactOptional(),
        member_fields: z
          .string()
          .default('avatarHash, fullName, initials, username and confirmed')
          .exactOptional(),
        members_limit: z.string().default('10').exactOptional(),
        partial: z.string().exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        query: z.string(),
        limit: z.string().default('8').exactOptional(),
        idBoard: z.string().exactOptional(),
        idOrganization: z.string().exactOptional(),
        onlyOrgMembers: z.string().exactOptional(),
        key: z.string(),
        token: z.string(),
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
      z.object({
        key: z.string(),
        token: z.string(),
        idBoard: z
          .string()
          .meta({
            description:
              'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({ description: 'One of: active, disconnected or idle' })
          .exactOptional(),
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
    .input(z.object({ key: z.string(), token: z.string() })),
  putSessionsIdSession: oc
    .route({
      method: 'PUT',
      path: '/sessions/{idSession}',
      tags: ['session'],
      summary: 'updateSessionsByIdSession()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idSession: z.string(),
        key: z.string(),
        token: z.string(),
        idBoard: z
          .string()
          .meta({
            description:
              'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({ description: 'One of: active, disconnected or idle' })
          .exactOptional(),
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
      z.object({
        idSession: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'One of: active, disconnected or idle' })
          .exactOptional(),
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
      z.object({
        token: z.string(),
        fields: z.string().default('all').exactOptional(),
        webhooks: z.string().exactOptional(),
        key: z.string(),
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
    .input(z.object({ token: z.string(), key: z.string() })),
  getTokensTokenMember: oc
    .route({
      method: 'GET',
      path: '/tokens/{token}/member',
      tags: ['token'],
      summary: 'getTokensMemberByToken()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        token: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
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
    .input(z.object({ token: z.string(), field: z.string(), key: z.string() })),
  getTokensTokenWebhooks: oc
    .route({
      method: 'GET',
      path: '/tokens/{token}/webhooks',
      tags: ['token'],
      summary: 'getTokensWebhooksByToken()',
      successDescription: 'Success',
    })
    .input(z.object({ token: z.string(), key: z.string() })),
  postTokensTokenWebhooks: oc
    .route({
      method: 'POST',
      path: '/tokens/{token}/webhooks',
      tags: ['token'],
      summary: 'addTokensWebhooksByToken()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        token: z.string(),
        key: z.string(),
        callbackURL: z
          .string()
          .meta({ description: 'A valid URL that is reachable with a HEAD request' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        idModel: z
          .string()
          .meta({ description: 'id of the model to be monitored' })
          .exactOptional(),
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
      z.object({
        token: z.string(),
        key: z.string(),
        callbackURL: z
          .string()
          .meta({ description: 'A valid URL that is reachable with a HEAD request' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        idModel: z
          .string()
          .meta({ description: 'id of the model to be monitored' })
          .exactOptional(),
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
    .input(z.object({ token: z.string(), idWebhook: z.string(), key: z.string() })),
  deleteTokensTokenWebhooksIdWebhook: oc
    .route({
      method: 'DELETE',
      path: '/tokens/{token}/webhooks/{idWebhook}',
      tags: ['token'],
      summary: 'deleteTokensWebhooksByTokenByIdWebhook()',
      successDescription: 'Success',
    })
    .input(z.object({ token: z.string(), idWebhook: z.string(), key: z.string() })),
  getTokensTokenField: oc
    .route({
      method: 'GET',
      path: '/tokens/{token}/{field}',
      tags: ['token'],
      summary: 'getTokensByTokenByField()',
      successDescription: 'Success',
    })
    .input(z.object({ token: z.string(), field: z.string(), key: z.string() })),
  getTypesId: oc
    .route({
      method: 'GET',
      path: '/types/{id}',
      tags: ['type'],
      summary: 'getTypesById()',
      successDescription: 'Success',
    })
    .input(z.object({ id: z.string(), key: z.string(), token: z.string() })),
  postWebhooks: oc
    .route({
      method: 'POST',
      path: '/webhooks',
      tags: ['webhook'],
      summary: 'addWebhooks()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        key: z.string(),
        token: z.string(),
        active: z.string().meta({ description: ' true or false' }).exactOptional(),
        callbackURL: z
          .string()
          .meta({ description: 'A valid URL that is reachable with a HEAD request' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        idModel: z
          .string()
          .meta({ description: 'id of the model that should be hooked' })
          .exactOptional(),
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
      z.object({
        key: z.string(),
        token: z.string(),
        active: z.string().meta({ description: ' true or false' }).exactOptional(),
        callbackURL: z
          .string()
          .meta({ description: 'A valid URL that is reachable with a HEAD request' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        idModel: z
          .string()
          .meta({ description: 'id of the model that should be hooked' })
          .exactOptional(),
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
    .input(z.object({ idWebhook: z.string(), key: z.string(), token: z.string() })),
  putWebhooksIdWebhook: oc
    .route({
      method: 'PUT',
      path: '/webhooks/{idWebhook}',
      tags: ['webhook'],
      summary: 'updateWebhooksByIdWebhook()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idWebhook: z.string(),
        key: z.string(),
        token: z.string(),
        active: z.string().meta({ description: ' true or false' }).exactOptional(),
        callbackURL: z
          .string()
          .meta({ description: 'A valid URL that is reachable with a HEAD request' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        idModel: z
          .string()
          .meta({ description: 'id of the model that should be hooked' })
          .exactOptional(),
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
    .input(z.object({ idWebhook: z.string(), key: z.string(), token: z.string() })),
  putWebhooksIdWebhookActive: oc
    .route({
      method: 'PUT',
      path: '/webhooks/{idWebhook}/active',
      tags: ['webhook'],
      summary: 'updateWebhooksActiveByIdWebhook()',
      successDescription: 'Success',
    })
    .input(
      z.object({
        idWebhook: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: ' true or false' }).exactOptional(),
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
      z.object({
        idWebhook: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'A valid URL that is reachable with a HEAD request' })
          .exactOptional(),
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
      z.object({
        idWebhook: z.string(),
        key: z.string(),
        token: z.string(),
        value: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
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
      z.object({
        idWebhook: z.string(),
        key: z.string(),
        token: z.string(),
        value: z.string().meta({ description: 'id of the model to be monitored' }).exactOptional(),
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
      z.object({ idWebhook: z.string(), field: z.string(), key: z.string(), token: z.string() }),
    ),
}
