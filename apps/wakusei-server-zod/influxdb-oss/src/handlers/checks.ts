import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
      orgID: z.string(),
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
  .input(z.object({ checkID: z.string() }))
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
  .input(z.object({ checkID: z.string() }))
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
  .input(z.object({ checkID: z.string() }))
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
    z.object({
      checkID: z.string(),
      name: z.string().exactOptional(),
      description: z.string().exactOptional(),
      status: z.enum(['active', 'inactive']).exactOptional(),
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
  .input(z.object({ checkID: z.string() }))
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
    z.object({
      checkID: z.string(),
      labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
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
  .input(z.object({ checkID: z.string(), labelID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecksCheckIDQuery = os
  .route({
    method: 'GET',
    path: '/checks/{checkID}/query',
    tags: ['Checks'],
    summary: 'Retrieve a check query',
    successDescription: 'The check query requested',
  })
  .input(z.object({ checkID: z.string() }))
  .output(FluxResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
