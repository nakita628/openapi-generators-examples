import { os } from '@orpc/server'
import { type } from 'arktype'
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
      'sort?': type("'created_at' | 'connection_name' | 'active'"),
    }),
  )
  .output(type({ 'data?': type(FqdnConnectionSchema).array(), 'meta?': PaginationMetaSchema }))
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
  .output(type({ 'data?': FqdnConnectionSchema }))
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
  .input(type({ id: type('string') }))
  .output(type({ 'data?': FqdnConnectionSchema }))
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
  .input(type({ id: type('string') }))
  .output(type({ 'data?': FqdnConnectionSchema }))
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
      'inbound?': InboundFqdnSchema,
      'onnet_t38_passthrough_enabled?': type('boolean').describe(
        "Enable on-net T38 if you prefer that the sender and receiver negotiate T38 directly when both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call according to each leg's settings.",
      ),
      'rtcp_settings?': ConnectionRtcpSettingsSchema,
      'transport_protocol?': FqdnConnectionTransportProtocolSchema,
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
  .output(type({ 'data?': FqdnConnectionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
