import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.object({
        _embedded: v.pipe(
          v.object({
            legs: v.array(
              v.pipe(
                v.looseObject({
                  _embedded: v.optional(v.object({})),
                  _links: v.optional(v.object({})),
                  conversation_uuid: v.optional(ConversationIdSchema),
                  from: v.optional(v.object({})),
                  start_end: v.optional(TimestampLegEndTimeSchema),
                  start_time: v.optional(TimestampLegStartTimeSchema),
                  state: v.optional(LegStateSchema),
                  to: v.optional(v.object({})),
                  type: v.optional(ChannelTypeSchema),
                  uuid: LegIdSchema,
                }),
                v.check((input) => ['name', 'href'].every((key) => key in input)),
              ),
            ),
          }),
          v.description(
            'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
          ),
        ),
        _links: v.object({ self: v.partial(v.object({ href: v.string() })) }),
        count: v.pipe(
          v.number(),
          v.description('The total number of records returned by your request.'),
          v.metadata({ examples: ['100'] }),
        ),
        page_size: PageSizeSchema,
        record_index: RecordIndexSchema,
      }),
      v.description('List Legs Response Payload Object'),
      v.metadata({
        examples: [
          {
            _embedded: {
              legs: [
                {
                  _links: {
                    self: {
                      href: 'https://api.nexmo.com/v0.1/legs/2a71f8a1-b6f1-42b3-9eef-c69729e17513',
                    },
                  },
                  conversation_uuid: 'CON-511d076b-9d39-498c-baa7-b7a4bfbd6e32',
                  end_time: '',
                  from: { type: 'app' },
                  rtc: {
                    session_id: 'SES-84ebef0d-321a-47e6-8446-f4fcc5ca74b9',
                    state: 'terminated',
                  },
                  start_time: '',
                  status: 'completed',
                  to: { type: 'app' },
                  type: 'app',
                  uuid: '2a71f8a1-b6f1-42b3-9eef-c69729e17513',
                },
              ],
            },
            _links: { self: { href: 'https://api.nexmo.com/v0.1/legs' } },
            count: 1,
            page_size: 10,
            record_index: 0,
          },
        ],
      }),
    ),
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
  .input(v.object({ leg_id: v.string() }))
  .output(v.pipe(v.object({}), v.description('Empty JSON payload'), v.metadata({ examples: [{}] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
