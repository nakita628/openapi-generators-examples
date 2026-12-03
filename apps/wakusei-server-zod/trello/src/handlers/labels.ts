import { os } from '@orpc/server'
import * as z from 'zod'
import { ColorSchema, TrelloIDSchema } from '../components'

export const getLabelsId = os
  .route({
    method: 'GET',
    path: '/labels/{id}',
    summary: 'Get a Label',
    description: 'Get information about a single Label.',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema, fields: z.string().default('all').exactOptional() }))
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
    z.object({
      id: TrelloIDSchema,
      name: z.string().exactOptional(),
      color: ColorSchema.exactOptional(),
    }),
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
  .input(z.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLabelsIdField = os
  .route({
    method: 'PUT',
    path: '/labels/{id}/{field}',
    summary: 'Update a field on a label',
    description: 'Update a field on a label.',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string(), field: z.enum(['color', 'name']), value: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLabels = os
  .route({
    method: 'POST',
    path: '/labels',
    summary: 'Create a Label',
    description: 'Create a new Label on a Board.',
    successDescription: 'Success',
  })
  .input(z.object({ name: z.string(), color: ColorSchema, idBoard: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
