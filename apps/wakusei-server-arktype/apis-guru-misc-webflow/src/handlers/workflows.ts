import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  PostWorkflowsSchema,
  WorkflowExecutionSchema,
  WorkflowExecutionsSchema,
  WorkflowSchema,
  WorkflowsSchema,
} from '../components'

export const getWorkflows = os
  .route({ method: 'GET', path: '/workflows', successDescription: '200 response' })
  .input(type({ 'nextToken?': type('string'), 'maxResults?': type('string') }))
  .output(WorkflowsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkflows = os
  .route({ method: 'POST', path: '/workflows', successDescription: '200 response' })
  .input(PostWorkflowsSchema)
  .output(WorkflowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsWorkflowId = os
  .route({ method: 'GET', path: '/workflows/{workflowId}', successDescription: '200 response' })
  .input(type({ workflowId: type('string') }))
  .output(WorkflowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkflowsWorkflowId = os
  .route({ method: 'DELETE', path: '/workflows/{workflowId}', successDescription: '200 response' })
  .input(type({ workflowId: type('string') }))
  .output(WorkflowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWorkflowsWorkflowId = os
  .route({ method: 'PATCH', path: '/workflows/{workflowId}', successDescription: '200 response' })
  .input(
    type({
      workflowId: type('string'),
      'completedConfig?': type({
        'environment?': type({ '[string]': 'string' }),
        'environmentSecrets?': type(type('string').and(/^las:secret:[a-f0-9]{32}$/)).array(),
        imageUrl: 'string',
        'secretId?': type('string').and(/^las:secret:[a-f0-9]{32}$/),
        '+': 'reject',
      }),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
      'errorConfig?': type({
        'email?': type('string').and(
          /^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/,
        ),
        'manualRetry?': 'boolean',
        '+': 'reject',
      }),
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
      ).or('null'),
    }),
  )
  .output(WorkflowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsWorkflowIdExecutions = os
  .route({
    method: 'GET',
    path: '/workflows/{workflowId}/executions',
    successDescription: '200 response',
  })
  .input(
    type({
      workflowId: type('string'),
      'fromStartTime?': type('string'),
      'toStartTime?': type('string'),
      'nextToken?': type('string'),
      'order?': type('string'),
      'status?': type('string'),
      'maxResults?': type('string'),
      'sortBy?': type('string'),
    }),
  )
  .output(WorkflowExecutionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkflowsWorkflowIdExecutions = os
  .route({
    method: 'POST',
    path: '/workflows/{workflowId}/executions',
    successDescription: '200 response',
  })
  .input(type({ workflowId: type('string'), input: type({}) }))
  .output(WorkflowExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsWorkflowIdExecutionsExecutionId = os
  .route({
    method: 'GET',
    path: '/workflows/{workflowId}/executions/{executionId}',
    successDescription: '200 response',
  })
  .input(type({ executionId: type('string'), workflowId: type('string') }))
  .output(WorkflowExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkflowsWorkflowIdExecutionsExecutionId = os
  .route({
    method: 'DELETE',
    path: '/workflows/{workflowId}/executions/{executionId}',
    successDescription: '200 response',
  })
  .input(type({ executionId: type('string'), workflowId: type('string') }))
  .output(WorkflowExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWorkflowsWorkflowIdExecutionsExecutionId = os
  .route({
    method: 'PATCH',
    path: '/workflows/{workflowId}/executions/{executionId}',
    successDescription: '200 response',
  })
  .input(
    type({
      executionId: type('string'),
      workflowId: type('string'),
      nextTransitionId: type(type('string').and(/^las:transition:[a-f0-9]{32}$/)).or(
        type('string').and(/^las:transition:commons-[0-9A-Za-z-]+$/),
      ),
    }),
  )
  .output(WorkflowExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
