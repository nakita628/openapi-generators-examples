import { os } from '@orpc/server'
import * as v from 'valibot'
import { ColorSchema, TrelloIDSchema } from '../components'

export const getLabelsId = os
  .route({
    method: 'GET',
    path: '/labels/{id}',
    summary: 'Get a Label',
    description: 'Get information about a single Label.',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema, fields: v.optional(v.optional(v.string(), 'all')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLabelsId = os
  .route({
    method: 'PUT',
    path: '/labels/{id}',
    summary: 'Update a Label',
    description: 'Update a label by ID.',
    successDescription: 'Success',
  })
  .input(
    v.object({ id: TrelloIDSchema, name: v.optional(v.string()), color: v.optional(ColorSchema) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLabelsId = os
  .route({
    method: 'DELETE',
    path: '/labels/{id}',
    summary: 'Delete a Label',
    description: 'Delete a label by ID.',
    successDescription: 'Success',
  })
  .input(v.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLabelsIdField = os
  .route({
    method: 'PUT',
    path: '/labels/{id}/{field}',
    summary: 'Update a field on a label',
    description: 'Update a field on a label.',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string(), field: v.picklist(['color', 'name']), value: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLabels = os
  .route({
    method: 'POST',
    path: '/labels',
    summary: 'Create a Label',
    description: 'Create a new Label on a Board.',
    successDescription: 'Success',
  })
  .input(v.object({ name: v.string(), color: ColorSchema, idBoard: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
