import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AutomateWorkflowsSchema } from '../components'

const t = initTRPC.create()

export const automateWorkflowsRouter = t.router({
  getAutomateWorkflows: t.procedure
    .input(
      v.object({
        folder_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        marker: v.optional(v.string()),
      }),
    )
    .output(AutomateWorkflowsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomateWorkflowsWorkflowIdStart: t.procedure
    .input(
      v.object({
        workflow_id: v.string(),
        workflow_action_id: v.pipe(
          v.string(),
          v.description('The callable action ID used to trigger the selected workflow.'),
          v.metadata({ examples: ['981'] }),
        ),
        file_ids: v.pipe(
          v.pipe(v.array(v.pipe(v.string(), v.metadata({ examples: ['123'] }))), v.minLength(1)),
          v.description('The files to process with the selected workflow.'),
          v.metadata({ examples: [['123']] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
