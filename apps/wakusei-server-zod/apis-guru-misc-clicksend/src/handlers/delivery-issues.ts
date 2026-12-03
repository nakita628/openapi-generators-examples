import { os } from '@orpc/server'
import * as z from 'zod'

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
    z
      .object({
        client_comments: z.string().meta({ description: "The user's comments." }).exactOptional(),
        description: z.string().meta({ description: 'The description of the message.' }),
        email_address: z.string().meta({ description: "The user's email address." }),
        message_id: z.string().meta({ description: 'The message id of the message.' }),
        type: z
          .string()
          .meta({
            description:
              'The type of message, must be one of the following values: `SMS`, `MMS`, `VOICE`, `EMAIL_MARKETING`, `EMAIL_TRANSACTIONAL`, `FAX`, `POST`.',
          }),
      })
      .meta({
        examples: [
          {
            client_comments: 'test',
            description: 'This is a test',
            email_address: 'john_doe@user.com',
            message_id: 'B388828B-AD46-4366-8AD3-0305FF5E3FE5',
            type: 'SMS',
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
