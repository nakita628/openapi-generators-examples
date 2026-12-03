import { os } from '@orpc/server'
import * as z from 'zod'

export const postLabels = os
  .route({
    method: 'POST',
    path: '/labels',
    tags: ['label'],
    summary: 'addLabels()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      key: z.string(),
      token: z.string(),
      color: z.string().meta({ description: 'A valid label color or null' }).exactOptional(),
      idBoard: z.string().meta({ description: 'An id' }).exactOptional(),
      name: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLabelsIdLabel = os
  .route({
    method: 'GET',
    path: '/labels/{idLabel}',
    tags: ['label'],
    summary: 'getLabelsByIdLabel()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idLabel: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLabelsIdLabel = os
  .route({
    method: 'PUT',
    path: '/labels/{idLabel}',
    tags: ['label'],
    summary: 'updateLabelsByIdLabel()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idLabel: z.string(),
      key: z.string(),
      token: z.string(),
      color: z.string().meta({ description: 'A valid label color or null' }).exactOptional(),
      idBoard: z.string().meta({ description: 'An id' }).exactOptional(),
      name: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLabelsIdLabel = os
  .route({
    method: 'DELETE',
    path: '/labels/{idLabel}',
    tags: ['label'],
    summary: 'deleteLabelsByIdLabel()',
    successDescription: 'Success',
  })
  .input(z.object({ idLabel: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLabelsIdLabelBoard = os
  .route({
    method: 'GET',
    path: '/labels/{idLabel}/board',
    tags: ['label'],
    summary: 'getLabelsBoardByIdLabel()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idLabel: z.string(),
      fields: z.string().default('all').exactOptional(),
      key: z.string(),
      token: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLabelsIdLabelBoardField = os
  .route({
    method: 'GET',
    path: '/labels/{idLabel}/board/{field}',
    tags: ['label'],
    summary: 'getLabelsBoardByIdLabelByField()',
    successDescription: 'Success',
  })
  .input(z.object({ idLabel: z.string(), field: z.string(), key: z.string(), token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLabelsIdLabelColor = os
  .route({
    method: 'PUT',
    path: '/labels/{idLabel}/color',
    tags: ['label'],
    summary: 'updateLabelsColorByIdLabel()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idLabel: z.string(),
      key: z.string(),
      token: z.string(),
      value: z.string().meta({ description: 'A valid label color or null' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLabelsIdLabelName = os
  .route({
    method: 'PUT',
    path: '/labels/{idLabel}/name',
    tags: ['label'],
    summary: 'updateLabelsNameByIdLabel()',
    successDescription: 'Success',
  })
  .input(
    z.object({
      idLabel: z.string(),
      key: z.string(),
      token: z.string(),
      value: z
        .string()
        .meta({ description: 'a string with a length from 0 to 16384' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
