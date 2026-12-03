import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AutomateWorkflowsSchema } from '../components'

const t = initTRPC.create()

export const automateWorkflowsRouter = t.router({
  getAutomateWorkflows: t.procedure
    .input(
      z.object({
        folder_id: z.string(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
        marker: z.string().exactOptional(),
      }),
    )
    .output(AutomateWorkflowsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomateWorkflowsWorkflowIdStart: t.procedure
    .input(
      z.object({
        workflow_id: z.string(),
        workflow_action_id: z
          .string()
          .meta({
            description: 'The callable action ID used to trigger the selected workflow.',
            examples: ['981'],
          }),
        file_ids: z
          .array(z.string().meta({ examples: ['123'] }))
          .min(1)
          .meta({
            description: 'The files to process with the selected workflow.',
            examples: [['123']],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
