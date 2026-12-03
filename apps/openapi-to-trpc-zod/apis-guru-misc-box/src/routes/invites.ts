import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InviteSchema } from '../components'

const t = initTRPC.create()

export const invitesRouter = t.router({
  postInvites: t.procedure
    .input(
      z.object({
        fields: z.array(z.string()).exactOptional(),
        actionable_by: z
          .looseObject({
            login: z
              .string()
              .meta({
                description: 'The login of the invited user',
                examples: ['john@example.com'],
              })
              .exactOptional(),
          })
          .refine((val) => ['id'].every((key) => key in val))
          .meta({ description: 'The user to invite' }),
        enterprise: z
          .object({
            id: z.string().meta({ description: 'The ID of the enterprise', examples: ['1232234'] }),
          })
          .meta({ description: 'The enterprise to invite the user to' }),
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
