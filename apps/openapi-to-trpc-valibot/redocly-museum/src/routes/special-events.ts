import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EventDatesSchema,
  EventDescriptionSchema,
  EventLocationSchema,
  EventNameSchema,
  EventPriceSchema,
  SpecialEventCollectionSchema,
  SpecialEventSchema,
} from '../components'

const t = initTRPC.create()

export const specialEventsRouter = t.router({
  getSpecialEvents: t.procedure
    .input(
      v.object({
        startDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2023-02-23'] }),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.metadata({ examples: ['2023-04-18'] }),
          ),
        ),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 1), v.metadata({ examples: [2] })),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(30)), 10),
          v.metadata({ examples: [15] }),
        ),
      }),
    )
    .output(SpecialEventCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpecialEvents: t.procedure
    .input(SpecialEventSchema)
    .output(SpecialEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpecialEventsEventId: t.procedure
    .input(
      v.object({
        eventId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }),
        ),
      }),
    )
    .output(SpecialEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpecialEventsEventId: t.procedure
    .input(
      v.object({
        eventId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpecialEventsEventId: t.procedure
    .input(
      v.object({
        eventId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }),
        ),
        name: v.optional(EventNameSchema),
        location: v.optional(EventLocationSchema),
        eventDescription: v.optional(EventDescriptionSchema),
        dates: v.optional(EventDatesSchema),
        price: v.optional(EventPriceSchema),
      }),
    )
    .output(SpecialEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
