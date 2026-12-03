import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const workflowsStepFailedRouter = t.router({
  getWorkflowsStepFailed: t.procedure
    .input(z.object({ workflow_step_execute_id: z.string(), error: z.string() }))
    .output(
      z
        .looseObject({ ok: DefsOkTrueSchema })
        .meta({
          description:
            'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
