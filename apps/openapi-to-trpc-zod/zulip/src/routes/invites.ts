import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InviteSchema, JsonSuccessBaseSchema, JsonSuccessSchema } from '../components'

const t = initTRPC.create()

export const invitesRouter = t.router({
  getInvites: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            invites: z
              .array(InviteSchema)
              .meta({
                description:
                  'An array of objects, each representing a single unexpired\n[invitation](/help/invite-new-users).\n',
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                result: 'success',
                msg: '',
                invites: [
                  {
                    email: 'example@zulip.com',
                    expiry_date: null,
                    id: 1,
                    invited: 1710606654,
                    invited_as: 200,
                    invited_by_user_id: 9,
                    notify_referrer_on_join: true,
                    is_multiuse: false,
                  },
                  {
                    expiry_date: 1711463862,
                    id: 1,
                    invited: 1710599862,
                    invited_as: 400,
                    invited_by_user_id: 9,
                    is_multiuse: true,
                    notify_referrer_on_join: true,
                    link_url: 'https://example.zulipchat.com/join/yddhtzk4jgl7rsmazc5fyyyy/',
                  },
                ],
              },
            ],
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvites: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
          })
          .meta({ examples: [{ msg: '', result: 'success' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitesMultiuse: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            invite_link: z
              .string()
              .meta({
                description:
                  'The URL of the [reusable invitation link](/help/invite-new-users#create-a-reusable-invitation-link)\nthat was created by this request.\n',
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                result: 'success',
                msg: '',
                invite_link: 'https://example.zulipchat.com/join/yddhtzk4jgl7rsmazc5fyyyy/',
              },
            ],
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInvitesInviteId: t.procedure
    .input(z.object({ invite_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInvitesMultiuseInviteId: t.procedure
    .input(z.object({ invite_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitesInviteIdResend: t.procedure
    .input(z.object({ invite_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
