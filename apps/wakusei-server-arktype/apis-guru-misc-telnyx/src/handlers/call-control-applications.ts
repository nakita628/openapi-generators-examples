import { os } from '@orpc/server'
import { type } from 'arktype'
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
      'filter[application_name][contains]?': type('string'),
      'filter[outbound_voice_profile_id]?': type('string'),
      'sort?': type("'created_at' | 'connection_name' | 'active'"),
    }),
  )
  .output(
    type({ 'data?': type(CallControlApplicationSchema).array(), 'meta?': PaginationMetaSchema }),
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
  .output(type({ 'data?': CallControlApplicationSchema }))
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
  .input(type({ id: type('string') }))
  .output(type({ 'data?': CallControlApplicationSchema }))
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
  .input(type({ id: type('string') }))
  .output(type({ 'data?': CallControlApplicationSchema }))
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
    type({
      id: type('string'),
      'active?': type('boolean').describe('Specifies whether the connection can be used.'),
      'anchorsite_override?': type
        .enumerated('"Latency"', '"Chicago, IL"', '"Ashburn, VA"', '"San Jose, CA"')
        .describe(
          "<code>Latency</code> directs Telnyx to route media through the site with the lowest round-trip time to the user's connection. Telnyx calculates this time using ICMP ping messages. This can be disabled by specifying a site to handle all media.\n",
        ),
      application_name: type('string').describe(
        'A user-assigned name to help manage the application.',
      ),
      'dtmf_type?': type("'RFC 2833' | 'Inband' | 'SIP INFO'").describe(
        'Sets the type of DTMF digits sent from Telnyx to this Connection. Note that DTMF digits sent to Telnyx will be accepted in all formats.',
      ),
      'first_command_timeout?': type('boolean').describe(
        'Specifies whether calls to phone numbers associated with this connection should hangup after timing out.',
      ),
      'first_command_timeout_secs?': type('number.integer').describe(
        'Specifies how many seconds to wait before timing out a dial command.',
      ),
      'inbound?': CallControlApplicationInboundSchema,
      'outbound?': CallControlApplicationOutboundSchema,
      'webhook_api_version?': type("'1' | '2'").describe(
        'Determines which webhook format will be used, Telnyx API v1 or v2.',
      ),
      'webhook_event_failover_url?': type('string.url | null').describe(
        "The failover URL where webhooks related to this connection will be sent if sending to the primary URL fails. Must include a scheme, such as 'https'.",
      ),
      webhook_event_url: type('string.url').describe(
        "The URL where webhooks related to this connection will be sent. Must include a scheme, such as 'https'.",
      ),
      'webhook_timeout_secs?': type('number.integer >= 0 & number.integer <= 30 | null').describe(
        'Specifies how many seconds to wait before timing out a webhook.',
      ),
    }),
  )
  .output(type({ 'data?': CallControlApplicationSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
