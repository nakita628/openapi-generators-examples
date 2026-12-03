import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      orgID: v.string(),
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
  .input(v.object({ checkID: v.string() }))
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
  .input(v.object({ checkID: v.string() }))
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
  .input(v.object({ checkID: v.string() }))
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
    v.object({
      checkID: v.string(),
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      status: v.optional(v.picklist(['active', 'inactive'])),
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
  .input(v.object({ checkID: v.string() }))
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
  .input(
    v.object({
      checkID: v.string(),
      labelID: v.pipe(v.string(), v.description('A label ID.\nSpecifies the label to attach.\n')),
    }),
  )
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
  .input(v.object({ checkID: v.string(), labelID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecksCheckIDQuery = os
  .route({
    method: 'GET',
    path: '/checks/{checkID}/query',
    tags: ['Checks'],
    summary: 'Retrieve a check query',
    successDescription: 'The check query requested',
  })
  .input(v.object({ checkID: v.string() }))
  .output(FluxResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
