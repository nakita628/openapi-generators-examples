import { os } from '@orpc/server'
import * as z from 'zod'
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
      'filter[application_name][contains]': z.string().default('null').exactOptional(),
      'filter[outbound_voice_profile_id]': z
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
      data: z.array(CallControlApplicationSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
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
  .output(z.object({ data: CallControlApplicationSchema.exactOptional() }))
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
  .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
  .output(z.object({ data: CallControlApplicationSchema.exactOptional() }))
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
  .input(z.object({ id: z.string().meta({ examples: ['1293384261075731499'] }) }))
  .output(z.object({ data: CallControlApplicationSchema.exactOptional() }))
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
    z.object({
      id: z.string().meta({ examples: ['1293384261075731499'] }),
      active: z
        .boolean()
        .default(true)
        .meta({ description: 'Specifies whether the connection can be used.' })
        .exactOptional(),
      anchorsite_override: z
        .enum(['"Latency"', '"Chicago, IL"', '"Ashburn, VA"', '"San Jose, CA"'])
        .default('"Latency"')
        .meta({
          description:
            "<code>Latency</code> directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
          examples: ['"Amsterdam, Netherlands"'],
        })
        .exactOptional(),
      application_name: z
        .string()
        .meta({
          description: 'A user-assigned name to help manage the application.',
          examples: ['call-router'],
        }),
      dtmf_type: z
        .enum(['RFC 2833', 'Inband', 'SIP INFO'])
        .default('RFC 2833')
        .meta({
          description:
            'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
          examples: ['Inband'],
        })
        .exactOptional(),
      first_command_timeout: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
          examples: [true],
        })
        .exactOptional(),
      first_command_timeout_secs: z
        .int()
        .default(30)
        .meta({
          description: 'Specifies how many seconds to wait before timing out a dial command.',
          examples: [10],
        })
        .exactOptional(),
      inbound: CallControlApplicationInboundSchema.exactOptional(),
      outbound: CallControlApplicationOutboundSchema.exactOptional(),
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
        }),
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
  .output(z.object({ data: CallControlApplicationSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
