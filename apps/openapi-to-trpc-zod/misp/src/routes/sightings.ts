import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AttributeIdSchema,
  AttributeRestSearchFilterSchema,
  AttributeValueSchema,
  EventIdSchema,
  NullableTimestampSchema,
  SightingIdSchema,
  SightingSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const sightingsRouter = t.router({
  getSightingsIndexEventId: t.procedure
    .input(z.object({ eventId: z.xor([EventIdSchema, UUIDSchema]) }))
    .output(z.array(SightingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSightingsAdd: t.procedure
    .input(
      z.object({
        values: z.array(AttributeValueSchema).exactOptional(),
        timestamp: NullableTimestampSchema.exactOptional(),
        filters: AttributeRestSearchFilterSchema.exactOptional(),
      }),
    )
    .output(SightingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSightingsAddAttributeId: t.procedure
    .input(z.object({ attributeId: z.xor([AttributeIdSchema, UUIDSchema]) }))
    .output(SightingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSightingsDeleteSightingId: t.procedure
    .input(z.object({ sightingId: SightingIdSchema }))
    .output(
      z.object({
        saved: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Sighting successfully deleted.'] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['Sighting successfully deleted.'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['/sightings/delete/1'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
