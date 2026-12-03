import { os } from '@orpc/server'
import * as v from 'valibot'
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
      type: v.optional(
        v.pipe(
          v.literal('workflow_parameters'),
          v.description('The type of the parameters object.'),
          v.metadata({ examples: ['workflow_parameters'] }),
        ),
      ),
      flow: v.pipe(
        v.partial(
          v.object({
            type: v.pipe(
              v.string(),
              v.description('The type of the flow object.'),
              v.metadata({ examples: ['flow'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The id of the flow.'),
              v.metadata({ examples: ['123456789'] }),
            ),
          }),
        ),
        v.description('The flow that will be triggered.'),
      ),
      files: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                type: v.pipe(
                  v.literal('file'),
                  v.description('The type of the file object.'),
                  v.metadata({ examples: ['file'] }),
                ),
                id: v.pipe(
                  v.string(),
                  v.description('The id of the file.'),
                  v.metadata({ examples: ['12345678'] }),
                ),
              }),
            ),
            v.description('A file the workflow should start for.'),
          ),
        ),
        v.description(
          "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
        ),
      ),
      folder: v.pipe(
        v.partial(
          v.object({
            type: v.pipe(
              v.literal('folder'),
              v.description('The type of the folder object.'),
              v.metadata({ examples: ['folder'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The id of the folder.'),
              v.metadata({ examples: ['87654321'] }),
            ),
          }),
        ),
        v.description('The folder object for which the workflow is configured.'),
      ),
      outcomes: v.optional(
        v.pipe(
          v.array(OutcomeSchema),
          v.description('A configurable outcome the workflow should complete.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
