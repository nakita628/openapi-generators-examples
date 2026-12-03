import { os } from '@orpc/server'
import * as z from 'zod'

export const postChecklists = os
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
  .input(z.object({ idChecklist: z.string(), key: z.string(), token: z.string() }))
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
    z.object({
      idChecklist: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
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
    z.object({ idChecklist: z.string(), field: z.string(), key: z.string(), token: z.string() }),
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
    z.object({ idChecklist: z.string(), filter: z.string(), key: z.string(), token: z.string() }),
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
    z.object({
      idChecklist: z.string(),
      filter: z.string().default('all').exactOptional(),
      fields: z.string().default('name, nameData, pos and state').exactOptional(),
      key: z.string(),
      token: z.string(),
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
    z.object({
      idChecklist: z.string(),
      idCheckItem: z.string(),
      fields: z.string().default('name, nameData, pos and state').exactOptional(),
      key: z.string(),
      token: z.string(),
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
    z.object({
      idChecklist: z.string(),
      idCheckItem: z.string(),
      key: z.string(),
      token: z.string(),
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
    z.object({
      idChecklist: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'The id of the card that the checklist is on' })
        .exactOptional(),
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
    z.object({
      idChecklist: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'a string with a length from 1 to 16384' })
        .exactOptional(),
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
    z.object({
      idChecklist: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'A position. top , bottom , or a positive number.' })
        .exactOptional(),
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
    z.object({ idChecklist: z.string(), field: z.string(), key: z.string(), token: z.string() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
