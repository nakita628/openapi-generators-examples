import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ExecuteResponseSchema, ExposedActionResponseSchemaSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Check: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigurationLink: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Exposed: t.procedure
    .output(Schema.toStandardSchemaV1(ExposedActionResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ExposedExposedAppActionIdExecute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exposed_app_action_id: Schema.String.check(Schema.isPattern(/^[A-Z0-9]{26}$/)),
          instructions: Schema.String.annotate({
            description: 'Plain english instructions. Provide as much detail as possible.',
          }),
          preview_only: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'If true, we will not execute the action, but will return the params of the preview.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExecuteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
