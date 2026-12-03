import { os } from '@orpc/server'
import * as v from 'valibot'

export const postLists = os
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
      name: v.optional(v.pipe(v.string(), v.description('a string with a length from 1 to 16384'))),
      pos: v.optional(
        v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
      ),
      subscribed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
      name: v.optional(v.pipe(v.string(), v.description('a string with a length from 1 to 16384'))),
      pos: v.optional(
        v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
      ),
      subscribed: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
  .input(v.object({ idList: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idList: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
  .input(v.object({ idList: v.string(), field: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idList: v.string(),
      key: v.string(),
      token: v.string(),
      desc: v.optional(v.pipe(v.string(), v.description('a string with a length from 0 to 16384'))),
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
      name: v.optional(v.pipe(v.string(), v.description('a string with a length from 1 to 16384'))),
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
  .input(v.object({ idList: v.string(), filter: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idList: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
    v.object({
      idList: v.string(),
      key: v.string(),
      token: v.string(),
      pos: v.optional(v.pipe(v.string(), v.description('position of the list on the new board'))),
      value: v.optional(
        v.pipe(v.string(), v.description('id of the board the list should be moved to')),
      ),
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
    v.object({
      idList: v.string(),
      key: v.string(),
      token: v.string(),
      idBoard: v.optional(
        v.pipe(v.string(), v.description('id of the board that the cards should be moved to')),
      ),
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
    v.object({
      idList: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 1 to 16384')),
      ),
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
    v.object({
      idList: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
      ),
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
    v.object({
      idList: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description(' true or false'))),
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
  .input(v.object({ idList: v.string(), field: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
