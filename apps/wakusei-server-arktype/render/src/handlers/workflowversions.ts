import { os } from '@orpc/server'
import { type } from 'arktype'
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
      'workflowID?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'workflowVersionId?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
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
  .output(type(WorkflowVersionWithCursorSchema).array())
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
  .input(type({ workflowId: 'string', 'commit?': 'string' }))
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
  .input(type({ workflowVersionId: type('string') }))
  .output(
    type({
      id: 'string',
      workflowId: 'string',
      name: 'string',
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      status:
        "'created' | 'building' | 'registering' | 'build_failed' | 'registration_failed' | 'ready'",
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
