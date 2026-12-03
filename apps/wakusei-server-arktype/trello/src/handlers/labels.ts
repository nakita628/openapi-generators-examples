import { os } from '@orpc/server'
import { type } from 'arktype'
import { ColorSchema, TrelloIDSchema } from '../components'

export const getLabelsId = os
  .route({
    method: 'GET',
    path: '/labels/{id}',
    summary: 'Get a Label',
    description: 'Get information about a single Label.',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'fields?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLabelsId = os
  .route({
    method: 'PUT',
    path: '/labels/{id}',
    summary: 'Update a Label',
    description: 'Update a label by ID.',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema, 'name?': type('string'), 'color?': ColorSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLabelsId = os
  .route({
    method: 'DELETE',
    path: '/labels/{id}',
    summary: 'Delete a Label',
    description: 'Delete a label by ID.',
    successDescription: 'Success',
  })
  .input(type({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLabelsIdField = os
  .route({
    method: 'PUT',
    path: '/labels/{id}/{field}',
    summary: 'Update a field on a label',
    description: 'Update a field on a label.',
    successDescription: 'Success',
  })
  .input(type({ id: type('string'), field: type("'color' | 'name'"), value: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLabels = os
  .route({
    method: 'POST',
    path: '/labels',
    summary: 'Create a Label',
    description: 'Create a new Label on a Board.',
    successDescription: 'Success',
  })
  .input(type({ name: type('string'), color: ColorSchema, idBoard: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
