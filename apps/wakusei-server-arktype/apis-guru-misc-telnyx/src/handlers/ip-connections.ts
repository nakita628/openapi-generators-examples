import { os } from '@orpc/server'
import { type } from 'arktype'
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
      'filter[connection_name][contains]?': type('string'),
      'filter[outbound.outbound_voice_profile_id]?': type('string'),
      'sort?': type("'created_at' | 'connection_name' | 'active'"),
    }),
  )
  .output(type({ 'data?': type(IpConnectionSchema).array(), 'meta?': PaginationMetaSchema }))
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
  .output(type({ 'data?': IpConnectionSchema }))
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
  .input(type({ id: type('string') }))
  .output(type({ 'data?': IpConnectionSchema }))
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
  .input(type({ id: type('string') }))
  .output(type({ 'data?': IpConnectionSchema }))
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
    type({
      id: type('string'),
      'active?': type('boolean').describe('Defaults to true'),
      'anchorsite_override?': AnchorsiteOverrideSchema,
      'connection_name?': type('string'),
      'default_on_hold_comfort_noise_enabled?': type('boolean').describe(
        'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
      ),
      'dtmf_type?': DtmfTypeSchema,
      'encode_contact_header_enabled?': type('boolean').describe(
        'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
      ),
      'encrypted_media?': EncryptedMediaSchema,
      'inbound?': InboundIpSchema,
      'onnet_t38_passthrough_enabled?': type('boolean').describe(
        "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
      ),
      'outbound?': OutboundIpSchema,
      'rtcp_settings?': ConnectionRtcpSettingsSchema,
      'transport_protocol?': type("'UDP' | 'TCP' | 'TLS'").describe(
        'One of UDP, TLS, or TCP. Applies only to connections with IP authentication or FQDN authentication.',
      ),
      'webhook_api_version?': type("'1' | '2'").describe(
        'Determines which webhook format will be used, Telnyx API v1 or v2.',
      ),
      'webhook_event_failover_url?': type('string.url | null').describe(
        "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
      ),
      'webhook_event_url?': type('string.url').describe(
        "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
      ),
      'webhook_timeout_secs?': type('number.integer >= 0 & number.integer <= 30 | null').describe(
        'Specifies how many seconds to wait before timing out a webhook.',
      ),
    }),
  )
  .output(type({ 'data?': IpConnectionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
