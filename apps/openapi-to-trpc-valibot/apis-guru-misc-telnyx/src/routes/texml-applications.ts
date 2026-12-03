import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AnchorsiteOverrideSchema,
  ApplicationNameSchema,
  ConnectionActiveSchema,
  CreateTexmlApplicationRequestSchema,
  DtmfTypeSchema,
  FirstCommandTimeoutSchema,
  FirstCommandTimeoutSecsSchema,
  OutboundVoiceProfileIdSchema,
  PaginationMetaSchema,
  TexmlApplicationSchema,
} from '../components'

const t = initTRPC.create()

export const texmlApplicationsRouter = t.router({
  getTexmlApplications: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
        'filter[friendly_name][contains]': v.optional(v.string(), 'null'),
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
      v.partial(v.object({ data: v.array(TexmlApplicationSchema), meta: PaginationMetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTexmlApplications: t.procedure
    .input(CreateTexmlApplicationRequestSchema)
    .output(v.partial(v.object({ data: TexmlApplicationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTexmlApplicationsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
    .output(v.partial(v.object({ data: TexmlApplicationSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTexmlApplicationsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
    .output(v.partial(v.object({ data: TexmlApplicationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTexmlApplicationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        active: v.optional(ConnectionActiveSchema),
        anchorsite_override: v.optional(AnchorsiteOverrideSchema),
        dtmf_type: v.optional(DtmfTypeSchema),
        first_command_timeout: v.optional(FirstCommandTimeoutSchema),
        first_command_timeout_secs: v.optional(FirstCommandTimeoutSecsSchema),
        friendly_name: ApplicationNameSchema,
        inbound: v.optional(
          v.object({
            channel_limit: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'When set, this will limit the total number of inbound calls to phone numbers associated with this connection.',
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
                  'When set, this will limit the total number of outbound calls to phone numbers associated with this connection.',
                ),
                v.metadata({ examples: [10] }),
              ),
              outbound_voice_profile_id: OutboundVoiceProfileIdSchema,
            }),
          ),
        ),
        status_callback: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'URL for Telnyx to send requests to containing information about call progress events.',
            ),
            v.metadata({ examples: ['https://example.com'] }),
          ),
        ),
        status_callback_method: v.pipe(
          v.optional(v.picklist(['get', 'post']), 'post'),
          v.description(
            'HTTP request method Telnyx should use when requesting the status_callback URL.',
          ),
          v.metadata({ examples: ['get'] }),
        ),
        voice_fallback_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'URL to which Telnyx will deliver your XML Translator webhooks if we get an error response from your voice_url.',
            ),
            v.metadata({ examples: ['https://fallback.example.com'] }),
          ),
        ),
        voice_method: v.pipe(
          v.optional(v.picklist(['get', 'post']), 'post'),
          v.description(
            "HTTP request method Telnyx will use to interact with your XML Translator webhooks. Either 'get' or 'post'.",
          ),
          v.metadata({ examples: ['get'] }),
        ),
        voice_url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('URL to which Telnyx will deliver your XML Translator webhooks.'),
          v.metadata({ examples: ['https://example.com'] }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: TexmlApplicationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
