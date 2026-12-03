import { os } from '@orpc/server'
import { type } from 'arktype'

export const postLabels = os
  .route({
    method: 'POST',
    path: '/labels',
    tags: ['label'],
    summary: 'addLabels()',
    successDescription: 'Success',
  })
  .input(
    type({
      key: type('string'),
      token: type('string'),
      'color?': type('string').describe('A valid label color or null'),
      'idBoard?': type('string').describe('An id'),
      'name?': type('string').describe('a string with a length from 0 to 16384'),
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
    type({
      idLabel: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
    type({
      idLabel: type('string'),
      key: type('string'),
      token: type('string'),
      'color?': type('string').describe('A valid label color or null'),
      'idBoard?': type('string').describe('An id'),
      'name?': type('string').describe('a string with a length from 0 to 16384'),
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
  .input(type({ idLabel: type('string'), key: type('string'), token: type('string') }))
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
    type({
      idLabel: type('string'),
      'fields?': type('string'),
      key: type('string'),
      token: type('string'),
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
  .input(
    type({
      idLabel: type('string'),
      field: type('string'),
      key: type('string'),
      token: type('string'),
    }),
  )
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
    type({
      idLabel: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('A valid label color or null'),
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
    type({
      idLabel: type('string'),
      key: type('string'),
      token: type('string'),
      'value?': type('string').describe('a string with a length from 0 to 16384'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
