import * as z from 'zod'

export const AddressE164Schema = z
  .string()
  .regex(/\d{7,15}/)
  .min(7)
  .max(15)
  .meta({ description: 'The phone number to connect to', examples: ['14155550100'] })

export type AddressE164Schema = z.infer<typeof AddressE164Schema>

export const AddressSipSchema = z
  .string()
  .min(1)
  .max(50)
  .meta({ description: 'The SIP URI to connect to', examples: ['sip:rebekka@sip.example.com'] })

export type AddressSipSchema = z.infer<typeof AddressSipSchema>

export const AddressWebsocketSchema = z
  .string()
  .min(1)
  .max(50)
  .meta({ examples: ['wss://example.com/socket'] })

export type AddressWebsocketSchema = z.infer<typeof AddressWebsocketSchema>

export const EndpointPhoneFromSchema = z
  .object({
    number: AddressE164Schema,
    type: z
      .string()
      .meta({ description: 'The type of connection. Must be `phone`', examples: ['phone'] }),
  })
  .meta({ description: 'Connect to a Phone (PSTN) number' })

export type EndpointPhoneFromSchema = z.infer<typeof EndpointPhoneFromSchema>

export const EndpointPhoneToSchema = z
  .object({
    dtmfAnswer: z
      .string()
      .meta({
        description:
          'Provide [DTMF digits](https://developer.nexmo.com/voice/voice-api/guides/dtmf) to send when the call is answered',
        examples: ['p*123#'],
      })
      .exactOptional(),
    number: AddressE164Schema,
    type: z
      .string()
      .meta({ description: 'The type of connection. Must be `phone`', examples: ['phone'] }),
  })
  .meta({ description: 'Connect to a Phone (PSTN) number' })

export type EndpointPhoneToSchema = z.infer<typeof EndpointPhoneToSchema>

export const EndpointSipSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The type of connection. Must be `sip`', examples: ['sip'] }),
    uri: AddressSipSchema.exactOptional(),
  })
  .meta({ description: 'Connect to a SIP Endpoint' })

export type EndpointSipSchema = z.infer<typeof EndpointSipSchema>

