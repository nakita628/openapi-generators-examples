import { os } from '@orpc/server'
import * as v from 'valibot'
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
      'filter[connection_name][contains]': v.optional(v.string()),
      'filter[outbound.outbound_voice_profile_id]': v.optional(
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
  .output(v.partial(v.object({ data: v.array(IpConnectionSchema), meta: PaginationMetaSchema })))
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
  .output(v.partial(v.object({ data: IpConnectionSchema })))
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
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: IpConnectionSchema })))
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
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: IpConnectionSchema })))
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
    v.object({
      id: v.string(),
      active: v.optional(v.pipe(v.boolean(), v.description('Defaults to true'))),
      anchorsite_override: v.optional(AnchorsiteOverrideSchema),
      connection_name: v.optional(v.string()),
      default_on_hold_comfort_noise_enabled: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
          ),
        ),
      ),
      dtmf_type: v.optional(DtmfTypeSchema),
      encode_contact_header_enabled: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
          ),
        ),
      ),
      encrypted_media: v.optional(EncryptedMediaSchema),
      inbound: v.optional(InboundIpSchema),
      onnet_t38_passthrough_enabled: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
          ),
        ),
      ),
      outbound: v.optional(OutboundIpSchema),
      rtcp_settings: v.optional(ConnectionRtcpSettingsSchema),
      transport_protocol: v.optional(
        v.pipe(
          v.optional(v.picklist(['UDP', 'TCP', 'TLS']), 'UDP'),
          v.description(
            'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
          ),
        ),
      ),
      webhook_api_version: v.optional(
        v.pipe(
          v.optional(v.picklist(['1', '2']), '1'),
          v.description('Determines which webhook format will be used, Telnyx API v1 or v2.'),
          v.metadata({ examples: ['1'] }),
        ),
      ),
      webhook_event_failover_url: v.optional(
        v.pipe(
          v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
          v.description(
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          ),
          v.metadata({ examples: ['https://failover.example.com'] }),
        ),
      ),
      webhook_event_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
          ),
          v.metadata({ examples: ['https://example.com'] }),
        ),
      ),
      webhook_timeout_secs: v.optional(
        v.pipe(
          v.optional(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30))),
            null,
          ),
          v.description('Specifies how many seconds to wait before timing out a webhook.'),
          v.metadata({ examples: [25] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: IpConnectionSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
