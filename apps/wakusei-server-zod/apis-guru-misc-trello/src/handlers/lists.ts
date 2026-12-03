import { os } from '@orpc/server'
import * as z from 'zod'

export const postLists = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsIdList = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsIdList = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsIdListActions = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListsIdListArchiveAllCards = os
  .route({
    method: 'POST',
    path: '/lists/{idList}/archiveAllCards',
    tags: ['list'],
    summary: 'addListsArchiveAllCardsByIdList()',
    successDescription: 'Success',
  })
  .input(z.object({ idList: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsIdListBoard = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsIdListBoardField = os
  .route({
    method: 'GET',
    path: '/lists/{idList}/board/{field}',
    tags: ['list'],
    summary: 'getListsBoardByIdListByField()',
    successDescription: 'Success',
  })
  .input(z.object({ idList: z.string(), field: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsIdListCards = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListsIdListCards = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsIdListCardsFilter = os
  .route({
    method: 'GET',
    path: '/lists/{idList}/cards/{filter}',
    tags: ['list'],
    summary: 'getListsCardsByIdListByFilter()',
    successDescription: 'Success',
  })
  .input(z.object({ idList: z.string(), filter: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsIdListClosed = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsIdListIdBoard = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListsIdListMoveAllCards = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsIdListName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsIdListPos = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListsIdListSubscribed = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListsIdListField = os
  .route({
    method: 'GET',
    path: '/lists/{idList}/{field}',
    tags: ['list'],
    summary: 'getListsByIdListByField()',
    successDescription: 'Success',
  })
  .input(z.object({ idList: z.string(), field: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
