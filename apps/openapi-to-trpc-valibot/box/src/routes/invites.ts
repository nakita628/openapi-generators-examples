import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InviteSchema } from '../components'

const t = initTRPC.create()

export const invitesRouter = t.router({
  postInvites: t.procedure
    .input(
      v.object({
        fields: v.optional(v.array(v.string())),
        enterprise: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the enterprise.'),
              v.metadata({ examples: ['1232234'] }),
            ),
          }),
          v.description('The enterprise to invite the user to.'),
        ),
        actionable_by: v.pipe(
          v.pipe(
            v.looseObject({
              login: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The login of the invited user.'),
                  v.metadata({ examples: ['john@example.com'] }),
                ),
              ),
            }),
            v.check((input) => ['id'].every((key) => key in input)),
          ),
          v.description('The user to invite.'),
        ),
        is_auto_roll_in_enabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If set to `true`, the user is added to the enterprise\nautomatically after 14 days instead of having to accept the\ninvite. Only unmanaged users can be invited this way.\nAvailability depends on the enterprise's plan.",
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(InviteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitesInviteId: t.procedure
    .input(v.object({ invite_id: v.string(), fields: v.optional(v.array(v.string())) }))
    .output(InviteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
