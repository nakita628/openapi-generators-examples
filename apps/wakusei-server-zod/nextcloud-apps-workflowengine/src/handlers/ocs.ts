import { os } from '@orpc/server'
import * as z from 'zod'
import { CheckSchema, OCSMetaSchema, RuleSchema } from '../components'

export const getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobal = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global',
    tags: ['global_workflows'],
    summary: 'Retrieve all configured workflow rules',
    description: 'This endpoint requires admin access',
    successDescription: 'List of workflows returned',
  })
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.array(RuleSchema)) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobal = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global',
    tags: ['global_workflows'],
    summary: 'Create a workflow',
    description:
      'This endpoint requires admin access\nThis endpoint requires password confirmation',
    successDescription: 'Workflow created',
  })
  .input(
    z.object({
      class: z.string().min(1).meta({ description: 'Operation class to execute' }),
      name: z.string().meta({ description: 'Name of the workflow rule' }),
      checks: z
        .array(CheckSchema)
        .meta({ description: 'List of conditions that need to apply for the rule to match' }),
      operation: z.string().meta({ description: 'Operation class to execute on match' }),
      entity: z.string().meta({ description: 'The matched entity' }),
      events: z
        .array(z.string().min(1))
        .meta({ description: 'The list of events on which the rule should be validated' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RuleSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global/{id}',
    tags: ['global_workflows'],
    summary: 'Retrieve a specific workflow',
    description: 'This endpoint requires admin access',
    successDescription: 'Workflow returned or empty array if the ID is unknown in the scope',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.union([RuleSchema, z.array(z.any()).max(0)]) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalId = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global/{id}',
    tags: ['global_workflows'],
    summary: 'Modify a workflow',
    description:
      'This endpoint requires admin access\nThis endpoint requires password confirmation',
    successDescription: 'Workflow updated',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      name: z.string().meta({ description: 'Name of the workflow rule' }),
      checks: z
        .array(CheckSchema)
        .meta({ description: 'List of conditions that need to apply for the rule to match' }),
      operation: z.string().meta({ description: 'Operation action to execute on match' }),
      entity: z.string().meta({ description: 'The matched entity' }),
      events: z
        .array(z.string().min(1))
        .meta({ description: 'The list of events on which the rule should be validated' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RuleSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsGlobalId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/workflowengine/api/v1/workflows/global/{id}',
    tags: ['global_workflows'],
    summary: 'Delete a workflow',
    description:
      'This endpoint requires admin access\nThis endpoint requires password confirmation',
    successDescription: 'Workflow deleted',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.boolean() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUser = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user',
    tags: ['user_workflows'],
    summary: 'Retrieve all configured workflow rules',
    successDescription: 'List of workflows returned',
  })
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.array(RuleSchema)) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsWorkflowengineApiV1WorkflowsUser = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user',
    tags: ['user_workflows'],
    summary: 'Create a workflow',
    description: 'This endpoint requires password confirmation',
    successDescription: 'Workflow created',
  })
  .input(
    z.object({
      class: z.string().min(1).meta({ description: 'Operation class to execute' }),
      name: z.string().meta({ description: 'Name of the workflow rule' }),
      checks: z
        .array(CheckSchema)
        .meta({ description: 'List of conditions that need to apply for the rule to match' }),
      operation: z.string().meta({ description: 'Operation class to execute on match' }),
      entity: z.string().meta({ description: 'The matched entity' }),
      events: z
        .array(z.string().min(1))
        .meta({ description: 'The list of events on which the rule should be validated' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RuleSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user/{id}',
    tags: ['user_workflows'],
    summary: 'Retrieve a specific workflow',
    successDescription: 'Workflow returned or empty array if the ID is unknown in the scope',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.union([RuleSchema, z.array(z.any()).max(0)]) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserId = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user/{id}',
    tags: ['user_workflows'],
    summary: 'Modify a workflow',
    description: 'This endpoint requires password confirmation',
    successDescription: 'Workflow updated',
  })
  .input(
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      name: z.string().meta({ description: 'Name of the workflow rule' }),
      checks: z
        .array(CheckSchema)
        .meta({ description: 'List of conditions that need to apply for the rule to match' }),
      operation: z.string().meta({ description: 'Operation action to execute on match' }),
      entity: z.string().meta({ description: 'The matched entity' }),
      events: z
        .array(z.string().min(1))
        .meta({ description: 'The list of events on which the rule should be validated' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: RuleSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user/{id}',
    tags: ['user_workflows'],
    summary: 'Delete a workflow',
    description: 'This endpoint requires password confirmation',
    successDescription: 'Workflow deleted',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.boolean() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
