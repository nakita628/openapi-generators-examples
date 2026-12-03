import { os } from '@orpc/server'
import * as z from 'zod'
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
    z
      .object({
        _embedded: z
          .object({
            legs: z.array(
              z
                .looseObject({
                  _embedded: z.object({}).exactOptional(),
                  _links: z.object({}).exactOptional(),
                  conversation_uuid: ConversationIdSchema.exactOptional(),
                  from: z.object({}).exactOptional(),
                  start_end: TimestampLegEndTimeSchema.exactOptional(),
                  start_time: TimestampLegStartTimeSchema.exactOptional(),
                  state: LegStateSchema.exactOptional(),
                  to: z.object({}).exactOptional(),
                  type: ChannelTypeSchema.exactOptional(),
                  uuid: LegIdSchema,
                })
                .refine((val) => ['name', 'href'].every((key) => key in val)),
            ),
          })
          .meta({
            description:
              'A list of conversation objects. See the [get details of a specific conversation](#retrieveConversation) response fields for a description of the nested objects',
          }),
        _links: z.object({ self: z.object({ href: z.string().exactOptional() }) }),
        count: z
          .number()
          .meta({
            description: 'The total number of records returned by your request.',
            examples: ['100'],
          }),
        page_size: PageSizeSchema,
        record_index: RecordIndexSchema,
      })
      .meta({
        description: 'List Legs Response Payload Object',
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
  .input(z.object({ leg_id: z.string() }))
  .output(z.object({}).meta({ description: 'Empty JSON payload', examples: [{}] }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
