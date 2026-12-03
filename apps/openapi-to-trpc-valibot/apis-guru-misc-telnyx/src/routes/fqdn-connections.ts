import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const fqdnConnectionsRouter = t.router({
  getFqdnConnections: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
        'filter[connection_name][contains]': v.optional(v.string()),
        sort: v.pipe(
          v.optional(v.picklist(['created_at', 'connection_name', 'active']), 'created_at'),
          v.metadata({ examples: ['connection_name'] }),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(FqdnConnectionSchema), meta: PaginationMetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFqdnConnections: t.procedure
    .input(CreateFqdnConnectionRequestSchema)
    .output(v.partial(v.object({ data: FqdnConnectionSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFqdnConnectionsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: FqdnConnectionSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFqdnConnectionsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: FqdnConnectionSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFqdnConnectionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        active: v.optional(v.pipe(v.boolean(), v.description('Defaults to true'))),
        anchorsite_override: v.optional(AnchorsiteOverrideSchema),
        connection_name: v.optional(v.string()),
        default_on_hold_comfort_noise_enabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When enabled, Telnyx will generate comfort noise when you place the call on hold. If disabled, you will need to generate comfort noise or on hold music to avoid RTP timeout.',
          ),
        ),
        dtmf_type: v.optional(DtmfTypeSchema),
        encode_contact_header_enabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Encode the SIP contact header sent by Telnyx to avoid issues for NAT or ALG scenarios.',
          ),
        ),
        encrypted_media: v.optional(EncryptedMediaSchema),
        inbound: v.optional(InboundFqdnSchema),
        onnet_t38_passthrough_enabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "Enable on-net T38 if you prefer that the sender and receiver negotiate T38 directly when both are on the Telnyx network. If this is disabled, Telnyx will be able to use T38 on just one leg of the call according to each leg's settings.",
          ),
        ),
        rtcp_settings: v.optional(ConnectionRtcpSettingsSchema),
        transport_protocol: v.optional(FqdnConnectionTransportProtocolSchema),
        webhook_api_version: v.pipe(
          v.optional(v.picklist(['1', '2']), '1'),
          v.description('Determines which webhook format will be used, Telnyx API v1 or v2.'),
          v.metadata({ examples: ['1'] }),
        ),
        webhook_event_failover_url: v.pipe(
          v.optional(v.nullable(v.pipe(v.string(), v.url())), ''),
          v.description(
            "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
          ),
          v.metadata({ examples: ['https://failover.example.com'] }),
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
        webhook_timeout_secs: v.pipe(
          v.optional(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(30))),
            null,
          ),
          v.description('Specifies how many seconds to wait before timing out a webhook.'),
          v.metadata({ examples: [25] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: FqdnConnectionSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
