import { os } from '@orpc/server'
import * as z from 'zod'
import { LabelCreateRequestSchema, LabelResponseSchema, LabelsResponseSchema } from '../components'

export const getLabels = os
  .route({
    method: 'GET',
    path: '/labels',
    tags: ['Labels'],
    summary: 'List all labels',
    successDescription: 'A list of labels',
  })
  .input(z.object({ orgID: z.string().exactOptional() }))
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
  .input(z.object({ labelID: z.string() }))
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
  .input(z.object({ labelID: z.string() }))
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
    z.object({
      labelID: z.string(),
      name: z.string().exactOptional(),
      properties: z
        .record(z.string(), z.string())
        .meta({
          description:
            'Key/Value pairs associated with this label. Keys can be removed by sending an update with an empty value.',
          examples: [{ color: 'ffb3b3', description: 'this is a description' }],
        })
        .exactOptional(),
    }),
  )
  .output(LabelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
