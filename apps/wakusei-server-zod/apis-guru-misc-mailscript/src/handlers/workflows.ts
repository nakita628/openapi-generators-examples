import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AddWorkflowRequestSchema,
  GetAllWorkflowsResponseSchema,
  SetWorkflowRequestSchema,
} from '../components'

export const getWorkflows = os
  .route({
    method: 'GET',
    path: '/workflows',
    tags: ['workflows'],
    summary: 'Get all workflows you have access to',
    successDescription: 'successful operation',
  })
  .output(GetAllWorkflowsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkflows = os
  .route({
    method: 'POST',
    path: '/workflows',
    tags: ['workflows'],
    summary: 'Setup workflow',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(AddWorkflowRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkflowsSet = os
  .route({
    method: 'POST',
    path: '/workflows/set',
    tags: ['workflows'],
    summary: 'Set a property on a workflow',
    successStatus: 204,
    successDescription: 'Successful update operation',
  })
  .input(SetWorkflowRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWorkflowsWorkflow = os
  .route({
    method: 'PUT',
    path: '/workflows/{workflow}',
    tags: ['workflows'],
    summary: 'Update an workflow',
    successDescription: 'Successful update operation',
  })
  .input(
    z.object({
      workflow: z.string(),
      action: z.string(),
      active: z.boolean().exactOptional(),
      input: z.string(),
      name: z.string(),
      trigger: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkflowsWorkflow = os
  .route({
    method: 'DELETE',
    path: '/workflows/{workflow}',
    tags: ['workflows'],
    summary: 'Delete a workflow',
    successStatus: 204,
    successDescription: 'Successful delete operation',
  })
  .input(z.object({ workflow: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
