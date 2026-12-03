import { os } from '@orpc/server'
import * as v from 'valibot'

export const postChecklists = os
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
        v.pipe(v.string(), v.description('id of the board that the checklist should be added to')),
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
      name: v.optional(v.pipe(v.string(), v.description('a string with a length from 0 to 16384'))),
      pos: v.optional(
        v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecklistsIdChecklist = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChecklistsIdChecklist = os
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
        v.pipe(v.string(), v.description('id of the board that the checklist should be added to')),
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
      name: v.optional(v.pipe(v.string(), v.description('a string with a length from 0 to 16384'))),
      pos: v.optional(
        v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChecklistsIdChecklist = os
  .route({
    method: 'DELETE',
    path: '/checklists/{idChecklist}',
    tags: ['checklist'],
    summary: 'deleteChecklistsByIdChecklist()',
    successDescription: 'Success',
  })
  .input(v.object({ idChecklist: v.string(), key: v.string(), token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecklistsIdChecklistBoard = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecklistsIdChecklistBoardField = os
  .route({
    method: 'GET',
    path: '/checklists/{idChecklist}/board/{field}',
    tags: ['checklist'],
    summary: 'getChecklistsBoardByIdChecklistByField()',
    successDescription: 'Success',
  })
  .input(
    v.object({ idChecklist: v.string(), field: v.string(), key: v.string(), token: v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecklistsIdChecklistCards = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecklistsIdChecklistCardsFilter = os
  .route({
    method: 'GET',
    path: '/checklists/{idChecklist}/cards/{filter}',
    tags: ['checklist'],
    summary: 'getChecklistsCardsByIdChecklistByFilter()',
    successDescription: 'Success',
  })
  .input(
    v.object({ idChecklist: v.string(), filter: v.string(), key: v.string(), token: v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecklistsIdChecklistCheckItems = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChecklistsIdChecklistCheckItems = os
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
      name: v.optional(v.pipe(v.string(), v.description('a string with a length from 1 to 16384'))),
      pos: v.optional(
        v.pipe(v.string(), v.description('A position. top , bottom , or a positive number.')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecklistsIdChecklistCheckItemsIdCheckItem = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChecklistsIdChecklistCheckItemsIdCheckItem = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChecklistsIdChecklistIdCard = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChecklistsIdChecklistName = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChecklistsIdChecklistPos = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecklistsIdChecklistField = os
  .route({
    method: 'GET',
    path: '/checklists/{idChecklist}/{field}',
    tags: ['checklist'],
    summary: 'getChecklistsByIdChecklistByField()',
    successDescription: 'Success',
  })
  .input(
    v.object({ idChecklist: v.string(), field: v.string(), key: v.string(), token: v.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