export const EndpointWebsocketSchema = z
  .object({
    'content-type': z
      .enum(['audio/l16;rate=8000', 'audio/l16;rate=16000'])
      .meta({ examples: ['audio/l16;rate=16000'] }),
    headers: z
      .object({
        customer_id: z
          .string()
          .meta({
            description: 'This is an example header. You can provide any headers you may need',
            examples: ['ABC123'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Details of the Websocket you want to connect to' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of connection. Must be `websocket`',
        examples: ['websocket'],
      }),
    uri: AddressWebsocketSchema.exactOptional(),
  })
  .meta({ description: 'Connect to a Websocket' })

export type EndpointWebsocketSchema = z.infer<typeof EndpointWebsocketSchema>

export const EndpointVBCExtensionSchema = z
  .object({
    extension: z.string().meta({ examples: ['1234'] }),
    type: z
      .string()
      .meta({ description: 'The type of connection. Must be `vbc`', examples: ['vbc'] }),
  })
  .meta({ description: 'Connect to a VBC extension' })

export type EndpointVBCExtensionSchema = z.infer<typeof EndpointVBCExtensionSchema>

export const CreateCallRequestBaseSchema = z.object({
  event_method: z
    .enum(['POST', 'GET'])
    .default('POST')
    .meta({ description: 'The HTTP method used to send event information to `event_url`.' })
    .exactOptional(),
  event_url: z
    .array(z.url())
    .meta({
      description:
        '**Required** unless `event_url` is configured at the application\nlevel, see [Create an Application](/api/application.v2#createApplication)\n\nThe webhook endpoint where call progress events are\nsent to. For more information about the values sent, see\n[Event webhook](/voice/voice-api/webhook-reference#event-webhook).\n',
      examples: [['https://example.com/event']],
    })
    .exactOptional(),
  from: EndpointPhoneFromSchema,
  length_timer: z
    .int()
    .min(1)
    .max(7200)
    .default(7200)
    .meta({
      description:
        'Set the number of seconds that elapse before Vonage hangs up after the call state changes to answered.',
    })
    .exactOptional(),
  machine_detection: z
    .enum(['continue', 'hangup'])
    .meta({
      description:
        'Configure the behavior when Vonage detects that the call is answered by voicemail. If `continue`, Vonage sends an HTTP request to `event_url` with the Call event machine. If `hangup`, Vonage ends the call.',
      examples: ['continue'],
    })
    .exactOptional(),
  random_from_number: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Set to `true` to use random phone number as `from`. The number will be selected from the list of the numbers assigned to the current application. `random_from_number: true` cannot be used together with `from`.',
    })
    .exactOptional(),
  ringing_timer: z
    .int()
    .min(1)
    .max(120)
    .default(60)
    .meta({
      description:
        'Set the number of seconds that elapse before Vonage hangs up after the call state changes to ‘ringing’.',
    })
    .exactOptional(),
  to: z.array(
    z.xor([
      EndpointPhoneToSchema,
      EndpointSipSchema,
      EndpointWebsocketSchema,
      EndpointVBCExtensionSchema,
    ]),
  ),
})

export type CreateCallRequestBaseSchema = z.infer<typeof CreateCallRequestBaseSchema>

export const CreateCallRequestAnswerUrlSchema = z.intersection(
  z.intersection(
    z.any(),
    z.object({
      answer_method: z
        .enum(['POST', 'GET'])
        .default('GET')
        .meta({ description: 'The HTTP method used to send event information to answer_url.' })
        .exactOptional(),
      answer_url: z
        .array(z.string())
        .meta({
          description:
            'The webhook endpoint where you provide the [Nexmo Call Control Object](/voice/voice-api/ncco-reference) that governs this call.\n',
          examples: [['https://example.com/answer']],
        })
        .exactOptional(),
    }),
  ),
  CreateCallRequestBaseSchema,
)

export type CreateCallRequestAnswerUrlSchema = z.infer<typeof CreateCallRequestAnswerUrlSchema>

export const CreateCallRequestNccoSchema = z.intersection(
  z.intersection(
    z.any(),
    z.object({
      ncco: z
        .array(z.object({}))
        .meta({
          description:
            'The [Nexmo Call Control Object](/voice/voice-api/ncco-reference) to use for this call.\n',
          examples: [[{ action: 'talk', text: 'Hello World' }]],
        })
        .exactOptional(),
    }),
  ),
  CreateCallRequestBaseSchema,
)

export type CreateCallRequestNccoSchema = z.infer<typeof CreateCallRequestNccoSchema>

export const ConversationUuidSchema = z
  .uuid()
  .meta({
    description: 'The unique identifier for the conversation this call leg is part of.',
    examples: ['CON-f972836a-550f-45fa-956c-12a2ab5b7d22'],
  })

export type ConversationUuidSchema = z.infer<typeof ConversationUuidSchema>

export const DirectionSchema = z
  .enum(['outbound', 'inbound'])
  .meta({ description: 'Possible values are `outbound` or `inbound`', examples: ['outbound'] })

export type DirectionSchema = z.infer<typeof DirectionSchema>

export const StatusSchema = z
  .string()
  .meta({
    description:
      'The status of the call. [See possible values](https://developer.nexmo.com/voice/voice-api/guides/call-flow#event-objects)',
    examples: ['completed'],
  })

export type StatusSchema = z.infer<typeof StatusSchema>

export const UuidSchema = z
  .uuid()
  .meta({
    description:
      'The unique identifier for this call leg. The UUID is created when your call request is accepted by Vonage. You use the UUID in all requests for individual live calls',
    examples: ['63f61863-4a51-4f6b-86e1-46edebcf9356'],
  })

export type UuidSchema = z.infer<typeof UuidSchema>

export const CreateCallResponseSchema = z.object({
  conversation_uuid: ConversationUuidSchema.exactOptional(),
  direction: DirectionSchema.exactOptional(),
  status: StatusSchema.exactOptional(),
  uuid: UuidSchema.exactOptional(),
})

export type CreateCallResponseSchema = z.infer<typeof CreateCallResponseSchema>

export const DTMFRequestSchema = z.object({
  digits: z
    .string()
    .meta({ description: 'The digits to send', examples: [1713] })
    .exactOptional(),
})

export type DTMFRequestSchema = z.infer<typeof DTMFRequestSchema>

export const DTMFResponseSchema = z.object({
  message: z
    .string()
    .meta({ description: 'Description of the action taken', examples: ['DTMF sent'] })
    .exactOptional(),
  uuid: UuidSchema.exactOptional(),
})

export type DTMFResponseSchema = z.infer<typeof DTMFResponseSchema>

export const EndpointAppSchema = z
  .object({
    type: z
      .string()
      .meta({ description: 'The type of connection. Must be `app`', examples: ['app'] }),
    user: z.string().meta({ description: 'The username to connect to', examples: ['jamie'] }),
  })
  .meta({ description: 'Connect to an App User' })

export type EndpointAppSchema = z.infer<typeof EndpointAppSchema>

export const DurationSchema = z
  .string()
  .meta({
    description:
      'The time elapsed for the call to take place in seconds. This is only sent if `status` is `completed`.',
    examples: ['60'],
  })

export type DurationSchema = z.infer<typeof DurationSchema>

export const EndTimeSchema = z
  .string()
  .meta({
    description:
      'The time the call started in the following format: `YYYY-MM-DD HH:MM:SS`. For xample, `2020-01-01 12:00:00`. This is only sent if `status` is `completed`.',
    examples: ['2020-01-01 12:00:00'],
  })

export type EndTimeSchema = z.infer<typeof EndTimeSchema>

export const FromSchema = z
  .object({
    number: z
      .string()
      .meta({ examples: ['447700900001'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['phone'] })
      .exactOptional(),
  })
  .meta({ description: 'The endpoint you called from. Possible values are the same as `to`.' })

export type FromSchema = z.infer<typeof FromSchema>

export const NetworkSchema = z
  .string()
  .meta({
    description:
      'The Mobile Country Code Mobile Network Code ([MCCMNC](https://en.wikipedia.org/wiki/Mobile_country_code)) for the carrier network used to make this call. This is only sent if `status` is `completed`.',
    examples: ['65512'],
  })

export type NetworkSchema = z.infer<typeof NetworkSchema>

export const PriceSchema = z
  .string()
  .meta({
    description:
      'The total price charged for this call. This is only sent if `status` is `completed`.',
    examples: ['23.40'],
  })

export type PriceSchema = z.infer<typeof PriceSchema>

export const RateSchema = z
  .string()
  .meta({
    description:
      'The price per minute for this call. This is only sent if `status` is `completed`.',
    examples: ['0.39'],
  })

export type RateSchema = z.infer<typeof RateSchema>

export const StartTimeSchema = z
  .string()
  .meta({
    description:
      'The time the call started in the following format: `YYYY-MM-DD HH:MM:SS`. For example, `2020-01-01 12:00:00`. This is only sent if `status` is `completed`.',
    examples: ['2020-01-01 12:00:00'],
  })

export type StartTimeSchema = z.infer<typeof StartTimeSchema>

export const ToSchema = z
  .object({
    number: z
      .string()
      .meta({ examples: ['447700900000'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['phone'] })
      .exactOptional(),
  })
  .meta({ description: 'The single or mixed collection of endpoint types you connected to' })

export type ToSchema = z.infer<typeof ToSchema>

export const GetCallResponseSchema = z.object({
  _links: z
    .object({
      self: z
        .object({
          href: z
            .string()
            .meta({ examples: ['/calls/63f61863-4a51-4f6b-86e1-46edebcf9356'] })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  conversation_uuid: ConversationUuidSchema.exactOptional(),
  direction: DirectionSchema.exactOptional(),
  duration: DurationSchema.exactOptional(),
  end_time: EndTimeSchema.exactOptional(),
  from: FromSchema.exactOptional(),
  network: NetworkSchema.exactOptional(),
  price: PriceSchema.exactOptional(),
  rate: RateSchema.exactOptional(),
  start_time: StartTimeSchema.exactOptional(),
  status: StatusSchema.exactOptional(),
  to: ToSchema.exactOptional(),
  uuid: UuidSchema.exactOptional(),
})

export type GetCallResponseSchema = z.infer<typeof GetCallResponseSchema>

export const GetCallsResponseSchema = z.object({
  _embedded: z
    .object({ calls: z.array(GetCallResponseSchema).exactOptional() })
    .meta({
      description:
        'A list of call objects. See the [get details of a specific call](#getCall) response fields for a description of the nested objects',
    })
    .exactOptional(),
  _links: z
    .object({
      self: z
        .object({
          href: z
            .string()
            .meta({ examples: ['/calls?page_size=10&record_index=20&order=asc'] })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  count: z
    .int()
    .meta({ examples: [100] })
    .exactOptional(),
  page_size: z
    .int()
    .meta({ examples: [10] })
    .exactOptional(),
  record_index: z
    .int()
    .meta({ examples: [0] })
    .exactOptional(),
})

export type GetCallsResponseSchema = z.infer<typeof GetCallsResponseSchema>

export const RequestTransferActionParamSchema = z
  .literal('transfer')
  .meta({ description: 'Transfer the call to a new NCCO', examples: ['transfer'] })

export type RequestTransferActionParamSchema = z.infer<typeof RequestTransferActionParamSchema>

export const StartStreamRequestSchema = z.object({
  level: z
    .string()
    .default('0')
    .meta({
      description:
        'Set the audio level of the stream in the range `-1 >= level <= 1` with a precision of 0.1. The default value is 0.',
      examples: ['0.4'],
    })
    .exactOptional(),
  loop: z
    .int()
    .default(1)
    .meta({ description: 'the number of times to play the file, 0 for infinite' })
    .exactOptional(),
  stream_url: z.array(z.string()).meta({ examples: [['https://example.com/waiting.mp3']] }),
})

export type StartStreamRequestSchema = z.infer<typeof StartStreamRequestSchema>

export const StartStreamResponseSchema = z.object({
  message: z
    .string()
    .meta({ description: 'Description of the action taken', examples: ['Stream started'] })
    .exactOptional(),
  uuid: UuidSchema.exactOptional(),
})

export type StartStreamResponseSchema = z.infer<typeof StartStreamResponseSchema>

export const LanguageSchema = z
  .enum([
    'ar',
    'ca-ES',
    'cmn-CN',
    'cmn-TW',
    'cs-CZ',
    'cy-GB',
    'da-DK',
    'de-DE',
    'el-GR',
    'en-AU',
    'en-GB',
    'en-GB-WLS',
    'en-IN',
    'en-US',
    'en-ZA',
    'es-ES',
    'es-MX',
    'es-US',
    'eu-ES',
    'fi-FI',
    'fil-PH',
    'fr-CA',
    'fr-FR',
    'he-IL',
    'hi-IN',
    'hu-HU',
    'id-ID',
    'is-IS',
    'it-IT',
    'ja-JP',
    'ko-KR',
    'nb-NO',
    'nl-NL',
    'no-NO',
    'pl-PL',
    'pt-BR',
    'pt-PT',
    'ro-RO',
    'ru-RU',
    'sk-SK',
    'sv-SE',
    'th-TH',
    'tr-TR',
    'uk-UA',
    'vi-VN',
    'yue-CN',
  ])
  .default('en-US')
  .meta({ description: 'The language to use' })

export type LanguageSchema = z.infer<typeof LanguageSchema>

export const StyleSchema = z
  .int()
  .default(0)
  .meta({ description: 'The vocal style (vocal range, tessitura, and timbre) to use' })

export type StyleSchema = z.infer<typeof StyleSchema>

export const VoiceNameSchema = z
  .enum([
    'Aditi',
    'Agnieszka',
    'Alva',
    'Amy',
    'Astrid',
    'Bianca',
    'Brian',
    'Carla',
    'Carmen',
    'Carmit',
    'Catarina',
    'Celine',
    'Cem',
    'Chantal',
    'Chipmunk',
    'Conchita',
    'Cristiano',
    'Damayanti',
    'Dora',
    'Emma',
    'Empar',
    'Enrique',
    'Eric',
    'Ewa',
    'Felipe',
    'Filiz',
    'Geraint',
    'Giorgio',
    'Gwyneth',
    'Hans',
    'Henrik',
    'Ines',
    'Ioana',
    'Iveta',
    'Ivy',
    'Jacek',
    'Jan',
    'Jennifer',
    'Joana',
    'Joanna',
    'Joey',
    'Jordi',
    'Justin',
    'Kanya',
    'Karl',
    'Kendra',
    'Kimberly',
    'Laila',
    'Laura',
    'Lea',
    'Lekha',
    'Liv',
    'Lotte',
    'Lucia',
    'Luciana',
    'Mads',
    'Maged',
    'Maja',
    'Mariska',
    'Marlene',
    'Mathieu',
    'Matthew',
    'Maxim',
    'Mei-Jia',
    'Melina',
    'Mia',
    'Miguel',
    'Miren',
    'Mizuki',
    'Montserrat',
    'Naja',
    'Nicole',
    'Nikos',
    'Nora',
    'Oskar',
    'Penelope',
    'Raveena',
    'Ricardo',
    'Ruben',
    'Russell',
    'Salli',
    'Satu',
    'Seoyeon',
    'Sin-Ji',
    'Sora',
    'Takumi',
    'Tarik',
    'Tatyana',
    'Tessa',
    'Tian-Tian',
    'Vicki',
    'Vitoria',
    'Yelda',
    'Zeina',
    'Zhiyu',
    'Zuzana',
  ])
  .default('Kimberly')
  .meta({
    description: '<strong>DEPRECATED</strong> The voice & language to use',
    deprecated: true,
  })

export type VoiceNameSchema = z.infer<typeof VoiceNameSchema>

export const StartTalkRequestSchema = z.object({
  language: LanguageSchema.exactOptional(),
  level: z
    .string()
    .default('0')
    .meta({
      description:
        'The volume level that the speech is played. This can be any value between `-1` to `1` in `0.1` increments, with `0` being the default.',
      examples: ['0.4'],
    })
    .exactOptional(),
  loop: z
    .int()
    .default(1)
    .meta({ description: 'The number of times to repeat the text the file, 0 for infinite' })
    .exactOptional(),
  premium: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Set to true to use the premium version of the specified style if available, otherwise the standard version will be used. The default value is false. You can find more information about Premium Voices in the [Text-To-Speech guide](/voice/voice-api/guides/text-to-speech#premium-voices).',
    })
    .exactOptional(),
  style: StyleSchema.exactOptional(),
  text: z
    .string()
    .meta({ description: 'The text to read', examples: ['Hello. How are you today?'] }),
  voice_name: VoiceNameSchema.exactOptional(),
})

export type StartTalkRequestSchema = z.infer<typeof StartTalkRequestSchema>

export const StartTalkResponseSchema = z.object({
  message: z
    .string()
    .meta({ description: 'Description of the action taken', examples: ['Talk started'] })
    .exactOptional(),
  uuid: UuidSchema.exactOptional(),
})

export type StartTalkResponseSchema = z.infer<typeof StartTalkResponseSchema>

export const StopStreamResponseSchema = z.object({
  message: z
    .string()
    .meta({ description: 'Description of the action taken', examples: ['Stream stopped'] })
    .exactOptional(),
  uuid: UuidSchema.exactOptional(),
})

export type StopStreamResponseSchema = z.infer<typeof StopStreamResponseSchema>

export const StopTalkResponseSchema = z.object({
  message: z
    .string()
    .meta({ description: 'Description of the action taken', examples: ['Talk stopped'] })
    .exactOptional(),
  uuid: UuidSchema.exactOptional(),
})

export type StopTalkResponseSchema = z.infer<typeof StopTalkResponseSchema>

export const UpdateCallRequestEarmuffSchema = z.object({
  action: z
    .literal('earmuff')
    .meta({ description: 'Prevent the specified UUID from hearing audio', examples: ['earmuff'] })
    .exactOptional(),
})

export type UpdateCallRequestEarmuffSchema = z.infer<typeof UpdateCallRequestEarmuffSchema>

export const UpdateCallRequestHangupSchema = z.object({
  action: z
    .literal('hangup')
    .meta({ description: 'End the call for the specified UUID', examples: ['hangup'] })
    .exactOptional(),
})

export type UpdateCallRequestHangupSchema = z.infer<typeof UpdateCallRequestHangupSchema>

export const UpdateCallRequestMuteSchema = z.object({
  action: z
    .literal('mute')
    .meta({ description: 'Mute the specified UUID', examples: ['mute'] })
    .exactOptional(),
})

export type UpdateCallRequestMuteSchema = z.infer<typeof UpdateCallRequestMuteSchema>

export const UpdateCallRequestTransferAnswerUrlSchema = z.object({
  action: RequestTransferActionParamSchema,
  destination: z.object({
    type: z.string().meta({ description: 'Always `ncco`', examples: ['ncco'] }),
    url: z
      .array(z.string())
      .meta({
        description: 'The URL that Vonage makes a request to. Must return an NCCO.',
        examples: [['https://example.com/ncco.json']],
      }),
  }),
})

export type UpdateCallRequestTransferAnswerUrlSchema = z.infer<
  typeof UpdateCallRequestTransferAnswerUrlSchema
>

export const UpdateCallRequestTransferNccoSchema = z.object({
  action: RequestTransferActionParamSchema,
  destination: z.object({
    ncco: z
      .array(z.object({}))
      .meta({
        description:
          'Refer to the [NCCO Guide](https://developer.nexmo.com/voice/voice-api/ncco-reference) for a description of possible NCCO parameters.',
        examples: [[{ action: 'talk', text: 'Hello World' }]],
      }),
    type: z.string().meta({ description: 'Always `ncco`', examples: ['ncco'] }),
  }),
})

export type UpdateCallRequestTransferNccoSchema = z.infer<
  typeof UpdateCallRequestTransferNccoSchema
>

export const UpdateCallRequestUnearmuffSchema = z.object({
  action: z
    .literal('unearmuff')
    .meta({ description: 'Allow the specified UUID to hear audio', examples: ['unearmuff'] })
    .exactOptional(),
})

export type UpdateCallRequestUnearmuffSchema = z.infer<typeof UpdateCallRequestUnearmuffSchema>

export const UpdateCallRequestUnmuteSchema = z.object({
  action: z
    .literal('mute')
    .meta({ description: 'Unmute the specified UUID', examples: ['unmute'] })
    .exactOptional(),
})

export type UpdateCallRequestUnmuteSchema = z.infer<typeof UpdateCallRequestUnmuteSchema>
