import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EventSchema,
  IdSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(PaginationCountSchema),
          length: Schema.optionalKey(PaginationLengthSchema),
          page: Schema.optionalKey(PaginationPageSchema),
          page_total: Schema.optionalKey(PaginationPageTotalSchema),
          results: Schema.optionalKey(
            Schema.Array(EventSchema).annotate({ description: 'Event objects' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: IdSchema })))
    .output(Schema.toStandardSchemaV1(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
