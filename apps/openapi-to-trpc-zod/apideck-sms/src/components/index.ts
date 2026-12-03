import * as z from 'zod'

export const BadRequestResponseSchema = z.object({
  detail: z
    .union([
      z.string().meta({ examples: ['Missing property foobar'] }),
      z.object({}).meta({ examples: [{ missing: [{ foobar: 'required' }] }] }),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Bad Request'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid Params'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#requestvalidationerror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [400] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['RequestValidationError'] })
    .exactOptional(),
})

export type BadRequestResponseSchema = z.infer<typeof BadRequestResponseSchema>

export const UnifiedIdSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The unique identifier of the resource',
      examples: ['12345'],
      readOnly: true,
    }),
})

export type UnifiedIdSchema = z.infer<typeof UnifiedIdSchema>

export const CreateMessageResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Messages'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['twilio'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateMessageResponseSchema = z.infer<typeof CreateMessageResponseSchema>

export const CurrencySchema = z
  .enum([
    'UNKNOWN_CURRENCY',
    'AED',
    'AFN',
    'ALL',
    'AMD',
    'ANG',
    'AOA',
    'ARS',
    'AUD',
    'AWG',
    'AZN',
    'BAM',
    'BBD',
    'BDT',
    'BGN',
    'BHD',
    'BIF',
    'BMD',
    'BND',
    'BOB',
    'BOV',
    'BRL',
    'BSD',
    'BTN',
    'BWP',
    'BYR',
    'BZD',
    'CAD',
    'CDF',
    'CHE',
    'CHF',
    'CHW',
    'CLF',
    'CLP',
    'CNY',
    'COP',
    'COU',
    'CRC',
    'CUC',
    'CUP',
    'CVE',
    'CZK',
    'DJF',
    'DKK',
    'DOP',
    'DZD',
    'EGP',
    'ERN',
    'ETB',
    'EUR',
    'FJD',
    'FKP',
    'GBP',
    'GEL',
    'GHS',
    'GIP',
    'GMD',
    'GNF',
    'GTQ',
    'GYD',
    'HKD',
    'HNL',
    'HRK',
    'HTG',
    'HUF',
    'IDR',
    'ILS',
    'INR',
    'IQD',
    'IRR',
    'ISK',
    'JMD',
    'JOD',
    'JPY',
    'KES',
    'KGS',
    'KHR',
    'KMF',
    'KPW',
    'KRW',
    'KWD',
    'KYD',
    'KZT',
    'LAK',
    'LBP',
    'LKR',
    'LRD',
    'LSL',
    'LTL',
    'LVL',
    'LYD',
    'MAD',
    'MDL',
    'MGA',
    'MKD',
    'MMK',
    'MNT',
    'MOP',
    'MRO',
    'MUR',
    'MVR',
    'MWK',
    'MXN',
    'MXV',
    'MYR',
    'MZN',
    'NAD',
    'NGN',
    'NIO',
    'NOK',
    'NPR',
    'NZD',
    'OMR',
    'PAB',
    'PEN',
    'PGK',
    'PHP',
    'PKR',
    'PLN',
    'PYG',
    'QAR',
    'RON',
    'RSD',
    'RUB',
    'RWF',
    'SAR',
    'SBD',
    'SCR',
    'SDG',
    'SEK',
    'SGD',
    'SHP',
    'SLL',
    'SOS',
    'SRD',
    'SSP',
    'STD',
    'SVC',
    'SYP',
    'SZL',
    'THB',
    'TJS',
    'TMT',
    'TND',
    'TOP',
    'TRC',
    'TRY',
    'TTD',
    'TWD',
    'TZS',
    'UAH',
    'UGX',
    'USD',
    'USN',
    'USS',
    'UYI',
    'UYU',
    'UZS',
    'VEF',
    'VND',
    'VUV',
    'WST',
    'XAF',
    'XAG',
    'XAU',
    'XBA',
    'XBB',
    'XBC',
    'XBD',
    'XCD',
    'XDR',
    'XOF',
    'XPD',
    'XPF',
    'XPT',
    'XTS',
    'XXX',
    'YER',
    'ZAR',
    'ZMK',
    'ZMW',
    'BTC',
    'ETH',
  ])
  .nullable()
  .meta({
    description:
      'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
    examples: ['USD'],
  })

export type CurrencySchema = z.infer<typeof CurrencySchema>

export const CustomFieldSchema = z.strictObject({
  description: z
    .string()
    .meta({ description: 'More information about the custom field', examples: ['Employee Level'] })
    .exactOptional(),
  id: z.string().meta({ examples: ['2389328923893298'] }),
  name: z
    .string()
    .meta({ description: 'Name of the custom field.', examples: ['employee_level'] })
    .exactOptional(),
  value: z
    .union([
      z
        .string()
        .nullable()
        .meta({ examples: ['Uses Salesforce and Marketo'] }),
      z
        .number()
        .nullable()
        .meta({ examples: [10] }),
      z
        .boolean()
        .nullable()
        .meta({ examples: [true] }),
      z.array(z.string()),
    ])
    .exactOptional(),
})

