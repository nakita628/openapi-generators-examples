import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ExecuteResponseSchema, ExposedActionResponseSchemaSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Check: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigurationLink: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Exposed: t.procedure.output(ExposedActionResponseSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ExposedExposedAppActionIdExecute: t.procedure
    .input(
      v.object({
        exposed_app_action_id: v.pipe(v.string(), v.regex(/^[A-Z0-9]{26}$/)),
        instructions: v.pipe(
          v.string(),
          v.description('Plain english instructions. Provide as much detail as possible.'),
        ),
        preview_only: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, we will not execute the action, but will return the params of the preview.',
          ),
        ),
      }),
    )
    .output(ExecuteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
