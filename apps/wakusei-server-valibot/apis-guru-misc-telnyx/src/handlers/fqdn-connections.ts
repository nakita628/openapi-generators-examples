import { os } from '@orpc/server'
import * as v from 'valibot'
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
      sort: v.optional(
        v.pipe(
          v.optional(v.picklist(['created_at', 'connection_name', 'active']), 'created_at'),
          v.metadata({ examples: ['connection_name'] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(FqdnConnectionSchema), meta: PaginationMetaSchema })))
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
  .output(v.partial(v.object({ data: FqdnConnectionSchema })))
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
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: FqdnConnectionSchema })))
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
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: FqdnConnectionSchema })))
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
      inbound: v.optional(InboundFqdnSchema),
      onnet_t38_passthrough_enabled: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Enable on-net T38 if you prefer that the sender and receiver negotiate T38 directly when both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call according to each leg's settings.",
          ),
        ),
      ),
      rtcp_settings: v.optional(ConnectionRtcpSettingsSchema),
      transport_protocol: v.optional(FqdnConnectionTransportProtocolSchema),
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
  .output(v.partial(v.object({ data: FqdnConnectionSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
