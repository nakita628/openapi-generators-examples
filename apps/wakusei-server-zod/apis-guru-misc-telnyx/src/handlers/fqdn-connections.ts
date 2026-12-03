import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AnchorsiteOverrideSchema,
  ConnectionRtcpSettingsSchema,
  CreateFqdnConnectionRequestSchema,
  DtmfTypeSchema,
  EncryptedMediaSchema,
  FqdnConnectionSchema,
  FqdnConnectionTransportProtocolSchema,
  InboundFqdnSchema,
  PaginationMetaSchema,
} from '../components'

export const getFqdnConnections = os
  .route({
    method: 'GET',
    path: '/fqdn_connections',
    tags: ['FQDN Connections'],
    summary: 'List FQDN connections',
    description: 'Returns a list of your FQDN connections.',
    successDescription: 'Successful response with a list of FQDN connections.',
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
      sort: z
        .enum(['created_at', 'connection_name', 'active'])
        .default('created_at')
        .meta({ examples: ['connection_name'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(FqdnConnectionSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFqdnConnections = os
  .route({
    method: 'POST',
    path: '/fqdn_connections',
    tags: ['FQDN Connections'],
    summary: 'Create an FQDN connection',
    description: 'Creates a FQDN connection.',
    successStatus: 201,
    successDescription: 'Successful response with details about an FQDN connection.',
  })
  .input(CreateFqdnConnectionRequestSchema)
  .output(z.object({ data: FqdnConnectionSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFqdnConnectionsId = os
  .route({
    method: 'GET',
    path: '/fqdn_connections/{id}',
    tags: ['FQDN Connections'],
    summary: 'Retrieve an FQDN connection',
    description: 'Retrieves the details of an existing FQDN connection.',
    successDescription: 'Successful response with details about an FQDN connection.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: FqdnConnectionSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFqdnConnectionsId = os
  .route({
    method: 'DELETE',
    path: '/fqdn_connections/{id}',
    tags: ['FQDN Connections'],
    summary: 'Delete an FQDN connection',
    description: 'Deletes an FQDN connection.',
    successDescription: 'Successful response with details about an FQDN connection.',
  })
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: FqdnConnectionSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchFqdnConnectionsId = os
  .route({
    method: 'PATCH',
    path: '/fqdn_connections/{id}',
    tags: ['FQDN Connections'],
    summary: 'Update an FQDN connection',
    description: 'Updates settings of an existing FQDN connection.',
    successDescription: 'Successful response with details about an FQDN connection.',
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
      inbound: InboundFqdnSchema.exactOptional(),
      onnet_t38_passthrough_enabled: z
        .boolean()
        .default(false)
        .meta({
          description:
            "Enable on-net T38 if you prefer that the sender and receiver negotiate T38 directly when both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call according to each leg's settings.",
        })
        .exactOptional(),
      rtcp_settings: ConnectionRtcpSettingsSchema.exactOptional(),
      transport_protocol: FqdnConnectionTransportProtocolSchema.exactOptional(),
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
  .output(z.object({ data: FqdnConnectionSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
