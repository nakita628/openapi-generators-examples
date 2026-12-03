import { os } from '@orpc/server'
import * as z from 'zod'
import { DeletedObjectSchema, InvitationSchema } from '../components'

export const getInvitations = os
  .route({
    method: 'GET',
    path: '/invitations',
    tags: ['Invitations'],
    summary: 'List all invitations',
    description:
      'Returns non-revoked invitations for your application, sorted by creation date.\nWithout `limit`, `offset` or `paginated=true`, returns at most 500 invitations.',
    successDescription: 'List of invitations',
  })
  .input(
    z.object({
      status: z.enum(['pending', 'accepted', 'revoked', 'expired']).exactOptional(),
      query: z.string().exactOptional(),
      email_address: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      order_by: z.string().default('-created_at').exactOptional(),
      paginated: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(z.array(InvitationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvitations = os
  .route({
    method: 'POST',
    path: '/invitations',
    tags: ['Invitations'],
    summary: 'Create an invitation',
    description:
      'Creates a new invitation for the given email address and sends the invitation email.\nKeep in mind that you cannot create an invitation if there is already one for the given email address.\nAlso, trying to create an invitation for an email address that already exists in your application will result to an error.',
    successDescription: 'Success',
  })
  .input(
    z.strictObject({
      email_address: z
        .string()
        .meta({ description: 'The email address the invitation will be sent to' }),
      public_metadata: z
        .any()
        .meta({
          description:
            "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
        })
        .exactOptional(),
      redirect_url: z
        .string()
        .meta({
          description:
            "Optional URL which specifies where to redirect the user once they click the invitation link.\nThis is only required if you have implemented a [custom flow](https://clerk.com/docs/authentication/invitations#custom-flow) and you're not using Clerk Hosted Pages or Clerk Components.",
        })
        .exactOptional(),
      notify: z
        .boolean()
        .nullable()
        .default(true)
        .meta({
          description:
            'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
        })
        .exactOptional(),
      ignore_existing: z
        .boolean()
        .nullable()
        .default(false)
        .meta({
          description:
            "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
        })
        .exactOptional(),
      expires_in_days: z
        .int()
        .min(1)
        .max(365)
        .nullable()
        .meta({
          description:
            'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
        })
        .exactOptional(),
      template_slug: z
        .enum(['invitation', 'waitlist_invitation'])
        .meta({ description: 'The slug of the email template to use for the invitation email.' })
        .exactOptional(),
    }),
  )
  .output(InvitationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvitationsBulk = os
  .route({
    method: 'POST',
    path: '/invitations/bulk',
    tags: ['Invitations'],
    summary: 'Create multiple invitations',
    description:
      'Use this API operation to create multiple invitations for the provided email addresses. You can choose to send the\ninvitations as emails by setting the `notify` parameter to `true`. There cannot be an existing invitation for any\nof the email addresses you provide unless you set `ignore_existing` to `true` for specific email addresses. Please\nnote that there must be no existing user for any of the email addresses you provide, and this rule cannot be bypassed.\n\nThis endpoint is limited to a maximum of 10 invitations per API call. If you need to send more invitations, please make multiple requests.',
    successDescription: 'List of invitations',
  })
  .input(
    z
      .array(
        z.strictObject({
          email_address: z
            .string()
            .meta({ description: 'The email address the invitation will be sent to' }),
          public_metadata: z
            .any()
            .nullable()
            .meta({
              description:
                "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
            })
            .exactOptional(),
          redirect_url: z
            .string()
            .nullable()
            .meta({
              description:
                'The URL where the user is redirected upon visiting the invitation link, where they can accept the invitation. Required if you have implemented a [custom flow for handling application invitations](/docs/custom-flows/invitations).',
            })
            .exactOptional(),
          notify: z
            .boolean()
            .nullable()
            .default(true)
            .meta({
              description:
                'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to true.',
            })
            .exactOptional(),
          ignore_existing: z
            .boolean()
            .nullable()
            .default(false)
            .meta({
              description:
                "Whether an invitation should be created if there is already an existing invitation for this email\naddress, or it's claimed by another user.",
            })
            .exactOptional(),
          expires_in_days: z
            .int()
            .min(1)
            .max(365)
            .nullable()
            .meta({
              description:
                'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
            })
            .exactOptional(),
          template_slug: z
            .enum(['invitation', 'waitlist_invitation'])
            .default('invitation')
            .meta({
              description: 'The slug of the email template to use for the invitation email.',
            })
            .exactOptional(),
        }),
      )
      .min(1)
      .max(10),
  )
  .output(z.array(InvitationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInvitationsInvitationId = os
  .route({
    method: 'DELETE',
    path: '/invitations/{invitation_id}',
    tags: ['Invitations'],
    summary: 'Delete an invitation',
    description:
      'Permanently deletes the given invitation and the copies of the invitation email Clerk stored for its recipient.\nUnlike revoking, deleting removes the invitation record itself, which helps honor a data erasure request from someone who was invited but never signed up.\nOther records that contain the same email address, such as users or organization invitations, are not affected.\nInvitations of any status can be deleted.',
    successDescription: 'Deleted Object',
  })
  .input(z.object({ invitation_id: z.string() }))
  .output(DeletedObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInvitationsInvitationIdRevoke = os
  .route({
    method: 'POST',
    path: '/invitations/{invitation_id}/revoke',
    tags: ['Invitations'],
    summary: 'Revokes an invitation',
    description:
      "Revokes the given invitation.\nRevoking an invitation will prevent the user from using the invitation link that was sent to them.\nHowever, it doesn't prevent the user from signing up if they follow the sign up flow.\nOnly active (i.e. non-revoked) invitations can be revoked.",
    successDescription: 'Success',
  })
  .input(z.object({ invitation_id: z.string() }))
  .output(
    z.intersection(
      InvitationSchema,
      z.object({
        revoked: z
          .literal(true)
          .meta({ examples: [true] })
          .exactOptional(),
        status: z
          .literal('revoked')
          .meta({ examples: ['revoked'] })
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
