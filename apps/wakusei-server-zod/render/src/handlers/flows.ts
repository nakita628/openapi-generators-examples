import { os } from '@orpc/server'
import * as z from 'zod'
import { FlowWithCursorSchema } from '../components'

export const getFlows = os
  .route({
    method: 'GET',
    path: '/flows',
    tags: ['Workflow Flows'],
    summary: 'List flows',
    description:
      'List workflow flows that match the provided filters. If no filters are provided, all flow definitions accessible by the authenticated user are returned.',
    successDescription: 'List of flows',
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
      flowSlug: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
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
  .output(z.array(FlowWithCursorSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFlowsFlowId = os
  .route({
    method: 'GET',
    path: '/flows/{flowId}',
    tags: ['Workflow Flows'],
    summary: 'Retrieve flow',
    description: 'Retrieve the workflow flow with the provided ID.',
    successDescription: 'Flow details',
  })
  .input(z.object({ flowId: z.string() }))
  .output(
    z.object({
      id: z.string().meta({ examples: ['flw-d0hp8fs9c44c73a6f1qg'] }),
      name: z.string(),
      createdAt: z.iso.datetime({ offset: true }),
      workflowId: z.string().exactOptional(),
      workflowVersionId: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
