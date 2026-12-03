import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ChannelTypeSchema,
  ConversationIdSchema,
  LegIdSchema,
  LegStateSchema,
  PageSizeSchema,
  RecordIndexSchema,
  TimestampLegEndTimeSchema,
  TimestampLegStartTimeSchema,
} from '../components'

export const getLegs = os
  .route({
    method: 'GET',
    path: '/legs',
    tags: ['leg'],
    summary: 'List legs',
    successDescription: 'List Legs Successfully',
  })
  .output(
    type({
      _embedded: type({
        legs: type(
          type({
            '_embedded?': type({}),
            '_links?': type({}),
            'conversation_uuid?': ConversationIdSchema,
            'from?': type({}),
            'start_end?': TimestampLegEndTimeSchema,
            'start_time?': TimestampLegStartTimeSchema,
            'state?': LegStateSchema,
            'to?': type({}),
            'type?': ChannelTypeSchema,
            uuid: LegIdSchema,
            name: 'unknown',
            href: 'unknown',
          }),
        ).array(),
      }).describe(
        'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
      ),
      _links: type({ self: type({ 'href?': 'string' }) }),
      count: type('number').describe('The total number of records returned by your request.'),
      page_size: PageSizeSchema,
      record_index: RecordIndexSchema,
    }).describe('List Legs Response Payload Object'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLegsLegId = os
  .route({
    method: 'DELETE',
    path: '/legs/{leg_id}',
    tags: ['leg'],
    summary: 'Delete a leg',
    successDescription: 'Success response with empty JSON',
  })
  .input(type({ leg_id: type('string') }))
  .output(type({}).describe('Empty JSON payload'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
