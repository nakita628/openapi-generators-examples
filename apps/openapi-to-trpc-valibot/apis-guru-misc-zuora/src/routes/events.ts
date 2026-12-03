import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PostEventTriggerRequestSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsEventTriggers: t.procedure
    .input(
      v.object({
        baseObject: v.optional(v.string()),
        eventTypeName: v.optional(v.string()),
        active: v.optional(v.string()),
        start: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 10),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEventTriggers: t.procedure.input(PostEventTriggerRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEventsEventTriggersId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsEventTriggersId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        active: v.optional(v.pipe(v.boolean(), v.description('The status of the trigger.'))),
        condition: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(5000)),
            v.description(
              'The JEXL expression to be evaluated against object changes. See above for more information and an example.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1000)),
            v.description('The description of the trigger.'),
          ),
        ),
        eventType: v.optional(
          v.pipe(
            v.partial(
              v.object({
                description: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(1000)),
                  v.description('The description for the event type.'),
                ),
                displayName: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
                  v.description('The display name for the event type.'),
                ),
              }),
            ),
            v.description('The type of events to be triggered.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsEventTriggersId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
