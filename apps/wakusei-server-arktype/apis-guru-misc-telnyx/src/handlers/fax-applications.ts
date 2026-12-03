import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AnchorsiteOverrideSchema,
  ApplicationNameSchema,
  ConnectionActiveSchema,
  CreateFaxApplicationRequestSchema,
  FaxApplicationSchema,
  OutboundVoiceProfileIdSchema,
  PaginationMetaSchema,
  WebhookEventFailoverUrlSchema,
  WebhookEventUrlSchema,
  WebhookTimeoutSecsSchema,
} from '../components'

export const getFaxApplications = os
  .route({
    method: 'GET',
    path: '/fax_applications',
    tags: ['Programmable Fax Applications'],
    summary: 'List all Fax Applications',
    description:
      "This endpoint returns a list of your Fax Applications inside the 'data' attribute of the response. You can adjust which applications are listed by using filters. Fax Applications are used to configure how you send and receive faxes using the Programmable Fax API with Telnyx.",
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
      'filter[application_name][contains]?': type('string'),
      'filter[outbound_voice_profile_id]?': type('string'),
      'sort?': type("'created_at' | 'connection_name' | 'active'"),
    }),
  )
  .output(type({ 'data?': type(FaxApplicationSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFaxApplications = os
  .route({
    method: 'POST',
    path: '/fax_applications',
    tags: ['Programmable Fax Applications'],
    summary: 'Creates a Fax Application',
    description:
      'Creates a new Fax Application based on the parameters sent in the request. The application name and webhook URL are required. Once created, you can assign phone numbers to your application using the `/phone_numbers` endpoint.',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(CreateFaxApplicationRequestSchema)
  .output(type({ 'data?': FaxApplicationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFaxApplicationsId = os
  .route({
    method: 'GET',
    path: '/fax_applications/{id}',
    tags: ['Programmable Fax Applications'],
    summary: 'Retrieve a Fax Application',
    description:
      "Return the details of an existing Fax Application inside the 'data' attribute of the response.",
    successDescription: 'Successful response',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': FaxApplicationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFaxApplicationsId = os
  .route({
    method: 'DELETE',
    path: '/fax_applications/{id}',
    tags: ['Programmable Fax Applications'],
    summary: 'Deletes a Fax Application',
    description:
      'Permanently deletes a Fax Application. Deletion may be prevented if the application is in use by phone numbers.',
    successDescription: 'Successful response',
  })
  .input(type({ id: type('string') }))
  .output(type({ 'data?': FaxApplicationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFaxApplicationsId = os
  .route({
    method: 'PATCH',
    path: '/fax_applications/{id}',
    tags: ['Programmable Fax Applications'],
    summary: 'Update a Fax Application',
    description:
      'Updates settings of an existing Fax Application based on the parameters of the request.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      id: type('string'),
      'active?': ConnectionActiveSchema,
      'anchorsite_override?': AnchorsiteOverrideSchema,
      application_name: ApplicationNameSchema,
      'inbound?': type({
        'channel_limit?': type('number.integer').describe(
          'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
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
          'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
        ),
        'outbound_voice_profile_id?': OutboundVoiceProfileIdSchema,
      }),
      'webhook_event_failover_url?': WebhookEventFailoverUrlSchema,
      webhook_event_url: WebhookEventUrlSchema,
      'webhook_timeout_secs?': WebhookTimeoutSecsSchema,
    }),
  )
  .output(type({ 'data?': FaxApplicationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
