import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  WorkflowCreateDtoSchema,
  WorkflowLogEntryDtoSchema,
  WorkflowResponseDtoSchema,
  WorkflowResultSchema,
  WorkflowShareResponseDtoSchema,
  WorkflowStepDtoSchema,
  WorkflowTriggerResponseDtoSchema,
  WorkflowTriggerSchema,
} from '../components'

export const getWorkflows = os
  .route({
    method: 'GET',
    path: '/workflows',
    tags: ['Workflows'],
    summary: 'List all workflows',
    description: 'Retrieve a list of workflows available to the authenticated user.',
  })
  .input(
    type({
      'description?': type('string'),
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'logging?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': type('string'),
      'trigger?': WorkflowTriggerSchema,
    }),
  )
  .output(type(WorkflowResponseDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkflows = os
  .route({
    method: 'POST',
    path: '/workflows',
    tags: ['Workflows'],
    summary: 'Create a workflow',
    description:
      'Create a new workflow, the workflow can also be created with empty filters and actions.',
    successStatus: 201,
  })
  .input(WorkflowCreateDtoSchema)
  .output(WorkflowResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsTriggers = os
  .route({
    method: 'GET',
    path: '/workflows/triggers',
    tags: ['Workflows'],
    summary: 'List all workflow triggers',
    description: 'Retrieve a list of all available workflow triggers.',
  })
  .output(type(WorkflowTriggerResponseDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsId = os
  .route({
    method: 'GET',
    path: '/workflows/{id}',
    tags: ['Workflows'],
    summary: 'Retrieve a workflow',
    description: 'Retrieve information about a specific workflow by its ID.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .output(WorkflowResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWorkflowsId = os
  .route({
    method: 'PUT',
    path: '/workflows/{id}',
    tags: ['Workflows'],
    summary: 'Update a workflow',
    description:
      'Update the information of a specific workflow by its ID. This endpoint can be used to update the workflow name, description, trigger type, filters and actions order, etc.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'description?': type('string | null').describe('Workflow description'),
      'enabled?': type('boolean').describe('Workflow enabled'),
      'logging?': type('boolean').describe('Workflow logs run results'),
      'name?': type('string | null').describe('Workflow name'),
      'steps?': type(WorkflowStepDtoSchema).array(),
      'trigger?': WorkflowTriggerSchema,
    }),
  )
  .output(WorkflowResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkflowsId = os
  .route({
    method: 'DELETE',
    path: '/workflows/{id}',
    tags: ['Workflows'],
    summary: 'Delete a workflow',
    description: 'Delete a workflow by its ID.',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsIdLogs = os
  .route({
    method: 'GET',
    path: '/workflows/{id}/logs',
    tags: ['Workflows'],
    summary: 'Retrieve workflow logs',
    description: 'Retrieve logs of a workflows runs by ID',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
      'before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).and(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer > 0 & number.integer <= 9007199254740991'),
      'result?': WorkflowResultSchema,
    }),
  )
  .output(type(WorkflowLogEntryDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsIdShare = os
  .route({
    method: 'GET',
    path: '/workflows/{id}/share',
    tags: ['Workflows'],
    summary: 'Retrieve a workflow',
    description: 'Retrieve a workflow details without ids, default values, etc.',
  })
  .input(
    type({
      id: type('string.uuid').and(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
      ),
    }),
  )
  .output(WorkflowShareResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
