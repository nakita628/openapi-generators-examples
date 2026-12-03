import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CheckSchema,
  ChecksSchema,
  FluxResponseSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  PostCheckSchema,
} from '../components'

export const getChecks = os
  .route({
    method: 'GET',
    path: '/checks',
    tags: ['Checks'],
    summary: 'List all checks',
    successDescription: 'A list of checks',
  })
  .input(
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      orgID: type('string'),
    }),
  )
  .output(ChecksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChecks = os
  .route({
    method: 'POST',
    path: '/checks',
    tags: ['Checks'],
    summary: 'Add new check',
    successStatus: 201,
    successDescription: 'Check created',
  })
  .input(PostCheckSchema)
  .output(CheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecksCheckID = os
  .route({
    method: 'GET',
    path: '/checks/{checkID}',
    tags: ['Checks'],
    summary: 'Retrieve a check',
    successDescription: 'The check requested',
  })
  .input(type({ checkID: type('string') }))
  .output(CheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putChecksCheckID = os
  .route({
    method: 'PUT',
    path: '/checks/{checkID}',
    tags: ['Checks'],
    summary: 'Update a check',
    successDescription: 'An updated check',
  })
  .input(type({ checkID: type('string') }))
  .output(CheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChecksCheckID = os
  .route({
    method: 'DELETE',
    path: '/checks/{checkID}',
    tags: ['Checks'],
    summary: 'Delete a check',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(type({ checkID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChecksCheckID = os
  .route({
    method: 'PATCH',
    path: '/checks/{checkID}',
    tags: ['Checks'],
    summary: 'Update a check',
    successDescription: 'An updated check',
  })
  .input(
    type({
      checkID: type('string'),
      'description?': type('string'),
      'name?': type('string'),
      'status?': type("'active' | 'inactive'"),
    }),
  )
  .output(CheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecksCheckIDLabels = os
  .route({
    method: 'GET',
    path: '/checks/{checkID}/labels',
    tags: ['Checks'],
    summary: 'List all labels for a check',
    successDescription: 'A list of all labels for a check',
  })
  .input(type({ checkID: type('string') }))
  .output(LabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChecksCheckIDLabels = os
  .route({
    method: 'POST',
    path: '/checks/{checkID}/labels',
    tags: ['Checks'],
    summary: 'Add a label to a check',
    successStatus: 201,
    successDescription: 'The label was added to the check',
  })
  .input(type({ checkID: type('string'), 'labelID?': type('string') }))
  .output(LabelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChecksCheckIDLabelsLabelID = os
  .route({
    method: 'DELETE',
    path: '/checks/{checkID}/labels/{labelID}',
    tags: ['Checks'],
    summary: 'Delete label from a check',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(type({ checkID: type('string'), labelID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecksCheckIDQuery = os
  .route({
    method: 'GET',
    path: '/checks/{checkID}/query',
    tags: ['Checks'],
    summary: 'Retrieve a check query',
    successDescription: 'The check query requested',
  })
  .input(type({ checkID: type('string') }))
  .output(FluxResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
