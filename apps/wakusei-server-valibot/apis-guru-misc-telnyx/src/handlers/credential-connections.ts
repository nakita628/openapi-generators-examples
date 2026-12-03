import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AnchorsiteOverrideSchema,
  ConnectionRtcpSettingsSchema,
  CreateCredentialConnectionRequestSchema,
  CredentialConnectionSchema,
  CredentialInboundSchema,
  CredentialOutboundSchema,
  DtmfTypeSchema,
  EncryptedMediaSchema,
  PaginationMetaSchema,
} from '../components'

export const getCredentialConnections = os
  .route({
    method: 'GET',
    path: '/credential_connections',
    tags: ['Credential Connections'],
    summary: 'List credential connections',
    description: 'Returns a list of your credential connections.',
    successDescription: 'Successful response with a list of credential connections.',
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
  .output(
    v.partial(v.object({ data: v.array(CredentialConnectionSchema), meta: PaginationMetaSchema })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCredentialConnections = os
  .route({
    method: 'POST',
    path: '/credential_connections',
    tags: ['Credential Connections'],
    summary: 'Create a credential connection',
    description: 'Creates a credential connection.',
    successStatus: 201,
    successDescription: 'Successful response with details about a credential connection.',
  })
  .input(CreateCredentialConnectionRequestSchema)
  .output(v.partial(v.object({ data: CredentialConnectionSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCredentialConnectionsId = os
  .route({
    method: 'GET',
    path: '/credential_connections/{id}',
    tags: ['Credential Connections'],
    summary: 'Retrieve a credential connection',
    description: 'Retrieves the details of an existing credential connection.',
    successDescription: 'Successful response with details about a credential connection.',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: CredentialConnectionSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCredentialConnectionsId = os
  .route({
    method: 'DELETE',
    path: '/credential_connections/{id}',
    tags: ['Credential Connections'],
    summary: 'Delete a credential connection',
    description: 'Deletes an existing credential connection.',
    successDescription: 'Successful response with details about a credential connection.',
  })
  .input(v.object({ id: v.string() }))
  .output(v.partial(v.object({ data: CredentialConnectionSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCredentialConnectionsId = os
  .route({
    method: 'PATCH',
    path: '/credential_connections/{id}',
    tags: ['Credential Connections'],
    summary: 'Update a credential connection',
    description: 'Updates settings of an existing credential connection.',
    successDescription: 'Successful response with details about a credential connection.',
  })
  .input(
    v.object({
      id: v.string(),
      active: v.optional(v.pipe(v.boolean(), v.description('Defaults to true'))),
      anchorsite_override: v.optional(AnchorsiteOverrideSchema),
      connection_name: v.optional(v.string()),
      default_on_hold_comfort_noise_enabled: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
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
      inbound: v.optional(CredentialInboundSchema),
      onnet_t38_passthrough_enabled: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
          ),
        ),
      ),
      outbound: v.optional(CredentialOutboundSchema),
      password: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The password to be used as part of the credentials. Must be 8 to 128 characters long.',
          ),
          v.metadata({ examples: ['my123secure456password789'] }),
        ),
      ),
      rtcp_settings: v.optional(ConnectionRtcpSettingsSchema),
      sip_uri_calling_preference: v.optional(
        v.pipe(
          v.optional(v.picklist(['disabled', 'unrestricted', 'internal']), 'disabled'),
          v.description(
            'This feature enables inbound SIP URI calls to your Credential Auth Connection. If enabled for all (unrestricted) then anyone who calls the SIP URI <your-username>@telnyx.com will be connected to your Connection. You can also choose to allow only calls that are originated on any Connections under your account (internal).',
          ),
        ),
      ),
      user_name: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The user name to be used as part of the credentials. Must be 4-32 characters long and alphanumeric values only (no spaces or special characters).',
          ),
          v.metadata({ examples: ['myusername123'] }),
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
  .output(v.partial(v.object({ data: CredentialConnectionSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
