import { os } from '@orpc/server'
import * as z from 'zod'
import { WorkflowVersionWithCursorSchema } from '../components'

export const getWorkflowversions = os
  .route({
    method: 'GET',
    path: '/workflowversions',
    tags: ['Workflows'],
    summary: 'List workflow versions',
    description: 'List known versions of the workflow service with the provided ID.',
    successDescription: 'List of workflow versions',
  })
  .input(
    z.object({
      ownerId: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      workflowID: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      workflowVersionId: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .meta({ description: 'Defaults to 20' })
        .exactOptional(),
    }),
  )
  .output(z.array(WorkflowVersionWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkflowversions = os
  .route({
    method: 'POST',
    path: '/workflowversions',
    tags: ['Workflows'],
    summary: 'Deploy a workflow version',
    description: 'Creates and deploys a new version of a workflow.',
    successStatus: 202,
    successDescription: 'Workflow version created',
  })
  .input(z.object({ workflowId: z.string(), commit: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowversionsWorkflowVersionId = os
  .route({
    method: 'GET',
    path: '/workflowversions/{workflowVersionId}',
    tags: ['Workflows'],
    summary: 'Retrieve workflow version',
    description: 'Retrieve the specific workflow service version with the provided ID.',
    successDescription: 'Workflow version details',
  })
  .input(z.object({ workflowVersionId: z.string() }))
  .output(
    z.object({
      id: z.string(),
      workflowId: z.string(),
      name: z.string(),
      createdAt: z.iso.datetime({ offset: true }),
      status: z.enum([
        'created',
        'building',
        'registering',
        'build_failed',
        'registration_failed',
        'ready',
      ]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
