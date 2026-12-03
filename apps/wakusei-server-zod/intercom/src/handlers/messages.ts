import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateMessageRequestSchema,
  MessageSchema,
  WhatsappMessageStatusListSchema,
  WhatsappMessageStatusSchema,
} from '../components'

export const postMessages = os
  .route({
    method: 'POST',
    path: '/messages',
    tags: ['Messages'],
    summary: 'Create a message',
    description:
      'You can create a message that has been initiated by an admin. The conversation can be either an in-app message, an email or whatsapp.\n\n> 🚧 Sending for visitors\n>\n> There can be a short delay between when a contact is created and when a contact becomes available to be messaged through the API. A 404 Not Found error will be returned in this case.\n\nThis will return the Message model that has been created.\n\n> 🚧 Retrieving Associated Conversations\n>\n> For in-app and email messages, there will be no conversation present until the contact responds. Once they do, you will have to search for a contact\'s conversations with the id of the message.\n>\n> For `whatsapp` messages, the conversation is created when the message is sent, and its id is returned as `conversation_id`.\n\n{% admonition type="warning" name="Messages from contacts" %}\n`from` should be an admin. A request with a user or lead as `from` is not rejected: it creates a conversation initiated by that contact, as the Create a conversation endpoint (`POST /conversations`) does, and the `to`, `cc` and `bcc` fields are ignored. To create a conversation initiated by a contact, use `POST /conversations`.\n{% /admonition %}\n',
    successDescription: 'admin message created',
  })
  .input(CreateMessageRequestSchema)
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagesWhatsappStatus = os
  .route({
    method: 'GET',
    path: '/messages/whatsapp/status',
    tags: ['Messages', 'WhatsApp'],
    summary: 'Retrieve WhatsApp message delivery status',
    description:
      'Retrieves the delivery status of a specific WhatsApp message by its message ID.\n\n\nReturns the current status, conversation details, and any error information if the message failed to deliver.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ message_id: z.string() }))
  .output(WhatsappMessageStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagesStatus = os
  .route({
    method: 'GET',
    path: '/messages/status',
    tags: ['Messages', 'WhatsApp'],
    summary: 'Get statuses of all messages sent based on the specified ruleset_id',
    description:
      'Retrieves statuses of messages sent from the Outbound module. Currently, this API only supports WhatsApp messages.\n\n\nThis endpoint returns paginated status events for WhatsApp messages sent via the Outbound module, providing\ninformation about delivery state and related message details.\n',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      ruleset_id: z.string(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(100),
        )
        .default(50)
        .exactOptional(),
      starting_after: z.string().exactOptional(),
    }),
  )
  .output(WhatsappMessageStatusListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
