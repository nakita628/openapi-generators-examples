import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AnchorsiteOverrideSchema,
  ApplicationNameSchema,
  ConnectionActiveSchema,
  CreateTexmlApplicationRequestSchema,
  DtmfTypeSchema,
  FirstCommandTimeoutSchema,
  FirstCommandTimeoutSecsSchema,
  OutboundVoiceProfileIdSchema,
  PaginationMetaSchema,
  TexmlApplicationSchema,
} from '../components'

export const getTexmlApplications = os
  .route({
    method: 'GET',
    path: '/texml_applications',
    tags: ['TeXML Applications'],
    summary: 'List all TeXML Applications',
    description: 'Returns a list of your TeXML Applications.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      'filter[friendly_name][contains]': v.optional(v.optional(v.string(), 'null')),
      'filter[outbound_voice_profile_id]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
      ),
      sort: v.optional(
        v.pipe(
          v.optional(v.picklist(['created_at', 'connection_name', 'active']), 'created_at'),
          v.metadata({ examples: ['connection_name'] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(TexmlApplicationSchema), meta: PaginationMetaSchema })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTexmlApplications = os
  .route({
    method: 'POST',
    path: '/texml_applications',
    tags: ['TeXML Applications'],
    summary: 'Creates a TeXML Application',
    description: 'Creates a TeXML Application.',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(CreateTexmlApplicationRequestSchema)
  .output(v.partial(v.object({ data: TexmlApplicationSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTexmlApplicationsId = os
  .route({
    method: 'GET',
    path: '/texml_applications/{id}',
    tags: ['TeXML Applications'],
    summary: 'Retrieve a TeXML Application',
    description: 'Retrieves the details of an existing TeXML Application.',
    successDescription: 'Successful response',
  })
  .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
  .output(v.partial(v.object({ data: TexmlApplicationSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTexmlApplicationsId = os
  .route({
    method: 'DELETE',
    path: '/texml_applications/{id}',
    tags: ['TeXML Applications'],
    summary: 'Deletes a TeXML Application',
    description: 'Deletes a TeXML Application.',
    successDescription: 'Successful response',
  })
  .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
  .output(v.partial(v.object({ data: TexmlApplicationSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTexmlApplicationsId = os
  .route({
    method: 'PATCH',
    path: '/texml_applications/{id}',
    tags: ['TeXML Applications'],
    summary: 'Update a TeXML Application',
    description: 'Updates settings of an existing TeXML Application.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
      active: v.optional(ConnectionActiveSchema),
      anchorsite_override: v.optional(AnchorsiteOverrideSchema),
      dtmf_type: v.optional(DtmfTypeSchema),
      first_command_timeout: v.optional(FirstCommandTimeoutSchema),
      first_command_timeout_secs: v.optional(FirstCommandTimeoutSecsSchema),
      friendly_name: ApplicationNameSchema,
      inbound: v.optional(
        v.object({
          channel_limit: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
              ),
              v.metadata({ examples: [10] }),
            ),
          ),
          sip_subdomain: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
              ),
              v.metadata({ examples: ['example'] }),
            ),
          ),
          sip_subdomain_receive_settings: v.pipe(
            v.optional(v.picklist(['only_my_connections', 'from_anyone']), 'from_anyone'),
            v.description(
              'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
            ),
            v.metadata({ examples: ['only_my_connections'] }),
          ),
        }),
      ),
      outbound: v.optional(
        v.partial(
          v.object({
            channel_limit: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
              ),
              v.metadata({ examples: [10] }),
            ),
            outbound_voice_profile_id: OutboundVoiceProfileIdSchema,
          }),
        ),
      ),
      status_callback: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'URL for Telnyx to send requests to containing information about call progress events.',
          ),
          v.metadata({ examples: ['https://example.com'] }),
        ),
      ),
      status_callback_method: v.optional(
        v.pipe(
          v.optional(v.picklist(['get', 'post']), 'post'),
          v.description(
            'HTTP request method Telnyx should use when requesting the status_callback URL.',
          ),
          v.metadata({ examples: ['get'] }),
        ),
      ),
      voice_fallback_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
          ),
          v.metadata({ examples: ['https://fallback.example.com'] }),
        ),
      ),
      voice_method: v.optional(
        v.pipe(
          v.optional(v.picklist(['get', 'post']), 'post'),
          v.description(
            "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
          ),
          v.metadata({ examples: ['get'] }),
        ),
      ),
      voice_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL to which Telnyx will deliver your XML Translator webhooks.'),
        v.metadata({ examples: ['https://example.com'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ data: TexmlApplicationSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
