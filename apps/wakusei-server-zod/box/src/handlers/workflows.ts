import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      folder_id: z.string(),
      trigger_type: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
      marker: z.string().exactOptional(),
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
    z.object({
      workflow_id: z.string(),
      type: z
        .literal('workflow_parameters')
        .meta({
          description: 'The type of the parameters object.',
          examples: ['workflow_parameters'],
        })
        .exactOptional(),
      flow: z
        .object({
          type: z
            .string()
            .meta({ description: 'The type of the flow object.', examples: ['flow'] })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'The id of the flow.', examples: ['123456789'] })
            .exactOptional(),
        })
        .meta({ description: 'The flow that will be triggered.' }),
      files: z
        .array(
          z
            .object({
              type: z
                .literal('file')
                .meta({ description: 'The type of the file object.', examples: ['file'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ description: 'The id of the file.', examples: ['12345678'] })
                .exactOptional(),
            })
            .meta({ description: 'A file the workflow should start for.' }),
        )
        .meta({
          description:
            "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
        }),
      folder: z
        .object({
          type: z
            .literal('folder')
            .meta({ description: 'The type of the folder object.', examples: ['folder'] })
            .exactOptional(),
          id: z
            .string()
            .meta({ description: 'The id of the folder.', examples: ['87654321'] })
            .exactOptional(),
        })
        .meta({ description: 'The folder object for which the workflow is configured.' }),
      outcomes: z
        .array(OutcomeSchema)
        .meta({ description: 'A configurable outcome the workflow should complete.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
