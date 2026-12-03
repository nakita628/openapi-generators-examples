import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InviteSchema, JsonSuccessBaseSchema, JsonSuccessSchema } from '../components'

const t = initTRPC.create()

export const invitesRouter = t.router({
  getInvites: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              invites: v.pipe(
                v.array(InviteSchema),
                v.description(
                  'An array of objects, each representing a single unexpired\n[invitation](/help/invite-new-users).\n',
                ),
              ),
            }),
          ),
          v.metadata({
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
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvites: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
            }),
          ),
          v.metadata({ examples: [{ msg: '', result: 'success' }] }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitesMultiuse: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              invite_link: v.pipe(
                v.string(),
                v.description(
                  'The URL of the [reusable invitation link](/help/invite-new-users#create-a-reusable-invitation-link)\nthat was created by this request.\n',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                result: 'success',
                msg: '',
                invite_link: 'https://example.zulipchat.com/join/yddhtzk4jgl7rsmazc5fyyyy/',
              },
            ],
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInvitesInviteId: t.procedure
    .input(v.object({ invite_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInvitesMultiuseInviteId: t.procedure
    .input(v.object({ invite_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInvitesInviteIdResend: t.procedure
    .input(v.object({ invite_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
