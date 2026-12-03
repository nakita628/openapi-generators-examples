import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) }))
    .output(v.array(SightingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSightingsAdd: t.procedure
    .input(
      v.partial(
        v.object({
          values: v.array(AttributeValueSchema),
          timestamp: NullableTimestampSchema,
          filters: AttributeRestSearchFilterSchema,
        }),
      ),
    )
    .output(SightingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSightingsAddAttributeId: t.procedure
    .input(v.object({ attributeId: v.union([AttributeIdSchema, UUIDSchema]) }))
    .output(SightingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSightingsDeleteSightingId: t.procedure
    .input(v.object({ sightingId: SightingIdSchema }))
    .output(
      v.partial(
        v.object({
          saved: v.boolean(),
          success: v.boolean(),
          name: v.pipe(v.string(), v.metadata({ examples: ['Sighting successfully deleted.'] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['Sighting successfully deleted.'] })),
          url: v.pipe(v.string(), v.metadata({ examples: ['/sightings/delete/1'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
