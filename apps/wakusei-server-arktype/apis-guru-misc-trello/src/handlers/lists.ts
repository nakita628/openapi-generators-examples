import { os } from '@orpc/server'
import { type } from 'arktype'

export const postLists = os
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
  .input(type({ idList: type('string'), key: type('string'), token: type('string') }))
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
    type({
      idList: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
  .input(
    type({
      idList: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
  .input(
    type({
      idList: type('string'),
      filter: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idList: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(' true or false'),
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
    type({
      idList: type('string'),
      key: type('string'),
      token: type('string'),
      'pos?': type('string').describe('position of the list on the new board'),
      'value?': type('string').describe('id of the board the list should be moved to'),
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
    type({
      idList: type('string'),
      key: type('string'),
      token: type('string'),
      'idBoard?': type('string').describe('id of the board that the cards should be moved to'),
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
    type({
      idList: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('a string with a length from 1 to 16384'),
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
    type({
      idList: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('A position. top , bottom , or a positive number.'),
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
    type({
      idList: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe(' true or false'),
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
  .input(
    type({
      idList: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