export type CustomFieldSchema = z.infer<typeof CustomFieldSchema>

export const DeleteMessageResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['delete'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Messages'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['twilio'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteMessageResponseSchema = z.infer<typeof DeleteMessageResponseSchema>

export const EmailSchema = z.strictObject({
  email: z
    .email()
    .min(1)
    .meta({ examples: ['elon@musk.com'] }),
  id: z
    .string()
    .meta({ examples: ['123'] })
    .exactOptional(),
  type: z
    .enum(['primary', 'secondary', 'work', 'personal', 'billing', 'other'])
    .meta({ examples: ['primary'] })
    .exactOptional(),
})

export type EmailSchema = z.infer<typeof EmailSchema>

export const MessageSchema = z.strictObject({
  body: z
    .string()
    .max(1600)
    .meta({ description: 'The message text.', examples: ['Hi! How are you doing?'] }),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time when the object was created.',
      examples: ['2020-09-30T07:43:32.000Z'],
      readOnly: true,
    })
    .exactOptional(),
  created_by: z
    .string()
    .nullable()
    .meta({ description: 'The user who created the object.', examples: ['12345'], readOnly: true })
    .exactOptional(),
  direction: z
    .enum(['inbound', 'outbound-api', 'outbound-call', 'outbound-reply', 'unknown'])
    .meta({
      description: 'The direction of the message.',
      examples: ['outbound-api'],
      readOnly: true,
    })
    .exactOptional(),
  error: z
    .object({
      code: z
        .string()
        .meta({
          description:
            'The error_code provides more information about the failure. If the message was successful, this value is null',
          examples: ['X1'],
          readOnly: true,
        })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Something went wrong'], readOnly: true })
        .exactOptional(),
    })
    .meta({
      description: 'The error returned if your message status is failed or undelivered.',
      examples: [{ code: 'X1', message: 'Something went wrong' }],
      readOnly: true,
    })
    .exactOptional(),
  from: z
    .string()
    .meta({
      description: 'The phone number that initiated the message.',
      examples: ['+15017122661'],
    }),
  id: z
    .string()
    .meta({
      description: 'A unique identifier for an object.',
      examples: ['12345'],
      readOnly: true,
    })
    .exactOptional(),
  messaging_service_id: z
    .string()
    .meta({
      description:
        'The ID of the Messaging Service used with the message. In case of Plivo this links to the Powerpack ID.',
      examples: ['123456'],
    })
    .exactOptional(),
  number_of_media_files: z
    .int()
    .meta({
      description: 'The number of media files associated with the message.',
      examples: [1],
      readOnly: true,
    })
    .exactOptional(),
  number_of_units: z
    .int()
    .meta({
      description:
        'The number of units that make up the complete message. Messages can be split up due to the constraints of the message size.',
      examples: [1],
      readOnly: true,
    })
    .exactOptional(),
  price: z
    .object({
      currency: CurrencySchema.exactOptional(),
      per_unit: z
        .string()
        .meta({ description: '', examples: ['0.01'], readOnly: true })
        .exactOptional(),
      total_amount: z
        .string()
        .meta({ description: '', examples: ['0.01'], readOnly: true })
        .exactOptional(),
    })
    .meta({
      description: 'Price of the message.',
      examples: [{ currency: 'USD', per_unit: '0.01', total_amount: '0.01' }],
      readOnly: true,
    })
    .exactOptional(),
  reference: z
    .string()
    .meta({ description: 'A client reference.', examples: ['CUST001'] })
    .exactOptional(),
  scheduled_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The scheduled date and time of the message.',
      examples: ['2020-09-30T07:43:32.000Z'],
    })
    .exactOptional(),
  sent_at: z.iso
    .datetime({ offset: true })
    .meta({
      description: 'The date and time that the message was sent',
      examples: ['2020-09-30T07:43:32.000Z'],
      readOnly: true,
    })
    .exactOptional(),
  status: z
    .enum([
      'accepted',
      'scheduled',
      'canceled',
      'queued',
      'sending',
      'sent',
      'failed',
      'delivered',
      'undelivered',
      'receiving',
      'received',
      'read',
    ])
    .meta({
      description: 'Status of the delivery of the message.',
      examples: ['sent'],
      readOnly: true,
    })
    .exactOptional(),
  subject: z
    .string()
    .meta({ examples: ['Picture'] })
    .exactOptional(),
  to: z
    .string()
    .meta({
      description: 'The phone number that received the message.',
      examples: ['+15017122662'],
    }),
  type: z
    .enum(['sms', 'mms'])
    .meta({
      description: 'Set to sms for SMS messages and mms for MMS messages.',
      examples: ['sms'],
    })
    .exactOptional(),
  updated_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description: 'The date and time when the object was last updated.',
      examples: ['2020-09-30T07:43:32.000Z'],
      readOnly: true,
    })
    .exactOptional(),
  updated_by: z
    .string()
    .nullable()
    .meta({
      description: 'The user who last updated the object.',
      examples: ['12345'],
      readOnly: true,
    })
    .exactOptional(),
  webhook_url: z
    .string()
    .meta({
      description: 'Define a webhook to receive delivery notifications.',
      examples: ['https://unify.apideck.com/webhook/webhooks/eyz329dkffdl4949/x/sms'],
    })
    .exactOptional(),
})

