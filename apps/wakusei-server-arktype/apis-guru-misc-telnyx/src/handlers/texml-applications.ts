import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'filter[friendly_name][contains]?': type('string'),
      'filter[outbound_voice_profile_id]?': type('string'),
      'sort?': type("'created_at' | 'connection_name' | 'active'"),
    }),
  )
  .output(type({ 'data?': type(TexmlApplicationSchema).array(), 'meta?': PaginationMetaSchema }))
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
  .output(type({ 'data?': TexmlApplicationSchema }))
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
  .input(type({ id: type('string') }))
  .output(type({ 'data?': TexmlApplicationSchema }))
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
  .input(type({ id: type('string') }))
  .output(type({ 'data?': TexmlApplicationSchema }))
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
    type({
      id: type('string'),
      'active?': ConnectionActiveSchema,
      'anchorsite_override?': AnchorsiteOverrideSchema,
      'dtmf_type?': DtmfTypeSchema,
      'first_command_timeout?': FirstCommandTimeoutSchema,
      'first_command_timeout_secs?': FirstCommandTimeoutSecsSchema,
      friendly_name: ApplicationNameSchema,
      'inbound?': type({
        'channel_limit?': type('number.integer').describe(
          'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
        ),
        'sip_subdomain?': type('string').describe(
          'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
        ),
        'sip_subdomain_receive_settings?': type("'only_my_connections' | 'from_anyone'").describe(
          'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
        ),
      }),
      'outbound?': type({
        'channel_limit?': type('number.integer').describe(
          'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
        ),
        'outbound_voice_profile_id?': OutboundVoiceProfileIdSchema,
      }),
      'status_callback?': type('string.url').describe(
        'URL for Telnyx to send requests to containing information about call progress events.',
      ),
      'status_callback_method?': type("'get' | 'post'").describe(
        'HTTP request method Telnyx should use when requesting the status_callback URL.',
      ),
      'voice_fallback_url?': type('string.url').describe(
        'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
      ),
      'voice_method?': type("'get' | 'post'").describe(
        "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
      ),
      voice_url: type('string.url').describe(
        'URL to which Telnyx will deliver your XML Translator webhooks.',
      ),
    }),
  )
  .output(type({ 'data?': TexmlApplicationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
