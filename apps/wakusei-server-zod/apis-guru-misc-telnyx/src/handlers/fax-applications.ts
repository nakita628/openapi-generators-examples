import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      'filter[application_name][contains]': z.string().default('null').exactOptional(),
      'filter[outbound_voice_profile_id]': z
        .string()
        .meta({ examples: ['1293384261075731499'] })
        .exactOptional(),
      sort: z
        .enum(['created_at', 'connection_name', 'active'])
        .default('created_at')
        .meta({ examples: ['connection_name'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(FaxApplicationSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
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
  .output(z.object({ data: FaxApplicationSchema.exactOptional() }))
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
  .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
  .output(z.object({ data: FaxApplicationSchema.exactOptional() }))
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
  .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
  .output(z.object({ data: FaxApplicationSchema.exactOptional() }))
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
    z.object({
      id: z.string().meta({ examples: ['1293384261075731499'] }),
      active: ConnectionActiveSchema.exactOptional(),
      anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
      application_name: ApplicationNameSchema,
      inbound: z
        .object({
          channel_limit: z
            .int()
            .meta({
              description:
                'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
              examples: [10],
            })
            .exactOptional(),
          sip_subdomain: z
            .string()
            .meta({
              description:
                'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
              examples: ['example'],
            })
            .exactOptional(),
          sip_subdomain_receive_settings: z
            .enum(['only_my_connections', 'from_anyone'])
            .default('from_anyone')
            .meta({
              description:
                'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
              examples: ['only_my_connections'],
            })
            .exactOptional(),
        })
        .exactOptional(),
      outbound: z
        .object({
          channel_limit: z
            .int()
            .meta({
              description:
                'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
              examples: [10],
            })
            .exactOptional(),
          outbound_voice_profile_id: OutboundVoiceProfileIdSchema.exactOptional(),
        })
        .exactOptional(),
      webhook_event_failover_url: WebhookEventFailoverUrlSchema.exactOptional(),
      webhook_event_url: WebhookEventUrlSchema,
      webhook_timeout_secs: WebhookTimeoutSecsSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: FaxApplicationSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
