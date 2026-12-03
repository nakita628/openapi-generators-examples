import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDeliveryIssues = os
  .route({
    method: 'GET',
    path: '/delivery-issues',
    tags: ['Delivery Issues'],
    summary: 'Get Delivery Issues',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDeliveryIssues = os
  .route({
    method: 'POST',
    path: '/delivery-issues',
    tags: ['Delivery Issues'],
    summary: 'Create Delivery Issue',
  })
  .input(
    type({
      'client_comments?': type('string').describe("The user's comments."),
      description: type('string').describe('The description of the message.'),
      email_address: type('string').describe("The user's email address."),
      message_id: type('string').describe('The message id of the message.'),
      type: type('string').describe(
        'The type of message, must be one of the following values: `SMS`, `MMS`, `VOICE`, `EMAIL_MARKETING`, `EMAIL_TRANSACTIONAL`, `FAX`, `POST`.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
