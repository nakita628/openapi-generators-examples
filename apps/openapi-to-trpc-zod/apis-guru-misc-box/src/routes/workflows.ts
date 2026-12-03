import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WorkflowsSchema } from '../components'

const t = initTRPC.create()

export const workflowsRouter = t.router({
  getWorkflows: t.procedure
    .input(
      z.object({
        folder_id: z.string(),
        trigger_type: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
        marker: z.string().exactOptional(),
      }),
    )
    .output(WorkflowsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowsWorkflowIdStart: t.procedure
    .input(
      z.object({
        workflow_id: z.string(),
        files: z
          .array(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'The id of the file', examples: ['12345678'] })
                  .exactOptional(),
                type: z
                  .literal('file')
                  .meta({ description: 'The type of the file object', examples: ['file'] })
                  .exactOptional(),
              })
              .meta({ description: 'A file the workflow should start for' }),
          )
          .meta({
            description:
              "The array of files for which the workflow should start. All files\nmust be in the workflow's configured folder.",
          }),
        flow: z
          .object({
            id: z
              .string()
              .meta({ description: 'The id of the flow', examples: ['123456789'] })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'The type of the flow object', examples: ['flow'] })
              .exactOptional(),
          })
          .meta({ description: 'The flow that will be triggered' }),
        folder: z
          .object({
            id: z
              .string()
              .meta({ description: 'The id of the folder', examples: ['87654321'] })
              .exactOptional(),
            type: z
              .literal('folder')
              .meta({ description: 'The type of the folder object', examples: ['folder'] })
              .exactOptional(),
          })
          .meta({ description: 'The folder object for which the workflow is configured.' }),
        outcomes: z
          .array(
            z
              .object({
                id: z
                  .string()
                  .meta({ description: 'The id of the outcome', examples: ['890375782'] })
                  .exactOptional(),
                parameter: z
                  .string()
                  .meta({
                    description:
                      'This is a placeholder example for various objects that\ncan be passed in - refer to the guides section to find\nout more information.',
                    examples: ['placeholder'],
                  })
                  .exactOptional(),
                type: z
                  .literal('outcome')
                  .meta({ description: 'The type of the outcome object', examples: ['outcome'] })
                  .exactOptional(),
              })
              .meta({
                description:
                  'A configurable outcome the workflow should complete. If you\nhave a `task_completion_rule`, you may input `all_assignees` or\n`any_assignee` in the `variable_value` field. Similarly, if you\nhave a `collaborator_role`, you may input `editor`, `viewer`,\n`previewer`, `uploader`, `previewer uploader`, `viewer uploader`\n, `co-owner` in the `variable_value` field.',
              }),
          )
          .meta({ description: 'A list of outcomes required to be configured at start time.' })
          .exactOptional(),
        type: z
          .literal('workflow_parameters')
          .meta({
            description: 'The type of the parameters object',
            examples: ['workflow_parameters'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
