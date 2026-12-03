import { os } from '@orpc/server'
import { type } from 'arktype'

export const postChecklists = os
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
      'idBoard?': type('string').describe('id of the board that the checklist should be added to'),
      'idCard?': type('string').describe('id of the card that the checklist should be added to'),
      'idChecklistSource?': type('string').describe(
        'The id of the source checklist to copy into a new checklist.',
      ),
      'name?': type('string').describe('a string with a length from 0 to 16384'),
      'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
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
    type({
      idChecklist: type('string'),
      key: type('string'),
      token: type('string'),
      'idBoard?': type('string').describe('id of the board that the checklist should be added to'),
      'idCard?': type('string').describe('id of the card that the checklist should be added to'),
      'idChecklistSource?': type('string').describe(
        'The id of the source checklist to copy into a new checklist.',
      ),
      'name?': type('string').describe('a string with a length from 0 to 16384'),
      'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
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
  .input(type({ idChecklist: type('string'), key: type('string'), token: type('string') }))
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
    type({
      idChecklist: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idChecklist: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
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
    type({
      idChecklist: type('string'),
      filter: type('string'),
      key: type('string'),
      token: type('string'),
    }),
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
    type({
      idChecklist: type('string'),
      'filter?': type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idChecklist: type('string'),
      key: type('string'),
      token: type('string'),
      'checked?': type('string').describe(' true or false'),
      'name?': type('string').describe('a string with a length from 1 to 16384'),
      'pos?': type('string').describe('A position. top , bottom , or a positive number.'),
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
    type({
      idChecklist: type('string'),
      idCheckItem: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idChecklist: type('string'),
      idCheckItem: type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idChecklist: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('The id of the card that the checklist is on'),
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
    type({
      idChecklist: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('a string with a length from 1 to 16384'),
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
    type({
      idChecklist: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('A position. top , bottom , or a positive number.'),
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
    type({
      idChecklist: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
