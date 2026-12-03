import { os } from '@orpc/server'
import { type } from 'arktype'
import { LabelCreateRequestSchema, LabelResponseSchema, LabelsResponseSchema } from '../components'

export const getLabels = os
  .route({
    method: 'GET',
    path: '/labels',
    tags: ['Labels'],
    summary: 'List all labels',
    successDescription: 'A list of labels',
  })
  .input(type({ 'orgID?': type('string') }))
  .output(LabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLabels = os
  .route({
    method: 'POST',
    path: '/labels',
    tags: ['Labels'],
    summary: 'Create a label',
    successStatus: 201,
    successDescription: 'Added label',
  })
  .input(LabelCreateRequestSchema)
  .output(LabelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLabelsLabelID = os
  .route({
    method: 'GET',
    path: '/labels/{labelID}',
    tags: ['Labels'],
    summary: 'Retrieve a label',
    successDescription: 'A label',
  })
  .input(type({ labelID: type('string') }))
  .output(LabelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLabelsLabelID = os
  .route({
    method: 'DELETE',
    path: '/labels/{labelID}',
    tags: ['Labels'],
    summary: 'Delete a label',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(type({ labelID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLabelsLabelID = os
  .route({
    method: 'PATCH',
    path: '/labels/{labelID}',
    tags: ['Labels'],
    summary: 'Update a label',
    successDescription: 'Updated label',
  })
  .input(
    type({
      labelID: type('string'),
      'name?': type('string'),
      'properties?': type({ '[string]': 'string' }).describe(
        'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
      ),
    }),
  )
  .output(LabelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
