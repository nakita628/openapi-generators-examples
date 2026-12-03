import { os } from '@orpc/server'
import * as v from 'valibot'
import { PosStringOrNumberSchema, TrelloIDSchema } from '../components'

export const postChecklists = os
  .route({
    method: 'POST',
    path: '/checklists',
    summary: 'Create a Checklist',
    successDescription: 'Success',
  })
  .input(
    v.object({
      idCard: TrelloIDSchema,
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384))),
      pos: v.optional(PosStringOrNumberSchema),
      idChecklistSource: v.optional(TrelloIDSchema),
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
    v.object({
      id: TrelloIDSchema,
      cards: v.optional(
        v.optional(v.picklist(['all', 'closed', 'none', 'open', 'visible']), 'none'),
      ),
      checkItems: v.optional(v.optional(v.picklist(['all', 'none']), 'all')),
      checkItem_fields: v.optional(
        v.picklist([
          'all',
          'name',
          'nameData',
          'pos',
          'state',
          'type',
          'due',
          'dueReminder',
          'idMember',
        ]),
      ),
      fields: v.optional(v.optional(v.string(), 'all')),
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
    v.object({
      id: TrelloIDSchema,
      name: v.optional(v.string()),
      pos: v.optional(PosStringOrNumberSchema),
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
  .input(v.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecklistsIdField = os
  .route({
    method: 'GET',
    path: '/checklists/{id}/{field}',
    summary: 'Get field on a Checklist',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, field: v.picklist(['name', 'pos']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChecklistsIdField = os
  .route({
    method: 'PUT',
    path: '/checklists/{id}/{field}',
    summary: 'Update field on a Checklist',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: TrelloIDSchema,
      field: v.picklist(['name', 'pos']),
      value: v.union([PosStringOrNumberSchema, TrelloIDSchema]),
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
    v.object({
      id: TrelloIDSchema,
      fields: v.optional(v.optional(v.picklist(['all', 'name']), 'all')),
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
  .input(v.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecklistsIdCheckItems = os
  .route({
    method: 'GET',
    path: '/checklists/{id}/checkItems',
    summary: 'Get Checkitems on a Checklist',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: TrelloIDSchema,
      filter: v.optional(v.optional(v.picklist(['all', 'none']), 'all')),
      fields: v.optional(
        v.picklist([
          'all',
          'name',
          'nameData',
          'pos',
          'state',
          'type',
          'due',
          'dueReminder',
          'idMember',
        ]),
      ),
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
    v.object({
      id: TrelloIDSchema,
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384)),
      pos: v.optional(v.optional(PosStringOrNumberSchema, 'bottom')),
      checked: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      due: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      dueReminder: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
          ),
        ),
      ),
      idMember: v.optional(TrelloIDSchema),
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
    v.object({
      id: TrelloIDSchema,
      idCheckItem: TrelloIDSchema,
      fields: v.optional(
        v.picklist([
          'all',
          'name',
          'nameData',
          'pos',
          'state',
          'type',
          'due',
          'dueReminder',
          'idMember',
        ]),
      ),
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
  .input(v.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
