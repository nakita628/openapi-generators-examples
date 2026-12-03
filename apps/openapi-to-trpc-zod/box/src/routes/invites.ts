import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InviteSchema } from '../components'

const t = initTRPC.create()

export const invitesRouter = t.router({
  postInvites: t.procedure
    .input(
      z.object({
        fields: z.array(z.string()).exactOptional(),
        enterprise: z
          .object({
            id: z
              .string()
              .meta({ description: 'The ID of the enterprise.', examples: ['1232234'] }),
          })
          .meta({ description: 'The enterprise to invite the user to.' }),
        actionable_by: z
          .looseObject({
            login: z
              .string()
              .meta({
                description: 'The login of the invited user.',
                examples: ['john@example.com'],
              })
              .exactOptional(),
          })
          .refine((val) => ['id'].every((key) => key in val))
          .meta({ description: 'The user to invite.' }),
        is_auto_roll_in_enabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              "If set to `true`, the user is added to the enterprise\nautomatically after 14 days instead of having to accept the\ninvite. Only unmanaged users can be invited this way.\nAvailability depends on the enterprise's plan.",
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(InviteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitesInviteId: t.procedure
    .input(z.object({ invite_id: z.string(), fields: z.array(z.string()).exactOptional() }))
    .output(InviteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
