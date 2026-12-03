import { os } from '@orpc/server'
import * as v from 'valibot'
import { LabelCreateRequestSchema, LabelResponseSchema, LabelsResponseSchema } from '../components'

export const getLabels = os
  .route({
    method: 'GET',
    path: '/labels',
    tags: ['Labels'],
    summary: 'List all labels',
    successDescription: 'Success. The response body contains a list of labels.',
  })
  .input(v.object({ orgID: v.optional(v.string()) }))
  .output(LabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLabels = os
  .route({
    method: 'POST',
    path: '/labels',
    tags: ['Labels'],
    summary: 'Create a label',
    successStatus: 201,
    successDescription: 'Success. The label was created.',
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
    successDescription: 'Success. The response body contains the label.',
  })
  .input(v.object({ labelID: v.string() }))
  .output(LabelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLabelsLabelID = os
  .route({
    method: 'DELETE',
    path: '/labels/{labelID}',
    tags: ['Labels'],
    summary: 'Delete a label',
    successStatus: 204,
    successDescription: 'Success. The delete was accepted.',
  })
  .input(v.object({ labelID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLabelsLabelID = os
  .route({
    method: 'PATCH',
    path: '/labels/{labelID}',
    tags: ['Labels'],
    summary: 'Update a label',
    successDescription: 'Success. The response body contains the updated label.',
  })
  .input(
    v.object({
      labelID: v.string(),
      name: v.optional(v.string()),
      properties: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.description(
                'Key-value pairs associated with this label.\n\nTo remove a property, send an update with an empty value (`""`) for the key.\n',
              ),
            ),
          ),
          v.metadata({ examples: [{ color: 'ffb3b3', description: 'this is a description' }] }),
        ),
      ),
    }),
  )
  .output(LabelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
