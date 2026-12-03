import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EventSchema,
  EventTopicActionSchema,
  EventTopicResourceTypeSchema,
  IdReadOnlySchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeExpireSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(v.boolean(), false),
        limit: v.optional(v.pipe(v.number(), v.integer()), 100),
        populate: v.optional(v.string()),
        results_only: v.optional(v.boolean(), false),
        sort: v.optional(v.string(), '-id'),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(v.number()),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        'topic.resource_type': v.optional(EventTopicResourceTypeSchema),
        'topic.action': v.optional(EventTopicActionSchema),
        'topic.resource': v.optional(IdReadOnlySchema),
        time_event: v.optional(TimeExpireSchema),
        time_expire: v.optional(TimeExpireSchema),
      }),
    )
    .output(
      v.intersect([ResponseEnvelopeSchema, v.partial(v.object({ results: v.array(EventSchema) }))]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
