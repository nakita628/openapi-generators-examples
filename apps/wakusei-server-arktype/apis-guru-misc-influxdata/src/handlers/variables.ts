import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  LabelResponseSchema,
  LabelsResponseSchema,
  LabelsSchema,
  VariablePropertiesSchema,
  VariableSchema,
  VariablesSchema,
} from '../components'

export const getVariables = os
  .route({
    method: 'GET',
    path: '/variables',
    tags: ['Variables'],
    summary: 'List all variables',
    successDescription: 'A list of variables for an organization',
  })
  .input(type({ 'org?': type('string'), 'orgID?': type('string') }))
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
  .input(type({ variableID: type('string') }))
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
    type({
      variableID: type('string'),
      arguments: VariablePropertiesSchema,
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'description?': type('string'),
      'id?': type('string'),
      'labels?': LabelsSchema,
      'links?': type({ 'labels?': 'string.url', 'org?': 'string.url', 'self?': 'string.url' }),
      name: type('string'),
      orgID: type('string'),
      'selected?': type('string[]'),
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
  .input(type({ variableID: type('string') }))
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
    type({
      variableID: type('string'),
      arguments: VariablePropertiesSchema,
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'description?': type('string'),
      'id?': type('string'),
      'labels?': LabelsSchema,
      'links?': type({ 'labels?': 'string.url', 'org?': 'string.url', 'self?': 'string.url' }),
      name: type('string'),
      orgID: type('string'),
      'selected?': type('string[]'),
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(VariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVariablesVariableIDLabels = os
  .route({
    method: 'GET',
    path: '/variables/{variableID}/labels',
    tags: ['Variables'],
    summary: 'List all labels for a variable',
    successDescription: 'A list of all labels for a variable',
  })
  .input(type({ variableID: type('string') }))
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
  .input(type({ variableID: type('string'), 'labelID?': type('string') }))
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
  .input(type({ variableID: type('string'), labelID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
