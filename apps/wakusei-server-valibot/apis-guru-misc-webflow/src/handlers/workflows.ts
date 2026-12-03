import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  PostWorkflowsSchema,
  WorkflowExecutionSchema,
  WorkflowExecutionsSchema,
  WorkflowSchema,
  WorkflowsSchema,
} from '../components'

export const getWorkflows = os
  .route({ method: 'GET', path: '/workflows', successDescription: '200 response' })
  .input(v.object({ nextToken: v.optional(v.string()), maxResults: v.optional(v.string()) }))
  .output(WorkflowsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkflows = os
  .route({ method: 'POST', path: '/workflows', successDescription: '200 response' })
  .input(PostWorkflowsSchema)
  .output(WorkflowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsWorkflowId = os
  .route({ method: 'GET', path: '/workflows/{workflowId}', successDescription: '200 response' })
  .input(v.object({ workflowId: v.string() }))
  .output(WorkflowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkflowsWorkflowId = os
  .route({ method: 'DELETE', path: '/workflows/{workflowId}', successDescription: '200 response' })
  .input(v.object({ workflowId: v.string() }))
  .output(WorkflowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWorkflowsWorkflowId = os
  .route({ method: 'PATCH', path: '/workflows/{workflowId}', successDescription: '200 response' })
  .input(
    v.object({
      workflowId: v.string(),
      completedConfig: v.optional(
        v.strictObject({
          environment: v.optional(v.record(v.string(), v.string())),
          environmentSecrets: v.optional(
            v.array(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
          ),
          imageUrl: v.string(),
          secretId: v.optional(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
        }),
      ),
      description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      errorConfig: v.optional(
        v.partial(
          v.strictObject({
            email: v.pipe(
              v.string(),
              v.regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
            ),
            manualRetry: v.boolean(),
          }),
        ),
      ),
      name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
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
    v.object({
      workflowId: v.string(),
      fromStartTime: v.optional(v.string()),
      toStartTime: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      order: v.optional(v.string()),
      status: v.optional(v.string()),
      maxResults: v.optional(v.string()),
      sortBy: v.optional(v.string()),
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
  .input(v.object({ workflowId: v.string(), input: v.object({}) }))
  .output(WorkflowExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsWorkflowIdExecutionsExecutionId = os
  .route({
    method: 'GET',
    path: '/workflows/{workflowId}/executions/{executionId}',
    successDescription: '200 response',
  })
  .input(v.object({ executionId: v.string(), workflowId: v.string() }))
  .output(WorkflowExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkflowsWorkflowIdExecutionsExecutionId = os
  .route({
    method: 'DELETE',
    path: '/workflows/{workflowId}/executions/{executionId}',
    successDescription: '200 response',
  })
  .input(v.object({ executionId: v.string(), workflowId: v.string() }))
  .output(WorkflowExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWorkflowsWorkflowIdExecutionsExecutionId = os
  .route({
    method: 'PATCH',
    path: '/workflows/{workflowId}/executions/{executionId}',
    successDescription: '200 response',
  })
  .input(
    v.object({
      executionId: v.string(),
      workflowId: v.string(),
      nextTransitionId: v.union([
        v.pipe(v.string(), v.regex(/^las:transition:[a-f0-9]{32}$/)),
        v.pipe(v.string(), v.regex(/^las:transition:commons-[0-9A-Za-z-]+$/)),
      ]),
    }),
  )
  .output(WorkflowExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
