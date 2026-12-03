import { os } from '@orpc/server'
import { type } from 'arktype'
import { OutcomeSchema, WorkflowsSchema } from '../components'

export const getWorkflows = os
  .route({
    method: 'GET',
    path: '/workflows',
    tags: ['Workflows'],
    summary: 'List workflows',
    description:
      'Returns list of workflows that act on a given `folder ID`, and\nhave a flow with a trigger type of `WORKFLOW_MANUAL_START`.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console in to use this endpoint.',
    successDescription: 'Returns the workflow.',
  })
  .input(
    type({
      folder_id: type('string'),
      'trigger_type?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': type('string'),
    }),
  )
  .output(WorkflowsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkflowsWorkflowIdStart = os
  .route({
    method: 'POST',
    path: '/workflows/{workflow_id}/start',
    tags: ['Workflows'],
    summary: 'Starts workflow based on request body',
    description:
      'Initiates a flow with a trigger type of `WORKFLOW_MANUAL_START`.\n\nYou application must be authorized to use the `Manage Box Relay` application\nscope within the developer console.',
    successStatus: 204,
    successDescription: 'Starts the workflow.',
  })
  .input(
    type({
      workflow_id: type('string'),
      'type?': type("'workflow_parameters'").describe('The type of the parameters object.'),
      flow: type({
        'type?': type('string').describe('The type of the flow object.'),
        'id?': type('string').describe('The id of the flow.'),
      }).describe('The flow that will be triggered.'),
      files: type(
        type({
          'type?': type("'file'").describe('The type of the file object.'),
          'id?': type('string').describe('The id of the file.'),
        }).describe('A file the workflow should start for.'),
      )
        .array()
        .describe(
          "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
        ),
      folder: type({
        'type?': type("'folder'").describe('The type of the folder object.'),
        'id?': type('string').describe('The id of the folder.'),
      }).describe('The folder object for which the workflow is configured.'),
      'outcomes?': type(OutcomeSchema)
        .array()
        .describe('A configurable outcome the workflow should complete.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
