import { os } from '@orpc/server'
import * as z from 'zod'
import {
  PostWorkflowsSchema,
  WorkflowExecutionSchema,
  WorkflowExecutionsSchema,
  WorkflowSchema,
  WorkflowsSchema,
} from '../components'

export const getWorkflows = os
  .route({ method: 'GET', path: '/workflows', successDescription: '200 response' })
  .input(
    z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
  )
  .output(WorkflowsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkflows = os
  .route({ method: 'POST', path: '/workflows', successDescription: '200 response' })
  .input(PostWorkflowsSchema)
  .output(WorkflowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsWorkflowId = os
  .route({ method: 'GET', path: '/workflows/{workflowId}', successDescription: '200 response' })
  .input(z.object({ workflowId: z.string() }))
  .output(WorkflowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkflowsWorkflowId = os
  .route({ method: 'DELETE', path: '/workflows/{workflowId}', successDescription: '200 response' })
  .input(z.object({ workflowId: z.string() }))
  .output(WorkflowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWorkflowsWorkflowId = os
  .route({ method: 'PATCH', path: '/workflows/{workflowId}', successDescription: '200 response' })
  .input(
    z.object({
      workflowId: z.string(),
      completedConfig: z
        .strictObject({
          environment: z.record(z.string(), z.string()).exactOptional(),
          environmentSecrets: z
            .array(z.string().regex(/^las:secret:[a-f0-9]{32}$/))
            .exactOptional(),
          imageUrl: z.string(),
          secretId: z
            .string()
            .regex(/^las:secret:[a-f0-9]{32}$/)
            .exactOptional(),
        })
        .exactOptional(),
      description: z.string().max(4096).nullable().exactOptional(),
      errorConfig: z
        .strictObject({
          email: z
            .string()
            .regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/)
            .exactOptional(),
          manualRetry: z.boolean().exactOptional(),
        })
        .exactOptional(),
      name: z.string().max(4096).nullable().exactOptional(),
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
    z.object({
      workflowId: z.string(),
      fromStartTime: z.string().exactOptional(),
      toStartTime: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      order: z.string().exactOptional(),
      status: z.string().exactOptional(),
      maxResults: z.string().exactOptional(),
      sortBy: z.string().exactOptional(),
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
  .input(z.object({ workflowId: z.string(), input: z.object({}) }))
  .output(WorkflowExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsWorkflowIdExecutionsExecutionId = os
  .route({
    method: 'GET',
    path: '/workflows/{workflowId}/executions/{executionId}',
    successDescription: '200 response',
  })
  .input(z.object({ executionId: z.string(), workflowId: z.string() }))
  .output(WorkflowExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkflowsWorkflowIdExecutionsExecutionId = os
  .route({
    method: 'DELETE',
    path: '/workflows/{workflowId}/executions/{executionId}',
    successDescription: '200 response',
  })
  .input(z.object({ executionId: z.string(), workflowId: z.string() }))
  .output(WorkflowExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWorkflowsWorkflowIdExecutionsExecutionId = os
  .route({
    method: 'PATCH',
    path: '/workflows/{workflowId}/executions/{executionId}',
    successDescription: '200 response',
  })
  .input(
    z.object({
      executionId: z.string(),
      workflowId: z.string(),
      nextTransitionId: z.union([
        z.string().regex(/^las:transition:[a-f0-9]{32}$/),
        z.string().regex(/^las:transition:commons-[0-9A-Za-z-]+$/),
      ]),
    }),
  )
  .output(WorkflowExecutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
