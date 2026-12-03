import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AnchorsiteOverrideSchema,
  ConnectionRtcpSettingsSchema,
  CreateIpConnectionRequestSchema,
  DtmfTypeSchema,
  EncryptedMediaSchema,
  InboundIpSchema,
  IpConnectionSchema,
  OutboundIpSchema,
  PaginationMetaSchema,
} from '../components'

export const getIpConnections = os
  .route({
    method: 'GET',
    path: '/ip_connections',
    tags: ['IP Connections'],
    summary: 'List Ip connections',
    description: 'Returns a list of your IP connections.',
    successDescription: 'Successful response with a list of IP connections.',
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
      'filter[connection_name][contains]': z.string().exactOptional(),
      'filter[outbound.outbound_voice_profile_id]': z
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
      data: z.array(IpConnectionSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIpConnections = os
  .route({
    method: 'POST',
    path: '/ip_connections',
    tags: ['IP Connections'],
    summary: 'Create an Ip connection',
    description: 'Creates an IP connection.',
    successStatus: 201,
    successDescription: 'Successful response with details about an IP connection.',
  })
  .input(CreateIpConnectionRequestSchema)
  .output(z.object({ data: IpConnectionSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIpConnectionsId = os
  .route({
    method: 'GET',
    path: '/ip_connections/{id}',
    tags: ['IP Connections'],
    summary: 'Retrieve an Ip connection',
    description: 'Retrieves the details of an existing ip connection.',
    successDescription: 'Successful response with details about an IP connection.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: IpConnectionSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIpConnectionsId = os
  .route({
    method: 'DELETE',
    path: '/ip_connections/{id}',
    tags: ['IP Connections'],
    summary: 'Delete an Ip connection',
    description: 'Deletes an existing IP connection.',
    successDescription: 'Successful response with details about an IP connection.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: IpConnectionSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIpConnectionsId = os
  .route({
    method: 'PATCH',
    path: '/ip_connections/{id}',
    tags: ['IP Connections'],
    summary: 'Update an Ip connection',
    description: 'Updates settings of an existing IP connection.',
    successDescription: 'Successful response with details about an IP connection.',
  })
  .input(
    z.object({
      id: z.string(),
      active: z.boolean().meta({ description: 'Defaults to true' }).exactOptional(),
      anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
      connection_name: z.string().exactOptional(),
      default_on_hold_comfort_noise_enabled: z
        .boolean()
        .default(true)
        .meta({
          description:
            'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
        })
        .exactOptional(),
      dtmf_type: DtmfTypeSchema.exactOptional(),
      encode_contact_header_enabled: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
        })
        .exactOptional(),
      encrypted_media: EncryptedMediaSchema.exactOptional(),
      inbound: InboundIpSchema.exactOptional(),
      onnet_t38_passthrough_enabled: z
        .boolean()
        .default(false)
        .meta({
          description:
            "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        })
        .exactOptional(),
      outbound: OutboundIpSchema.exactOptional(),
      rtcp_settings: ConnectionRtcpSettingsSchema.exactOptional(),
      transport_protocol: z
        .enum(['UDP', 'TCP', 'TLS'])
        .default('UDP')
        .meta({
          description:
            'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
        })
        .exactOptional(),
      webhook_api_version: z
        .enum(['1', '2'])
        .default('1')
        .meta({
          description: 'Determines which webhook format will be used, Telnyx API v1 or v2.',
          examples: ['1'],
        })
        .exactOptional(),
      webhook_event_failover_url: z
        .url()
        .nullable()
        .default('')
        .meta({
          description:
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          examples: ['https://failover.example.com'],
        })
        .exactOptional(),
      webhook_event_url: z
        .url()
        .meta({
          description:
            "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
          examples: ['https://example.com'],
        })
        .exactOptional(),
      webhook_timeout_secs: z
        .int()
        .min(0)
        .max(30)
        .nullable()
        .default(null)
        .meta({
          description: 'Specifies how many seconds to wait before timing out a webhook.',
          examples: [25],
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: IpConnectionSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
