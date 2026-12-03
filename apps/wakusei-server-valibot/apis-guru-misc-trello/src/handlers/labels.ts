import { os } from '@orpc/server'
import * as v from 'valibot'

export const postLabels = os
  .route({
    method: 'POST',
    path: '/labels',
    tags: ['label'],
    summary: 'addLabels()',
    successDescription: 'Success',
  })
  .input(
    v.object({
      key: v.string(),
      token: v.string(),
      color: v.optional(v.pipe(v.string(), v.description('A valid label color or null'))),
      idBoard: v.optional(v.pipe(v.string(), v.description('An id'))),
      name: v.optional(v.pipe(v.string(), v.description('a string with a length from 0 to 16384'))),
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
    v.object({
      idLabel: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
    v.object({
      idLabel: v.string(),
      key: v.string(),
      token: v.string(),
      color: v.optional(v.pipe(v.string(), v.description('A valid label color or null'))),
      idBoard: v.optional(v.pipe(v.string(), v.description('An id'))),
      name: v.optional(v.pipe(v.string(), v.description('a string with a length from 0 to 16384'))),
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
  .input(v.object({ idLabel: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idLabel: v.string(),
      fields: v.optional(v.optional(v.string(), 'all')),
      key: v.string(),
      token: v.string(),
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
  .input(v.object({ idLabel: v.string(), field: v.string(), key: v.string(), token: v.string() }))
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
    v.object({
      idLabel: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(v.pipe(v.string(), v.description('A valid label color or null'))),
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
    v.object({
      idLabel: v.string(),
      key: v.string(),
      token: v.string(),
      value: v.optional(
        v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
