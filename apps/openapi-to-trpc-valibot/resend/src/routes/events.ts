import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateEventRequestSchema,
  CreateEventResponseSchema,
  EventSchema,
  ListEventsResponseSchema,
  RemoveEventResponseSchema,
  SendEventRequestSchema,
  SendEventResponseSchema,
  UpdateEventResponseSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          after: v.string(),
          before: v.string(),
        }),
      ),
    )
    .output(ListEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents: t.procedure
    .input(CreateEventRequestSchema)
    .output(CreateEventResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsSend: t.procedure
    .input(SendEventRequestSchema)
    .output(SendEventResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsIdentifier: t.procedure
    .input(v.object({ identifier: v.string() }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsIdentifier: t.procedure
    .input(v.object({ identifier: v.string() }))
    .output(RemoveEventResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEventsIdentifier: t.procedure
    .input(
      v.object({
        identifier: v.string(),
        schema: v.pipe(
          v.nullable(v.object({})),
          v.description(
            'A flat key/type map defining the event payload schema. Set to `null` to clear the schema. Supported types are `string`, `number`, `boolean`, and `date`.',
          ),
        ),
      }),
    )
    .output(UpdateEventResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
