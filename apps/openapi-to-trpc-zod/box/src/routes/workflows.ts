import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OutcomeSchema, WorkflowsSchema } from '../components'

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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
