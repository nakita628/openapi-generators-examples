import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const workflowsUpdateStepRouter = t.router({
  getWorkflowsUpdateStep: t.procedure
    .input(
      v.object({
        workflow_step_edit_id: v.string(),
        inputs: v.optional(v.string()),
        outputs: v.optional(v.string()),
        step_name: v.optional(v.string()),
        step_image_url: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema }),
        v.description(
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
