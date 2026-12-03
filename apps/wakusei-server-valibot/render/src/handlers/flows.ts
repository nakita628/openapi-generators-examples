import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ownerId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      flowSlug: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Defaults to 20'),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.array(FlowWithCursorSchema))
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
  .input(v.object({ flowId: v.string() }))
  .output(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['flw-d0hp8fs9c44c73a6f1qg'] })),
      name: v.string(),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      workflowId: v.optional(v.string()),
      workflowVersionId: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
