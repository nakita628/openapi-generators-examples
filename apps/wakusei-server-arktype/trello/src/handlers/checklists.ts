import { os } from '@orpc/server'
import { type } from 'arktype'
import { PosStringOrNumberSchema, TrelloIDSchema } from '../components'

export const postChecklists = os
  .route({
    method: 'POST',
    path: '/checklists',
    summary: 'Create a Checklist',
    successDescription: 'Success',
  })
  .input(
    type({
      idCard: TrelloIDSchema,
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      'pos?': PosStringOrNumberSchema,
      'idChecklistSource?': TrelloIDSchema,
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
    type({
      id: TrelloIDSchema,
      'cards?': type("'all' | 'closed' | 'none' | 'open' | 'visible'"),
      'checkItems?': type("'all' | 'none'"),
      'checkItem_fields?': type(
        "'all' | 'name' | 'nameData' | 'pos' | 'state' | 'type' | 'due' | 'dueReminder' | 'idMember'",
      ),
      'fields?': type('string'),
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
  .input(type({ id: TrelloIDSchema, 'name?': type('string'), 'pos?': PosStringOrNumberSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChecklistsId = os
  .route({
    method: 'DELETE',
    path: '/checklists/{id}',
    summary: 'Delete a Checklist',
    description: 'Delete a checklist',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecklistsIdField = os
  .route({
    method: 'GET',
    path: '/checklists/{id}/{field}',
    summary: 'Get field on a Checklist',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, field: type("'name' | 'pos'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChecklistsIdField = os
  .route({
    method: 'PUT',
    path: '/checklists/{id}/{field}',
    summary: 'Update field on a Checklist',
    successDescription: 'Success',
  })
  .input(
    type({
      id: TrelloIDSchema,
      field: type("'name' | 'pos'"),
      value: type(PosStringOrNumberSchema).or(TrelloIDSchema),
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
  .input(type({ id: TrelloIDSchema, 'fields?': type("'all' | 'name'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecklistsIdCards = os
  .route({
    method: 'GET',
    path: '/checklists/{id}/cards',
    summary: 'Get the Card a Checklist is on',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecklistsIdCheckItems = os
  .route({
    method: 'GET',
    path: '/checklists/{id}/checkItems',
    summary: 'Get Checkitems on a Checklist',
    successDescription: 'Success',
  })
  .input(
    type({
      id: TrelloIDSchema,
      'filter?': type("'all' | 'none'"),
      'fields?': type(
        "'all' | 'name' | 'nameData' | 'pos' | 'state' | 'type' | 'due' | 'dueReminder' | 'idMember'",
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
    type({
      id: TrelloIDSchema,
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      'pos?': PosStringOrNumberSchema,
      'checked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'due?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'dueReminder?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'idMember?': TrelloIDSchema,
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
    type({
      id: TrelloIDSchema,
      idCheckItem: TrelloIDSchema,
      'fields?': type(
        "'all' | 'name' | 'nameData' | 'pos' | 'state' | 'type' | 'due' | 'dueReminder' | 'idMember'",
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
  .input(type({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
