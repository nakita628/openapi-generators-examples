import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CallEventSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const callEventsRouter = t.router({
  getCallEvents: t.procedure
    .input(
      v.object({
        'filter[call_leg_id]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        'filter[call_session_id]': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        'filter[status]': v.optional(
          v.pipe(v.picklist(['delivered', 'failed']), v.metadata({ examples: ['delivered'] })),
        ),
        'filter[type]': v.optional(
          v.pipe(v.picklist(['command', 'webhook']), v.metadata({ examples: ['webhook'] })),
        ),
        'filter[event_timestamp][gt]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'filter[event_timestamp][gte]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'filter[event_timestamp][lt]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'filter[event_timestamp][lte]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'filter[event_timestamp][eq]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CallEventSchema), meta: PaginationMetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
