import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const workflowsUpdateStepRouter = t.router({
  getWorkflowsUpdateStep: t.procedure
    .input(
      z.object({
        workflow_step_edit_id: z.string(),
        inputs: z.string().exactOptional(),
        outputs: z.string().exactOptional(),
        step_name: z.string().exactOptional(),
        step_image_url: z.string().exactOptional(),
      }),
    )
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
