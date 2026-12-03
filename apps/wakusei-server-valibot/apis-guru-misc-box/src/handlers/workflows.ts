import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      folder_id: v.string(),
      trigger_type: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
      marker: v.optional(v.string()),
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
    v.object({
      workflow_id: v.string(),
      files: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The id of the file'),
                  v.metadata({ examples: ['12345678'] }),
                ),
                type: v.pipe(
                  v.literal('file'),
                  v.description('The type of the file object'),
                  v.metadata({ examples: ['file'] }),
                ),
              }),
            ),
            v.description('A file the workflow should start for'),
          ),
        ),
        v.description(
          "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
        ),
      ),
      flow: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The id of the flow'),
              v.metadata({ examples: ['123456789'] }),
            ),
            type: v.pipe(
              v.string(),
              v.description('The type of the flow object'),
              v.metadata({ examples: ['flow'] }),
            ),
          }),
        ),
        v.description('The flow that will be triggered'),
      ),
      folder: v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The id of the folder'),
              v.metadata({ examples: ['87654321'] }),
            ),
            type: v.pipe(
              v.literal('folder'),
              v.description('The type of the folder object'),
              v.metadata({ examples: ['folder'] }),
            ),
          }),
        ),
        v.description('The folder object for which the workflow is configured.'),
      ),
      outcomes: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The id of the outcome'),
                    v.metadata({ examples: ['890375782'] }),
                  ),
                  parameter: v.pipe(
                    v.string(),
                    v.description(
                      'This is a placeholder example for various objects that\ncan be passed in - refer to the guides section to find\nout more information.',
                    ),
                    v.metadata({ examples: ['placeholder'] }),
                  ),
                  type: v.pipe(
                    v.literal('outcome'),
                    v.description('The type of the outcome object'),
                    v.metadata({ examples: ['outcome'] }),
                  ),
                }),
              ),
              v.description(
                'A configurable outcome the workflow should complete. If you\nhave a `task_completion_rule`, you may input `all_assignees` or\n`any_assignee` in the `variable_value` field. Similarly, if you\nhave a `collaborator_role`, you may input `editor`, `viewer`,\n`previewer`, `uploader`, `previewer uploader`, `viewer uploader`\n, `co-owner` in the `variable_value` field.',
              ),
            ),
          ),
          v.description('A list of outcomes required to be configured at start time.'),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.literal('workflow_parameters'),
          v.description('The type of the parameters object'),
          v.metadata({ examples: ['workflow_parameters'] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
