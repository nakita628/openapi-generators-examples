import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SignUpSchema } from '../components'

const t = initTRPC.create()

export const signUpsRouter = t.router({
  getSignUpsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SignUpSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSignUpsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of the guest attempting to sign up as used in your external systems or your previous authentication solution.\nThis will be copied to the resulting user when the sign-up is completed.',
            }),
          ),
          custom_action: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'If true, the sign-up will be marked as a custom action.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SignUpSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
