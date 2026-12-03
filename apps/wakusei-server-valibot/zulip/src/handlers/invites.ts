import { os } from '@orpc/server'
import * as v from 'valibot'
import { InviteSchema, JsonSuccessBaseSchema, JsonSuccessSchema } from '../components'

export const getInvites = os
  .route({
    method: 'GET',
    path: '/invites',
    tags: ['invites'],
    summary: 'Get all invitations',
    description:
      'Fetch all unexpired [invitations](/help/invite-new-users) (i.e. email\ninvitations and reusable invitation links) that can be managed by the user.\n\nNote that administrators can manage invitations that were created by other users.\n\n**Changes**: Prior to Zulip 8.0 (feature level 209), non-admin users could\nonly create email invitations, and therefore the response would never include\nreusable invitation links for these users.\n',
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvites = os
  .route({
    method: 'POST',
    path: '/invites',
    tags: ['invites'],
    summary: 'Send invitations',
    description:
      'Send [invitations](/help/invite-new-users) to specified email addresses.\n\n**Changes**: In Zulip 6.0 (feature level 126), the `invite_expires_in_days`\nparameter was removed and replaced by `invite_expires_in_minutes`.\n\nIn Zulip 5.0 (feature level 117), added support for passing `null` as\nthe `invite_expires_in_days` parameter to request an invitation that never\nexpires.\n\nIn Zulip 5.0 (feature level 96), the `invite_expires_in_days` parameter was\nadded which specified the number of days before the invitation would expire.\n',
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvitesMultiuse = os
  .route({
    method: 'POST',
    path: '/invites/multiuse',
    tags: ['invites'],
    summary: 'Create a reusable invitation link',
    description:
      'Create a [reusable invitation link](/help/invite-new-users#create-a-reusable-invitation-link)\nwhich can be used to invite new users to the organization.\n\n**Changes**: In Zulip 8.0 (feature level 209), added support for non-admin\nusers [with permission](/help/restrict-account-creation#change-who-can-send-invitations)\nto use this endpoint. Previously, it was restricted to administrators only.\n\nIn Zulip 6.0 (feature level 126), the `invite_expires_in_days`\nparameter was removed and replaced by `invite_expires_in_minutes`.\n\nIn Zulip 5.0 (feature level 117), added support for passing `null` as\nthe `invite_expires_in_days` parameter to request an invitation that never\nexpires.\n\nIn Zulip 5.0 (feature level 96), the `invite_expires_in_days` parameter was\nadded which specified the number of days before the invitation would expire.\n',
    successDescription: 'Success.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInvitesInviteId = os
  .route({
    method: 'DELETE',
    path: '/invites/{invite_id}',
    tags: ['invites'],
    summary: 'Revoke an email invitation',
    description:
      'Revoke an [email invitation](/help/invite-new-users#send-email-invitations).\n\nA user can only revoke [invitations that they can\nmanage](/help/invite-new-users#manage-pending-invitations).\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      invite_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInvitesMultiuseInviteId = os
  .route({
    method: 'DELETE',
    path: '/invites/multiuse/{invite_id}',
    tags: ['invites'],
    summary: 'Revoke a reusable invitation link',
    description:
      'Revoke a [reusable invitation link](/help/invite-new-users#create-a-reusable-invitation-link).\n\nA user can only revoke [invitations that they can\nmanage](/help/invite-new-users#manage-pending-invitations).\n\n**Changes**: Prior to Zulip 8.0 (feature level 209), only organization\nadministrators were able to create and revoke reusable invitation links.\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      invite_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvitesInviteIdResend = os
  .route({
    method: 'POST',
    path: '/invites/{invite_id}/resend',
    tags: ['invites'],
    summary: 'Resend an email invitation',
    description:
      'Resend an [email invitation](/help/invite-new-users#send-email-invitations).\n\nA user can only resend [invitations that they can\nmanage](/help/invite-new-users#manage-pending-invitations).\n',
    successDescription: 'Success.',
  })
  .input(
    v.object({
      invite_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
