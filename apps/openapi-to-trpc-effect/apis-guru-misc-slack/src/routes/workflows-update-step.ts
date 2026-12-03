import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const workflowsUpdateStepRouter = t.router({
  getWorkflowsUpdateStep: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_step_edit_id: Schema.String,
          inputs: Schema.optionalKey(Schema.String),
          outputs: Schema.optionalKey(Schema.String),
          step_name: Schema.optionalKey(Schema.String),
          step_image_url: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
          description:
            'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
