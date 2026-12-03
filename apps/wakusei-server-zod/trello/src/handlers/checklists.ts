import { os } from '@orpc/server'
import * as z from 'zod'
import { PosStringOrNumberSchema, TrelloIDSchema } from '../components'

export const postChecklists = os
  .route({
    method: 'POST',
    path: '/checklists',
    summary: 'Create a Checklist',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idCard: TrelloIDSchema,
      name: z.string().min(1).max(16384).exactOptional(),
      pos: PosStringOrNumberSchema.exactOptional(),
      idChecklistSource: TrelloIDSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecklistsId = os
  .route({
    method: 'GET',
    path: '/checklists/{id}',
    summary: 'Get a Checklist',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      cards: z.enum(['all', 'closed', 'none', 'open', 'visible']).default('none').exactOptional(),
      checkItems: z.enum(['all', 'none']).default('all').exactOptional(),
      checkItem_fields: z
        .enum(['all', 'name', 'nameData', 'pos', 'state', 'type', 'due', 'dueReminder', 'idMember'])
        .exactOptional(),
      fields: z.string().default('all').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChecklistsId = os
  .route({
    method: 'PUT',
    path: '/checklists/{id}',
    summary: 'Update a Checklist',
    description: 'Update an existing checklist.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      name: z.string().exactOptional(),
      pos: PosStringOrNumberSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChecklistsId = os
  .route({
    method: 'DELETE',
    path: '/checklists/{id}',
    summary: 'Delete a Checklist',
    description: 'Delete a checklist',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecklistsIdField = os
  .route({
    method: 'GET',
    path: '/checklists/{id}/{field}',
    summary: 'Get field on a Checklist',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, field: z.enum(['name', 'pos']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChecklistsIdField = os
  .route({
    method: 'PUT',
    path: '/checklists/{id}/{field}',
    summary: 'Update field on a Checklist',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      field: z.enum(['name', 'pos']),
      value: z.union([PosStringOrNumberSchema, TrelloIDSchema]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecklistsIdBoard = os
  .route({
    method: 'GET',
    path: '/checklists/{id}/board',
    summary: 'Get the Board the Checklist is on',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      fields: z.enum(['all', 'name']).default('all').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecklistsIdCards = os
  .route({
    method: 'GET',
    path: '/checklists/{id}/cards',
    summary: 'Get the Card a Checklist is on',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecklistsIdCheckItems = os
  .route({
    method: 'GET',
    path: '/checklists/{id}/checkItems',
    summary: 'Get Checkitems on a Checklist',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      filter: z.enum(['all', 'none']).default('all').exactOptional(),
      fields: z
        .enum(['all', 'name', 'nameData', 'pos', 'state', 'type', 'due', 'dueReminder', 'idMember'])
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChecklistsIdCheckItems = os
  .route({
    method: 'POST',
    path: '/checklists/{id}/checkItems',
    summary: 'Create Checkitem on Checklist',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      name: z.string().min(1).max(16384),
      pos: PosStringOrNumberSchema.default('bottom').exactOptional(),
      checked: z.stringbool().default(false).exactOptional(),
      due: z.iso.date().exactOptional(),
      dueReminder: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .nullable(),
        )
        .exactOptional(),
      idMember: TrelloIDSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecklistsIdCheckItemsIdCheckItem = os
  .route({
    method: 'GET',
    path: '/checklists/{id}/checkItems/{idCheckItem}',
    summary: 'Get a Checkitem on a Checklist',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      idCheckItem: TrelloIDSchema,
      fields: z
        .enum(['all', 'name', 'nameData', 'pos', 'state', 'type', 'due', 'dueReminder', 'idMember'])
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChecklistsIdCheckItemsIdCheckItem = os
  .route({
    method: 'DELETE',
    path: '/checklists/{id}/checkItems/{idCheckItem}',
    summary: 'Delete Checkitem from Checklist',
    description: 'Remove an item from a checklist',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
