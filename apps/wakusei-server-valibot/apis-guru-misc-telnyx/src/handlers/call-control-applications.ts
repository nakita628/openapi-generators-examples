import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CallControlApplicationInboundSchema,
  CallControlApplicationOutboundSchema,
  CallControlApplicationSchema,
  CreateCallControlApplicationRequestSchema,
  PaginationMetaSchema,
} from '../components'

export const getCallControlApplications = os
  .route({
    method: 'GET',
    path: '/call_control_applications',
    tags: ['Call Control Applications'],
    summary: 'List call control applications',
    description: 'Return a list of call control applications.',
    successDescription: 'Successful response with a list of call control applications.',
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
      'filter[application_name][contains]': v.optional(v.optional(v.string(), 'null')),
      'filter[outbound_voice_profile_id]': v.optional(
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
    v.partial(
      v.object({ data: v.array(CallControlApplicationSchema), meta: PaginationMetaSchema }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCallControlApplications = os
  .route({
    method: 'POST',
    path: '/call_control_applications',
    tags: ['Call Control Applications'],
    summary: 'Create a call control application',
    description: 'Create a call control application.',
    successStatus: 201,
    successDescription: 'Successful response with details about a call control application.',
  })
  .input(CreateCallControlApplicationRequestSchema)
  .output(v.partial(v.object({ data: CallControlApplicationSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCallControlApplicationsId = os
  .route({
    method: 'GET',
    path: '/call_control_applications/{id}',
    tags: ['Call Control Applications'],
    summary: 'Retrieve a call control application',
    description: 'Retrieves the details of an existing call control application.',
    successDescription: 'Successful response with details about a call control application.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
  .output(v.partial(v.object({ data: CallControlApplicationSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCallControlApplicationsId = os
  .route({
    method: 'DELETE',
    path: '/call_control_applications/{id}',
    tags: ['Call Control Applications'],
    summary: 'Delete a call control application',
    description: 'Deletes a call control application.',
    successDescription: 'Successful response with details about a call control application.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })) }))
  .output(v.partial(v.object({ data: CallControlApplicationSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCallControlApplicationsId = os
  .route({
    method: 'PATCH',
    path: '/call_control_applications/{id}',
    tags: ['Call Control Applications'],
    summary: 'Update a call control application',
    description: 'Updates settings of an existing call control application.',
    successDescription: 'Successful response with details about a call control application.',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['1293384261075731499'] })),
      active: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description('Specifies whether the connection can be used.'),
        ),
      ),
      anchorsite_override: v.optional(
        v.pipe(
          v.optional(
            v.picklist(['"Latency"', '"Chicago, IL"', '"Ashburn, VA"', '"San Jose, CA"']),
            '"Latency"',
          ),
          v.description(
            "<code>Latency</code> directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
          ),
          v.metadata({ examples: ['"Amsterdam, Netherlands"'] }),
        ),
      ),
      application_name: v.pipe(
        v.string(),
        v.description('A user-assigned name to help manage the application.'),
        v.metadata({ examples: ['call-router'] }),
      ),
      dtmf_type: v.optional(
        v.pipe(
          v.optional(v.picklist(['RFC 2833', 'Inband', 'SIP INFO']), 'RFC 2833'),
          v.description(
            'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
          ),
          v.metadata({ examples: ['Inband'] }),
        ),
      ),
      first_command_timeout: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      first_command_timeout_secs: v.optional(
        v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 30),
          v.description('Specifies how many seconds to wait before timing out a dial command.'),
          v.metadata({ examples: [10] }),
        ),
      ),
      inbound: v.optional(CallControlApplicationInboundSchema),
      outbound: v.optional(CallControlApplicationOutboundSchema),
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
      webhook_event_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
        ),
        v.metadata({ examples: ['https://example.com'] }),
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
  .output(v.partial(v.object({ data: CallControlApplicationSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
