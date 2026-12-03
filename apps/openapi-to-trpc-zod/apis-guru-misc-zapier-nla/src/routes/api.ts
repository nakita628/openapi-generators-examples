import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        exposed_app_action_id: z.string().regex(/^[A-Z0-9]{26}$/),
        instructions: z
          .string()
          .meta({ description: 'Plain english instructions. Provide as much detail as possible.' }),
        preview_only: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, we will not execute the action, but will return the params of the preview.',
          })
          .exactOptional(),
      }),
    )
    .output(ExecuteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
