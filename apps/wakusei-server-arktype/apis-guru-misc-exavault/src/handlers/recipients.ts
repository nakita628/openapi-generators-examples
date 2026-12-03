import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      shareId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'recipientId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'ID number of recipient to send a new invitation to.',
      ),
    }),
  )
  .output(ShareRecipientsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
