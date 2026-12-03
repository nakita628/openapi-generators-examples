import { os } from '@orpc/server'
import { type } from 'arktype'
import { WorkflowsSchema } from '../components'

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
      files: type(
        type({
          'id?': type('string').describe('The id of the file'),
          'type?': type("'file'").describe('The type of the file object'),
        }).describe('A file the workflow should start for'),
      )
        .array()
        .describe(
          "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
        ),
      flow: type({
        'id?': type('string').describe('The id of the flow'),
        'type?': type('string').describe('The type of the flow object'),
      }).describe('The flow that will be triggered'),
      folder: type({
        'id?': type('string').describe('The id of the folder'),
        'type?': type("'folder'").describe('The type of the folder object'),
      }).describe('The folder object for which the workflow is configured.'),
      'outcomes?': type(
        type({
          'id?': type('string').describe('The id of the outcome'),
          'parameter?': type('string').describe(
            'This is a placeholder example for various objects that\ncan be passed in - refer to the guides section to find\nout more information.',
          ),
          'type?': type("'outcome'").describe('The type of the outcome object'),
        }).describe(
          'A configurable outcome the workflow should complete. If you\nhave a `task_completion_rule`, you may input `all_assignees` or\n`any_assignee` in the `variable_value` field. Similarly, if you\nhave a `collaborator_role`, you may input `editor`, `viewer`,\n`previewer`, `uploader`, `previewer uploader`, `viewer uploader`\n, `co-owner` in the `variable_value` field.',
        ),
      )
        .array()
        .describe('A list of outcomes required to be configured at start time.'),
      'type?': type("'workflow_parameters'").describe('The type of the parameters object'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