export type MessageSchema = z.infer<typeof MessageSchema>

export const GetMessageResponseSchema = z.object({
  data: MessageSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Messages'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['twilio'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetMessageResponseSchema = z.infer<typeof GetMessageResponseSchema>

export const LinksSchema = z
  .object({
    current: z
      .string()
      .meta({
        description: 'Link to navigate to the current page through the API',
        examples: ['https://unify.apideck.com/crm/companies'],
      })
      .exactOptional(),
    next: z
      .string()
      .nullable()
      .meta({
        description: 'Link to navigate to the previous page through the API',
        examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
      })
      .exactOptional(),
    previous: z
      .string()
      .nullable()
      .meta({
        description: 'Link to navigate to the previous page through the API',
        examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Links to navigate to previous or next pages through the API' })

export type LinksSchema = z.infer<typeof LinksSchema>

export const MetaSchema = z
  .object({
    cursors: z
      .object({
        current: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the current page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjI='],
          })
          .exactOptional(),
        next: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the next page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjM='],
          })
          .exactOptional(),
        previous: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the previous page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjE='],
          })
          .exactOptional(),
      })
      .meta({ description: 'Cursors to navigate to previous or next pages through the API' })
      .exactOptional(),
    items_on_page: z
      .int()
      .meta({
        description: 'Number of items returned in the data property of the response',
        examples: [50],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response metadata' })

export type MetaSchema = z.infer<typeof MetaSchema>

export const GetMessagesResponseSchema = z.object({
  data: z.array(MessageSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Messages'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['twilio'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetMessagesResponseSchema = z.infer<typeof GetMessagesResponseSchema>

export const NotFoundResponseSchema = z.object({
  detail: z
    .union([
      z.string().meta({ examples: ["Could not find widget with id: '123'"] }),
      z.object({}).meta({ examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Not Found'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unknown Widget'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#entitynotfounderror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [404] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['EntityNotFoundError'] })
    .exactOptional(),
})

export type NotFoundResponseSchema = z.infer<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = z.object({
  detail: z
    .union([
      z
        .string()
        .meta({
          examples: [
            "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
          ],
        }),
      z.object({}),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Not Implemented'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unmapped Attribute'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#mappingerror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [501] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['MappingError'] })
    .exactOptional(),
})

export type NotImplementedResponseSchema = z.infer<typeof NotImplementedResponseSchema>

export const PaymentRequiredResponseSchema = z.object({
  detail: z
    .string()
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['You have reached your limit of 2000'],
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Payment Required'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Request Limit Reached'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#requestlimiterror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [402] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['RequestLimitError'] })
    .exactOptional(),
})

export type PaymentRequiredResponseSchema = z.infer<typeof PaymentRequiredResponseSchema>

export const TagsSchema = z.array(z.string()).meta({ examples: [['New']] })

export type TagsSchema = z.infer<typeof TagsSchema>

export const TooManyRequestsResponseSchema = z.object({
  detail: z
    .object({ context: z.string().exactOptional(), error: z.any().exactOptional() })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
      examples: ['Too Many Requests'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Connector Rate Limit Error'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#connectorratelimiterror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [429] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['ConnectorRateLimitError'] })
    .exactOptional(),
})

export type TooManyRequestsResponseSchema = z.infer<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = z.object({
  detail: z
    .string()
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Unauthorized'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unauthorized Request'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#unauthorizederror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [401] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['UnauthorizedError'] })
    .exactOptional(),
})

export type UnauthorizedResponseSchema = z.infer<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = z.object({
  detail: z
    .union([
      z.string().meta({ examples: ['Missing Header: x-apideck-consumer-id'] }),
      z.object({}).meta({ examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Bad Request'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid Params'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#unauthorizederror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [400] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({
      description: 'The type of error returned',
      examples: ['RequestHeadersValidationError'],
    })
    .exactOptional(),
})

export type UnexpectedErrorResponseSchema = z.infer<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = z.object({
  detail: z
    .string()
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['Unprocessable request, please verify your request headers and body.'],
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Unprocessable Entity'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid State'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#invalidstateerror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [422] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['InvalidStateError'] })
    .exactOptional(),
})

export type UnprocessableResponseSchema = z.infer<typeof UnprocessableResponseSchema>

export const UpdateMessageResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Messages'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['twilio'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateMessageResponseSchema = z.infer<typeof UpdateMessageResponseSchema>
