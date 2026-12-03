import { os } from '@orpc/server'
import * as v from 'valibot'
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
      workflowID: v.optional(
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
      workflowVersionId: v.optional(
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
  .output(v.array(WorkflowVersionWithCursorSchema))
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
  .input(v.object({ workflowId: v.string(), commit: v.optional(v.string()) }))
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
  .input(v.object({ workflowVersionId: v.string() }))
  .output(
    v.object({
      id: v.string(),
      workflowId: v.string(),
      name: v.string(),
      createdAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      status: v.picklist([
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
