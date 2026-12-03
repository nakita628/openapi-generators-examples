import { os } from '@orpc/server'
import * as v from 'valibot'
import { ShareRecipientsResponseSchema } from '../components'

export const postRecipientsSharesInvitesShareId = os
  .route({
    method: 'POST',
    path: '/recipients/shares/invites/{shareId}',
    tags: ['Recipients'],
    summary: 'Resend invitations to share recipients',
    description:
      'Resend invitations to one or all recipients attached to specified share. The most recent message that was sent for the share will be re-used for this email.\n\nYou can use [GET /shares/{id}](#operation/getShareById) to view the recipient list and message history for a share. Use [PATCH /shares/{id}](#operation/updateShareById) to add or remove recipients.',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(
    v.object({
      shareId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      recipientId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('ID number of recipient to send a new invitation to.'),
        ),
      ),
    }),
  )
  .output(ShareRecipientsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
