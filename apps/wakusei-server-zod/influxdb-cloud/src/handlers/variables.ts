import { os } from '@orpc/server'
import * as z from 'zod'
import {
  LabelResponseSchema,
  LabelsResponseSchema,
  LabelsSchema,
  VariablePropertiesSchema,
  VariableSchema,
  VariablesSchema,
} from '../components'

export const getVariablesVariableIDLabels = os
  .route({
    method: 'GET',
    path: '/variables/{variableID}/labels',
    tags: ['Variables'],
    summary: 'List all labels for a variable',
    successDescription: 'A list of all labels for a variable',
  })
  .input(z.object({ variableID: z.string() }))
  .output(LabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVariablesVariableIDLabels = os
  .route({
    method: 'POST',
    path: '/variables/{variableID}/labels',
    tags: ['Variables'],
    summary: 'Add a label to a variable',
    successStatus: 201,
    successDescription: 'The newly added label',
  })
  .input(
    z.object({
      variableID: z.string(),
      labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
    }),
  )
  .output(LabelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVariablesVariableIDLabelsLabelID = os
  .route({
    method: 'DELETE',
    path: '/variables/{variableID}/labels/{labelID}',
    tags: ['Variables'],
    summary: 'Delete a label from a variable',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(z.object({ variableID: z.string(), labelID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVariables = os
  .route({
    method: 'GET',
    path: '/variables',
    tags: ['Variables'],
    summary: 'List all variables',
    successDescription: 'A list of variables for an organization.',
  })
  .input(z.object({ org: z.string().exactOptional(), orgID: z.string().exactOptional() }))
  .output(VariablesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVariables = os
  .route({
    method: 'POST',
    path: '/variables',
    tags: ['Variables'],
    summary: 'Create a variable',
    successStatus: 201,
    successDescription: 'Variable created',
  })
  .input(VariableSchema)
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVariablesVariableID = os
  .route({
    method: 'GET',
    path: '/variables/{variableID}',
    tags: ['Variables'],
    summary: 'Retrieve a variable',
    successDescription: 'Variable found',
  })
  .input(z.object({ variableID: z.string() }))
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVariablesVariableID = os
  .route({
    method: 'PUT',
    path: '/variables/{variableID}',
    tags: ['Variables'],
    summary: 'Replace a variable',
    successDescription: 'Variable updated',
  })
  .input(
    z.object({
      variableID: z.string(),
      links: z
        .object({
          self: z.url().exactOptional(),
          org: z.url().exactOptional(),
          labels: z.url().exactOptional(),
        })
        .meta({ readOnly: true })
        .exactOptional(),
      id: z.string().meta({ readOnly: true }).exactOptional(),
      orgID: z.string(),
      name: z.string(),
      description: z.string().exactOptional(),
      selected: z.array(z.string()).exactOptional(),
      sort_order: z.int().exactOptional(),
      labels: LabelsSchema.exactOptional(),
      arguments: VariablePropertiesSchema,
      createdAt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVariablesVariableID = os
  .route({
    method: 'DELETE',
    path: '/variables/{variableID}',
    tags: ['Variables'],
    summary: 'Delete a variable',
    successStatus: 204,
    successDescription: 'Variable deleted',
  })
  .input(z.object({ variableID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVariablesVariableID = os
  .route({
    method: 'PATCH',
    path: '/variables/{variableID}',
    tags: ['Variables'],
    summary: 'Update a variable',
    successDescription: 'Variable updated',
  })
  .input(
    z.object({
      variableID: z.string(),
      links: z
        .object({
          self: z.url().exactOptional(),
          org: z.url().exactOptional(),
          labels: z.url().exactOptional(),
        })
        .meta({ readOnly: true })
        .exactOptional(),
      id: z.string().meta({ readOnly: true }).exactOptional(),
      orgID: z.string(),
      name: z.string(),
      description: z.string().exactOptional(),
      selected: z.array(z.string()).exactOptional(),
      sort_order: z.int().exactOptional(),
      labels: LabelsSchema.exactOptional(),
      arguments: VariablePropertiesSchema,
      createdAt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
