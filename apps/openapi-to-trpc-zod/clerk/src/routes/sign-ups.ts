import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SignUpSchema } from '../components'

const t = initTRPC.create()

export const signUpsRouter = t.router({
  getSignUpsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(SignUpSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSignUpsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        external_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the guest attempting to sign up as used in your external systems or your previous authentication solution.\nThis will be copied to the resulting user when the sign-up is completed.',
          })
          .exactOptional(),
        custom_action: z
          .boolean()
          .nullable()
          .meta({ description: 'If true, the sign-up will be marked as a custom action.' })
          .exactOptional(),
      }),
    )
    .output(SignUpSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
