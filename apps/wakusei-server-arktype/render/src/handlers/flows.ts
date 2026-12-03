import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'ownerId?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'flowSlug?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'cursor?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100')
        .describe('Defaults to 20'),
    }),
  )
  .output(type(FlowWithCursorSchema).array())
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
  .input(type({ flowId: type('string') }))
  .output(
    type({
      id: 'string',
      name: 'string',
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'workflowId?': 'string',
      'workflowVersionId?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
