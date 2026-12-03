import { os } from '@orpc/server'
import * as z from 'zod'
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
      'filter[friendly_name][contains]': z.string().default('null').exactOptional(),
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
      data: z.array(TexmlApplicationSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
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
  .output(z.object({ data: TexmlApplicationSchema.exactOptional() }))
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
  .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
  .output(z.object({ data: TexmlApplicationSchema.exactOptional() }))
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
  .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
  .output(z.object({ data: TexmlApplicationSchema.exactOptional() }))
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
    z.object({
      id: z.string().meta({ examples: ['1293384261075731499'] }),
      active: ConnectionActiveSchema.exactOptional(),
      anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
      dtmf_type: DtmfTypeSchema.exactOptional(),
      first_command_timeout: FirstCommandTimeoutSchema.exactOptional(),
      first_command_timeout_secs: FirstCommandTimeoutSecsSchema.exactOptional(),
      friendly_name: ApplicationNameSchema,
      inbound: z
        .object({
          channel_limit: z
            .int()
            .meta({
              description:
                'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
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
                'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
              examples: [10],
            })
            .exactOptional(),
          outbound_voice_profile_id: OutboundVoiceProfileIdSchema.exactOptional(),
        })
        .exactOptional(),
      status_callback: z
        .url()
        .meta({
          description:
            'URL for Telnyx to send requests to containing information about call progress events.',
          examples: ['https://example.com'],
        })
        .exactOptional(),
      status_callback_method: z
        .enum(['get', 'post'])
        .default('post')
        .meta({
          description:
            'HTTP request method Telnyx should use when requesting the status_callback URL.',
          examples: ['get'],
        })
        .exactOptional(),
      voice_fallback_url: z
        .url()
        .meta({
          description:
            'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
          examples: ['https://fallback.example.com'],
        })
        .exactOptional(),
      voice_method: z
        .enum(['get', 'post'])
        .default('post')
        .meta({
          description:
            "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
          examples: ['get'],
        })
        .exactOptional(),
      voice_url: z
        .url()
        .meta({
          description: 'URL to which Telnyx will deliver your XML Translator webhooks.',
          examples: ['https://example.com'],
        }),
    }),
  )
  .output(z.object({ data: TexmlApplicationSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
