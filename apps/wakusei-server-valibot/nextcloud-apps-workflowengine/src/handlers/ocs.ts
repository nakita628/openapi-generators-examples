import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.array(RuleSchema)) }),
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
    v.object({
      class: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Operation class to execute'),
      ),
      name: v.pipe(v.string(), v.description('Name of the workflow rule')),
      checks: v.pipe(
        v.array(CheckSchema),
        v.description('List of conditions that need to apply for the rule to match'),
      ),
      operation: v.pipe(v.string(), v.description('Operation class to execute on match')),
      entity: v.pipe(v.string(), v.description('The matched entity')),
      events: v.pipe(
        v.array(v.pipe(v.string(), v.minCodePoints(1))),
        v.description('The list of events on which the rule should be validated'),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RuleSchema }) }))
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
  .input(v.object({ id: v.string() }))
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.union([RuleSchema, v.pipe(v.array(v.any()), v.maxLength(0))]),
      }),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.pipe(v.string(), v.description('Name of the workflow rule')),
      checks: v.pipe(
        v.array(CheckSchema),
        v.description('List of conditions that need to apply for the rule to match'),
      ),
      operation: v.pipe(v.string(), v.description('Operation action to execute on match')),
      entity: v.pipe(v.string(), v.description('The matched entity')),
      events: v.pipe(
        v.array(v.pipe(v.string(), v.minCodePoints(1))),
        v.description('The list of events on which the rule should be validated'),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RuleSchema }) }))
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }))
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
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), v.array(RuleSchema)) }),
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
    v.object({
      class: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Operation class to execute'),
      ),
      name: v.pipe(v.string(), v.description('Name of the workflow rule')),
      checks: v.pipe(
        v.array(CheckSchema),
        v.description('List of conditions that need to apply for the rule to match'),
      ),
      operation: v.pipe(v.string(), v.description('Operation class to execute on match')),
      entity: v.pipe(v.string(), v.description('The matched entity')),
      events: v.pipe(
        v.array(v.pipe(v.string(), v.minCodePoints(1))),
        v.description('The list of events on which the rule should be validated'),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RuleSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user/{id}',
    tags: ['user_workflows'],
    summary: 'Retrieve a specific workflow',
    successDescription: 'Workflow returned or empty array if the ID is unknown in the scope',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.union([RuleSchema, v.pipe(v.array(v.any()), v.maxLength(0))]),
      }),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.pipe(v.string(), v.description('Name of the workflow rule')),
      checks: v.pipe(
        v.array(CheckSchema),
        v.description('List of conditions that need to apply for the rule to match'),
      ),
      operation: v.pipe(v.string(), v.description('Operation action to execute on match')),
      entity: v.pipe(v.string(), v.description('The matched entity')),
      events: v.pipe(
        v.array(v.pipe(v.string(), v.minCodePoints(1))),
        v.description('The list of events on which the rule should be validated'),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RuleSchema }) }))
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.boolean() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
