import * as z from 'zod'

export const AccountIdSchema = z.string()

export type AccountIdSchema = z.infer<typeof AccountIdSchema>

export const EventTypeSchema = z
  .enum(['account', 'messageStatus', 'messageIncoming'])
  .meta({ examples: ['message'] })

export type EventTypeSchema = z.infer<typeof EventTypeSchema>

export const AccountEventSchema = z.object({
  accountId: AccountIdSchema.exactOptional(),
  type: EventTypeSchema.exactOptional(),
})

export type AccountEventSchema = z.infer<typeof AccountEventSchema>

export const AccountEventPayloadSchema = z.object({ balance: z.number().exactOptional() })

export type AccountEventPayloadSchema = z.infer<typeof AccountEventPayloadSchema>

export const AttributeFilterSchema = z.object({
  comparator: z.enum(['=', '<', '<=', '>', '>=', '!=']).exactOptional(),
  name: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type AttributeFilterSchema = z.infer<typeof AttributeFilterSchema>

export const CampaignSchema = z.object({ id: z.string().exactOptional() })

export type CampaignSchema = z.infer<typeof CampaignSchema>

export const CampaignRequestSchema = z.object({
  filters: z
    .object({
      attributes: z.array(z.string()).exactOptional(),
      contacts: z.array(z.string()).exactOptional(),
      tags: z.array(z.string()).exactOptional(),
    })
    .exactOptional(),
  template: z.string().exactOptional(),
  trigger: z
    .object({
      code: z
        .enum(['M', 'S', 'FU'])
        .meta({
          description:
            'Campaign type specifies how it sources contacts and what event triggers its execution  Sort order\n  * `M` - Manual\n  * `S` - Scheduled\n  * `FU` - File Upload\n',
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type CampaignRequestSchema = z.infer<typeof CampaignRequestSchema>

export const CampaignResponseSchema = z.object({
  data: CampaignSchema.exactOptional(),
  success: z.boolean().exactOptional(),
})

export type CampaignResponseSchema = z.infer<typeof CampaignResponseSchema>

export const PaginatedResponseSchema = z.object({
  error: z
    .object({ code: z.string().exactOptional(), message: z.string().exactOptional() })
    .exactOptional(),
  pagination: z
    .object({
      limit: z.int().exactOptional(),
      offset: z.int().exactOptional(),
      totalCount: z.int().exactOptional(),
    })
    .exactOptional(),
  success: z.boolean().exactOptional(),
})

export type PaginatedResponseSchema = z.infer<typeof PaginatedResponseSchema>

export const CampaignsResponseSchema = z.intersection(
  PaginatedResponseSchema,
  z.object({ data: z.array(CampaignSchema).exactOptional() }),
)

export type CampaignsResponseSchema = z.infer<typeof CampaignsResponseSchema>

export const ContactIdentifiersSchema = z.object({
  email: z
    .string()
    .meta({ examples: ['chris@sakari.io'] })
    .exactOptional(),
  firstName: z
    .string()
    .meta({ examples: ['Chris'] })
    .exactOptional(),
  id: z.string().exactOptional(),
  lastName: z
    .string()
    .meta({ examples: ['Bloggs'] })
    .exactOptional(),
  mobile: z
    .object({
      country: z.string().exactOptional(),
      number: z
        .string()
        .meta({ examples: ['123-456-7890'] })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ContactIdentifiersSchema = z.infer<typeof ContactIdentifiersSchema>

export const TagSchema = z.object({
  tag: z.string().exactOptional(),
  visible: z.boolean().exactOptional(),
})

export type TagSchema = z.infer<typeof TagSchema>

export const ContactRequestSchema = z.intersection(
  ContactIdentifiersSchema,
  z.object({ attributes: z.object({}).exactOptional(), tags: z.array(TagSchema).exactOptional() }),
)

export type ContactRequestSchema = z.infer<typeof ContactRequestSchema>

export const UpdatedSchema = z.object({
  at: z.iso.datetime({ offset: true }).exactOptional(),
  by: z
    .object({
      firstName: z
        .string()
        .meta({ examples: ['Joe'] })
        .exactOptional(),
      id: z.string().exactOptional(),
      lastName: z
        .string()
        .meta({ examples: ['Bloggs'] })
        .exactOptional(),
    })
    .exactOptional(),
})

export type UpdatedSchema = z.infer<typeof UpdatedSchema>

export const ErrorSchema = z.object({
  code: z
    .string()
    .meta({ examples: ['CONT-010'] })
    .exactOptional(),
  description: z
    .string()
    .meta({ examples: ['Contact has requested no further communication'] })
    .exactOptional(),
})

export type ErrorSchema = z.infer<typeof ErrorSchema>

export const ContactSchema = z.intersection(
  ContactRequestSchema,
  z.object({
    created: UpdatedSchema.exactOptional(),
    error: ErrorSchema.exactOptional(),
    updated: UpdatedSchema.exactOptional(),
    valid: z.boolean().exactOptional(),
  }),
)

export type ContactSchema = z.infer<typeof ContactSchema>

export const ContactResponseSchema = z.object({
  data: ContactSchema.exactOptional(),
  success: z.boolean().default(true).exactOptional(),
})

export type ContactResponseSchema = z.infer<typeof ContactResponseSchema>

export const ContactUploadResponseSchema = z.object({
  data: z
    .object({
      contacts: z.array(ContactSchema).meta({ description: 'Uploaded contacts' }).exactOptional(),
      errors: z
        .array(ContactSchema)
        .meta({ description: 'Contacts that failed validation' })
        .exactOptional(),
      inserted: z.int().exactOptional(),
      submitted: z.int().exactOptional(),
      success: z.int().exactOptional(),
      updated: z.int().exactOptional(),
    })
    .exactOptional(),
  success: z.boolean().default(true).exactOptional(),
})

export type ContactUploadResponseSchema = z.infer<typeof ContactUploadResponseSchema>

export const ContactsResponseSchema = z.intersection(
  PaginatedResponseSchema,
  z.object({ data: z.array(ContactSchema).exactOptional() }),
)

export type ContactsResponseSchema = z.infer<typeof ContactsResponseSchema>

export const MessageSchema = z.object({
  contact: ContactIdentifiersSchema.exactOptional(),
  conversation: z.object({ id: z.string().exactOptional() }).exactOptional(),
  created: UpdatedSchema.exactOptional(),
  error: ErrorSchema.exactOptional(),
  id: z.string().exactOptional(),
  media: z
    .array(
      z.object({
        filename: z.string().exactOptional(),
        type: z.string().exactOptional(),
        url: z.string().exactOptional(),
      }),
    )
    .meta({ description: 'List of media objects attached to message' })
    .exactOptional(),
  message: z.string().exactOptional(),
  outgoing: z.boolean().exactOptional(),
  phoneNumber: z
    .string()
    .meta({ examples: ['+1234567890'] })
    .exactOptional(),
  price: z.number().exactOptional(),
  read: z.boolean().exactOptional(),
  segments: z.number().exactOptional(),
  status: z.string().exactOptional(),
  template: z.string().exactOptional(),
  updated: UpdatedSchema.exactOptional(),
})

export type MessageSchema = z.infer<typeof MessageSchema>

export const PhoneNumberSchema = z.object({
  active: z.boolean().exactOptional(),
  country: z.string().exactOptional(),
  number: z.string().exactOptional(),
})

export type PhoneNumberSchema = z.infer<typeof PhoneNumberSchema>

export const ConversationSchema = z.object({
  closed: z.boolean().exactOptional(),
  contact: ContactIdentifiersSchema.exactOptional(),
  created: UpdatedSchema.exactOptional(),
  id: z.string().exactOptional(),
  lastMessage: MessageSchema.exactOptional(),
  phoneNumber: PhoneNumberSchema.exactOptional(),
  unread: z.array(z.string()).exactOptional(),
  updated: UpdatedSchema.exactOptional(),
})

export type ConversationSchema = z.infer<typeof ConversationSchema>

export const ConversationResponseSchema = z.object({
  data: ConversationSchema.exactOptional(),
  success: z.boolean().exactOptional(),
})

export type ConversationResponseSchema = z.infer<typeof ConversationResponseSchema>

export const ConversationsResponseSchema = z.intersection(
  PaginatedResponseSchema,
  z.object({ data: z.array(ConversationSchema).exactOptional() }),
)

export type ConversationsResponseSchema = z.infer<typeof ConversationsResponseSchema>

export const ErrorResponseSchema = z.object({
  error: z
    .object({
      code: z
        .string()
        .meta({ examples: ['CONV-001'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Invalid conversation id'] })
        .exactOptional(),
    })
    .exactOptional(),
  success: z
    .boolean()
    .default(false)
    .meta({ examples: [false] })
    .exactOptional(),
})

export type ErrorResponseSchema = z.infer<typeof ErrorResponseSchema>

export const MessageEventPayloadSchema = z.object({
  contact: ContactIdentifiersSchema.exactOptional(),
  error: z.string().exactOptional(),
  message: z.string().exactOptional(),
  status: z.string().exactOptional(),
})

export type MessageEventPayloadSchema = z.infer<typeof MessageEventPayloadSchema>

export const EventSchema = z.object({
  accountId: AccountIdSchema.exactOptional(),
  data: z.xor([AccountEventPayloadSchema, MessageEventPayloadSchema]).exactOptional(),
  eventId: z.string().exactOptional(),
  type: EventTypeSchema.exactOptional(),
})

export type EventSchema = z.infer<typeof EventSchema>

export const MessageResponseSchema = z.object({
  data: MessageSchema.exactOptional(),
  success: z.boolean().exactOptional(),
})

export type MessageResponseSchema = z.infer<typeof MessageResponseSchema>

export const MessagesResponseSchema = z.intersection(
  PaginatedResponseSchema,
  z.object({ data: z.array(MessageSchema).exactOptional() }),
)

export type MessagesResponseSchema = z.infer<typeof MessagesResponseSchema>

export const SendMessagesRequestSchema = z.object({
  contacts: z.array(ContactRequestSchema).exactOptional(),
  conversationStrategy: z.string().exactOptional(),
  conversations: z
    .array(z.string())
    .meta({ description: 'List of conversation ids to send messages to' })
    .exactOptional(),
  filters: z
    .object({
      attributes: z.array(z.object({})).exactOptional(),
      tags: z.array(z.string()).exactOptional(),
    })
    .exactOptional(),
  media: z
    .array(z.object({ url: z.string().exactOptional() }))
    .meta({ description: 'List of media objects to attach to message' })
    .exactOptional(),
  phoneNumberFilter: z
    .object({ group: z.object({ id: z.string().exactOptional() }).exactOptional() })
    .exactOptional(),
  template: z.string().exactOptional(),
  type: z.enum(['SMS', 'MMS']).exactOptional(),
})

export type SendMessagesRequestSchema = z.infer<typeof SendMessagesRequestSchema>

export const SendMessagesResponseSchema = z.object({
  data: z
    .object({
      estimatedPrice: z.number().exactOptional(),
      invalid: z.array(ContactSchema).exactOptional(),
      jobId: z.string().exactOptional(),
      messages: z.array(MessageSchema).exactOptional(),
      requested: z.int().exactOptional(),
      valid: z.int().exactOptional(),
    })
    .exactOptional(),
})

export type SendMessagesResponseSchema = z.infer<typeof SendMessagesResponseSchema>

export const ShareFileResponseSchema = z.object({
  data: z
    .object({
      expires: z.iso.datetime({ offset: true }).exactOptional(),
      link: z.string().exactOptional(),
    })
    .exactOptional(),
  success: z.boolean().exactOptional(),
})

export type ShareFileResponseSchema = z.infer<typeof ShareFileResponseSchema>

export const TemplateRequestSchema = z.object({
  name: z.string().exactOptional(),
  template: z
    .string()
    .meta({ examples: ['Hi {{{firstName}}}. Grab 20% off today only at ABC Shoes'] })
    .exactOptional(),
  type: z
    .enum(['SMS', 'Web'])
    .meta({ examples: ['SMS'] })
    .exactOptional(),
})

export type TemplateRequestSchema = z.infer<typeof TemplateRequestSchema>

export const TemplateSchema = z.intersection(
  TemplateRequestSchema,
  z.object({ id: z.string().exactOptional() }),
)

export type TemplateSchema = z.infer<typeof TemplateSchema>

export const TemplateResponseSchema = z.object({
  data: TemplateSchema.exactOptional(),
  success: z.boolean().exactOptional(),
})

export type TemplateResponseSchema = z.infer<typeof TemplateResponseSchema>

export const TemplatesResponseSchema = z.intersection(
  PaginatedResponseSchema,
  z.object({ data: z.array(TemplateSchema).exactOptional() }),
)

export type TemplatesResponseSchema = z.infer<typeof TemplatesResponseSchema>

export const TokenRequestSchema = z.object({
  client_id: z
    .string()
    .meta({ examples: ['00000000-0000-0000-0000-00000000000'] })
    .exactOptional(),
  client_secret: z
    .string()
    .meta({ examples: ['00000000-0000-0000-0000-00000000000'] })
    .exactOptional(),
  grant_type: z
    .string()
    .meta({ examples: ['client_credentials'] })
    .exactOptional(),
})

export type TokenRequestSchema = z.infer<typeof TokenRequestSchema>

export const TokenResponseSchema = z.object({
  access_token: z.string().exactOptional(),
  token_type: z.string().exactOptional(),
})

export type TokenResponseSchema = z.infer<typeof TokenResponseSchema>

export const WebhookSchema = z.object({
  eventTypes: z
    .array(
      z.enum([
        'message-received',
        'message-status',
        'message-sent',
        'conversation-closed',
        'contact-created',
        'contact-updated',
        'contact-removed',
      ]),
    )
    .exactOptional(),
  url: z.string().exactOptional(),
})

export type WebhookSchema = z.infer<typeof WebhookSchema>

export const WebhookResponseSchema = z.object({
  data: WebhookSchema.exactOptional(),
  success: z.boolean().exactOptional(),
})

export type WebhookResponseSchema = z.infer<typeof WebhookResponseSchema>

export const WebhooksResponseSchema = z.intersection(
  PaginatedResponseSchema,
  z.object({ data: z.array(WebhookSchema).exactOptional() }),
)

export type WebhooksResponseSchema = z.infer<typeof WebhooksResponseSchema>
