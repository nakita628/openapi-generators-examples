import { os } from '@orpc/server'
import * as v from 'valibot'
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
      'filter[application_name][contains]': v.optional(v.optional(v.string(), 'null')),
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
  .output(v.partial(v.object({ data: v.array(FaxApplicationSchema), meta: PaginationMetaSchema })))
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
  .output(v.partial(v.object({ data: FaxApplicationSchema })))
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
  .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
  .output(v.partial(v.object({ data: FaxApplicationSchema })))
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
  .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
  .output(v.partial(v.object({ data: FaxApplicationSchema })))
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
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
      active: v.optional(ConnectionActiveSchema),
      anchorsite_override: v.optional(AnchorsiteOverrideSchema),
      application_name: ApplicationNameSchema,
      inbound: v.optional(
        v.object({
          channel_limit: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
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
                'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
              ),
              v.metadata({ examples: [10] }),
            ),
            outbound_voice_profile_id: OutboundVoiceProfileIdSchema,
          }),
        ),
      ),
      webhook_event_failover_url: v.optional(WebhookEventFailoverUrlSchema),
      webhook_event_url: WebhookEventUrlSchema,
      webhook_timeout_secs: v.optional(WebhookTimeoutSecsSchema),
    }),
  )
  .output(v.partial(v.object({ data: FaxApplicationSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
