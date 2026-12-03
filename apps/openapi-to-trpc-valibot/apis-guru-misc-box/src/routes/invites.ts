import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InviteSchema } from '../components'

const t = initTRPC.create()

export const invitesRouter = t.router({
  postInvites: t.procedure
    .input(
      v.object({
        fields: v.optional(v.array(v.string())),
        actionable_by: v.pipe(
          v.pipe(
            v.looseObject({
              login: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The login of the invited user'),
                  v.metadata({ examples: ['john@example.com'] }),
                ),
              ),
            }),
            v.check((input) => ['id'].every((key) => key in input)),
          ),
          v.description('The user to invite'),
        ),
        enterprise: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the enterprise'),
              v.metadata({ examples: ['1232234'] }),
            ),
          }),
          v.description('The enterprise to invite the user to'),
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
