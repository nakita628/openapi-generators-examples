import { os } from '@orpc/server'
import * as z from 'zod'
import { CallEventSchema, PaginationMetaSchema } from '../components'

export const getCallEvents = os
  .route({
    method: 'GET',
    path: '/call_events',
    tags: ['Debugging'],
    summary: 'List call events',
    description:
      'Filters call events by given filter parameters. Events are ordered by `event_timestamp`. If filter for `call_leg_id` or `call_session_id` is not present, it only filters events from the last 24 hours.\n\n**Note**: Only one `filter[event_timestamp]` can be passed.\n',
    successDescription: 'Successful response with a list of call events.',
  })
  .input(
    z.object({
      'filter[call_leg_id]': z.uuid().exactOptional(),
      'filter[call_session_id]': z.uuid().exactOptional(),
      'filter[status]': z
        .enum(['delivered', 'failed'])
        .meta({ examples: ['delivered'] })
        .exactOptional(),
      'filter[type]': z
        .enum(['command', 'webhook'])
        .meta({ examples: ['webhook'] })
        .exactOptional(),
      'filter[event_timestamp][gt]': z
        .string()
        .meta({ examples: ['2019-03-29T11:10:00Z'] })
        .exactOptional(),
      'filter[event_timestamp][gte]': z
        .string()
        .meta({ examples: ['2019-03-29T11:10:00Z'] })
        .exactOptional(),
      'filter[event_timestamp][lt]': z
        .string()
        .meta({ examples: ['2019-03-29T11:10:00Z'] })
        .exactOptional(),
      'filter[event_timestamp][lte]': z
        .string()
        .meta({ examples: ['2019-03-29T11:10:00Z'] })
        .exactOptional(),
      'filter[event_timestamp][eq]': z
        .string()
        .meta({ examples: ['2019-03-29T11:10:00Z'] })
        .exactOptional(),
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
    }),
  )
  .output(
    z.object({
      data: z.array(CallEventSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
