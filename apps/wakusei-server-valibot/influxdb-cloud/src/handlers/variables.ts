import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ variableID: v.string() }))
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
    v.object({
      variableID: v.string(),
      labelID: v.pipe(v.string(), v.description('A label ID.\nSpecifies the label to attach.\n')),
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
  .input(v.object({ variableID: v.string(), labelID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVariables = os
  .route({
    method: 'GET',
    path: '/variables',
    tags: ['Variables'],
    summary: 'List all variables',
    successDescription: 'A list of variables for an organization.',
  })
  .input(v.object({ org: v.optional(v.string()), orgID: v.optional(v.string()) }))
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
  .input(v.object({ variableID: v.string() }))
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
    v.object({
      variableID: v.string(),
      links: v.optional(
        v.pipe(
          v.partial(
            v.object({
              self: v.pipe(v.string(), v.url()),
              org: v.pipe(v.string(), v.url()),
              labels: v.pipe(v.string(), v.url()),
            }),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      orgID: v.string(),
      name: v.string(),
      description: v.optional(v.string()),
      selected: v.optional(v.array(v.string())),
      sort_order: v.optional(v.pipe(v.number(), v.integer())),
      labels: v.optional(LabelsSchema),
      arguments: VariablePropertiesSchema,
      createdAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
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
  .input(v.object({ variableID: v.string() }))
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
    v.object({
      variableID: v.string(),
      links: v.optional(
        v.pipe(
          v.partial(
            v.object({
              self: v.pipe(v.string(), v.url()),
              org: v.pipe(v.string(), v.url()),
              labels: v.pipe(v.string(), v.url()),
            }),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      orgID: v.string(),
      name: v.string(),
      description: v.optional(v.string()),
      selected: v.optional(v.array(v.string())),
      sort_order: v.optional(v.pipe(v.number(), v.integer())),
      labels: v.optional(LabelsSchema),
      arguments: VariablePropertiesSchema,
      createdAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
