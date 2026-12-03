import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        startDate: z.iso
          .date()
          .meta({ examples: ['2023-02-23'] })
          .exactOptional(),
        endDate: z.iso
          .date()
          .meta({ examples: ['2023-04-18'] })
          .exactOptional(),
        page: z
          .int()
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        limit: z
          .int()
          .max(30)
          .default(10)
          .meta({ examples: [15] })
          .exactOptional(),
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
      z.object({ eventId: z.uuid().meta({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }) }),
    )
    .output(SpecialEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpecialEventsEventId: t.procedure
    .input(
      z.object({ eventId: z.uuid().meta({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchSpecialEventsEventId: t.procedure
    .input(
      z.object({
        eventId: z.uuid().meta({ examples: ['dad4bce8-f5cb-4078-a211-995864315e39'] }),
        name: EventNameSchema.exactOptional(),
        location: EventLocationSchema.exactOptional(),
        eventDescription: EventDescriptionSchema.exactOptional(),
        dates: EventDatesSchema.exactOptional(),
        price: EventPriceSchema.exactOptional(),
      }),
    )
    .output(SpecialEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
