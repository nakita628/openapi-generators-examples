import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SignUpSchema } from '../components'

const t = initTRPC.create()

export const signUpsRouter = t.router({
  getSignUpsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SignUpSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSignUpsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        external_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the guest attempting to sign up as used in your external systems or your previous authentication solution.\nThis will be copied to the resulting user when the sign-up is completed.',
            ),
          ),
        ),
        custom_action: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('If true, the sign-up will be marked as a custom action.'),
          ),
        ),
      }),
    )
    .output(SignUpSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
