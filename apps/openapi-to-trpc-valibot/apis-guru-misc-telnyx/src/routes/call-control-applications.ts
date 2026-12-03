import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CallControlApplicationInboundSchema,
  CallControlApplicationOutboundSchema,
  CallControlApplicationSchema,
  CreateCallControlApplicationRequestSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const callControlApplicationsRouter = t.router({
  getCallControlApplications: t.procedure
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
      v.partial(
        v.object({ data: v.array(CallControlApplicationSchema), meta: PaginationMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallControlApplications: t.procedure
    .input(CreateCallControlApplicationRequestSchema)
    .output(v.partial(v.object({ data: CallControlApplicationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCallControlApplicationsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
    .output(v.partial(v.object({ data: CallControlApplicationSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCallControlApplicationsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
    .output(v.partial(v.object({ data: CallControlApplicationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCallControlApplicationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
        active: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Specifies whether the connection can be used.'),
        ),
        anchorsite_override: v.pipe(
          v.optional(
            v.picklist(['"Latency"', '"Chicago, IL"', '"Ashburn, VA"', '"San Jose, CA"']),
            '"Latency"',
          ),
          v.description(
            "<code>Latency</code> directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
          ),
          v.metadata({ examples: ['"Amsterdam, Netherlands"'] }),
        ),
        application_name: v.pipe(
          v.string(),
          v.description('A user-assigned name to help manage the application.'),
          v.metadata({ examples: ['call-router'] }),
        ),
        dtmf_type: v.pipe(
          v.optional(v.picklist(['RFC 2833', 'Inband', 'SIP INFO']), 'RFC 2833'),
          v.description(
            'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
          ),
          v.metadata({ examples: ['Inband'] }),
        ),
        first_command_timeout: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
          ),
          v.metadata({ examples: [true] }),
        ),
        first_command_timeout_secs: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 30),
          v.description('Specifies how many seconds to wait before timing out a dial command.'),
          v.metadata({ examples: [10] }),
        ),
        inbound: v.optional(CallControlApplicationInboundSchema),
        outbound: v.optional(CallControlApplicationOutboundSchema),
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
        webhook_event_url: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
          ),
          v.metadata({ examples: ['https://example.com'] }),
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
    .output(v.partial(v.object({ data: CallControlApplicationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
