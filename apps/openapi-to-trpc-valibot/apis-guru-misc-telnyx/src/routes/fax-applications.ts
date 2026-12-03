import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AnchorsiteOverrideSchema,
  ApplicationNameSchema,
  ConnectionActiveSchema,
  CreateFaxApplicationRequestSchema,
  FaxApplicationSchema,
  OutboundVoiceProfileIdSchema,
  PaginationMetaSchema,
  WebhookEventFailoverUrlSchema,
  WebhookEventUrlSchema,
  WebhookTimeoutSecsSchema,
} from '../components'

const t = initTRPC.create()

export const faxApplicationsRouter = t.router({
  getFaxApplications: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
        'filter[application_name][contains]': v.optional(v.string(), 'null'),
        'filter[outbound_voice_profile_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        ),
        sort: v.pipe(
          v.optional(v.picklist(['created_at', 'connection_name', 'active']), 'created_at'),
          v.metadata({ examples: ['connection_name'] }),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(FaxApplicationSchema), meta: PaginationMetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFaxApplications: t.procedure
    .input(CreateFaxApplicationRequestSchema)
    .output(v.partial(v.object({ data: FaxApplicationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFaxApplicationsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
    .output(v.partial(v.object({ data: FaxApplicationSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFaxApplicationsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
    .output(v.partial(v.object({ data: FaxApplicationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFaxApplicationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        active: v.optional(ConnectionActiveSchema),
        anchorsite_override: v.optional(AnchorsiteOverrideSchema),
        application_name: ApplicationNameSchema,
        inbound: v.optional(
          v.object({
            channel_limit: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'When set, this will limit the number of concurrent inbound calls to phone numbers associated with this connection.',
                ),
                v.metadata({ examples: [10] }),
              ),
            ),
            sip_subdomain: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Specifies a subdomain that can be used to receive Inbound calls to a Connection, in the same way a phone number is used, from a SIP endpoint. Example: the subdomain "example.sip.telnyx.com" can be called from any SIP endpoint by using the SIP URI "sip:@example.sip.telnyx.com" where the user part can be any alphanumeric value. Please note TLS encrypted calls are not allowed for subdomain calls.',
                ),
                v.metadata({ examples: ['example'] }),
              ),
            ),
            sip_subdomain_receive_settings: v.pipe(
              v.optional(v.picklist(['only_my_connections', 'from_anyone']), 'from_anyone'),
              v.description(
                'This option can be enabled to receive calls from: "Anyone" (any SIP endpoint in the public Internet) or "Only my connections" (any connection assigned to the same Telnyx user).',
              ),
              v.metadata({ examples: ['only_my_connections'] }),
            ),
          }),
        ),
        outbound: v.optional(
          v.partial(
            v.object({
              channel_limit: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'When set, this will limit the number of concurrent outbound calls to phone numbers associated with this connection.',
                ),
                v.metadata({ examples: [10] }),
              ),
              outbound_voice_profile_id: OutboundVoiceProfileIdSchema,
            }),
          ),
        ),
        webhook_event_failover_url: v.optional(WebhookEventFailoverUrlSchema),
        webhook_event_url: WebhookEventUrlSchema,
        webhook_timeout_secs: v.optional(WebhookTimeoutSecsSchema),
      }),
    )
    .output(v.partial(v.object({ data: FaxApplicationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
