import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      shareId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      recipientId: z
        .int32()
        .meta({ description: 'ID number of recipient to send a new invitation to.' })
        .exactOptional(),
    }),
  )
  .output(ShareRecipientsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
