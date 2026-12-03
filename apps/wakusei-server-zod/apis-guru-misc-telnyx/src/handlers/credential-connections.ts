import { os } from '@orpc/server'
import * as z from 'zod'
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
      data: z.array(CredentialConnectionSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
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
  .output(z.object({ data: CredentialConnectionSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: CredentialConnectionSchema.exactOptional() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: CredentialConnectionSchema.exactOptional() }))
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
    z.object({
      id: z.string(),
      active: z.boolean().meta({ description: 'Defaults to true' }).exactOptional(),
      anchorsite_override: AnchorsiteOverrideSchema.exactOptional(),
      connection_name: z.string().exactOptional(),
      default_on_hold_comfort_noise_enabled: z
        .boolean()
        .default(false)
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
      inbound: CredentialInboundSchema.exactOptional(),
      onnet_t38_passthrough_enabled: z
        .boolean()
        .default(false)
        .meta({
          description:
            "Enable on-net T38 if you prefer the sender and receiver negotiating T38 directly if both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call depending on each leg's settings.",
        })
        .exactOptional(),
      outbound: CredentialOutboundSchema.exactOptional(),
      password: z
        .string()
        .meta({
          description:
            'The password to be used as part of the credentials. Must be 8 to 128 characters long.',
          examples: ['my123secure456password789'],
        })
        .exactOptional(),
      rtcp_settings: ConnectionRtcpSettingsSchema.exactOptional(),
      sip_uri_calling_preference: z
        .enum(['disabled', 'unrestricted', 'internal'])
        .default('disabled')
        .meta({
          description:
            'This feature enables inbound SIP URI calls to your Credential Auth Connection. If enabled for all (unrestricted) then anyone who calls the SIP URI <your-username>@telnyx.com will be connected to your Connection. You can also choose to allow only calls that are originated on any Connections under your account (internal).',
        })
        .exactOptional(),
      user_name: z
        .string()
        .meta({
          description:
            'The user name to be used as part of the credentials. Must be 4-32 characters long and alphanumeric values only (no spaces or special characters).',
          examples: ['myusername123'],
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
  .output(z.object({ data: CredentialConnectionSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
