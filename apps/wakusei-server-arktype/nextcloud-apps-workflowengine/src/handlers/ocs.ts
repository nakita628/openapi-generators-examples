import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type(RuleSchema).array() }) }),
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
    type({
      class: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Operation class to execute'),
      name: type('string').describe('Name of the workflow rule'),
      checks: type(CheckSchema)
        .array()
        .describe('List of conditions that need to apply for the rule to match'),
      operation: type('string').describe('Operation class to execute on match'),
      entity: type('string').describe('The matched entity'),
      events: type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .array()
        .describe('The list of events on which the rule should be validated'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: RuleSchema }) }))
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
  .input(type({ id: type('string') }))
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type(RuleSchema).or(type('unknown[]').and(type('unknown[] <= 0'))),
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
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      name: type('string').describe('Name of the workflow rule'),
      checks: type(CheckSchema)
        .array()
        .describe('List of conditions that need to apply for the rule to match'),
      operation: type('string').describe('Operation action to execute on match'),
      entity: type('string').describe('The matched entity'),
      events: type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .array()
        .describe('The list of events on which the rule should be validated'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: RuleSchema }) }))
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
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'boolean' }) }))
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
    type({
      ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type(RuleSchema).array() }) }),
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
    type({
      class: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Operation class to execute'),
      name: type('string').describe('Name of the workflow rule'),
      checks: type(CheckSchema)
        .array()
        .describe('List of conditions that need to apply for the rule to match'),
      operation: type('string').describe('Operation class to execute on match'),
      entity: type('string').describe('The matched entity'),
      events: type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .array()
        .describe('The list of events on which the rule should be validated'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: RuleSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsWorkflowengineApiV1WorkflowsUserId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/workflowengine/api/v1/workflows/user/{id}',
    tags: ['user_workflows'],
    summary: 'Retrieve a specific workflow',
    successDescription: 'Workflow returned or empty array if the ID is unknown in the scope',
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      ocs: type({
        meta: OCSMetaSchema,
        data: type(RuleSchema).or(type('unknown[]').and(type('unknown[] <= 0'))),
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
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      name: type('string').describe('Name of the workflow rule'),
      checks: type(CheckSchema)
        .array()
        .describe('List of conditions that need to apply for the rule to match'),
      operation: type('string').describe('Operation action to execute on match'),
      entity: type('string').describe('The matched entity'),
      events: type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .array()
        .describe('The list of events on which the rule should be validated'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: RuleSchema }) }))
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
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'boolean' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
